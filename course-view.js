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
(()=>{var Vh=0,vl=1,Gh=2;var na=1,Hh=2,_i=3,Di=0,Sn=1,Dt=2,yi=0,_s=1,_l=2,yl=3,bl=4,Wh=5,Ki=100,Xh=101,qh=102,Yh=103,Zh=104,$h=200,Jh=201,Kh=202,jh=203,Qa=204,eo=205,Qh=206,eu=207,tu=208,nu=209,iu=210,su=211,ru=212,au=213,ou=214,Mo=0,So=1,wo=2,ys=3,To=4,Ao=5,Eo=6,Co=7,Ro=0,cu=1,lu=2,zi=0,hu=1,uu=2,fu=3,du=4,pu=5,mu=6,xu=7;var Ml=300,Ts=301,As=302,cr=303,Io=304,ia=306,js=1e3,xi=1001,to=1002,Cn=1003,gu=1004;var sa=1005;var Xt=1006,Po=1007;var bi=1008;var kn=1009,Sl=1010,wl=1011,lr=1012,Do=1013,Mi=1014,si=1015,qn=1016,Lo=1017,Uo=1018,hr=1020,Tl=35902,Al=35899,El=1021,Cl=1022,In=1023,Qs=1026,ur=1027,fr=1028,No=1029,Fo=1030,Oo=1031;var Bo=1033,ra=33776,aa=33777,oa=33778,ca=33779,zo=35840,ko=35841,Vo=35842,Go=35843,Ho=36196,Wo=37492,Xo=37496,qo=37808,Yo=37809,Zo=37810,$o=37811,Jo=37812,Ko=37813,jo=37814,Qo=37815,ec=37816,tc=37817,nc=37818,ic=37819,sc=37820,rc=37821,ac=36492,oc=36494,cc=36495,lc=36283,hc=36284,uc=36285,fc=36286;var Lr=2300,no=2301,ja=2302,ol=2400,cl=2401,ll=2402;var vu=3200,_u=3201;var dc=0,yu=1,ri="",un="srgb",Li="srgb-linear",Ur="linear",St="srgb";var vs=7680;var hl=519,bu=512,Mu=513,Su=514,Rl=515,wu=516,Tu=517,Au=518,Eu=519,ul=35044,Il=35048;var Pl="300 es",ei=2e3,Nr=2001;function Dl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Fr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Cu(){let i=Fr("canvas");return i.style.display="block",i}var xh={},er=null;function Ll(...i){let e="THREE."+i.shift();er?er("log",e,...i):console.log(e,...i)}function rt(...i){let e="THREE."+i.shift();er?er("warn",e,...i):console.warn(e,...i)}function dt(...i){let e="THREE."+i.shift();er?er("error",e,...i):console.error(e,...i)}function tr(...i){let e=i.join(" ");e in xh||(xh[e]=!0,rt(...i))}function Ru(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Ui=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],gh=1234567,Pr=Math.PI/180,nr=180/Math.PI;function dr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]+"-"+mn[e&255]+mn[e>>8&255]+"-"+mn[e>>16&15|64]+mn[e>>24&255]+"-"+mn[t&63|128]+mn[t>>8&255]+"-"+mn[t>>16&255]+mn[t>>24&255]+mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]).toLowerCase()}function pt(i,e,t){return Math.max(e,Math.min(t,i))}function Ul(i,e){return(i%e+e)%e}function qf(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Yf(i,e,t){return i!==e?(t-i)/(e-i):0}function Dr(i,e,t){return(1-t)*i+t*e}function Zf(i,e,t,n){return Dr(i,e,1-Math.exp(-t*n))}function $f(i,e=1){return e-Math.abs(Ul(i,e*2)-e)}function Jf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Kf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function jf(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Qf(i,e){return i+Math.random()*(e-i)}function ed(i){return i*(.5-Math.random())}function td(i){i!==void 0&&(gh=i);let e=gh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function nd(i){return i*Pr}function id(i){return i*nr}function sd(i){return(i&i-1)===0&&i!==0}function rd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ad(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function od(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),f=r((e-n)/2),u=a((e-n)/2),d=r((n-e)/2),x=a((n-e)/2);switch(s){case"XYX":i.set(o*h,c*f,c*u,o*l);break;case"YZY":i.set(c*u,o*h,c*f,o*l);break;case"ZXZ":i.set(c*f,c*u,o*h,o*l);break;case"XZX":i.set(o*h,c*x,c*d,o*l);break;case"YXY":i.set(c*d,o*h,c*x,o*l);break;case"ZYZ":i.set(c*x,c*d,o*h,o*l);break;default:rt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Js(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function bn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ts={DEG2RAD:Pr,RAD2DEG:nr,generateUUID:dr,clamp:pt,euclideanModulo:Ul,mapLinear:qf,inverseLerp:Yf,lerp:Dr,damp:Zf,pingpong:$f,smoothstep:Jf,smootherstep:Kf,randInt:jf,randFloat:Qf,randFloatSpread:ed,seededRandom:td,degToRad:nd,radToDeg:id,isPowerOfTwo:sd,ceilPowerOfTwo:rd,floorPowerOfTwo:ad,setQuaternionFromProperEuler:od,normalize:bn,denormalize:Js},ot=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ni=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],d=r[a+1],x=r[a+2],g=r[a+3];if(o<=0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f;return}if(o>=1){e[t+0]=u,e[t+1]=d,e[t+2]=x,e[t+3]=g;return}if(f!==g||c!==u||l!==d||h!==x){let m=c*u+l*d+h*x+f*g;m<0&&(u=-u,d=-d,x=-x,g=-g,m=-m);let p=1-o;if(m<.9995){let M=Math.acos(m),v=Math.sin(M);p=Math.sin(p*M)/v,o=Math.sin(o*M)/v,c=c*p+u*o,l=l*p+d*o,h=h*p+x*o,f=f*p+g*o}else{c=c*p+u*o,l=l*p+d*o,h=h*p+x*o,f=f*p+g*o;let M=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=M,l*=M,h*=M,f*=M}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],x=r[a+3];return e[t]=o*x+h*f+c*d-l*u,e[t+1]=c*x+h*u+l*f-o*d,e[t+2]=l*x+h*d+o*u-c*f,e[t+3]=h*x-o*f-c*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),f=o(r/2),u=c(n/2),d=c(s/2),x=c(r/2);switch(a){case"XYZ":this._x=u*h*f+l*d*x,this._y=l*d*f-u*h*x,this._z=l*h*x+u*d*f,this._w=l*h*f-u*d*x;break;case"YXZ":this._x=u*h*f+l*d*x,this._y=l*d*f-u*h*x,this._z=l*h*x-u*d*f,this._w=l*h*f+u*d*x;break;case"ZXY":this._x=u*h*f-l*d*x,this._y=l*d*f+u*h*x,this._z=l*h*x+u*d*f,this._w=l*h*f-u*d*x;break;case"ZYX":this._x=u*h*f-l*d*x,this._y=l*d*f+u*h*x,this._z=l*h*x-u*d*f,this._w=l*h*f+u*d*x;break;case"YZX":this._x=u*h*f+l*d*x,this._y=l*d*f+u*h*x,this._z=l*h*x-u*d*f,this._w=l*h*f-u*d*x;break;case"XZY":this._x=u*h*f-l*d*x,this._y=l*d*f-u*h*x,this._z=l*h*x+u*d*f,this._w=l*h*f+u*d*x;break;default:rt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],f=t[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},$=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+c*l+a*f-o*h,this.y=n+c*h+o*l-r*f,this.z=s+c*f+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return zc.copy(this).projectOnVector(e),this.sub(zc)}reflect(e){return this.sub(zc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},zc=new $,vh=new Ni,ct=class i{constructor(e,t,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],d=n[5],x=n[8],g=s[0],m=s[3],p=s[6],M=s[1],v=s[4],_=s[7],E=s[2],S=s[5],I=s[8];return r[0]=a*g+o*M+c*E,r[3]=a*m+o*v+c*S,r[6]=a*p+o*_+c*I,r[1]=l*g+h*M+f*E,r[4]=l*m+h*v+f*S,r[7]=l*p+h*_+f*I,r[2]=u*g+d*M+x*E,r[5]=u*m+d*v+x*S,r[8]=u*p+d*_+x*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],f=h*a-o*l,u=o*c-h*r,d=l*r-a*c,x=t*f+n*u+s*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return e[0]=f*g,e[1]=(s*l-h*n)*g,e[2]=(o*n-s*a)*g,e[3]=u*g,e[4]=(h*t-s*c)*g,e[5]=(s*r-o*t)*g,e[6]=d*g,e[7]=(n*c-l*t)*g,e[8]=(a*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(kc.makeScale(e,t)),this}rotate(e){return this.premultiply(kc.makeRotation(-e)),this}translate(e,t){return this.premultiply(kc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},kc=new ct,_h=new ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yh=new ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cd(){let i={enabled:!0,workingColorSpace:Li,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===St&&(s.r=Pi(s.r),s.g=Pi(s.g),s.b=Pi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===St&&(s.r=Ks(s.r),s.g=Ks(s.g),s.b=Ks(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ri?Ur:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return tr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return tr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Li]:{primaries:e,whitePoint:n,transfer:Ur,toXYZ:_h,fromXYZ:yh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:e,whitePoint:n,transfer:St,toXYZ:_h,fromXYZ:yh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:un}}}),i}var gt=cd();function Pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ks(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Os,io=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Os===void 0&&(Os=Fr("canvas")),Os.width=e.width,Os.height=e.height;let s=Os.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Os}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Fr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Pi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Pi(t[n]/255)*255):t[n]=Pi(t[n]);return{data:t,width:e.width,height:e.height}}else return rt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ld=0,ir=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=dr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Vc(s[a].image)):r.push(Vc(s[a]))}else r=Vc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Vc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?io.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(rt("Texture: Unable to serialize Texture."),{})}var hd=0,Gc=new $,fn=class i extends Ui{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=xi,s=xi,r=Xt,a=bi,o=In,c=kn,l=i.DEFAULT_ANISOTROPY,h=ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=dr(),this.name="",this.source=new ir(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Gc).x}get height(){return this.source.getSize(Gc).y}get depth(){return this.source.getSize(Gc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){rt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){rt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ml)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case js:e.x=e.x-Math.floor(e.x);break;case xi:e.x=e.x<0?0:1;break;case to:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case js:e.y=e.y-Math.floor(e.y);break;case xi:e.y=e.y<0?0:1;break;case to:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=Ml;fn.DEFAULT_ANISOTROPY=1;var Vt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],f=c[8],u=c[1],d=c[5],x=c[9],g=c[2],m=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-g)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+g)<.1&&Math.abs(x+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,_=(d+1)/2,E=(p+1)/2,S=(h+u)/4,I=(f+g)/4,D=(x+m)/4;return v>_&&v>E?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=S/n,r=I/n):_>E?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=S/s,r=D/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=I/r,s=D/r),this.set(n,s,r,t),this}let M=Math.sqrt((m-x)*(m-x)+(f-g)*(f-g)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(m-x)/M,this.y=(f-g)/M,this.z=(u-h)/M,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},so=class extends Ui{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Vt(0,0,e,t),this.scissorTest=!1,this.viewport=new Vt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new fn(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Xt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ir(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},On=class extends so{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Or=class extends fn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ro=class extends fn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gi=class{constructor(e=new $(1/0,1/0,1/0),t=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Kn):Kn.fromBufferAttribute(r,a),Kn.applyMatrix4(e.matrixWorld),this.expandByPoint(Kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Pa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Pa.copy(n.boundingBox)),Pa.applyMatrix4(e.matrixWorld),this.union(Pa)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Kn),Kn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(wr),Da.subVectors(this.max,wr),Bs.subVectors(e.a,wr),zs.subVectors(e.b,wr),ks.subVectors(e.c,wr),Wi.subVectors(zs,Bs),Xi.subVectors(ks,zs),ps.subVectors(Bs,ks);let t=[0,-Wi.z,Wi.y,0,-Xi.z,Xi.y,0,-ps.z,ps.y,Wi.z,0,-Wi.x,Xi.z,0,-Xi.x,ps.z,0,-ps.x,-Wi.y,Wi.x,0,-Xi.y,Xi.x,0,-ps.y,ps.x,0];return!Hc(t,Bs,zs,ks,Da)||(t=[1,0,0,0,1,0,0,0,1],!Hc(t,Bs,zs,ks,Da))?!1:(La.crossVectors(Wi,Xi),t=[La.x,La.y,La.z],Hc(t,Bs,zs,ks,Da))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ti=[new $,new $,new $,new $,new $,new $,new $,new $],Kn=new $,Pa=new gi,Bs=new $,zs=new $,ks=new $,Wi=new $,Xi=new $,ps=new $,wr=new $,Da=new $,La=new $,ms=new $;function Hc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ms.fromArray(i,r);let o=s.x*Math.abs(ms.x)+s.y*Math.abs(ms.y)+s.z*Math.abs(ms.z),c=e.dot(ms),l=t.dot(ms),h=n.dot(ms);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var ud=new gi,Tr=new $,Wc=new $,vi=class{constructor(e=new $,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ud.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Tr.subVectors(e,this.center);let t=Tr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Tr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Wc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Tr.copy(e.center).add(Wc)),this.expandByPoint(Tr.copy(e.center).sub(Wc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ai=new $,Xc=new $,Ua=new $,qi=new $,qc=new $,Na=new $,Yc=new $,ao=class{constructor(e=new $,t=new $(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ai.copy(this.origin).addScaledVector(this.direction,t),Ai.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Xc.copy(e).add(t).multiplyScalar(.5),Ua.copy(t).sub(e).normalize(),qi.copy(this.origin).sub(Xc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ua),o=qi.dot(this.direction),c=-qi.dot(Ua),l=qi.lengthSq(),h=Math.abs(1-a*a),f,u,d,x;if(h>0)if(f=a*c-o,u=a*o-c,x=r*h,f>=0)if(u>=-x)if(u<=x){let g=1/h;f*=g,u*=g,d=f*(f+a*u+2*o)+u*(a*f+u+2*c)+l}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;else u<=-x?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l):u<=x?(f=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Xc).addScaledVector(Ua,u),d}intersectSphere(e,t){Ai.subVectors(e.center,this.origin);let n=Ai.dot(this.direction),s=Ai.dot(Ai)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-u.z)*f,c=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,c=(e.min.z-u.z)*f),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ai)!==null}intersectTriangle(e,t,n,s,r){qc.subVectors(t,e),Na.subVectors(n,e),Yc.crossVectors(qc,Na);let a=this.direction.dot(Yc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;qi.subVectors(this.origin,e);let c=o*this.direction.dot(Na.crossVectors(qi,Na));if(c<0)return null;let l=o*this.direction.dot(qc.cross(qi));if(l<0||c+l>a)return null;let h=-o*qi.dot(Yc);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wt=class i{constructor(e,t,n,s,r,a,o,c,l,h,f,u,d,x,g,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,f,u,d,x,g,m)}set(e,t,n,s,r,a,o,c,l,h,f,u,d,x,g,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=x,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Vs.setFromMatrixColumn(e,0).length(),r=1/Vs.setFromMatrixColumn(e,1).length(),a=1/Vs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=a*h,d=a*f,x=o*h,g=o*f;t[0]=c*h,t[4]=-c*f,t[8]=l,t[1]=d+x*l,t[5]=u-g*l,t[9]=-o*c,t[2]=g-u*l,t[6]=x+d*l,t[10]=a*c}else if(e.order==="YXZ"){let u=c*h,d=c*f,x=l*h,g=l*f;t[0]=u+g*o,t[4]=x*o-d,t[8]=a*l,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=d*o-x,t[6]=g+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*h,d=c*f,x=l*h,g=l*f;t[0]=u-g*o,t[4]=-a*f,t[8]=x+d*o,t[1]=d+x*o,t[5]=a*h,t[9]=g-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*h,d=a*f,x=o*h,g=o*f;t[0]=c*h,t[4]=x*l-d,t[8]=u*l+g,t[1]=c*f,t[5]=g*l+u,t[9]=d*l-x,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,d=a*l,x=o*c,g=o*l;t[0]=c*h,t[4]=g-u*f,t[8]=x*f+d,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=d*f+x,t[10]=u-g*f}else if(e.order==="XZY"){let u=a*c,d=a*l,x=o*c,g=o*l;t[0]=c*h,t[4]=-f,t[8]=l*h,t[1]=u*f+g,t[5]=a*h,t[9]=d*f-x,t[2]=x*f-d,t[6]=o*h,t[10]=g*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fd,e,dd)}lookAt(e,t,n){let s=this.elements;return Nn.subVectors(e,t),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),Yi.crossVectors(n,Nn),Yi.lengthSq()===0&&(Math.abs(n.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),Yi.crossVectors(n,Nn)),Yi.normalize(),Fa.crossVectors(Nn,Yi),s[0]=Yi.x,s[4]=Fa.x,s[8]=Nn.x,s[1]=Yi.y,s[5]=Fa.y,s[9]=Nn.y,s[2]=Yi.z,s[6]=Fa.z,s[10]=Nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],d=n[13],x=n[2],g=n[6],m=n[10],p=n[14],M=n[3],v=n[7],_=n[11],E=n[15],S=s[0],I=s[4],D=s[8],y=s[12],b=s[1],T=s[5],U=s[9],L=s[13],O=s[2],B=s[6],H=s[10],Q=s[14],z=s[3],se=s[7],ne=s[11],Be=s[15];return r[0]=a*S+o*b+c*O+l*z,r[4]=a*I+o*T+c*B+l*se,r[8]=a*D+o*U+c*H+l*ne,r[12]=a*y+o*L+c*Q+l*Be,r[1]=h*S+f*b+u*O+d*z,r[5]=h*I+f*T+u*B+d*se,r[9]=h*D+f*U+u*H+d*ne,r[13]=h*y+f*L+u*Q+d*Be,r[2]=x*S+g*b+m*O+p*z,r[6]=x*I+g*T+m*B+p*se,r[10]=x*D+g*U+m*H+p*ne,r[14]=x*y+g*L+m*Q+p*Be,r[3]=M*S+v*b+_*O+E*z,r[7]=M*I+v*T+_*B+E*se,r[11]=M*D+v*U+_*H+E*ne,r[15]=M*y+v*L+_*Q+E*Be,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],f=e[6],u=e[10],d=e[14],x=e[3],g=e[7],m=e[11],p=e[15];return x*(+r*c*f-s*l*f-r*o*u+n*l*u+s*o*d-n*c*d)+g*(+t*c*d-t*l*u+r*a*u-s*a*d+s*l*h-r*c*h)+m*(+t*l*f-t*o*d-r*a*f+n*a*d+r*o*h-n*l*h)+p*(-s*o*h-t*c*f+t*o*u+s*a*f-n*a*u+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],f=e[9],u=e[10],d=e[11],x=e[12],g=e[13],m=e[14],p=e[15],M=f*m*l-g*u*l+g*c*d-o*m*d-f*c*p+o*u*p,v=x*u*l-h*m*l-x*c*d+a*m*d+h*c*p-a*u*p,_=h*g*l-x*f*l+x*o*d-a*g*d-h*o*p+a*f*p,E=x*f*c-h*g*c-x*o*u+a*g*u+h*o*m-a*f*m,S=t*M+n*v+s*_+r*E;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/S;return e[0]=M*I,e[1]=(g*u*r-f*m*r-g*s*d+n*m*d+f*s*p-n*u*p)*I,e[2]=(o*m*r-g*c*r+g*s*l-n*m*l-o*s*p+n*c*p)*I,e[3]=(f*c*r-o*u*r-f*s*l+n*u*l+o*s*d-n*c*d)*I,e[4]=v*I,e[5]=(h*m*r-x*u*r+x*s*d-t*m*d-h*s*p+t*u*p)*I,e[6]=(x*c*r-a*m*r-x*s*l+t*m*l+a*s*p-t*c*p)*I,e[7]=(a*u*r-h*c*r+h*s*l-t*u*l-a*s*d+t*c*d)*I,e[8]=_*I,e[9]=(x*f*r-h*g*r-x*n*d+t*g*d+h*n*p-t*f*p)*I,e[10]=(a*g*r-x*o*r+x*n*l-t*g*l-a*n*p+t*o*p)*I,e[11]=(h*o*r-a*f*r-h*n*l+t*f*l+a*n*d-t*o*d)*I,e[12]=E*I,e[13]=(h*g*s-x*f*s+x*n*u-t*g*u-h*n*m+t*f*m)*I,e[14]=(x*o*s-a*g*s-x*n*c+t*g*c+a*n*m-t*o*m)*I,e[15]=(a*f*s-h*o*s+h*n*c-t*f*c-a*n*u+t*o*u)*I,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,f=o+o,u=r*l,d=r*h,x=r*f,g=a*h,m=a*f,p=o*f,M=c*l,v=c*h,_=c*f,E=n.x,S=n.y,I=n.z;return s[0]=(1-(g+p))*E,s[1]=(d+_)*E,s[2]=(x-v)*E,s[3]=0,s[4]=(d-_)*S,s[5]=(1-(u+p))*S,s[6]=(m+M)*S,s[7]=0,s[8]=(x+v)*I,s[9]=(m-M)*I,s[10]=(1-(u+g))*I,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Vs.set(s[0],s[1],s[2]).length(),a=Vs.set(s[4],s[5],s[6]).length(),o=Vs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],jn.copy(this);let l=1/r,h=1/a,f=1/o;return jn.elements[0]*=l,jn.elements[1]*=l,jn.elements[2]*=l,jn.elements[4]*=h,jn.elements[5]*=h,jn.elements[6]*=h,jn.elements[8]*=f,jn.elements[9]*=f,jn.elements[10]*=f,t.setFromRotationMatrix(jn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=ei,c=!1){let l=this.elements,h=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),x,g;if(c)x=r/(a-r),g=a*r/(a-r);else if(o===ei)x=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Nr)x=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=ei,c=!1){let l=this.elements,h=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),d=-(n+s)/(n-s),x,g;if(c)x=1/(a-r),g=a/(a-r);else if(o===ei)x=-2/(a-r),g=-(a+r)/(a-r);else if(o===Nr)x=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=x,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Vs=new $,jn=new wt,fd=new $(0,0,0),dd=new $(1,1,1),Yi=new $,Fa=new $,Nn=new $,bh=new wt,Mh=new Ni,Xn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(pt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-pt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(pt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:rt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return bh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(bh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Mh.setFromEuler(this),this.setFromQuaternion(Mh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xn.DEFAULT_ORDER="XYZ";var Br=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},pd=0,Sh=new $,Gs=new Ni,Ei=new wt,Oa=new $,Ar=new $,md=new $,xd=new Ni,wh=new $(1,0,0),Th=new $(0,1,0),Ah=new $(0,0,1),Eh={type:"added"},gd={type:"removed"},Hs={type:"childadded",child:null},Zc={type:"childremoved",child:null},Bt=class i extends Ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=dr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new $,t=new Xn,n=new Ni,s=new $(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new wt},normalMatrix:{value:new ct}}),this.matrix=new wt,this.matrixWorld=new wt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gs.setFromAxisAngle(e,t),this.quaternion.multiply(Gs),this}rotateOnWorldAxis(e,t){return Gs.setFromAxisAngle(e,t),this.quaternion.premultiply(Gs),this}rotateX(e){return this.rotateOnAxis(wh,e)}rotateY(e){return this.rotateOnAxis(Th,e)}rotateZ(e){return this.rotateOnAxis(Ah,e)}translateOnAxis(e,t){return Sh.copy(e).applyQuaternion(this.quaternion),this.position.add(Sh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wh,e)}translateY(e){return this.translateOnAxis(Th,e)}translateZ(e){return this.translateOnAxis(Ah,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Oa.copy(e):Oa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(Ar,Oa,this.up):Ei.lookAt(Oa,Ar,this.up),this.quaternion.setFromRotationMatrix(Ei),s&&(Ei.extractRotation(s.matrixWorld),Gs.setFromRotationMatrix(Ei),this.quaternion.premultiply(Gs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(dt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Eh),Hs.child=e,this.dispatchEvent(Hs),Hs.child=null):dt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(gd),Zc.child=e,this.dispatchEvent(Zc),Zc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ei),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Eh),Hs.child=e,this.dispatchEvent(Hs),Hs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,e,md),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,xd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),d=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Bt.DEFAULT_UP=new $(0,1,0);Bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qn=new $,Ci=new $,$c=new $,Ri=new $,Ws=new $,Xs=new $,Ch=new $,Jc=new $,Kc=new $,jc=new $,Qc=new Vt,el=new Vt,tl=new Vt,Ji=class i{constructor(e=new $,t=new $,n=new $){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Qn.subVectors(e,t),s.cross(Qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Qn.subVectors(s,t),Ci.subVectors(n,t),$c.subVectors(e,t);let a=Qn.dot(Qn),o=Qn.dot(Ci),c=Qn.dot($c),l=Ci.dot(Ci),h=Ci.dot($c),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(l*c-o*h)*u,x=(a*h-o*c)*u;return r.set(1-d-x,x,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Ri)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ri.x),c.addScaledVector(a,Ri.y),c.addScaledVector(o,Ri.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Qc.setScalar(0),el.setScalar(0),tl.setScalar(0),Qc.fromBufferAttribute(e,t),el.fromBufferAttribute(e,n),tl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Qc,r.x),a.addScaledVector(el,r.y),a.addScaledVector(tl,r.z),a}static isFrontFacing(e,t,n,s){return Qn.subVectors(n,t),Ci.subVectors(e,t),Qn.cross(Ci).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qn.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),Qn.cross(Ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ws.subVectors(s,n),Xs.subVectors(r,n),Jc.subVectors(e,n);let c=Ws.dot(Jc),l=Xs.dot(Jc);if(c<=0&&l<=0)return t.copy(n);Kc.subVectors(e,s);let h=Ws.dot(Kc),f=Xs.dot(Kc);if(h>=0&&f<=h)return t.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(Ws,a);jc.subVectors(e,r);let d=Ws.dot(jc),x=Xs.dot(jc);if(x>=0&&d<=x)return t.copy(r);let g=d*l-c*x;if(g<=0&&l>=0&&x<=0)return o=l/(l-x),t.copy(n).addScaledVector(Xs,o);let m=h*x-d*f;if(m<=0&&f-h>=0&&d-x>=0)return Ch.subVectors(r,s),o=(f-h)/(f-h+(d-x)),t.copy(s).addScaledVector(Ch,o);let p=1/(m+g+u);return a=g*p,o=u*p,t.copy(n).addScaledVector(Ws,a).addScaledVector(Xs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Iu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zi={h:0,s:0,l:0},Ba={h:0,s:0,l:0};function nl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=un){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=gt.workingColorSpace){return this.r=e,this.g=t,this.b=n,gt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=gt.workingColorSpace){if(e=Ul(e,1),t=pt(t,0,1),n=pt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=nl(a,r,e+1/3),this.g=nl(a,r,e),this.b=nl(a,r,e-1/3)}return gt.colorSpaceToWorking(this,s),this}setStyle(e,t=un){function n(r){r!==void 0&&parseFloat(r)<1&&rt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:rt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);rt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=un){let n=Iu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):rt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Pi(e.r),this.g=Pi(e.g),this.b=Pi(e.b),this}copyLinearToSRGB(e){return this.r=Ks(e.r),this.g=Ks(e.g),this.b=Ks(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=un){return gt.workingToColorSpace(xn.copy(this),e),Math.round(pt(xn.r*255,0,255))*65536+Math.round(pt(xn.g*255,0,255))*256+Math.round(pt(xn.b*255,0,255))}getHexString(e=un){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.workingToColorSpace(xn.copy(this),t);let n=xn.r,s=xn.g,r=xn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=h<=.5?f/(a+o):f/(2-a-o),a){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=gt.workingColorSpace){return gt.workingToColorSpace(xn.copy(this),t),e.r=xn.r,e.g=xn.g,e.b=xn.b,e}getStyle(e=un){gt.workingToColorSpace(xn.copy(this),e);let t=xn.r,n=xn.g,s=xn.b;return e!==un?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Zi),this.setHSL(Zi.h+e,Zi.s+t,Zi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Zi),e.getHSL(Ba);let n=Dr(Zi.h,Ba.h,t),s=Dr(Zi.s,Ba.s,t),r=Dr(Zi.l,Ba.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new qe;qe.NAMES=Iu;var vd=0,Fi=class extends Ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=dr(),this.name="",this.type="Material",this.blending=_s,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qa,this.blendDst=eo,this.blendEquation=Ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vs,this.stencilZFail=vs,this.stencilZPass=vs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){rt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){rt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==_s&&(n.blending=this.blending),this.side!==Di&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Qa&&(n.blendSrc=this.blendSrc),this.blendDst!==eo&&(n.blendDst=this.blendDst),this.blendEquation!==Ki&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ys&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==hl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==vs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==vs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==vs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},zr=class extends Fi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=Ro,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ii=_d();function _d(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function yd(i){Math.abs(i)>65504&&rt("DataUtils.toHalfFloat(): Value out of range."),i=pt(i,-65504,65504),Ii.floatView[0]=i;let e=Ii.uint32View[0],t=e>>23&511;return Ii.baseTable[t]+((e&8388607)>>Ii.shiftTable[t])}function bd(i){let e=i>>10;return Ii.uint32View[0]=Ii.mantissaTable[Ii.offsetTable[e]+(i&1023)]+Ii.exponentTable[e],Ii.floatView[0]}var bs=class{static toHalfFloat(e){return yd(e)}static fromHalfFloat(e){return bd(e)}},Jt=new $,za=new ot,Md=0,En=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Md++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ul,this.updateRanges=[],this.gpuType=si,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)za.fromBufferAttribute(this,t),za.applyMatrix3(e),this.setXY(t,za.x,za.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix3(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Js(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=bn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Js(t,this.array)),t}setX(e,t){return this.normalized&&(t=bn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Js(t,this.array)),t}setY(e,t){return this.normalized&&(t=bn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Js(t,this.array)),t}setZ(e,t){return this.normalized&&(t=bn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Js(t,this.array)),t}setW(e,t){return this.normalized&&(t=bn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=bn(t,this.array),n=bn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=bn(t,this.array),n=bn(n,this.array),s=bn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=bn(t,this.array),n=bn(n,this.array),s=bn(s,this.array),r=bn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ul&&(e.usage=this.usage),e}};var kr=class extends En{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Vr=class extends En{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Kt=class extends En{constructor(e,t,n){super(new Float32Array(e),t,n)}},Sd=0,Wn=new wt,il=new Bt,qs=new $,Fn=new gi,Er=new gi,on=new $,Bn=class i extends Ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=dr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Dl(e)?Vr:kr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ct().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Wn.makeRotationFromQuaternion(e),this.applyMatrix4(Wn),this}rotateX(e){return Wn.makeRotationX(e),this.applyMatrix4(Wn),this}rotateY(e){return Wn.makeRotationY(e),this.applyMatrix4(Wn),this}rotateZ(e){return Wn.makeRotationZ(e),this.applyMatrix4(Wn),this}translate(e,t,n){return Wn.makeTranslation(e,t,n),this.applyMatrix4(Wn),this}scale(e,t,n){return Wn.makeScale(e,t,n),this.applyMatrix4(Wn),this}lookAt(e){return il.lookAt(e),il.updateMatrix(),this.applyMatrix4(il.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qs).negate(),this.translate(qs.x,qs.y,qs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Kt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&rt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(e){let n=this.boundingSphere.center;if(Fn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Er.setFromBufferAttribute(o),this.morphTargetsRelative?(on.addVectors(Fn.min,Er.min),Fn.expandByPoint(on),on.addVectors(Fn.max,Er.max),Fn.expandByPoint(on)):(Fn.expandByPoint(Er.min),Fn.expandByPoint(Er.max))}Fn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)on.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(on));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)on.fromBufferAttribute(o,l),c&&(qs.fromBufferAttribute(e,l),on.add(qs)),s=Math.max(s,n.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new En(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let D=0;D<n.count;D++)o[D]=new $,c[D]=new $;let l=new $,h=new $,f=new $,u=new ot,d=new ot,x=new ot,g=new $,m=new $;function p(D,y,b){l.fromBufferAttribute(n,D),h.fromBufferAttribute(n,y),f.fromBufferAttribute(n,b),u.fromBufferAttribute(r,D),d.fromBufferAttribute(r,y),x.fromBufferAttribute(r,b),h.sub(l),f.sub(l),d.sub(u),x.sub(u);let T=1/(d.x*x.y-x.x*d.y);isFinite(T)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(f,-d.y).multiplyScalar(T),m.copy(f).multiplyScalar(d.x).addScaledVector(h,-x.x).multiplyScalar(T),o[D].add(g),o[y].add(g),o[b].add(g),c[D].add(m),c[y].add(m),c[b].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let D=0,y=M.length;D<y;++D){let b=M[D],T=b.start,U=b.count;for(let L=T,O=T+U;L<O;L+=3)p(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let v=new $,_=new $,E=new $,S=new $;function I(D){E.fromBufferAttribute(s,D),S.copy(E);let y=o[D];v.copy(y),v.sub(E.multiplyScalar(E.dot(y))).normalize(),_.crossVectors(S,y);let T=_.dot(c[D])<0?-1:1;a.setXYZW(D,v.x,v.y,v.z,T)}for(let D=0,y=M.length;D<y;++D){let b=M[D],T=b.start,U=b.count;for(let L=T,O=T+U;L<O;L+=3)I(e.getX(L+0)),I(e.getX(L+1)),I(e.getX(L+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new En(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new $,r=new $,a=new $,o=new $,c=new $,l=new $,h=new $,f=new $;if(e)for(let u=0,d=e.count;u<d;u+=3){let x=e.getX(u+0),g=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,g),a.fromBufferAttribute(t,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)on.fromBufferAttribute(e,t),on.normalize(),e.setXYZ(t,on.x,on.y,on.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,f=o.normalized,u=new l.constructor(c.length*h),d=0,x=0;for(let g=0,m=c.length;g<m;g++){o.isInterleavedBufferAttribute?d=c[g]*o.data.stride+o.offset:d=c[g]*h;for(let p=0;p<h;p++)u[x++]=l[d++]}return new En(u,h,f)}if(this.index===null)return rt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,f=l.length;h<f;h++){let u=l[h],d=e(u,n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let d=l[f];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rh=new wt,xs=new ao,ka=new vi,Ih=new $,Va=new $,Ga=new $,Ha=new $,sl=new $,Wa=new $,Ph=new $,Xa=new $,en=class extends Bt{constructor(e=new Bn,t=new zr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Wa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],f=r[c];h!==0&&(sl.fromBufferAttribute(f,e),a?Wa.addScaledVector(sl,h):Wa.addScaledVector(sl.sub(t),h))}t.add(Wa)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ka.copy(n.boundingSphere),ka.applyMatrix4(r),xs.copy(e.ray).recast(e.near),!(ka.containsPoint(xs.origin)===!1&&(xs.intersectSphere(ka,Ih)===null||xs.origin.distanceToSquared(Ih)>(e.far-e.near)**2))&&(Rh.copy(r).invert(),xs.copy(e.ray).applyMatrix4(Rh),!(n.boundingBox!==null&&xs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,xs)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,g=u.length;x<g;x++){let m=u[x],p=a[m.materialIndex],M=Math.max(m.start,d.start),v=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let _=M,E=v;_<E;_+=3){let S=o.getX(_),I=o.getX(_+1),D=o.getX(_+2);s=qa(this,p,e,n,l,h,f,S,I,D),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let m=x,p=g;m<p;m+=3){let M=o.getX(m),v=o.getX(m+1),_=o.getX(m+2);s=qa(this,a,e,n,l,h,f,M,v,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,g=u.length;x<g;x++){let m=u[x],p=a[m.materialIndex],M=Math.max(m.start,d.start),v=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let _=M,E=v;_<E;_+=3){let S=_,I=_+1,D=_+2;s=qa(this,p,e,n,l,h,f,S,I,D),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,d.start),g=Math.min(c.count,d.start+d.count);for(let m=x,p=g;m<p;m+=3){let M=m,v=m+1,_=m+2;s=qa(this,a,e,n,l,h,f,M,v,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function wd(i,e,t,n,s,r,a,o){let c;if(e.side===Sn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Di,o),c===null)return null;Xa.copy(o),Xa.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Xa);return l<t.near||l>t.far?null:{distance:l,point:Xa.clone(),object:i}}function qa(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,Va),i.getVertexPosition(c,Ga),i.getVertexPosition(l,Ha);let h=wd(i,e,t,n,Va,Ga,Ha,Ph);if(h){let f=new $;Ji.getBarycoord(Ph,Va,Ga,Ha,f),s&&(h.uv=Ji.getInterpolatedAttribute(s,o,c,l,f,new ot)),r&&(h.uv1=Ji.getInterpolatedAttribute(r,o,c,l,f,new ot)),a&&(h.normal=Ji.getInterpolatedAttribute(a,o,c,l,f,new $),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new $,materialIndex:0};Ji.getNormal(Va,Ga,Ha,u.normal),h.face=u,h.barycoord=f}return h}var sr=class i extends Bn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],f=[],u=0,d=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,s,a,2),x("x","z","y",1,-1,e,n,-t,s,a,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Kt(l,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(f,2));function x(g,m,p,M,v,_,E,S,I,D,y){let b=_/I,T=E/D,U=_/2,L=E/2,O=S/2,B=I+1,H=D+1,Q=0,z=0,se=new $;for(let ne=0;ne<H;ne++){let Be=ne*T-L;for(let Ye=0;Ye<B;Ye++){let He=Ye*b-U;se[g]=He*M,se[m]=Be*v,se[p]=O,l.push(se.x,se.y,se.z),se[g]=0,se[m]=0,se[p]=S>0?1:-1,h.push(se.x,se.y,se.z),f.push(Ye/I),f.push(1-ne/D),Q+=1}}for(let ne=0;ne<D;ne++)for(let Be=0;Be<I;Be++){let Ye=u+Be+B*ne,He=u+Be+B*(ne+1),Je=u+(Be+1)+B*(ne+1),ft=u+(Be+1)+B*ne;c.push(Ye,He,ft),c.push(He,Je,ft),z+=6}o.addGroup(d,z,y),d+=z,u+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Es(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(rt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function _n(i){let e={};for(let t=0;t<i.length;t++){let n=Es(i[t]);for(let s in n)e[s]=n[s]}return e}function Td(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Nl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}var Pu={clone:Es,merge:_n},Ad=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ed=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Rn=class extends Fi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ad,this.fragmentShader=Ed,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Es(e.uniforms),this.uniformsGroups=Td(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Gr=class extends Bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new wt,this.projectionMatrix=new wt,this.projectionMatrixInverse=new wt,this.coordinateSystem=ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},$i=new $,Dh=new ot,Lh=new ot,gn=class extends Gr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=nr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Pr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return nr*2*Math.atan(Math.tan(Pr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){$i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set($i.x,$i.y).multiplyScalar(-e/$i.z),$i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($i.x,$i.y).multiplyScalar(-e/$i.z)}getViewSize(e,t){return this.getViewBounds(e,Dh,Lh),t.subVectors(Lh,Dh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Pr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ys=-90,Zs=1,oo=class extends Bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new gn(Ys,Zs,e,t);s.layers=this.layers,this.add(s);let r=new gn(Ys,Zs,e,t);r.layers=this.layers,this.add(r);let a=new gn(Ys,Zs,e,t);a.layers=this.layers,this.add(a);let o=new gn(Ys,Zs,e,t);o.layers=this.layers,this.add(o);let c=new gn(Ys,Zs,e,t);c.layers=this.layers,this.add(c);let l=new gn(Ys,Zs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===ei)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Nr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Hr=class extends fn{constructor(e=[],t=Ts,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},co=class extends On{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Hr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new sr(5,5,5),r=new Rn({name:"CubemapFromEquirect",uniforms:Es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Sn,blending:yi});r.uniforms.tEquirect.value=t;let a=new en(s,r),o=t.minFilter;return t.minFilter===bi&&(t.minFilter=Xt),new oo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},vn=class extends Bt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Cd={type:"move"},rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,n),p=this._getHandJoint(l,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,x=.005;l.inputState.pinching&&u>d+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=d-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Cd)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new vn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Wr=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new qe(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Xr=class extends Bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xn,this.environmentIntensity=1,this.environmentRotation=new Xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var ti=class extends fn{constructor(e=null,t=1,n=1,s,r,a,o,c,l=Cn,h=Cn,f,u){super(null,a,o,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qr=class extends En{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},$s=new wt,Uh=new wt,Ya=[],Nh=new gi,Rd=new wt,Cr=new en,Rr=new vi,ni=class extends en{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new qr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Rd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new gi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,$s),Nh.copy(e.boundingBox).applyMatrix4($s),this.boundingBox.union(Nh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new vi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,$s),Rr.copy(e.boundingSphere).applyMatrix4($s),this.boundingSphere.union(Rr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Cr.geometry=this.geometry,Cr.material=this.material,Cr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rr.copy(this.boundingSphere),Rr.applyMatrix4(n),e.ray.intersectsSphere(Rr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,$s),Uh.multiplyMatrices(n,$s),Cr.matrixWorld=Uh,Cr.raycast(e,Ya);for(let a=0,o=Ya.length;a<o;a++){let c=Ya[a];c.instanceId=r,c.object=this,t.push(c)}Ya.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new qr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ti(new Float32Array(s*this.count),s,this.count,fr,si));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},rl=new $,Id=new $,Pd=new ct,mi=class{constructor(e=new $(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=rl.subVectors(n,t).cross(Id.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(rl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Pd.getNormalMatrix(e),s=this.coplanarPoint(rl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},gs=new vi,Dd=new ot(.5,.5),Za=new $,ji=class{constructor(e=new mi,t=new mi,n=new mi,s=new mi,r=new mi,a=new mi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ei,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],f=r[5],u=r[6],d=r[7],x=r[8],g=r[9],m=r[10],p=r[11],M=r[12],v=r[13],_=r[14],E=r[15];if(s[0].setComponents(l-a,d-h,p-x,E-M).normalize(),s[1].setComponents(l+a,d+h,p+x,E+M).normalize(),s[2].setComponents(l+o,d+f,p+g,E+v).normalize(),s[3].setComponents(l-o,d-f,p-g,E-v).normalize(),n)s[4].setComponents(c,u,m,_).normalize(),s[5].setComponents(l-c,d-u,p-m,E-_).normalize();else if(s[4].setComponents(l-c,d-u,p-m,E-_).normalize(),t===ei)s[5].setComponents(l+c,d+u,p+m,E+_).normalize();else if(t===Nr)s[5].setComponents(c,u,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(e){gs.center.set(0,0,0);let t=Dd.distanceTo(e.center);return gs.radius=.7071067811865476+t,gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Za.x=s.normal.x>0?e.max.x:e.min.x,Za.y=s.normal.y>0?e.max.y:e.min.y,Za.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Za)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ii=class extends fn{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ms=class extends fn{constructor(e,t,n=Mi,s,r,a,o=Cn,c=Cn,l,h=Qs,f=1){if(h!==Qs&&h!==ur)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ir(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Yr=class extends fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};function Ld(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Du(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=Bd(i,e,r,t)),i.length>80*t){o=i[0],c=i[1];let h=o,f=c;for(let u=t;u<s;u+=t){let d=i[u],x=i[u+1];d<o&&(o=d),x<c&&(c=x),d>h&&(h=d),x>f&&(f=x)}l=Math.max(h-o,f-c),l=l!==0?32767/l:0}return Zr(r,a,t,o,c,l,0),a}function Du(i,e,t,n,s){let r;if(s===$d(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Fh(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Fh(a/n|0,i[a],i[a+1],r);return r&&ar(r,r.next)&&(Jr(r),r=r.next),r}function Ss(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ar(t,t.next)||kt(t.prev,t,t.next)===0)){if(Jr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Zr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Hd(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Nd(i,n,s,r):Ud(i)){e.push(c.i,i.i,l.i),Jr(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=Fd(Ss(i),e),Zr(i,e,t,n,s,r,2)):a===2&&Od(i,e,t,n,s,r):Zr(Ss(i),e,t,n,s,r,1);break}}}function Ud(i){let e=i.prev,t=i,n=i.next;if(kt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(s,r,a),f=Math.min(o,c,l),u=Math.max(s,r,a),d=Math.max(o,c,l),x=n.next;for(;x!==e;){if(x.x>=h&&x.x<=u&&x.y>=f&&x.y<=d&&Ir(s,o,r,c,a,l,x.x,x.y)&&kt(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Nd(i,e,t,n){let s=i.prev,r=i,a=i.next;if(kt(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,f=r.y,u=a.y,d=Math.min(o,c,l),x=Math.min(h,f,u),g=Math.max(o,c,l),m=Math.max(h,f,u),p=fl(d,x,e,t,n),M=fl(g,m,e,t,n),v=i.prevZ,_=i.nextZ;for(;v&&v.z>=p&&_&&_.z<=M;){if(v.x>=d&&v.x<=g&&v.y>=x&&v.y<=m&&v!==s&&v!==a&&Ir(o,h,c,f,l,u,v.x,v.y)&&kt(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=d&&_.x<=g&&_.y>=x&&_.y<=m&&_!==s&&_!==a&&Ir(o,h,c,f,l,u,_.x,_.y)&&kt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=p;){if(v.x>=d&&v.x<=g&&v.y>=x&&v.y<=m&&v!==s&&v!==a&&Ir(o,h,c,f,l,u,v.x,v.y)&&kt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=M;){if(_.x>=d&&_.x<=g&&_.y>=x&&_.y<=m&&_!==s&&_!==a&&Ir(o,h,c,f,l,u,_.x,_.y)&&kt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Fd(i,e){let t=i;do{let n=t.prev,s=t.next.next;!ar(n,s)&&Uu(n,t,t.next,s)&&$r(n,s)&&$r(s,n)&&(e.push(n.i,t.i,s.i),Jr(t),Jr(t.next),t=i=s),t=t.next}while(t!==i);return Ss(t)}function Od(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&qd(a,o)){let c=Nu(a,o);a=Ss(a,a.next),c=Ss(c,c.next),Zr(a,e,t,n,s,r,0),Zr(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Bd(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=Du(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Xd(l))}s.sort(zd);for(let r=0;r<s.length;r++)t=kd(s[r],t);return t}function zd(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function kd(i,e){let t=Vd(i,e);if(!t)return e;let n=Nu(t,i);return Ss(n,n.next),Ss(t,t.next)}function Vd(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(ar(i,t))return t;do{if(ar(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Lu(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);$r(t,i)&&(f<h||f===h&&(t.x>a.x||t.x===a.x&&Gd(a,t)))&&(a=t,h=f)}t=t.next}while(t!==o);return a}function Gd(i,e){return kt(i.prev,i,e.prev)<0&&kt(e.next,i,i.next)<0}function Hd(i,e,t,n){let s=i;do s.z===0&&(s.z=fl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Wd(s)}function Wd(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function fl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Xd(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Lu(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Ir(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Lu(i,e,t,n,s,r,a,o)}function qd(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Yd(i,e)&&($r(i,e)&&$r(e,i)&&Zd(i,e)&&(kt(i.prev,i,e.prev)||kt(i,e.prev,e))||ar(i,e)&&kt(i.prev,i,i.next)>0&&kt(e.prev,e,e.next)>0)}function kt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ar(i,e){return i.x===e.x&&i.y===e.y}function Uu(i,e,t,n){let s=Ja(kt(i,e,t)),r=Ja(kt(i,e,n)),a=Ja(kt(t,n,i)),o=Ja(kt(t,n,e));return!!(s!==r&&a!==o||s===0&&$a(i,t,e)||r===0&&$a(i,n,e)||a===0&&$a(t,i,n)||o===0&&$a(t,e,n))}function $a(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ja(i){return i>0?1:i<0?-1:0}function Yd(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Uu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function $r(i,e){return kt(i.prev,i,i.next)<0?kt(i,e,i.next)>=0&&kt(i,i.prev,e)>=0:kt(i,e,i.prev)<0||kt(i,i.next,e)<0}function Zd(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Nu(i,e){let t=dl(i.i,i.x,i.y),n=dl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Fh(i,e,t,n){let s=dl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Jr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function dl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function $d(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var pl=class{static triangulate(e,t,n=2){return Ld(e,t,n)}},or=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Oh(e),Bh(n,e);let a=e.length;t.forEach(Oh);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,Bh(n,t[c]);let o=pl.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Oh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Bh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Oi=class i extends Bn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,f=e/o,u=t/c,d=[],x=[],g=[],m=[];for(let p=0;p<h;p++){let M=p*u-a;for(let v=0;v<l;v++){let _=v*f-r;x.push(_,-M,0),g.push(0,0,1),m.push(v/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<o;M++){let v=M+l*p,_=M+l*(p+1),E=M+1+l*(p+1),S=M+1+l*p;d.push(v,_,S),d.push(_,E,S)}this.setIndex(d),this.setAttribute("position",new Kt(x,3)),this.setAttribute("normal",new Kt(g,3)),this.setAttribute("uv",new Kt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Bi=class extends Fi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dc,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Mn=class extends Fi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dc,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=Ro,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},lo=class extends Fi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ho=class extends Fi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ka(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Jd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ws=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},uo=class extends ws{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ol,endingEnd:ol}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case cl:r=e,o=2*t-n;break;case ll:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case cl:a=e,c=2*n-t;break;case ll:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,x=(n-t)/(s-t),g=x*x,m=g*x,p=-u*m+2*u*g-u*x,M=(1+u)*m+(-1.5-2*u)*g+(-.5+u)*x+1,v=(-1-d)*m+(1.5+d)*g+.5*x,_=d*m-d*g;for(let E=0;E!==o;++E)r[E]=p*a[h+E]+M*a[l+E]+v*a[c+E]+_*a[f+E];return r}},fo=class extends ws{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*f+a[c+u]*h;return r}},po=class extends ws{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},zn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ka(t,this.TimeBufferType),this.values=Ka(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ka(e.times,Array),values:Ka(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new po(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new fo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new uo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Lr:t=this.InterpolantFactoryMethodDiscrete;break;case no:t=this.InterpolantFactoryMethodLinear;break;case ja:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return rt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Lr;case this.InterpolantFactoryMethodLinear:return no;case this.InterpolantFactoryMethodSmooth:return ja}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(dt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(dt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){dt("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){dt("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Jd(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){dt("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ja,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let f=o*n,u=f-n,d=f+n;for(let x=0;x!==n;++x){let g=t[f+x];if(g!==t[u+x]||g!==t[d+x]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};zn.prototype.ValueTypeName="";zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=no;var Qi=class extends zn{constructor(e,t,n){super(e,t,n)}};Qi.prototype.ValueTypeName="bool";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=Lr;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var mo=class extends zn{constructor(e,t,n,s){super(e,t,n,s)}};mo.prototype.ValueTypeName="color";var xo=class extends zn{constructor(e,t,n,s){super(e,t,n,s)}};xo.prototype.ValueTypeName="number";var go=class extends ws{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)Ni.slerpFlat(r,0,a,l-o,a,l,c);return r}},Kr=class extends zn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new go(this.times,this.values,this.getValueSize(),e)}};Kr.prototype.ValueTypeName="quaternion";Kr.prototype.InterpolantFactoryMethodSmooth=void 0;var es=class extends zn{constructor(e,t,n){super(e,t,n)}};es.prototype.ValueTypeName="string";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=Lr;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var vo=class extends zn{constructor(e,t,n,s){super(e,t,n,s)}};vo.prototype.ValueTypeName="vector";var _o=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let d=l[f],x=l[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Fu=new _o,yo=class{constructor(e){this.manager=e!==void 0?e:Fu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};yo.DEFAULT_MATERIAL_NAME="__DEFAULT";var jr=class extends Bt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Qr=class extends jr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},al=new wt,zh=new $,kh=new $,ml=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.mapType=kn,this.map=null,this.mapPass=null,this.matrix=new wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ji,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new Vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;zh.setFromMatrixPosition(e.matrixWorld),t.position.copy(zh),kh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(kh),t.updateMatrixWorld(),al.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(al,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(al)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var ea=class extends Gr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},xl=class extends ml{constructor(){super(new ea(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ta=class extends jr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.shadow=new xl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var bo=class extends gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Fl="\\[\\]\\.:\\/",Kd=new RegExp("["+Fl+"]","g"),Ol="[^"+Fl+"]",jd="[^"+Fl.replace("\\.","")+"]",Qd=/((?:WC+[\/:])*)/.source.replace("WC",Ol),ep=/(WCOD+)?/.source.replace("WCOD",jd),tp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ol),np=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ol),ip=new RegExp("^"+Qd+ep+tp+np+"$"),sp=["material","materials","bones","map"],gl=class{constructor(e,t,n){let s=n||Pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Pt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Kd,"")}static parseTrackName(e){let t=ip.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);sp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){rt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){dt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){dt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){dt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){dt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){dt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;dt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pt.Composite=gl;Pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pt.prototype.GetterByBindingType=[Pt.prototype._getValue_direct,Pt.prototype._getValue_array,Pt.prototype._getValue_arrayElement,Pt.prototype._getValue_toArray];Pt.prototype.SetterByBindingTypeAndVersioning=[[Pt.prototype._setValue_direct,Pt.prototype._setValue_direct_setNeedsUpdate,Pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_array,Pt.prototype._setValue_array_setNeedsUpdate,Pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_arrayElement,Pt.prototype._setValue_arrayElement_setNeedsUpdate,Pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_fromArray,Pt.prototype._setValue_fromArray_setNeedsUpdate,Pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var m1=new Float32Array(1);function Bl(i,e,t,n){let s=rp(n);switch(t){case El:return i*e;case fr:return i*e/s.components*s.byteLength;case No:return i*e/s.components*s.byteLength;case Fo:return i*e*2/s.components*s.byteLength;case Oo:return i*e*2/s.components*s.byteLength;case Cl:return i*e*3/s.components*s.byteLength;case In:return i*e*4/s.components*s.byteLength;case Bo:return i*e*4/s.components*s.byteLength;case ra:case aa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case oa:case ca:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ko:case Go:return Math.max(i,16)*Math.max(e,8)/4;case zo:case Vo:return Math.max(i,8)*Math.max(e,8)/2;case Ho:case Wo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case qo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Zo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case $o:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Jo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ko:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case jo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Qo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ec:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case tc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case nc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ic:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case sc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case rc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ac:case oc:case cc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case lc:case hc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case uc:case fc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function rp(i){switch(i){case kn:case Sl:return{byteLength:1,components:1};case lr:case wl:case qn:return{byteLength:2,components:1};case Lo:case Uo:return{byteLength:2,components:4};case Mi:case Do:case si:return{byteLength:4,components:1};case Tl:case Al:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"181"}}));typeof window<"u"&&(window.__THREE__?rt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="181");function af(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function op(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,f=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,c,l){let h=c.array,f=c.updateRanges;if(i.bindBuffer(l,o),f.length===0)i.bufferSubData(l,0,h);else{f.sort((d,x)=>d.start-x.start);let u=0;for(let d=1;d<f.length;d++){let x=f[u],g=f[d];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++u,f[u]=g)}f.length=u+1;for(let d=0,x=f.length;d<x;d++){let g=f[d];i.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var cp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lp=`#ifdef USE_ALPHAHASH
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
#endif`,hp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,up=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pp=`#ifdef USE_AOMAP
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
#endif`,mp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xp=`#ifdef USE_BATCHING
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
#endif`,gp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_p=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bp=`#ifdef USE_IRIDESCENCE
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
#endif`,Mp=`#ifdef USE_BUMPMAP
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
#endif`,Sp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Tp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ap=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ep=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Cp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Rp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ip=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Pp=`#define PI 3.141592653589793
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
} // validated`,Dp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Lp=`vec3 transformedNormal = objectNormal;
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
#endif`,Up=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Np=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Op=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bp="gl_FragColor = linearToOutputTexel( gl_FragColor );",zp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kp=`#ifdef USE_ENVMAP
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
#endif`,Vp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Gp=`#ifdef USE_ENVMAP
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
#endif`,Hp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wp=`#ifdef USE_ENVMAP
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
#endif`,Xp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$p=`#ifdef USE_GRADIENTMAP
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
}`,Jp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Kp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qp=`uniform bool receiveShadow;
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
#endif`,e0=`#ifdef USE_ENVMAP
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
#endif`,t0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,n0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,i0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,s0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,r0=`PhysicalMaterial material;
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
#endif`,a0=`uniform sampler2D dfgLUT;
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
}`,o0=`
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
#endif`,c0=`#if defined( RE_IndirectDiffuse )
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
#endif`,l0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,h0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,u0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,f0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,p0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,m0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,x0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,g0=`#if defined( USE_POINTS_UV )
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
#endif`,v0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,y0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,b0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,M0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S0=`#ifdef USE_MORPHTARGETS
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
#endif`,w0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,A0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,E0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,R0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,I0=`#ifdef USE_NORMALMAP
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
#endif`,D0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,L0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,U0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,N0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,F0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,O0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,B0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,z0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,k0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,V0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,G0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,H0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,W0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,X0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,q0=`float getShadowMask() {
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
}`,Y0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Z0=`#ifdef USE_SKINNING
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
#endif`,$0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,J0=`#ifdef USE_SKINNING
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
#endif`,K0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,j0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Q0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,em=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,tm=`#ifdef USE_TRANSMISSION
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
#endif`,nm=`#ifdef USE_TRANSMISSION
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
#endif`,im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,am=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,om=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cm=`uniform sampler2D t2D;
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
}`,lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dm=`#include <common>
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
}`,pm=`#if DEPTH_PACKING == 3200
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
}`,mm=`#define DISTANCE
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
}`,xm=`#define DISTANCE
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
}`,gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_m=`uniform float scale;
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
}`,ym=`uniform vec3 diffuse;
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
}`,bm=`#include <common>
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
}`,Mm=`uniform vec3 diffuse;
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
}`,Sm=`#define LAMBERT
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
}`,wm=`#define LAMBERT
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
}`,Tm=`#define MATCAP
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
}`,Am=`#define MATCAP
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
}`,Em=`#define NORMAL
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
}`,Cm=`#define NORMAL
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
}`,Rm=`#define PHONG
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
}`,Im=`#define PHONG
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
}`,Pm=`#define STANDARD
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
}`,Dm=`#define STANDARD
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
}`,Lm=`#define TOON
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
}`,Um=`#define TOON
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
}`,Nm=`uniform float size;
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
}`,Fm=`uniform vec3 diffuse;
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
}`,Om=`#include <common>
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
}`,Bm=`uniform vec3 color;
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
}`,zm=`uniform float rotation;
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
}`,km=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:cp,alphahash_pars_fragment:lp,alphamap_fragment:hp,alphamap_pars_fragment:up,alphatest_fragment:fp,alphatest_pars_fragment:dp,aomap_fragment:pp,aomap_pars_fragment:mp,batching_pars_vertex:xp,batching_vertex:gp,begin_vertex:vp,beginnormal_vertex:_p,bsdfs:yp,iridescence_fragment:bp,bumpmap_pars_fragment:Mp,clipping_planes_fragment:Sp,clipping_planes_pars_fragment:wp,clipping_planes_pars_vertex:Tp,clipping_planes_vertex:Ap,color_fragment:Ep,color_pars_fragment:Cp,color_pars_vertex:Rp,color_vertex:Ip,common:Pp,cube_uv_reflection_fragment:Dp,defaultnormal_vertex:Lp,displacementmap_pars_vertex:Up,displacementmap_vertex:Np,emissivemap_fragment:Fp,emissivemap_pars_fragment:Op,colorspace_fragment:Bp,colorspace_pars_fragment:zp,envmap_fragment:kp,envmap_common_pars_fragment:Vp,envmap_pars_fragment:Gp,envmap_pars_vertex:Hp,envmap_physical_pars_fragment:e0,envmap_vertex:Wp,fog_vertex:Xp,fog_pars_vertex:qp,fog_fragment:Yp,fog_pars_fragment:Zp,gradientmap_pars_fragment:$p,lightmap_pars_fragment:Jp,lights_lambert_fragment:Kp,lights_lambert_pars_fragment:jp,lights_pars_begin:Qp,lights_toon_fragment:t0,lights_toon_pars_fragment:n0,lights_phong_fragment:i0,lights_phong_pars_fragment:s0,lights_physical_fragment:r0,lights_physical_pars_fragment:a0,lights_fragment_begin:o0,lights_fragment_maps:c0,lights_fragment_end:l0,logdepthbuf_fragment:h0,logdepthbuf_pars_fragment:u0,logdepthbuf_pars_vertex:f0,logdepthbuf_vertex:d0,map_fragment:p0,map_pars_fragment:m0,map_particle_fragment:x0,map_particle_pars_fragment:g0,metalnessmap_fragment:v0,metalnessmap_pars_fragment:_0,morphinstance_vertex:y0,morphcolor_vertex:b0,morphnormal_vertex:M0,morphtarget_pars_vertex:S0,morphtarget_vertex:w0,normal_fragment_begin:T0,normal_fragment_maps:A0,normal_pars_fragment:E0,normal_pars_vertex:C0,normal_vertex:R0,normalmap_pars_fragment:I0,clearcoat_normal_fragment_begin:P0,clearcoat_normal_fragment_maps:D0,clearcoat_pars_fragment:L0,iridescence_pars_fragment:U0,opaque_fragment:N0,packing:F0,premultiplied_alpha_fragment:O0,project_vertex:B0,dithering_fragment:z0,dithering_pars_fragment:k0,roughnessmap_fragment:V0,roughnessmap_pars_fragment:G0,shadowmap_pars_fragment:H0,shadowmap_pars_vertex:W0,shadowmap_vertex:X0,shadowmask_pars_fragment:q0,skinbase_vertex:Y0,skinning_pars_vertex:Z0,skinning_vertex:$0,skinnormal_vertex:J0,specularmap_fragment:K0,specularmap_pars_fragment:j0,tonemapping_fragment:Q0,tonemapping_pars_fragment:em,transmission_fragment:tm,transmission_pars_fragment:nm,uv_pars_fragment:im,uv_pars_vertex:sm,uv_vertex:rm,worldpos_vertex:am,background_vert:om,background_frag:cm,backgroundCube_vert:lm,backgroundCube_frag:hm,cube_vert:um,cube_frag:fm,depth_vert:dm,depth_frag:pm,distanceRGBA_vert:mm,distanceRGBA_frag:xm,equirect_vert:gm,equirect_frag:vm,linedashed_vert:_m,linedashed_frag:ym,meshbasic_vert:bm,meshbasic_frag:Mm,meshlambert_vert:Sm,meshlambert_frag:wm,meshmatcap_vert:Tm,meshmatcap_frag:Am,meshnormal_vert:Em,meshnormal_frag:Cm,meshphong_vert:Rm,meshphong_frag:Im,meshphysical_vert:Pm,meshphysical_frag:Dm,meshtoon_vert:Lm,meshtoon_frag:Um,points_vert:Nm,points_frag:Fm,shadow_vert:Om,shadow_frag:Bm,sprite_vert:zm,sprite_frag:km},be={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},Si={basic:{uniforms:_n([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:_n([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new qe(0)}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:_n([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:_n([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:_n([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new qe(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:_n([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:_n([be.points,be.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:_n([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:_n([be.common,be.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:_n([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:_n([be.sprite,be.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distanceRGBA:{uniforms:_n([be.common,be.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distanceRGBA_vert,fragmentShader:st.distanceRGBA_frag},shadow:{uniforms:_n([be.lights,be.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};Si.physical={uniforms:_n([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var pc={r:0,b:0,g:0},Cs=new Xn,Vm=new wt;function Gm(i,e,t,n,s,r,a){let o=new qe(0),c=r===!0?0:1,l,h,f=null,u=0,d=null;function x(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?t:e).get(_)),_}function g(v){let _=!1,E=x(v);E===null?p(o,c):E&&E.isColor&&(p(E,1),_=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,a):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,_){let E=x(_);E&&(E.isCubeTexture||E.mapping===ia)?(h===void 0&&(h=new en(new sr(1,1,1),new Rn({name:"BackgroundCubeMaterial",uniforms:Es(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,I,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Cs.copy(_.backgroundRotation),Cs.x*=-1,Cs.y*=-1,Cs.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Cs.y*=-1,Cs.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Vm.makeRotationFromEuler(Cs)),h.material.toneMapped=gt.getTransfer(E.colorSpace)!==St,(f!==E||u!==E.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=E,u=E.version,d=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new en(new Oi(2,2),new Rn({name:"BackgroundMaterial",uniforms:Es(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=gt.getTransfer(E.colorSpace)!==St,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(f!==E||u!==E.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,f=E,u=E.version,d=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,_){v.getRGB(pc,Nl(i)),n.buffers.color.setClear(pc.r,pc.g,pc.b,_,a)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,_=1){o.set(v),c=_,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(o,c)},render:g,addToRenderList:m,dispose:M}}function Hm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(b,T,U,L,O){let B=!1,H=f(L,U,T);r!==H&&(r=H,l(r.object)),B=d(b,L,U,O),B&&x(b,L,U,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,_(b,T,U,L),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function f(b,T,U){let L=U.wireframe===!0,O=n[b.id];O===void 0&&(O={},n[b.id]=O);let B=O[T.id];B===void 0&&(B={},O[T.id]=B);let H=B[L];return H===void 0&&(H=u(c()),B[L]=H),H}function u(b){let T=[],U=[],L=[];for(let O=0;O<t;O++)T[O]=0,U[O]=0,L[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:U,attributeDivisors:L,object:b,attributes:{},index:null}}function d(b,T,U,L){let O=r.attributes,B=T.attributes,H=0,Q=U.getAttributes();for(let z in Q)if(Q[z].location>=0){let ne=O[z],Be=B[z];if(Be===void 0&&(z==="instanceMatrix"&&b.instanceMatrix&&(Be=b.instanceMatrix),z==="instanceColor"&&b.instanceColor&&(Be=b.instanceColor)),ne===void 0||ne.attribute!==Be||Be&&ne.data!==Be.data)return!0;H++}return r.attributesNum!==H||r.index!==L}function x(b,T,U,L){let O={},B=T.attributes,H=0,Q=U.getAttributes();for(let z in Q)if(Q[z].location>=0){let ne=B[z];ne===void 0&&(z==="instanceMatrix"&&b.instanceMatrix&&(ne=b.instanceMatrix),z==="instanceColor"&&b.instanceColor&&(ne=b.instanceColor));let Be={};Be.attribute=ne,ne&&ne.data&&(Be.data=ne.data),O[z]=Be,H++}r.attributes=O,r.attributesNum=H,r.index=L}function g(){let b=r.newAttributes;for(let T=0,U=b.length;T<U;T++)b[T]=0}function m(b){p(b,0)}function p(b,T){let U=r.newAttributes,L=r.enabledAttributes,O=r.attributeDivisors;U[b]=1,L[b]===0&&(i.enableVertexAttribArray(b),L[b]=1),O[b]!==T&&(i.vertexAttribDivisor(b,T),O[b]=T)}function M(){let b=r.newAttributes,T=r.enabledAttributes;for(let U=0,L=T.length;U<L;U++)T[U]!==b[U]&&(i.disableVertexAttribArray(U),T[U]=0)}function v(b,T,U,L,O,B,H){H===!0?i.vertexAttribIPointer(b,T,U,O,B):i.vertexAttribPointer(b,T,U,L,O,B)}function _(b,T,U,L){g();let O=L.attributes,B=U.getAttributes(),H=T.defaultAttributeValues;for(let Q in B){let z=B[Q];if(z.location>=0){let se=O[Q];if(se===void 0&&(Q==="instanceMatrix"&&b.instanceMatrix&&(se=b.instanceMatrix),Q==="instanceColor"&&b.instanceColor&&(se=b.instanceColor)),se!==void 0){let ne=se.normalized,Be=se.itemSize,Ye=e.get(se);if(Ye===void 0)continue;let He=Ye.buffer,Je=Ye.type,ft=Ye.bytesPerElement,X=Je===i.INT||Je===i.UNSIGNED_INT||se.gpuType===Do;if(se.isInterleavedBufferAttribute){let ie=se.data,xe=ie.stride,Ee=se.offset;if(ie.isInstancedInterleavedBuffer){for(let Ue=0;Ue<z.locationSize;Ue++)p(z.location+Ue,ie.meshPerAttribute);b.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Ue=0;Ue<z.locationSize;Ue++)m(z.location+Ue);i.bindBuffer(i.ARRAY_BUFFER,He);for(let Ue=0;Ue<z.locationSize;Ue++)v(z.location+Ue,Be/z.locationSize,Je,ne,xe*ft,(Ee+Be/z.locationSize*Ue)*ft,X)}else{if(se.isInstancedBufferAttribute){for(let ie=0;ie<z.locationSize;ie++)p(z.location+ie,se.meshPerAttribute);b.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let ie=0;ie<z.locationSize;ie++)m(z.location+ie);i.bindBuffer(i.ARRAY_BUFFER,He);for(let ie=0;ie<z.locationSize;ie++)v(z.location+ie,Be/z.locationSize,Je,ne,Be*ft,Be/z.locationSize*ie*ft,X)}}else if(H!==void 0){let ne=H[Q];if(ne!==void 0)switch(ne.length){case 2:i.vertexAttrib2fv(z.location,ne);break;case 3:i.vertexAttrib3fv(z.location,ne);break;case 4:i.vertexAttrib4fv(z.location,ne);break;default:i.vertexAttrib1fv(z.location,ne)}}}}M()}function E(){D();for(let b in n){let T=n[b];for(let U in T){let L=T[U];for(let O in L)h(L[O].object),delete L[O];delete T[U]}delete n[b]}}function S(b){if(n[b.id]===void 0)return;let T=n[b.id];for(let U in T){let L=T[U];for(let O in L)h(L[O].object),delete L[O];delete T[U]}delete n[b.id]}function I(b){for(let T in n){let U=n[T];if(U[b.id]===void 0)continue;let L=U[b.id];for(let O in L)h(L[O].object),delete L[O];delete U[b.id]}}function D(){y(),a=!0,r!==s&&(r=s,l(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:y,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfProgram:I,initAttributes:g,enableAttribute:m,disableUnusedAttributes:M}}function Wm(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),t.update(h,n,f))}function o(l,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let d=0;for(let x=0;x<f;x++)d+=h[x];t.update(d,n,1)}function c(l,h,f,u){if(f===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let x=0;x<l.length;x++)a(l[x],h[x],u[x]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,f);let x=0;for(let g=0;g<f;g++)x+=h[g]*u[g];t.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Xm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let I=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(I){return!(I!==In&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(I){let D=I===qn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==kn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==si&&!D)}function c(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(rt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=x>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:E,maxSamples:S}}function qm(i){let e=this,t=null,n=0,s=!1,r=!1,a=new mi,o=new ct,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let x=f.clippingPlanes,g=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!s||x===null||x.length===0||r&&!m)r?h(null):l();else{let M=r?0:n,v=M*4,_=p.clippingState||null;c.value=_,_=h(x,u,v,d);for(let E=0;E!==v;++E)_[E]=t[E];p.clippingState=_,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,d,x){let g=f!==null?f.length:0,m=null;if(g!==0){if(m=c.value,x!==!0||m===null){let p=d+g*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,_=d;v!==g;++v,_+=4)a.copy(f[v]).applyMatrix4(M,o),a.normal.toArray(m,_),m[_+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function Ym(i){let e=new WeakMap;function t(a,o){return o===cr?a.mapping=Ts:o===Io&&(a.mapping=As),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===cr||o===Io)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new co(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var ns=4,Ou=[.125,.215,.35,.446,.526,.582],Is=20,Zm=256,la=new ea,Bu=new qe,zl=null,kl=0,Vl=0,Gl=!1,$m=new $,xc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=$m}=r;zl=this._renderer.getRenderTarget(),kl=this._renderer.getActiveCubeFace(),Vl=this._renderer.getActiveMipmapLevel(),Gl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ku(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(zl,kl,Vl),this._renderer.xr.enabled=Gl,e.scissorTest=!1,pr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ts||e.mapping===As?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),zl=this._renderer.getRenderTarget(),kl=this._renderer.getActiveCubeFace(),Vl=this._renderer.getActiveMipmapLevel(),Gl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Xt,minFilter:Xt,generateMipmaps:!1,type:qn,format:In,colorSpace:Li,depthBuffer:!1},s=zu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zu(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Jm(r)),this._blurMaterial=jm(r,e,t),this._ggxMaterial=Km(r,e,t)}return s}_compileMaterial(e){let t=new en(new Bn,e);this._renderer.compile(t,la)}_sceneToCubeUV(e,t,n,s,r){let c=new gn(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,d=f.toneMapping;f.getClearColor(Bu),f.toneMapping=zi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new en(new sr,new zr({name:"PMREM.Background",side:Sn,depthWrite:!1,depthTest:!1})));let g=this._backgroundBox,m=g.material,p=!1,M=e.background;M?M.isColor&&(m.color.copy(M),e.background=null,p=!0):(m.color.copy(Bu),p=!0);for(let v=0;v<6;v++){let _=v%3;_===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[v],r.y,r.z)):_===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[v]));let E=this._cubeSize;pr(s,_*E,v>2?E:0,E,E),f.setRenderTarget(s),p&&f.render(g,c),f.render(e,c)}f.toneMapping=d,f.autoClear=u,e.background=M}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Ts||e.mapping===As;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ku());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;pr(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,la)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let c=a.uniforms,l=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),f=Math.sqrt(l*l-h*h),u=.05+l*.95,d=f*u,{_lodMax:x}=this,g=this._sizeLods[n],m=3*g*(n>x-ns?n-x+ns:0),p=4*(this._cubeSize-g);c.envMap.value=e.texture,c.roughness.value=d,c.mipInt.value=x-t,pr(r,m,p,3*g,2*g),s.setRenderTarget(r),s.render(o,la),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=x-n,pr(e,m,p,3*g,2*g),s.setRenderTarget(e),s.render(o,la)}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&dt("blur direction must be either latitudinal or longitudinal!");let h=3,f=this._lodMeshes[s];f.material=l;let u=l.uniforms,d=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Is-1),g=r/x,m=isFinite(r)?1+Math.floor(h*g):Is;m>Is&&rt(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Is}`);let p=[],M=0;for(let I=0;I<Is;++I){let D=I/g,y=Math.exp(-D*D/2);p.push(y),I===0?M+=y:I<m&&(M+=2*y)}for(let I=0;I<p.length;I++)p[I]=p[I]/M;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:v}=this;u.dTheta.value=x,u.mipInt.value=v-n;let _=this._sizeLods[s],E=3*_*(s>v-ns?s-v+ns:0),S=4*(this._cubeSize-_);pr(t,E,S,3*_,2*_),c.setRenderTarget(t),c.render(f,la)}};function Jm(i){let e=[],t=[],n=[],s=i,r=i-ns+1+Ou.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-ns?c=Ou[a-i+ns-1]:a===0&&(c=0),t.push(c);let l=1/(o-2),h=-l,f=1+l,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,x=6,g=3,m=2,p=1,M=new Float32Array(g*x*d),v=new Float32Array(m*x*d),_=new Float32Array(p*x*d);for(let S=0;S<d;S++){let I=S%3*2/3-1,D=S>2?0:-1,y=[I,D,0,I+2/3,D,0,I+2/3,D+1,0,I,D,0,I+2/3,D+1,0,I,D+1,0];M.set(y,g*x*S),v.set(u,m*x*S);let b=[S,S,S,S,S,S];_.set(b,p*x*S)}let E=new Bn;E.setAttribute("position",new En(M,g)),E.setAttribute("uv",new En(v,m)),E.setAttribute("faceIndex",new En(_,p)),n.push(new en(E,null)),s>ns&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function zu(i,e,t){let n=new On(i,e,t);return n.texture.mapping=ia,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function pr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Km(i,e,t){return new Rn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Zm,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:vc(),fragmentShader:`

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
		`,blending:yi,depthTest:!1,depthWrite:!1})}function jm(i,e,t){let n=new Float32Array(Is),s=new $(0,1,0);return new Rn({name:"SphericalGaussianBlur",defines:{n:Is,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:vc(),fragmentShader:`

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
		`,blending:yi,depthTest:!1,depthWrite:!1})}function ku(){return new Rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vc(),fragmentShader:`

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
		`,blending:yi,depthTest:!1,depthWrite:!1})}function Vu(){return new Rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:yi,depthTest:!1,depthWrite:!1})}function vc(){return`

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
	`}function Qm(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===cr||c===Io,h=c===Ts||c===As;if(l||h){let f=e.get(o),u=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new xc(i)),f=l?t.fromEquirectangular(o,f):t.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{let d=o.image;return l&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new xc(i)),f=l?t.fromEquirectangular(o):t.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function ex(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&tr("WebGLRenderer: "+n+" extension not supported."),s}}}function tx(i,e,t,n){let s={},r=new WeakMap;function a(f){let u=f.target;u.index!==null&&e.remove(u.index);for(let x in u.attributes)e.remove(u.attributes[x]);u.removeEventListener("dispose",a),delete s[u.id];let d=r.get(u);d&&(e.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(f,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,t.memory.geometries++),u}function c(f){let u=f.attributes;for(let d in u)e.update(u[d],i.ARRAY_BUFFER)}function l(f){let u=[],d=f.index,x=f.attributes.position,g=0;if(d!==null){let M=d.array;g=d.version;for(let v=0,_=M.length;v<_;v+=3){let E=M[v+0],S=M[v+1],I=M[v+2];u.push(E,S,S,I,I,E)}}else if(x!==void 0){let M=x.array;g=x.version;for(let v=0,_=M.length/3-1;v<_;v+=3){let E=v+0,S=v+1,I=v+2;u.push(E,S,S,I,I,E)}}else return;let m=new(Dl(u)?Vr:kr)(u,1);m.version=g;let p=r.get(f);p&&e.remove(p),r.set(f,m)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&l(f)}else l(f);return r.get(f)}return{get:o,update:c,getWireframeAttribute:h}}function nx(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function l(u,d,x){x!==0&&(i.drawElementsInstanced(n,d,r,u*a,x),t.update(d,n,x))}function h(u,d,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,x);let m=0;for(let p=0;p<x;p++)m+=d[p];t.update(m,n,1)}function f(u,d,x,g){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)l(u[p]/a,d[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,g,0,x);let p=0;for(let M=0;M<x;M++)p+=d[M]*g[M];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function ix(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:dt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function sx(i,e,t){let n=new WeakMap,s=new Vt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let y=function(){I.dispose(),n.delete(o),o.removeEventListener("dispose",y)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],v=0;d===!0&&(v=1),x===!0&&(v=2),g===!0&&(v=3);let _=o.attributes.position.count*v,E=1;_>e.maxTextureSize&&(E=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let S=new Float32Array(_*E*4*f),I=new Or(S,_,E,f);I.type=si,I.needsUpdate=!0;let D=v*4;for(let b=0;b<f;b++){let T=m[b],U=p[b],L=M[b],O=_*E*4*b;for(let B=0;B<T.count;B++){let H=B*D;d===!0&&(s.fromBufferAttribute(T,B),S[O+H+0]=s.x,S[O+H+1]=s.y,S[O+H+2]=s.z,S[O+H+3]=0),x===!0&&(s.fromBufferAttribute(U,B),S[O+H+4]=s.x,S[O+H+5]=s.y,S[O+H+6]=s.z,S[O+H+7]=0),g===!0&&(s.fromBufferAttribute(L,B),S[O+H+8]=s.x,S[O+H+9]=s.y,S[O+H+10]=s.z,S[O+H+11]=L.itemSize===4?s.w:1)}}u={count:f,texture:I,size:new ot(_,E)},n.set(o,u),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let g=0;g<l.length;g++)d+=l[g];let x=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function rx(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,f=e.get(c,h);if(s.get(f)!==l&&(e.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return f}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var of=new fn,Gu=new Ms(1,1),cf=new Or,lf=new ro,hf=new Hr,Hu=[],Wu=[],Xu=new Float32Array(16),qu=new Float32Array(9),Yu=new Float32Array(4);function xr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Hu[s];if(r===void 0&&(r=new Float32Array(s),Hu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function tn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function nn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function _c(i,e){let t=Wu[e];t===void 0&&(t=new Int32Array(e),Wu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function ax(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function ox(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2fv(this.addr,e),nn(t,e)}}function cx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(tn(t,e))return;i.uniform3fv(this.addr,e),nn(t,e)}}function lx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4fv(this.addr,e),nn(t,e)}}function hx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;Yu.set(n),i.uniformMatrix2fv(this.addr,!1,Yu),nn(t,n)}}function ux(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;qu.set(n),i.uniformMatrix3fv(this.addr,!1,qu),nn(t,n)}}function fx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;Xu.set(n),i.uniformMatrix4fv(this.addr,!1,Xu),nn(t,n)}}function dx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function px(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2iv(this.addr,e),nn(t,e)}}function mx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;i.uniform3iv(this.addr,e),nn(t,e)}}function xx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4iv(this.addr,e),nn(t,e)}}function gx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function vx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2uiv(this.addr,e),nn(t,e)}}function _x(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;i.uniform3uiv(this.addr,e),nn(t,e)}}function yx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4uiv(this.addr,e),nn(t,e)}}function bx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Gu.compareFunction=Rl,r=Gu):r=of,t.setTexture2D(e||r,s)}function Mx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||lf,s)}function Sx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||hf,s)}function wx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||cf,s)}function Tx(i){switch(i){case 5126:return ax;case 35664:return ox;case 35665:return cx;case 35666:return lx;case 35674:return hx;case 35675:return ux;case 35676:return fx;case 5124:case 35670:return dx;case 35667:case 35671:return px;case 35668:case 35672:return mx;case 35669:case 35673:return xx;case 5125:return gx;case 36294:return vx;case 36295:return _x;case 36296:return yx;case 35678:case 36198:case 36298:case 36306:case 35682:return bx;case 35679:case 36299:case 36307:return Mx;case 35680:case 36300:case 36308:case 36293:return Sx;case 36289:case 36303:case 36311:case 36292:return wx}}function Ax(i,e){i.uniform1fv(this.addr,e)}function Ex(i,e){let t=xr(e,this.size,2);i.uniform2fv(this.addr,t)}function Cx(i,e){let t=xr(e,this.size,3);i.uniform3fv(this.addr,t)}function Rx(i,e){let t=xr(e,this.size,4);i.uniform4fv(this.addr,t)}function Ix(i,e){let t=xr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Px(i,e){let t=xr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Dx(i,e){let t=xr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Lx(i,e){i.uniform1iv(this.addr,e)}function Ux(i,e){i.uniform2iv(this.addr,e)}function Nx(i,e){i.uniform3iv(this.addr,e)}function Fx(i,e){i.uniform4iv(this.addr,e)}function Ox(i,e){i.uniform1uiv(this.addr,e)}function Bx(i,e){i.uniform2uiv(this.addr,e)}function zx(i,e){i.uniform3uiv(this.addr,e)}function kx(i,e){i.uniform4uiv(this.addr,e)}function Vx(i,e,t){let n=this.cache,s=e.length,r=_c(t,s);tn(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||of,r[a])}function Gx(i,e,t){let n=this.cache,s=e.length,r=_c(t,s);tn(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||lf,r[a])}function Hx(i,e,t){let n=this.cache,s=e.length,r=_c(t,s);tn(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||hf,r[a])}function Wx(i,e,t){let n=this.cache,s=e.length,r=_c(t,s);tn(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||cf,r[a])}function Xx(i){switch(i){case 5126:return Ax;case 35664:return Ex;case 35665:return Cx;case 35666:return Rx;case 35674:return Ix;case 35675:return Px;case 35676:return Dx;case 5124:case 35670:return Lx;case 35667:case 35671:return Ux;case 35668:case 35672:return Nx;case 35669:case 35673:return Fx;case 5125:return Ox;case 36294:return Bx;case 36295:return zx;case 36296:return kx;case 35678:case 36198:case 36298:case 36306:case 35682:return Vx;case 35679:case 36299:case 36307:return Gx;case 35680:case 36300:case 36308:case 36293:return Hx;case 36289:case 36303:case 36311:case 36292:return Wx}}var Wl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Tx(t.type)}},Xl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Xx(t.type)}},ql=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Hl=/(\w+)(\])?(\[|\.)?/g;function Zu(i,e){i.seq.push(e),i.map[e.id]=e}function qx(i,e,t){let n=i.name,s=n.length;for(Hl.lastIndex=0;;){let r=Hl.exec(n),a=Hl.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Zu(t,l===void 0?new Wl(o,i,e):new Xl(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new ql(o),Zu(t,f)),t=f}}}var mr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);qx(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function $u(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Yx=37297,Zx=0;function $x(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Ju=new ct;function Jx(i){gt._getMatrix(Ju,gt.workingColorSpace,i);let e=`mat3( ${Ju.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(i)){case Ur:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return rt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ku(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+$x(i.getShaderSource(e),o)}else return r}function Kx(i,e){let t=Jx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function jx(i,e){let t;switch(e){case hu:t="Linear";break;case uu:t="Reinhard";break;case fu:t="Cineon";break;case du:t="ACESFilmic";break;case mu:t="AgX";break;case xu:t="Neutral";break;case pu:t="Custom";break;default:rt("WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var mc=new $;function Qx(){gt.getLuminanceCoefficients(mc);let i=mc.x.toFixed(4),e=mc.y.toFixed(4),t=mc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function eg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ha).join(`
`)}function tg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ng(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ha(i){return i!==""}function ju(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Qu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ig=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yl(i){return i.replace(ig,rg)}var sg=new Map;function rg(i,e){let t=st[e];if(t===void 0){let n=sg.get(e);if(n!==void 0)t=st[n],rt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Yl(t)}var ag=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ef(i){return i.replace(ag,og)}function og(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function tf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function cg(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===na?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Hh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===_i&&(e="SHADOWMAP_TYPE_VSM"),e}function lg(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ts:case As:e="ENVMAP_TYPE_CUBE";break;case ia:e="ENVMAP_TYPE_CUBE_UV";break}return e}function hg(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===As&&(e="ENVMAP_MODE_REFRACTION"),e}function ug(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ro:e="ENVMAP_BLENDING_MULTIPLY";break;case cu:e="ENVMAP_BLENDING_MIX";break;case lu:e="ENVMAP_BLENDING_ADD";break}return e}function fg(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function dg(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=cg(t),l=lg(t),h=hg(t),f=ug(t),u=fg(t),d=eg(t),x=tg(r),g=s.createProgram(),m,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(ha).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(ha).join(`
`),p.length>0&&(p+=`
`)):(m=[tf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ha).join(`
`),p=[tf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==zi?"#define TONE_MAPPING":"",t.toneMapping!==zi?st.tonemapping_pars_fragment:"",t.toneMapping!==zi?jx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,Kx("linearToOutputTexel",t.outputColorSpace),Qx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ha).join(`
`)),a=Yl(a),a=ju(a,t),a=Qu(a,t),o=Yl(o),o=ju(o,t),o=Qu(o,t),a=ef(a),o=ef(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Pl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Pl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=M+m+a,_=M+p+o,E=$u(s,s.VERTEX_SHADER,v),S=$u(s,s.FRAGMENT_SHADER,_);s.attachShader(g,E),s.attachShader(g,S),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function I(T){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(g)||"",L=s.getShaderInfoLog(E)||"",O=s.getShaderInfoLog(S)||"",B=U.trim(),H=L.trim(),Q=O.trim(),z=!0,se=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,E,S);else{let ne=Ku(s,E,"vertex"),Be=Ku(s,S,"fragment");dt("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+B+`
`+ne+`
`+Be)}else B!==""?rt("WebGLProgram: Program Info Log:",B):(H===""||Q==="")&&(se=!1);se&&(T.diagnostics={runnable:z,programLog:B,vertexShader:{log:H,prefix:m},fragmentShader:{log:Q,prefix:p}})}s.deleteShader(E),s.deleteShader(S),D=new mr(s,g),y=ng(s,g)}let D;this.getUniforms=function(){return D===void 0&&I(this),D};let y;this.getAttributes=function(){return y===void 0&&I(this),y};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(g,Yx)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Zx++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=E,this.fragmentShader=S,this}var pg=0,Zl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new $l(e),t.set(e,n)),n}},$l=class{constructor(e){this.id=pg++,this.code=e,this.usedTimes=0}};function mg(i,e,t,n,s,r,a){let o=new Br,c=new Zl,l=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,b,T,U,L){let O=U.fog,B=L.geometry,H=y.isMeshStandardMaterial?U.environment:null,Q=(y.isMeshStandardMaterial?t:e).get(y.envMap||H),z=Q&&Q.mapping===ia?Q.image.height:null,se=x[y.type];y.precision!==null&&(d=s.getMaxPrecision(y.precision),d!==y.precision&&rt("WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));let ne=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Be=ne!==void 0?ne.length:0,Ye=0;B.morphAttributes.position!==void 0&&(Ye=1),B.morphAttributes.normal!==void 0&&(Ye=2),B.morphAttributes.color!==void 0&&(Ye=3);let He,Je,ft,X;if(se){let vt=Si[se];He=vt.vertexShader,Je=vt.fragmentShader}else He=y.vertexShader,Je=y.fragmentShader,c.update(y),ft=c.getVertexShaderID(y),X=c.getFragmentShaderID(y);let ie=i.getRenderTarget(),xe=i.state.buffers.depth.getReversed(),Ee=L.isInstancedMesh===!0,Ue=L.isBatchedMesh===!0,nt=!!y.map,Ce=!!y.matcap,Me=!!Q,Ve=!!y.aoMap,P=!!y.lightMap,we=!!y.bumpMap,Re=!!y.normalMap,oe=!!y.displacementMap,te=!!y.emissiveMap,Ne=!!y.metalnessMap,ce=!!y.roughnessMap,Ge=y.anisotropy>0,R=y.clearcoat>0,w=y.dispersion>0,k=y.iridescence>0,q=y.sheen>0,J=y.transmission>0,W=Ge&&!!y.anisotropyMap,fe=R&&!!y.clearcoatMap,ae=R&&!!y.clearcoatNormalMap,Ie=R&&!!y.clearcoatRoughnessMap,ge=k&&!!y.iridescenceMap,re=k&&!!y.iridescenceThicknessMap,le=q&&!!y.sheenColorMap,me=q&&!!y.sheenRoughnessMap,Xe=!!y.specularMap,Te=!!y.specularColorMap,Ke=!!y.specularIntensityMap,N=J&&!!y.transmissionMap,pe=J&&!!y.thicknessMap,ve=!!y.gradientMap,_e=!!y.alphaMap,he=y.alphaTest>0,ee=!!y.alphaHash,Fe=!!y.extensions,Qe=zi;y.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(Qe=i.toneMapping);let Mt={shaderID:se,shaderType:y.type,shaderName:y.name,vertexShader:He,fragmentShader:Je,defines:y.defines,customVertexShaderID:ft,customFragmentShaderID:X,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:Ue,batchingColor:Ue&&L._colorsTexture!==null,instancing:Ee,instancingColor:Ee&&L.instanceColor!==null,instancingMorph:Ee&&L.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ie===null?i.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:Li,alphaToCoverage:!!y.alphaToCoverage,map:nt,matcap:Ce,envMap:Me,envMapMode:Me&&Q.mapping,envMapCubeUVHeight:z,aoMap:Ve,lightMap:P,bumpMap:we,normalMap:Re,displacementMap:u&&oe,emissiveMap:te,normalMapObjectSpace:Re&&y.normalMapType===yu,normalMapTangentSpace:Re&&y.normalMapType===dc,metalnessMap:Ne,roughnessMap:ce,anisotropy:Ge,anisotropyMap:W,clearcoat:R,clearcoatMap:fe,clearcoatNormalMap:ae,clearcoatRoughnessMap:Ie,dispersion:w,iridescence:k,iridescenceMap:ge,iridescenceThicknessMap:re,sheen:q,sheenColorMap:le,sheenRoughnessMap:me,specularMap:Xe,specularColorMap:Te,specularIntensityMap:Ke,transmission:J,transmissionMap:N,thicknessMap:pe,gradientMap:ve,opaque:y.transparent===!1&&y.blending===_s&&y.alphaToCoverage===!1,alphaMap:_e,alphaTest:he,alphaHash:ee,combine:y.combine,mapUv:nt&&g(y.map.channel),aoMapUv:Ve&&g(y.aoMap.channel),lightMapUv:P&&g(y.lightMap.channel),bumpMapUv:we&&g(y.bumpMap.channel),normalMapUv:Re&&g(y.normalMap.channel),displacementMapUv:oe&&g(y.displacementMap.channel),emissiveMapUv:te&&g(y.emissiveMap.channel),metalnessMapUv:Ne&&g(y.metalnessMap.channel),roughnessMapUv:ce&&g(y.roughnessMap.channel),anisotropyMapUv:W&&g(y.anisotropyMap.channel),clearcoatMapUv:fe&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:ae&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ie&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:ge&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:re&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:le&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:me&&g(y.sheenRoughnessMap.channel),specularMapUv:Xe&&g(y.specularMap.channel),specularColorMapUv:Te&&g(y.specularColorMap.channel),specularIntensityMapUv:Ke&&g(y.specularIntensityMap.channel),transmissionMapUv:N&&g(y.transmissionMap.channel),thicknessMapUv:pe&&g(y.thicknessMap.channel),alphaMapUv:_e&&g(y.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Re||Ge),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!B.attributes.uv&&(nt||_e),fog:!!O,useFog:y.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:xe,skinning:L.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:Be,morphTextureStride:Ye,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:Qe,decodeVideoTexture:nt&&y.map.isVideoTexture===!0&&gt.getTransfer(y.map.colorSpace)===St,decodeVideoTextureEmissive:te&&y.emissiveMap.isVideoTexture===!0&&gt.getTransfer(y.emissiveMap.colorSpace)===St,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Dt,flipSided:y.side===Sn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Fe&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&y.extensions.multiDraw===!0||Ue)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Mt.vertexUv1s=l.has(1),Mt.vertexUv2s=l.has(2),Mt.vertexUv3s=l.has(3),l.clear(),Mt}function p(y){let b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(let T in y.defines)b.push(T),b.push(y.defines[T]);return y.isRawShaderMaterial===!1&&(M(b,y),v(b,y),b.push(i.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function M(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapCubeUVHeight),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.morphAttributeCount),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function v(y,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),b.gradientMap&&o.enable(22),y.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),y.push(o.mask)}function _(y){let b=x[y.type],T;if(b){let U=Si[b];T=Pu.clone(U.uniforms)}else T=y.uniforms;return T}function E(y,b){let T;for(let U=0,L=h.length;U<L;U++){let O=h[U];if(O.cacheKey===b){T=O,++T.usedTimes;break}}return T===void 0&&(T=new dg(i,b,y,r),h.push(T)),T}function S(y){if(--y.usedTimes===0){let b=h.indexOf(y);h[b]=h[h.length-1],h.pop(),y.destroy()}}function I(y){c.remove(y)}function D(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:E,releaseProgram:S,releaseShaderCache:I,programs:h,dispose:D}}function xg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function gg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function nf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function sf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f,u,d,x,g,m){let p=i[e];return p===void 0?(p={id:f.id,object:f,geometry:u,material:d,groupOrder:x,renderOrder:f.renderOrder,z:g,group:m},i[e]=p):(p.id=f.id,p.object=f,p.geometry=u,p.material=d,p.groupOrder=x,p.renderOrder=f.renderOrder,p.z=g,p.group=m),e++,p}function o(f,u,d,x,g,m){let p=a(f,u,d,x,g,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(f,u,d,x,g,m){let p=a(f,u,d,x,g,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(f,u){t.length>1&&t.sort(f||gg),n.length>1&&n.sort(u||nf),s.length>1&&s.sort(u||nf)}function h(){for(let f=e,u=i.length;f<u;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function vg(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new sf,i.set(n,[a])):s>=r.length?(a=new sf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function _g(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new $,color:new qe};break;case"SpotLight":t={position:new $,direction:new $,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new $,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new $,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new $,halfWidth:new $,halfHeight:new $};break}return i[e.id]=t,t}}}function yg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var bg=0;function Mg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Sg(i){let e=new _g,t=yg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new $);let s=new $,r=new wt,a=new wt;function o(l){let h=0,f=0,u=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let d=0,x=0,g=0,m=0,p=0,M=0,v=0,_=0,E=0,S=0,I=0;l.sort(Mg);for(let y=0,b=l.length;y<b;y++){let T=l[y],U=T.color,L=T.intensity,O=T.distance,B=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=U.r*L,f+=U.g*L,u+=U.b*L;else if(T.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(T.sh.coefficients[H],L);I++}else if(T.isDirectionalLight){let H=e.get(T);if(H.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let Q=T.shadow,z=t.get(T);z.shadowIntensity=Q.intensity,z.shadowBias=Q.bias,z.shadowNormalBias=Q.normalBias,z.shadowRadius=Q.radius,z.shadowMapSize=Q.mapSize,n.directionalShadow[d]=z,n.directionalShadowMap[d]=B,n.directionalShadowMatrix[d]=T.shadow.matrix,M++}n.directional[d]=H,d++}else if(T.isSpotLight){let H=e.get(T);H.position.setFromMatrixPosition(T.matrixWorld),H.color.copy(U).multiplyScalar(L),H.distance=O,H.coneCos=Math.cos(T.angle),H.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),H.decay=T.decay,n.spot[g]=H;let Q=T.shadow;if(T.map&&(n.spotLightMap[E]=T.map,E++,Q.updateMatrices(T),T.castShadow&&S++),n.spotLightMatrix[g]=Q.matrix,T.castShadow){let z=t.get(T);z.shadowIntensity=Q.intensity,z.shadowBias=Q.bias,z.shadowNormalBias=Q.normalBias,z.shadowRadius=Q.radius,z.shadowMapSize=Q.mapSize,n.spotShadow[g]=z,n.spotShadowMap[g]=B,_++}g++}else if(T.isRectAreaLight){let H=e.get(T);H.color.copy(U).multiplyScalar(L),H.halfWidth.set(T.width*.5,0,0),H.halfHeight.set(0,T.height*.5,0),n.rectArea[m]=H,m++}else if(T.isPointLight){let H=e.get(T);if(H.color.copy(T.color).multiplyScalar(T.intensity),H.distance=T.distance,H.decay=T.decay,T.castShadow){let Q=T.shadow,z=t.get(T);z.shadowIntensity=Q.intensity,z.shadowBias=Q.bias,z.shadowNormalBias=Q.normalBias,z.shadowRadius=Q.radius,z.shadowMapSize=Q.mapSize,z.shadowCameraNear=Q.camera.near,z.shadowCameraFar=Q.camera.far,n.pointShadow[x]=z,n.pointShadowMap[x]=B,n.pointShadowMatrix[x]=T.shadow.matrix,v++}n.point[x]=H,x++}else if(T.isHemisphereLight){let H=e.get(T);H.skyColor.copy(T.color).multiplyScalar(L),H.groundColor.copy(T.groundColor).multiplyScalar(L),n.hemi[p]=H,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=be.LTC_FLOAT_1,n.rectAreaLTC2=be.LTC_FLOAT_2):(n.rectAreaLTC1=be.LTC_HALF_1,n.rectAreaLTC2=be.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let D=n.hash;(D.directionalLength!==d||D.pointLength!==x||D.spotLength!==g||D.rectAreaLength!==m||D.hemiLength!==p||D.numDirectionalShadows!==M||D.numPointShadows!==v||D.numSpotShadows!==_||D.numSpotMaps!==E||D.numLightProbes!==I)&&(n.directional.length=d,n.spot.length=g,n.rectArea.length=m,n.point.length=x,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+E-S,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=I,D.directionalLength=d,D.pointLength=x,D.spotLength=g,D.rectAreaLength=m,D.hemiLength=p,D.numDirectionalShadows=M,D.numPointShadows=v,D.numSpotShadows=_,D.numSpotMaps=E,D.numLightProbes=I,n.version=bg++)}function c(l,h){let f=0,u=0,d=0,x=0,g=0,m=h.matrixWorldInverse;for(let p=0,M=l.length;p<M;p++){let v=l[p];if(v.isDirectionalLight){let _=n.directional[f];_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(v.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(v.isRectAreaLight){let _=n.rectArea[x];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),x++}else if(v.isPointLight){let _=n.point[u];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),u++}else if(v.isHemisphereLight){let _=n.hemi[g];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),g++}}}return{setup:o,setupView:c,state:n}}function rf(i){let e=new Sg(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function wg(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new rf(i),e.set(s,[o])):r>=a.length?(o=new rf(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Tg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ag=`uniform sampler2D shadow_pass;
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
}`;function Eg(i,e,t){let n=new ji,s=new ot,r=new ot,a=new Vt,o=new lo({depthPacking:_u}),c=new ho,l={},h=t.maxTextureSize,f={[Di]:Sn,[Sn]:Di,[Dt]:Dt},u=new Rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:Tg,fragmentShader:Ag}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let x=new Bn;x.setAttribute("position",new En(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new en(x,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=na;let p=this.type;this.render=function(S,I,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let y=i.getRenderTarget(),b=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),U=i.state;U.setBlending(yi),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let L=p!==_i&&this.type===_i,O=p===_i&&this.type!==_i;for(let B=0,H=S.length;B<H;B++){let Q=S[B],z=Q.shadow;if(z===void 0){rt("WebGLShadowMap:",Q,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let se=z.getFrameExtents();if(s.multiply(se),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/se.x),s.x=r.x*se.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/se.y),s.y=r.y*se.y,z.mapSize.y=r.y)),z.map===null||L===!0||O===!0){let Be=this.type!==_i?{minFilter:Cn,magFilter:Cn}:{};z.map!==null&&z.map.dispose(),z.map=new On(s.x,s.y,Be),z.map.texture.name=Q.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();let ne=z.getViewportCount();for(let Be=0;Be<ne;Be++){let Ye=z.getViewport(Be);a.set(r.x*Ye.x,r.y*Ye.y,r.x*Ye.z,r.y*Ye.w),U.viewport(a),z.updateMatrices(Q,Be),n=z.getFrustum(),_(I,D,z.camera,Q,this.type)}z.isPointLightShadow!==!0&&this.type===_i&&M(z,D),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(y,b,T)};function M(S,I){let D=e.update(g);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new On(s.x,s.y)),u.uniforms.shadow_pass.value=S.map.texture,u.uniforms.resolution.value=S.mapSize,u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(I,null,D,u,g,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(I,null,D,d,g,null)}function v(S,I,D,y){let b=null,T=D.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(T!==void 0)b=T;else if(b=D.isPointLight===!0?c:o,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let U=b.uuid,L=I.uuid,O=l[U];O===void 0&&(O={},l[U]=O);let B=O[L];B===void 0&&(B=b.clone(),O[L]=B,I.addEventListener("dispose",E)),b=B}if(b.visible=I.visible,b.wireframe=I.wireframe,y===_i?b.side=I.shadowSide!==null?I.shadowSide:I.side:b.side=I.shadowSide!==null?I.shadowSide:f[I.side],b.alphaMap=I.alphaMap,b.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,b.map=I.map,b.clipShadows=I.clipShadows,b.clippingPlanes=I.clippingPlanes,b.clipIntersection=I.clipIntersection,b.displacementMap=I.displacementMap,b.displacementScale=I.displacementScale,b.displacementBias=I.displacementBias,b.wireframeLinewidth=I.wireframeLinewidth,b.linewidth=I.linewidth,D.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let U=i.properties.get(b);U.light=D}return b}function _(S,I,D,y,b){if(S.visible===!1)return;if(S.layers.test(I.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&b===_i)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,S.matrixWorld);let L=e.update(S),O=S.material;if(Array.isArray(O)){let B=L.groups;for(let H=0,Q=B.length;H<Q;H++){let z=B[H],se=O[z.materialIndex];if(se&&se.visible){let ne=v(S,se,y,b);S.onBeforeShadow(i,S,I,D,L,ne,z),i.renderBufferDirect(D,null,L,ne,S,z),S.onAfterShadow(i,S,I,D,L,ne,z)}}}else if(O.visible){let B=v(S,O,y,b);S.onBeforeShadow(i,S,I,D,L,B,null),i.renderBufferDirect(D,null,L,B,S,null),S.onAfterShadow(i,S,I,D,L,B,null)}}let U=S.children;for(let L=0,O=U.length;L<O;L++)_(U[L],I,D,y,b)}function E(S){S.target.removeEventListener("dispose",E);for(let D in l){let y=l[D],b=S.target.uuid;b in y&&(y[b].dispose(),delete y[b])}}}var Cg={[Mo]:So,[wo]:Eo,[To]:Co,[ys]:Ao,[So]:Mo,[Eo]:wo,[Co]:To,[Ao]:ys};function Rg(i,e){function t(){let N=!1,pe=new Vt,ve=null,_e=new Vt(0,0,0,0);return{setMask:function(he){ve!==he&&!N&&(i.colorMask(he,he,he,he),ve=he)},setLocked:function(he){N=he},setClear:function(he,ee,Fe,Qe,Mt){Mt===!0&&(he*=Qe,ee*=Qe,Fe*=Qe),pe.set(he,ee,Fe,Qe),_e.equals(pe)===!1&&(i.clearColor(he,ee,Fe,Qe),_e.copy(pe))},reset:function(){N=!1,ve=null,_e.set(-1,0,0,0)}}}function n(){let N=!1,pe=!1,ve=null,_e=null,he=null;return{setReversed:function(ee){if(pe!==ee){let Fe=e.get("EXT_clip_control");ee?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),pe=ee;let Qe=he;he=null,this.setClear(Qe)}},getReversed:function(){return pe},setTest:function(ee){ee?ie(i.DEPTH_TEST):xe(i.DEPTH_TEST)},setMask:function(ee){ve!==ee&&!N&&(i.depthMask(ee),ve=ee)},setFunc:function(ee){if(pe&&(ee=Cg[ee]),_e!==ee){switch(ee){case Mo:i.depthFunc(i.NEVER);break;case So:i.depthFunc(i.ALWAYS);break;case wo:i.depthFunc(i.LESS);break;case ys:i.depthFunc(i.LEQUAL);break;case To:i.depthFunc(i.EQUAL);break;case Ao:i.depthFunc(i.GEQUAL);break;case Eo:i.depthFunc(i.GREATER);break;case Co:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_e=ee}},setLocked:function(ee){N=ee},setClear:function(ee){he!==ee&&(pe&&(ee=1-ee),i.clearDepth(ee),he=ee)},reset:function(){N=!1,ve=null,_e=null,he=null,pe=!1}}}function s(){let N=!1,pe=null,ve=null,_e=null,he=null,ee=null,Fe=null,Qe=null,Mt=null;return{setTest:function(vt){N||(vt?ie(i.STENCIL_TEST):xe(i.STENCIL_TEST))},setMask:function(vt){pe!==vt&&!N&&(i.stencilMask(vt),pe=vt)},setFunc:function(vt,Un,Tn){(ve!==vt||_e!==Un||he!==Tn)&&(i.stencilFunc(vt,Un,Tn),ve=vt,_e=Un,he=Tn)},setOp:function(vt,Un,Tn){(ee!==vt||Fe!==Un||Qe!==Tn)&&(i.stencilOp(vt,Un,Tn),ee=vt,Fe=Un,Qe=Tn)},setLocked:function(vt){N=vt},setClear:function(vt){Mt!==vt&&(i.clearStencil(vt),Mt=vt)},reset:function(){N=!1,pe=null,ve=null,_e=null,he=null,ee=null,Fe=null,Qe=null,Mt=null}}}let r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},f={},u=new WeakMap,d=[],x=null,g=!1,m=null,p=null,M=null,v=null,_=null,E=null,S=null,I=new qe(0,0,0),D=0,y=!1,b=null,T=null,U=null,L=null,O=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,Q=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(z)[1]),H=Q>=1):z.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),H=Q>=2);let se=null,ne={},Be=i.getParameter(i.SCISSOR_BOX),Ye=i.getParameter(i.VIEWPORT),He=new Vt().fromArray(Be),Je=new Vt().fromArray(Ye);function ft(N,pe,ve,_e){let he=new Uint8Array(4),ee=i.createTexture();i.bindTexture(N,ee),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Fe=0;Fe<ve;Fe++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(pe,0,i.RGBA,1,1,_e,0,i.RGBA,i.UNSIGNED_BYTE,he):i.texImage2D(pe+Fe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,he);return ee}let X={};X[i.TEXTURE_2D]=ft(i.TEXTURE_2D,i.TEXTURE_2D,1),X[i.TEXTURE_CUBE_MAP]=ft(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[i.TEXTURE_2D_ARRAY]=ft(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),X[i.TEXTURE_3D]=ft(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ie(i.DEPTH_TEST),a.setFunc(ys),we(!1),Re(vl),ie(i.CULL_FACE),Ve(yi);function ie(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function xe(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Ee(N,pe){return f[N]!==pe?(i.bindFramebuffer(N,pe),f[N]=pe,N===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=pe),N===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=pe),!0):!1}function Ue(N,pe){let ve=d,_e=!1;if(N){ve=u.get(pe),ve===void 0&&(ve=[],u.set(pe,ve));let he=N.textures;if(ve.length!==he.length||ve[0]!==i.COLOR_ATTACHMENT0){for(let ee=0,Fe=he.length;ee<Fe;ee++)ve[ee]=i.COLOR_ATTACHMENT0+ee;ve.length=he.length,_e=!0}}else ve[0]!==i.BACK&&(ve[0]=i.BACK,_e=!0);_e&&i.drawBuffers(ve)}function nt(N){return x!==N?(i.useProgram(N),x=N,!0):!1}let Ce={[Ki]:i.FUNC_ADD,[Xh]:i.FUNC_SUBTRACT,[qh]:i.FUNC_REVERSE_SUBTRACT};Ce[Yh]=i.MIN,Ce[Zh]=i.MAX;let Me={[$h]:i.ZERO,[Jh]:i.ONE,[Kh]:i.SRC_COLOR,[Qa]:i.SRC_ALPHA,[iu]:i.SRC_ALPHA_SATURATE,[tu]:i.DST_COLOR,[Qh]:i.DST_ALPHA,[jh]:i.ONE_MINUS_SRC_COLOR,[eo]:i.ONE_MINUS_SRC_ALPHA,[nu]:i.ONE_MINUS_DST_COLOR,[eu]:i.ONE_MINUS_DST_ALPHA,[su]:i.CONSTANT_COLOR,[ru]:i.ONE_MINUS_CONSTANT_COLOR,[au]:i.CONSTANT_ALPHA,[ou]:i.ONE_MINUS_CONSTANT_ALPHA};function Ve(N,pe,ve,_e,he,ee,Fe,Qe,Mt,vt){if(N===yi){g===!0&&(xe(i.BLEND),g=!1);return}if(g===!1&&(ie(i.BLEND),g=!0),N!==Wh){if(N!==m||vt!==y){if((p!==Ki||_!==Ki)&&(i.blendEquation(i.FUNC_ADD),p=Ki,_=Ki),vt)switch(N){case _s:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _l:i.blendFunc(i.ONE,i.ONE);break;case yl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:dt("WebGLState: Invalid blending: ",N);break}else switch(N){case _s:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _l:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case yl:dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bl:dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:dt("WebGLState: Invalid blending: ",N);break}M=null,v=null,E=null,S=null,I.set(0,0,0),D=0,m=N,y=vt}return}he=he||pe,ee=ee||ve,Fe=Fe||_e,(pe!==p||he!==_)&&(i.blendEquationSeparate(Ce[pe],Ce[he]),p=pe,_=he),(ve!==M||_e!==v||ee!==E||Fe!==S)&&(i.blendFuncSeparate(Me[ve],Me[_e],Me[ee],Me[Fe]),M=ve,v=_e,E=ee,S=Fe),(Qe.equals(I)===!1||Mt!==D)&&(i.blendColor(Qe.r,Qe.g,Qe.b,Mt),I.copy(Qe),D=Mt),m=N,y=!1}function P(N,pe){N.side===Dt?xe(i.CULL_FACE):ie(i.CULL_FACE);let ve=N.side===Sn;pe&&(ve=!ve),we(ve),N.blending===_s&&N.transparent===!1?Ve(yi):Ve(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let _e=N.stencilWrite;o.setTest(_e),_e&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),te(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ie(i.SAMPLE_ALPHA_TO_COVERAGE):xe(i.SAMPLE_ALPHA_TO_COVERAGE)}function we(N){b!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),b=N)}function Re(N){N!==Vh?(ie(i.CULL_FACE),N!==T&&(N===vl?i.cullFace(i.BACK):N===Gh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):xe(i.CULL_FACE),T=N}function oe(N){N!==U&&(H&&i.lineWidth(N),U=N)}function te(N,pe,ve){N?(ie(i.POLYGON_OFFSET_FILL),(L!==pe||O!==ve)&&(i.polygonOffset(pe,ve),L=pe,O=ve)):xe(i.POLYGON_OFFSET_FILL)}function Ne(N){N?ie(i.SCISSOR_TEST):xe(i.SCISSOR_TEST)}function ce(N){N===void 0&&(N=i.TEXTURE0+B-1),se!==N&&(i.activeTexture(N),se=N)}function Ge(N,pe,ve){ve===void 0&&(se===null?ve=i.TEXTURE0+B-1:ve=se);let _e=ne[ve];_e===void 0&&(_e={type:void 0,texture:void 0},ne[ve]=_e),(_e.type!==N||_e.texture!==pe)&&(se!==ve&&(i.activeTexture(ve),se=ve),i.bindTexture(N,pe||X[N]),_e.type=N,_e.texture=pe)}function R(){let N=ne[se];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function w(){try{i.compressedTexImage2D(...arguments)}catch(N){N("WebGLState:",N)}}function k(){try{i.compressedTexImage3D(...arguments)}catch(N){N("WebGLState:",N)}}function q(){try{i.texSubImage2D(...arguments)}catch(N){N("WebGLState:",N)}}function J(){try{i.texSubImage3D(...arguments)}catch(N){N("WebGLState:",N)}}function W(){try{i.compressedTexSubImage2D(...arguments)}catch(N){N("WebGLState:",N)}}function fe(){try{i.compressedTexSubImage3D(...arguments)}catch(N){N("WebGLState:",N)}}function ae(){try{i.texStorage2D(...arguments)}catch(N){N("WebGLState:",N)}}function Ie(){try{i.texStorage3D(...arguments)}catch(N){N("WebGLState:",N)}}function ge(){try{i.texImage2D(...arguments)}catch(N){N("WebGLState:",N)}}function re(){try{i.texImage3D(...arguments)}catch(N){N("WebGLState:",N)}}function le(N){He.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),He.copy(N))}function me(N){Je.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),Je.copy(N))}function Xe(N,pe){let ve=l.get(pe);ve===void 0&&(ve=new WeakMap,l.set(pe,ve));let _e=ve.get(N);_e===void 0&&(_e=i.getUniformBlockIndex(pe,N.name),ve.set(N,_e))}function Te(N,pe){let _e=l.get(pe).get(N);c.get(pe)!==_e&&(i.uniformBlockBinding(pe,_e,N.__bindingPointIndex),c.set(pe,_e))}function Ke(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},se=null,ne={},f={},u=new WeakMap,d=[],x=null,g=!1,m=null,p=null,M=null,v=null,_=null,E=null,S=null,I=new qe(0,0,0),D=0,y=!1,b=null,T=null,U=null,L=null,O=null,He.set(0,0,i.canvas.width,i.canvas.height),Je.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ie,disable:xe,bindFramebuffer:Ee,drawBuffers:Ue,useProgram:nt,setBlending:Ve,setMaterial:P,setFlipSided:we,setCullFace:Re,setLineWidth:oe,setPolygonOffset:te,setScissorTest:Ne,activeTexture:ce,bindTexture:Ge,unbindTexture:R,compressedTexImage2D:w,compressedTexImage3D:k,texImage2D:ge,texImage3D:re,updateUBOMapping:Xe,uniformBlockBinding:Te,texStorage2D:ae,texStorage3D:Ie,texSubImage2D:q,texSubImage3D:J,compressedTexSubImage2D:W,compressedTexSubImage3D:fe,scissor:le,viewport:me,reset:Ke}}function Ig(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ot,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(R,w){return d?new OffscreenCanvas(R,w):Fr("canvas")}function g(R,w,k){let q=1,J=Ge(R);if((J.width>k||J.height>k)&&(q=k/Math.max(J.width,J.height)),q<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let W=Math.floor(q*J.width),fe=Math.floor(q*J.height);f===void 0&&(f=x(W,fe));let ae=w?x(W,fe):f;return ae.width=W,ae.height=fe,ae.getContext("2d").drawImage(R,0,0,W,fe),rt("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+W+"x"+fe+")."),ae}else return"data"in R&&rt("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){i.generateMipmap(R)}function M(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(R,w,k,q,J=!1){if(R!==null){if(i[R]!==void 0)return i[R];rt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let W=w;if(w===i.RED&&(k===i.FLOAT&&(W=i.R32F),k===i.HALF_FLOAT&&(W=i.R16F),k===i.UNSIGNED_BYTE&&(W=i.R8)),w===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(W=i.R8UI),k===i.UNSIGNED_SHORT&&(W=i.R16UI),k===i.UNSIGNED_INT&&(W=i.R32UI),k===i.BYTE&&(W=i.R8I),k===i.SHORT&&(W=i.R16I),k===i.INT&&(W=i.R32I)),w===i.RG&&(k===i.FLOAT&&(W=i.RG32F),k===i.HALF_FLOAT&&(W=i.RG16F),k===i.UNSIGNED_BYTE&&(W=i.RG8)),w===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(W=i.RG8UI),k===i.UNSIGNED_SHORT&&(W=i.RG16UI),k===i.UNSIGNED_INT&&(W=i.RG32UI),k===i.BYTE&&(W=i.RG8I),k===i.SHORT&&(W=i.RG16I),k===i.INT&&(W=i.RG32I)),w===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(W=i.RGB8UI),k===i.UNSIGNED_SHORT&&(W=i.RGB16UI),k===i.UNSIGNED_INT&&(W=i.RGB32UI),k===i.BYTE&&(W=i.RGB8I),k===i.SHORT&&(W=i.RGB16I),k===i.INT&&(W=i.RGB32I)),w===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(W=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(W=i.RGBA16UI),k===i.UNSIGNED_INT&&(W=i.RGBA32UI),k===i.BYTE&&(W=i.RGBA8I),k===i.SHORT&&(W=i.RGBA16I),k===i.INT&&(W=i.RGBA32I)),w===i.RGB&&(k===i.UNSIGNED_INT_5_9_9_9_REV&&(W=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(W=i.R11F_G11F_B10F)),w===i.RGBA){let fe=J?Ur:gt.getTransfer(q);k===i.FLOAT&&(W=i.RGBA32F),k===i.HALF_FLOAT&&(W=i.RGBA16F),k===i.UNSIGNED_BYTE&&(W=fe===St?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(W=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(W=i.RGB5_A1)}return(W===i.R16F||W===i.R32F||W===i.RG16F||W===i.RG32F||W===i.RGBA16F||W===i.RGBA32F)&&e.get("EXT_color_buffer_float"),W}function _(R,w){let k;return R?w===null||w===Mi||w===hr?k=i.DEPTH24_STENCIL8:w===si?k=i.DEPTH32F_STENCIL8:w===lr&&(k=i.DEPTH24_STENCIL8,rt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Mi||w===hr?k=i.DEPTH_COMPONENT24:w===si?k=i.DEPTH_COMPONENT32F:w===lr&&(k=i.DEPTH_COMPONENT16),k}function E(R,w){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==Cn&&R.minFilter!==Xt?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function S(R){let w=R.target;w.removeEventListener("dispose",S),D(w),w.isVideoTexture&&h.delete(w)}function I(R){let w=R.target;w.removeEventListener("dispose",I),b(w)}function D(R){let w=n.get(R);if(w.__webglInit===void 0)return;let k=R.source,q=u.get(k);if(q){let J=q[w.__cacheKey];J.usedTimes--,J.usedTimes===0&&y(R),Object.keys(q).length===0&&u.delete(k)}n.remove(R)}function y(R){let w=n.get(R);i.deleteTexture(w.__webglTexture);let k=R.source,q=u.get(k);delete q[w.__cacheKey],a.memory.textures--}function b(R){let w=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(w.__webglFramebuffer[q]))for(let J=0;J<w.__webglFramebuffer[q].length;J++)i.deleteFramebuffer(w.__webglFramebuffer[q][J]);else i.deleteFramebuffer(w.__webglFramebuffer[q]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[q])}else{if(Array.isArray(w.__webglFramebuffer))for(let q=0;q<w.__webglFramebuffer.length;q++)i.deleteFramebuffer(w.__webglFramebuffer[q]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let q=0;q<w.__webglColorRenderbuffer.length;q++)w.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[q]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let k=R.textures;for(let q=0,J=k.length;q<J;q++){let W=n.get(k[q]);W.__webglTexture&&(i.deleteTexture(W.__webglTexture),a.memory.textures--),n.remove(k[q])}n.remove(R)}let T=0;function U(){T=0}function L(){let R=T;return R>=s.maxTextures&&rt("WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),T+=1,R}function O(R){let w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function B(R,w){let k=n.get(R);if(R.isVideoTexture&&Ne(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&k.__version!==R.version){let q=R.image;if(q===null)rt("WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)rt("WebGLRenderer: Texture marked for update but image is incomplete");else{X(k,R,w);return}}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+w)}function H(R,w){let k=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){X(k,R,w);return}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+w)}function Q(R,w){let k=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){X(k,R,w);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+w)}function z(R,w){let k=n.get(R);if(R.version>0&&k.__version!==R.version){ie(k,R,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+w)}let se={[js]:i.REPEAT,[xi]:i.CLAMP_TO_EDGE,[to]:i.MIRRORED_REPEAT},ne={[Cn]:i.NEAREST,[gu]:i.NEAREST_MIPMAP_NEAREST,[sa]:i.NEAREST_MIPMAP_LINEAR,[Xt]:i.LINEAR,[Po]:i.LINEAR_MIPMAP_NEAREST,[bi]:i.LINEAR_MIPMAP_LINEAR},Be={[bu]:i.NEVER,[Eu]:i.ALWAYS,[Mu]:i.LESS,[Rl]:i.LEQUAL,[Su]:i.EQUAL,[Au]:i.GEQUAL,[wu]:i.GREATER,[Tu]:i.NOTEQUAL};function Ye(R,w){if(w.type===si&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Xt||w.magFilter===Po||w.magFilter===sa||w.magFilter===bi||w.minFilter===Xt||w.minFilter===Po||w.minFilter===sa||w.minFilter===bi)&&rt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,se[w.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,se[w.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,se[w.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,ne[w.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,ne[w.minFilter]),w.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Be[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Cn||w.minFilter!==sa&&w.minFilter!==bi||w.type===si&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function He(R,w){let k=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",S));let q=w.source,J=u.get(q);J===void 0&&(J={},u.set(q,J));let W=O(w);if(W!==R.__cacheKey){J[W]===void 0&&(J[W]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),J[W].usedTimes++;let fe=J[R.__cacheKey];fe!==void 0&&(J[R.__cacheKey].usedTimes--,fe.usedTimes===0&&y(w)),R.__cacheKey=W,R.__webglTexture=J[W].texture}return k}function Je(R,w,k){return Math.floor(Math.floor(R/k)/w)}function ft(R,w,k,q){let W=R.updateRanges;if(W.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,k,q,w.data);else{W.sort((re,le)=>re.start-le.start);let fe=0;for(let re=1;re<W.length;re++){let le=W[fe],me=W[re],Xe=le.start+le.count,Te=Je(me.start,w.width,4),Ke=Je(le.start,w.width,4);me.start<=Xe+1&&Te===Ke&&Je(me.start+me.count-1,w.width,4)===Te?le.count=Math.max(le.count,me.start+me.count-le.start):(++fe,W[fe]=me)}W.length=fe+1;let ae=i.getParameter(i.UNPACK_ROW_LENGTH),Ie=i.getParameter(i.UNPACK_SKIP_PIXELS),ge=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let re=0,le=W.length;re<le;re++){let me=W[re],Xe=Math.floor(me.start/4),Te=Math.ceil(me.count/4),Ke=Xe%w.width,N=Math.floor(Xe/w.width),pe=Te,ve=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ke),i.pixelStorei(i.UNPACK_SKIP_ROWS,N),t.texSubImage2D(i.TEXTURE_2D,0,Ke,N,pe,ve,k,q,w.data)}R.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ae),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ie),i.pixelStorei(i.UNPACK_SKIP_ROWS,ge)}}function X(R,w,k){let q=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(q=i.TEXTURE_3D);let J=He(R,w),W=w.source;t.bindTexture(q,R.__webglTexture,i.TEXTURE0+k);let fe=n.get(W);if(W.version!==fe.__version||J===!0){t.activeTexture(i.TEXTURE0+k);let ae=gt.getPrimaries(gt.workingColorSpace),Ie=w.colorSpace===ri?null:gt.getPrimaries(w.colorSpace),ge=w.colorSpace===ri||ae===Ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let re=g(w.image,!1,s.maxTextureSize);re=ce(w,re);let le=r.convert(w.format,w.colorSpace),me=r.convert(w.type),Xe=v(w.internalFormat,le,me,w.colorSpace,w.isVideoTexture);Ye(q,w);let Te,Ke=w.mipmaps,N=w.isVideoTexture!==!0,pe=fe.__version===void 0||J===!0,ve=W.dataReady,_e=E(w,re);if(w.isDepthTexture)Xe=_(w.format===ur,w.type),pe&&(N?t.texStorage2D(i.TEXTURE_2D,1,Xe,re.width,re.height):t.texImage2D(i.TEXTURE_2D,0,Xe,re.width,re.height,0,le,me,null));else if(w.isDataTexture)if(Ke.length>0){N&&pe&&t.texStorage2D(i.TEXTURE_2D,_e,Xe,Ke[0].width,Ke[0].height);for(let he=0,ee=Ke.length;he<ee;he++)Te=Ke[he],N?ve&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,Te.width,Te.height,le,me,Te.data):t.texImage2D(i.TEXTURE_2D,he,Xe,Te.width,Te.height,0,le,me,Te.data);w.generateMipmaps=!1}else N?(pe&&t.texStorage2D(i.TEXTURE_2D,_e,Xe,re.width,re.height),ve&&ft(w,re,le,me)):t.texImage2D(i.TEXTURE_2D,0,Xe,re.width,re.height,0,le,me,re.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){N&&pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,_e,Xe,Ke[0].width,Ke[0].height,re.depth);for(let he=0,ee=Ke.length;he<ee;he++)if(Te=Ke[he],w.format!==In)if(le!==null)if(N){if(ve)if(w.layerUpdates.size>0){let Fe=Bl(Te.width,Te.height,w.format,w.type);for(let Qe of w.layerUpdates){let Mt=Te.data.subarray(Qe*Fe/Te.data.BYTES_PER_ELEMENT,(Qe+1)*Fe/Te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,Qe,Te.width,Te.height,1,le,Mt)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,Te.width,Te.height,re.depth,le,Te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,he,Xe,Te.width,Te.height,re.depth,0,Te.data,0,0);else rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?ve&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,Te.width,Te.height,re.depth,le,me,Te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,he,Xe,Te.width,Te.height,re.depth,0,le,me,Te.data)}else{N&&pe&&t.texStorage2D(i.TEXTURE_2D,_e,Xe,Ke[0].width,Ke[0].height);for(let he=0,ee=Ke.length;he<ee;he++)Te=Ke[he],w.format!==In?le!==null?N?ve&&t.compressedTexSubImage2D(i.TEXTURE_2D,he,0,0,Te.width,Te.height,le,Te.data):t.compressedTexImage2D(i.TEXTURE_2D,he,Xe,Te.width,Te.height,0,Te.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?ve&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,Te.width,Te.height,le,me,Te.data):t.texImage2D(i.TEXTURE_2D,he,Xe,Te.width,Te.height,0,le,me,Te.data)}else if(w.isDataArrayTexture)if(N){if(pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,_e,Xe,re.width,re.height,re.depth),ve)if(w.layerUpdates.size>0){let he=Bl(re.width,re.height,w.format,w.type);for(let ee of w.layerUpdates){let Fe=re.data.subarray(ee*he/re.data.BYTES_PER_ELEMENT,(ee+1)*he/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ee,re.width,re.height,1,le,me,Fe)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,le,me,re.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Xe,re.width,re.height,re.depth,0,le,me,re.data);else if(w.isData3DTexture)N?(pe&&t.texStorage3D(i.TEXTURE_3D,_e,Xe,re.width,re.height,re.depth),ve&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,le,me,re.data)):t.texImage3D(i.TEXTURE_3D,0,Xe,re.width,re.height,re.depth,0,le,me,re.data);else if(w.isFramebufferTexture){if(pe)if(N)t.texStorage2D(i.TEXTURE_2D,_e,Xe,re.width,re.height);else{let he=re.width,ee=re.height;for(let Fe=0;Fe<_e;Fe++)t.texImage2D(i.TEXTURE_2D,Fe,Xe,he,ee,0,le,me,null),he>>=1,ee>>=1}}else if(Ke.length>0){if(N&&pe){let he=Ge(Ke[0]);t.texStorage2D(i.TEXTURE_2D,_e,Xe,he.width,he.height)}for(let he=0,ee=Ke.length;he<ee;he++)Te=Ke[he],N?ve&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,le,me,Te):t.texImage2D(i.TEXTURE_2D,he,Xe,le,me,Te);w.generateMipmaps=!1}else if(N){if(pe){let he=Ge(re);t.texStorage2D(i.TEXTURE_2D,_e,Xe,he.width,he.height)}ve&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,le,me,re)}else t.texImage2D(i.TEXTURE_2D,0,Xe,le,me,re);m(w)&&p(q),fe.__version=W.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function ie(R,w,k){if(w.image.length!==6)return;let q=He(R,w),J=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+k);let W=n.get(J);if(J.version!==W.__version||q===!0){t.activeTexture(i.TEXTURE0+k);let fe=gt.getPrimaries(gt.workingColorSpace),ae=w.colorSpace===ri?null:gt.getPrimaries(w.colorSpace),Ie=w.colorSpace===ri||fe===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let ge=w.isCompressedTexture||w.image[0].isCompressedTexture,re=w.image[0]&&w.image[0].isDataTexture,le=[];for(let ee=0;ee<6;ee++)!ge&&!re?le[ee]=g(w.image[ee],!0,s.maxCubemapSize):le[ee]=re?w.image[ee].image:w.image[ee],le[ee]=ce(w,le[ee]);let me=le[0],Xe=r.convert(w.format,w.colorSpace),Te=r.convert(w.type),Ke=v(w.internalFormat,Xe,Te,w.colorSpace),N=w.isVideoTexture!==!0,pe=W.__version===void 0||q===!0,ve=J.dataReady,_e=E(w,me);Ye(i.TEXTURE_CUBE_MAP,w);let he;if(ge){N&&pe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,_e,Ke,me.width,me.height);for(let ee=0;ee<6;ee++){he=le[ee].mipmaps;for(let Fe=0;Fe<he.length;Fe++){let Qe=he[Fe];w.format!==In?Xe!==null?N?ve&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Fe,0,0,Qe.width,Qe.height,Xe,Qe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Fe,Ke,Qe.width,Qe.height,0,Qe.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Fe,0,0,Qe.width,Qe.height,Xe,Te,Qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Fe,Ke,Qe.width,Qe.height,0,Xe,Te,Qe.data)}}}else{if(he=w.mipmaps,N&&pe){he.length>0&&_e++;let ee=Ge(le[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,_e,Ke,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(re){N?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,le[ee].width,le[ee].height,Xe,Te,le[ee].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Ke,le[ee].width,le[ee].height,0,Xe,Te,le[ee].data);for(let Fe=0;Fe<he.length;Fe++){let Mt=he[Fe].image[ee].image;N?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Fe+1,0,0,Mt.width,Mt.height,Xe,Te,Mt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Fe+1,Ke,Mt.width,Mt.height,0,Xe,Te,Mt.data)}}else{N?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Xe,Te,le[ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Ke,Xe,Te,le[ee]);for(let Fe=0;Fe<he.length;Fe++){let Qe=he[Fe];N?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Fe+1,0,0,Xe,Te,Qe.image[ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Fe+1,Ke,Xe,Te,Qe.image[ee])}}}m(w)&&p(i.TEXTURE_CUBE_MAP),W.__version=J.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function xe(R,w,k,q,J,W){let fe=r.convert(k.format,k.colorSpace),ae=r.convert(k.type),Ie=v(k.internalFormat,fe,ae,k.colorSpace),ge=n.get(w),re=n.get(k);if(re.__renderTarget=w,!ge.__hasExternalTextures){let le=Math.max(1,w.width>>W),me=Math.max(1,w.height>>W);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?t.texImage3D(J,W,Ie,le,me,w.depth,0,fe,ae,null):t.texImage2D(J,W,Ie,le,me,0,fe,ae,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),te(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,J,re.__webglTexture,0,oe(w)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,J,re.__webglTexture,W),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ee(R,w,k){if(i.bindRenderbuffer(i.RENDERBUFFER,R),w.depthBuffer){let q=w.depthTexture,J=q&&q.isDepthTexture?q.type:null,W=_(w.stencilBuffer,J),fe=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=oe(w);te(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae,W,w.width,w.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae,W,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,W,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,R)}else{let q=w.textures;for(let J=0;J<q.length;J++){let W=q[J],fe=r.convert(W.format,W.colorSpace),ae=r.convert(W.type),Ie=v(W.internalFormat,fe,ae,W.colorSpace),ge=oe(w);k&&te(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge,Ie,w.width,w.height):te(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge,Ie,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Ie,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ue(R,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=n.get(w.depthTexture);q.__renderTarget=w,(!q.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),B(w.depthTexture,0);let J=q.__webglTexture,W=oe(w);if(w.depthTexture.format===Qs)te(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0);else if(w.depthTexture.format===ur)te(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function nt(R){let w=n.get(R),k=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){let q=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),q){let J=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,q.removeEventListener("dispose",J)};q.addEventListener("dispose",J),w.__depthDisposeCallback=J}w.__boundDepthTexture=q}if(R.depthTexture&&!w.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");let q=R.texture.mipmaps;q&&q.length>0?Ue(w.__webglFramebuffer[0],R):Ue(w.__webglFramebuffer,R)}else if(k){w.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[q]),w.__webglDepthbuffer[q]===void 0)w.__webglDepthbuffer[q]=i.createRenderbuffer(),Ee(w.__webglDepthbuffer[q],R,!1);else{let J=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=w.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,W),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,W)}}else{let q=R.texture.mipmaps;if(q&&q.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Ee(w.__webglDepthbuffer,R,!1);else{let J=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,W),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,W)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ce(R,w,k){let q=n.get(R);w!==void 0&&xe(q.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&nt(R)}function Me(R){let w=R.texture,k=n.get(R),q=n.get(w);R.addEventListener("dispose",I);let J=R.textures,W=R.isWebGLCubeRenderTarget===!0,fe=J.length>1;if(fe||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=w.version,a.memory.textures++),W){k.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(w.mipmaps&&w.mipmaps.length>0){k.__webglFramebuffer[ae]=[];for(let Ie=0;Ie<w.mipmaps.length;Ie++)k.__webglFramebuffer[ae][Ie]=i.createFramebuffer()}else k.__webglFramebuffer[ae]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){k.__webglFramebuffer=[];for(let ae=0;ae<w.mipmaps.length;ae++)k.__webglFramebuffer[ae]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(fe)for(let ae=0,Ie=J.length;ae<Ie;ae++){let ge=n.get(J[ae]);ge.__webglTexture===void 0&&(ge.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&te(R)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ae=0;ae<J.length;ae++){let Ie=J[ae];k.__webglColorRenderbuffer[ae]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[ae]);let ge=r.convert(Ie.format,Ie.colorSpace),re=r.convert(Ie.type),le=v(Ie.internalFormat,ge,re,Ie.colorSpace,R.isXRRenderTarget===!0),me=oe(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,me,le,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,k.__webglColorRenderbuffer[ae])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),Ee(k.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(W){t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),Ye(i.TEXTURE_CUBE_MAP,w);for(let ae=0;ae<6;ae++)if(w.mipmaps&&w.mipmaps.length>0)for(let Ie=0;Ie<w.mipmaps.length;Ie++)xe(k.__webglFramebuffer[ae][Ie],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ie);else xe(k.__webglFramebuffer[ae],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);m(w)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(fe){for(let ae=0,Ie=J.length;ae<Ie;ae++){let ge=J[ae],re=n.get(ge),le=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(le=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(le,re.__webglTexture),Ye(le,ge),xe(k.__webglFramebuffer,R,ge,i.COLOR_ATTACHMENT0+ae,le,0),m(ge)&&p(le)}t.unbindTexture()}else{let ae=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ae=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ae,q.__webglTexture),Ye(ae,w),w.mipmaps&&w.mipmaps.length>0)for(let Ie=0;Ie<w.mipmaps.length;Ie++)xe(k.__webglFramebuffer[Ie],R,w,i.COLOR_ATTACHMENT0,ae,Ie);else xe(k.__webglFramebuffer,R,w,i.COLOR_ATTACHMENT0,ae,0);m(w)&&p(ae),t.unbindTexture()}R.depthBuffer&&nt(R)}function Ve(R){let w=R.textures;for(let k=0,q=w.length;k<q;k++){let J=w[k];if(m(J)){let W=M(R),fe=n.get(J).__webglTexture;t.bindTexture(W,fe),p(W),t.unbindTexture()}}}let P=[],we=[];function Re(R){if(R.samples>0){if(te(R)===!1){let w=R.textures,k=R.width,q=R.height,J=i.COLOR_BUFFER_BIT,W=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=n.get(R),ae=w.length>1;if(ae)for(let ge=0;ge<w.length;ge++)t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer);let Ie=R.texture.mipmaps;Ie&&Ie.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let ge=0;ge<w.length;ge++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),ae){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,fe.__webglColorRenderbuffer[ge]);let re=n.get(w[ge]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,re,0)}i.blitFramebuffer(0,0,k,q,0,0,k,q,J,i.NEAREST),c===!0&&(P.length=0,we.length=0,P.push(i.COLOR_ATTACHMENT0+ge),R.depthBuffer&&R.resolveDepthBuffer===!1&&(P.push(W),we.push(W),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,we)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,P))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ae)for(let ge=0;ge<w.length;ge++){t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,fe.__webglColorRenderbuffer[ge]);let re=n.get(w[ge]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,re,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){let w=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function oe(R){return Math.min(s.maxSamples,R.samples)}function te(R){let w=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ne(R){let w=a.render.frame;h.get(R)!==w&&(h.set(R,w),R.update())}function ce(R,w){let k=R.colorSpace,q=R.format,J=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||k!==Li&&k!==ri&&(gt.getTransfer(k)===St?(q!==In||J!==kn)&&rt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):dt("WebGLTextures: Unsupported texture color space:",k)),w}function Ge(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=U,this.setTexture2D=B,this.setTexture2DArray=H,this.setTexture3D=Q,this.setTextureCube=z,this.rebindTextures=Ce,this.setupRenderTarget=Me,this.updateRenderTargetMipmap=Ve,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=nt,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=te}function Pg(i,e){function t(n,s=ri){let r,a=gt.getTransfer(s);if(n===kn)return i.UNSIGNED_BYTE;if(n===Lo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Uo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Tl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Al)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Sl)return i.BYTE;if(n===wl)return i.SHORT;if(n===lr)return i.UNSIGNED_SHORT;if(n===Do)return i.INT;if(n===Mi)return i.UNSIGNED_INT;if(n===si)return i.FLOAT;if(n===qn)return i.HALF_FLOAT;if(n===El)return i.ALPHA;if(n===Cl)return i.RGB;if(n===In)return i.RGBA;if(n===Qs)return i.DEPTH_COMPONENT;if(n===ur)return i.DEPTH_STENCIL;if(n===fr)return i.RED;if(n===No)return i.RED_INTEGER;if(n===Fo)return i.RG;if(n===Oo)return i.RG_INTEGER;if(n===Bo)return i.RGBA_INTEGER;if(n===ra||n===aa||n===oa||n===ca)if(a===St)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ra)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ra)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ca)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===zo||n===ko||n===Vo||n===Go)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===zo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ko)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Vo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Go)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ho||n===Wo||n===Xo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ho||n===Wo)return a===St?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Xo)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===qo||n===Yo||n===Zo||n===$o||n===Jo||n===Ko||n===jo||n===Qo||n===ec||n===tc||n===nc||n===ic||n===sc||n===rc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===qo)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Yo)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zo)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$o)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Jo)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ko)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===jo)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Qo)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ec)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===tc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ic)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ac||n===oc||n===cc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ac)return a===St?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===oc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===lc||n===hc||n===uc||n===fc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===lc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===hc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===uc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Dg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Lg=`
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

}`,Jl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Yr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Rn({vertexShader:Dg,fragmentShader:Lg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new en(new Oi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Kl=class extends Ui{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,f=null,u=null,d=null,x=null,g=typeof XRWebGLBinding<"u",m=new Jl,p={},M=t.getContextAttributes(),v=null,_=null,E=[],S=[],I=new ot,D=null,y=new gn;y.viewport=new Vt;let b=new gn;b.viewport=new Vt;let T=[y,b],U=new bo,L=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ie=E[X];return ie===void 0&&(ie=new rr,E[X]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(X){let ie=E[X];return ie===void 0&&(ie=new rr,E[X]=ie),ie.getGripSpace()},this.getHand=function(X){let ie=E[X];return ie===void 0&&(ie=new rr,E[X]=ie),ie.getHandSpace()};function B(X){let ie=S.indexOf(X.inputSource);if(ie===-1)return;let xe=E[ie];xe!==void 0&&(xe.update(X.inputSource,X.frame,l||a),xe.dispatchEvent({type:X.type,data:X.inputSource}))}function H(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",Q);for(let X=0;X<E.length;X++){let ie=S[X];ie!==null&&(S[X]=null,E[X].disconnect(ie))}L=null,O=null,m.reset();for(let X in p)delete p[X];e.setRenderTarget(v),d=null,u=null,f=null,s=null,_=null,ft.stop(),n.isPresenting=!1,e.setPixelRatio(D),e.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&rt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&rt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&g&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",H),s.addEventListener("inputsourceschange",Q),M.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(I),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,Ee=null,Ue=null;M.depth&&(Ue=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=M.stencil?ur:Qs,Ee=M.stencil?hr:Mi);let nt={colorFormat:t.RGBA8,depthFormat:Ue,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(nt),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new On(u.textureWidth,u.textureHeight,{format:In,type:kn,depthTexture:new Ms(u.textureWidth,u.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let xe={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,xe),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new On(d.framebufferWidth,d.framebufferHeight,{format:In,type:kn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),ft.setContext(s),ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q(X){for(let ie=0;ie<X.removed.length;ie++){let xe=X.removed[ie],Ee=S.indexOf(xe);Ee>=0&&(S[Ee]=null,E[Ee].disconnect(xe))}for(let ie=0;ie<X.added.length;ie++){let xe=X.added[ie],Ee=S.indexOf(xe);if(Ee===-1){for(let nt=0;nt<E.length;nt++)if(nt>=S.length){S.push(xe),Ee=nt;break}else if(S[nt]===null){S[nt]=xe,Ee=nt;break}if(Ee===-1)break}let Ue=E[Ee];Ue&&Ue.connect(xe)}}let z=new $,se=new $;function ne(X,ie,xe){z.setFromMatrixPosition(ie.matrixWorld),se.setFromMatrixPosition(xe.matrixWorld);let Ee=z.distanceTo(se),Ue=ie.projectionMatrix.elements,nt=xe.projectionMatrix.elements,Ce=Ue[14]/(Ue[10]-1),Me=Ue[14]/(Ue[10]+1),Ve=(Ue[9]+1)/Ue[5],P=(Ue[9]-1)/Ue[5],we=(Ue[8]-1)/Ue[0],Re=(nt[8]+1)/nt[0],oe=Ce*we,te=Ce*Re,Ne=Ee/(-we+Re),ce=Ne*-we;if(ie.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(ce),X.translateZ(Ne),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Ue[10]===-1)X.projectionMatrix.copy(ie.projectionMatrix),X.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{let Ge=Ce+Ne,R=Me+Ne,w=oe-ce,k=te+(Ee-ce),q=Ve*Me/R*Ge,J=P*Me/R*Ge;X.projectionMatrix.makePerspective(w,k,q,J,Ge,R),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function Be(X,ie){ie===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ie.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let ie=X.near,xe=X.far;m.texture!==null&&(m.depthNear>0&&(ie=m.depthNear),m.depthFar>0&&(xe=m.depthFar)),U.near=b.near=y.near=ie,U.far=b.far=y.far=xe,(L!==U.near||O!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),L=U.near,O=U.far),U.layers.mask=X.layers.mask|6,y.layers.mask=U.layers.mask&3,b.layers.mask=U.layers.mask&5;let Ee=X.parent,Ue=U.cameras;Be(U,Ee);for(let nt=0;nt<Ue.length;nt++)Be(Ue[nt],Ee);Ue.length===2?ne(U,y,b):U.projectionMatrix.copy(y.projectionMatrix),Ye(X,U,Ee)};function Ye(X,ie,xe){xe===null?X.matrix.copy(ie.matrixWorld):(X.matrix.copy(xe.matrixWorld),X.matrix.invert(),X.matrix.multiply(ie.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(ie.projectionMatrix),X.projectionMatrixInverse.copy(ie.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=nr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(X){c=X,u!==null&&(u.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(X){return p[X]};let He=null;function Je(X,ie){if(h=ie.getViewerPose(l||a),x=ie,h!==null){let xe=h.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let Ee=!1;xe.length!==U.cameras.length&&(U.cameras.length=0,Ee=!0);for(let Me=0;Me<xe.length;Me++){let Ve=xe[Me],P=null;if(d!==null)P=d.getViewport(Ve);else{let Re=f.getViewSubImage(u,Ve);P=Re.viewport,Me===0&&(e.setRenderTargetTextures(_,Re.colorTexture,Re.depthStencilTexture),e.setRenderTarget(_))}let we=T[Me];we===void 0&&(we=new gn,we.layers.enable(Me),we.viewport=new Vt,T[Me]=we),we.matrix.fromArray(Ve.transform.matrix),we.matrix.decompose(we.position,we.quaternion,we.scale),we.projectionMatrix.fromArray(Ve.projectionMatrix),we.projectionMatrixInverse.copy(we.projectionMatrix).invert(),we.viewport.set(P.x,P.y,P.width,P.height),Me===0&&(U.matrix.copy(we.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Ee===!0&&U.cameras.push(we)}let Ue=s.enabledFeatures;if(Ue&&Ue.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){f=n.getBinding();let Me=f.getDepthInformation(xe[0]);Me&&Me.isValid&&Me.texture&&m.init(Me,s.renderState)}if(Ue&&Ue.includes("camera-access")&&g){e.state.unbindTexture(),f=n.getBinding();for(let Me=0;Me<xe.length;Me++){let Ve=xe[Me].camera;if(Ve){let P=p[Ve];P||(P=new Yr,p[Ve]=P);let we=f.getCameraImage(Ve);P.sourceTexture=we}}}}for(let xe=0;xe<E.length;xe++){let Ee=S[xe],Ue=E[xe];Ee!==null&&Ue!==void 0&&Ue.update(Ee,ie,l||a)}He&&He(X,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),x=null}let ft=new af;ft.setAnimationLoop(Je),this.setAnimationLoop=function(X){He=X},this.dispose=function(){}}},Rs=new Xn,Ug=new wt;function Ng(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Nl(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,v,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),x(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),g(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,M,v):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Sn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Sn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=e.get(p),v=M.envMap,_=M.envMapRotation;v&&(m.envMap.value=v,Rs.copy(_),Rs.x*=-1,Rs.y*=-1,Rs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Rs.y*=-1,Rs.z*=-1),m.envMapRotation.value.setFromMatrix4(Ug.makeRotationFromEuler(Rs)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,M,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=v*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Sn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){let M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Fg(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,v){let _=v.program;n.uniformBlockBinding(M,_)}function l(M,v){let _=s[M.id];_===void 0&&(x(M),_=h(M),s[M.id]=_,M.addEventListener("dispose",m));let E=v.program;n.updateUBOMapping(M,E);let S=e.render.frame;r[M.id]!==S&&(u(M),r[M.id]=S)}function h(M){let v=f();M.__bindingPointIndex=v;let _=i.createBuffer(),E=M.__size,S=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,E,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,_),_}function f(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return dt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){let v=s[M.id],_=M.uniforms,E=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let S=0,I=_.length;S<I;S++){let D=Array.isArray(_[S])?_[S]:[_[S]];for(let y=0,b=D.length;y<b;y++){let T=D[y];if(d(T,S,y,E)===!0){let U=T.__offset,L=Array.isArray(T.value)?T.value:[T.value],O=0;for(let B=0;B<L.length;B++){let H=L[B],Q=g(H);typeof H=="number"||typeof H=="boolean"?(T.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,U+O,T.__data)):H.isMatrix3?(T.__data[0]=H.elements[0],T.__data[1]=H.elements[1],T.__data[2]=H.elements[2],T.__data[3]=0,T.__data[4]=H.elements[3],T.__data[5]=H.elements[4],T.__data[6]=H.elements[5],T.__data[7]=0,T.__data[8]=H.elements[6],T.__data[9]=H.elements[7],T.__data[10]=H.elements[8],T.__data[11]=0):(H.toArray(T.__data,O),O+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(M,v,_,E){let S=M.value,I=v+"_"+_;if(E[I]===void 0)return typeof S=="number"||typeof S=="boolean"?E[I]=S:E[I]=S.clone(),!0;{let D=E[I];if(typeof S=="number"||typeof S=="boolean"){if(D!==S)return E[I]=S,!0}else if(D.equals(S)===!1)return D.copy(S),!0}return!1}function x(M){let v=M.uniforms,_=0,E=16;for(let I=0,D=v.length;I<D;I++){let y=Array.isArray(v[I])?v[I]:[v[I]];for(let b=0,T=y.length;b<T;b++){let U=y[b],L=Array.isArray(U.value)?U.value:[U.value];for(let O=0,B=L.length;O<B;O++){let H=L[O],Q=g(H),z=_%E,se=z%Q.boundary,ne=z+se;_+=se,ne!==0&&E-ne<Q.storage&&(_+=E-ne),U.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=_,_+=Q.storage}}}let S=_%E;return S>0&&(_+=E-S),M.__size=_,M.__cache={},this}function g(M){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?rt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):rt("WebGLRenderer: Unsupported uniform value type.",M),v}function m(M){let v=M.target;v.removeEventListener("dispose",m);let _=a.indexOf(v.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let M in s)i.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Og=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]),ki=null;function Bg(){return ki===null&&(ki=new ti(Og,32,32,Fo,qn),ki.minFilter=Xt,ki.magFilter=Xt,ki.wrapS=xi,ki.wrapT=xi,ki.generateMipmaps=!1,ki.needsUpdate=!0),ki}var gc=class{constructor(e={}){let{canvas:t=Cu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let x=new Set([Bo,Oo,No]),g=new Set([kn,Mi,lr,hr,Lo,Uo]),m=new Uint32Array(4),p=new Int32Array(4),M=null,v=null,_=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,I=!1;this._outputColorSpace=un;let D=0,y=0,b=null,T=-1,U=null,L=new Vt,O=new Vt,B=null,H=new qe(0),Q=0,z=t.width,se=t.height,ne=1,Be=null,Ye=null,He=new Vt(0,0,z,se),Je=new Vt(0,0,z,se),ft=!1,X=new ji,ie=!1,xe=!1,Ee=new wt,Ue=new $,nt=new Vt,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Me=!1;function Ve(){return b===null?ne:1}let P=n;function we(C,V){return t.getContext(C,V)}try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"181"}`),t.addEventListener("webglcontextlost",he,!1),t.addEventListener("webglcontextrestored",ee,!1),t.addEventListener("webglcontextcreationerror",Fe,!1),P===null){let V="webgl2";if(P=we(V,C),P===null)throw we(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw C("WebGLRenderer: "+C.message),C}let Re,oe,te,Ne,ce,Ge,R,w,k,q,J,W,fe,ae,Ie,ge,re,le,me,Xe,Te,Ke,N,pe;function ve(){Re=new ex(P),Re.init(),Ke=new Pg(P,Re),oe=new Xm(P,Re,e,Ke),te=new Rg(P,Re),oe.reversedDepthBuffer&&u&&te.buffers.depth.setReversed(!0),Ne=new ix(P),ce=new xg,Ge=new Ig(P,Re,te,ce,oe,Ke,Ne),R=new Ym(S),w=new Qm(S),k=new op(P),N=new Hm(P,k),q=new tx(P,k,Ne,N),J=new rx(P,q,k,Ne),me=new sx(P,oe,Ge),ge=new qm(ce),W=new mg(S,R,w,Re,oe,N,ge),fe=new Ng(S,ce),ae=new vg,Ie=new wg(Re),le=new Gm(S,R,w,te,J,d,c),re=new Eg(S,J,oe),pe=new Fg(P,Ne,oe,te),Xe=new Wm(P,Re,Ne),Te=new nx(P,Re,Ne),Ne.programs=W.programs,S.capabilities=oe,S.extensions=Re,S.properties=ce,S.renderLists=ae,S.shadowMap=re,S.state=te,S.info=Ne}ve();let _e=new Kl(S,P);this.xr=_e,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let C=Re.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Re.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(C){C!==void 0&&(ne=C,this.setSize(z,se,!1))},this.getSize=function(C){return C.set(z,se)},this.setSize=function(C,V,Y=!0){if(_e.isPresenting){rt("WebGLRenderer: Can't change size while VR device is presenting.");return}z=C,se=V,t.width=Math.floor(C*ne),t.height=Math.floor(V*ne),Y===!0&&(t.style.width=C+"px",t.style.height=V+"px"),this.setViewport(0,0,C,V)},this.getDrawingBufferSize=function(C){return C.set(z*ne,se*ne).floor()},this.setDrawingBufferSize=function(C,V,Y){z=C,se=V,ne=Y,t.width=Math.floor(C*Y),t.height=Math.floor(V*Y),this.setViewport(0,0,C,V)},this.getCurrentViewport=function(C){return C.copy(L)},this.getViewport=function(C){return C.copy(He)},this.setViewport=function(C,V,Y,K){C.isVector4?He.set(C.x,C.y,C.z,C.w):He.set(C,V,Y,K),te.viewport(L.copy(He).multiplyScalar(ne).round())},this.getScissor=function(C){return C.copy(Je)},this.setScissor=function(C,V,Y,K){C.isVector4?Je.set(C.x,C.y,C.z,C.w):Je.set(C,V,Y,K),te.scissor(O.copy(Je).multiplyScalar(ne).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(C){te.setScissorTest(ft=C)},this.setOpaqueSort=function(C){Be=C},this.setTransparentSort=function(C){Ye=C},this.getClearColor=function(C){return C.copy(le.getClearColor())},this.setClearColor=function(){le.setClearColor(...arguments)},this.getClearAlpha=function(){return le.getClearAlpha()},this.setClearAlpha=function(){le.setClearAlpha(...arguments)},this.clear=function(C=!0,V=!0,Y=!0){let K=0;if(C){let G=!1;if(b!==null){let de=b.texture.format;G=x.has(de)}if(G){let de=b.texture.type,Se=g.has(de),ze=le.getClearColor(),Pe=le.getClearAlpha(),tt=ze.r,it=ze.g,We=ze.b;Se?(m[0]=tt,m[1]=it,m[2]=We,m[3]=Pe,P.clearBufferuiv(P.COLOR,0,m)):(p[0]=tt,p[1]=it,p[2]=We,p[3]=Pe,P.clearBufferiv(P.COLOR,0,p))}else K|=P.COLOR_BUFFER_BIT}V&&(K|=P.DEPTH_BUFFER_BIT),Y&&(K|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",ee,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),le.dispose(),ae.dispose(),Ie.dispose(),ce.dispose(),R.dispose(),w.dispose(),J.dispose(),N.dispose(),pe.dispose(),W.dispose(),_e.dispose(),_e.removeEventListener("sessionstart",as),_e.removeEventListener("sessionend",Sr),Ct.stop()};function he(C){C.preventDefault(),Ll("WebGLRenderer: Context Lost."),I=!0}function ee(){Ll("WebGLRenderer: Context Restored."),I=!1;let C=Ne.autoReset,V=re.enabled,Y=re.autoUpdate,K=re.needsUpdate,G=re.type;ve(),Ne.autoReset=C,re.enabled=V,re.autoUpdate=Y,re.needsUpdate=K,re.type=G}function Fe(C){dt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Qe(C){let V=C.target;V.removeEventListener("dispose",Qe),Mt(V)}function Mt(C){vt(C),ce.remove(C)}function vt(C){let V=ce.get(C).programs;V!==void 0&&(V.forEach(function(Y){W.releaseProgram(Y)}),C.isShaderMaterial&&W.releaseShaderCache(C))}this.renderBufferDirect=function(C,V,Y,K,G,de){V===null&&(V=Ce);let Se=G.isMesh&&G.matrixWorld.determinant()<0,ze=Dc(C,V,Y,K,G);te.setMaterial(K,Se);let Pe=Y.index,tt=1;if(K.wireframe===!0){if(Pe=q.getWireframeAttribute(Y),Pe===void 0)return;tt=2}let it=Y.drawRange,We=Y.attributes.position,at=it.start*tt,_t=(it.start+it.count)*tt;de!==null&&(at=Math.max(at,de.start*tt),_t=Math.min(_t,(de.start+de.count)*tt)),Pe!==null?(at=Math.max(at,0),_t=Math.min(_t,Pe.count)):We!=null&&(at=Math.max(at,0),_t=Math.min(_t,We.count));let Ut=_t-at;if(Ut<0||Ut===1/0)return;N.setup(G,K,ze,Y,Pe);let Nt,mt=Xe;if(Pe!==null&&(Nt=k.get(Pe),mt=Te,mt.setIndex(Nt)),G.isMesh)K.wireframe===!0?(te.setLineWidth(K.wireframeLinewidth*Ve()),mt.setMode(P.LINES)):mt.setMode(P.TRIANGLES);else if(G.isLine){let je=K.linewidth;je===void 0&&(je=1),te.setLineWidth(je*Ve()),G.isLineSegments?mt.setMode(P.LINES):G.isLineLoop?mt.setMode(P.LINE_LOOP):mt.setMode(P.LINE_STRIP)}else G.isPoints?mt.setMode(P.POINTS):G.isSprite&&mt.setMode(P.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)tr("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),mt.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(Re.get("WEBGL_multi_draw"))mt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let je=G._multiDrawStarts,Rt=G._multiDrawCounts,et=G._multiDrawCount,Ht=Pe?k.get(Pe).bytesPerElement:1,Gn=ce.get(K).currentProgram.getUniforms();for(let jt=0;jt<et;jt++)Gn.setValue(P,"_gl_DrawID",jt),mt.render(je[jt]/Ht,Rt[jt])}else if(G.isInstancedMesh)mt.renderInstances(at,Ut,G.count);else if(Y.isInstancedBufferGeometry){let je=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Rt=Math.min(Y.instanceCount,je);mt.renderInstances(at,Ut,Rt)}else mt.render(at,Ut)};function Un(C,V,Y){C.transparent===!0&&C.side===Dt&&C.forceSinglePass===!1?(C.side=Sn,C.needsUpdate=!0,Us(C,V,Y),C.side=Di,C.needsUpdate=!0,Us(C,V,Y),C.side=Dt):Us(C,V,Y)}this.compile=function(C,V,Y=null){Y===null&&(Y=C),v=Ie.get(Y),v.init(V),E.push(v),Y.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(v.pushLight(G),G.castShadow&&v.pushShadow(G))}),C!==Y&&C.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(v.pushLight(G),G.castShadow&&v.pushShadow(G))}),v.setupLights();let K=new Set;return C.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let de=G.material;if(de)if(Array.isArray(de))for(let Se=0;Se<de.length;Se++){let ze=de[Se];Un(ze,Y,G),K.add(ze)}else Un(de,Y,G),K.add(de)}),v=E.pop(),K},this.compileAsync=function(C,V,Y=null){let K=this.compile(C,V,Y);return new Promise(G=>{function de(){if(K.forEach(function(Se){ce.get(Se).currentProgram.isReady()&&K.delete(Se)}),K.size===0){G(C);return}setTimeout(de,10)}Re.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let Tn=null;function Pc(C){Tn&&Tn(C)}function as(){Ct.stop()}function Sr(){Ct.start()}let Ct=new af;Ct.setAnimationLoop(Pc),typeof self<"u"&&Ct.setContext(self),this.setAnimationLoop=function(C){Tn=C,_e.setAnimationLoop(C),C===null?Ct.stop():Ct.start()},_e.addEventListener("sessionstart",as),_e.addEventListener("sessionend",Sr),this.render=function(C,V){if(V!==void 0&&V.isCamera!==!0){dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),_e.enabled===!0&&_e.isPresenting===!0&&(_e.cameraAutoUpdate===!0&&_e.updateCamera(V),V=_e.getCamera()),C.isScene===!0&&C.onBeforeRender(S,C,V,b),v=Ie.get(C,E.length),v.init(V),E.push(v),Ee.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),X.setFromProjectionMatrix(Ee,ei,V.reversedDepth),xe=this.localClippingEnabled,ie=ge.init(this.clippingPlanes,xe),M=ae.get(C,_.length),M.init(),_.push(M),_e.enabled===!0&&_e.isPresenting===!0){let de=S.xr.getDepthSensingMesh();de!==null&&rn(de,V,-1/0,S.sortObjects)}rn(C,V,0,S.sortObjects),M.finish(),S.sortObjects===!0&&M.sort(Be,Ye),Me=_e.enabled===!1||_e.isPresenting===!1||_e.hasDepthSensing()===!1,Me&&le.addToRenderList(M,C),this.info.render.frame++,ie===!0&&ge.beginShadows();let Y=v.state.shadowsArray;re.render(Y,C,V),ie===!0&&ge.endShadows(),this.info.autoReset===!0&&this.info.reset();let K=M.opaque,G=M.transmissive;if(v.setupLights(),V.isArrayCamera){let de=V.cameras;if(G.length>0)for(let Se=0,ze=de.length;Se<ze;Se++){let Pe=de[Se];Ma(K,G,C,Pe)}Me&&le.render(C);for(let Se=0,ze=de.length;Se<ze;Se++){let Pe=de[Se];Vn(M,C,Pe,Pe.viewport)}}else G.length>0&&Ma(K,G,C,V),Me&&le.render(C),Vn(M,C,V);b!==null&&y===0&&(Ge.updateMultisampleRenderTarget(b),Ge.updateRenderTargetMipmap(b)),C.isScene===!0&&C.onAfterRender(S,C,V),N.resetDefaultState(),T=-1,U=null,E.pop(),E.length>0?(v=E[E.length-1],ie===!0&&ge.setGlobalState(S.clippingPlanes,v.state.camera)):v=null,_.pop(),_.length>0?M=_[_.length-1]:M=null};function rn(C,V,Y,K){if(C.visible===!1)return;if(C.layers.test(V.layers)){if(C.isGroup)Y=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(V);else if(C.isLight)v.pushLight(C),C.castShadow&&v.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||X.intersectsSprite(C)){K&&nt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Ee);let Se=J.update(C),ze=C.material;ze.visible&&M.push(C,Se,ze,Y,nt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||X.intersectsObject(C))){let Se=J.update(C),ze=C.material;if(K&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),nt.copy(C.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),nt.copy(Se.boundingSphere.center)),nt.applyMatrix4(C.matrixWorld).applyMatrix4(Ee)),Array.isArray(ze)){let Pe=Se.groups;for(let tt=0,it=Pe.length;tt<it;tt++){let We=Pe[tt],at=ze[We.materialIndex];at&&at.visible&&M.push(C,Se,at,Y,nt.z,We)}}else ze.visible&&M.push(C,Se,ze,Y,nt.z,null)}}let de=C.children;for(let Se=0,ze=de.length;Se<ze;Se++)rn(de[Se],V,Y,K)}function Vn(C,V,Y,K){let{opaque:G,transmissive:de,transparent:Se}=C;v.setupLightsView(Y),ie===!0&&ge.setGlobalState(S.clippingPlanes,Y),K&&te.viewport(L.copy(K)),G.length>0&&Gi(G,V,Y),de.length>0&&Gi(de,V,Y),Se.length>0&&Gi(Se,V,Y),te.buffers.depth.setTest(!0),te.buffers.depth.setMask(!0),te.buffers.color.setMask(!0),te.setPolygonOffset(!1)}function Ma(C,V,Y,K){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[K.id]===void 0&&(v.state.transmissionRenderTarget[K.id]=new On(1,1,{generateMipmaps:!0,type:Re.has("EXT_color_buffer_half_float")||Re.has("EXT_color_buffer_float")?qn:kn,minFilter:bi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:gt.workingColorSpace}));let de=v.state.transmissionRenderTarget[K.id],Se=K.viewport||L;de.setSize(Se.z*S.transmissionResolutionScale,Se.w*S.transmissionResolutionScale);let ze=S.getRenderTarget(),Pe=S.getActiveCubeFace(),tt=S.getActiveMipmapLevel();S.setRenderTarget(de),S.getClearColor(H),Q=S.getClearAlpha(),Q<1&&S.setClearColor(16777215,.5),S.clear(),Me&&le.render(Y);let it=S.toneMapping;S.toneMapping=zi;let We=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),v.setupLightsView(K),ie===!0&&ge.setGlobalState(S.clippingPlanes,K),Gi(C,Y,K),Ge.updateMultisampleRenderTarget(de),Ge.updateRenderTargetMipmap(de),Re.has("WEBGL_multisampled_render_to_texture")===!1){let at=!1;for(let _t=0,Ut=V.length;_t<Ut;_t++){let Nt=V[_t],{object:mt,geometry:je,material:Rt,group:et}=Nt;if(Rt.side===Dt&&mt.layers.test(K.layers)){let Ht=Rt.side;Rt.side=Sn,Rt.needsUpdate=!0,Sa(mt,Y,K,je,Rt,et),Rt.side=Ht,Rt.needsUpdate=!0,at=!0}}at===!0&&(Ge.updateMultisampleRenderTarget(de),Ge.updateRenderTargetMipmap(de))}S.setRenderTarget(ze,Pe,tt),S.setClearColor(H,Q),We!==void 0&&(K.viewport=We),S.toneMapping=it}function Gi(C,V,Y){let K=V.isScene===!0?V.overrideMaterial:null;for(let G=0,de=C.length;G<de;G++){let Se=C[G],{object:ze,geometry:Pe,group:tt}=Se,it=Se.material;it.allowOverride===!0&&K!==null&&(it=K),ze.layers.test(Y.layers)&&Sa(ze,V,Y,Pe,it,tt)}}function Sa(C,V,Y,K,G,de){C.onBeforeRender(S,V,Y,K,G,de),C.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),G.onBeforeRender(S,V,Y,K,C,de),G.transparent===!0&&G.side===Dt&&G.forceSinglePass===!1?(G.side=Sn,G.needsUpdate=!0,S.renderBufferDirect(Y,V,K,G,C,de),G.side=Di,G.needsUpdate=!0,S.renderBufferDirect(Y,V,K,G,C,de),G.side=Dt):S.renderBufferDirect(Y,V,K,G,C,de),C.onAfterRender(S,V,Y,K,G,de)}function Us(C,V,Y){V.isScene!==!0&&(V=Ce);let K=ce.get(C),G=v.state.lights,de=v.state.shadowsArray,Se=G.state.version,ze=W.getParameters(C,G.state,de,V,Y),Pe=W.getProgramCacheKey(ze),tt=K.programs;K.environment=C.isMeshStandardMaterial?V.environment:null,K.fog=V.fog,K.envMap=(C.isMeshStandardMaterial?w:R).get(C.envMap||K.environment),K.envMapRotation=K.environment!==null&&C.envMap===null?V.environmentRotation:C.envMapRotation,tt===void 0&&(C.addEventListener("dispose",Qe),tt=new Map,K.programs=tt);let it=tt.get(Pe);if(it!==void 0){if(K.currentProgram===it&&K.lightsStateVersion===Se)return Ta(C,ze),it}else ze.uniforms=W.getUniforms(C),C.onBeforeCompile(ze,S),it=W.acquireProgram(ze,Pe),tt.set(Pe,it),K.uniforms=ze.uniforms;let We=K.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(We.clippingPlanes=ge.uniform),Ta(C,ze),K.needsLights=Aa(C),K.lightsStateVersion=Se,K.needsLights&&(We.ambientLightColor.value=G.state.ambient,We.lightProbe.value=G.state.probe,We.directionalLights.value=G.state.directional,We.directionalLightShadows.value=G.state.directionalShadow,We.spotLights.value=G.state.spot,We.spotLightShadows.value=G.state.spotShadow,We.rectAreaLights.value=G.state.rectArea,We.ltc_1.value=G.state.rectAreaLTC1,We.ltc_2.value=G.state.rectAreaLTC2,We.pointLights.value=G.state.point,We.pointLightShadows.value=G.state.pointShadow,We.hemisphereLights.value=G.state.hemi,We.directionalShadowMap.value=G.state.directionalShadowMap,We.directionalShadowMatrix.value=G.state.directionalShadowMatrix,We.spotShadowMap.value=G.state.spotShadowMap,We.spotLightMatrix.value=G.state.spotLightMatrix,We.spotLightMap.value=G.state.spotLightMap,We.pointShadowMap.value=G.state.pointShadowMap,We.pointShadowMatrix.value=G.state.pointShadowMatrix),K.currentProgram=it,K.uniformsList=null,it}function wa(C){if(C.uniformsList===null){let V=C.currentProgram.getUniforms();C.uniformsList=mr.seqWithValue(V.seq,C.uniforms)}return C.uniformsList}function Ta(C,V){let Y=ce.get(C);Y.outputColorSpace=V.outputColorSpace,Y.batching=V.batching,Y.batchingColor=V.batchingColor,Y.instancing=V.instancing,Y.instancingColor=V.instancingColor,Y.instancingMorph=V.instancingMorph,Y.skinning=V.skinning,Y.morphTargets=V.morphTargets,Y.morphNormals=V.morphNormals,Y.morphColors=V.morphColors,Y.morphTargetsCount=V.morphTargetsCount,Y.numClippingPlanes=V.numClippingPlanes,Y.numIntersection=V.numClipIntersection,Y.vertexAlphas=V.vertexAlphas,Y.vertexTangents=V.vertexTangents,Y.toneMapping=V.toneMapping}function Dc(C,V,Y,K,G){V.isScene!==!0&&(V=Ce),Ge.resetTextureUnits();let de=V.fog,Se=K.isMeshStandardMaterial?V.environment:null,ze=b===null?S.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:Li,Pe=(K.isMeshStandardMaterial?w:R).get(K.envMap||Se),tt=K.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,it=!!Y.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),We=!!Y.morphAttributes.position,at=!!Y.morphAttributes.normal,_t=!!Y.morphAttributes.color,Ut=zi;K.toneMapped&&(b===null||b.isXRRenderTarget===!0)&&(Ut=S.toneMapping);let Nt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,mt=Nt!==void 0?Nt.length:0,je=ce.get(K),Rt=v.state.lights;if(ie===!0&&(xe===!0||C!==U)){let ln=C===U&&K.id===T;ge.setState(K,C,ln)}let et=!1;K.version===je.__version?(je.needsLights&&je.lightsStateVersion!==Rt.state.version||je.outputColorSpace!==ze||G.isBatchedMesh&&je.batching===!1||!G.isBatchedMesh&&je.batching===!0||G.isBatchedMesh&&je.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&je.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&je.instancing===!1||!G.isInstancedMesh&&je.instancing===!0||G.isSkinnedMesh&&je.skinning===!1||!G.isSkinnedMesh&&je.skinning===!0||G.isInstancedMesh&&je.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&je.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&je.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&je.instancingMorph===!1&&G.morphTexture!==null||je.envMap!==Pe||K.fog===!0&&je.fog!==de||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==ge.numPlanes||je.numIntersection!==ge.numIntersection)||je.vertexAlphas!==tt||je.vertexTangents!==it||je.morphTargets!==We||je.morphNormals!==at||je.morphColors!==_t||je.toneMapping!==Ut||je.morphTargetsCount!==mt)&&(et=!0):(et=!0,je.__version=K.version);let Ht=je.currentProgram;et===!0&&(Ht=Us(K,V,G));let Gn=!1,jt=!1,Zn=!1,yt=Ht.getUniforms(),qt=je.uniforms;if(te.useProgram(Ht.program)&&(Gn=!0,jt=!0,Zn=!0),K.id!==T&&(T=K.id,jt=!0),Gn||U!==C){te.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),yt.setValue(P,"projectionMatrix",C.projectionMatrix),yt.setValue(P,"viewMatrix",C.matrixWorldInverse);let hn=yt.map.cameraPosition;hn!==void 0&&hn.setValue(P,Ue.setFromMatrixPosition(C.matrixWorld)),oe.logarithmicDepthBuffer&&yt.setValue(P,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&yt.setValue(P,"isOrthographic",C.isOrthographicCamera===!0),U!==C&&(U=C,jt=!0,Zn=!0)}if(G.isSkinnedMesh){yt.setOptional(P,G,"bindMatrix"),yt.setOptional(P,G,"bindMatrixInverse");let ln=G.skeleton;ln&&(ln.boneTexture===null&&ln.computeBoneTexture(),yt.setValue(P,"boneTexture",ln.boneTexture,Ge))}G.isBatchedMesh&&(yt.setOptional(P,G,"batchingTexture"),yt.setValue(P,"batchingTexture",G._matricesTexture,Ge),yt.setOptional(P,G,"batchingIdTexture"),yt.setValue(P,"batchingIdTexture",G._indirectTexture,Ge),yt.setOptional(P,G,"batchingColorTexture"),G._colorsTexture!==null&&yt.setValue(P,"batchingColorTexture",G._colorsTexture,Ge));let yn=Y.morphAttributes;if((yn.position!==void 0||yn.normal!==void 0||yn.color!==void 0)&&me.update(G,Y,Ht),(jt||je.receiveShadow!==G.receiveShadow)&&(je.receiveShadow=G.receiveShadow,yt.setValue(P,"receiveShadow",G.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(qt.envMap.value=Pe,qt.flipEnvMap.value=Pe.isCubeTexture&&Pe.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&V.environment!==null&&(qt.envMapIntensity.value=V.environmentIntensity),qt.dfgLUT!==void 0&&(qt.dfgLUT.value=Bg()),jt&&(yt.setValue(P,"toneMappingExposure",S.toneMappingExposure),je.needsLights&&an(qt,Zn),de&&K.fog===!0&&fe.refreshFogUniforms(qt,de),fe.refreshMaterialUniforms(qt,K,ne,se,v.state.transmissionRenderTarget[C.id]),mr.upload(P,wa(je),qt,Ge)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(mr.upload(P,wa(je),qt,Ge),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&yt.setValue(P,"center",G.center),yt.setValue(P,"modelViewMatrix",G.modelViewMatrix),yt.setValue(P,"normalMatrix",G.normalMatrix),yt.setValue(P,"modelMatrix",G.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let ln=K.uniformsGroups;for(let hn=0,ls=ln.length;hn<ls;hn++){let fi=ln[hn];pe.update(fi,Ht),pe.bind(fi,Ht)}}return Ht}function an(C,V){C.ambientLightColor.needsUpdate=V,C.lightProbe.needsUpdate=V,C.directionalLights.needsUpdate=V,C.directionalLightShadows.needsUpdate=V,C.pointLights.needsUpdate=V,C.pointLightShadows.needsUpdate=V,C.spotLights.needsUpdate=V,C.spotLightShadows.needsUpdate=V,C.rectAreaLights.needsUpdate=V,C.hemisphereLights.needsUpdate=V}function Aa(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return y},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(C,V,Y){let K=ce.get(C);K.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),ce.get(C.texture).__webglTexture=V,ce.get(C.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:Y,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,V){let Y=ce.get(C);Y.__webglFramebuffer=V,Y.__useDefaultFramebuffer=V===void 0};let os=P.createFramebuffer();this.setRenderTarget=function(C,V=0,Y=0){b=C,D=V,y=Y;let K=!0,G=null,de=!1,Se=!1;if(C){let Pe=ce.get(C);if(Pe.__useDefaultFramebuffer!==void 0)te.bindFramebuffer(P.FRAMEBUFFER,null),K=!1;else if(Pe.__webglFramebuffer===void 0)Ge.setupRenderTarget(C);else if(Pe.__hasExternalTextures)Ge.rebindTextures(C,ce.get(C.texture).__webglTexture,ce.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let We=C.depthTexture;if(Pe.__boundDepthTexture!==We){if(We!==null&&ce.has(We)&&(C.width!==We.image.width||C.height!==We.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(C)}}let tt=C.texture;(tt.isData3DTexture||tt.isDataArrayTexture||tt.isCompressedArrayTexture)&&(Se=!0);let it=ce.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(it[V])?G=it[V][Y]:G=it[V],de=!0):C.samples>0&&Ge.useMultisampledRTT(C)===!1?G=ce.get(C).__webglMultisampledFramebuffer:Array.isArray(it)?G=it[Y]:G=it,L.copy(C.viewport),O.copy(C.scissor),B=C.scissorTest}else L.copy(He).multiplyScalar(ne).floor(),O.copy(Je).multiplyScalar(ne).floor(),B=ft;if(Y!==0&&(G=os),te.bindFramebuffer(P.FRAMEBUFFER,G)&&K&&te.drawBuffers(C,G),te.viewport(L),te.scissor(O),te.setScissorTest(B),de){let Pe=ce.get(C.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+V,Pe.__webglTexture,Y)}else if(Se){let Pe=V;for(let tt=0;tt<C.textures.length;tt++){let it=ce.get(C.textures[tt]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+tt,it.__webglTexture,Y,Pe)}}else if(C!==null&&Y!==0){let Pe=ce.get(C.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Pe.__webglTexture,Y)}T=-1},this.readRenderTargetPixels=function(C,V,Y,K,G,de,Se,ze=0){if(!(C&&C.isWebGLRenderTarget)){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=ce.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Se!==void 0&&(Pe=Pe[Se]),Pe){te.bindFramebuffer(P.FRAMEBUFFER,Pe);try{let tt=C.textures[ze],it=tt.format,We=tt.type;if(!oe.textureFormatReadable(it)){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!oe.textureTypeReadable(We)){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=C.width-K&&Y>=0&&Y<=C.height-G&&(C.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+ze),P.readPixels(V,Y,K,G,Ke.convert(it),Ke.convert(We),de))}finally{let tt=b!==null?ce.get(b).__webglFramebuffer:null;te.bindFramebuffer(P.FRAMEBUFFER,tt)}}},this.readRenderTargetPixelsAsync=async function(C,V,Y,K,G,de,Se,ze=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=ce.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Se!==void 0&&(Pe=Pe[Se]),Pe)if(V>=0&&V<=C.width-K&&Y>=0&&Y<=C.height-G){te.bindFramebuffer(P.FRAMEBUFFER,Pe);let tt=C.textures[ze],it=tt.format,We=tt.type;if(!oe.textureFormatReadable(it))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!oe.textureTypeReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let at=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,at),P.bufferData(P.PIXEL_PACK_BUFFER,de.byteLength,P.STREAM_READ),C.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+ze),P.readPixels(V,Y,K,G,Ke.convert(it),Ke.convert(We),0);let _t=b!==null?ce.get(b).__webglFramebuffer:null;te.bindFramebuffer(P.FRAMEBUFFER,_t);let Ut=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Ru(P,Ut,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,at),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,de),P.deleteBuffer(at),P.deleteSync(Ut),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,V=null,Y=0){let K=Math.pow(2,-Y),G=Math.floor(C.image.width*K),de=Math.floor(C.image.height*K),Se=V!==null?V.x:0,ze=V!==null?V.y:0;Ge.setTexture2D(C,0),P.copyTexSubImage2D(P.TEXTURE_2D,Y,0,0,Se,ze,G,de),te.unbindTexture()};let cs=P.createFramebuffer(),ui=P.createFramebuffer();this.copyTextureToTexture=function(C,V,Y=null,K=null,G=0,de=null){de===null&&(G!==0?(tr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),de=G,G=0):de=0);let Se,ze,Pe,tt,it,We,at,_t,Ut,Nt=C.isCompressedTexture?C.mipmaps[de]:C.image;if(Y!==null)Se=Y.max.x-Y.min.x,ze=Y.max.y-Y.min.y,Pe=Y.isBox3?Y.max.z-Y.min.z:1,tt=Y.min.x,it=Y.min.y,We=Y.isBox3?Y.min.z:0;else{let yn=Math.pow(2,-G);Se=Math.floor(Nt.width*yn),ze=Math.floor(Nt.height*yn),C.isDataArrayTexture?Pe=Nt.depth:C.isData3DTexture?Pe=Math.floor(Nt.depth*yn):Pe=1,tt=0,it=0,We=0}K!==null?(at=K.x,_t=K.y,Ut=K.z):(at=0,_t=0,Ut=0);let mt=Ke.convert(V.format),je=Ke.convert(V.type),Rt;V.isData3DTexture?(Ge.setTexture3D(V,0),Rt=P.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Ge.setTexture2DArray(V,0),Rt=P.TEXTURE_2D_ARRAY):(Ge.setTexture2D(V,0),Rt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,V.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,V.unpackAlignment);let et=P.getParameter(P.UNPACK_ROW_LENGTH),Ht=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Gn=P.getParameter(P.UNPACK_SKIP_PIXELS),jt=P.getParameter(P.UNPACK_SKIP_ROWS),Zn=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Nt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Nt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,tt),P.pixelStorei(P.UNPACK_SKIP_ROWS,it),P.pixelStorei(P.UNPACK_SKIP_IMAGES,We);let yt=C.isDataArrayTexture||C.isData3DTexture,qt=V.isDataArrayTexture||V.isData3DTexture;if(C.isDepthTexture){let yn=ce.get(C),ln=ce.get(V),hn=ce.get(yn.__renderTarget),ls=ce.get(ln.__renderTarget);te.bindFramebuffer(P.READ_FRAMEBUFFER,hn.__webglFramebuffer),te.bindFramebuffer(P.DRAW_FRAMEBUFFER,ls.__webglFramebuffer);for(let fi=0;fi<Pe;fi++)yt&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ce.get(C).__webglTexture,G,We+fi),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ce.get(V).__webglTexture,de,Ut+fi)),P.blitFramebuffer(tt,it,Se,ze,at,_t,Se,ze,P.DEPTH_BUFFER_BIT,P.NEAREST);te.bindFramebuffer(P.READ_FRAMEBUFFER,null),te.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(G!==0||C.isRenderTargetTexture||ce.has(C)){let yn=ce.get(C),ln=ce.get(V);te.bindFramebuffer(P.READ_FRAMEBUFFER,cs),te.bindFramebuffer(P.DRAW_FRAMEBUFFER,ui);for(let hn=0;hn<Pe;hn++)yt?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,yn.__webglTexture,G,We+hn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,yn.__webglTexture,G),qt?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ln.__webglTexture,de,Ut+hn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ln.__webglTexture,de),G!==0?P.blitFramebuffer(tt,it,Se,ze,at,_t,Se,ze,P.COLOR_BUFFER_BIT,P.NEAREST):qt?P.copyTexSubImage3D(Rt,de,at,_t,Ut+hn,tt,it,Se,ze):P.copyTexSubImage2D(Rt,de,at,_t,tt,it,Se,ze);te.bindFramebuffer(P.READ_FRAMEBUFFER,null),te.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else qt?C.isDataTexture||C.isData3DTexture?P.texSubImage3D(Rt,de,at,_t,Ut,Se,ze,Pe,mt,je,Nt.data):V.isCompressedArrayTexture?P.compressedTexSubImage3D(Rt,de,at,_t,Ut,Se,ze,Pe,mt,Nt.data):P.texSubImage3D(Rt,de,at,_t,Ut,Se,ze,Pe,mt,je,Nt):C.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,de,at,_t,Se,ze,mt,je,Nt.data):C.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,de,at,_t,Nt.width,Nt.height,mt,Nt.data):P.texSubImage2D(P.TEXTURE_2D,de,at,_t,Se,ze,mt,je,Nt);P.pixelStorei(P.UNPACK_ROW_LENGTH,et),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ht),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Gn),P.pixelStorei(P.UNPACK_SKIP_ROWS,jt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Zn),de===0&&V.generateMipmaps&&P.generateMipmap(Rt),te.unbindTexture()},this.initRenderTarget=function(C){ce.get(C).__webglFramebuffer===void 0&&Ge.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Ge.setTextureCube(C,0):C.isData3DTexture?Ge.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Ge.setTexture2DArray(C,0):Ge.setTexture2D(C,0),te.unbindTexture()},this.resetState=function(){D=0,y=0,b=null,te.reset(),N.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}};var oi=(i,e=0,t=1)=>Math.max(e,Math.min(i,t)),ai=(i,e,t)=>i+(e-i)*t,Et=Math.PI*2,ua=$,Gt=i=>()=>(i=Math.imul(1664525,i)+1013904223>>>0,i/4294967296);function wn(i,e){let t=Math.imul(i*97|0,1597334677)^Math.imul(e*89|0,3812015801);return t=Math.imul(t^t>>>16,569420461),(t^t>>>15)>>>0}var jl=new Map;function yc(i){if(typeof i!="number")return i;if(!jl.has(i)){let e=new qe(i);jl.set(i,[e.r,e.g,e.b])}return jl.get(i)}var zt=(i,e)=>yc(i).map(t=>t*e),bc=(i,e,t)=>{let n=yc(e);return yc(i).map((s,r)=>ai(s,n[r],t))};var Ps=[0,1,0],sn=(i,e,t=1)=>[i[0]+e[0]*t,i[1]+e[1]*t,i[2]+e[2]*t],fa=(i,e,t)=>[ai(i[0],e[0],t),ai(i[1],e[1],t),ai(i[2],e[2],t)];function is(i,e,t){let n=e[0]-i[0],s=e[1]-i[1],r=e[2]-i[2],a=t[0]-i[0],o=t[1]-i[1],c=t[2]-i[2],l=s*c-r*o,h=r*a-n*c,f=n*o-s*a,u=Math.hypot(l,h,f)||1;return[l/u,h/u,f/u]}var Lt=class{constructor(){this.pos=[],this.uv=[],this.no=[],this.rgb=[],this.index=[]}vert(e,t,n,s){let r=this.pos.length/3;return this.pos.push(...e),this.uv.push(...t),this.no.push(...s),this.rgb.push(...yc(n)),r}face(e,t,n,s,r,a=[0,0,1,1],o=null,c=null){let l=o||is(e,t,n),[h,f,u,d]=a,x=this.vert(e,[h,f],c?c[0]:r,l);this.vert(t,[u,f],c?c[1]:r,l),this.vert(n,[u,d],c?c[2]:r,l),this.index.push(x,x+1,x+2),s&&(this.vert(s,[h,d],c?c[3]:r,l),this.index.push(x,x+2,x+3))}box(e,t,n,s,r,a,o,c=1,l=0,h=!1,f=[0,0,1,1],u=null){let d=c*s*.5,x=l*s*.5,g=-l*a*.5,m=c*a*.5,p=[e-d-g,t,n-x-m],M=[e+d-g,t,n+x-m],v=[e+d+g,t,n+x+m],_=[e-d+g,t,n-x+m],E=[p[0],t+r,p[2]],S=[M[0],t+r,M[2]],I=[v[0],t+r,v[2]],D=[_[0],t+r,_[2]];this.face(M,p,E,S,o,f,[l,0,-c]),this.face(v,M,S,I,o,f,[c,0,l]),this.face(_,v,I,D,o,f,[-l,0,c]),this.face(p,_,D,E,o,f,[-c,0,-l]),this.face(E,D,I,S,u||o,f,Ps),h&&this.face(p,M,v,_,zt(o,.6),f,[0,-1,0])}beam(e,t,n,s,r,a=5,o=[0,0,1,1]){let c=new ua(t[0]-e[0],t[1]-e[1],t[2]-e[2]).normalize(),l=new ua().crossVectors(c,Math.abs(c.z)<.93?new ua(0,0,1):new ua(1,0,0)).normalize(),h=new ua().crossVectors(c,l),f=(x,g,m)=>[g[0]+m*(l.x*Math.cos(x)+h.x*Math.sin(x)),g[1]+m*(l.y*Math.cos(x)+h.y*Math.sin(x)),g[2]+m*(l.z*Math.cos(x)+h.z*Math.sin(x))],u=f(0,e,n),d=f(0,t,s);for(let x=1;x<=a;x++){let g=Et*x/a,m=f(g,e,n),p=f(g,t,s);this.face(u,m,p,d,r,o),u=m,d=p}}geometry(e=!0){let t=new Bn;if(e)for(let n=0;n<this.pos.length;n+=3)this.pos[n]=this.pos[n]*.001-16.16,this.pos[n+1]*=.001,this.pos[n+2]=this.pos[n+2]*.001-16.16;return t.setAttribute("position",new Kt(this.pos,3)),t.setAttribute("normal",new Kt(this.no,3)),t.setAttribute("uv",new Kt(this.uv,2)),t.setAttribute("color",new Kt(this.rgb,3)),t.setIndex(this.index),t}finish(e,t,n=!0,s=!0){if(!this.index.length)return;let r=new en(this.geometry(),t);return r.castShadow=n,r.receiveShadow=s,e.add(r),r}};function gr(i){i.removeFromParent(),i.traverse(e=>{e.isInstancedMesh?e.dispose():e.geometry&&!e.userData.shared&&e.geometry.dispose()})}var Yn=320,vr,Dn=(i,e=.018,t=.018,n=.982,s=.982)=>[(i%4+e)*.25,(3-(i>>2)+t)*.25,(i%4+n)*.25,(3-(i>>2)+s)*.25];function zg(){if(vr)return vr;let i=document.createElement("canvas");i.width=i.height=4*Yn;let e=i.getContext("2d"),t=Gt(411),n=Array.from({length:256},(c,l)=>"rgb("+l+","+l+","+l+")"),s=c=>n[oi(c,0,255)|0],r=(c,l,h,f,u,d)=>{e.lineWidth=u,e.strokeStyle=s(d),e.beginPath(),e.moveTo(c,l),e.lineTo(h,f),e.stroke()},a=(c,l,h,f,u,d)=>{e.fillStyle=s(d),e.beginPath(),e.ellipse(c,l,h,f,u,0,Et),e.fill()};function o(c,l){e.save(),e.translate(c%4*Yn,(c>>2)*Yn),e.beginPath(),e.rect(3,3,Yn-6,Yn-6),e.clip(),l(),e.restore()}for(let c of[0,1,2,3,4,8,9,10,12,15])o(c,()=>{let l=c===4,h=c===8,f=c===9,u=c>=10,d=l?70:u?47:h?30:35;e.translate(160,160);let x=[];for(let g=0;g<d;g++){let m=g*2.39996+t()*.8,p=Math.sqrt((g+t())/d),M=Math.cos(m)*p*(l?126:114),v=Math.sin(m)*p*119,_=.63*Math.sqrt(1-p*p)+.37*t(),E=(u?23:26)*(t()*.69+.68);x.push([M,v,E,_]);let S=M*.51+t()*30-15,I=(v+99)*.44;r(0,94,S,I,t()*2.6+1.17,95),r(S,I,M,v,1.6,134)}x.sort((g,m)=>g[3]-m[3]);for(let[g,m,p,M]of x){let v=141+67*M;h||a(g,m,p*.48,p*.41,0,v*.69);let _=l?50:u?32:h?41:65;for(let E=0;E<_;E++){let S=t()*Et,I=Math.sqrt(t()),D=Math.cos(S)*I,y=Math.sin(S)*I,b=v+t()*110-26*I-42*y-18*D-28,T=(l?4.65:h?10:f?8.6:6.12)*(.52+t()*.95),U=T*(h?.219:f?.41:.26+t()*.34),L=h?1.29-D*.89+t()*.64:S+t()-.5,O=g+D*p,B=m+y*p;a(O,B,T,U,L,b),E%4===0&&a(O,B,T*.88,U*.29,L,b*1.28),c===12&&E%7===0&&M>.38&&(e.fillStyle=t()<.65?"#ff947b":"#ffcd6a",e.beginPath(),e.arc(O+2,B-3,4.6+t()*3.3,0,Et),e.fill())}}});o(5,()=>{e.translate(160,0),r(0,320,0,7,8,171);for(let c=0;c<59;c++){let l=(c+t()*.47)/59;for(let h of[-1,1]){if(t()<.054)continue;let f=312-l*297+t()*2.45,u=h*(33+110*Math.pow(Math.sin(Math.PI*l),.62))*(.76+t()*.28),d=Math.min(f-7,21+39*l+t()*23),x=(t()-.6)*23,g=145+t()*111,m=u*(.84+t()*.15);e.beginPath(),e.moveTo(0,f+3.1),e.quadraticCurveTo(u*.66,f-d*.45+x,m,f-d),e.quadraticCurveTo(u*.56,f-d*.46+x-5.5,0,f-2.7),e.fillStyle=s(g),e.fill(),e.beginPath(),e.moveTo(0,f),e.quadraticCurveTo(u*.61,f-d*.46+x-3,m,f-d),e.strokeStyle=s(g*.63),e.lineWidth=1.3,e.stroke()}}r(0,320,0,16,3,238)}),o(6,()=>{e.translate(160,0),r(0,Yn,0,4,8,110);for(let c=0;c<49;c++)for(let l of[-1,1]){let h=Yn-22-c*5.8,f=l*(125-c*1.9)*(.72+t()*.38);r(0,h,f,h-23,4,130);for(let u=0;u<50;u++){let d=t();r(f*d,h-d*23,f*d+l*(3+t()*15),h-d*23-t()*17,2+t()*4,133+t()*118)}}}),o(13,()=>{r(160,319,160,168,10,184);for(let c=0;c<43;c++){let l=-1.62+c*.077,h=128+t()*20-13*Math.abs(l),f=(d,x)=>[160+Math.sin(d)*x,164-Math.cos(d)*x],u=f(l,h);e.fillStyle=s(134+t()*103),e.beginPath(),e.moveTo(160,178);for(let d of[f(l-.053,h*.74),u,f(l+.05,h*.64)])e.lineTo(...d);e.fill(),r(160,175,...u,1.73,241),t()<.38&&r(...u,u[0]+Math.sin(l)*6,u[1]+17+t()*21,1.8,158)}});for(let c of[7,14])o(c,()=>{e.fillStyle=s(212),e.fillRect(0,0,Yn,Yn);for(let l=0;l<2700;l++){let h=t()*Yn,f=t()*Yn;r(h,f,h+t()*9-4,f+4+t()*24,1+t()*5,161+t()*91)}if(c===14)for(let l=0;l<18;l++){let h=Yn*l/18;for(let f=0;f<13;f++){let u=f*25,d=4*Math.sin(f*.41+l);r(u,h+d,u+26,h+d+2,4,111+t()*42),r(u,h+d+3,u+24,h+d+5,2,240)}}});return o(11,()=>{for(let c=0;c<157;c++){let l=(t()-.5)*2,h=160+l*(52+t()*92),f=19+l*l*144+t()*113,u=160+l*62,d=269-t()*104;if(e.beginPath(),e.moveTo(u,319),e.quadraticCurveTo(u,d,h,f),e.quadraticCurveTo(u+6+t()*4,d,u+4,319),e.fillStyle=s(117+t()*127),e.fill(),c%4===0)for(let x=0;x<8;x++)a(h-l*x*2.4,f+3*x,6,1.85,-1.57+l*.7+(x%2-.5)*.81,200+t()*54)}}),vr=new ii(i),vr.colorSpace=un,vr.anisotropy=4,vr}function da(i,e=!1,t=!1){let n=new Mn({map:zg(),side:Dt,alphaTest:.32,alphaToCoverage:!0,vertexColors:!0});return n.shadowSide=Dt,n.customProgramCacheKey=()=>e?"understory":t?"hillside":"canopy",n.onBeforeCompile=s=>{s.uniforms.gust=i,s.vertexShader=`uniform vec2 gust;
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
        `).replace("#include <normal_fragment_begin>",st.normal_fragment_begin.replace("normal *= faceDirection;","")).replace("#include <lights_lambert_pars_fragment>",st.lights_lambert_pars_fragment.replace("vec3 irradiance = dotNL * directLight.color;",`
                float trans=pow(max(0.,dot(-directLight.direction,geometryViewDir)),4.);
                float rim=max(0.,dot(geometryNormal,normalize(directLight.direction+geometryViewDir)));
                vec3 scattering=vec3(1.13,1.,.56)*(.091+.29*trans)*(1.-dotNL*.75);
                vec3 irradiance = directLight.color*(dotNL+blade*scattering);
                reflectedLight.directSpecular+=directLight.color*(.009*blade*pow(rim,21.)*dotNL);
            `)).replace("#include <opaque_fragment>",`outgoingLight+=diffuseColor.rgb*blade*${e?".274":".087"};
            #include <opaque_fragment>`)},n}var ci={value:new ot},kg,Vg;function Ql(){return Vg??=da(ci)}function uf(i){return kg??=[eh(0,517,i),Ql()]}function eh(i,e,t){let n=new Lt,s=Gt(e),r=!t&&e%3===0,a=t?1.237:.854,o=t?.07:s()*.39+.095,c=x=>[o*x*(.23+.77*x),a*x,-.1*Math.sin(x*3.1)],l=[.39,.31,.238],h=Dn(14,.056,.06,.944,.94);if(t){let x=t.attributes.position;for(let g=0;g<504;g+=3){let m=[],p=[];for(let _=g;_<g+3;_++){let E=x.getY(_)/a,S=c(E),I=1.31+.62*(1-E)**6+.84*E**8;m.push([S[0]+x.getX(_)*I,S[1],S[2]+x.getZ(_)*I]);let D=Math.floor(g/84),y=Math.atan2(x.getZ(_),x.getX(_));p.push([.625+Math.sin(y*2+.4)*.105,.024+.201*oi(E*6-D)])}let M=is(...m),v=n.pos.length/3;m.forEach((_,E)=>n.vert(_,p[E],l,M)),n.index.push(v,v+1,v+2)}}else{let x=[7,4,2,1][i],g=m=>(r?.045:.065)+.064*(1-m)**7+.019*m**6;for(let m=0;m<x;m++){let p=m/x,M=(m+1)/x;n.beam(c(m?p:-.03),c(M),g(p),g(M),l,i===0?8:5,h)}}let f=c(1);i<2&&(n.beam(c(.914),c(.967),.075,.123,[.184,.112,.053],8,h),n.beam(c(.967),f,.13,.084,[.224,.137,.076],8,h));let u=(r?[37,24,16,10]:[43,28,18,10])[i],d=[7,4,3,2][i];for(let x=0;x<u;x++){let g=(x+s()*.65)/u,m=x*2.39996+s()*.35,p=g>.808,M=(r?.76:1)*(.83+.33*s())*(p?.68:1),v=M*(t?.279:.215),_=(r?.264:.157)*(.78+.49*s())*(i>1?1.34:1),E=[-Math.sin(m),0,Math.cos(m)],S=1.35-g*2.07+.315*s(),I=(r?.69:1.38)*(.76+s()*.49+.23*g),D=s()-.5,y=p?[1.13,.618,.467]:g>.706?[.99,.945,.78]:[.83+s()*.28,1,.82+s()*.55],b=(1.13-.46*g)*(.68+.59*s());for(let T=0;T<=d;T++){let U=T/d,L=S-I*U,O=(Math.sin(S)-Math.sin(L))*M/I,B=(Math.cos(L)-Math.cos(S))*v/I,H=sn([f[0]+Math.cos(m)*O,f[1]+B-g*.025,f[2]+Math.sin(m)*O],E,D*U*U*.28),Q=zt(y,b*(.42+U*.86+.29*Math.sin(U*3)));for(let z of[-1,0,1]){let se=sn(H,E,_*z);se[1]-=Math.abs(z)*(.022+.012*U+z*.048*D*U);let ne=sn([-Math.sin(L)*Math.cos(m),Math.cos(L)*1.88+.27,-Math.sin(L)*Math.sin(m)],E,.4*z+D*U),Be=Dn(r?13:5),Ye=ai(Be[0],Be[2],.5+.5*z),He=n.vert(se,[Ye,ai(Be[1],Be[3],U)],z?zt(Q,.82):Q,ne);T&&z!==-1&&n.index.push(He-4,He-3,He,He-4,He,He-1)}}}return n.geometry(!1)}var ma=new Map,ff,Mc=i=>[ma.get(i),ff[i]],Gg=new Bi({vertexColors:!0,roughness:.62,metalness:.075,side:Dt,envMapIntensity:.31}),Hg=new Mn({vertexColors:!0,side:Dt}),pa=new Bt;function Wg(){let i=new Lt;i.box(0,.037,0,1.53,.185,1.53,4338987);for(let e of[-1,1])i.box(0,.179,e*.764,1.61,.066,.078,6709850),i.box(e*.764,.179,0,.078,.066,1.45,6709850);for(let e=0;e<32;e++){let t=e*Et/32,n=(e+1)*Et/32,s=(a,o,c)=>[Math.cos(a)*o,c,Math.sin(a)*o],r=.728/Math.max(Math.abs(Math.cos(t)),Math.abs(Math.sin(t)));for(let a of[.468,.664])i.face(s(t,a+.032,.24),s(t,a-.032,.24),s(n,a-.032,.24),s(n,a+.032,.24),5459527,void 0,[0,1,0]);i.face(s(t-.042,.48,.233),s(t+.042,.48,.233),s(t+.042,r,.233),s(t-.042,r,.233),7169111,void 0,[0,1,0])}return i.geometry(!1)}function df(i){ma.set("Street grate",Wg()),ff=i.growth,delete i.growth;let e=new qe;for(let[t,[n,s]]of Object.entries(i)){let r=new Bn,a=[],o=[];for(let c=0;c<s.length;c+=4){e.setHex(s[c+3]);for(let l=0;l<3;l++){let h=s[c+l]*3,f=n[h+2]*.001;t==="Date crown"&&(c>=672?f=1.237+(f-1.237)*.285:f*=1.237/1.256),a.push(n[h]*.001,f,-n[h+1]*.001),t==="Date crown"&&c>=672?o.push(e.r*.63,e.g*.66,e.b*.86):o.push(e.r,e.g,e.b)}}r.setAttribute("position",new Kt(a,3)),r.setAttribute("color",new Kt(o,3)),r.computeVertexNormals(),ma.set(t,r)}}function cn(i,e,t,n,s,r=0,a=1,o=a,c=a){let l=i.userData.placements??=new Map;l.has(e)||l.set(e,[]),l.get(e).push([t,n,s,r,a,o,c])}function _r(i){if(i.userData.placements){for(let[e,t]of i.userData.placements){let n=["Date crown","Wild oat","Agave"].includes(e),[s,r]=e==="Date crown"?uf(ma.get(e)):[ma.get(e),n?Hg:Gg],a=new ni(s,r,t.length);a.name=e;let o=0;for(let[c,l,h,f,u,d,x]of t)pa.position.set(c*.001-16.16,l*.001,h*.001-16.16),pa.rotation.set(0,f,0),pa.scale.set(u*.001,d*.001,x*.001),pa.updateMatrix(),e==="Date crown"&&a.setColorAt(o,new qe([8886114,8228196,7637588,8755049][wn(c,h)%4])),a.setMatrixAt(o++,pa.matrix);a.castShadow=e!=="Wild oat",a.receiveShadow=!0,i.add(a)}delete i.userData.placements}}function pf(i,e){let t=new vn,n=(s,r,a,o=0,c=1,l=c,h=c,f=0)=>cn(t,s,r,e(r,a)*1e3+f,a,o,c,l,h);n("Campanile",22197.7,8594.6,.074),n("PostHall",22207,8599,Math.PI+.074),n("Nave",17423.1,27133.5,.044,1,1,1,1.35),n("Basilica",17433.4,27151.1,.044);for(let s=0;s<34;s++)n("Arcade",22223+s*3.91,8564-s*.39,.099);for(let s=0;s<10;s++){let r=27182+s*9;for(let a of[-1,1])n("Date crown",17340+a*15,r,s,3.35,10+Math.sin(s*5+a)*1.8,3.35)}return _r(t),i.add(t),t}function mf(i,e,t){let n=(s,r,a,o,c,l=c,h=c,f=0)=>cn(e,s,r,t(r,a)*1e3+f,a,o,c,l,h);for(let[s,r,a,o]of i.props)s===4&&n("Lantern",r,a,o,1,1,1,.14),s===5&&n("Slat bench",r,a,o,1,1,1,.12);for(let[s,r,a,o,c,l,h,f,u,d]of i.stripes){let x=Gt(wn(s,r)),g=(p,M,v,_,E,S=E,I=E,D=0)=>n(p,s+M*a-v*o,r+M*o+v*a,_,E,S,I,D),m=-Math.atan2(o,a);if(h===1&&c>14)for(let p of[-1,1])g("Inlet",c*.61,p*(f*.5-.34),m+Math.PI/2,1,1,1,.074);if(h===3&&l===0&&c>5&&g("Trail board",4,f*.5+1.16,m+Math.PI/2,1),h===1&&c>13&&d&2){let p=r>26500,M=p||s>21200&&s<23200&&r<9100,v=x()>.5?1:-1;if(x()>.4&&g("Hydrant",c*.48,v*(f/2+.44),m,.9,1,.9,.15),M&&c>21)for(let _ of[-1,1])for(let E=7;E<c-5;E+=13.9){if(x()<.21)continue;let S=_*(f/2+1.18);if(p&&d&32&&x()>.14){let I=3.17+x()*1.08;g("Date crown",E,S,x()*6.28,I,7.5+x()*5.5,I),g("Street grate",E,S,m,1)}else g("Planter",E,S,m,1.48,1.02,1.39,.21),g("Agave",E,S,x()*6.28,.67,.71,.71,.63)}}if(h===3||h===2)for(let p of[-1,1]){let M=f*.5+(h===3?1.1:.5);for(let v=x()*2;v<c;v+=.75+x()*2.55){let _=p*(M+x()**2*2.9),E=.28+x()*.54;g("Wild oat",v,_,x()*6.28,E,E*.9,E),x()<.091&&g("Agave",v,_+p*.85,x()*6.28,E*1.07)}}}_r(e)}function Xg(){let i=new Lt;for(let e=0;e<3;e++){let t=2.39996*e,n=Math.cos(t),s=Math.sin(t),r=(c,l)=>[c*n+.34*l*s,l-.22,-c*s+.34*l*n],a=i.pos.length/3,o=Dn(e===1?4:1+e);for(let[c,l]of[[-1,0],[1,0],[1,1],[-1,1]]){let h=r(c,l*1.2);i.vert(h,[o[c+1],o[2*l+1]],zt(16777215,l?1.15:.22),[h[0]*.8,.15+l,h[2]*.8])}i.index.push(a,a+1,a+2,a,a+2,a+3)}return i.geometry(!1)}var xf=[7435849,7501900,8620124,5860419,5857602,8288851,6057288];function gf(i,e,t,n){let s=Xg(),r=da(ci,!1,!0),a=Mc("Shale")[0],o=new Bi({vertexColors:!0,roughness:.91,side:Dt}),c=new Bt,l=new qe,h=new Map,f=(m,p,M,v,_,E)=>{let S=Math.floor(m/505)*512+Math.floor(p/505);h.has(S)||h.set(S,[[],[]]),h.get(S)[+E].push(m*.001-16.16,t(m,p),p*.001-16.16,M*.001,v*.001,M*.001*(.52+.51*_()),_()*Et,E?15722460:xf[Math.floor(_()*xf.length)],.72+_()*.66)};for(let m of e){if(m.n!==2020)continue;let p=m.r,M=p+1,v=m.n/p,_=m.heights,E=Gt(wn(m.x,m.z));for(let S=1;S<p;S++)for(let I=1;I<p;I++){let D=I+S*M,y=(_[D+1]-_[D-1])/(64*v),b=(_[D+M]-_[D-M])/(64*v),T=y*y+b*b;if(T<.039||_[D]<710)continue;let U=m.x+v*(I+E()-.5),L=m.z+v*(S+E()-.5),O=Math.sin(.023*U-.011*L+Math.sin(.044*L))*.19+Math.sin(.061*L+.027*U)*.13+b*.4;if(E()>(Math.min(.84,T*3)+O)*(n?.63:.84))continue;let B=T>.5&&E()<.24,H=B?1:2+Math.floor(E()*4);for(let Q=0;Q<H;Q++){let z=E()*Et,se=Q?1+E()*4:0,ne=B?.81+E()*1.56:.84+E()**1.5*2.12;f(U+Math.cos(z)*se,L+Math.sin(z)*se,ne,ne*(B?.55+E()*.38:.52+E()*.56),E,B)}}}let u=[];for(let[m,p]of h)for(let M=0;M<2;M++){let v=p[M];if(!v.length)continue;let _=new ni(M?a:s,M?o:r,v.length/9);for(let E=0;E<v.length;E+=9)c.position.fromArray(v,E),c.scale.fromArray(v,E+3),c.rotation.y=v[E+6],c.updateMatrix(),_.setMatrixAt(E/9,c.matrix),_.setColorAt(E/9,l.setHex(v[E+7]).multiplyScalar(v[E+8]));_.computeBoundingSphere(),_.receiveShadow=!0,_.matrixAutoUpdate=!1,i.add(_),u.push(_)}let d=-100,x=0,g=0;return(m,p)=>{if(!(Math.abs(d-m.x)+Math.abs(x-m.z)<.08&&Math.abs(g-p)<.1)){d=m.x,x=m.z,g=p;for(let M of u){let v=M.boundingSphere;M.visible=p<1.45&&v.center.distanceToSquared(m)<(v.radius+2.35)**2}}}}var yr=Math.PI/180,qg=Date.UTC(2027,1,21,14,30);function vf(i,e,t,n){let s=((1377+i)*360/8192-180)*yr,r=Math.atan(Math.sinh(Math.PI*(1-(3258+e)/4096))),a=(qg+t*1e3)/864e5-10957.5,o=(357.529+.98560028*a)*yr,c=(280.459+.98564736*a+1.915*Math.sin(o)+.02*Math.sin(2*o))*yr,l=(23.439-36e-8*a)*yr,h=Math.atan2(Math.cos(l)*Math.sin(c),Math.cos(c)),f=Math.asin(Math.sin(l)*Math.sin(c)),u=(280.46061837+360.98564736629*a)*yr+s-h,d=Math.cos(f)*Math.cos(u),x=Math.sin(f);return n.set(-Math.cos(f)*Math.sin(u),d*Math.cos(r)+x*Math.sin(r),d*Math.sin(r)-x*Math.cos(r)).normalize(),Math.asin(n.y)/yr}function _f(i){let e=Math.floor(i/60)+390;return(Math.floor(e/60)%12||12)+":"+String(e%60).padStart(2,"0")+(e>=720?" PM":" AM")}var bf,Mf;function yf(i,e,t,n,s,r,a,o){let c=document.createElement("canvas");c.width=e,c.height=t;let l=c.getContext("2d",{alpha:!1});l.scale(e/r,t/a),l.translate(-n,-s),l.lineCap=l.lineJoin="round";let h=new Path2D;for(let u of i){h.moveTo(...u[0]);for(let d of u)h.lineTo(...d);o&&(h.lineTo(u[u.length-1][0],s+a+1e4),h.lineTo(u[0][0],s+a+1e4),h.closePath(),l.fillStyle="white",l.fill(h))}if(o){l.clip(h);for(let u=18;u>0;u--)l.lineWidth=u*u*2.46,l.strokeStyle="rgb("+[128+Math.floor(127*u/18),0,0].join(",")+")",l.stroke(h)}else for(let u=27;u>=1;u--)l.lineWidth=u*2.5,l.strokeStyle="rgb("+[255-8*(u-1),0,0].join(",")+")",l.stroke(h);let f=new ii(c);return f.flipY=!1,f}function Sf({coast:i,river:e}){bf=yf([i],2048,1024,-1e4,11e3,48e3,24e3,!0),Mf=yf(e,1024,4096,15400,9e3,3100,19300,!1)}function Sc(i,e){let t=i.onBeforeCompile,n=i.customProgramCacheKey();return i.onBeforeCompile=(s,r)=>{t.call(i,s,r),s.uniforms.channelMap={value:e?bf:Mf},s.uniforms.breeze=ci,s.fragmentShader=`uniform sampler2D channelMap; uniform vec2 breeze;
`+s.fragmentShader,e||(s.fragmentShader=s.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
if(k==11.&&side>.014)gl_FragColor.a=.075+.22*(1.-side/.044);`))},i.customProgramCacheKey=()=>n+"wet"+e,i}var li;function xa(){if(li)return li;let i=Gt(5248),e=512,t=new Uint8Array(e*e*4),n=new Float32Array(e*e);for(let s=0;s<4;s++){n.fill(0);let r=0;for(let a=[3,5,7,9][s];a<=9;a++){let o=1<<a,c=o/e,l=2**(-.52*a);r+=l;let h=new Float32Array(o*o);for(let f=0;f<h.length;f++)h[f]=i();for(let f=0;f<e;f++)for(let u=0;u<e;u++){let d=u*c|0,x=f*c|0,g=(d+1)%o,m=u*c-d,p=f*c-x,M=x*o,v=(x+1)%o*o;n[f*e+u]+=l*ai(ai(h[M+d],h[M+g],m),ai(h[v+d],h[v+g],m),p)}}for(let a=0;a<n.length;a++)t[a*4+s]=Math.round(n[a]/r*255)}return li=new ti(t,e,e),li.wrapS=li.wrapT=js,li.generateMipmaps=!0,li.minFilter=bi,li.magFilter=Xt,li.needsUpdate=!0,li.anisotropy=4,li}var Yg=`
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
`;function br(i,e,t,n="",s=!1){return i.customProgramCacheKey=()=>t+n+e,i.onBeforeCompile=r=>{r.uniforms.grain={value:xa()};let a="varying vec2 local; varying vec3 globalPos; "+(s?"varying vec4 data;":"")+`
`;r.vertexShader=(s?`attribute vec4 details;
`:"")+a+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 local=uv; globalPos=position; `+(s?"data=details;":"")+`
`),r.fragmentShader=Yg+(s?`varying vec4 data;
`:"")+e+r.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+t+`
`).replace("#include <opaque_fragment>",n+`
#include <opaque_fragment>`)},i}var th=()=>new Mn({vertexColors:!0,side:Dt});function wf(){return br(th(),"",`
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
    `,"outgoingLight+=glow*pane;",!0)}function Tf(){return br(th(),"",`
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
    `,!0)}var ss=()=>br(th(),"",`
    vec4 noise=texture2D(grain,globalPos.xz*100.+vec2(globalPos.y*27.,-globalPos.y*70.));
    diffuseColor.rgb*=.91+.12*noise.g+.06*noise.a;
`);function Zg(i){let e=new Lt,t=Gt(20314+701*i),n=i===1,s=i===3,r=n?8:s?12:10;for(let a=0;a<r;a++){let o=a*2.39996+t()*.41,c=Math.sin(o),l=Math.cos(o),h=a/r,f=c*h*(n?.56:.66),u=l*h*(n?.56:.66),d=n?.47+.24*t():.54+.23*t(),x=(s?1.18:.97)+t()*(s?.09:.42)-h*(s?.12:.41),g=n?.37:.26,m=Dn(n?11:s&&a%4===1?12:i===2?10:t()*4|0),p=1.16+.54*t(),M=e.pos.length/3;for(let[v,_]of[[-1,0],[1,0],[1,1],[-1,1]]){let E=d*v*(_?.87:1),S=[f+l*E+c*g*_,_?x:-.18,u-c*E+l*g*_];e.vert(S,[v<0?m[0]:m[2],_?m[3]:m[1]],zt(16777215,_?p:.27),[S[0],_?1.59:.24,S[2]])}e.index.push(M,M+1,M+2,M,M+2,M+3)}for(let a=0;a<(n?6:4);a++){let o=a*2.4+t()*.73,c=Math.cos(o),l=Math.sin(o),h=.71+t()*.44,f=.18+t()*.29,u=(d,x)=>[c*h+l*d,x,l*h-c*d];e.face(u(-.21,-.11),u(.21,-.11),u(.31,f),u(-.31,f),zt(16777215,.93),Dn(11),[c,1.57,l])}return e.geometry(!1)}var Af=[[7837508,7047752,9410891,7899471,6386754,9673056],[13941888,13545326,11377252,12034921,13806964,12560254],[9341014,6648149,8885864,7569475],[6781250,7438917,6191178,7440721,8683075,7831881]];function Ef({walls:i,beds:e},t,n,s){let r=new Map,a=new Set,o=[0,1,2,3].map(Zg),c=ss(),l=da(ci,!0),h=(M,v)=>{let _=Math.floor(M/95),E=Math.floor(v/95),S=_*4096+E;return r.has(S)||r.set(S,{x:_*95+47.5,z:E*95+47.5,w:[],b:[]}),r.get(S)};for(let M of i)h(M[0],M[1]).w.push(M);for(let M=0;M<e.length;M+=4)h(e[M]*.1,e[M+1]*.1).b.push(M);let f=new Bt,u=new qe;function d(M){let v=M.group=new vn,_=[0,0,0,0],E=[0,0,0,0];for(let D of M.b)_[e[D+3]]+=e[D+3]===3?1:3;let S=o.map((D,y)=>_[y]?new ni(D,l,_[y]):null);for(let D of M.b){let y=e[D]*.1,b=e[D+1]*.1,T=e[D+3],U=e[D+2]*.1,L=Gt(wn(y,b)),O=S[T],B=T===3?1:L()<.68?3:1;for(let H=0;H<B;H++){let Q=H?U*(.43+L()*.47):U,z=y+(H?L()*2.5-1.25:0),se=b+(H?L()*2.5-1.25:0),ne=n(z,se),Be=T===3?1.12:T===1?.81:T===0?.91:1.01;if(f.position.set(z*.001-16.16,ne,se*.001-16.16),f.scale.set(.001*Q*(T===3?1.21:1.04),.001*Q*Be*(.71+L()*.49),.001*Q*.93),f.rotation.y=L()*Et,f.updateMatrix(),O.setMatrixAt(E[T],f.matrix),O.setColorAt(E[T]++,u.setHex(Af[T][Math.floor(L()*Af[T].length)]).multiplyScalar(.87+.49*L())),H===0&&L()<.107){let Ye=Q*.52;cn(v,T===1?"Shale":"Agave",z+.49,ne*1e3,se+.47,L()*Et,Ye,T===1?.33*Ye:Ye*.91,Ye*.87)}}}S.forEach((D,y)=>{D&&(D.count=E[y],D.castShadow=!0,D.receiveShadow=!0,v.add(D))});let I=new Lt;for(let[D,y,b,T,U]of M.w){let L=Math.hypot(b-D,T-y),O=Math.ceil(L/2.31),B=(b-D)/L,H=(T-y)/L,Q=Gt(wn(D,y)),z=U?.87:1.24,se=U?11969676:13351843;for(let ne=0;ne<O;ne++){let Be=L*ne/O,Ye=L*(ne+1)/O,He=D+Be*B,Je=y+Be*H,ft=n(He,Je)*1e3,X=D+Ye*B,ie=y+Ye*H,xe=n(X,ie)*1e3;if((ne===0||ne%3===0)&&I.box(He,ft-.18,Je,.312,z+.27,.312,se,B,H),U)for(let Ee of[.36,.72])I.beam([He,ft+Ee,Je],[X,xe+Ee,ie],.069,.069,8481361,4);else I.face([He,ft-.31,Je],[X,xe-.31,ie],[X,xe+z,ie],[He,ft+z,Je],se),I.beam([He,ft+z,Je],[X,xe+z,ie],.114,.114,12888974,4);ne===O-1&&I.box(X,xe-.18,ie,.312,z+.26,.312,se,B,H)}}I.finish(v,c),_r(v),t.add(v),a.add(M)}let x=0,g=0,m=0,p=!1;return(M,v)=>{let _=(M.x+16.16)*1e3,E=(M.z+16.16)*1e3;if(!p&&Math.hypot(_-x,E-g)<15&&Math.abs(m-v)<.06)return!1;x=_,g=E,m=v;let S=[];for(let I of r.values()){let D=Math.hypot(_-I.x,E-I.z),y=D<(s?365:420)&&v<.51;I.group?(I.group.visible=y,(D>532||v>1.45)&&a.size>65&&(gr(I.group),I.group=null,a.delete(I))):y&&S.push([D,I])}S.sort((I,D)=>I[0]-D[0]);for(let[,I]of S.slice(0,4))d(I);return p=S.length>4,S.length>0}}var Ln=new $(.893,.246,.374).normalize(),rs=768,Ds=384,$g=`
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
}`;async function Jg(){if(!navigator.gpu)return null;let i=await navigator.gpu.requestAdapter({powerPreference:"low-power"});if(!i)return null;let e=await i.requestDevice();try{let t=rs*Ds*16,n=e.createShaderModule({code:$g}),s=await e.createComputePipelineAsync({layout:"auto",compute:{module:n,entryPoint:"main"}}),r=e.createBuffer({size:t,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC}),a=e.createBuffer({size:t,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),o=e.createBindGroup({layout:s.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:r}}]}),c=e.createCommandEncoder(),l=c.beginComputePass();l.setPipeline(s),l.setBindGroup(0,o),l.dispatchWorkgroups(rs/8,Ds/8),l.end(),c.copyBufferToBuffer(r,0,a,0,t),e.queue.submit([c.finish()]),await a.mapAsync(GPUMapMode.READ);let h=a.getMappedRange().slice(0);return a.unmap(),new Float32Array(h)}finally{e.destroy()}}function Kg(){let i=new Float32Array(rs*Ds*4);for(let e=0;e<Ds;e++){let t=((e+.5)/Ds-.5)*Math.PI,n=Math.sin(t),s=Math.cos(t),r=1-Math.exp(-Math.max(0,n)*15.4);for(let a=0;a<rs;a++){let o=((a+.5)/rs-.5)*2*Math.PI,c=s*Math.cos(o),l=s*Math.sin(o),f=.075*Math.max(c*Ln.x+n*Ln.y+l*Ln.z,0)**5,u=4*(a+rs*e),d=Math.min(1,Math.max(0,-n*4));i[u]=(.657-.605*r+f)*(1-d)+.16*d,i[u+1]=(.692-.491*r+.67*f)*(1-d)+.166*d,i[u+2]=(.691-.221*r+.365*f)*(1-d)+.122*d,i[u+3]=1}}return i}function Cf(i,e,t){st.shadowmap_pars_fragment=st.shadowmap_pars_fragment.replace("return mix( 1.0, shadow, shadowIntensity );",`float limit=max(abs(shadowCoord.x-.5),abs(shadowCoord.y-.5));
        return mix(1.,shadow,shadowIntensity*(1.-smoothstep(.378,.497,limit)));`),st.fog_fragment=`
    #ifdef USE_FOG
       float d=max(0.,vFogDepth-fogNear);
       vec3 look=normalize(vec3(-vViewPosition)*mat3(viewMatrix));
       #if NUM_DIR_LIGHTS > 0 && (defined(LAMBERT) || defined(STANDARD) || defined(PHONG))
       vec3 keyDir=normalize(directionalLights[0].direction*mat3(viewMatrix));
       #else
       vec3 keyDir=vec3(.9,.2,.35);
       #endif
       float warm=pow(max(0.,dot(look,keyDir)),4.);
       float aero=1.-exp(-1.025*d/max(.01,fogFar-fogNear));
       float skyline=smoothstep(.0,.116,look.y);
       float skyband=smoothstep(.21,1.,d/max(.01,fogFar-fogNear));
       vec3 mist=mix(vec3(.204,.335,.482),vec3(.481,.6,.675),skyband+.28*warm*(1.-skyband));
       mist=mix(mist,vec3(.922,.668,.45),.53*warm);
       mist*=1.-.27*skyline;
       float blueHour=1.-smoothstep(-.03,.24,keyDir.y);
       mist=mix(mist,vec3(.168,.182,.288)+vec3(.322,.124,.072)*warm+vec3(.175,.064,.032)*skyband,blueHour*.88);
       float rangeFade=smoothstep(.55,1.17,d)*(1.-smoothstep(.31,.9,fogNear));
       // Preserve contrast in the ridges through the valley inversion.
       float deck=1.-smoothstep(.035,.247,look.y);
       aero+=.37*(1.-aero)*rangeFade*deck;
       float highland=smoothstep(.005,.114,look.y);
       gl_FragColor.rgb=mix(gl_FragColor.rgb,mist,clamp((aero*(.821+.2*warm)+skyband*.105)*(1.-.17*highland),0.,.94));
    #endif`,st.tonemapping_fragment=`
      vec3 sceneEnergy=max(gl_FragColor.rgb,vec3(0.));
      float L=dot(sceneEnergy,vec3(.2126,.7152,.0722));
      sceneEnergy+=vec3(.002,.005,.009)*exp(-L*11.);
      vec3 over=max(vec3(0.),sceneEnergy-.59);
      gl_FragColor.rgb=min(sceneEnergy,vec3(.59))+over/(1.+over*2.35);
    `;let n,s=(r,a)=>{let o=new Uint16Array(rs*Ds*4);for(let l=0;l<o.length;l++)o[l]=bs.toHalfFloat(r[l]);let c=new ti(o,rs,Ds,In,qn);c.minFilter=c.magFilter=Xt,c.mapping=cr,c.needsUpdate=!0,c.colorSpace=Li,i.background=i.environment=c,i.environmentIntensity=.27,i.userData.atmosphere=a?"WebGPU":"analytic",n?.dispose(),n=c,t()};return s(Kg(),!1),Promise.race([Jg(),new Promise(r=>setTimeout(()=>r(null),2800))]).then(r=>{r&&s(r,!0)}).catch(r=>{})}var jg=`varying vec2 screenUV;
void main(){screenUV=uv;gl_Position=vec4(position.xy,0.,1.);}`,Rf=`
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
`,Qg=Rf+`
 #include <packing>
 uniform mat4 cameraFrame;
 uniform sampler2D reliefMap;
 uniform vec3 keyDirection;
 // Trace towards the moving sun across a DEM in kilometres. The increasing
 // step length resolves nearby cuttings and samples ridges out to 8 km.
 float ridgeVisibility(vec3 origin){
   float visible=1.;
   float t=.037;
   for(int j=0;j<26;j++){
     vec3 q=origin+keyDirection*t;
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
 }`,e1=Rf+`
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
        float nearHorizon=exp(-max(0.,world.y)*14.);
        vec3 twilight=mix(vec3(.053,.091,.25),vec3(.635,.323,.254),nearHorizon);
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
    color*=light.x*mix(vec3(.565,.676,.842),vec3(1.),light.z);
    color+=vec3(.026,.012,.019)*(1.-morning)*exp(-z*2.44);
    color+=scatter*.015;
    vec3 sharp=(texture2D(sceneTex,uv+vec2(pixel.x,0.)).rgb+
       texture2D(sceneTex,uv-vec2(pixel.x,0.)).rgb+
       texture2D(sceneTex,uv+vec2(0.,pixel.y)).rgb+
       texture2D(sceneTex,uv-vec2(0.,pixel.y)).rgb)*.25;
    color+=clamp((texture2D(sceneTex,uv).rgb-sharp)*.29,vec3(-.012),vec3(.034));
    float path=min(.30,z)*detail;
    float haze=path*(.035+.303*pow(mu,4.)*beam*light.z);
    color*=1.-haze;
    color+=haze*mix(vec3(.159,.222,.327),vec3(1.,.69,.34),light.y);
    color+=vec3(1.,.59,.24)*(.027*pow(mu,7.)+.151*pow(mu,73.))*beam*light.z*light.y;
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
 }`;function If(i,e,t,n){let s=i.extensions.has("EXT_color_buffer_float"),r=matchMedia("(pointer:coarse)").matches,a=new On(1,1,{type:s&&!r?qn:kn,depthTexture:new Ms(1,1,Mi),samples:r?2:4}),o=new On(1,1,{depthBuffer:!1}),c=new ot,l=new wt,h=new wt,f=new $,u={projection:{value:t.projectionMatrix},reliefMap:{value:null},keyDirection:{value:Ln},cameraFrame:{value:t.matrixWorld},cloudNoise:{value:xa()},sceneTex:{value:a.texture},depthBuffer:{value:a.depthTexture},shadowBuffer:{value:null},atmosphereBuffer:{value:o.texture},pixel:{value:new ot},toSun:{value:l},unproject:{value:h},sunlight:{value:f},nearPlane:{value:t.near},farPlane:{value:t.far},detail:{value:1}},d=new Oi(2,2),x=M=>{let v=new en(d,new Rn({uniforms:u,vertexShader:jg,fragmentShader:M,depthTest:!1,depthWrite:!1}));return v.frustumCulled=!1,v},g=x(Qg),m=x(e1),p=M=>{if(i.getDrawingBufferSize(c),a.setSize(c.x,c.y),o.setSize(Math.ceil(c.x/(r?3:2)),Math.ceil(c.y/(r?3:2))),u.pixel.value.set(1/c.x,1/c.y),u.detail.value=1-ts.smoothstep(M,.43,1.5),i.setRenderTarget(a),i.render(e,t),!n.shadow.map){i.setRenderTarget(null),i.render(e,t);return}h.copy(t.projectionMatrix).invert(),l.multiplyMatrices(n.shadow.matrix,t.matrixWorld),f.copy(Ln).transformDirection(t.matrixWorldInverse),u.shadowBuffer.value=n.shadow.map.texture,u.atmosphereBuffer.value=null,i.setRenderTarget(o),i.render(g,t),u.atmosphereBuffer.value=o.texture,i.setRenderTarget(null),i.render(m,t)};return p.relief=M=>{let _=new Uint16Array(2359296);for(let S of[...M].reverse()){let I=Math.round(S.x*1536/32320),D=Math.round(S.z*1536/32320),y=Math.round(S.n*1536/32320);for(let b=0;b<y;b++){let T=Math.round(b*S.r/y)*(S.r+1);for(let U=0;U<y;U++)_[(b+D)*1536+U+I]=bs.toHalfFloat(S.heights[T+Math.round(U*S.r/y)]/32e3)}}let E=new ti(_,1536,1536,fr,qn);E.minFilter=E.magFilter=Xt,E.needsUpdate=!0,u.reliefMap.value=E},p}var Vi=3423036,wc=5000001,nh=10067609;function t1(i,e,t){let[n,s,r,a]=e,o=Math.cos(a),c=Math.sin(a),l=(u,d,x=0)=>[s+o*u-c*x,t+d,r+c*u+o*x],h=(u,d,x,g,m,p,M)=>{let v=l(u,d,x);i.box(v[0],v[1],v[2],g,m,p,M,o,c,!0)},f=(u,d,x,g,m,p=6)=>i.beam(l(0,u),l(0,d),x,g,m,p);if(n===1||n===4){let u=n===1,d=u?7.58:4.18;f(-.14,.49,.245,.207,Vi),f(.48,d,.118,.064,wc),f(d-.41,d-.19,.102,.102,Vi),u?(i.beam(l(0,d-.27),l(.88,d+.46),.071,.057,wc,5),i.beam(l(.88,d+.46),l(2.07,d+.57),.057,.049,wc,5),h(2.21,d+.421,0,.74,.15,.325,Vi),h(2.21,d+.38,0,.63,.05,.272,15260609)):(f(d-.17,d+.072,.11,.253,wc),f(d+.071,d+.56,.233,.286,15985879),f(d+.56,d+.781,.344,.052,Vi))}else if(n===8){f(-.42,9.54,.164,.117,7954500),h(0,8.34,0,.127,.14,2.55,7954500);for(let d of[-1,1])h(0,8.46,d*1.07,.132,.173,.154,7173491)}else if(n===2){f(-.4,2.61,.053,.045,nh,4);let u=l(.069,2.48),d=(x,g)=>l(.07,2.48+Math.cos(x*Et/8+.3927)*g,Math.sin(x*Et/8+.3927)*g);for(let x=0;x<8;x++)i.face(d(x,.448),d(x+1,.448),d(x+1,.397),d(x,.397),15985888),i.face(d(x,.397),d(x+1,.397),u,null,11941415)}else if(n===3){f(-.21,.59,.241,.203,Vi),f(.48,6.65,.164,.089,Vi),i.beam(l(0,6.21),l(0,6.45,5.69),.098,.071,Vi),i.beam(l(0,5.25),l(0,6.29,1.8),.048,.048,Vi,4);for(let u of[0,4.94]){let d=u?5.08:3.24;h(0,d,u,.28,1.31,.435,2698281);for(let x=0;x<3;x++)h(.17,d+.18+.38*x,u,.124,.208,.208,[3560519,9004083,10368301][x])}h(0,5.78,2.73,.128,.46,1.72,1860177),h(.067,5.94,2.73,.01,.048,1.38,14670278)}else if(n===5){for(let u of[-.76,.76])h(u,0,.1,.098,.58,.073,Vi);for(let u=0;u<4;u++)h(0,.46,-.21+u*.146,1.94,.053,.132,9463371);h(0,.686,.236,1.94,.189,.061,10581588)}}function Pf(i,e,t){let[n,s,r,a,o,c,l]=e,h=(d,x,g=0)=>{let m=s+a*d-o*g,p=r+o*d+a*g;return[m,t(m,p)*1e3+x,p]},f=Math.max(1,Math.ceil(c/(n===4?3.8:n===1?3.3:3.17))),u=9138519;for(let d=0;d<f;d++){let x=d/f*c,g=(d+1)/f*c;if(n===4){for(let m of[-.73,.73])i.beam(h(x,.145,m),h(g,.145,m),.093,.093,6118487,4);for(let m=x;m<g;m+=.8)i.beam(h(m,.073,-1.25),h(m,.073,1.25),.139,.139,7627863,4)}else if(n===1)i.face(h(x,-.11),h(x,1.44),h(g,1.44),h(g,-.11),12169118),i.face(h(x,1.44,-.144),h(x,1.44,.144),h(g,1.44,.144),h(g,1.44,-.144),13617075);else{let m=n===7,p=m?1.17:n===2?.903:1.39,M=m?u:n===2?nh:8024934,v=m?.106:.057;i.beam(h(x,-.11),h(x,p),v,v,M,4),d===f-1&&i.beam(h(g,-.11),h(g,p),v,v,M,4);for(let _ of m?[.45,1.03]:n===2?[.772]:[.33,.91,1.32])n===2&&i.face(h(x,_-.16),h(x,_+.11),h(g,_+.11),h(g,_-.16),nh),i.beam(h(x,_),h(g,_),m?.087:.037,m?.087:.037,M,4)}}}function Df(i){let e=ss();return(t,n)=>{let s=new Lt;for(let[r,a,o,c]of t.banks){let l=Gt(wn(r,a)),h=Math.hypot(o,c);for(let f=l()*2;f<h;f+=1.05+l()*1.77){let u=r+o*f/h,d=a+c*f/h;for(let x=0;x<3;x++){let g=u+l()*7-3.5,m=d+l()*7-3.5,p=.28+l()**2*1.28,M=l()>.42;cn(n,M?"Wild oat":"Shale",g,i(g,m)*1e3+.077,m,l()*Et,p*1.3,p*(M?1.1:.44),p)}}}for(let r of t.props){let[a,o,c]=r;a!==6&&a!==4&&a!==5&&t1(s,r,i(o,c)*1e3)}for(let r of t.fences)Pf(s,r,i);for(let[r,a,o,c,l,h,f,u,d,x]of t.stripes){let g=wn(r,a),m=Gt(g),p=(M,v)=>[r+M*o-v*c,a+M*c+v*o];if(f===1&&x&2&&l>21&&(a>26350||a<8800&&r<23100)&&g%3){let M=(g%2?1:-1)*(u/2+.78),v=(_,E)=>{let[S,I]=p(l*E,M);cn(n,_,S,i(S,I)*1e3+.182,I,-Math.atan2(c,o))};if(g%4===1)for(let _=0;_<3;_++)v("Cycle hoop",.31+_*1.344/l);else v("Litter bin",.28)}if(f===12&&x&64)for(let M of[-1,1]){let[v,_]=p(0,M*(u/2+.3));Pf(s,[2,v,_,o,c,l,0],i)}}for(let[r,a,o,c]of t.slots){if(!c)continue;let l=Math.cos(o),h=Math.sin(o),f=r+l*2.26,u=a+h*2.26;s.box(f,i(f,u)*1e3+.065,u,.192,.102,1.5,12170146,l,h)}s.finish(n,e),mf(t,n,i)}}var Ls=new ot(-200,-200),ga=document.createElement("canvas");ga.width=ga.height=1024;var Tc=new ii(ga);Tc.generateMipmaps=!1;Tc.minFilter=Xt;var n1=`
 uniform sampler2D contactMap;
 uniform vec2 contactCenter;
 float ambientContact(vec2 pos){
   vec2 q=(pos-contactCenter)*vec2(1.,-1.)/.632;
   return mix(1.,texture2D(contactMap,.5+q).r,1.-smoothstep(.386,.499,max(abs(q.x),abs(q.y))));
 }
`;function Ac(i,e="globalPos.xz"){let t=i.onBeforeCompile,n=i.customProgramCacheKey();return i.onBeforeCompile=(s,r)=>{t.call(i,s,r),s.uniforms.contactMap={value:Tc},s.uniforms.contactCenter={value:Ls},s.fragmentShader=n1+s.fragmentShader.replace("#include <opaque_fragment>","outgoingLight*=ambientContact("+e+`);
#include <opaque_fragment>`)},i.customProgramCacheKey=()=>n+"contact"+e,i}function Lf(i,e){let t=ga.getContext("2d",{alpha:!1}),n=new Map;function s(c,l){let h=Math.floor(c/160),f=Math.floor(l/160),u=h*1e3+f;return n.has(u)||n.set(u,{x:h*160+80,z:f*160+80,b:[],t:[]}),n.get(u)}for(let c of i)s(c[0],c[1]).t.push(c);for(let c of e)s(c[1],c[2]).b.push(c);let r=document.createElement("canvas");r.width=r.height=64;let a=r.getContext("2d"),o=a.createRadialGradient(32,32,0,32,32,32);return o.addColorStop(0,"#000000ad"),o.addColorStop(.33,"#0000006b"),o.addColorStop(.69,"#0000002a"),o.addColorStop(1,"#00000000"),a.fillStyle=o,a.fillRect(0,0,64,64),(c,l)=>{if(l>2.6){Ls.set(-200,-200);return}if(Math.abs(c.x-Ls.x)+Math.abs(c.z-Ls.y)<.086)return;Ls.set(Math.round(c.x*1024/.632)*.632/1024,Math.round(c.z*1024/.632)*.632/1024);let h=(Ls.x+16.16)*1e3,f=(Ls.y+16.16)*1e3,u=ga.width/632;t.setTransform(1,0,0,1,0,0),t.fillStyle="white",t.fillRect(0,0,1024,1024),t.setTransform(u,0,0,u,512-h*u,512-f*u);for(let d of n.values())if(!(Math.abs(d.x-h)>452||Math.abs(d.z-f)>452)){for(let[x,g,m,p,M,v]of d.t){let _=v===4?M*.57:M*1.37;t.drawImage(r,x-_,g-_,_*2,_*2)}t.beginPath();for(let x of d.b){t.moveTo(x[1],x[2]);for(let g=3;g<x.length;g+=2)t.lineTo(x[g],x[g+1]);t.closePath()}t.lineJoin="round",t.fillStyle="#3a3a3a",t.fill();for(let x=1;x<=5;x++)t.lineWidth=x*1.17,t.strokeStyle="rgba(0,0,0,"+(.232-x*.038)+")",t.stroke()}Tc.needsUpdate=!0}}function Uf(i,e=!1,t={}){let n=new Mn({map:i,...t});return n.onBeforeCompile=s=>{s.uniforms.grain={value:xa()},s.vertexShader=`varying vec3 surfacePosition; varying vec3 terrainNormal;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
terrainNormal=normal; surfacePosition=(modelMatrix*vec4(position,1.)).xyz;`),s.fragmentShader=`varying vec3 surfacePosition; varying vec3 terrainNormal;
uniform sampler2D grain;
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
            cover=mix(cover,foothill,exposed*.84);
            cover*=.87+.18*fold.g+.11*scrub.r;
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
        `.replace("vFogDepth","length(vViewPosition)"))},n.customProgramCacheKey=()=>e?"closeLand":"regionLand",Sc(Ac(n,"surfacePosition.xz"),!0)}async function _a(i="grading"){let e;{let t=await fetch("course-"+i+".bin?v=morning2");if(!t.ok)throw new Error("Unable to load the street model");e=t.body}return await new Response(e.pipeThrough(new DecompressionStream("gzip"))).json()}var Nf=[0,6250851,7171177,5132368,12236458,11376502,7960951,11366486,3973030,11578526,8885843,3767681,6251109,11179374],i1=[0,.044,.044,.086,.186,.05,.05,.181,.162,.206,.035,.05,.059,.055],Ff=[0,0,0,0,9079682,0,0,9400669,13094601,10657684,0,0,0,0];function s1(){let i=br(new Bi({side:Dt,vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:0,polygonOffsetUnits:-2,roughness:.87,envMapIntensity:.23}),"",`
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
    `);return Sc(Ac(i),!1)}function r1(){return Ac(br(new Mn({side:Dt,vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-.18,polygonOffsetUnits:-4}),"",`
        vec2 st=globalPos.xz*1000.;
        vec4 patchTone=texture2D(grain,st*.13);
        diffuseColor.rgb*=.67+.24*patchTone.g+.26*patchTone.a;
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.1,.11,.11),.38*smoothstep(.5,.76,patchTone.b));
    `))}function sh(i,e,t,n){return Math.hypot(t-i,n-e)}function Mr(i,e){return[i[e]*.01,i[e+1]*.01]}var va=13420984,ih=13804110;function a1(i,e,t,n,s){function r(o,c,l,h,f,u,d,x,g,m,p=.091){let M=(S,I)=>{let D=o+l*S-h*I,y=c+h*S+l*I;return[D,s(D,y)*1e3+p,y]},v=x-g*.5,_=x+g*.5,E=Math.ceil((d-u)/2.05);for(let S=0;S<E;S++){let I=u+(d-u)*S/E,D=u+(d-u)*(S+1)/E;i.face(M(I,v),M(I,_),M(D,_),M(D,v),m,void 0,Ps)}}function a(o,c,l,h){let f=(d,x)=>{let g=o+l*d-h*x,m=c+h*d+l*x;return[g,s(g,m)*1e3+.11,m]},u=(d,x,g,m,p=.072)=>{let M=p*.5/Math.hypot(g-d,m-x),v=(m-x)*M,_=(d-g)*M;i.face(f(d+v,x+_),f(d-v,x-_),f(g-v,m-_),f(g+v,m+_),va,void 0,Ps)};for(let d of[-.53,.53])for(let x=0;x<12;x++){let g=Et*x/12,m=Et*(x+1)/12;u(d+.32*Math.cos(g),.139+.242*Math.sin(g),d+.32*Math.cos(m),.139+.242*Math.sin(m))}u(-.53,.139,-.145,-.324),u(-.53,.139,-.042,.139),u(-.042,.139,-.17,-.335),u(-.17,-.272,.383,-.272),u(.383,-.272,-.042,.139),u(.53,.139,.31,-.41),u(-.279,-.343,-.056,-.343),u(.29,-.41,.549,-.41),u(1.25,0,2.66,0,.143);for(let d of[-1,1])u(2.69,0,2.03,d*.397,.146)}for(let[o,c,l,h,f,u,d,x,g,m]of e){let S=function(D,y,b,T=0,U=0){if(!T)r(o,c,l,h,f,0,f,D,y,b,E?.114:.097);else for(let L=-(u%U);L<f;L+=U){let O=Math.max(L,0),B=Math.min(L+T,f);B>O+.03&&r(o,c,l,h,f,O,B,D,y,b,E?.114:.097)}},p=x*.5,M=m&1,v=m&4,_=m&32,E=d===3;if(E){m&128&&S(0,.116,ih,1.14,4.21);continue}let I=g===3?1.54:0;if(!M&&m&8)for(let D of[-1,1])S(I+D*.143,.124,ih);if(d===1&&m&2)for(let D of[-1,1])S(D*(p-.196),.389,10197392),S(D*(p-.396),.066,4671561),S(D*(p-.045),.084,4604737);if(d===2||d===12||_||v){for(let D of[-1,1])if(S(D*(p-(v?1.92:_&&d!==2?1.11:d===12?1.19:.48)),d===12?.162:.127,d===12&&D<0?ih:va),v&&_&&(S(D*(p-.525),.095,va),S(D*(p-1.16),1.286,3765862,6.7,18.2),f>14&&x>7.9)){let y=D*(p-1.16),b=D>0?5:f-5;a(o+l*b-h*y,c+h*b+l*y,l*D,h*D)}}if(g>2||M&&g>1){let D=x-2*(v?1.92:d===12?1.19:1.01);for(let y=1;y<g;y++){let b=D*(y/g-.5);(M||Math.abs(b-I)>1.12)&&S(b,.15,va,2.87,8.8)}}}for(let[o,c]of t){let[l,h]=Mr(c,0),[f,u]=Mr(c,c.length-2),d=sh(l,h,f,u);if(d<1.4||d>45)continue;let x=(f-l)/d,g=(u-h)/d;for(let m of[-1,1])r(l,h,x,g,d,.08,d-.08,m*1.576,.169,va,.113);o&&r(l,h,x,g,d,.07,d-.08,0,2.79,9657673,.111);for(let m=.6;m<d-.29;m+=1.029)r(l,h,x,g,d,m,Math.min(d-.07,m+.488),0,2.7,o?11367265:14737103,.115);for(let m of[-1,1]){let p=m===1?d:0,M=(_,E,S)=>{let I=l+x*(p+m*_)-g*E,D=h+g*(p+m*_)+x*E;return[I,s(I,D)*1e3+S,D]},v=(_,E,S,I,D,y,b)=>i.face(M(_,-D,S),M(_,D,S),M(E,y,I),M(E,-y,I),b,void 0,Ps);v(-.11,.41,.101,.209,1.38,1.47,11511963),v(.41,1.89,.209,.204,1.47,1.61,12433063),v(.42,.96,.217,.214,1.03,1.03,13080387)}}for(let[o,c,l]of n){let h=Math.cos(l),f=Math.sin(l);for(let u of[-1,1])r(o,c,h,f,5,-2.64,2.48,1.405*u,.082,15131086,.078);r(o,c,h,f,5,2.39,2.49,0,2.83,14209990,.079)}}function o1(i){let e=new Map;for(let[t,n,s,r]of i)for(let a=2;a<r.length;a+=2){let[o,c]=Mr(r,a-2),[l,h]=Mr(r,a),f=Math.hypot(l-o,h-c),u=Math.atan2(h-c,l-o);for(let d=0;d<f+4;d+=4){let x=o+(l-o)*d/f,g=c+(h-c)*d/f,m=Math.floor(x/14),p=Math.floor(g/14),M=m*4096+p;e.has(M)||e.set(M,[]),e.get(M).push([x,g,u,Math.min(n*.5,5)])}}return(t,n)=>{let s=Math.floor(t/14),r=Math.floor(n/14),a=15,o=0;for(let c=s-1;c<=s+1;c++)for(let l=r-1;l<=r+1;l++){let h=e.get(c*4096+l);if(h)for(let f=0;f<h.length;f++){let u=h[f],d=Math.hypot(u[0]-t,u[1]-n)-u[3];d<a&&(a=d,o=u[2])}}return o}}function Of(i,e,t,n){let s=new Map,r=236;function a(M,v){let _=Math.floor(M/r),E=Math.floor(v/r),S=_*1e3+E;return s.has(S)||s.set(S,{x:(_+.5)*r,z:(E+.5)*r,faces:[],sides:[],stripes:[],crossings:[],slots:[],fences:[],props:[],banks:[]}),s.get(S)}let o=o1(i.axes);for(let M of Object.keys(i.mesh)){let[v,_]=i.mesh[M],E=+M,S=i.levels[M];for(let D=0;D<_.length;D+=3){let y=_[D]*2,b=_[D+1]*2,T=_[D+2]*2;a((v[y]+v[b]+v[T])/300,(v[y+1]+v[b+1]+v[T+1])/300).faces.push(E,v[y],v[y+1],S[y/2],v[b],v[b+1],S[b/2],v[T],v[T+1],S[T/2])}let I=i.edges[M]||[];for(let D=0;D<I.length;D+=4){let y=I[D],b=I[D+1],T=I[D+2],U=I[D+3],L=a((y+T)/200,(b+U)/200);E===11?b<258e4&&L.banks.push([y*.01,b*.01,(T-y)*.01,(U-b)*.01]):Ff[E]&&L.sides.push(E,y,b,T,U)}delete i.mesh[M]}function c(M,v){let _=0;for(let E=2;E<M.length;E+=2){let[S,I]=Mr(M,E-2),[D,y]=Mr(M,E),b=sh(S,I,D,y);if(b<.025)continue;let T=(D-S)/b,U=(y-I)/b,L=Math.ceil(b/52);for(let O=0;O<L;O++){let B=b/L,H=S+T*B*O,Q=I+U*B*O;v(a(H+T*B*.5,Q+U*B*.5),H,Q,T,U,B,_),_+=B}}}for(let[M,v,_,E,S]of i.lines)c(S,(I,D,y,b,T,U,L)=>I.stripes.push([D,y,b,T,U,L,M,v,_,E]));for(let[M,v]of i.fences)c(v,(_,E,S,I,D,y,b)=>_.fences.push([M,E,S,I,D,y,b]));for(let M of i.crossings)a(M[1][0]/100,M[1][1]/100).crossings.push(M);for(let M of i.props)a(M[1],M[2]).props.push(M);for(let M of i.slots)a(M[0],M[1]).slots.push(M);let l=s1(),h=r1(),f=ss();function u(M,v){let _=new Lt,E=new Lt,S=(T,U,L)=>[T*.01,e(T*.01,U*.01)*1e3+i1[L],U*.01],I=T=>[D[T]*.01,D[T+2]*.001,D[T+1]*.01],D=M.faces;for(let T=0;T<D.length;T+=10){let U=D[T],L=I(T+1),O=I(T+4),B=I(T+7),H=U===4||U===9||U===7?o((L[0]+O[0]+B[0])/3,(L[2]+O[2]+B[2])/3):0,Q=is(L,O,B);Q[1]<0?_.face(L,B,O,null,Nf[U],[U,H,U,H],Q.map(z=>-z)):_.face(L,O,B,null,Nf[U],[U,H,U,H],Q)}let y=M.sides;for(let T=0;T<y.length;T+=5){let U=y[T],L=S(y[T+1],y[T+2],U),O=S(y[T+3],y[T+4],U);E.face(L,O,[O[0],O[1]-.24,O[2]],[L[0],L[1]-.24,L[2]],Ff[U])}_.finish(v,l,!1),E.finish(v,f,!1);let b=new Lt;a1(b,M.stripes,M.crossings,M.slots,e),b.finish(v,h,!1)}for(let M of s.values())M.faces=Int32Array.from(M.faces);delete i.levels,delete i.edges;let d=new Set,x=1/0,g=0,m=0,p=!1;return(M,v)=>{let _=(M.x+16.16)*1e3,E=(M.z+16.16)*1e3;if(!p&&Math.abs(v-m)<.09&&Math.hypot(x-_,g-E)<20)return!1;x=_,g=E,m=v;let S=[];for(let y of s.values()){let b=sh(_,E,y.x,y.z),T=v<3.6&&b<Math.min(1530,1160+v*190),U=v<.85&&b<915;y.group&&(y.group.visible=T,T&&(y.seen=performance.now()),y.art&&(y.art.visible=T&&b<915)),T&&(!y.group||U&&!y.art)&&S.push([b,y,U])}S.sort((y,b)=>y[0]-b[0]);let I=0,D=performance.now();for(let[,y,b]of S)if(y.group||(y.group=new vn,u(y,y.group),t.add(y.group),d.add(y)),b&&!y.art&&(y.art=new vn,n(y,y.art),y.group.add(y.art)),y.seen=performance.now(),I++,I>=4&&performance.now()-D>9||I>=12)break;if(d.size>111)for(let y of[...d].sort((b,T)=>T.seen-b.seen).slice(83))y.group.visible||(gr(y.group),y.group=null,y.art=null,d.delete(y));return p=I<S.length,I>0}}var Cc=class extends Lt{constructor(){super(),this.parameters=[]}set(...e){this.current=e}vert(e,t,n,s){return this.parameters.push(...this.current),super.vert(e,t,n,s)}geometry(){let e=super.geometry();return e.setAttribute("details",new Kt(this.parameters,4)),e}};function c1(i,e,t,n,s,r,a,o,c){let l=(d,x,g)=>[e+d*r-x*a,s+g,t+d*a+x*r],h=c()>.5?12170663:10790297;if(i.box(e,s-.21,t,n*1.05,.49,n*.78,5724501,r,a),i.box(e,s+.28,t,n,.62,n*.75,h,r,a),!o)return;i.box(e,s+.9,t,n+.072,.072,n*.75+.075,14407883,r,a);let f=n*.22,u=l(-n*.135,0,.98);for(let d=0;d<10;d++){let x=Et*d/10,g=Et*(d+1)/10;i.face(u,l(Math.cos(g)*f-n*.135,Math.sin(g)*f,.981),l(Math.cos(x)*f-n*.135,Math.sin(x)*f,.981),null,4803657)}i.box(u[0],.983+s,u[2],n*.07,.025,n*.07,10593440,r,a);for(let d of[-1,1]){let x=l(.15*n,d*n*.38,.38);i.box(x[0],x[1],x[2],n*.58,.41,.044,5724499,r,a);for(let g=0;g<3;g++)i.box(x[0],x[1]+g*.125,x[2],n*.59,.034,.063,9934987,r,a)}}var hi={home:[15063235,13617336,15459024,14075045,13420466,15919315,12699841,11712170,13680045],shop:[14996405,15130055,15126965,14271913,13022885,12365729,13748142,15195339,14928045],brick:[11234643,10049598,11758411,10777434,9592395],mission:[15788252,15193265,15786441,15525851,14465428],tile:[11359552,12939599,12084803,11363398,12937543,12282184],asphalt:[6382178,7893868,6510931,9077628,8222316],tar:[12433579,10986135,13157559,9868947,14210763],metal:[11646902,10134951,12368814,8950419,12895936],canopy:[2640193,2448469,10240053,11827012,3421748,3560803,14867396]},rh=(i,e)=>i[e%i.length],Ec;function l1(){if(Ec)return Ec;let i=document.createElement("canvas");i.width=i.height=1024;let e=i.getContext("2d"),t=["COFFEE","MARKET","BAKERY","STUDIO","KITCHEN","BOOKS","GALLERY","BICYCLES","BISTRO","C A F É","FLOWERS","SURF SHOP","HOTEL","DINING","PIZZERIA","RECORDS"];e.textAlign="center",e.textBaseline="middle",t.forEach((s,r)=>{let a=r%2*512,o=(r>>1)*128;e.fillStyle=["#243a36","#742f24","#393531","#eee0c4","#2b3d48"][r%5],e.fillRect(a,o,512,128),e.fillStyle=r%5===3?"#352b1e":"#fff0cb",e.font=r%3?"bold 56px Arial":"60px Georgia",e.fillText(s,a+256,o+64,440);for(let c of[15,110])e.fillRect(a+29,o+c,454,2)});let n=new ii(i);return n.colorSpace=un,n.anisotropy=8,Ec=new Mn({map:n,side:Dt}),Ec}function h1(i,e,t,n,s,r,a,o){let c=Math.abs(i[1]-22369.3)<.2&&Math.abs(i[2]-8549.9)<.2,l=[],h=0,f=0,u=0,d=0,x=0;for(let Ce=1;Ce<i.length;Ce+=2){let Me=i[Ce],Ve=i[Ce+1];c&&Ce<=9&&(Ve-=3.26),h+=Me,f+=Ve,u+=s(Me,Ve)*1e3,l.push(new ot(Me,Ve))}let g=l.length;h/=g,f/=g,u/=g;let m=Math.abs(or.area(l));if(m<8)return;for(let Ce=0;Ce<g;Ce++){let Me=l[Ce].distanceTo(l[(Ce+1)%g]);Me>d&&(d=Me,x=Ce)}let p=l[x],M=l[(x+1)%g],v=(M.x-p.x)/d,_=(M.y-p.y)/d,E=wn(h,f),S=Gt(E),I=S()*21.374,D=i.mat||0,y=m<378&&i[0]<7.1,b=m>320&&m<1970,T=f>25950||h<24400&&h>22300&&f<9e3,U=D===1||!i.mat&&S()<.19,L=i[0]<5.8?1:Math.max(2,Math.round(i[0]/3.35));m>1550&&i[0]<8.4&&(L=1);let O=m>1770&&L<3&&!T,B=c?3:U?4:O?5:y&&!T?1:L>=4?6:T||b?S()<.22?2:3:1,H=rh([[],hi.home,hi.brick,hi.shop,hi.mission,hi.shop,hi.home][B],E),Q=zt(H,.88+S()*.17),z=bc(Q,15657178,.48),se=U?8602931:6907743,ne=U?.43:y?.34:.18,Be=Math.max(2.9,i[0])*1.075,Ye=!!i.hips||g===4&&(U||y)&&(!i.data||U),He=U&&Ye?1:Ye?D===5||D===3&&S()<.13?3:2:O||D===7&&S()<.22?3:4,Je=rh([[],hi.tile,hi.asphalt,hi.metal,hi.tar][He],E>>>7);!U&&D===2&&(Je=9271920),!U&&D===6&&(Je=5593169),D===5&&He!==1&&(Je=13684419),D===4&&He===2&&(Je=9996150),Je=zt(Je,.85+S()*.27);let ft=Ye?oi(.173*m/d,.68,2.91):0,X=u+Be-ft*.39,ie=i.front??x,xe=rh(hi.canopy,E>>>4),Ee=(X-u)/L;for(let Ce=0;Ce<g;Ce++){let Me=l[Ce],Ve=l[(Ce+1)%g],P=Me.distanceTo(Ve);if(P<.08)continue;let we=(Ve.x-Me.x)/P,Re=(Ve.y-Me.y)/P,oe=(R,w,k)=>[Me.x+R*we+w*Re,k,Me.y+R*Re-w*we],te=(R,w,k,q,J,W,fe,ae=!1)=>{let Ie=oe(R,w,k);n.box(Ie[0],k,Ie[2],q,J,W,fe,we,Re,ae)},Ne=Math.max(1,Math.round(P/(B===5?6.7:B===1?3.52:B===6?2.85:4.15))),ce=P/Ne,Ge=Ce===ie||!y&&T&&P>d*.63;if(e.set(P<1.34?0:B,I,ce,Ee),e.face(oe(P,0,u-5.25),oe(0,0,u-5.25),oe(0,0,X),oe(P,0,X),Q,[P,-5.25,0,X-u]),!(P<.44)){if(Ye)te(P*.5,ne*.45,X-.168,P+ne*1.55,.173,ne*1.26,se,r),r&&te(P*.5,ne*.52,X-.012,P+ne*1.8,.059,ne*1.29,Je);else{let R=.315+E%5*.044;te(P*.5,-.115,X-.21,P+.12,R+.21,.27,Q),r&&(te(P*.5,-.11,X+R,P+.24,.078,.46,z),te(P*.5,.094,X-.29,P+.21,.165,.242,bc(z,9798768,.39)))}if(r){if(P>3&&(te(P*.5,.026,u-.25,P,.63,.099,zt(Q,.6)),L>1&&B!==5&&te(P*.5,.066,u+Ee-.092,P+.14,.21,.21,z)),B===1||B===5){if(Ge&&P>5&&B===1){let R=oe(1.1,.82,u);if(cn(a,"Cedar gate",R[0],R[1],R[2],Math.PI/2-Math.atan2(Re,we)),P>8&&E%3===1)for(let k of[1.9,3.3,4.7]){let q=oe(k,1.15,u);cn(a,"Planter",q[0],q[1],q[2],Math.atan2(-Re,we),1.35,1,1.12),cn(a,"Agave",q[0],q[1]+.48,q[2],k,.78,.77,.59)}let w=(Math.floor(Ne*.5)+.5)*ce;te(w,.62,u+Ee*.79,2.45,.122,1.29,se,!0);for(let k of[-1,1])te(w+k*1.08,1.14,u-.34,.13,Ee*.79+.34,.135,z)}P>3.5&&te(.18,.075,u-.36,.102,X-u+.36,.135,7960688)}else if(P>3.8&&Ge){let R=u+Math.min(3.35,Ee*.81),w=oe(P*.5,1.07,u);if(te(P*.5,.624,u-.33,P*.966,.47,1.37,12298386),c&&P>100)continue;if(U&&P>7&&P<38&&Ee>=3.44&&E%2===0){let q=Math.max(2,Math.round(P/3.9));for(let J=0;J<q;J++){let W=oe((J+.5)*P/q,1.41,u+.106);cn(a,"Arcade",W[0],W[1],W[2],Math.PI-Math.atan2(Re,we),P/q/3.968,Math.min(.926,Ee/5.65),.68)}continue}if(B===3&&P>14&&P<30&&E%7===3)for(let q of[P*.25,P*.68]){let J=oe(q,2.49,u);cn(a,"Terrace",J[0],s(J[0],J[2])*1e3+.15,J[2],Math.atan2(-Re,we),.86)}let k=E%4!==0&&L<=3||U;for(let q=0;q<Ne;q++){let J=(q+.5)*ce;if(te(q*ce,.096,u-.29,.31,R-u+.4,.252,z),k){let W=q*ce+.148,fe=W+ce-.296;if(n.face(oe(fe,.06,R+.15),oe(W,.06,R+.15),oe(W,1.19,R-.26),oe(fe,1.19,R-.26),xe),te(J,1.17,R-.47,ce-.296,.213,.081,zt(xe,.83)),E%4===2)for(let ae=0;ae<7;ae++){let Ie=W+(fe-W)*(ae+.27)/7,ge=Ie+(fe-W)*.054;n.face(oe(ge,.06,R+.158),oe(Ie,.06,R+.158),oe(Ie,1.2,R-.252),oe(ge,1.2,R-.252),14930869)}for(let ae of[W,fe])n.face(oe(ae,0,R+.15),oe(ae,0,R-.26),oe(ae,1.16,R-.26),null,xe)}if(L>=2)for(let W=1;W<Math.min(4,L);W++){let fe=u+W*Ee+Ee*.26;if(te(J,.098,fe,ce*.61,.114,.28,z),(B===6||U)&&ce>2&&E%3===0){if(W===1&&q%2){let ae=oe(J,.69,fe-.114);cn(a,"Juliet",ae[0],ae[1],ae[2],Math.PI-Math.atan2(Re,we),ce*.24,1,1);continue}te(J,.496,fe-.11,ce*.78,.14,1.02,z,!0),te(J,.953,fe+.84,ce*.776,.073,.061,3421235);for(let ae of[-.355,-.17,0,.17,.355])te(J+ae*ce,.953,fe,.052,.84,.056,3750455)}}}if(P>6&&T&&B!==6&&Ee>2.98){let q=(Math.floor(Ne*.5)+.5)*ce,J=(E>>>7)%16,W=oe(q,.122,u+.023);ce>2.6&&cn(a,"Bronze entry",W[0],W[1],W[2],Math.atan2(-Re,we),.89,Math.min(1,(R-u-.32)/2.79),1);let fe=P*.5,ae=R+.266,Ie=Math.min(P*.34,1.78),ge=Math.min(.75,Ee-.09-(ae-u));if(ge>.295&&E%5!==1){te(fe,.182,ae,Ie*2+.1,ge+.07,.296,3157289,!0);let re=J%2*.5,le=1-((J>>1)+1)/8;o.face(oe(fe+Ie,.335,ae+.035),oe(fe-Ie,.335,ae+.035),oe(fe-Ie,.335,ae+ge+.035),oe(fe+Ie,.335,ae+ge+.035),16777215,[re+.005,le+.003,re+.495,le+.122])}L===1&&P>9&&E%3!==1&&(te(P*.5,.159,X-.483,P+.22,.199,.386,z,!0),te(P*.5,.129,X-.61,P+.23,.062,.328,bc(z,9857870,.35)))}}}}}function Ue(Ce,Me,Ve,P=!1){let we=is(Ce,Me,Ve);if(we[1]<0){let ce=Me;Me=Ve,Ve=ce,we=is(Ce,Me,Ve)}let Re=Math.hypot(we[0],we[2]),oe=v,te=_;!P&&Re>.12&&(oe=we[2]/Re,te=-we[0]/Re),t.set(He,I,0,0);let Ne=t.pos.length/3;for(let ce of[Ce,Me,Ve]){let Ge=ce[0]-h,R=ce[2]-f;t.vert(ce,[Ge*oe+R*te,(-Ge*te+R*oe)/Math.max(.73,we[1])],Je,we)}t.index.push(Ne,Ne+1,Ne+2)}let nt=l.map(Ce=>[Ce.x,X,Ce.y]);if(Ye&&g===4){let Ce=l[0].distanceTo(l[1])<l[1].distanceTo(l[2])?0:1,Me=(Ne,ce)=>fa(nt[(Ne+Ce)%4],nt[(ce+Ce)%4],.5),Ve=Me(0,1),P=Me(2,3),we=oi(.38*m/(d*d),.085,.416),Re=fa(Ve,P,we),oe=fa(P,Ve,we);if(Re[1]+=ft,oe[1]+=ft,i.ridge&&i.ridge[0]===Ce){let[,Ne,ce,Ge,R,w]=i.ridge;Re.splice(0,3,Ne,X+w,ce),oe.splice(0,3,Ge,X+w,R)}let te=[Re,oe];for(let Ne=0;Ne<4;Ne++){let ce=(Ne+Ce)%4,Ge=(ce+1)%4,R=nt[ce],w=nt[Ge],k=Ne>>1;Ue(w,R,te[k]),Ne%2&&Ue(w,te[k],te[1-k]),r&&n.beam(R,te[k],.093,.093,zt(Je,1.15),4)}if(r&&(n.beam(Re,oe,.127,.127,zt(Je,1.15),5),E%3===1)){let Ne=fa(Re,nt[Ce],.48);n.box(Ne[0],Ne[1]-.87,Ne[2],.71,1.95,.95,9987401,v,_),n.box(Ne[0],Ne[1]+1.08,Ne[2],.83,.135,1.06,5590601,v,_)}}else if(i.hips||i.data&&r){let[Ce,Me]=i.hips||i.data,Ve=nt.slice();for(let P=0;P<Ce.length;P+=3)Ve.push([Ce[P],X+Ce[P+2]*(i.hips?1:.36),Ce[P+1]]);for(let P=0;P<Me.length;P+=3)Ue(Ve[Me[P]],Ve[Me[P+1]],Ve[Me[P+2]],!i.hips)}else for(let[Ce,Me,Ve]of or.triangulateShape(l,[]))Ue(nt[Ce],nt[Me],nt[Ve],!0);if(r&&!Ye&&m>85){let Ce=(P,we)=>{let Re=!1;for(let oe=0,te=g-1;oe<g;te=oe++){let Ne=l[oe],ce=l[te];Ne.y>we!=ce.y>we&&P<Ne.x+(we-Ne.y)*(ce.x-Ne.x)/(ce.y-Ne.y)&&(Re=!Re)}return Re},Me=oi(Math.floor(m/237+S()),1,12),Ve=[];for(let P=0;P<Me*4&&Ve.length<Me;P++){let we=(S()-.5)*.86*d,Re=(S()-.5)*.81*m/d,oe=h+v*we-_*Re,te=f+_*we+v*Re;if(!(!Ce(oe,te)||!Ce(oe+1.6,te+1.6)||!Ce(oe-1.6,te-1.6)||!Ce(oe-1.6,te+1.6)||!Ce(oe+1.6,te-1.6)||Ve.some(Ne=>Math.hypot(oe-Ne[0],te-Ne[1])<3.42))){if(Ve.push([oe,te]),Ve.length===1&&m>401&&E%3===1&&Ce(oe-4.6,te-4.6)&&Ce(oe+4.6,te+4.6)&&Ce(oe+4.6,te-4.6)&&Ce(oe-4.6,te+4.6))cn(a,"Solar array",oe,X+.187,te,-Math.atan2(_,v),1.11,1,1),Ve.push([oe+v*3,te+_*3],[oe-v*3,te-_*3],[oe+_*3,te-v*3],[oe-_*3,te+v*3]);else if(P===0&&m>391&&E%2)cn(a,"Roof plant",oe,X+.075,te,-Math.atan2(_,v));else if(P<5){let Ne=["Twin condenser","Clerestory","Flue","Twin condenser","Clerestory"][(P+E)%5];if(cn(a,Ne,oe,X+.097,te,-Math.atan2(_,v),.87+S()*.22),Ne==="Twin condenser")for(let ce of[1.19,1.42]){let Ge=oe+_*ce,R=te-v*ce;n.box(Ge,X+.08,R,2.75,.138,.107,6908770,v,_)}}else S()<.59?c1(n,oe,te,1.56+S()*.98,X+.091,v,_,!0,S):(n.box(oe,X-.26,te,1.72,.61,1.68,7698032,v,_),n.box(oe,X+.35,te,1.63,.14,1.58,9545130,v,_),n.box(oe,X+.479,te,.056,.04,1.64,13618368,v,_));if(P===0&&m>300){let Ne=oe+_*1.36,ce=te-v*1.36;n.box(Ne,X-.26,ce,2.4,.58,.38,11843245,v,_)}}}}}function Bf(i){let e=wf(),t=Tf(),n=ss();return(s,r,a)=>{let o=new Cc,c=new Cc,l=new Lt,h=new Lt;for(let f of r)h1(f,o,c,l,i,a,s,h);h.index.length&&h.finish(s,l1(),!1),_r(s),o.finish(s,e),c.finish(s,t),l.finish(s,n)}}var Rc=Dn(7,.06,.06,.94,.94),Ic=[.238,.177,.115];function u1(i,e){let t=new Lt,n=Gt(e);t.beam([0,-.04,0],[0,1,0],.079,.008,Ic,i<2?5:3,Rc);let s=[66,34,17,9][i];for(let r=0;r<s;r++){let a=r*2.399+n()*.23,o=r/s,c=.22+.78*o,l=(1-o*.86)*(.82+n()*.31),h=[0,c,0],f=[Math.cos(a)*l,c-.12*(1-o)+.052*n(),Math.sin(a)*l],u=[-Math.sin(a),0,Math.cos(a)],d=l*(i<2?.55:.91),x=[f[0],.8,f[2]],g=zt([.82,.92,1.18],(.43+.89*o)*(.7+n()*.61));if(t.face(sn(h,u,-d),sn(h,u,d),sn(f,u,d),sn(f,u,-d),g,Dn(6),x),i<2){let m=[f[0],f[1]+.077,f[2]];t.face(sn(f,u,-d),sn(f,u,d),sn(m,u,d*.79),sn(m,u,-d*.79),g,Dn(6),x)}}return t.geometry(!1)}function f1(i,e){let t=new Lt,n=Gt(e),s=i===1||i===5,r=i===2,a=s?.5:r?.58:.594,o=s?.49:r?.426:.404,c=s?.21:.336,l=[0,c,0],h=s?.045:.047;t.beam([0,-.12,0],l,h*1.38,h,zt(Ic,.77),4,Rc);let f=i===5?0:5,u=(i===5?.93:.84)*(s?1.08:1);for(let x=0;x<f;x++){let g=x*2.39996+e*.001+n()*.31,m=(x+.5)/f*1.8-.8,p=Math.sqrt(1-m*m),M=.71+.37*n()+.145*Math.sin(g*3.4),v=(1-u*.55)*M,_=Math.cos(g),E=Math.sin(g),S=[_*p*v,a+m*o*v,E*p*v],I=u*(.68+n()*.68),D=(.76+.44*n())*(.77+.48*m),b=Math.asin(m)*.93+(n()-.5)*.9,T=[-_*Math.sin(b),Math.cos(b)*o,-E*Math.sin(b)],U=[-E,0,_],L=Dn(4),O=[[-1,-1],[1,-1],[1,1],[-1,1]],B=[D*(.88+n()*.39),D,D*(.83+.3*n())],H=t.pos.length/3;for(let[Q,z]of O){let se=sn(sn(S,U,I*Q),T,I*z),ne=[se[0],.25+(se[1]-a)/o*1.45,se[2]];t.vert(se,[L[Q+1],L[z+2]],zt(B,.76+z*.15),ne)}t.index.push(H,H+1,H+2,H,H+2,H+3)}let d=zt([1,1,1],i===5?.87:.65);for(let x=0;x<3;x++){let g=x*Math.PI/3,m=i===5?.96:.71,p=m*Math.cos(g),M=m*Math.sin(g);t.face([-p,a-o*.81,-M],[p,a-o*.81,M],[p,a+o*.73,M],[-p,a+o*.73,-M],d,Dn(4),Ps)}return t.geometry(!1)}function d1(i,e,t,n){let s=new Lt,r=Gt(n),o=(i===5||i===1?"Citrus":i===2?"Eucalyptus":"Live oak")+" "+t,[c,l]=Mc(o),h=c.attributes.position;if(e===0)for(let u=0;u<h.count;u+=3){let d=[];for(let x=u;x<u+3;x++)d.push([h.getX(x)*.179,h.getY(x)*.098,h.getZ(x)*.179]);s.face(d[0],d[1],d[2],null,zt(Ic,.89),Rc)}else s.beam([0,-.079,0],[0,.51,0],.061,.018,Ic,4,Rc);let f=e===0?5:e===1?3:1;for(let u=0;u<l.length;u++){let[d,x,g]=l[u],m=[d*.176,g*.098,-x*.176],p=.53+.52*r()+.38*m[1],M=(i===2?.91:1)*(e===0?.31:e===1?.368:.476);for(let v=0;v<f;v++){let _=v*2.399+r()*1.8,E=r()*1.75-.87,S=M*(.81+r()*.49),I=[Math.cos(_),0,Math.sin(_)],D=[Math.sin(_)*E,Math.sqrt(1-E*E)*.56,-Math.cos(_)*E],y=sn(sn(m,I,(r()-.5)*.27),D,(r()-.5)*.242),b=i===2&&v%2===1,T=Dn(v===0||e>=2?4:b?8:i===5?9:i===1?15:Math.floor(r()*4)),U=r()*.46+.69,L=U*p,O=[L*(.84+r()*.32),L,L*(.87+.35*r())],B=s.pos.length/3;for(let[H,Q]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let z=sn(sn(y,I,S*H),D,Q*S);b&&(z[1]+=(Q-1)*.029);let se=oi(.41+z[1]*.94+.14*Q,.41,1.38),ne=[z[0]-m[0]*.59,(z[1]-.48)*1.41+.21*Q+.18,z[2]-m[2]*.59];s.vert(z,[T[H+1],T[Q+2]],zt(O,se),ne)}if(e===0&&v%2===0){let H=[y[0]+D[0]*.079,y[1]+.048,y[2]+D[2]*.079],Q=s.vert(H,[(T[0]+T[2])*.5,(T[1]+T[3])*.5],zt(O,.48+H[1]),[H[0]*.57,.32+(H[1]-.55),H[2]*.57]);for(let z=0;z<4;z++)s.index.push(B+z,Q,B+(z+1)%4)}else s.index.push(B,B+1,B+2,B,B+2,B+3)}}return s.geometry(!1)}var ah=0,ya=0;function kf(i){ya+=i;let e=.55*Math.sin(ya*1.3)+.37*Math.sin(ya*3.41)+.24*Math.sin(ya*5.79);ah+=(22*(e-ci.value.x)-5.1*ah)*i,ci.value.x+=ah*i,ci.value.y=ya}var p1=[[7439702,7440723,6387278,8619346,6715214,6255949,7373896,9739877],[6850637,6521931,8031308,6719040],[8162420,7767393,6323558,7504743],[5206862,5797457,5863506,4876364],[9740394,8294486,7767897,8492399],[5533504,5666123,6388812,5335363,5794621]],ba=new Bt,zf=new qe;function Vf(i,e,t,n,s,r){let a=Ql(),o=new Map,c=new Map,l=1e5,h=1e5,f=0;for(let v of n){let[_,E]=v,S=Math.floor(_/155),I=Math.floor(E/155),D=S*1e3+I;o.has(D)||o.set(D,{x:S*155+77.5,z:I*155+77.5,trees:[]}),o.get(D).trees.push(v)}function u(v){let[_,E,S,I,D,y]=v,b=wn(_,E),T=Gt(b),U=E>24900,L=y??(U&&S>9.2&&D<4.4&&T()<.55?4:S>11&&T()<.1?3:S>8&&T()<.21?2:S<5.2?1:0),O=p1[L],B=L===4?oi(S*.218,2.5,4.6):L===3?D*.69:L===2?D*.94:D*1.14,H=L===4?S*1.13:S*1.05;ba.position.set(_*.001-16.16,e(_,E),E*.001-16.16),ba.scale.set(.001*B,.001*H,.001*B*(.86+T()*.31)),ba.rotation.set(0,T()*Et,0),ba.updateMatrix();let Q=(.82+.36*T())*oi(.63+I*.0045,.91,1.2);zf.setHex(O[b%O.length]).multiplyScalar(Q);let z=s(_,E)*(L===5?1.85:S<5?1.32:1),se=z<(t?27:40)?0:z<(t?84:122)?1:z<(t?240:325)?2:3,ne=L+"/"+se+"/"+(se<3&&L!==3?b%3:0);return{matrix:ba.matrix.clone(),color:zf.clone(),key:ne}}function d(v,{objects:_,casters:E}){let[S,I,D]=v.split("/").map(Number),y=_.length+E.length,b=c.get(v);if(!b){let L=1147+D*1103+371*S;b={geo:S!==3&&S!==4&&I<3?d1(S,I,D,L):S===4?eh(I,L):S===3?u1(I,L):f1(S,L)},c.set(v,b)}if(!b.mesh||b.capacity<y){b.mesh&&(i.remove(b.mesh),b.mesh.dispose());let L=Math.max(16,2**Math.ceil(Math.log2(y))),O=b.mesh=new ni(b.geo,a,L);O.frustumCulled=!1,O.receiveShadow=I<3,O.onBeforeShadow=()=>{O.count=O.userData.casters},O.onAfterShadow=()=>{O.count=O.userData.total},O.instanceMatrix.setUsage(Il),b.capacity=L,i.add(O)}let T=b.mesh,U=0;for(let L of E)T.setMatrixAt(U,L.matrix),T.setColorAt(U,L.color),U++;T.userData.casters=U,T.castShadow=I<3&&U>0;for(let L of _)T.setMatrixAt(U,L.matrix),T.setColorAt(U,L.color),U++;T.userData.total=U,T.visible=!0,T.count=y,T.instanceMatrix.needsUpdate=!0,T.instanceColor.needsUpdate=!0}let x=new $,g=new $,m=new wt,p=new ji,M=new vi;return(v,_)=>{let E=(v.x+16.16)*1e3,S=(v.z+16.16)*1e3;if(r.getWorldDirection(g),Math.hypot(l-E,h-S)<18&&Math.abs(_-f)<.035&&x.dot(g)>.997)return!1;x.copy(g),p.setFromProjectionMatrix(m.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse)),l=E,h=S,f=_;for(let{mesh:y}of c.values())y.visible=!1;if(_>3.3)return!1;let I=new Map,D=Math.min(1800,(t?1020:1270)+_*360);for(let y of o.values())if(!(Math.hypot(y.x-E,y.z-S)>D+110))for(let b of y.trees){let T=Math.hypot(b[0]-E,b[1]-S);if(T>D)continue;let U=b.instance||(b.instance=u(b));if(T>285&&(M.center.setFromMatrixPosition(U.matrix),M.radius=.049+T*104e-6,!p.intersectsSphere(M)))continue;let L=U.key;I.has(L)||I.set(L,{objects:[],casters:[]}),I.get(L)[T<285?"casters":"objects"].push(U)}for(let[y,b]of I)d(y,b);return!0}}(async()=>{let i=A=>document.getElementById(A),t="#3385ff",n=(A,F,Z)=>Math.max(F,Math.min(A,Z)),s=(A,F,Z)=>A+(F-A)*Z,r=Math.PI,a={restore:"M3 9h6V3M15 3v6h6M21 15h-6v6M9 21v-6H3",map:"M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16M15 5v16",plane:"M2 11L22 2l-8 20-3-8zM11 14L22 2",list:"M8 5h13M8 12h13M8 19h13M3 5h.5M3 12h.5M3 19h.5",target:"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0",edit:"M4 16L17 3l4 4L8 20l-5 1zM14 6l4 4",north:"M12 2L4 21l8-5 8 5zM12 2v14",plus:"M4 12h16M12 4v16",minus:"M4 12h16",reset:"M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6",info:"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 11v5M12 7v.5",prev:"M5 5v14M19 5L8 12l11 7z",next:"M19 5v14M5 5l11 7-11 7z",play:"M6 3l15 9-15 9z",pause:"M6 4h4v16H6zM14 4h4v16h-4z",close:"M5 5l14 14M19 5L5 19"},o=A=>`<svg viewBox="0 0 24 24" fill="${["play","pause"].includes(A)?"currentColor":"none"}" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"><path d="${a[A]}"/></svg>`;document.querySelectorAll("[data-i]").forEach(A=>A.insertAdjacentHTML("afterbegin",o(A.dataset.i)));let c=A=>{let F=i(A),Z=JSON.parse(F.textContent);return F.remove(),Z},l=Promise.all([_a("grading"),_a("surface"),_a("studio"),_a("sites")]),h=fetch("course-districts.json").then(A=>A.json()),{tiles:f,route:u}=await fetch("highlands.json").then(A=>A.json()),d=`Community Data License Agreement - Permissive - Version 2.0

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
`,[[x,g],m,p=[],M={}]=await h,[v,_,E,S]=await l;Sf(S),v.levels=_.streets,df(E);let I=(()=>{let A=new Set(v.trees.remove),F=[],{adjust:Z,orchard:j,mapped:ue}=v.trees;g.forEach((ye,De)=>{if(A.has(De))return;let Le=Z[De];Le?F.push([ye[0],ye[1],Le[0],ye[3],Le[1],Le[2]]):F.push(ye)});for(let ye=0;ye<j.length;ye+=3){let De=j[ye+2]*.1;F.push([j[ye]*.1,j[ye+1]*.1,De,89,De*.595,5])}return F.concat(ue)})(),D=[1.018,1.012,1.008,1.006,1.006,1.008,1.01,1.014,.986,.982,.98,.978,.98,.982,.985,.988,.992,1.002,1.004,1.006,1.006,1.006,1.006,1.004,1.002,.998,.995],y=1e4;try{y=+localStorage.venturaGoal||y}catch{}let b=+new URLSearchParams(location.search).get("goal");if(b>=3600&&b<=35999){y=Math.round(b);try{localStorage.venturaGoal=y,history.replaceState(null,"",location.pathname+location.hash)}catch{}}let T=0,U=!1,L="overview",O=[0,26.21875],B=-1,H=!0,Q=[0,8,17,22,26.21875],z=["Ojai loop","Valley descent","River trail","Into Ventura"],se=A=>String(A).padStart(2,"0"),ne=(A,F=!1)=>(A=Math.round(A),(F||A>=3600?Math.floor(A/3600)+":"+se(Math.floor(A/60)%60):Math.floor(A/60))+":"+se(A%60)),Be=D.reduce((A,F,Z)=>A+F*Math.min(1,26.21875-Z),0),Ye=A=>y*D[Math.min(26,A)]/Be,He=A=>D.reduce((F,Z,j)=>F+Ye(j)*n(A-j,0,1),0),Je=$,ft=A=>new Je((A[1]-4)*4.04,A[4]*.001,(A[2]-4)*4.04),X=u.map(ft),ie=X.map(()=>new Je);function xe(A){let F=0,Z=u.length-1;for(;Z>F+1;){let j=F+Z>>1;u[j][0]<=A?F=j:Z=j}return F}function Ee(A,F){A=n(A,0,26.21875);let Z=xe(A),j=(A-u[Z][0])/(u[Z+1][0]-u[Z][0]);return F?s(u[Z][F],u[Z+1][F],j):X[Z].clone().lerp(X[Z+1],j)}let Ue=A=>Ee(A,3)*3.28084,nt=(A,F)=>(Ue(F)-Ue(A))/((F-A)*52.8),Ce=A=>(A>.049?"+":"")+(Math.abs(A)<.05?0:A).toFixed(1)+"%",Me=A=>A===26.21875?"26.2":String(A),Ve=[0];for(let A=1;A<u.length;A++)Ve.push(Ve[A-1]+Math.max(0,u[A-1][3]-u[A][3])*3.28084);function P(A){let F=xe(A);return Ve[F]+Math.max(0,u[F][3]*3.28084-Ue(A))}let we=A=>Math.round(A).toLocaleString("en-US"),Re=(A,F,Z="")=>`<div><small>${A}</small><b>${F} <em>${Z}</em></b></div>`,oe=A=>A===10500?"At BQ":ne(Math.abs(10500-A))+(A<10500?" under BQ":" over BQ");function te(){return L==="fly"&&!U&&T>0&&Math.abs(Math.round(T)-T)<1e-5?Math.ceil(T)-1:Math.floor(T)}function Ne(){let A=L==="overview",F=L==="fly",Z=te(),[j,ue]=F?[Z,Math.min(Z+1,26.21875)]:O,ye=P(ue)-P(j),De=He(ue)-He(j);i("time").textContent=ne(y),i("bq").textContent=oe(y),i("overview").innerHTML=o("map")+(A?"Sections":"Overview"),i("title").textContent=A?"Full course":F||B<0?T>=26.21875?"Finish":Z===26?"Final 0.22 mi":"Mile "+(Z+1):z[B],i("sub").textContent=A?"Ojai to Ventura":F?"":B>=0?"Mi "+j+"–"+Me(ue)+" · "+ne(De):"At "+ne(He(ue),!0),i("metrics").innerHTML=Re(F?"Pace":"Avg pace",ne(De/(ue-j)),"/mi")+Re(F?"Mi grade":"Avg grade",Ce(nt(j,ue)))+Re(F?"Mi loss":"Descent",we(ye),"ft")+Re(F?"Loss so far":"Climb",we(F?P(T):ye+Ue(ue)-Ue(j)),"ft"),i("play").innerHTML=o(U?"pause":"play"),i("play").title=U?"Pause":"Play flyover",i("play").setAttribute("aria-label",i("play").title)}let ce=-1,Ge="",R=!0,w="";function k(){let A=[L,B,y,U,te(),T===26.21875].join();w!==A&&(Ne(),w=A),L==="fly"&&(i("sub").textContent=ne(He(T),!0)+" elapsed",i("metrics").lastChild.lastChild.firstChild.nodeValue=we(P(T))+" "),i("distance").textContent=T.toFixed(2)+" / 26.22 mi",i("read").textContent=_f(He(T))+"  ·  "+we(Ue(T))+" ft  ·  "+Ce(nt(Math.max(0,T-.04),Math.min(26.21875,T+.04)))+" grade",he()}let q,J,W,fe,ae=0,Ie=0,ge=i("profile"),re=ge.getContext("2d"),le=i("overlay"),me=le.getContext("2d"),Xe=document.createElement("canvas"),Te=[0,5,10,15,20,26.21875],Ke,N,pe=A=>6+A/26.21875*(Ke-12),ve=A=>N-21-A/1080*(N-30);function _e(){Ke=ge.clientWidth,N=ge.clientHeight,Xe.width=ge.width,Xe.height=ge.height;let A=Xe.getContext("2d");A.scale(fe,fe),A.font="11px -apple-system, Arial";for(let j of Te)A.textAlign=j===0?"left":j===26.21875?"right":"center",A.fillStyle="#e5edf9",A.fillText(Me(j)+(j===26.21875?" mi":""),pe(j),N-3),A.fillStyle="#ffffff24",A.fillRect(pe(j),8,1,N-27);let F=new Path2D;for(let j of u)F.lineTo(pe(j[0]),ve(j[3]*3.28084));A.lineWidth=2,A.strokeStyle="#82bdff",A.stroke(F),F.lineTo(pe(26.21875),N-19),F.lineTo(6,N-19),F.closePath();let Z=A.createLinearGradient(0,0,0,N-14);Z.addColorStop(0,"#4f9cffad"),Z.addColorStop(1,"#408aff10"),A.fillStyle=Z,A.fill(F)}function he(){re.clearRect(0,0,Ke,N),re.drawImage(Xe,0,0,Ke,N),re.fillStyle="#579bff32",re.fillRect(pe(O[0]),4,pe(L==="section"?O[1]:T)-pe(O[0]),N-22),re.fillStyle="#fff",re.fillRect(pe(T)-.75,4,1.5,N-22),re.beginPath(),re.arc(pe(T),ve(Ue(T)),4,0,7),re.fill(),ge.setAttribute("aria-valuenow",T.toFixed(4))}let ee=i("modal");function Fe(A){Hi(),ee.innerHTML='<button class=close title="Close">'+o("close")+"</button>"+A,ee.querySelector("button").onclick=()=>ee.close(),ee.showModal(),ee.scrollTop=0}i("goal").onclick=()=>{let A=y;Fe("<h2>Goal time</h2><div id=steps>"+["Hours","Minutes","Seconds"].map((j,ue)=>`<div><button aria-label="Increase ${j}" data-step="${[3600,60,1][ue]}">${o("plus")}</button><output></output><small>${j}</small><button aria-label="Decrease ${j}" data-step="-${[3600,60,1][ue]}">${o("minus")}</button></div>`).join("")+'</div><input aria-label="Target finish time" id=slider type=range step=5><p id=preview></p><button class=primary id=apply>Apply goal</button>');let F=i("slider");function Z(j,ue=!0){A=n(j,3600,35999),ue&&(F.min=Math.max(3600,Math.floor(A/300)*300-900),F.max=Math.min(35999,+F.min+2100)),F.value=A,F.setAttribute("aria-valuetext",ne(A));let ye=ne(A,!0).split(":");ee.querySelectorAll("output").forEach((De,Le)=>De.textContent=ye[Le]),i("preview").innerHTML=ne(A/26.21875)+" /mi · "+oe(A)+"<br><small>Dashboard BQ target · 2:55:00</small>"}ee.querySelectorAll("[data-step]").forEach(j=>j.onclick=()=>Z(A+Number(j.dataset.step))),F.oninput=()=>Z(+F.value,!1),Z(A),i("apply").onclick=()=>{y=A;try{localStorage.venturaGoal=y}catch{}ee.close(),H=!0}};let Qe=!1;function Mt(A){Qe=A,document.body.classList.toggle("cinema",A),A?i("restore").focus({preventScroll:!0}):i("cinema").focus({preventScroll:!0}),hs()}i("cinema").onclick=()=>Mt(!0),i("restore").onclick=()=>Mt(!1),i("layers").onclick=()=>{let A=[["startView","Ojai orchards",0,1,-.18,0],["arcadeView","Ojai arcade",5.55,.79,-.292,-.034],["valleyView","Valley descent",13.2,1.12,-.31,0],["riverView","Ventura River Trail",21.59,1,-.088,0],["palmView","Palm promenade",25.995,.67,-.17,-.02],["finishView","Ventura approach",26.013,1,0,0],["avenueView","Downtown Ventura",26.105,.69,.08,-.035]];Fe(`<h2>Scenic views</h2>${A.map(([F,Z,j])=>`<button class=choice id="${F}">${Z}<span>${j===0?"Start":"Mi "+j.toFixed(2)}</span></button>`).join("")}
 <button class=primary id=wholeRun>${o("play")} Fly full course</button>
 <p>Drag to orbit and tilt. Pinch or scroll to zoom. Use the frame button to hide the route and controls, then tap the scene to play or pause.</p>
 <details><summary>Map data and credits</summary>
 <p>The streets follow <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap contributors</a> via Geofabrik, under the <a href="https://opendatacommons.org/licenses/odbl/1-0/" target="_blank" rel="noopener">ODbL</a>. Racecast provides the GPS route. The course uses USGS 3DEP elevations with physical vertical scale, road cuts and a graded river profile. Distant terrain uses Mapzen / AWS Terrain Tiles.</p>
 <p>Microsoft Global ML Building Footprints, USGS coastal LiDAR and land cover estimated from USDA NAIP inform the model. Architecture, vegetation and street details are reconstructed for visualization. Positions, dimensions and finishes are approximate.</p><details><summary>Microsoft data license</summary><pre>${d}</pre></details></details>`);for(let[F,,Z,j,ue,ye]of A)i(F).onclick=()=>{ee.close(),Ns(Z),Zn=j,Gn=ue,jt=ye,hs()};i("wholeRun").onclick=()=>{ee.close(),Lc(),lh()}};function vt(A=[0,1,2,3]){Fe("<h2>Course sections</h2>"+A.map(F=>`<button class=choice data-part="${F}">${z[F]} <span>Mi ${Q[F]}–${Me(Q[F+1])} · ${ne(He(Q[F+1])-He(Q[F]))}</span></button>`).join("")),ee.querySelectorAll("[data-part]").forEach(F=>F.onclick=()=>{ee.close(),Uc(+F.dataset.part)})}i("splits").onclick=()=>{Fe("<h2>Mile splits</h2><p>"+ne(y)+" goal · Choose a row to view that mile.</p><table><thead><tr><th>Mile</th><th>Pace</th><th>Elapsed</th><th>Grade</th><th>Loss ft</th><th>Σ loss ft</th></tr></thead><tbody>"+D.map((A,F)=>{let Z=Math.min(F+1,26.21875);return`<tr class="${F===te()?"current":""}"><td><button>${F===26?"0.22":F+1}</button></td><td>${ne(Ye(F))}</td><td>${ne(He(Z),!0)}</td><td>${Ce(nt(F,Z))}</td><td>${we(P(Z)-P(F))}</td><td>${we(P(Z))}</td></tr>`}).join("")+'</tbody></table><p>Σ loss is cumulative descent. Grades use net change. GPS estimates via <a href="https://racecast.io/race/ventura-marathon" target="_blank">Racecast</a> · USDA NAIP / USGS · USGS 3DEP and Mapzen terrain.</p>'),ee.querySelectorAll("tbody tr").forEach((A,F)=>A.onclick=()=>{ee.close(),Nc(F)})};let Un=new Map;function Tn(A,F){let Z=Math.floor(A*2),j=Math.floor(F*2),ue=Un.get(Z+"-"+j);if(!ue)return null;let ye=(A*2-Z)*192,De=(F*2-j)*192,Le=Math.floor(De)*193+Math.floor(ye),Ae=ye%1,ke=De%1;return(Ae+ke<1?ue[Le]*(1-Ae-ke)+ue[Le+1]*Ae+ue[Le+193]*ke:ue[Le+194]*(Ae+ke-1)+ue[Le+1]*(1-ke)+ue[Le+193]*(1-Ae))/32e3}function Pc(){u.forEach((A,F)=>X[F].y=Tn(A[1],A[2])),hs()}let as=new Map;for(let A=1;A<X.length;A++){let F=X[A-1],Z=X[A],j=(F.x+16.16)*1e3,ue=(F.z+16.16)*1e3,ye=(Z.x-F.x)*1e3,De=(Z.z-F.z)*1e3,Le={x:j,z:ue,u:ye,v:De,s:1/Math.max(.01,ye*ye+De*De)};for(let Ae=Math.floor((j-465)/215);Ae<=Math.floor((j+465)/215);Ae++)for(let ke=Math.floor((ue-465)/215);ke<=Math.floor((ue+465)/215);ke++){let Ze=Ae*2048+ke;as.has(Ze)||as.set(Ze,[]),as.get(Ze).push(Le)}}function Sr(A,F){let Z=as.get(Math.floor(A/215)*2048+Math.floor(F/215));if(!Z)return 500;let j=25e4;for(let ue of Z){let ye=A-ue.x,De=F-ue.z,Le=n((ye*ue.u+De*ue.v)*ue.s,0,1);ye-=Le*ue.u,De-=Le*ue.v,j=Math.min(j,ye*ye+De*De)}return Math.sqrt(j)}let Ct=new Xr,rn=new gn(43,1,.003,115);Ct.background=new qe(11650251),Ct.fog=new Wr(11650251,19,52);let Vn;try{Vn=new gc({canvas:i("terrain"),antialias:!1,alpha:!1})}catch(A){throw i("loading").textContent="3D terrain needs WebGL 2. Try a browser with hardware acceleration.",A}i("terrain").addEventListener("webglcontextlost",A=>{A.preventDefault(),Hi(),qt=!1,i("loading").hidden=!1,i("loading").textContent="Restoring terrain…"}),i("terrain").addEventListener("webglcontextrestored",()=>{qt=!0,H=!0,i("loading").hidden=!0});let Ma=Cf(Ct,Vn,()=>H=!0),Gi=new Qr(13230591,9994605,1.375);Ct.add(Gi);let Sa=new qe(16755557),Us=new qe(16772048),wa=new qe(12177145),Ta=new qe(12967679);function Dc(){let A=vf(Ee(T,1),Ee(T,2),He(T),Ln),F=ts.smoothstep(A,-3,14),Z=ts.smoothstep(A,-.7,6);an.color.copy(Sa).lerp(Us,ts.smoothstep(A,.5,32)),an.intensity=Z*(4.36+1.28*(1-F)),Gi.intensity=1.34+.03*F,Gi.color.copy(wa).lerp(Ta,F),Ct.environmentIntensity=.17+.1*F}let an=new ta(16768950,4.93);an.position.set(-4,4,2),Ct.add(an);let Aa=If(Vn,Ct,rn,an),os=[],cs=new Map,ui=160;function C(A,F){let Z=Math.floor(A/ui)+":"+Math.floor(F/ui);return cs.has(Z)||cs.set(Z,{x:(Math.floor(A/ui)+.5)*ui*.001-16.16,z:(Math.floor(F/ui)+.5)*ui*.001-16.16,b:[],roads:[]}),cs.get(Z)}function V(A,F){return os.find(Z=>A>=Z.x&&F>=Z.z&&A<Z.x+Z.n&&F<Z.z+Z.n)}function Y(A,F){let Z=Tn(A/4040,F/4040);if(Z!==null)return Z;let j=V(A,F);if(!j)return 0;let ue=(A-j.x)/j.n*j.r,ye=(F-j.z)/j.n*j.r,De=Math.floor(ue),Le=Math.floor(ye),Ae=De+Le*(j.r+1),ke=j.heights;return s(s(ke[Ae],ke[Ae+1],ue-De),s(ke[Ae+j.r+1],ke[Ae+j.r+2],ue-De),ye-Le)/32e3}let K,G,de,Se,ze,Pe;function tt(A,F){let Z=new vn;A.b.length&&Se(Z,A.b,F),Ct.add(Z),A.group=Z,A.near=F}function it(){os.sort((A,F)=>A.n-F.n),x.forEach((A,F)=>{A.data=m[F],A.ridge=_.roof[F],A.mat=p[F],A.hips=M[F],A.id=F,C(A[1],A[2]).b.push(A)}),pf(Ct,Y),Se=Bf(Y),Pe=Of(v,Y,Ct,Df(Y)),ze=Lf(I,x),K=gf(Ct,os,Y,W),de=Vf(Ct,Y,W,I,Sr,rn),G=Ef(S,Ct,Y,W),an.castShadow=!0,an.shadow.mapSize.set(2048,2048),Object.assign(an.shadow.camera,{left:-.216,right:.216,top:.216,bottom:-.216,near:6.26,far:7.74}),an.shadow.camera.updateProjectionMatrix(),an.shadow.bias=-67e-6,an.shadow.normalBias=155e-6,an.shadow.radius=1.32,Ct.add(an.target),Vn.shadowMap.type=na,Vn.shadowMap.autoUpdate=!1,Vn.shadowMap.enabled=!0}let We=new Je(100,100,100),at=[],_t=new Je;function Ut(A,F){let Z=[];K(A,F),ze(A,F);let j=de(A,F),ue=G(A,F);j=ue||j;let ye=Pe(A,F);j=j||ye;for(let Ae of cs.values()){let ke=Math.hypot(Ae.x-A.x,Ae.z-A.z),Ze=F<3.6&&ke<Math.min(1.6,1.045+F*.37),lt=Ze&&(Ae.near??Sr((Ae.x+16.16)*1e3,(Ae.z+16.16)*1e3)<260);Ae.group&&(Ae.group.visible=Ze,Ze&&(Ae.last=performance.now())),Ze&&!Ae.group&&Z.push([ke,Ae,lt])}Z.sort((Ae,ke)=>Ae[0]-ke[0]);let De=performance.now(),Le=0;for(let[,Ae,ke]of Z)if(at.push(Ae),tt(Ae,ke),Ae.last=performance.now(),j=!0,Le++,Le>=6&&performance.now()-De>7||Le>=19)break;if(at.length>192){at.sort((ke,Ze)=>Ze.last-ke.last);let Ae=at.filter((ke,Ze)=>Ze<163||ke.group.visible);for(let ke of at)Ae.includes(ke)||(gr(ke.group),ke.group=null);at=Ae}if(We.distanceTo(A)>.016||_t.distanceTo(Ln)>.0016||j&&!U){We.copy(A),_t.copy(Ln);let Ae=.432/an.shadow.mapSize.x,ke=new Je(Ln.z,0,-Ln.x).normalize(),Ze=new Je().crossVectors(Ln,ke),lt=an.target.position.copy(A);for(let Tt of[ke,Ze]){let dn=A.dot(Tt);lt.addScaledVector(Tt,Math.round(dn/Ae)*Ae-dn)}an.position.copy(lt).addScaledVector(Ln,7),Vn.shadowMap.needsUpdate=!0}return Le<Z.length||ye||ue}let Nt=new Set(f.filter(A=>A[2]===.5).map(A=>A[0]+","+A[1])),mt=new Map;for(let A of I){let F=Math.floor(A[0]/2020),Z=Math.floor(A[1]/2020);for(let j=F-1;j<=F+1;j++)for(let ue=Z-1;ue<=Z+1;ue++){if(Math.abs(A[0]-j*2020-1010)>1044||Math.abs(A[1]-ue*2020-1010)>1044)continue;let ye=j*32+ue;mt.has(ye)||mt.set(ye,[]),mt.get(ye).push(A)}}function je(A,F,Z){let j=mt.get(2*F*32+2*Z);if(!j)return A;let ue=document.createElement("canvas"),ye=A.width,De=ye/2020;ue.width=ue.height=ye;let Le=ue.getContext("2d");Le.drawImage(A,0,0),Le.globalCompositeOperation="destination-out";let Ae=document.createElement("canvas");Ae.width=Ae.height=48;let ke=Ae.getContext("2d"),Ze=ke.createRadialGradient(24,24,0,24,24,24);Ze.addColorStop(0,"#000000ac"),Ze.addColorStop(.49,"#00000075"),Ze.addColorStop(1,"#00000000"),ke.fillStyle=Ze,ke.fillRect(0,0,48,48);for(let[lt,Tt,dn,An,Oe,xt]of j){let $e=(xt===4?.78:Oe>2.5?1.425:1.65)*Oe*De;Le.drawImage(Ae,(lt-F*4040)*De-$e,(Tt-Z*4040)*De-$e,$e*2,$e*2)}return ue}async function Rt([A,F,Z,j,ue,ye]){let De=new Image;De.src="data:image/webp;base64,"+ye,await De.decode();let Le=Z===.5?je(De,A,F):De;if(matchMedia("(pointer:coarse)").matches&&De.width>768){let Oe=Le;Le=document.createElement("canvas"),Le.width=Le.height=Z===.5?704:640,Le.getContext("2d").drawImage(Oe,0,0,Le.width,Le.height)}let Ae=new fn(Le);Ae.colorSpace=ri,Ae.anisotropy=4,Ae.needsUpdate=!0;let ke=atob(ue),Ze=new Uint8Array(ke.length);for(let Oe=0;Oe<ke.length;Oe++)Ze[Oe]=ke.charCodeAt(Oe);let lt=new Uint16Array(Ze.buffer);Z===.5&&Un.set(A*2+"-"+F*2,lt);let Tt=new Oi(Z*4.04,Z*4.04,j,j);Tt.rotateX(-r/2);let dn=Tt.attributes.position;for(let Oe=0;Oe<dn.count;Oe++)dn.setY(Oe,lt[Oe]/(Z>2?4e3:32e3));if(Tt.computeVertexNormals(),Z===2){let Oe=Tt.index.array,xt=[];for(let $e=0;$e<j;$e++)for(let ht=0;ht<j;ht++){if(Nt.has(A+Math.floor(ht/(j/4))/2+","+(F+Math.floor($e/(j/4))/2)))continue;let ut=6*(ht+$e*j);for(let Ft=0;Ft<6;Ft++)xt.push(Oe[ut+Ft])}Tt.setIndex(xt)}let An=new en(Tt,Uf(Ae,!1,{polygonOffset:!0,polygonOffsetFactor:.01,polygonOffsetUnits:6}));An.position.set((A+Z/2-4)*4.04,0,(F+Z/2-4)*4.04),Ct.add(An),An.receiveShadow=Z===.5,Z<=2&&os.push({x:A*4040,z:F*4040,n:Z*4040,r:j,heights:lt})}let et,Ht,Gn=0,jt=0,Zn=1,yt=26.21875,qt=!1,yn=A=>Math.atan2(Math.sin(A),Math.cos(A));function ln(){let[A,F]=O,Z=Ee(A),j=Ee(F),ue=j.clone().sub(Z),ye=W?Math.atan2(ue.x,ue.z):Math.atan2(ue.z,-ue.x);L==="overview"&&(ye=W?-.28:1.03);let De=W?1.15:.84,Le=Math.sin(ye),Ae=Math.cos(ye),ke=1/0,Ze=-1/0,lt=1/0,Tt=-1/0;for(let ut=xe(A);ut<=Math.min(X.length-1,xe(F)+1);ut++){let{x:Ft,z:It}=X[ut],Ot=Ft*Ae-It*Le,bt=Ft*Le+It*Ae;ke=Math.min(ke,Ot),Ze=Math.max(Ze,Ot),lt=Math.min(lt,bt),Tt=Math.max(Tt,bt)}let dn=(ke+Ze)/2,An=(lt+Tt)/2,Oe=new Je(dn*Ae+An*Le,(Z.y+j.y)/2,An*Ae-dn*Le),xt=W?q-60:q-200,$e=Ie,ht=.72;for(let ut=xe(A);ut<=Math.min(X.length-1,xe(F)+1);ut++){let{x:Ft,y:It,z:Ot}=X[ut].clone().sub(Oe),bt=Ft*Le+Ot*Ae,Yt=bt*Math.cos(De)+It*Math.sin(De);ht=Math.max(ht,Yt+Math.max(Math.abs(Ft*Ae-Ot*Le)/Math.max(xt,160),Math.abs(bt*Math.sin(De)-It*Math.cos(De))/Math.max($e,140))*J/Math.tan(43*r/360))}Ht={center:Oe,yaw:ye,pitch:De,dist:ht*1.04}}function hn(A){let F=new Je;for(let Z=-5;Z<=5;Z++)F.addScaledVector(Ee(A+Z*.007),(6-Math.abs(Z))/36);return F}function ls(){let A=hn(T+.071).sub(hn(T-.054));Ht={center:wi?fs(T):Ee(T),yaw:Math.atan2(-A.x,-A.z),pitch:W?.281:.26,dist:W?.107:.097}}function fi(){R=!0,q=innerWidth,J=innerHeight,W=q<=790&&J>550,fe=Math.min(devicePixelRatio,2),Vn.setPixelRatio(Math.min(fe,1.65,Math.sqrt((W?89e4:2e6)/(q*J)))),Vn.setSize(q,J,!1);for(let A of[le,ge])A.width=A.clientWidth*fe,A.height=A.clientHeight*fe,A.getContext("2d").setTransform(fe,0,0,fe,0,0);_e(),rn.aspect=q/J,rn.updateProjectionMatrix(),hs()}function Gf(){let A=document.querySelector("footer").getBoundingClientRect();if(document.body.style.setProperty("--cardTop",J-A.top+"px"),Qe){ae=0,Ie=J*.85;return}let F=i("goal").getBoundingClientRect().bottom+(W?47:34),Z=A.top-24;ae=(F+Z)/J-1,Ie=Z-F}function hs(){Gf(),L==="fly"?ls():ln(),H=!0}function Ea(){Gn=jt=0,Zn=1,hs()}function Hi(){U=!1,H=!0}function Lc(){Hi(),T=0,L="overview",B=-1,O=[0,26.21875],yt=26.21875,Ea()}function oh(A,F,Z){Hi(),L="section",O=[A,F],B=Z,T=A,yt=F,Ea()}let ch=A=>A<8?0:A<17?1:A<22?2:3,Uc=A=>oh(Q[A],Q[A+1],A),Nc=A=>oh(A,Math.min(A+1,26.21875),-1);function lh(A=!1){!A&&L!=="fly"&&(O=[0,26.21875],yt=26.21875),T>=yt-1e-4&&(T=O[0]);let F=L!=="fly";L="fly",U=!0,Fs=F?1.25:0,F?Ea():hs()}function Ns(A){ds=0;let F=L!=="fly";Hi(),T=n(A,0,26.21875),yt=26.21875,O=[0,26.21875],L="fly",B=-1,F?Ea():ls(),et=null,Fs=0,k(),H=!0}i("exit").onclick=A=>{A.preventDefault(),location.replace(i("exit").href)},i("overview").onclick=()=>L==="overview"?vt():Lc(),i("play").onclick=()=>U?Hi():lh(L==="section");function hh(A){if(L==="section")return B>=0?Uc((B+A+4)%4):Nc((O[0]+A+27)%27);Ns(A<0?Math.ceil(T-1e-5)-1:Math.floor(T+1e-5)+1)}i("prev").onclick=()=>hh(-1),i("next").onclick=()=>hh(1),i("north").onclick=()=>{Gn=-Ht.yaw,H=!0};function Ca(A){Zn=n(Zn*A,L==="fly"?.32:.22,Math.max(1,Math.min(4,34/Ht.dist))),H=!0}i("plus").onclick=()=>Ca(.72),i("minus").onclick=()=>Ca(1.39),le.onwheel=A=>{A.preventDefault(),Ca(Math.exp(n(A.deltaY*.002,-.3,.3)))};let Hf=0,Fc=0;function Oc(A){Hf=A.pointerId,Fc=performance.now();let F=ge.getBoundingClientRect(),Z=(A.clientX-F.left)*Ke/F.width,j=(A.clientY-F.top)*N/F.height,ue=Te.find(ye=>Math.abs(pe(ye)-Z)<(j>N-18?16:0));Ns(ue??(Z-6)/(Ke-12)*26.21875)}ge.onpointerdown=A=>{ge.setPointerCapture(A.pointerId),Oc(A)},ge.onpointermove=A=>{ge.hasPointerCapture(A.pointerId)&&Oc(A)},ge.onpointercancel=()=>{Fc=0,H=!0},ge.onpointerup=A=>{ge.hasPointerCapture(A.pointerId)&&Oc(A),Fc=0,H=!0},window.onkeydown=A=>{if(!(ee.open||A.target.tagName==="SELECT")){if(A.target===ge){let F={Home:0,End:26.21875,ArrowRight:T+.1,ArrowUp:T+.1,ArrowLeft:T-.1,ArrowDown:T-.1,PageUp:T+1,PageDown:T-1};if(A.key in F){A.preventDefault(),Ns(F[A.key]);return}}if(A.key==="Escape"&&Qe){Mt(!1);return}A.code==="Space"&&(Qe||A.target.tagName!=="BUTTON")&&(A.preventDefault(),i("play").click()),A.key==="ArrowLeft"&&i("prev").click(),A.key==="ArrowRight"&&i("next").click(),A.key==="Escape"&&Lc()}};let di=new Map,Ra=0,uh=()=>{let[A,F]=di.values();return Math.hypot(A.clientX-F.clientX,A.clientY-F.clientY)};le.onpointerdown=A=>{le.setPointerCapture(A.pointerId),di.set(A.pointerId,A),Ra=di.size>1?100:0},le.onpointermove=A=>{if(!di.has(A.pointerId))return;let F=di.get(A.pointerId),Z=A.clientX-F.clientX,j=A.clientY-F.clientY;if(Ra+=Math.abs(Z)+Math.abs(j),di.size===2){let ue=uh();di.set(A.pointerId,A),Ca(ue/Math.max(1,uh()))}else Ra>4&&(Gn-=Z*.006,jt=n(jt+j*.005,-.49,.82),H=!0);di.set(A.pointerId,A)},le.onpointercancel=A=>di.delete(A.pointerId),le.onpointerup=A=>{if(di.delete(A.pointerId),Ra>6)return;if(Qe){i("play").click();return}let F=30,Z=-1;if(ie.forEach(({x:ue,y:ye,z:De},Le)=>{let Ae=Math.hypot(ue-A.clientX,ye-A.clientY);De<1&&De>-1&&Ae<F&&(F=Ae,Z=Le)}),Z<0)return;let j=u[Z][0];if(L==="overview"){let ue=new Set;ie.forEach((ye,De)=>{Math.hypot(ye.x-A.clientX,ye.y-A.clientY)<F+4&&ue.add(ch(u[De][0]))}),ue.size>1?vt([...ue]):Uc(ch(j))}else L==="section"?Nc(Math.floor(j)):Ns(j)};function us(A){return A.project(rn),A.x=(A.x+1)*q/2,A.y=(1-A.y)*J/2,A}let wi;function fh(){let A=[{mi:0,world:X[0]}];for(let F=1;F<X.length-1;F++){let Z=u[F-1][0],j=u[F][0],ue=u[F+1][0],ye=Math.min(.0042,(j-Z)*.49,(ue-j)*.49);if(ye<=0)continue;let De=Ee(j-ye),Le=X[F],Ae=Ee(j+ye);if(De.clone().add(Ae).addScaledVector(Le,-2).length()<15e-5){A.push({mi:j,world:Le});continue}for(let Ze=0;Ze<=8;Ze++){let lt=Ze/8;A.push({mi:j+ye*(2*lt-1),world:De.clone().multiplyScalar((1-lt)**2).addScaledVector(Le,2*lt*(1-lt)).addScaledVector(Ae,lt*lt)})}}return A.push({mi:26.21875,world:X[X.length-1]}),A}function Bc(A){let F=0,Z=wi.length-1;for(;Z>F+1;){let j=F+Z>>1;wi[j].mi>A?Z=j:F=j}return F}function fs(A){A=n(A,0,26.21875);let F=Bc(A),Z=wi[F],j=wi[F+1];return Z.world.clone().lerp(j.world,(A-Z.mi)/Math.max(1e-8,j.mi-Z.mi))}function Wf(){if(me.clearRect(0,0,q,J),Qe)return;let A=L==="fly",F=n(et.dist*1.85,.15,.81),Z=new Path2D,j=new Path2D,ue=!1;for(let Oe=0;Oe<X.length;Oe++){let xt=u[Oe][0];if(A&&Math.abs(xt-T)>F){ie[Oe].z=2;continue}let{x:$e,y:ht,z:ut}=us(ie[Oe].copy(X[Oe]));if(!A){if(ut>=1||ut<=-1||$e<-1800||$e>q+1800||ht<-1800||ht>J+1800){ue=!1;continue}ue?Z.lineTo($e,ht):Z.moveTo($e,ht),ue=!0}}me.save(),me.lineJoin=me.lineCap="round";function ye(Oe,xt,$e){me.lineWidth=$e,me.strokeStyle=xt,me.stroke(Oe)}function De(Oe,xt){me.fillStyle=xt,me.fill(Oe)}function Le(Oe,xt,$e,ht){let ut=new Path2D;return ut.arc(Oe,xt,$e,0,2*r),De(ut,ht),ut}function Ae(Oe,xt,...$e){let ht=me.createLinearGradient(0,Oe,0,xt);return $e.forEach((ut,Ft)=>ht.addColorStop(Ft/($e.length-1),ut)),ht}function ke(Oe=0,xt=0){me.shadowColor="#04152973",me.shadowBlur=Oe*fe,me.shadowOffsetY=xt*fe}let Ze=[],lt;if(A){let xt=function($e,ht,ut){let Ft=(W?3.15:3.9)*(ut?1:.69),It=Bc($e)+1,Ot=Bc(ht),bt=[];function Yt(){if(bt.length<2){bt.length=0;return}for(let Wt=0;Wt<bt.length;Wt++){let At=bt[Wt],pn=bt[Wt-1]||At,Qt=bt[Wt+1]||At,Jn=Math.atan2(Qt.y-pn.y,Qt.x-pn.x);At.nx=-Math.sin(Jn),At.ny=Math.cos(Jn)}let $t=(Wt,At)=>{let pn=new Path2D;for(let Qt of bt)pn.lineTo(Qt.x+Qt.nx*Qt.k*Wt,Qt.y+Qt.ny*Qt.k*Wt);for(let Qt=bt.length-1;Qt>=0;Qt--){let Jn=bt[Qt];pn.lineTo(Jn.x-Jn.nx*Jn.k*Wt,Jn.y-Jn.ny*Jn.k*Wt)}pn.closePath(),De(pn,At)};$t(Ft+2.25,"#05183b96"),$t(Ft+1.32,ut?"#f2fbff":"#e5f2ffcd"),$t(Ft,ut?Ae(lt.y-J*.28,lt.y+J*.26,"#51cbff","#1774ff","#1553e8"):"#6387a9"),bt.length=0}let Ia=($t,Wt)=>{let At=Oe($t),pn=n((F-Math.abs(Wt-T))/(F*.42),0,1);At.k*=pn*pn*(3-2*pn);let Qt=bt[bt.length-1];(!Qt||Math.hypot(At.x-Qt.x,At.y-Qt.y)>.15)&&bt.push(At)},pi,Zt,Hn=-rn.near,$n=($t,Wt)=>{let At=$t.clone().applyMatrix4(rn.matrixWorldInverse);if(pi&&At.z<Hn!=pi.z<Hn){let pn=(Hn-pi.z)/(At.z-pi.z);Ia(pi.lerp(At,pn),s(Zt,Wt,pn)),At.z>=Hn&&Yt()}pi=At,Zt=Wt,At.z<Hn&&Ia(At.clone(),Wt)};$n(fs($e),$e);for(let $t=It;$t<=Ot;$t++)$n(wi[$t].world,wi[$t].mi);$n(fs(ht),ht),Yt()};wi??=fh(),lt=us(fs(T));let Oe=$e=>{let ht=-$e.z;$e.applyMatrix4(rn.projectionMatrix),$e.x=($e.x+1)*q/2,$e.y=(1-$e.y)*J/2;let ut=n(et.dist/ht,.038,2.7);return{x:$e.x,y:$e.y,k:Math.pow(ut,.78)}};T>0&&xt(Math.max(0,T-F),T,!1),T<26.21875&&xt(T,Math.min(26.21875,T+F),!0),me.globalCompositeOperation="destination-in",me.fillStyle=Ae(lt.y-J*.37,lt.y-J*.015,"#0000","#0007","#000f","#000f"),me.fillRect(0,0,q,J),me.globalCompositeOperation="source-over",Ze.push([lt.x,lt.y,25,25])}else{let Oe=W?3.6:4.35;if(L==="section"){let[$e,ht]=O,ut=us(Ee($e)),Ft=us(Ee(ht));ue=!1;let It=({x:Ot,y:bt,z:Yt})=>{if(Yt<=-1||Yt>=1){ue=!1;return}ue?j.lineTo(Ot,bt):j.moveTo(Ot,bt),ue=!0};It(ut);for(let Ot=xe($e)+1;Ot<=xe(ht);Ot++)It(ie[Ot]);It(Ft),ye(Z,"#132d47a0",Oe+1.4),ye(Z,"#e2eeffc9",Oe-.8)}let xt=L==="section"?j:Z;ke(4,1.5),ye(xt,"#082863c0",Oe+3.8),ke(),ye(xt,"#f7fcff",Oe+2.5),ye(xt,"#176df6",Oe)}let Tt=document.querySelector("footer").getBoundingClientRect().top,dn=i("tools").getBoundingClientRect();function An(Oe,xt,$e=!1){if(A&&Math.abs(Oe-T)>F*.85)return;let{x:ht,y:ut,z:Ft}=us(A?fs(Oe):Ee(Oe));if(Ft>=1||Ft<=-1||ut>Tt+10)return;let It=$e?Oe===0?32:36:12;if(ht<0||ht>q||ut<0)return;let Ot,bt,Yt=1/0,Ia=$e?A?[[0,-48]]:[[0,-30],[0,30],[44,-23],[-44,-23],[44,23],[-44,23]]:[[0,0]];for(let[Zt,Hn]of Ia){let $n=ht+Zt,$t=ut+Hn;if($n<It+3||$n>q-It-3||$t<75||$t>Tt-15||$t<dn.bottom+16&&$t>dn.top-16&&$n>=dn.left-It-4&&$n<=dn.right+It+4||Ze.some(([At,pn,Qt,Jn])=>Math.abs(At-$n)<Qt+It+6&&Math.abs(pn-$t)<Jn+17))continue;let Wt=0;if($e&&!A)for(let At of ie)At.z<1&&At.z>-1&&Math.abs(At.x-$n)<It+6&&Math.abs(At.y-$t)<19&&Wt++;if(Wt<Yt&&(Yt=Wt,Ot=$n,bt=$t),Wt===0)break}if(!isFinite(Yt))return;if(Ze.push([Ot,bt,It,12]),me.save(),me.translate(Ot,bt),$e){let Zt=new Path2D;Zt.moveTo(0,0),Zt.lineTo(ht-Ot,ut-bt),ye(Zt,"#14213ace",3.8),ye(Zt,"#fff",2),(!A||Math.hypot(lt.x-ht,lt.y-ut)>20)&&Le(ht-Ot,ut-bt,4,"white")}let pi=new Path2D;if(pi.roundRect(-It,-12,2*It,24,$e?8:12),ke(5,2),De(pi,Ae(-12,12,"#28333e","#111922")),ke(),ye(pi,"#ffffffdf",1.35),$e)if(Oe===0){let Zt=new Path2D;Zt.moveTo(-22,-5),Zt.lineTo(-14,0),Zt.lineTo(-22,5),Zt.closePath(),De(Zt,"#73c4ff")}else{me.fillStyle="#fff";for(let Zt=0;Zt<4;Zt++)for(let Hn=0;Hn<3;Hn++)(Zt+Hn)%2===0&&me.fillRect(-26+Zt*3,-4.5+Hn*3,3,3)}me.fillStyle="white",me.textAlign="center",me.textBaseline="middle",me.font=$e?"650 12px system-ui, sans-serif":"650 11px system-ui, sans-serif",me.fillText(xt,$e?8:0,.35),me.restore()}if(An(0,"Start",!0),An(26.21875,"Finish",!0),L==="overview")for(let Oe of[5,15,20,10,25])An(Oe,Oe);else for(let Oe=1;Oe<=26;Oe++)(A||Oe>=O[0]&&Oe<=O[1])&&An(Oe,Oe);if(A&&lt.z<1&&lt.z>-1){let Oe=us(fs(T-.0018)),xt=us(fs(T+.0035));me.save(),me.translate(lt.x,lt.y);let $e=W?.93:1;me.scale($e,$e),Le(0,0,24,"#126fff35"),ke(6,2.5),Le(0,0,16.1,Ae(-16,16,"#ffffff","#ebf4ff")),ke();let ht=me.createRadialGradient(-4,-11,1,0,2,16);ht.addColorStop(0,"#55b6ff"),ht.addColorStop(.65,"#1780ff"),ht.addColorStop(1,"#0754e0"),Le(0,0,13.35,ht),me.rotate(Math.atan2(xt.y-Oe.y,xt.x-Oe.x)+r/2);let ut=new Path2D("M -.9 -8.1 Q 0 -9.9 .9 -8.1 L 7.25 5.7 Q 7.85 7.2 6.3 6.65 L .75 4.05 Q 0 3.75 -.75 4.05 L -6.3 6.65 Q -7.85 7.2 -7.25 5.7 Z");De(ut,"#fff"),me.restore()}me.restore(),i("north").firstChild.style.transform="rotate("+-et.yaw+"rad)"}let dh=0,Fs=0,ph=0,ds=0;function Xf(A,F,Z,j){let ue=0,ye=(A.x+16.16)*1e3,De=(A.z+16.16)*1e3;for(let Le of[0,.17,.33,.5,.71]){let Ae=s(ye,(F.x+16.16)*1e3,Le),ke=s(De,(F.z+16.16)*1e3,Le),Ze=Y(Ae,ke)+.0055*(1-Le);ue=Math.max(ue,(Ze-s(A.y,F.y,Le))/(1-Le))}for(let Le of[-1,0,1])for(let Ae of[-1,0,1]){let ke=cs.get(Math.floor(ye/ui)+Le+":"+(Math.floor(De/ui)+Ae));if(ke)for(let Ze of ke.b){if(!Ze.extent){let ut=1/0,Ft=-1/0,It=1/0,Ot=-1/0,bt=0;for(let Yt=1;Yt<Ze.length;Yt+=2)ut=Math.min(ut,Ze[Yt]),Ft=Math.max(Ft,Ze[Yt]),It=Math.min(It,Ze[Yt+1]),Ot=Math.max(Ot,Ze[Yt+1]),bt+=Y(Ze[Yt],Ze[Yt+1]);Ze.extent=[ut,Ft,It,Ot,bt*2/(Ze.length-1)+Ze[0]*.001075+.004]}let[lt,Tt,dn,An,Oe]=Ze.extent;if(Oe<A.y)continue;let xt=Math.max(0,lt-ye,ye-Tt),$e=Math.max(0,dn-De,De-An),ht=1-ts.smoothstep(Math.sqrt(xt*xt+$e*$e),1,24);ue=Math.max(ue,(Oe-A.y)*ht)}}return ds=j?ue:s(ds,ue,1-Math.exp(-Z*(ue>ds?15:5))),A.y+=ds,Math.abs(ds-ue)}function mh(A){requestAnimationFrame(mh);let F=Math.min(.05,(A-dh)/1e3);if(dh=A,U&&kf(F),!qt||!U&&!H)return;U&&Fs>0?Fs-=F:U&&i("loading").hidden&&(T=Math.min(yt,T+F*26.21875/600*Number(i("speed").value)),T>=yt&&Hi(),ls());let Z=L==="fly",j={...Ht,yaw:Ht.yaw+Gn,pitch:n(Ht.pitch+jt,.185,1.55),dist:Ht.dist*Zn,ox:0,oy:ae+(Z?Qe?.108:.16:0)},ue=!et;et||(et={...j,center:j.center.clone()});let ye=1-Math.exp(-F*7);Z&&Fs<=0?et.center.copy(j.center):et.center.lerp(j.center,ye),et.yaw+=yn(j.yaw-et.yaw)*(U&&Fs<=0?1-Math.exp(-F*4.3):ye);let De=et.center.distanceTo(j.center)+Math.abs(yn(j.yaw-et.yaw));for(let Tt of["pitch","dist","ox","oy"])et[Tt]=s(et[Tt],j[Tt],ye),De+=Math.abs(j[Tt]-et[Tt]);let{yaw:Le,pitch:Ae,dist:ke,center:Ze}=et;rn.position.setFromSphericalCoords(ke,r/2-Ae,Le).add(Ze),Z&&ke<.45?De+=Xf(rn.position,Ze,F,ue):ds=0,rn.lookAt(Ze),rn.updateMatrixWorld(),rn.projectionMatrix.elements[8]=-et.ox,rn.projectionMatrix.elements[9]=et.oy,Ct.fog.near=ke*.66,Ct.fog.far=ke*2.7+1.71,Dc();let lt=Ut(Ze,ke);if(lt&&!i("loading").hidden){H=!0;return}Aa(ke),Wf(),(ce!==T&&(!U||A-ph>45)||Ge!==L+U+y+B||R)&&(ph=A,k(),ce=T,Ge=L+U+y+B,R=!1),H=lt||De>25e-6,!lt&&!i("loading").hidden&&(i("loading").hidden=!0)}document.addEventListener("visibilitychange",()=>{document.hidden&&Hi()}),window.onresize=fi,Ne(),fi(),new ResizeObserver(()=>{qt&&hs()}).observe(document.querySelector("footer")),Promise.all([...f.map(Rt),Ma]).then(()=>{f=null,mt.clear(),Pc(),it(),Aa.relief(os),qt=!0,wi=fh();let A=Number(new URLSearchParams(location.hash.slice(1)).get("mi")??0);Ns(isFinite(A)?A:26.013),requestAnimationFrame(mh)}).catch(()=>{i("loading").textContent="Terrain could not load. Reload to retry."})})().catch(i=>{let e=document.getElementById("loading");e&&(e.hidden=!1,e.textContent="Map unavailable. Reload to retry."),console.error(i)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
