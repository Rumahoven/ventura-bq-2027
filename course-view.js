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
(()=>{var ru=0,Pl=1,au=2;var fa=1,ou=2,Ti=3,Bi=0,Dn=1,Bt=2,Ai=0,Ss=1,Dl=2,Ll=3,Ul=4,cu=5,ns=100,lu=101,hu=102,uu=103,fu=104,du=200,pu=201,mu=202,xu=203,uo=204,fo=205,gu=206,vu=207,_u=208,yu=209,bu=210,Mu=211,Su=212,wu=213,Tu=214,Uo=0,No=1,Fo=2,ws=3,Oo=4,Bo=5,zo=6,ko=7,Vo=0,Au=1,Eu=2,Wi=0,Cu=1,Ru=2,Iu=3,Pu=4,Du=5,Lu=6,Uu=7;var Nl=300,Is=301,Ps=302,gr=303,Go=304,da=306,Kn=1e3,Mi=1001,po=1002,Un=1003,Nu=1004;var pa=1005;var wt=1006,Ho=1007;var vn=1008;var Xn=1009,Fl=1010,Ol=1011,vr=1012,Wo=1013,Ei=1014,fi=1015,ei=1016,Xo=1017,qo=1018,_r=1020,Bl=35902,zl=35899,kl=1021,Vl=1022,Bn=1023,or=1026,yr=1027,qn=1028,Yo=1029,Zo=1030,$o=1031;var Jo=1033,ma=33776,xa=33777,ga=33778,va=33779,jo=35840,Ko=35841,Qo=35842,ec=35843,tc=36196,nc=37492,ic=37496,sc=37808,rc=37809,ac=37810,oc=37811,cc=37812,lc=37813,hc=37814,uc=37815,fc=37816,dc=37817,pc=37818,mc=37819,xc=37820,gc=37821,vc=36492,_c=36494,yc=36495,bc=36283,Mc=36284,Sc=36285,wc=36286;var Hr=2300,mo=2301,ho=2302,yl=2400,bl=2401,Ml=2402;var Fu=3200,Tc=3201;var Ac=0,Ou=1,Yn="",bn="srgb",zi="srgb-linear",Wr="linear",Rt="srgb";var Ms=7680;var Sl=519,Bu=512,zu=513,ku=514,Gl=515,Vu=516,Gu=517,Hu=518,Wu=519,wl=35044,Hl=35048;var Wl="300 es",li=2e3,Xr=2001;function Xl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function qr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Xu(){let i=qr("canvas");return i.style.display="block",i}var Uh={},cr=null;function ql(...i){let e="THREE."+i.shift();cr?cr("log",e,...i):console.log(e,...i)}function ot(...i){let e="THREE."+i.shift();cr?cr("warn",e,...i):console.warn(e,...i)}function dt(...i){let e="THREE."+i.shift();cr?cr("error",e,...i):console.error(e,...i)}function lr(...i){let e=i.join(" ");e in Uh||(Uh[e]=!0,ot(...i))}function qu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var ki=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Nh=1234567,Vr=Math.PI/180,hr=180/Math.PI;function br(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]+"-"+Sn[e&255]+Sn[e>>8&255]+"-"+Sn[e>>16&15|64]+Sn[e>>24&255]+"-"+Sn[t&63|128]+Sn[t>>8&255]+"-"+Sn[t>>16&255]+Sn[t>>24&255]+Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]).toLowerCase()}function pt(i,e,t){return Math.max(e,Math.min(t,i))}function Yl(i,e){return(i%e+e)%e}function Cd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Rd(i,e,t){return i!==e?(t-i)/(e-i):0}function Gr(i,e,t){return(1-t)*i+t*e}function Id(i,e,t,n){return Gr(i,e,1-Math.exp(-t*n))}function Pd(i,e=1){return e-Math.abs(Yl(i,e*2)-e)}function Dd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Ld(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Ud(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Nd(i,e){return i+Math.random()*(e-i)}function Fd(i){return i*(.5-Math.random())}function Od(i){i!==void 0&&(Nh=i);let e=Nh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Bd(i){return i*Vr}function zd(i){return i*hr}function kd(i){return(i&i-1)===0&&i!==0}function Vd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Gd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Hd(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),f=r((e-n)/2),u=a((e-n)/2),d=r((n-e)/2),m=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*f,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*f,o*c);break;case"ZXZ":i.set(l*f,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*m,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*m,o*c);break;case"ZYZ":i.set(l*m,l*d,o*h,o*c);break;default:ot("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function rr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function In(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var di={DEG2RAD:Vr,RAD2DEG:hr,generateUUID:br,clamp:pt,euclideanModulo:Yl,mapLinear:Cd,inverseLerp:Rd,lerp:Gr,damp:Id,pingpong:Pd,smoothstep:Dd,smootherstep:Ld,randInt:Ud,randFloat:Nd,randFloatSpread:Fd,seededRandom:Od,degToRad:Bd,radToDeg:zd,isPowerOfTwo:kd,ceilPowerOfTwo:Vd,floorPowerOfTwo:Gd,setQuaternionFromProperEuler:Hd,normalize:In,denormalize:rr},ct=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Vi=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],d=r[a+1],m=r[a+2],y=r[a+3];if(o<=0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f;return}if(o>=1){e[t+0]=u,e[t+1]=d,e[t+2]=m,e[t+3]=y;return}if(f!==y||l!==u||c!==d||h!==m){let x=l*u+c*d+h*m+f*y;x<0&&(u=-u,d=-d,m=-m,y=-y,x=-x);let p=1-o;if(x<.9995){let b=Math.acos(x),_=Math.sin(b);p=Math.sin(p*b)/_,o=Math.sin(o*b)/_,l=l*p+u*o,c=c*p+d*o,h=h*p+m*o,f=f*p+y*o}else{l=l*p+u*o,c=c*p+d*o,h=h*p+m*o,f=f*p+y*o;let b=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=b,c*=b,h*=b,f*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],m=r[a+3];return e[t]=o*m+h*f+l*d-c*u,e[t+1]=l*m+h*u+c*f-o*d,e[t+2]=c*m+h*d+o*u-l*f,e[t+3]=h*m-o*f-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),d=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"YXZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"ZXY":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"ZYX":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"YZX":this._x=u*h*f+c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f-u*d*m;break;case"XZY":this._x=u*h*f-c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f+u*d*m;break;default:ot("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Y=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Kc.copy(this).projectOnVector(e),this.sub(Kc)}reflect(e){return this.sub(Kc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Kc=new Y,Fh=new Vi,ut=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],m=n[8],y=s[0],x=s[3],p=s[6],b=s[1],_=s[4],g=s[7],w=s[2],S=s[5],E=s[8];return r[0]=a*y+o*b+l*w,r[3]=a*x+o*_+l*S,r[6]=a*p+o*g+l*E,r[1]=c*y+h*b+f*w,r[4]=c*x+h*_+f*S,r[7]=c*p+h*g+f*E,r[2]=u*y+d*b+m*w,r[5]=u*x+d*_+m*S,r[8]=u*p+d*g+m*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,m=t*f+n*u+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return e[0]=f*y,e[1]=(s*c-h*n)*y,e[2]=(o*n-s*a)*y,e[3]=u*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=d*y,e[7]=(n*l-c*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Qc.makeScale(e,t)),this}rotate(e){return this.premultiply(Qc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Qc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Qc=new ut,Oh=new ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bh=new ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Wd(){let i={enabled:!0,workingColorSpace:zi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Rt&&(s.r=Oi(s.r),s.g=Oi(s.g),s.b=Oi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Rt&&(s.r=ar(s.r),s.g=ar(s.g),s.b=ar(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Yn?Wr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return lr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return lr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[zi]:{primaries:e,whitePoint:n,transfer:Wr,toXYZ:Oh,fromXYZ:Bh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:bn},outputColorSpaceConfig:{drawingBufferColorSpace:bn}},[bn]:{primaries:e,whitePoint:n,transfer:Rt,toXYZ:Oh,fromXYZ:Bh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:bn}}}),i}var Mt=Wd();function Oi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ar(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var qs,xo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{qs===void 0&&(qs=qr("canvas")),qs.width=e.width,qs.height=e.height;let s=qs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=qs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=qr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Oi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Oi(t[n]/255)*255):t[n]=Oi(t[n]);return{data:t,width:e.width,height:e.height}}else return ot("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Xd=0,ur=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=br(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(el(s[a].image)):r.push(el(s[a]))}else r=el(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function el(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ot("Texture: Unable to serialize Texture."),{})}var qd=0,tl=new Y,cn=class i extends ki{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Mi,s=Mi,r=wt,a=vn,o=Bn,l=Xn,c=i.DEFAULT_ANISOTROPY,h=Yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=br(),this.name="",this.source=new ur(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ut,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(tl).x}get height(){return this.source.getSize(tl).y}get depth(){return this.source.getSize(tl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ot(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ot(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Nl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Kn:e.x=e.x-Math.floor(e.x);break;case Mi:e.x=e.x<0?0:1;break;case po:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Kn:e.y=e.y-Math.floor(e.y);break;case Mi:e.y=e.y<0?0:1;break;case po:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=Nl;cn.DEFAULT_ANISOTROPY=1;var Yt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],m=l[9],y=l[2],x=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-y)<.01&&Math.abs(m-x)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+y)<.1&&Math.abs(m+x)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,g=(d+1)/2,w=(p+1)/2,S=(h+u)/4,E=(f+y)/4,T=(m+x)/4;return _>g&&_>w?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=S/n,r=E/n):g>w?g<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(g),n=S/s,r=T/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=E/r,s=T/r),this.set(n,s,r,t),this}let b=Math.sqrt((x-m)*(x-m)+(f-y)*(f-y)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(x-m)/b,this.y=(f-y)/b,this.z=(u-h)/b,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},go=class extends ki{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Yt(0,0,e,t),this.scissorTest=!1,this.viewport=new Yt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new cn(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:wt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ur(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hn=class extends go{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ts=class extends cn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Un,this.minFilter=Un,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var vo=class extends cn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Un,this.minFilter=Un,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Si=class{constructor(e=new Y(1/0,1/0,1/0),t=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ai):ai.fromBufferAttribute(r,a),ai.applyMatrix4(e.matrixWorld),this.expandByPoint(ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ha.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ha.copy(n.boundingBox)),Ha.applyMatrix4(e.matrixWorld),this.union(Ha)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ai),ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ur),Wa.subVectors(this.max,Ur),Ys.subVectors(e.a,Ur),Zs.subVectors(e.b,Ur),$s.subVectors(e.c,Ur),$i.subVectors(Zs,Ys),Ji.subVectors($s,Zs),vs.subVectors(Ys,$s);let t=[0,-$i.z,$i.y,0,-Ji.z,Ji.y,0,-vs.z,vs.y,$i.z,0,-$i.x,Ji.z,0,-Ji.x,vs.z,0,-vs.x,-$i.y,$i.x,0,-Ji.y,Ji.x,0,-vs.y,vs.x,0];return!nl(t,Ys,Zs,$s,Wa)||(t=[1,0,0,0,1,0,0,0,1],!nl(t,Ys,Zs,$s,Wa))?!1:(Xa.crossVectors($i,Ji),t=[Xa.x,Xa.y,Xa.z],nl(t,Ys,Zs,$s,Wa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Pi=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],ai=new Y,Ha=new Si,Ys=new Y,Zs=new Y,$s=new Y,$i=new Y,Ji=new Y,vs=new Y,Ur=new Y,Wa=new Y,Xa=new Y,_s=new Y;function nl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){_s.fromArray(i,r);let o=s.x*Math.abs(_s.x)+s.y*Math.abs(_s.y)+s.z*Math.abs(_s.z),l=e.dot(_s),c=t.dot(_s),h=n.dot(_s);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Yd=new Si,Nr=new Y,il=new Y,wi=class{constructor(e=new Y,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Yd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Nr.subVectors(e,this.center);let t=Nr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Nr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(il.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Nr.copy(e.center).add(il)),this.expandByPoint(Nr.copy(e.center).sub(il))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Di=new Y,sl=new Y,qa=new Y,ji=new Y,rl=new Y,Ya=new Y,al=new Y,_o=class{constructor(e=new Y,t=new Y(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Di.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Di.copy(this.origin).addScaledVector(this.direction,t),Di.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){sl.copy(e).add(t).multiplyScalar(.5),qa.copy(t).sub(e).normalize(),ji.copy(this.origin).sub(sl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(qa),o=ji.dot(this.direction),l=-ji.dot(qa),c=ji.lengthSq(),h=Math.abs(1-a*a),f,u,d,m;if(h>0)if(f=a*l-o,u=a*o-l,m=r*h,f>=0)if(u>=-m)if(u<=m){let y=1/h;f*=y,u*=y,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-m?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=m?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(sl).addScaledVector(qa,u),d}intersectSphere(e,t){Di.subVectors(e.center,this.origin);let n=Di.dot(this.direction),s=Di.dot(Di)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Di)!==null}intersectTriangle(e,t,n,s,r){rl.subVectors(t,e),Ya.subVectors(n,e),al.crossVectors(rl,Ya);let a=this.direction.dot(al),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ji.subVectors(this.origin,e);let l=o*this.direction.dot(Ya.crossVectors(ji,Ya));if(l<0)return null;let c=o*this.direction.dot(rl.cross(ji));if(c<0||l+c>a)return null;let h=-o*ji.dot(al);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},It=class i{constructor(e,t,n,s,r,a,o,l,c,h,f,u,d,m,y,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,f,u,d,m,y,x)}set(e,t,n,s,r,a,o,l,c,h,f,u,d,m,y,x){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=m,p[11]=y,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Js.setFromMatrixColumn(e,0).length(),r=1/Js.setFromMatrixColumn(e,1).length(),a=1/Js.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=a*h,d=a*f,m=o*h,y=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=d+m*c,t[5]=u-y*c,t[9]=-o*l,t[2]=y-u*c,t[6]=m+d*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,d=l*f,m=c*h,y=c*f;t[0]=u+y*o,t[4]=m*o-d,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=d*o-m,t[6]=y+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,d=l*f,m=c*h,y=c*f;t[0]=u-y*o,t[4]=-a*f,t[8]=m+d*o,t[1]=d+m*o,t[5]=a*h,t[9]=y-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,d=a*f,m=o*h,y=o*f;t[0]=l*h,t[4]=m*c-d,t[8]=u*c+y,t[1]=l*f,t[5]=y*c+u,t[9]=d*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,d=a*c,m=o*l,y=o*c;t[0]=l*h,t[4]=y-u*f,t[8]=m*f+d,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*f+m,t[10]=u-y*f}else if(e.order==="XZY"){let u=a*l,d=a*c,m=o*l,y=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+y,t[5]=a*h,t[9]=d*f-m,t[2]=m*f-d,t[6]=o*h,t[10]=y*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Zd,e,$d)}lookAt(e,t,n){let s=this.elements;return Vn.subVectors(e,t),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),Ki.crossVectors(n,Vn),Ki.lengthSq()===0&&(Math.abs(n.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),Ki.crossVectors(n,Vn)),Ki.normalize(),Za.crossVectors(Vn,Ki),s[0]=Ki.x,s[4]=Za.x,s[8]=Vn.x,s[1]=Ki.y,s[5]=Za.y,s[9]=Vn.y,s[2]=Ki.z,s[6]=Za.z,s[10]=Vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],m=n[2],y=n[6],x=n[10],p=n[14],b=n[3],_=n[7],g=n[11],w=n[15],S=s[0],E=s[4],T=s[8],M=s[12],v=s[1],C=s[5],P=s[9],U=s[13],N=s[2],F=s[6],k=s[10],X=s[14],z=s[3],te=s[7],ne=s[11],ae=s[15];return r[0]=a*S+o*v+l*N+c*z,r[4]=a*E+o*C+l*F+c*te,r[8]=a*T+o*P+l*k+c*ne,r[12]=a*M+o*U+l*X+c*ae,r[1]=h*S+f*v+u*N+d*z,r[5]=h*E+f*C+u*F+d*te,r[9]=h*T+f*P+u*k+d*ne,r[13]=h*M+f*U+u*X+d*ae,r[2]=m*S+y*v+x*N+p*z,r[6]=m*E+y*C+x*F+p*te,r[10]=m*T+y*P+x*k+p*ne,r[14]=m*M+y*U+x*X+p*ae,r[3]=b*S+_*v+g*N+w*z,r[7]=b*E+_*C+g*F+w*te,r[11]=b*T+_*P+g*k+w*ne,r[15]=b*M+_*U+g*X+w*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],d=e[14],m=e[3],y=e[7],x=e[11],p=e[15];return m*(+r*l*f-s*c*f-r*o*u+n*c*u+s*o*d-n*l*d)+y*(+t*l*d-t*c*u+r*a*u-s*a*d+s*c*h-r*l*h)+x*(+t*c*f-t*o*d-r*a*f+n*a*d+r*o*h-n*c*h)+p*(-s*o*h-t*l*f+t*o*u+s*a*f-n*a*u+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],d=e[11],m=e[12],y=e[13],x=e[14],p=e[15],b=f*x*c-y*u*c+y*l*d-o*x*d-f*l*p+o*u*p,_=m*u*c-h*x*c-m*l*d+a*x*d+h*l*p-a*u*p,g=h*y*c-m*f*c+m*o*d-a*y*d-h*o*p+a*f*p,w=m*f*l-h*y*l-m*o*u+a*y*u+h*o*x-a*f*x,S=t*b+n*_+s*g+r*w;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/S;return e[0]=b*E,e[1]=(y*u*r-f*x*r-y*s*d+n*x*d+f*s*p-n*u*p)*E,e[2]=(o*x*r-y*l*r+y*s*c-n*x*c-o*s*p+n*l*p)*E,e[3]=(f*l*r-o*u*r-f*s*c+n*u*c+o*s*d-n*l*d)*E,e[4]=_*E,e[5]=(h*x*r-m*u*r+m*s*d-t*x*d-h*s*p+t*u*p)*E,e[6]=(m*l*r-a*x*r-m*s*c+t*x*c+a*s*p-t*l*p)*E,e[7]=(a*u*r-h*l*r+h*s*c-t*u*c-a*s*d+t*l*d)*E,e[8]=g*E,e[9]=(m*f*r-h*y*r-m*n*d+t*y*d+h*n*p-t*f*p)*E,e[10]=(a*y*r-m*o*r+m*n*c-t*y*c-a*n*p+t*o*p)*E,e[11]=(h*o*r-a*f*r-h*n*c+t*f*c+a*n*d-t*o*d)*E,e[12]=w*E,e[13]=(h*y*s-m*f*s+m*n*u-t*y*u-h*n*x+t*f*x)*E,e[14]=(m*o*s-a*y*s-m*n*l+t*y*l+a*n*x-t*o*x)*E,e[15]=(a*f*s-h*o*s+h*n*l-t*f*l-a*n*u+t*o*u)*E,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,m=r*f,y=a*h,x=a*f,p=o*f,b=l*c,_=l*h,g=l*f,w=n.x,S=n.y,E=n.z;return s[0]=(1-(y+p))*w,s[1]=(d+g)*w,s[2]=(m-_)*w,s[3]=0,s[4]=(d-g)*S,s[5]=(1-(u+p))*S,s[6]=(x+b)*S,s[7]=0,s[8]=(m+_)*E,s[9]=(x-b)*E,s[10]=(1-(u+y))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Js.set(s[0],s[1],s[2]).length(),a=Js.set(s[4],s[5],s[6]).length(),o=Js.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],oi.copy(this);let c=1/r,h=1/a,f=1/o;return oi.elements[0]*=c,oi.elements[1]*=c,oi.elements[2]*=c,oi.elements[4]*=h,oi.elements[5]*=h,oi.elements[6]*=h,oi.elements[8]*=f,oi.elements[9]*=f,oi.elements[10]*=f,t.setFromRotationMatrix(oi),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=li,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),m,y;if(l)m=r/(a-r),y=a*r/(a-r);else if(o===li)m=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Xr)m=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=li,l=!1){let c=this.elements,h=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),d=-(n+s)/(n-s),m,y;if(l)m=1/(a-r),y=a/(a-r);else if(o===li)m=-2/(a-r),y=-(a+r)/(a-r);else if(o===Xr)m=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Js=new Y,oi=new It,Zd=new Y(0,0,0),$d=new Y(1,1,1),Ki=new Y,Za=new Y,Vn=new Y,zh=new It,kh=new Vi,Qn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(pt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-pt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:ot("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return zh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return kh.setFromEuler(this),this.setFromQuaternion(kh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qn.DEFAULT_ORDER="XYZ";var Yr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Jd=0,Vh=new Y,js=new Vi,Li=new It,$a=new Y,Fr=new Y,jd=new Y,Kd=new Vi,Gh=new Y(1,0,0),Hh=new Y(0,1,0),Wh=new Y(0,0,1),Xh={type:"added"},Qd={type:"removed"},Ks={type:"childadded",child:null},ol={type:"childremoved",child:null},Ot=class i extends ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=br(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new Y,t=new Qn,n=new Vi,s=new Y(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new It},normalMatrix:{value:new ut}}),this.matrix=new It,this.matrixWorld=new It,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return js.setFromAxisAngle(e,t),this.quaternion.multiply(js),this}rotateOnWorldAxis(e,t){return js.setFromAxisAngle(e,t),this.quaternion.premultiply(js),this}rotateX(e){return this.rotateOnAxis(Gh,e)}rotateY(e){return this.rotateOnAxis(Hh,e)}rotateZ(e){return this.rotateOnAxis(Wh,e)}translateOnAxis(e,t){return Vh.copy(e).applyQuaternion(this.quaternion),this.position.add(Vh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Gh,e)}translateY(e){return this.translateOnAxis(Hh,e)}translateZ(e){return this.translateOnAxis(Wh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?$a.copy(e):$a.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt(Fr,$a,this.up):Li.lookAt($a,Fr,this.up),this.quaternion.setFromRotationMatrix(Li),s&&(Li.extractRotation(s.matrixWorld),js.setFromRotationMatrix(Li),this.quaternion.premultiply(js.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(dt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Xh),Ks.child=e,this.dispatchEvent(Ks),Ks.child=null):dt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Qd),ol.child=e,this.dispatchEvent(ol),ol.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Li.multiply(e.parent.matrixWorld)),e.applyMatrix4(Li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Xh),Ks.child=e,this.dispatchEvent(Ks),Ks.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,e,jd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,Kd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),d=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Ot.DEFAULT_UP=new Y(0,1,0);Ot.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ci=new Y,Ui=new Y,cl=new Y,Ni=new Y,Qs=new Y,er=new Y,qh=new Y,ll=new Y,hl=new Y,ul=new Y,fl=new Yt,dl=new Yt,pl=new Yt,ts=class i{constructor(e=new Y,t=new Y,n=new Y){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ci.subVectors(e,t),s.cross(ci);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ci.subVectors(s,t),Ui.subVectors(n,t),cl.subVectors(e,t);let a=ci.dot(ci),o=ci.dot(Ui),l=ci.dot(cl),c=Ui.dot(Ui),h=Ui.dot(cl),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,m=(a*h-o*l)*u;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ni.x),l.addScaledVector(a,Ni.y),l.addScaledVector(o,Ni.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return fl.setScalar(0),dl.setScalar(0),pl.setScalar(0),fl.fromBufferAttribute(e,t),dl.fromBufferAttribute(e,n),pl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(fl,r.x),a.addScaledVector(dl,r.y),a.addScaledVector(pl,r.z),a}static isFrontFacing(e,t,n,s){return ci.subVectors(n,t),Ui.subVectors(e,t),ci.cross(Ui).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ci.subVectors(this.c,this.b),Ui.subVectors(this.a,this.b),ci.cross(Ui).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Qs.subVectors(s,n),er.subVectors(r,n),ll.subVectors(e,n);let l=Qs.dot(ll),c=er.dot(ll);if(l<=0&&c<=0)return t.copy(n);hl.subVectors(e,s);let h=Qs.dot(hl),f=er.dot(hl);if(h>=0&&f<=h)return t.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Qs,a);ul.subVectors(e,r);let d=Qs.dot(ul),m=er.dot(ul);if(m>=0&&d<=m)return t.copy(r);let y=d*c-l*m;if(y<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(er,o);let x=h*m-d*f;if(x<=0&&f-h>=0&&d-m>=0)return qh.subVectors(r,s),o=(f-h)/(f-h+(d-m)),t.copy(s).addScaledVector(qh,o);let p=1/(x+y+u);return a=y*p,o=u*p,t.copy(n).addScaledVector(Qs,a).addScaledVector(er,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Yu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qi={h:0,s:0,l:0},Ja={h:0,s:0,l:0};function ml(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var $e=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Mt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Mt.workingColorSpace){if(e=Yl(e,1),t=pt(t,0,1),n=pt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ml(a,r,e+1/3),this.g=ml(a,r,e),this.b=ml(a,r,e-1/3)}return Mt.colorSpaceToWorking(this,s),this}setStyle(e,t=bn){function n(r){r!==void 0&&parseFloat(r)<1&&ot("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ot("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ot("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bn){let n=Yu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ot("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Oi(e.r),this.g=Oi(e.g),this.b=Oi(e.b),this}copyLinearToSRGB(e){return this.r=ar(e.r),this.g=ar(e.g),this.b=ar(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bn){return Mt.workingToColorSpace(wn.copy(this),e),Math.round(pt(wn.r*255,0,255))*65536+Math.round(pt(wn.g*255,0,255))*256+Math.round(pt(wn.b*255,0,255))}getHexString(e=bn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Mt.workingColorSpace){Mt.workingToColorSpace(wn.copy(this),t);let n=wn.r,s=wn.g,r=wn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Mt.workingColorSpace){return Mt.workingToColorSpace(wn.copy(this),t),e.r=wn.r,e.g=wn.g,e.b=wn.b,e}getStyle(e=bn){Mt.workingToColorSpace(wn.copy(this),e);let t=wn.r,n=wn.g,s=wn.b;return e!==bn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Qi),this.setHSL(Qi.h+e,Qi.s+t,Qi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Qi),e.getHSL(Ja);let n=Gr(Qi.h,Ja.h,t),s=Gr(Qi.s,Ja.s,t),r=Gr(Qi.l,Ja.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wn=new $e;$e.NAMES=Yu;var ep=0,Gi=class extends ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=br(),this.name="",this.type="Material",this.blending=Ss,this.side=Bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uo,this.blendDst=fo,this.blendEquation=ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ms,this.stencilZFail=Ms,this.stencilZPass=Ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ot(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ot(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ss&&(n.blending=this.blending),this.side!==Bi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==uo&&(n.blendSrc=this.blendSrc),this.blendDst!==fo&&(n.blendDst=this.blendDst),this.blendEquation!==ns&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ws&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Sl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ms&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ms&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ms&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Zr=class extends Gi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=Vo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Fi=tp();function tp(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function np(i){Math.abs(i)>65504&&ot("DataUtils.toHalfFloat(): Value out of range."),i=pt(i,-65504,65504),Fi.floatView[0]=i;let e=Fi.uint32View[0],t=e>>23&511;return Fi.baseTable[t]+((e&8388607)>>Fi.shiftTable[t])}function ip(i){let e=i>>10;return Fi.uint32View[0]=Fi.mantissaTable[Fi.offsetTable[e]+(i&1023)]+Fi.exponentTable[e],Fi.floatView[0]}var As=class{static toHalfFloat(e){return np(e)}static fromHalfFloat(e){return ip(e)}},sn=new Y,ja=new ct,sp=0,rn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=wl,this.updateRanges=[],this.gpuType=fi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ja.fromBufferAttribute(this,t),ja.applyMatrix3(e),this.setXY(t,ja.x,ja.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix3(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=rr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=In(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=rr(t,this.array)),t}setX(e,t){return this.normalized&&(t=In(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=rr(t,this.array)),t}setY(e,t){return this.normalized&&(t=In(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=rr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=In(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=rr(t,this.array)),t}setW(e,t){return this.normalized&&(t=In(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=In(t,this.array),n=In(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=In(t,this.array),n=In(n,this.array),s=In(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=In(t,this.array),n=In(n,this.array),s=In(s,this.array),r=In(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==wl&&(e.usage=this.usage),e}};var $r=class extends rn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Jr=class extends rn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var qt=class extends rn{constructor(e,t,n){super(new Float32Array(e),t,n)}},rp=0,jn=new It,xl=new Ot,tr=new Y,Gn=new Si,Or=new Si,gn=new Y,Nn=class i extends ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=br(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Xl(e)?Jr:$r)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ut().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return jn.makeRotationFromQuaternion(e),this.applyMatrix4(jn),this}rotateX(e){return jn.makeRotationX(e),this.applyMatrix4(jn),this}rotateY(e){return jn.makeRotationY(e),this.applyMatrix4(jn),this}rotateZ(e){return jn.makeRotationZ(e),this.applyMatrix4(jn),this}translate(e,t,n){return jn.makeTranslation(e,t,n),this.applyMatrix4(jn),this}scale(e,t,n){return jn.makeScale(e,t,n),this.applyMatrix4(jn),this}lookAt(e){return xl.lookAt(e),xl.updateMatrix(),this.applyMatrix4(xl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(tr).negate(),this.translate(tr.x,tr.y,tr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new qt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ot("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Gn.setFromBufferAttribute(r),this.morphTargetsRelative?(gn.addVectors(this.boundingBox.min,Gn.min),this.boundingBox.expandByPoint(gn),gn.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(gn)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(e){let n=this.boundingSphere.center;if(Gn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Or.setFromBufferAttribute(o),this.morphTargetsRelative?(gn.addVectors(Gn.min,Or.min),Gn.expandByPoint(gn),gn.addVectors(Gn.max,Or.max),Gn.expandByPoint(gn)):(Gn.expandByPoint(Or.min),Gn.expandByPoint(Or.max))}Gn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)gn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(gn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)gn.fromBufferAttribute(o,c),l&&(tr.fromBufferAttribute(e,c),gn.add(tr)),s=Math.max(s,n.distanceToSquared(gn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new rn(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let T=0;T<n.count;T++)o[T]=new Y,l[T]=new Y;let c=new Y,h=new Y,f=new Y,u=new ct,d=new ct,m=new ct,y=new Y,x=new Y;function p(T,M,v){c.fromBufferAttribute(n,T),h.fromBufferAttribute(n,M),f.fromBufferAttribute(n,v),u.fromBufferAttribute(r,T),d.fromBufferAttribute(r,M),m.fromBufferAttribute(r,v),h.sub(c),f.sub(c),d.sub(u),m.sub(u);let C=1/(d.x*m.y-m.x*d.y);isFinite(C)&&(y.copy(h).multiplyScalar(m.y).addScaledVector(f,-d.y).multiplyScalar(C),x.copy(f).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(C),o[T].add(y),o[M].add(y),o[v].add(y),l[T].add(x),l[M].add(x),l[v].add(x))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let T=0,M=b.length;T<M;++T){let v=b[T],C=v.start,P=v.count;for(let U=C,N=C+P;U<N;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let _=new Y,g=new Y,w=new Y,S=new Y;function E(T){w.fromBufferAttribute(s,T),S.copy(w);let M=o[T];_.copy(M),_.sub(w.multiplyScalar(w.dot(M))).normalize(),g.crossVectors(S,M);let C=g.dot(l[T])<0?-1:1;a.setXYZW(T,_.x,_.y,_.z,C)}for(let T=0,M=b.length;T<M;++T){let v=b[T],C=v.start,P=v.count;for(let U=C,N=C+P;U<N;U+=3)E(e.getX(U+0)),E(e.getX(U+1)),E(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new rn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new Y,r=new Y,a=new Y,o=new Y,l=new Y,c=new Y,h=new Y,f=new Y;if(e)for(let u=0,d=e.count;u<d;u+=3){let m=e.getX(u+0),y=e.getX(u+1),x=e.getX(u+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,x),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,x),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)gn.fromBufferAttribute(e,t),gn.normalize(),e.setXYZ(t,gn.x,gn.y,gn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,m=0;for(let y=0,x=l.length;y<x;y++){o.isInterleavedBufferAttribute?d=l[y]*o.data.stride+o.offset:d=l[y]*h;for(let p=0;p<h;p++)u[m++]=c[d++]}return new rn(u,h,f)}if(this.index===null)return ot("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=e(u,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yh=new It,ys=new _o,Ka=new wi,Zh=new Y,Qa=new Y,eo=new Y,to=new Y,gl=new Y,no=new Y,$h=new Y,io=new Y,ln=class extends Ot{constructor(e=new Nn,t=new Zr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){no.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(gl.fromBufferAttribute(f,e),a?no.addScaledVector(gl,h):no.addScaledVector(gl.sub(t),h))}t.add(no)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ka.copy(n.boundingSphere),Ka.applyMatrix4(r),ys.copy(e.ray).recast(e.near),!(Ka.containsPoint(ys.origin)===!1&&(ys.intersectSphere(Ka,Zh)===null||ys.origin.distanceToSquared(Zh)>(e.far-e.near)**2))&&(Yh.copy(r).invert(),ys.copy(e.ray).applyMatrix4(Yh),!(n.boundingBox!==null&&ys.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ys)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,y=u.length;m<y;m++){let x=u[m],p=a[x.materialIndex],b=Math.max(x.start,d.start),_=Math.min(o.count,Math.min(x.start+x.count,d.start+d.count));for(let g=b,w=_;g<w;g+=3){let S=o.getX(g),E=o.getX(g+1),T=o.getX(g+2);s=so(this,p,e,n,c,h,f,S,E,T),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),y=Math.min(o.count,d.start+d.count);for(let x=m,p=y;x<p;x+=3){let b=o.getX(x),_=o.getX(x+1),g=o.getX(x+2);s=so(this,a,e,n,c,h,f,b,_,g),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,y=u.length;m<y;m++){let x=u[m],p=a[x.materialIndex],b=Math.max(x.start,d.start),_=Math.min(l.count,Math.min(x.start+x.count,d.start+d.count));for(let g=b,w=_;g<w;g+=3){let S=g,E=g+1,T=g+2;s=so(this,p,e,n,c,h,f,S,E,T),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let x=m,p=y;x<p;x+=3){let b=x,_=x+1,g=x+2;s=so(this,a,e,n,c,h,f,b,_,g),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function ap(i,e,t,n,s,r,a,o){let l;if(e.side===Dn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Bi,o),l===null)return null;io.copy(o),io.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(io);return c<t.near||c>t.far?null:{distance:c,point:io.clone(),object:i}}function so(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Qa),i.getVertexPosition(l,eo),i.getVertexPosition(c,to);let h=ap(i,e,t,n,Qa,eo,to,$h);if(h){let f=new Y;ts.getBarycoord($h,Qa,eo,to,f),s&&(h.uv=ts.getInterpolatedAttribute(s,o,l,c,f,new ct)),r&&(h.uv1=ts.getInterpolatedAttribute(r,o,l,c,f,new ct)),a&&(h.normal=ts.getInterpolatedAttribute(a,o,l,c,f,new Y),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new Y,materialIndex:0};ts.getNormal(Qa,eo,to,u.normal),h.face=u,h.barycoord=f}return h}var fr=class i extends Nn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(f,2));function m(y,x,p,b,_,g,w,S,E,T,M){let v=g/E,C=w/T,P=g/2,U=w/2,N=S/2,F=E+1,k=T+1,X=0,z=0,te=new Y;for(let ne=0;ne<k;ne++){let ae=ne*C-U;for(let ye=0;ye<F;ye++){let Pe=ye*v-P;te[y]=Pe*b,te[x]=ae*_,te[p]=N,c.push(te.x,te.y,te.z),te[y]=0,te[x]=0,te[p]=S>0?1:-1,h.push(te.x,te.y,te.z),f.push(ye/E),f.push(1-ne/T),X+=1}}for(let ne=0;ne<T;ne++)for(let ae=0;ae<E;ae++){let ye=u+ae+F*ne,Pe=u+ae+F*(ne+1),we=u+(ae+1)+F*(ne+1),Ye=u+(ae+1)+F*ne;l.push(ye,Pe,Ye),l.push(Pe,we,Ye),z+=6}o.addGroup(d,z,M),d+=z,u+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ds(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(ot("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function En(i){let e={};for(let t=0;t<i.length;t++){let n=Ds(i[t]);for(let s in n)e[s]=n[s]}return e}function op(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Zl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Mt.workingColorSpace}var Zu={clone:Ds,merge:En},cp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Fn=class extends Gi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cp,this.fragmentShader=lp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ds(e.uniforms),this.uniformsGroups=op(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},jr=class extends Ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new It,this.projectionMatrix=new It,this.projectionMatrixInverse=new It,this.coordinateSystem=li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},es=new Y,Jh=new ct,jh=new ct,Tn=class extends jr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=hr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Vr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return hr*2*Math.atan(Math.tan(Vr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(es.x,es.y).multiplyScalar(-e/es.z),es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(es.x,es.y).multiplyScalar(-e/es.z)}getViewSize(e,t){return this.getViewBounds(e,Jh,jh),t.subVectors(jh,Jh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Vr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},nr=-90,ir=1,yo=class extends Ot{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Tn(nr,ir,e,t);s.layers=this.layers,this.add(s);let r=new Tn(nr,ir,e,t);r.layers=this.layers,this.add(r);let a=new Tn(nr,ir,e,t);a.layers=this.layers,this.add(a);let o=new Tn(nr,ir,e,t);o.layers=this.layers,this.add(o);let l=new Tn(nr,ir,e,t);l.layers=this.layers,this.add(l);let c=new Tn(nr,ir,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===li)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Xr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Kr=class extends cn{constructor(e=[],t=Is,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},bo=class extends Hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Kr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new fr(5,5,5),r=new Fn({name:"CubemapFromEquirect",uniforms:Ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Dn,blending:Ai});r.uniforms.tEquirect.value=t;let a=new ln(s,r),o=t.minFilter;return t.minFilter===vn&&(t.minFilter=wt),new yo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},An=class extends Ot{constructor(){super(),this.isGroup=!0,this.type="Group"}},hp={type:"move"},dr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new An,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new An,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new An,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let x=t.getJointPose(y,n),p=this._getHandJoint(c,y);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,m=.005;c.inputState.pinching&&u>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(hp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new An;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Qr=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new $e(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ea=class extends Ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qn,this.environmentIntensity=1,this.environmentRotation=new Qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Wt=class extends cn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Un,h=Un,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ta=class extends rn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},sr=new It,Kh=new It,ro=[],Qh=new Si,up=new It,Br=new ln,zr=new wi,On=class extends ln{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ta(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,up)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Si),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,sr),Qh.copy(e.boundingBox).applyMatrix4(sr),this.boundingBox.union(Qh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new wi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,sr),zr.copy(e.boundingSphere).applyMatrix4(sr),this.boundingSphere.union(zr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Br.geometry=this.geometry,Br.material=this.material,Br.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zr.copy(this.boundingSphere),zr.applyMatrix4(n),e.ray.intersectsSphere(zr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,sr),Kh.multiplyMatrices(n,sr),Br.matrixWorld=Kh,Br.raycast(e,ro);for(let a=0,o=ro.length;a<o;a++){let l=ro[a];l.instanceId=r,l.object=this,t.push(l)}ro.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ta(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Wt(new Float32Array(s*this.count),s,this.count,qn,fi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},vl=new Y,fp=new Y,dp=new ut,bi=class{constructor(e=new Y(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=vl.subVectors(n,t).cross(fp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(vl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||dp.getNormalMatrix(e),s=this.coplanarPoint(vl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},bs=new wi,pp=new ct(.5,.5),ao=new Y,is=class{constructor(e=new bi,t=new bi,n=new bi,s=new bi,r=new bi,a=new bi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=li,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],m=r[8],y=r[9],x=r[10],p=r[11],b=r[12],_=r[13],g=r[14],w=r[15];if(s[0].setComponents(c-a,d-h,p-m,w-b).normalize(),s[1].setComponents(c+a,d+h,p+m,w+b).normalize(),s[2].setComponents(c+o,d+f,p+y,w+_).normalize(),s[3].setComponents(c-o,d-f,p-y,w-_).normalize(),n)s[4].setComponents(l,u,x,g).normalize(),s[5].setComponents(c-l,d-u,p-x,w-g).normalize();else if(s[4].setComponents(c-l,d-u,p-x,w-g).normalize(),t===li)s[5].setComponents(c+l,d+u,p+x,w+g).normalize();else if(t===Xr)s[5].setComponents(l,u,x,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),bs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),bs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(bs)}intersectsSprite(e){bs.center.set(0,0,0);let t=pp.distanceTo(e.center);return bs.radius=.7071067811865476+t,bs.applyMatrix4(e.matrixWorld),this.intersectsSphere(bs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ao.x=s.normal.x>0?e.max.x:e.min.x,ao.y=s.normal.y>0?e.max.y:e.min.y,ao.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ao)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var hi=class extends cn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Es=class extends cn{constructor(e,t,n=Ei,s,r,a,o=Un,l=Un,c,h=or,f=1){if(h!==or&&h!==yr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ur(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},na=class extends cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Mo=class i extends Nn{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new qt(r,3)),this.setAttribute("normal",new qt(r.slice(),3)),this.setAttribute("uv",new qt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let _=new Y,g=new Y,w=new Y;for(let S=0;S<t.length;S+=3)d(t[S+0],_),d(t[S+1],g),d(t[S+2],w),l(_,g,w,b)}function l(b,_,g,w){let S=w+1,E=[];for(let T=0;T<=S;T++){E[T]=[];let M=b.clone().lerp(g,T/S),v=_.clone().lerp(g,T/S),C=S-T;for(let P=0;P<=C;P++)P===0&&T===S?E[T][P]=M:E[T][P]=M.clone().lerp(v,P/C)}for(let T=0;T<S;T++)for(let M=0;M<2*(S-T)-1;M++){let v=Math.floor(M/2);M%2===0?(u(E[T][v+1]),u(E[T+1][v]),u(E[T][v])):(u(E[T][v+1]),u(E[T+1][v+1]),u(E[T+1][v]))}}function c(b){let _=new Y;for(let g=0;g<r.length;g+=3)_.x=r[g+0],_.y=r[g+1],_.z=r[g+2],_.normalize().multiplyScalar(b),r[g+0]=_.x,r[g+1]=_.y,r[g+2]=_.z}function h(){let b=new Y;for(let _=0;_<r.length;_+=3){b.x=r[_+0],b.y=r[_+1],b.z=r[_+2];let g=x(b)/2/Math.PI+.5,w=p(b)/Math.PI+.5;a.push(g,1-w)}m(),f()}function f(){for(let b=0;b<a.length;b+=6){let _=a[b+0],g=a[b+2],w=a[b+4],S=Math.max(_,g,w),E=Math.min(_,g,w);S>.9&&E<.1&&(_<.2&&(a[b+0]+=1),g<.2&&(a[b+2]+=1),w<.2&&(a[b+4]+=1))}}function u(b){r.push(b.x,b.y,b.z)}function d(b,_){let g=b*3;_.x=e[g+0],_.y=e[g+1],_.z=e[g+2]}function m(){let b=new Y,_=new Y,g=new Y,w=new Y,S=new ct,E=new ct,T=new ct;for(let M=0,v=0;M<r.length;M+=9,v+=6){b.set(r[M+0],r[M+1],r[M+2]),_.set(r[M+3],r[M+4],r[M+5]),g.set(r[M+6],r[M+7],r[M+8]),S.set(a[v+0],a[v+1]),E.set(a[v+2],a[v+3]),T.set(a[v+4],a[v+5]),w.copy(b).add(_).add(g).divideScalar(3);let C=x(w);y(S,v+0,b,C),y(E,v+2,_,C),y(T,v+4,g,C)}}function y(b,_,g,w){w<0&&b.x===1&&(a[_]=b.x-1),g.x===0&&g.z===0&&(a[_]=w/2/Math.PI+.5)}function x(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};function mp(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=$u(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=yp(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,f=l;for(let u=t;u<s;u+=t){let d=i[u],m=i[u+1];d<o&&(o=d),m<l&&(l=m),d>h&&(h=d),m>f&&(f=m)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return ia(r,a,t,o,l,c,0),a}function $u(i,e,t,n,s){let r;if(s===Pp(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=eu(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=eu(a/n|0,i[a],i[a+1],r);return r&&pr(r,r.next)&&(ra(r),r=r.next),r}function Cs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(pr(t,t.next)||Xt(t.prev,t,t.next)===0)){if(ra(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ia(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Tp(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?gp(i,n,s,r):xp(i)){e.push(l.i,i.i,c.i),ra(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=vp(Cs(i),e),ia(i,e,t,n,s,r,2)):a===2&&_p(i,e,t,n,s,r):ia(Cs(i),e,t,n,s,r,1);break}}}function xp(i){let e=i.prev,t=i,n=i.next;if(Xt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),f=Math.min(o,l,c),u=Math.max(s,r,a),d=Math.max(o,l,c),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=u&&m.y>=f&&m.y<=d&&kr(s,o,r,l,a,c,m.x,m.y)&&Xt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function gp(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Xt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,u=a.y,d=Math.min(o,l,c),m=Math.min(h,f,u),y=Math.max(o,l,c),x=Math.max(h,f,u),p=Tl(d,m,e,t,n),b=Tl(y,x,e,t,n),_=i.prevZ,g=i.nextZ;for(;_&&_.z>=p&&g&&g.z<=b;){if(_.x>=d&&_.x<=y&&_.y>=m&&_.y<=x&&_!==s&&_!==a&&kr(o,h,l,f,c,u,_.x,_.y)&&Xt(_.prev,_,_.next)>=0||(_=_.prevZ,g.x>=d&&g.x<=y&&g.y>=m&&g.y<=x&&g!==s&&g!==a&&kr(o,h,l,f,c,u,g.x,g.y)&&Xt(g.prev,g,g.next)>=0))return!1;g=g.nextZ}for(;_&&_.z>=p;){if(_.x>=d&&_.x<=y&&_.y>=m&&_.y<=x&&_!==s&&_!==a&&kr(o,h,l,f,c,u,_.x,_.y)&&Xt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;g&&g.z<=b;){if(g.x>=d&&g.x<=y&&g.y>=m&&g.y<=x&&g!==s&&g!==a&&kr(o,h,l,f,c,u,g.x,g.y)&&Xt(g.prev,g,g.next)>=0)return!1;g=g.nextZ}return!0}function vp(i,e){let t=i;do{let n=t.prev,s=t.next.next;!pr(n,s)&&ju(n,t,t.next,s)&&sa(n,s)&&sa(s,n)&&(e.push(n.i,t.i,s.i),ra(t),ra(t.next),t=i=s),t=t.next}while(t!==i);return Cs(t)}function _p(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Cp(a,o)){let l=Ku(a,o);a=Cs(a,a.next),l=Cs(l,l.next),ia(a,e,t,n,s,r,0),ia(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function yp(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=$u(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Ep(c))}s.sort(bp);for(let r=0;r<s.length;r++)t=Mp(s[r],t);return t}function bp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Mp(i,e){let t=Sp(i,e);if(!t)return e;let n=Ku(t,i);return Cs(n,n.next),Cs(t,t.next)}function Sp(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(pr(i,t))return t;do{if(pr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Ju(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);sa(t,i)&&(f<h||f===h&&(t.x>a.x||t.x===a.x&&wp(a,t)))&&(a=t,h=f)}t=t.next}while(t!==o);return a}function wp(i,e){return Xt(i.prev,i,e.prev)<0&&Xt(e.next,i,i.next)<0}function Tp(i,e,t,n){let s=i;do s.z===0&&(s.z=Tl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ap(s)}function Ap(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Tl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Ep(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Ju(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function kr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Ju(i,e,t,n,s,r,a,o)}function Cp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Rp(i,e)&&(sa(i,e)&&sa(e,i)&&Ip(i,e)&&(Xt(i.prev,i,e.prev)||Xt(i,e.prev,e))||pr(i,e)&&Xt(i.prev,i,i.next)>0&&Xt(e.prev,e,e.next)>0)}function Xt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function pr(i,e){return i.x===e.x&&i.y===e.y}function ju(i,e,t,n){let s=co(Xt(i,e,t)),r=co(Xt(i,e,n)),a=co(Xt(t,n,i)),o=co(Xt(t,n,e));return!!(s!==r&&a!==o||s===0&&oo(i,t,e)||r===0&&oo(i,n,e)||a===0&&oo(t,i,n)||o===0&&oo(t,e,n))}function oo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function co(i){return i>0?1:i<0?-1:0}function Rp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&ju(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function sa(i,e){return Xt(i.prev,i,i.next)<0?Xt(i,e,i.next)>=0&&Xt(i,i.prev,e)>=0:Xt(i,e,i.prev)<0||Xt(i,i.next,e)<0}function Ip(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Ku(i,e){let t=Al(i.i,i.x,i.y),n=Al(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function eu(i,e,t,n){let s=Al(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ra(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Al(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Pp(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var El=class{static triangulate(e,t,n=2){return mp(e,t,n)}},mr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];tu(e),nu(n,e);let a=e.length;t.forEach(tu);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,nu(n,t[l]);let o=El.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function tu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function nu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var aa=class i extends Mo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Hi=class i extends Nn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=e/o,u=t/l,d=[],m=[],y=[],x=[];for(let p=0;p<h;p++){let b=p*u-a;for(let _=0;_<c;_++){let g=_*f-r;m.push(g,-b,0),y.push(0,0,1),x.push(_/o),x.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<o;b++){let _=b+c*p,g=b+c*(p+1),w=b+1+c*(p+1),S=b+1+c*p;d.push(_,g,S),d.push(g,w,S)}this.setIndex(d),this.setAttribute("position",new qt(m,3)),this.setAttribute("normal",new qt(y,3)),this.setAttribute("uv",new qt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var ui=class extends Gi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ac,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Pn=class extends Gi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ac,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=Vo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},xr=class extends Gi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},So=class extends Gi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function lo(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Dp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Rs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},wo=class extends Rs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yl,endingEnd:yl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case bl:r=e,o=2*t-n;break;case Ml:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case bl:a=e,l=2*n-t;break;case Ml:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(n-t)/(s-t),y=m*m,x=y*m,p=-u*x+2*u*y-u*m,b=(1+u)*x+(-1.5-2*u)*y+(-.5+u)*m+1,_=(-1-d)*x+(1.5+d)*y+.5*m,g=d*x-d*y;for(let w=0;w!==o;++w)r[w]=p*a[h+w]+b*a[c+w]+_*a[l+w]+g*a[f+w];return r}},To=class extends Rs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},Ao=class extends Rs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Wn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=lo(t,this.TimeBufferType),this.values=lo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:lo(e.times,Array),values:lo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ao(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new To(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new wo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Hr:t=this.InterpolantFactoryMethodDiscrete;break;case mo:t=this.InterpolantFactoryMethodLinear;break;case ho:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ot("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hr;case this.InterpolantFactoryMethodLinear:return mo;case this.InterpolantFactoryMethodSmooth:return ho}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(dt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(dt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){dt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){dt("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Dp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){dt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ho,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*n,u=f-n,d=f+n;for(let m=0;m!==n;++m){let y=t[f+m];if(y!==t[u+m]||y!==t[d+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Wn.prototype.ValueTypeName="";Wn.prototype.TimeBufferType=Float32Array;Wn.prototype.ValueBufferType=Float32Array;Wn.prototype.DefaultInterpolation=mo;var ss=class extends Wn{constructor(e,t,n){super(e,t,n)}};ss.prototype.ValueTypeName="bool";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=Hr;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Eo=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}};Eo.prototype.ValueTypeName="color";var Co=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}};Co.prototype.ValueTypeName="number";var Ro=class extends Rs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Vi.slerpFlat(r,0,a,c-o,a,c,l);return r}},oa=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ro(this.times,this.values,this.getValueSize(),e)}};oa.prototype.ValueTypeName="quaternion";oa.prototype.InterpolantFactoryMethodSmooth=void 0;var rs=class extends Wn{constructor(e,t,n){super(e,t,n)}};rs.prototype.ValueTypeName="string";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=Hr;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Io=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}};Io.prototype.ValueTypeName="vector";var Po=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],m=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Qu=new Po,Do=class{constructor(e){this.manager=e!==void 0?e:Qu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Do.DEFAULT_MATERIAL_NAME="__DEFAULT";var ca=class extends Ot{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new $e(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},la=class extends ca{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},_l=new It,iu=new Y,su=new Y,Cl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.mapType=Xn,this.map=null,this.mapPass=null,this.matrix=new It,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new is,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new Yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;iu.setFromMatrixPosition(e.matrixWorld),t.position.copy(iu),su.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(su),t.updateMatrixWorld(),_l.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_l,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(_l)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var ha=class extends jr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Rl=class extends Cl{constructor(){super(new ha(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ua=class extends ca{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.shadow=new Rl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Lo=class extends Tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var $l="\\[\\]\\.:\\/",Lp=new RegExp("["+$l+"]","g"),Jl="[^"+$l+"]",Up="[^"+$l.replace("\\.","")+"]",Np=/((?:WC+[\/:])*)/.source.replace("WC",Jl),Fp=/(WCOD+)?/.source.replace("WCOD",Up),Op=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jl),Bp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jl),zp=new RegExp("^"+Np+Fp+Op+Bp+"$"),kp=["material","materials","bones","map"],Il=class{constructor(e,t,n){let s=n||Gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Gt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Lp,"")}static parseTrackName(e){let t=zp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);kp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ot("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){dt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){dt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){dt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){dt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){dt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;dt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Gt.Composite=Il;Gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Gt.prototype.GetterByBindingType=[Gt.prototype._getValue_direct,Gt.prototype._getValue_array,Gt.prototype._getValue_arrayElement,Gt.prototype._getValue_toArray];Gt.prototype.SetterByBindingTypeAndVersioning=[[Gt.prototype._setValue_direct,Gt.prototype._setValue_direct_setNeedsUpdate,Gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_array,Gt.prototype._setValue_array_setNeedsUpdate,Gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_arrayElement,Gt.prototype._setValue_arrayElement_setNeedsUpdate,Gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_fromArray,Gt.prototype._setValue_fromArray_setNeedsUpdate,Gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var nv=new Float32Array(1);function jl(i,e,t,n){let s=Vp(n);switch(t){case kl:return i*e;case qn:return i*e/s.components*s.byteLength;case Yo:return i*e/s.components*s.byteLength;case Zo:return i*e*2/s.components*s.byteLength;case $o:return i*e*2/s.components*s.byteLength;case Vl:return i*e*3/s.components*s.byteLength;case Bn:return i*e*4/s.components*s.byteLength;case Jo:return i*e*4/s.components*s.byteLength;case ma:case xa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ga:case va:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ko:case ec:return Math.max(i,16)*Math.max(e,8)/4;case jo:case Qo:return Math.max(i,8)*Math.max(e,8)/2;case tc:case nc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ic:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case sc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case rc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ac:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case oc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case cc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case lc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case hc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case uc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case fc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case dc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case pc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case mc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case xc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case gc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case vc:case _c:case yc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case bc:case Mc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Sc:case wc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Vp(i){switch(i){case Xn:case Fl:return{byteLength:1,components:1};case vr:case Ol:case ei:return{byteLength:2,components:1};case Xo:case qo:return{byteLength:2,components:4};case Ei:case Wo:case fi:return{byteLength:4,components:1};case Bl:case zl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"181"}}));typeof window<"u"&&(window.__THREE__?ot("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="181");function Sf(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Hp(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,h);else{f.sort((d,m)=>d.start-m.start);let u=0;for(let d=1;d<f.length;d++){let m=f[u],y=f[d];y.start<=m.start+m.count+1?m.count=Math.max(m.count,y.start+y.count-m.start):(++u,f[u]=y)}f.length=u+1;for(let d=0,m=f.length;d<m;d++){let y=f[d];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Wp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xp=`#ifdef USE_ALPHAHASH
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
#endif`,qp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$p=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jp=`#ifdef USE_AOMAP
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
#endif`,jp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Kp=`#ifdef USE_BATCHING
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
#endif`,Qp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,e0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,t0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,n0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,i0=`#ifdef USE_IRIDESCENCE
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
#endif`,s0=`#ifdef USE_BUMPMAP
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
#endif`,r0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,a0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,o0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,c0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,l0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,h0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,u0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,f0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,d0=`#define PI 3.141592653589793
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
} // validated`,p0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,m0=`vec3 transformedNormal = objectNormal;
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
#endif`,x0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,g0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,v0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,y0="gl_FragColor = linearToOutputTexel( gl_FragColor );",b0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,M0=`#ifdef USE_ENVMAP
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
#endif`,S0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,w0=`#ifdef USE_ENVMAP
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
#endif`,T0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,A0=`#ifdef USE_ENVMAP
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
#endif`,E0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,C0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,R0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,I0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,P0=`#ifdef USE_GRADIENTMAP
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
}`,D0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,L0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,U0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,N0=`uniform bool receiveShadow;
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
#endif`,F0=`#ifdef USE_ENVMAP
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
#endif`,O0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,B0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,z0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,k0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,V0=`PhysicalMaterial material;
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
#endif`,G0=`uniform sampler2D dfgLUT;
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
}`,H0=`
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
#endif`,W0=`#if defined( RE_IndirectDiffuse )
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
#endif`,X0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,q0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Y0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Z0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,J0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,j0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,K0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Q0=`#if defined( USE_POINTS_UV )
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
#endif`,em=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,nm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,im=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,sm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rm=`#ifdef USE_MORPHTARGETS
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
#endif`,am=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,om=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,lm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,um=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,fm=`#ifdef USE_NORMALMAP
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
#endif`,dm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_m=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ym=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Tm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Am=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Em=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cm=`float getShadowMask() {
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
}`,Rm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Im=`#ifdef USE_SKINNING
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
#endif`,Pm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dm=`#ifdef USE_SKINNING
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
#endif`,Lm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Um=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Nm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Om=`#ifdef USE_TRANSMISSION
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
#endif`,Bm=`#ifdef USE_TRANSMISSION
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
#endif`,zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wm=`uniform sampler2D t2D;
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
}`,Xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$m=`#include <common>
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
}`,Jm=`#if DEPTH_PACKING == 3200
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
}`,jm=`#define DISTANCE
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
}`,Km=`#define DISTANCE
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
}`,Qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ex=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tx=`uniform float scale;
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
}`,nx=`uniform vec3 diffuse;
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
}`,ix=`#include <common>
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
}`,sx=`uniform vec3 diffuse;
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
}`,rx=`#define LAMBERT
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
}`,ax=`#define LAMBERT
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
}`,ox=`#define MATCAP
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
}`,cx=`#define MATCAP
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
}`,lx=`#define NORMAL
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
}`,hx=`#define NORMAL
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
}`,ux=`#define PHONG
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
}`,fx=`#define PHONG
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
}`,dx=`#define STANDARD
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
}`,px=`#define STANDARD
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
}`,mx=`#define TOON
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
}`,xx=`#define TOON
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
}`,gx=`uniform float size;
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
}`,vx=`uniform vec3 diffuse;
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
}`,_x=`#include <common>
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
}`,yx=`uniform vec3 color;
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
}`,bx=`uniform float rotation;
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
}`,Mx=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:Wp,alphahash_pars_fragment:Xp,alphamap_fragment:qp,alphamap_pars_fragment:Yp,alphatest_fragment:Zp,alphatest_pars_fragment:$p,aomap_fragment:Jp,aomap_pars_fragment:jp,batching_pars_vertex:Kp,batching_vertex:Qp,begin_vertex:e0,beginnormal_vertex:t0,bsdfs:n0,iridescence_fragment:i0,bumpmap_pars_fragment:s0,clipping_planes_fragment:r0,clipping_planes_pars_fragment:a0,clipping_planes_pars_vertex:o0,clipping_planes_vertex:c0,color_fragment:l0,color_pars_fragment:h0,color_pars_vertex:u0,color_vertex:f0,common:d0,cube_uv_reflection_fragment:p0,defaultnormal_vertex:m0,displacementmap_pars_vertex:x0,displacementmap_vertex:g0,emissivemap_fragment:v0,emissivemap_pars_fragment:_0,colorspace_fragment:y0,colorspace_pars_fragment:b0,envmap_fragment:M0,envmap_common_pars_fragment:S0,envmap_pars_fragment:w0,envmap_pars_vertex:T0,envmap_physical_pars_fragment:F0,envmap_vertex:A0,fog_vertex:E0,fog_pars_vertex:C0,fog_fragment:R0,fog_pars_fragment:I0,gradientmap_pars_fragment:P0,lightmap_pars_fragment:D0,lights_lambert_fragment:L0,lights_lambert_pars_fragment:U0,lights_pars_begin:N0,lights_toon_fragment:O0,lights_toon_pars_fragment:B0,lights_phong_fragment:z0,lights_phong_pars_fragment:k0,lights_physical_fragment:V0,lights_physical_pars_fragment:G0,lights_fragment_begin:H0,lights_fragment_maps:W0,lights_fragment_end:X0,logdepthbuf_fragment:q0,logdepthbuf_pars_fragment:Y0,logdepthbuf_pars_vertex:Z0,logdepthbuf_vertex:$0,map_fragment:J0,map_pars_fragment:j0,map_particle_fragment:K0,map_particle_pars_fragment:Q0,metalnessmap_fragment:em,metalnessmap_pars_fragment:tm,morphinstance_vertex:nm,morphcolor_vertex:im,morphnormal_vertex:sm,morphtarget_pars_vertex:rm,morphtarget_vertex:am,normal_fragment_begin:om,normal_fragment_maps:cm,normal_pars_fragment:lm,normal_pars_vertex:hm,normal_vertex:um,normalmap_pars_fragment:fm,clearcoat_normal_fragment_begin:dm,clearcoat_normal_fragment_maps:pm,clearcoat_pars_fragment:mm,iridescence_pars_fragment:xm,opaque_fragment:gm,packing:vm,premultiplied_alpha_fragment:_m,project_vertex:ym,dithering_fragment:bm,dithering_pars_fragment:Mm,roughnessmap_fragment:Sm,roughnessmap_pars_fragment:wm,shadowmap_pars_fragment:Tm,shadowmap_pars_vertex:Am,shadowmap_vertex:Em,shadowmask_pars_fragment:Cm,skinbase_vertex:Rm,skinning_pars_vertex:Im,skinning_vertex:Pm,skinnormal_vertex:Dm,specularmap_fragment:Lm,specularmap_pars_fragment:Um,tonemapping_fragment:Nm,tonemapping_pars_fragment:Fm,transmission_fragment:Om,transmission_pars_fragment:Bm,uv_pars_fragment:zm,uv_pars_vertex:km,uv_vertex:Vm,worldpos_vertex:Gm,background_vert:Hm,background_frag:Wm,backgroundCube_vert:Xm,backgroundCube_frag:qm,cube_vert:Ym,cube_frag:Zm,depth_vert:$m,depth_frag:Jm,distanceRGBA_vert:jm,distanceRGBA_frag:Km,equirect_vert:Qm,equirect_frag:ex,linedashed_vert:tx,linedashed_frag:nx,meshbasic_vert:ix,meshbasic_frag:sx,meshlambert_vert:rx,meshlambert_frag:ax,meshmatcap_vert:ox,meshmatcap_frag:cx,meshnormal_vert:lx,meshnormal_frag:hx,meshphong_vert:ux,meshphong_frag:fx,meshphysical_vert:dx,meshphysical_frag:px,meshtoon_vert:mx,meshtoon_frag:xx,points_vert:gx,points_frag:vx,shadow_vert:_x,shadow_frag:yx,sprite_vert:bx,sprite_frag:Mx},Te={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ut}},envmap:{envMap:{value:null},envMapRotation:{value:new ut},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ut},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0},uvTransform:{value:new ut}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}}},Ci={basic:{uniforms:En([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:En([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new $e(0)}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:En([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:En([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:En([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new $e(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:En([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:En([Te.points,Te.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:En([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:En([Te.common,Te.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:En([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:En([Te.sprite,Te.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ut}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distanceRGBA:{uniforms:En([Te.common,Te.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distanceRGBA_vert,fragmentShader:rt.distanceRGBA_frag},shadow:{uniforms:En([Te.lights,Te.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};Ci.physical={uniforms:En([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ut},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ut},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ut},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ut},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ut},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ut},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ut}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var Ec={r:0,b:0,g:0},Ls=new Qn,Sx=new It;function wx(i,e,t,n,s,r,a){let o=new $e(0),l=r===!0?0:1,c,h,f=null,u=0,d=null;function m(_){let g=_.isScene===!0?_.background:null;return g&&g.isTexture&&(g=(_.backgroundBlurriness>0?t:e).get(g)),g}function y(_){let g=!1,w=m(_);w===null?p(o,l):w&&w.isColor&&(p(w,1),g=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,a):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||g)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(_,g){let w=m(g);w&&(w.isCubeTexture||w.mapping===da)?(h===void 0&&(h=new ln(new fr(1,1,1),new Fn({name:"BackgroundCubeMaterial",uniforms:Ds(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ls.copy(g.backgroundRotation),Ls.x*=-1,Ls.y*=-1,Ls.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Ls.y*=-1,Ls.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Sx.makeRotationFromEuler(Ls)),h.material.toneMapped=Mt.getTransfer(w.colorSpace)!==Rt,(f!==w||u!==w.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=w,u=w.version,d=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new ln(new Hi(2,2),new Fn({name:"BackgroundMaterial",uniforms:Ds(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.toneMapped=Mt.getTransfer(w.colorSpace)!==Rt,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(f!==w||u!==w.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=w,u=w.version,d=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,g){_.getRGB(Ec,Zl(i)),n.buffers.color.setClear(Ec.r,Ec.g,Ec.b,g,a)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,g=1){o.set(_),l=g,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(o,l)},render:y,addToRenderList:x,dispose:b}}function Tx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(v,C,P,U,N){let F=!1,k=f(U,P,C);r!==k&&(r=k,c(r.object)),F=d(v,U,P,N),F&&m(v,U,P,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(F||a)&&(a=!1,g(v,C,P,U),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function f(v,C,P){let U=P.wireframe===!0,N=n[v.id];N===void 0&&(N={},n[v.id]=N);let F=N[C.id];F===void 0&&(F={},N[C.id]=F);let k=F[U];return k===void 0&&(k=u(l()),F[U]=k),k}function u(v){let C=[],P=[],U=[];for(let N=0;N<t;N++)C[N]=0,P[N]=0,U[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:P,attributeDivisors:U,object:v,attributes:{},index:null}}function d(v,C,P,U){let N=r.attributes,F=C.attributes,k=0,X=P.getAttributes();for(let z in X)if(X[z].location>=0){let ne=N[z],ae=F[z];if(ae===void 0&&(z==="instanceMatrix"&&v.instanceMatrix&&(ae=v.instanceMatrix),z==="instanceColor"&&v.instanceColor&&(ae=v.instanceColor)),ne===void 0||ne.attribute!==ae||ae&&ne.data!==ae.data)return!0;k++}return r.attributesNum!==k||r.index!==U}function m(v,C,P,U){let N={},F=C.attributes,k=0,X=P.getAttributes();for(let z in X)if(X[z].location>=0){let ne=F[z];ne===void 0&&(z==="instanceMatrix"&&v.instanceMatrix&&(ne=v.instanceMatrix),z==="instanceColor"&&v.instanceColor&&(ne=v.instanceColor));let ae={};ae.attribute=ne,ne&&ne.data&&(ae.data=ne.data),N[z]=ae,k++}r.attributes=N,r.attributesNum=k,r.index=U}function y(){let v=r.newAttributes;for(let C=0,P=v.length;C<P;C++)v[C]=0}function x(v){p(v,0)}function p(v,C){let P=r.newAttributes,U=r.enabledAttributes,N=r.attributeDivisors;P[v]=1,U[v]===0&&(i.enableVertexAttribArray(v),U[v]=1),N[v]!==C&&(i.vertexAttribDivisor(v,C),N[v]=C)}function b(){let v=r.newAttributes,C=r.enabledAttributes;for(let P=0,U=C.length;P<U;P++)C[P]!==v[P]&&(i.disableVertexAttribArray(P),C[P]=0)}function _(v,C,P,U,N,F,k){k===!0?i.vertexAttribIPointer(v,C,P,N,F):i.vertexAttribPointer(v,C,P,U,N,F)}function g(v,C,P,U){y();let N=U.attributes,F=P.getAttributes(),k=C.defaultAttributeValues;for(let X in F){let z=F[X];if(z.location>=0){let te=N[X];if(te===void 0&&(X==="instanceMatrix"&&v.instanceMatrix&&(te=v.instanceMatrix),X==="instanceColor"&&v.instanceColor&&(te=v.instanceColor)),te!==void 0){let ne=te.normalized,ae=te.itemSize,ye=e.get(te);if(ye===void 0)continue;let Pe=ye.buffer,we=ye.type,Ye=ye.bytesPerElement,q=we===i.INT||we===i.UNSIGNED_INT||te.gpuType===Wo;if(te.isInterleavedBufferAttribute){let ee=te.data,me=ee.stride,Ae=te.offset;if(ee.isInstancedInterleavedBuffer){for(let be=0;be<z.locationSize;be++)p(z.location+be,ee.meshPerAttribute);v.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let be=0;be<z.locationSize;be++)x(z.location+be);i.bindBuffer(i.ARRAY_BUFFER,Pe);for(let be=0;be<z.locationSize;be++)_(z.location+be,ae/z.locationSize,we,ne,me*Ye,(Ae+ae/z.locationSize*be)*Ye,q)}else{if(te.isInstancedBufferAttribute){for(let ee=0;ee<z.locationSize;ee++)p(z.location+ee,te.meshPerAttribute);v.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let ee=0;ee<z.locationSize;ee++)x(z.location+ee);i.bindBuffer(i.ARRAY_BUFFER,Pe);for(let ee=0;ee<z.locationSize;ee++)_(z.location+ee,ae/z.locationSize,we,ne,ae*Ye,ae/z.locationSize*ee*Ye,q)}}else if(k!==void 0){let ne=k[X];if(ne!==void 0)switch(ne.length){case 2:i.vertexAttrib2fv(z.location,ne);break;case 3:i.vertexAttrib3fv(z.location,ne);break;case 4:i.vertexAttrib4fv(z.location,ne);break;default:i.vertexAttrib1fv(z.location,ne)}}}}b()}function w(){T();for(let v in n){let C=n[v];for(let P in C){let U=C[P];for(let N in U)h(U[N].object),delete U[N];delete C[P]}delete n[v]}}function S(v){if(n[v.id]===void 0)return;let C=n[v.id];for(let P in C){let U=C[P];for(let N in U)h(U[N].object),delete U[N];delete C[P]}delete n[v.id]}function E(v){for(let C in n){let P=n[C];if(P[v.id]===void 0)continue;let U=P[v.id];for(let N in U)h(U[N].object),delete U[N];delete P[v.id]}}function T(){M(),a=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:M,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfProgram:E,initAttributes:y,enableAttribute:x,disableUnusedAttributes:b}}function Ax(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),t.update(h,n,f))}function o(c,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let d=0;for(let m=0;m<f;m++)d+=h[m];t.update(d,n,1)}function l(c,h,f,u){if(f===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)a(c[m],h[m],u[m]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,f);let m=0;for(let y=0;y<f;y++)m+=h[y]*u[y];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Ex(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(E){return!(E!==Bn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let T=E===ei&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==Xn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==fi&&!T)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(ot("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),g=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=m>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:b,maxVaryings:_,maxFragmentUniforms:g,vertexTextures:w,maxSamples:S}}function Cx(i){let e=this,t=null,n=0,s=!1,r=!1,a=new bi,o=new ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let m=f.clippingPlanes,y=f.clipIntersection,x=f.clipShadows,p=i.get(f);if(!s||m===null||m.length===0||r&&!x)r?h(null):c();else{let b=r?0:n,_=b*4,g=p.clippingState||null;l.value=g,g=h(m,u,_,d);for(let w=0;w!==_;++w)g[w]=t[w];p.clippingState=g,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,d,m){let y=f!==null?f.length:0,x=null;if(y!==0){if(x=l.value,m!==!0||x===null){let p=d+y*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(x===null||x.length<p)&&(x=new Float32Array(p));for(let _=0,g=d;_!==y;++_,g+=4)a.copy(f[_]).applyMatrix4(b,o),a.normal.toArray(x,g),x[g+3]=a.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,x}}function Rx(i){let e=new WeakMap;function t(a,o){return o===gr?a.mapping=Is:o===Go&&(a.mapping=Ps),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===gr||o===Go)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new bo(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var as=4,ef=[.125,.215,.35,.446,.526,.582],Ns=20,Ix=256,_a=new ha,tf=new $e,Kl=null,Ql=0,eh=0,th=!1,Px=new Y,Rc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Px}=r;Kl=this._renderer.getRenderTarget(),Ql=this._renderer.getActiveCubeFace(),eh=this._renderer.getActiveMipmapLevel(),th=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Kl,Ql,eh),this._renderer.xr.enabled=th,e.scissorTest=!1,Mr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Is||e.mapping===Ps?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Kl=this._renderer.getRenderTarget(),Ql=this._renderer.getActiveCubeFace(),eh=this._renderer.getActiveMipmapLevel(),th=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:wt,minFilter:wt,generateMipmaps:!1,type:ei,format:Bn,colorSpace:zi,depthBuffer:!1},s=nf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=nf(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Dx(r)),this._blurMaterial=Ux(r,e,t),this._ggxMaterial=Lx(r,e,t)}return s}_compileMaterial(e){let t=new ln(new Nn,e);this._renderer.compile(t,_a)}_sceneToCubeUV(e,t,n,s,r){let l=new Tn(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,d=f.toneMapping;f.getClearColor(tf),f.toneMapping=Wi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ln(new fr,new Zr({name:"PMREM.Background",side:Dn,depthWrite:!1,depthTest:!1})));let y=this._backgroundBox,x=y.material,p=!1,b=e.background;b?b.isColor&&(x.color.copy(b),e.background=null,p=!0):(x.color.copy(tf),p=!0);for(let _=0;_<6;_++){let g=_%3;g===0?(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[_],r.y,r.z)):g===1?(l.up.set(0,0,c[_]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[_],r.z)):(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[_]));let w=this._cubeSize;Mr(s,g*w,_>2?w:0,w,w),f.setRenderTarget(s),p&&f.render(y,l),f.render(e,l)}f.toneMapping=d,f.autoClear=u,e.background=b}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Is||e.mapping===Ps;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=rf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=sf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Mr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,_a)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),f=Math.sqrt(c*c-h*h),u=.05+c*.95,d=f*u,{_lodMax:m}=this,y=this._sizeLods[n],x=3*y*(n>m-as?n-m+as:0),p=4*(this._cubeSize-y);l.envMap.value=e.texture,l.roughness.value=d,l.mipInt.value=m-t,Mr(r,x,p,3*y,2*y),s.setRenderTarget(r),s.render(o,_a),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=m-n,Mr(e,x,p,3*y,2*y),s.setRenderTarget(e),s.render(o,_a)}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&dt("blur direction must be either latitudinal or longitudinal!");let h=3,f=this._lodMeshes[s];f.material=c;let u=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ns-1),y=r/m,x=isFinite(r)?1+Math.floor(h*y):Ns;x>Ns&&ot(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Ns}`);let p=[],b=0;for(let E=0;E<Ns;++E){let T=E/y,M=Math.exp(-T*T/2);p.push(M),E===0?b+=M:E<x&&(b+=2*M)}for(let E=0;E<p.length;E++)p[E]=p[E]/b;u.envMap.value=e.texture,u.samples.value=x,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=m,u.mipInt.value=_-n;let g=this._sizeLods[s],w=3*g*(s>_-as?s-_+as:0),S=4*(this._cubeSize-g);Mr(t,w,S,3*g,2*g),l.setRenderTarget(t),l.render(f,_a)}};function Dx(i){let e=[],t=[],n=[],s=i,r=i-as+1+ef.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-as?l=ef[a-i+as-1]:a===0&&(l=0),t.push(l);let c=1/(o-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,m=6,y=3,x=2,p=1,b=new Float32Array(y*m*d),_=new Float32Array(x*m*d),g=new Float32Array(p*m*d);for(let S=0;S<d;S++){let E=S%3*2/3-1,T=S>2?0:-1,M=[E,T,0,E+2/3,T,0,E+2/3,T+1,0,E,T,0,E+2/3,T+1,0,E,T+1,0];b.set(M,y*m*S),_.set(u,x*m*S);let v=[S,S,S,S,S,S];g.set(v,p*m*S)}let w=new Nn;w.setAttribute("position",new rn(b,y)),w.setAttribute("uv",new rn(_,x)),w.setAttribute("faceIndex",new rn(g,p)),n.push(new ln(w,null)),s>as&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function nf(i,e,t){let n=new Hn(i,e,t);return n.texture.mapping=da,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Mr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Lx(i,e,t){return new Fn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Ix,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Pc(),fragmentShader:`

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
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function Ux(i,e,t){let n=new Float32Array(Ns),s=new Y(0,1,0);return new Fn({name:"SphericalGaussianBlur",defines:{n:Ns,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Pc(),fragmentShader:`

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
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function sf(){return new Fn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Pc(),fragmentShader:`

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
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function rf(){return new Fn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Pc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function Pc(){return`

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
	`}function Nx(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===gr||l===Go,h=l===Is||l===Ps;if(c||h){let f=e.get(o),u=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new Rc(i)),f=c?t.fromEquirectangular(o,f):t.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{let d=o.image;return c&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new Rc(i)),f=c?t.fromEquirectangular(o):t.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Fx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&lr("WebGLRenderer: "+n+" extension not supported."),s}}}function Ox(i,e,t,n){let s={},r=new WeakMap;function a(f){let u=f.target;u.index!==null&&e.remove(u.index);for(let m in u.attributes)e.remove(u.attributes[m]);u.removeEventListener("dispose",a),delete s[u.id];let d=r.get(u);d&&(e.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(f,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,t.memory.geometries++),u}function l(f){let u=f.attributes;for(let d in u)e.update(u[d],i.ARRAY_BUFFER)}function c(f){let u=[],d=f.index,m=f.attributes.position,y=0;if(d!==null){let b=d.array;y=d.version;for(let _=0,g=b.length;_<g;_+=3){let w=b[_+0],S=b[_+1],E=b[_+2];u.push(w,S,S,E,E,w)}}else if(m!==void 0){let b=m.array;y=m.version;for(let _=0,g=b.length/3-1;_<g;_+=3){let w=_+0,S=_+1,E=_+2;u.push(w,S,S,E,E,w)}}else return;let x=new(Xl(u)?Jr:$r)(u,1);x.version=y;let p=r.get(f);p&&e.remove(p),r.set(f,x)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function Bx(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function c(u,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,u*a,m),t.update(d,n,m))}function h(u,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,m);let x=0;for(let p=0;p<m;p++)x+=d[p];t.update(x,n,1)}function f(u,d,m,y){if(m===0)return;let x=e.get("WEBGL_multi_draw");if(x===null)for(let p=0;p<u.length;p++)c(u[p]/a,d[p],y[p]);else{x.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,y,0,m);let p=0;for(let b=0;b<m;b++)p+=d[b]*y[b];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function zx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:dt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function kx(i,e,t){let n=new WeakMap,s=new Yt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let M=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",M)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],_=0;d===!0&&(_=1),m===!0&&(_=2),y===!0&&(_=3);let g=o.attributes.position.count*_,w=1;g>e.maxTextureSize&&(w=Math.ceil(g/e.maxTextureSize),g=e.maxTextureSize);let S=new Float32Array(g*w*4*f),E=new Ts(S,g,w,f);E.type=fi,E.needsUpdate=!0;let T=_*4;for(let v=0;v<f;v++){let C=x[v],P=p[v],U=b[v],N=g*w*4*v;for(let F=0;F<C.count;F++){let k=F*T;d===!0&&(s.fromBufferAttribute(C,F),S[N+k+0]=s.x,S[N+k+1]=s.y,S[N+k+2]=s.z,S[N+k+3]=0),m===!0&&(s.fromBufferAttribute(P,F),S[N+k+4]=s.x,S[N+k+5]=s.y,S[N+k+6]=s.z,S[N+k+7]=0),y===!0&&(s.fromBufferAttribute(U,F),S[N+k+8]=s.x,S[N+k+9]=s.y,S[N+k+10]=s.z,S[N+k+11]=U.itemSize===4?s.w:1)}}u={count:f,texture:E,size:new ct(g,w)},n.set(o,u),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Vx(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,f=e.get(l,h);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var wf=new cn,af=new Es(1,1),Tf=new Ts,Af=new vo,Ef=new Kr,of=[],cf=[],lf=new Float32Array(16),hf=new Float32Array(9),uf=new Float32Array(4);function wr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=of[s];if(r===void 0&&(r=new Float32Array(s),of[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function hn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function un(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Dc(i,e){let t=cf[e];t===void 0&&(t=new Int32Array(e),cf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Gx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Hx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;i.uniform2fv(this.addr,e),un(t,e)}}function Wx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(hn(t,e))return;i.uniform3fv(this.addr,e),un(t,e)}}function Xx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;i.uniform4fv(this.addr,e),un(t,e)}}function qx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),un(t,e)}else{if(hn(t,n))return;uf.set(n),i.uniformMatrix2fv(this.addr,!1,uf),un(t,n)}}function Yx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),un(t,e)}else{if(hn(t,n))return;hf.set(n),i.uniformMatrix3fv(this.addr,!1,hf),un(t,n)}}function Zx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),un(t,e)}else{if(hn(t,n))return;lf.set(n),i.uniformMatrix4fv(this.addr,!1,lf),un(t,n)}}function $x(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Jx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;i.uniform2iv(this.addr,e),un(t,e)}}function jx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;i.uniform3iv(this.addr,e),un(t,e)}}function Kx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;i.uniform4iv(this.addr,e),un(t,e)}}function Qx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function eg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;i.uniform2uiv(this.addr,e),un(t,e)}}function tg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;i.uniform3uiv(this.addr,e),un(t,e)}}function ng(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;i.uniform4uiv(this.addr,e),un(t,e)}}function ig(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(af.compareFunction=Gl,r=af):r=wf,t.setTexture2D(e||r,s)}function sg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Af,s)}function rg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Ef,s)}function ag(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Tf,s)}function og(i){switch(i){case 5126:return Gx;case 35664:return Hx;case 35665:return Wx;case 35666:return Xx;case 35674:return qx;case 35675:return Yx;case 35676:return Zx;case 5124:case 35670:return $x;case 35667:case 35671:return Jx;case 35668:case 35672:return jx;case 35669:case 35673:return Kx;case 5125:return Qx;case 36294:return eg;case 36295:return tg;case 36296:return ng;case 35678:case 36198:case 36298:case 36306:case 35682:return ig;case 35679:case 36299:case 36307:return sg;case 35680:case 36300:case 36308:case 36293:return rg;case 36289:case 36303:case 36311:case 36292:return ag}}function cg(i,e){i.uniform1fv(this.addr,e)}function lg(i,e){let t=wr(e,this.size,2);i.uniform2fv(this.addr,t)}function hg(i,e){let t=wr(e,this.size,3);i.uniform3fv(this.addr,t)}function ug(i,e){let t=wr(e,this.size,4);i.uniform4fv(this.addr,t)}function fg(i,e){let t=wr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function dg(i,e){let t=wr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function pg(i,e){let t=wr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function mg(i,e){i.uniform1iv(this.addr,e)}function xg(i,e){i.uniform2iv(this.addr,e)}function gg(i,e){i.uniform3iv(this.addr,e)}function vg(i,e){i.uniform4iv(this.addr,e)}function _g(i,e){i.uniform1uiv(this.addr,e)}function yg(i,e){i.uniform2uiv(this.addr,e)}function bg(i,e){i.uniform3uiv(this.addr,e)}function Mg(i,e){i.uniform4uiv(this.addr,e)}function Sg(i,e,t){let n=this.cache,s=e.length,r=Dc(t,s);hn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||wf,r[a])}function wg(i,e,t){let n=this.cache,s=e.length,r=Dc(t,s);hn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Af,r[a])}function Tg(i,e,t){let n=this.cache,s=e.length,r=Dc(t,s);hn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Ef,r[a])}function Ag(i,e,t){let n=this.cache,s=e.length,r=Dc(t,s);hn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Tf,r[a])}function Eg(i){switch(i){case 5126:return cg;case 35664:return lg;case 35665:return hg;case 35666:return ug;case 35674:return fg;case 35675:return dg;case 35676:return pg;case 5124:case 35670:return mg;case 35667:case 35671:return xg;case 35668:case 35672:return gg;case 35669:case 35673:return vg;case 5125:return _g;case 36294:return yg;case 36295:return bg;case 36296:return Mg;case 35678:case 36198:case 36298:case 36306:case 35682:return Sg;case 35679:case 36299:case 36307:return wg;case 35680:case 36300:case 36308:case 36293:return Tg;case 36289:case 36303:case 36311:case 36292:return Ag}}var ih=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=og(t.type)}},sh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Eg(t.type)}},rh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},nh=/(\w+)(\])?(\[|\.)?/g;function ff(i,e){i.seq.push(e),i.map[e.id]=e}function Cg(i,e,t){let n=i.name,s=n.length;for(nh.lastIndex=0;;){let r=nh.exec(n),a=nh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){ff(t,c===void 0?new ih(o,i,e):new sh(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new rh(o),ff(t,f)),t=f}}}var Sr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Cg(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function df(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Rg=37297,Ig=0;function Pg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var pf=new ut;function Dg(i){Mt._getMatrix(pf,Mt.workingColorSpace,i);let e=`mat3( ${pf.elements.map(t=>t.toFixed(4))} )`;switch(Mt.getTransfer(i)){case Wr:return[e,"LinearTransferOETF"];case Rt:return[e,"sRGBTransferOETF"];default:return ot("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function mf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Pg(i.getShaderSource(e),o)}else return r}function Lg(i,e){let t=Dg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Ug(i,e){let t;switch(e){case Cu:t="Linear";break;case Ru:t="Reinhard";break;case Iu:t="Cineon";break;case Pu:t="ACESFilmic";break;case Lu:t="AgX";break;case Uu:t="Neutral";break;case Du:t="Custom";break;default:ot("WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Cc=new Y;function Ng(){Mt.getLuminanceCoefficients(Cc);let i=Cc.x.toFixed(4),e=Cc.y.toFixed(4),t=Cc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ya).join(`
`)}function Og(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Bg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ya(i){return i!==""}function xf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function gf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var zg=/^[ \t]*#include +<([\w\d./]+)>/gm;function ah(i){return i.replace(zg,Vg)}var kg=new Map;function Vg(i,e){let t=rt[e];if(t===void 0){let n=kg.get(e);if(n!==void 0)t=rt[n],ot('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ah(t)}var Gg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vf(i){return i.replace(Gg,Hg)}function Hg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function _f(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Wg(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===fa?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===ou?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ti&&(e="SHADOWMAP_TYPE_VSM"),e}function Xg(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Is:case Ps:e="ENVMAP_TYPE_CUBE";break;case da:e="ENVMAP_TYPE_CUBE_UV";break}return e}function qg(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ps&&(e="ENVMAP_MODE_REFRACTION"),e}function Yg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Vo:e="ENVMAP_BLENDING_MULTIPLY";break;case Au:e="ENVMAP_BLENDING_MIX";break;case Eu:e="ENVMAP_BLENDING_ADD";break}return e}function Zg(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function $g(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Wg(t),c=Xg(t),h=qg(t),f=Yg(t),u=Zg(t),d=Fg(t),m=Og(r),y=s.createProgram(),x,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ya).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ya).join(`
`),p.length>0&&(p+=`
`)):(x=[_f(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ya).join(`
`),p=[_f(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Wi?"#define TONE_MAPPING":"",t.toneMapping!==Wi?rt.tonemapping_pars_fragment:"",t.toneMapping!==Wi?Ug("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,Lg("linearToOutputTexel",t.outputColorSpace),Ng(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ya).join(`
`)),a=ah(a),a=xf(a,t),a=gf(a,t),o=ah(o),o=xf(o,t),o=gf(o,t),a=vf(a),o=vf(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===Wl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Wl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=b+x+a,g=b+p+o,w=df(s,s.VERTEX_SHADER,_),S=df(s,s.FRAGMENT_SHADER,g);s.attachShader(y,w),s.attachShader(y,S),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function E(C){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(y)||"",U=s.getShaderInfoLog(w)||"",N=s.getShaderInfoLog(S)||"",F=P.trim(),k=U.trim(),X=N.trim(),z=!0,te=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,w,S);else{let ne=mf(s,w,"vertex"),ae=mf(s,S,"fragment");dt("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+F+`
`+ne+`
`+ae)}else F!==""?ot("WebGLProgram: Program Info Log:",F):(k===""||X==="")&&(te=!1);te&&(C.diagnostics={runnable:z,programLog:F,vertexShader:{log:k,prefix:x},fragmentShader:{log:X,prefix:p}})}s.deleteShader(w),s.deleteShader(S),T=new Sr(s,y),M=Bg(s,y)}let T;this.getUniforms=function(){return T===void 0&&E(this),T};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(y,Rg)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ig++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=w,this.fragmentShader=S,this}var Jg=0,oh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ch(e),t.set(e,n)),n}},ch=class{constructor(e){this.id=Jg++,this.code=e,this.usedTimes=0}};function jg(i,e,t,n,s,r,a){let o=new Yr,l=new oh,c=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(M){return c.add(M),M===0?"uv":`uv${M}`}function x(M,v,C,P,U){let N=P.fog,F=U.geometry,k=M.isMeshStandardMaterial?P.environment:null,X=(M.isMeshStandardMaterial?t:e).get(M.envMap||k),z=X&&X.mapping===da?X.image.height:null,te=m[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&ot("WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let ne=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ae=ne!==void 0?ne.length:0,ye=0;F.morphAttributes.position!==void 0&&(ye=1),F.morphAttributes.normal!==void 0&&(ye=2),F.morphAttributes.color!==void 0&&(ye=3);let Pe,we,Ye,q;if(te){let St=Ci[te];Pe=St.vertexShader,we=St.fragmentShader}else Pe=M.vertexShader,we=M.fragmentShader,l.update(M),Ye=l.getVertexShaderID(M),q=l.getFragmentShaderID(M);let ee=i.getRenderTarget(),me=i.state.buffers.depth.getReversed(),Ae=U.isInstancedMesh===!0,be=U.isBatchedMesh===!0,Ge=!!M.map,De=!!M.matcap,Ee=!!X,We=!!M.aoMap,L=!!M.lightMap,Ce=!!M.bumpMap,Ue=!!M.normalMap,le=!!M.displacementMap,ie=!!M.emissiveMap,ze=!!M.metalnessMap,ue=!!M.roughnessMap,qe=M.anisotropy>0,D=M.clearcoat>0,A=M.dispersion>0,V=M.iridescence>0,j=M.sheen>0,Q=M.transmission>0,W=qe&&!!M.anisotropyMap,de=D&&!!M.clearcoatMap,oe=D&&!!M.clearcoatNormalMap,Oe=D&&!!M.clearcoatRoughnessMap,Ne=V&&!!M.iridescenceMap,se=V&&!!M.iridescenceThicknessMap,he=j&&!!M.sheenColorMap,Ze=j&&!!M.sheenRoughnessMap,ve=!!M.specularMap,Re=!!M.specularColorMap,nt=!!M.specularIntensityMap,O=Q&&!!M.transmissionMap,xe=Q&&!!M.thicknessMap,pe=!!M.gradientMap,_e=!!M.alphaMap,fe=M.alphaTest>0,re=!!M.alphaHash,Se=!!M.extensions,it=Wi;M.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(it=i.toneMapping);let yt={shaderID:te,shaderType:M.type,shaderName:M.name,vertexShader:Pe,fragmentShader:we,defines:M.defines,customVertexShaderID:Ye,customFragmentShaderID:q,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:be,batchingColor:be&&U._colorsTexture!==null,instancing:Ae,instancingColor:Ae&&U.instanceColor!==null,instancingMorph:Ae&&U.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ee===null?i.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:zi,alphaToCoverage:!!M.alphaToCoverage,map:Ge,matcap:De,envMap:Ee,envMapMode:Ee&&X.mapping,envMapCubeUVHeight:z,aoMap:We,lightMap:L,bumpMap:Ce,normalMap:Ue,displacementMap:u&&le,emissiveMap:ie,normalMapObjectSpace:Ue&&M.normalMapType===Ou,normalMapTangentSpace:Ue&&M.normalMapType===Ac,metalnessMap:ze,roughnessMap:ue,anisotropy:qe,anisotropyMap:W,clearcoat:D,clearcoatMap:de,clearcoatNormalMap:oe,clearcoatRoughnessMap:Oe,dispersion:A,iridescence:V,iridescenceMap:Ne,iridescenceThicknessMap:se,sheen:j,sheenColorMap:he,sheenRoughnessMap:Ze,specularMap:ve,specularColorMap:Re,specularIntensityMap:nt,transmission:Q,transmissionMap:O,thicknessMap:xe,gradientMap:pe,opaque:M.transparent===!1&&M.blending===Ss&&M.alphaToCoverage===!1,alphaMap:_e,alphaTest:fe,alphaHash:re,combine:M.combine,mapUv:Ge&&y(M.map.channel),aoMapUv:We&&y(M.aoMap.channel),lightMapUv:L&&y(M.lightMap.channel),bumpMapUv:Ce&&y(M.bumpMap.channel),normalMapUv:Ue&&y(M.normalMap.channel),displacementMapUv:le&&y(M.displacementMap.channel),emissiveMapUv:ie&&y(M.emissiveMap.channel),metalnessMapUv:ze&&y(M.metalnessMap.channel),roughnessMapUv:ue&&y(M.roughnessMap.channel),anisotropyMapUv:W&&y(M.anisotropyMap.channel),clearcoatMapUv:de&&y(M.clearcoatMap.channel),clearcoatNormalMapUv:oe&&y(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Oe&&y(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ne&&y(M.iridescenceMap.channel),iridescenceThicknessMapUv:se&&y(M.iridescenceThicknessMap.channel),sheenColorMapUv:he&&y(M.sheenColorMap.channel),sheenRoughnessMapUv:Ze&&y(M.sheenRoughnessMap.channel),specularMapUv:ve&&y(M.specularMap.channel),specularColorMapUv:Re&&y(M.specularColorMap.channel),specularIntensityMapUv:nt&&y(M.specularIntensityMap.channel),transmissionMapUv:O&&y(M.transmissionMap.channel),thicknessMapUv:xe&&y(M.thicknessMap.channel),alphaMapUv:_e&&y(M.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Ue||qe),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!F.attributes.uv&&(Ge||_e),fog:!!N,useFog:M.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:me,skinning:U.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:ye,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:it,decodeVideoTexture:Ge&&M.map.isVideoTexture===!0&&Mt.getTransfer(M.map.colorSpace)===Rt,decodeVideoTextureEmissive:ie&&M.emissiveMap.isVideoTexture===!0&&Mt.getTransfer(M.emissiveMap.colorSpace)===Rt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Bt,flipSided:M.side===Dn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Se&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Se&&M.extensions.multiDraw===!0||be)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return yt.vertexUv1s=c.has(1),yt.vertexUv2s=c.has(2),yt.vertexUv3s=c.has(3),c.clear(),yt}function p(M){let v=[];if(M.shaderID?v.push(M.shaderID):(v.push(M.customVertexShaderID),v.push(M.customFragmentShaderID)),M.defines!==void 0)for(let C in M.defines)v.push(C),v.push(M.defines[C]);return M.isRawShaderMaterial===!1&&(b(v,M),_(v,M),v.push(i.outputColorSpace)),v.push(M.customProgramCacheKey),v.join()}function b(M,v){M.push(v.precision),M.push(v.outputColorSpace),M.push(v.envMapMode),M.push(v.envMapCubeUVHeight),M.push(v.mapUv),M.push(v.alphaMapUv),M.push(v.lightMapUv),M.push(v.aoMapUv),M.push(v.bumpMapUv),M.push(v.normalMapUv),M.push(v.displacementMapUv),M.push(v.emissiveMapUv),M.push(v.metalnessMapUv),M.push(v.roughnessMapUv),M.push(v.anisotropyMapUv),M.push(v.clearcoatMapUv),M.push(v.clearcoatNormalMapUv),M.push(v.clearcoatRoughnessMapUv),M.push(v.iridescenceMapUv),M.push(v.iridescenceThicknessMapUv),M.push(v.sheenColorMapUv),M.push(v.sheenRoughnessMapUv),M.push(v.specularMapUv),M.push(v.specularColorMapUv),M.push(v.specularIntensityMapUv),M.push(v.transmissionMapUv),M.push(v.thicknessMapUv),M.push(v.combine),M.push(v.fogExp2),M.push(v.sizeAttenuation),M.push(v.morphTargetsCount),M.push(v.morphAttributeCount),M.push(v.numDirLights),M.push(v.numPointLights),M.push(v.numSpotLights),M.push(v.numSpotLightMaps),M.push(v.numHemiLights),M.push(v.numRectAreaLights),M.push(v.numDirLightShadows),M.push(v.numPointLightShadows),M.push(v.numSpotLightShadows),M.push(v.numSpotLightShadowsWithMaps),M.push(v.numLightProbes),M.push(v.shadowMapType),M.push(v.toneMapping),M.push(v.numClippingPlanes),M.push(v.numClipIntersection),M.push(v.depthPacking)}function _(M,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),v.gradientMap&&o.enable(22),M.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),M.push(o.mask)}function g(M){let v=m[M.type],C;if(v){let P=Ci[v];C=Zu.clone(P.uniforms)}else C=M.uniforms;return C}function w(M,v){let C;for(let P=0,U=h.length;P<U;P++){let N=h[P];if(N.cacheKey===v){C=N,++C.usedTimes;break}}return C===void 0&&(C=new $g(i,v,M,r),h.push(C)),C}function S(M){if(--M.usedTimes===0){let v=h.indexOf(M);h[v]=h[h.length-1],h.pop(),M.destroy()}}function E(M){l.remove(M)}function T(){l.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:g,acquireProgram:w,releaseProgram:S,releaseShaderCache:E,programs:h,dispose:T}}function Kg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Qg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function yf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function bf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f,u,d,m,y,x){let p=i[e];return p===void 0?(p={id:f.id,object:f,geometry:u,material:d,groupOrder:m,renderOrder:f.renderOrder,z:y,group:x},i[e]=p):(p.id=f.id,p.object=f,p.geometry=u,p.material=d,p.groupOrder=m,p.renderOrder=f.renderOrder,p.z=y,p.group=x),e++,p}function o(f,u,d,m,y,x){let p=a(f,u,d,m,y,x);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function l(f,u,d,m,y,x){let p=a(f,u,d,m,y,x);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(f,u){t.length>1&&t.sort(f||Qg),n.length>1&&n.sort(u||yf),s.length>1&&s.sort(u||yf)}function h(){for(let f=e,u=i.length;f<u;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function e1(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new bf,i.set(n,[a])):s>=r.length?(a=new bf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function t1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new Y,color:new $e};break;case"SpotLight":t={position:new Y,direction:new Y,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Y,color:new $e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Y,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":t={color:new $e,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return i[e.id]=t,t}}}function n1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var i1=0;function s1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function r1(i){let e=new t1,t=n1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new Y);let s=new Y,r=new It,a=new It;function o(c){let h=0,f=0,u=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,m=0,y=0,x=0,p=0,b=0,_=0,g=0,w=0,S=0,E=0;c.sort(s1);for(let M=0,v=c.length;M<v;M++){let C=c[M],P=C.color,U=C.intensity,N=C.distance,F=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=P.r*U,f+=P.g*U,u+=P.b*U;else if(C.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(C.sh.coefficients[k],U);E++}else if(C.isDirectionalLight){let k=e.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let X=C.shadow,z=t.get(C);z.shadowIntensity=X.intensity,z.shadowBias=X.bias,z.shadowNormalBias=X.normalBias,z.shadowRadius=X.radius,z.shadowMapSize=X.mapSize,n.directionalShadow[d]=z,n.directionalShadowMap[d]=F,n.directionalShadowMatrix[d]=C.shadow.matrix,b++}n.directional[d]=k,d++}else if(C.isSpotLight){let k=e.get(C);k.position.setFromMatrixPosition(C.matrixWorld),k.color.copy(P).multiplyScalar(U),k.distance=N,k.coneCos=Math.cos(C.angle),k.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),k.decay=C.decay,n.spot[y]=k;let X=C.shadow;if(C.map&&(n.spotLightMap[w]=C.map,w++,X.updateMatrices(C),C.castShadow&&S++),n.spotLightMatrix[y]=X.matrix,C.castShadow){let z=t.get(C);z.shadowIntensity=X.intensity,z.shadowBias=X.bias,z.shadowNormalBias=X.normalBias,z.shadowRadius=X.radius,z.shadowMapSize=X.mapSize,n.spotShadow[y]=z,n.spotShadowMap[y]=F,g++}y++}else if(C.isRectAreaLight){let k=e.get(C);k.color.copy(P).multiplyScalar(U),k.halfWidth.set(C.width*.5,0,0),k.halfHeight.set(0,C.height*.5,0),n.rectArea[x]=k,x++}else if(C.isPointLight){let k=e.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),k.distance=C.distance,k.decay=C.decay,C.castShadow){let X=C.shadow,z=t.get(C);z.shadowIntensity=X.intensity,z.shadowBias=X.bias,z.shadowNormalBias=X.normalBias,z.shadowRadius=X.radius,z.shadowMapSize=X.mapSize,z.shadowCameraNear=X.camera.near,z.shadowCameraFar=X.camera.far,n.pointShadow[m]=z,n.pointShadowMap[m]=F,n.pointShadowMatrix[m]=C.shadow.matrix,_++}n.point[m]=k,m++}else if(C.isHemisphereLight){let k=e.get(C);k.skyColor.copy(C.color).multiplyScalar(U),k.groundColor.copy(C.groundColor).multiplyScalar(U),n.hemi[p]=k,p++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Te.LTC_FLOAT_1,n.rectAreaLTC2=Te.LTC_FLOAT_2):(n.rectAreaLTC1=Te.LTC_HALF_1,n.rectAreaLTC2=Te.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let T=n.hash;(T.directionalLength!==d||T.pointLength!==m||T.spotLength!==y||T.rectAreaLength!==x||T.hemiLength!==p||T.numDirectionalShadows!==b||T.numPointShadows!==_||T.numSpotShadows!==g||T.numSpotMaps!==w||T.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=y,n.rectArea.length=x,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=g,n.spotShadowMap.length=g,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=g+w-S,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=E,T.directionalLength=d,T.pointLength=m,T.spotLength=y,T.rectAreaLength=x,T.hemiLength=p,T.numDirectionalShadows=b,T.numPointShadows=_,T.numSpotShadows=g,T.numSpotMaps=w,T.numLightProbes=E,n.version=i1++)}function l(c,h){let f=0,u=0,d=0,m=0,y=0,x=h.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){let _=c[p];if(_.isDirectionalLight){let g=n.directional[f];g.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(x),f++}else if(_.isSpotLight){let g=n.spot[d];g.position.setFromMatrixPosition(_.matrixWorld),g.position.applyMatrix4(x),g.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(x),d++}else if(_.isRectAreaLight){let g=n.rectArea[m];g.position.setFromMatrixPosition(_.matrixWorld),g.position.applyMatrix4(x),a.identity(),r.copy(_.matrixWorld),r.premultiply(x),a.extractRotation(r),g.halfWidth.set(_.width*.5,0,0),g.halfHeight.set(0,_.height*.5,0),g.halfWidth.applyMatrix4(a),g.halfHeight.applyMatrix4(a),m++}else if(_.isPointLight){let g=n.point[u];g.position.setFromMatrixPosition(_.matrixWorld),g.position.applyMatrix4(x),u++}else if(_.isHemisphereLight){let g=n.hemi[y];g.direction.setFromMatrixPosition(_.matrixWorld),g.direction.transformDirection(x),y++}}}return{setup:o,setupView:l,state:n}}function Mf(i){let e=new r1(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function a1(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Mf(i),e.set(s,[o])):r>=a.length?(o=new Mf(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var o1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,c1=`uniform sampler2D shadow_pass;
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
}`;function l1(i,e,t){let n=new is,s=new ct,r=new ct,a=new Yt,o=new xr({depthPacking:Tc}),l=new So,c={},h=t.maxTextureSize,f={[Bi]:Dn,[Dn]:Bi,[Bt]:Bt},u=new Fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:o1,fragmentShader:c1}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new Nn;m.setAttribute("position",new rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ln(m,u),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fa;let p=this.type;this.render=function(S,E,T){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||S.length===0)return;let M=i.getRenderTarget(),v=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),P=i.state;P.setBlending(Ai),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let U=p!==Ti&&this.type===Ti,N=p===Ti&&this.type!==Ti;for(let F=0,k=S.length;F<k;F++){let X=S[F],z=X.shadow;if(z===void 0){ot("WebGLShadowMap:",X,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let te=z.getFrameExtents();if(s.multiply(te),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/te.x),s.x=r.x*te.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/te.y),s.y=r.y*te.y,z.mapSize.y=r.y)),z.map===null||U===!0||N===!0){let ae=this.type!==Ti?{minFilter:Un,magFilter:Un}:{};z.map!==null&&z.map.dispose(),z.map=new Hn(s.x,s.y,ae),z.map.texture.name=X.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();let ne=z.getViewportCount();for(let ae=0;ae<ne;ae++){let ye=z.getViewport(ae);a.set(r.x*ye.x,r.y*ye.y,r.x*ye.z,r.y*ye.w),P.viewport(a),z.updateMatrices(X,ae),n=z.getFrustum(),g(E,T,z.camera,X,this.type)}z.isPointLightShadow!==!0&&this.type===Ti&&b(z,T),z.needsUpdate=!1}p=this.type,x.needsUpdate=!1,i.setRenderTarget(M,v,C)};function b(S,E){let T=e.update(y);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Hn(s.x,s.y)),u.uniforms.shadow_pass.value=S.map.texture,u.uniforms.resolution.value=S.mapSize,u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(E,null,T,u,y,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(E,null,T,d,y,null)}function _(S,E,T,M){let v=null,C=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)v=C;else if(v=T.isPointLight===!0?l:o,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let P=v.uuid,U=E.uuid,N=c[P];N===void 0&&(N={},c[P]=N);let F=N[U];F===void 0&&(F=v.clone(),N[U]=F,E.addEventListener("dispose",w)),v=F}if(v.visible=E.visible,v.wireframe=E.wireframe,M===Ti?v.side=E.shadowSide!==null?E.shadowSide:E.side:v.side=E.shadowSide!==null?E.shadowSide:f[E.side],v.alphaMap=E.alphaMap,v.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,v.map=E.map,v.clipShadows=E.clipShadows,v.clippingPlanes=E.clippingPlanes,v.clipIntersection=E.clipIntersection,v.displacementMap=E.displacementMap,v.displacementScale=E.displacementScale,v.displacementBias=E.displacementBias,v.wireframeLinewidth=E.wireframeLinewidth,v.linewidth=E.linewidth,T.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let P=i.properties.get(v);P.light=T}return v}function g(S,E,T,M,v){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&v===Ti)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);let U=e.update(S),N=S.material;if(Array.isArray(N)){let F=U.groups;for(let k=0,X=F.length;k<X;k++){let z=F[k],te=N[z.materialIndex];if(te&&te.visible){let ne=_(S,te,M,v);S.onBeforeShadow(i,S,E,T,U,ne,z),i.renderBufferDirect(T,null,U,ne,S,z),S.onAfterShadow(i,S,E,T,U,ne,z)}}}else if(N.visible){let F=_(S,N,M,v);S.onBeforeShadow(i,S,E,T,U,F,null),i.renderBufferDirect(T,null,U,F,S,null),S.onAfterShadow(i,S,E,T,U,F,null)}}let P=S.children;for(let U=0,N=P.length;U<N;U++)g(P[U],E,T,M,v)}function w(S){S.target.removeEventListener("dispose",w);for(let T in c){let M=c[T],v=S.target.uuid;v in M&&(M[v].dispose(),delete M[v])}}}var h1={[Uo]:No,[Fo]:zo,[Oo]:ko,[ws]:Bo,[No]:Uo,[zo]:Fo,[ko]:Oo,[Bo]:ws};function u1(i,e){function t(){let O=!1,xe=new Yt,pe=null,_e=new Yt(0,0,0,0);return{setMask:function(fe){pe!==fe&&!O&&(i.colorMask(fe,fe,fe,fe),pe=fe)},setLocked:function(fe){O=fe},setClear:function(fe,re,Se,it,yt){yt===!0&&(fe*=it,re*=it,Se*=it),xe.set(fe,re,Se,it),_e.equals(xe)===!1&&(i.clearColor(fe,re,Se,it),_e.copy(xe))},reset:function(){O=!1,pe=null,_e.set(-1,0,0,0)}}}function n(){let O=!1,xe=!1,pe=null,_e=null,fe=null;return{setReversed:function(re){if(xe!==re){let Se=e.get("EXT_clip_control");re?Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.ZERO_TO_ONE_EXT):Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.NEGATIVE_ONE_TO_ONE_EXT),xe=re;let it=fe;fe=null,this.setClear(it)}},getReversed:function(){return xe},setTest:function(re){re?ee(i.DEPTH_TEST):me(i.DEPTH_TEST)},setMask:function(re){pe!==re&&!O&&(i.depthMask(re),pe=re)},setFunc:function(re){if(xe&&(re=h1[re]),_e!==re){switch(re){case Uo:i.depthFunc(i.NEVER);break;case No:i.depthFunc(i.ALWAYS);break;case Fo:i.depthFunc(i.LESS);break;case ws:i.depthFunc(i.LEQUAL);break;case Oo:i.depthFunc(i.EQUAL);break;case Bo:i.depthFunc(i.GEQUAL);break;case zo:i.depthFunc(i.GREATER);break;case ko:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_e=re}},setLocked:function(re){O=re},setClear:function(re){fe!==re&&(xe&&(re=1-re),i.clearDepth(re),fe=re)},reset:function(){O=!1,pe=null,_e=null,fe=null,xe=!1}}}function s(){let O=!1,xe=null,pe=null,_e=null,fe=null,re=null,Se=null,it=null,yt=null;return{setTest:function(St){O||(St?ee(i.STENCIL_TEST):me(i.STENCIL_TEST))},setMask:function(St){xe!==St&&!O&&(i.stencilMask(St),xe=St)},setFunc:function(St,zn,Ln){(pe!==St||_e!==zn||fe!==Ln)&&(i.stencilFunc(St,zn,Ln),pe=St,_e=zn,fe=Ln)},setOp:function(St,zn,Ln){(re!==St||Se!==zn||it!==Ln)&&(i.stencilOp(St,zn,Ln),re=St,Se=zn,it=Ln)},setLocked:function(St){O=St},setClear:function(St){yt!==St&&(i.clearStencil(St),yt=St)},reset:function(){O=!1,xe=null,pe=null,_e=null,fe=null,re=null,Se=null,it=null,yt=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},f={},u=new WeakMap,d=[],m=null,y=!1,x=null,p=null,b=null,_=null,g=null,w=null,S=null,E=new $e(0,0,0),T=0,M=!1,v=null,C=null,P=null,U=null,N=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,X=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(z)[1]),k=X>=1):z.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),k=X>=2);let te=null,ne={},ae=i.getParameter(i.SCISSOR_BOX),ye=i.getParameter(i.VIEWPORT),Pe=new Yt().fromArray(ae),we=new Yt().fromArray(ye);function Ye(O,xe,pe,_e){let fe=new Uint8Array(4),re=i.createTexture();i.bindTexture(O,re),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Se=0;Se<pe;Se++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(xe,0,i.RGBA,1,1,_e,0,i.RGBA,i.UNSIGNED_BYTE,fe):i.texImage2D(xe+Se,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,fe);return re}let q={};q[i.TEXTURE_2D]=Ye(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=Ye(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=Ye(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=Ye(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ee(i.DEPTH_TEST),a.setFunc(ws),Ce(!1),Ue(Pl),ee(i.CULL_FACE),We(Ai);function ee(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function me(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function Ae(O,xe){return f[O]!==xe?(i.bindFramebuffer(O,xe),f[O]=xe,O===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=xe),O===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=xe),!0):!1}function be(O,xe){let pe=d,_e=!1;if(O){pe=u.get(xe),pe===void 0&&(pe=[],u.set(xe,pe));let fe=O.textures;if(pe.length!==fe.length||pe[0]!==i.COLOR_ATTACHMENT0){for(let re=0,Se=fe.length;re<Se;re++)pe[re]=i.COLOR_ATTACHMENT0+re;pe.length=fe.length,_e=!0}}else pe[0]!==i.BACK&&(pe[0]=i.BACK,_e=!0);_e&&i.drawBuffers(pe)}function Ge(O){return m!==O?(i.useProgram(O),m=O,!0):!1}let De={[ns]:i.FUNC_ADD,[lu]:i.FUNC_SUBTRACT,[hu]:i.FUNC_REVERSE_SUBTRACT};De[uu]=i.MIN,De[fu]=i.MAX;let Ee={[du]:i.ZERO,[pu]:i.ONE,[mu]:i.SRC_COLOR,[uo]:i.SRC_ALPHA,[bu]:i.SRC_ALPHA_SATURATE,[_u]:i.DST_COLOR,[gu]:i.DST_ALPHA,[xu]:i.ONE_MINUS_SRC_COLOR,[fo]:i.ONE_MINUS_SRC_ALPHA,[yu]:i.ONE_MINUS_DST_COLOR,[vu]:i.ONE_MINUS_DST_ALPHA,[Mu]:i.CONSTANT_COLOR,[Su]:i.ONE_MINUS_CONSTANT_COLOR,[wu]:i.CONSTANT_ALPHA,[Tu]:i.ONE_MINUS_CONSTANT_ALPHA};function We(O,xe,pe,_e,fe,re,Se,it,yt,St){if(O===Ai){y===!0&&(me(i.BLEND),y=!1);return}if(y===!1&&(ee(i.BLEND),y=!0),O!==cu){if(O!==x||St!==M){if((p!==ns||g!==ns)&&(i.blendEquation(i.FUNC_ADD),p=ns,g=ns),St)switch(O){case Ss:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dl:i.blendFunc(i.ONE,i.ONE);break;case Ll:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ul:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:dt("WebGLState: Invalid blending: ",O);break}else switch(O){case Ss:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ll:dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ul:dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:dt("WebGLState: Invalid blending: ",O);break}b=null,_=null,w=null,S=null,E.set(0,0,0),T=0,x=O,M=St}return}fe=fe||xe,re=re||pe,Se=Se||_e,(xe!==p||fe!==g)&&(i.blendEquationSeparate(De[xe],De[fe]),p=xe,g=fe),(pe!==b||_e!==_||re!==w||Se!==S)&&(i.blendFuncSeparate(Ee[pe],Ee[_e],Ee[re],Ee[Se]),b=pe,_=_e,w=re,S=Se),(it.equals(E)===!1||yt!==T)&&(i.blendColor(it.r,it.g,it.b,yt),E.copy(it),T=yt),x=O,M=!1}function L(O,xe){O.side===Bt?me(i.CULL_FACE):ee(i.CULL_FACE);let pe=O.side===Dn;xe&&(pe=!pe),Ce(pe),O.blending===Ss&&O.transparent===!1?We(Ai):We(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let _e=O.stencilWrite;o.setTest(_e),_e&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),ie(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ee(i.SAMPLE_ALPHA_TO_COVERAGE):me(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(O){v!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),v=O)}function Ue(O){O!==ru?(ee(i.CULL_FACE),O!==C&&(O===Pl?i.cullFace(i.BACK):O===au?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):me(i.CULL_FACE),C=O}function le(O){O!==P&&(k&&i.lineWidth(O),P=O)}function ie(O,xe,pe){O?(ee(i.POLYGON_OFFSET_FILL),(U!==xe||N!==pe)&&(i.polygonOffset(xe,pe),U=xe,N=pe)):me(i.POLYGON_OFFSET_FILL)}function ze(O){O?ee(i.SCISSOR_TEST):me(i.SCISSOR_TEST)}function ue(O){O===void 0&&(O=i.TEXTURE0+F-1),te!==O&&(i.activeTexture(O),te=O)}function qe(O,xe,pe){pe===void 0&&(te===null?pe=i.TEXTURE0+F-1:pe=te);let _e=ne[pe];_e===void 0&&(_e={type:void 0,texture:void 0},ne[pe]=_e),(_e.type!==O||_e.texture!==xe)&&(te!==pe&&(i.activeTexture(pe),te=pe),i.bindTexture(O,xe||q[O]),_e.type=O,_e.texture=xe)}function D(){let O=ne[te];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function A(){try{i.compressedTexImage2D(...arguments)}catch(O){O("WebGLState:",O)}}function V(){try{i.compressedTexImage3D(...arguments)}catch(O){O("WebGLState:",O)}}function j(){try{i.texSubImage2D(...arguments)}catch(O){O("WebGLState:",O)}}function Q(){try{i.texSubImage3D(...arguments)}catch(O){O("WebGLState:",O)}}function W(){try{i.compressedTexSubImage2D(...arguments)}catch(O){O("WebGLState:",O)}}function de(){try{i.compressedTexSubImage3D(...arguments)}catch(O){O("WebGLState:",O)}}function oe(){try{i.texStorage2D(...arguments)}catch(O){O("WebGLState:",O)}}function Oe(){try{i.texStorage3D(...arguments)}catch(O){O("WebGLState:",O)}}function Ne(){try{i.texImage2D(...arguments)}catch(O){O("WebGLState:",O)}}function se(){try{i.texImage3D(...arguments)}catch(O){O("WebGLState:",O)}}function he(O){Pe.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),Pe.copy(O))}function Ze(O){we.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),we.copy(O))}function ve(O,xe){let pe=c.get(xe);pe===void 0&&(pe=new WeakMap,c.set(xe,pe));let _e=pe.get(O);_e===void 0&&(_e=i.getUniformBlockIndex(xe,O.name),pe.set(O,_e))}function Re(O,xe){let _e=c.get(xe).get(O);l.get(xe)!==_e&&(i.uniformBlockBinding(xe,_e,O.__bindingPointIndex),l.set(xe,_e))}function nt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},te=null,ne={},f={},u=new WeakMap,d=[],m=null,y=!1,x=null,p=null,b=null,_=null,g=null,w=null,S=null,E=new $e(0,0,0),T=0,M=!1,v=null,C=null,P=null,U=null,N=null,Pe.set(0,0,i.canvas.width,i.canvas.height),we.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ee,disable:me,bindFramebuffer:Ae,drawBuffers:be,useProgram:Ge,setBlending:We,setMaterial:L,setFlipSided:Ce,setCullFace:Ue,setLineWidth:le,setPolygonOffset:ie,setScissorTest:ze,activeTexture:ue,bindTexture:qe,unbindTexture:D,compressedTexImage2D:A,compressedTexImage3D:V,texImage2D:Ne,texImage3D:se,updateUBOMapping:ve,uniformBlockBinding:Re,texStorage2D:oe,texStorage3D:Oe,texSubImage2D:j,texSubImage3D:Q,compressedTexSubImage2D:W,compressedTexSubImage3D:de,scissor:he,viewport:Ze,reset:nt}}function f1(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ct,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,A){return d?new OffscreenCanvas(D,A):qr("canvas")}function y(D,A,V){let j=1,Q=qe(D);if((Q.width>V||Q.height>V)&&(j=V/Math.max(Q.width,Q.height)),j<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let W=Math.floor(j*Q.width),de=Math.floor(j*Q.height);f===void 0&&(f=m(W,de));let oe=A?m(W,de):f;return oe.width=W,oe.height=de,oe.getContext("2d").drawImage(D,0,0,W,de),ot("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+W+"x"+de+")."),oe}else return"data"in D&&ot("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),D;return D}function x(D){return D.generateMipmaps}function p(D){i.generateMipmap(D)}function b(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(D,A,V,j,Q=!1){if(D!==null){if(i[D]!==void 0)return i[D];ot("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let W=A;if(A===i.RED&&(V===i.FLOAT&&(W=i.R32F),V===i.HALF_FLOAT&&(W=i.R16F),V===i.UNSIGNED_BYTE&&(W=i.R8)),A===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(W=i.R8UI),V===i.UNSIGNED_SHORT&&(W=i.R16UI),V===i.UNSIGNED_INT&&(W=i.R32UI),V===i.BYTE&&(W=i.R8I),V===i.SHORT&&(W=i.R16I),V===i.INT&&(W=i.R32I)),A===i.RG&&(V===i.FLOAT&&(W=i.RG32F),V===i.HALF_FLOAT&&(W=i.RG16F),V===i.UNSIGNED_BYTE&&(W=i.RG8)),A===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(W=i.RG8UI),V===i.UNSIGNED_SHORT&&(W=i.RG16UI),V===i.UNSIGNED_INT&&(W=i.RG32UI),V===i.BYTE&&(W=i.RG8I),V===i.SHORT&&(W=i.RG16I),V===i.INT&&(W=i.RG32I)),A===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(W=i.RGB8UI),V===i.UNSIGNED_SHORT&&(W=i.RGB16UI),V===i.UNSIGNED_INT&&(W=i.RGB32UI),V===i.BYTE&&(W=i.RGB8I),V===i.SHORT&&(W=i.RGB16I),V===i.INT&&(W=i.RGB32I)),A===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(W=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(W=i.RGBA16UI),V===i.UNSIGNED_INT&&(W=i.RGBA32UI),V===i.BYTE&&(W=i.RGBA8I),V===i.SHORT&&(W=i.RGBA16I),V===i.INT&&(W=i.RGBA32I)),A===i.RGB&&(V===i.UNSIGNED_INT_5_9_9_9_REV&&(W=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(W=i.R11F_G11F_B10F)),A===i.RGBA){let de=Q?Wr:Mt.getTransfer(j);V===i.FLOAT&&(W=i.RGBA32F),V===i.HALF_FLOAT&&(W=i.RGBA16F),V===i.UNSIGNED_BYTE&&(W=de===Rt?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(W=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(W=i.RGB5_A1)}return(W===i.R16F||W===i.R32F||W===i.RG16F||W===i.RG32F||W===i.RGBA16F||W===i.RGBA32F)&&e.get("EXT_color_buffer_float"),W}function g(D,A){let V;return D?A===null||A===Ei||A===_r?V=i.DEPTH24_STENCIL8:A===fi?V=i.DEPTH32F_STENCIL8:A===vr&&(V=i.DEPTH24_STENCIL8,ot("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Ei||A===_r?V=i.DEPTH_COMPONENT24:A===fi?V=i.DEPTH_COMPONENT32F:A===vr&&(V=i.DEPTH_COMPONENT16),V}function w(D,A){return x(D)===!0||D.isFramebufferTexture&&D.minFilter!==Un&&D.minFilter!==wt?Math.log2(Math.max(A.width,A.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?A.mipmaps.length:1}function S(D){let A=D.target;A.removeEventListener("dispose",S),T(A),A.isVideoTexture&&h.delete(A)}function E(D){let A=D.target;A.removeEventListener("dispose",E),v(A)}function T(D){let A=n.get(D);if(A.__webglInit===void 0)return;let V=D.source,j=u.get(V);if(j){let Q=j[A.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&M(D),Object.keys(j).length===0&&u.delete(V)}n.remove(D)}function M(D){let A=n.get(D);i.deleteTexture(A.__webglTexture);let V=D.source,j=u.get(V);delete j[A.__cacheKey],a.memory.textures--}function v(D){let A=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(A.__webglFramebuffer[j]))for(let Q=0;Q<A.__webglFramebuffer[j].length;Q++)i.deleteFramebuffer(A.__webglFramebuffer[j][Q]);else i.deleteFramebuffer(A.__webglFramebuffer[j]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[j])}else{if(Array.isArray(A.__webglFramebuffer))for(let j=0;j<A.__webglFramebuffer.length;j++)i.deleteFramebuffer(A.__webglFramebuffer[j]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let j=0;j<A.__webglColorRenderbuffer.length;j++)A.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[j]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let V=D.textures;for(let j=0,Q=V.length;j<Q;j++){let W=n.get(V[j]);W.__webglTexture&&(i.deleteTexture(W.__webglTexture),a.memory.textures--),n.remove(V[j])}n.remove(D)}let C=0;function P(){C=0}function U(){let D=C;return D>=s.maxTextures&&ot("WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),C+=1,D}function N(D){let A=[];return A.push(D.wrapS),A.push(D.wrapT),A.push(D.wrapR||0),A.push(D.magFilter),A.push(D.minFilter),A.push(D.anisotropy),A.push(D.internalFormat),A.push(D.format),A.push(D.type),A.push(D.generateMipmaps),A.push(D.premultiplyAlpha),A.push(D.flipY),A.push(D.unpackAlignment),A.push(D.colorSpace),A.join()}function F(D,A){let V=n.get(D);if(D.isVideoTexture&&ze(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&V.__version!==D.version){let j=D.image;if(j===null)ot("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)ot("WebGLRenderer: Texture marked for update but image is incomplete");else{q(V,D,A);return}}else D.isExternalTexture&&(V.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+A)}function k(D,A){let V=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&V.__version!==D.version){q(V,D,A);return}else D.isExternalTexture&&(V.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+A)}function X(D,A){let V=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&V.__version!==D.version){q(V,D,A);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+A)}function z(D,A){let V=n.get(D);if(D.version>0&&V.__version!==D.version){ee(V,D,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+A)}let te={[Kn]:i.REPEAT,[Mi]:i.CLAMP_TO_EDGE,[po]:i.MIRRORED_REPEAT},ne={[Un]:i.NEAREST,[Nu]:i.NEAREST_MIPMAP_NEAREST,[pa]:i.NEAREST_MIPMAP_LINEAR,[wt]:i.LINEAR,[Ho]:i.LINEAR_MIPMAP_NEAREST,[vn]:i.LINEAR_MIPMAP_LINEAR},ae={[Bu]:i.NEVER,[Wu]:i.ALWAYS,[zu]:i.LESS,[Gl]:i.LEQUAL,[ku]:i.EQUAL,[Hu]:i.GEQUAL,[Vu]:i.GREATER,[Gu]:i.NOTEQUAL};function ye(D,A){if(A.type===fi&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===wt||A.magFilter===Ho||A.magFilter===pa||A.magFilter===vn||A.minFilter===wt||A.minFilter===Ho||A.minFilter===pa||A.minFilter===vn)&&ot("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,te[A.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,te[A.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,te[A.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,ne[A.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,ne[A.minFilter]),A.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,ae[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Un||A.minFilter!==pa&&A.minFilter!==vn||A.type===fi&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Pe(D,A){let V=!1;D.__webglInit===void 0&&(D.__webglInit=!0,A.addEventListener("dispose",S));let j=A.source,Q=u.get(j);Q===void 0&&(Q={},u.set(j,Q));let W=N(A);if(W!==D.__cacheKey){Q[W]===void 0&&(Q[W]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),Q[W].usedTimes++;let de=Q[D.__cacheKey];de!==void 0&&(Q[D.__cacheKey].usedTimes--,de.usedTimes===0&&M(A)),D.__cacheKey=W,D.__webglTexture=Q[W].texture}return V}function we(D,A,V){return Math.floor(Math.floor(D/V)/A)}function Ye(D,A,V,j){let W=D.updateRanges;if(W.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,V,j,A.data);else{W.sort((se,he)=>se.start-he.start);let de=0;for(let se=1;se<W.length;se++){let he=W[de],Ze=W[se],ve=he.start+he.count,Re=we(Ze.start,A.width,4),nt=we(he.start,A.width,4);Ze.start<=ve+1&&Re===nt&&we(Ze.start+Ze.count-1,A.width,4)===Re?he.count=Math.max(he.count,Ze.start+Ze.count-he.start):(++de,W[de]=Ze)}W.length=de+1;let oe=i.getParameter(i.UNPACK_ROW_LENGTH),Oe=i.getParameter(i.UNPACK_SKIP_PIXELS),Ne=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let se=0,he=W.length;se<he;se++){let Ze=W[se],ve=Math.floor(Ze.start/4),Re=Math.ceil(Ze.count/4),nt=ve%A.width,O=Math.floor(ve/A.width),xe=Re,pe=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,nt),i.pixelStorei(i.UNPACK_SKIP_ROWS,O),t.texSubImage2D(i.TEXTURE_2D,0,nt,O,xe,pe,V,j,A.data)}D.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,oe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Oe),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ne)}}function q(D,A,V){let j=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(j=i.TEXTURE_3D);let Q=Pe(D,A),W=A.source;t.bindTexture(j,D.__webglTexture,i.TEXTURE0+V);let de=n.get(W);if(W.version!==de.__version||Q===!0){t.activeTexture(i.TEXTURE0+V);let oe=Mt.getPrimaries(Mt.workingColorSpace),Oe=A.colorSpace===Yn?null:Mt.getPrimaries(A.colorSpace),Ne=A.colorSpace===Yn||oe===Oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let se=y(A.image,!1,s.maxTextureSize);se=ue(A,se);let he=r.convert(A.format,A.colorSpace),Ze=r.convert(A.type),ve=_(A.internalFormat,he,Ze,A.colorSpace,A.isVideoTexture);ye(j,A);let Re,nt=A.mipmaps,O=A.isVideoTexture!==!0,xe=de.__version===void 0||Q===!0,pe=W.dataReady,_e=w(A,se);if(A.isDepthTexture)ve=g(A.format===yr,A.type),xe&&(O?t.texStorage2D(i.TEXTURE_2D,1,ve,se.width,se.height):t.texImage2D(i.TEXTURE_2D,0,ve,se.width,se.height,0,he,Ze,null));else if(A.isDataTexture)if(nt.length>0){O&&xe&&t.texStorage2D(i.TEXTURE_2D,_e,ve,nt[0].width,nt[0].height);for(let fe=0,re=nt.length;fe<re;fe++)Re=nt[fe],O?pe&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,Re.width,Re.height,he,Ze,Re.data):t.texImage2D(i.TEXTURE_2D,fe,ve,Re.width,Re.height,0,he,Ze,Re.data);A.generateMipmaps=!1}else O?(xe&&t.texStorage2D(i.TEXTURE_2D,_e,ve,se.width,se.height),pe&&Ye(A,se,he,Ze)):t.texImage2D(i.TEXTURE_2D,0,ve,se.width,se.height,0,he,Ze,se.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){O&&xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,_e,ve,nt[0].width,nt[0].height,se.depth);for(let fe=0,re=nt.length;fe<re;fe++)if(Re=nt[fe],A.format!==Bn)if(he!==null)if(O){if(pe)if(A.layerUpdates.size>0){let Se=jl(Re.width,Re.height,A.format,A.type);for(let it of A.layerUpdates){let yt=Re.data.subarray(it*Se/Re.data.BYTES_PER_ELEMENT,(it+1)*Se/Re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,it,Re.width,Re.height,1,he,yt)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,Re.width,Re.height,se.depth,he,Re.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,fe,ve,Re.width,Re.height,se.depth,0,Re.data,0,0);else ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?pe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,Re.width,Re.height,se.depth,he,Ze,Re.data):t.texImage3D(i.TEXTURE_2D_ARRAY,fe,ve,Re.width,Re.height,se.depth,0,he,Ze,Re.data)}else{O&&xe&&t.texStorage2D(i.TEXTURE_2D,_e,ve,nt[0].width,nt[0].height);for(let fe=0,re=nt.length;fe<re;fe++)Re=nt[fe],A.format!==Bn?he!==null?O?pe&&t.compressedTexSubImage2D(i.TEXTURE_2D,fe,0,0,Re.width,Re.height,he,Re.data):t.compressedTexImage2D(i.TEXTURE_2D,fe,ve,Re.width,Re.height,0,Re.data):ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?pe&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,Re.width,Re.height,he,Ze,Re.data):t.texImage2D(i.TEXTURE_2D,fe,ve,Re.width,Re.height,0,he,Ze,Re.data)}else if(A.isDataArrayTexture)if(O){if(xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,_e,ve,se.width,se.height,se.depth),pe)if(A.layerUpdates.size>0){let fe=jl(se.width,se.height,A.format,A.type);for(let re of A.layerUpdates){let Se=se.data.subarray(re*fe/se.data.BYTES_PER_ELEMENT,(re+1)*fe/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,re,se.width,se.height,1,he,Ze,Se)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,he,Ze,se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ve,se.width,se.height,se.depth,0,he,Ze,se.data);else if(A.isData3DTexture)O?(xe&&t.texStorage3D(i.TEXTURE_3D,_e,ve,se.width,se.height,se.depth),pe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,he,Ze,se.data)):t.texImage3D(i.TEXTURE_3D,0,ve,se.width,se.height,se.depth,0,he,Ze,se.data);else if(A.isFramebufferTexture){if(xe)if(O)t.texStorage2D(i.TEXTURE_2D,_e,ve,se.width,se.height);else{let fe=se.width,re=se.height;for(let Se=0;Se<_e;Se++)t.texImage2D(i.TEXTURE_2D,Se,ve,fe,re,0,he,Ze,null),fe>>=1,re>>=1}}else if(nt.length>0){if(O&&xe){let fe=qe(nt[0]);t.texStorage2D(i.TEXTURE_2D,_e,ve,fe.width,fe.height)}for(let fe=0,re=nt.length;fe<re;fe++)Re=nt[fe],O?pe&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,he,Ze,Re):t.texImage2D(i.TEXTURE_2D,fe,ve,he,Ze,Re);A.generateMipmaps=!1}else if(O){if(xe){let fe=qe(se);t.texStorage2D(i.TEXTURE_2D,_e,ve,fe.width,fe.height)}pe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,he,Ze,se)}else t.texImage2D(i.TEXTURE_2D,0,ve,he,Ze,se);x(A)&&p(j),de.__version=W.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function ee(D,A,V){if(A.image.length!==6)return;let j=Pe(D,A),Q=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+V);let W=n.get(Q);if(Q.version!==W.__version||j===!0){t.activeTexture(i.TEXTURE0+V);let de=Mt.getPrimaries(Mt.workingColorSpace),oe=A.colorSpace===Yn?null:Mt.getPrimaries(A.colorSpace),Oe=A.colorSpace===Yn||de===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe);let Ne=A.isCompressedTexture||A.image[0].isCompressedTexture,se=A.image[0]&&A.image[0].isDataTexture,he=[];for(let re=0;re<6;re++)!Ne&&!se?he[re]=y(A.image[re],!0,s.maxCubemapSize):he[re]=se?A.image[re].image:A.image[re],he[re]=ue(A,he[re]);let Ze=he[0],ve=r.convert(A.format,A.colorSpace),Re=r.convert(A.type),nt=_(A.internalFormat,ve,Re,A.colorSpace),O=A.isVideoTexture!==!0,xe=W.__version===void 0||j===!0,pe=Q.dataReady,_e=w(A,Ze);ye(i.TEXTURE_CUBE_MAP,A);let fe;if(Ne){O&&xe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,_e,nt,Ze.width,Ze.height);for(let re=0;re<6;re++){fe=he[re].mipmaps;for(let Se=0;Se<fe.length;Se++){let it=fe[Se];A.format!==Bn?ve!==null?O?pe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Se,0,0,it.width,it.height,ve,it.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Se,nt,it.width,it.height,0,it.data):ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Se,0,0,it.width,it.height,ve,Re,it.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Se,nt,it.width,it.height,0,ve,Re,it.data)}}}else{if(fe=A.mipmaps,O&&xe){fe.length>0&&_e++;let re=qe(he[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,_e,nt,re.width,re.height)}for(let re=0;re<6;re++)if(se){O?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,he[re].width,he[re].height,ve,Re,he[re].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,nt,he[re].width,he[re].height,0,ve,Re,he[re].data);for(let Se=0;Se<fe.length;Se++){let yt=fe[Se].image[re].image;O?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Se+1,0,0,yt.width,yt.height,ve,Re,yt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Se+1,nt,yt.width,yt.height,0,ve,Re,yt.data)}}else{O?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,ve,Re,he[re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,nt,ve,Re,he[re]);for(let Se=0;Se<fe.length;Se++){let it=fe[Se];O?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Se+1,0,0,ve,Re,it.image[re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Se+1,nt,ve,Re,it.image[re])}}}x(A)&&p(i.TEXTURE_CUBE_MAP),W.__version=Q.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function me(D,A,V,j,Q,W){let de=r.convert(V.format,V.colorSpace),oe=r.convert(V.type),Oe=_(V.internalFormat,de,oe,V.colorSpace),Ne=n.get(A),se=n.get(V);if(se.__renderTarget=A,!Ne.__hasExternalTextures){let he=Math.max(1,A.width>>W),Ze=Math.max(1,A.height>>W);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,W,Oe,he,Ze,A.depth,0,de,oe,null):t.texImage2D(Q,W,Oe,he,Ze,0,de,oe,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),ie(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,Q,se.__webglTexture,0,le(A)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,Q,se.__webglTexture,W),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ae(D,A,V){if(i.bindRenderbuffer(i.RENDERBUFFER,D),A.depthBuffer){let j=A.depthTexture,Q=j&&j.isDepthTexture?j.type:null,W=g(A.stencilBuffer,Q),de=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=le(A);ie(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe,W,A.width,A.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,W,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,W,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,D)}else{let j=A.textures;for(let Q=0;Q<j.length;Q++){let W=j[Q],de=r.convert(W.format,W.colorSpace),oe=r.convert(W.type),Oe=_(W.internalFormat,de,oe,W.colorSpace),Ne=le(A);V&&ie(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne,Oe,A.width,A.height):ie(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ne,Oe,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Oe,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function be(D,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=n.get(A.depthTexture);j.__renderTarget=A,(!j.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),F(A.depthTexture,0);let Q=j.__webglTexture,W=le(A);if(A.depthTexture.format===or)ie(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(A.depthTexture.format===yr)ie(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Ge(D){let A=n.get(D),V=D.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==D.depthTexture){let j=D.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),j){let Q=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,j.removeEventListener("dispose",Q)};j.addEventListener("dispose",Q),A.__depthDisposeCallback=Q}A.__boundDepthTexture=j}if(D.depthTexture&&!A.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let j=D.texture.mipmaps;j&&j.length>0?be(A.__webglFramebuffer[0],D):be(A.__webglFramebuffer,D)}else if(V){A.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[j]),A.__webglDepthbuffer[j]===void 0)A.__webglDepthbuffer[j]=i.createRenderbuffer(),Ae(A.__webglDepthbuffer[j],D,!1);else{let Q=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=A.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,W),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,W)}}else{let j=D.texture.mipmaps;if(j&&j.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),Ae(A.__webglDepthbuffer,D,!1);else{let Q=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,W),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,W)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function De(D,A,V){let j=n.get(D);A!==void 0&&me(j.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Ge(D)}function Ee(D){let A=D.texture,V=n.get(D),j=n.get(A);D.addEventListener("dispose",E);let Q=D.textures,W=D.isWebGLCubeRenderTarget===!0,de=Q.length>1;if(de||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=A.version,a.memory.textures++),W){V.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(A.mipmaps&&A.mipmaps.length>0){V.__webglFramebuffer[oe]=[];for(let Oe=0;Oe<A.mipmaps.length;Oe++)V.__webglFramebuffer[oe][Oe]=i.createFramebuffer()}else V.__webglFramebuffer[oe]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){V.__webglFramebuffer=[];for(let oe=0;oe<A.mipmaps.length;oe++)V.__webglFramebuffer[oe]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(de)for(let oe=0,Oe=Q.length;oe<Oe;oe++){let Ne=n.get(Q[oe]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=i.createTexture(),a.memory.textures++)}if(D.samples>0&&ie(D)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let oe=0;oe<Q.length;oe++){let Oe=Q[oe];V.__webglColorRenderbuffer[oe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[oe]);let Ne=r.convert(Oe.format,Oe.colorSpace),se=r.convert(Oe.type),he=_(Oe.internalFormat,Ne,se,Oe.colorSpace,D.isXRRenderTarget===!0),Ze=le(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ze,he,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,V.__webglColorRenderbuffer[oe])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Ae(V.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(W){t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),ye(i.TEXTURE_CUBE_MAP,A);for(let oe=0;oe<6;oe++)if(A.mipmaps&&A.mipmaps.length>0)for(let Oe=0;Oe<A.mipmaps.length;Oe++)me(V.__webglFramebuffer[oe][Oe],D,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Oe);else me(V.__webglFramebuffer[oe],D,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);x(A)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(de){for(let oe=0,Oe=Q.length;oe<Oe;oe++){let Ne=Q[oe],se=n.get(Ne),he=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(he=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,se.__webglTexture),ye(he,Ne),me(V.__webglFramebuffer,D,Ne,i.COLOR_ATTACHMENT0+oe,he,0),x(Ne)&&p(he)}t.unbindTexture()}else{let oe=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(oe=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,j.__webglTexture),ye(oe,A),A.mipmaps&&A.mipmaps.length>0)for(let Oe=0;Oe<A.mipmaps.length;Oe++)me(V.__webglFramebuffer[Oe],D,A,i.COLOR_ATTACHMENT0,oe,Oe);else me(V.__webglFramebuffer,D,A,i.COLOR_ATTACHMENT0,oe,0);x(A)&&p(oe),t.unbindTexture()}D.depthBuffer&&Ge(D)}function We(D){let A=D.textures;for(let V=0,j=A.length;V<j;V++){let Q=A[V];if(x(Q)){let W=b(D),de=n.get(Q).__webglTexture;t.bindTexture(W,de),p(W),t.unbindTexture()}}}let L=[],Ce=[];function Ue(D){if(D.samples>0){if(ie(D)===!1){let A=D.textures,V=D.width,j=D.height,Q=i.COLOR_BUFFER_BIT,W=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=n.get(D),oe=A.length>1;if(oe)for(let Ne=0;Ne<A.length;Ne++)t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,de.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer);let Oe=D.texture.mipmaps;Oe&&Oe.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let Ne=0;Ne<A.length;Ne++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),oe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,de.__webglColorRenderbuffer[Ne]);let se=n.get(A[Ne]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,se,0)}i.blitFramebuffer(0,0,V,j,0,0,V,j,Q,i.NEAREST),l===!0&&(L.length=0,Ce.length=0,L.push(i.COLOR_ATTACHMENT0+Ne),D.depthBuffer&&D.resolveDepthBuffer===!1&&(L.push(W),Ce.push(W),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ce)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,L))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),oe)for(let Ne=0;Ne<A.length;Ne++){t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,de.__webglColorRenderbuffer[Ne]);let se=n.get(A[Ne]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,de.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,se,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){let A=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function le(D){return Math.min(s.maxSamples,D.samples)}function ie(D){let A=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function ze(D){let A=a.render.frame;h.get(D)!==A&&(h.set(D,A),D.update())}function ue(D,A){let V=D.colorSpace,j=D.format,Q=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||V!==zi&&V!==Yn&&(Mt.getTransfer(V)===Rt?(j!==Bn||Q!==Xn)&&ot("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):dt("WebGLTextures: Unsupported texture color space:",V)),A}function qe(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=P,this.setTexture2D=F,this.setTexture2DArray=k,this.setTexture3D=X,this.setTextureCube=z,this.rebindTextures=De,this.setupRenderTarget=Ee,this.updateRenderTargetMipmap=We,this.updateMultisampleRenderTarget=Ue,this.setupDepthRenderbuffer=Ge,this.setupFrameBufferTexture=me,this.useMultisampledRTT=ie}function d1(i,e){function t(n,s=Yn){let r,a=Mt.getTransfer(s);if(n===Xn)return i.UNSIGNED_BYTE;if(n===Xo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===qo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Bl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===zl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Fl)return i.BYTE;if(n===Ol)return i.SHORT;if(n===vr)return i.UNSIGNED_SHORT;if(n===Wo)return i.INT;if(n===Ei)return i.UNSIGNED_INT;if(n===fi)return i.FLOAT;if(n===ei)return i.HALF_FLOAT;if(n===kl)return i.ALPHA;if(n===Vl)return i.RGB;if(n===Bn)return i.RGBA;if(n===or)return i.DEPTH_COMPONENT;if(n===yr)return i.DEPTH_STENCIL;if(n===qn)return i.RED;if(n===Yo)return i.RED_INTEGER;if(n===Zo)return i.RG;if(n===$o)return i.RG_INTEGER;if(n===Jo)return i.RGBA_INTEGER;if(n===ma||n===xa||n===ga||n===va)if(a===Rt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ma)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ma)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===va)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===jo||n===Ko||n===Qo||n===ec)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===jo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ko)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ec)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===tc||n===nc||n===ic)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===tc||n===nc)return a===Rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ic)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===sc||n===rc||n===ac||n===oc||n===cc||n===lc||n===hc||n===uc||n===fc||n===dc||n===pc||n===mc||n===xc||n===gc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===sc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===rc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ac)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===oc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===cc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===lc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===hc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===uc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===dc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===pc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===mc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===gc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vc||n===_c||n===yc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===vc)return a===Rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_c)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===bc||n===Mc||n===Sc||n===wc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===bc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Mc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Sc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_r?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var p1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,m1=`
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

}`,lh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new na(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Fn({vertexShader:p1,fragmentShader:m1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ln(new Hi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hh=class extends ki{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,m=null,y=typeof XRWebGLBinding<"u",x=new lh,p={},b=t.getContextAttributes(),_=null,g=null,w=[],S=[],E=new ct,T=null,M=new Tn;M.viewport=new Yt;let v=new Tn;v.viewport=new Yt;let C=[M,v],P=new Lo,U=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ee=w[q];return ee===void 0&&(ee=new dr,w[q]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(q){let ee=w[q];return ee===void 0&&(ee=new dr,w[q]=ee),ee.getGripSpace()},this.getHand=function(q){let ee=w[q];return ee===void 0&&(ee=new dr,w[q]=ee),ee.getHandSpace()};function F(q){let ee=S.indexOf(q.inputSource);if(ee===-1)return;let me=w[ee];me!==void 0&&(me.update(q.inputSource,q.frame,c||a),me.dispatchEvent({type:q.type,data:q.inputSource}))}function k(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",X);for(let q=0;q<w.length;q++){let ee=S[q];ee!==null&&(S[q]=null,w[q].disconnect(ee))}U=null,N=null,x.reset();for(let q in p)delete p[q];e.setRenderTarget(_),d=null,u=null,f=null,s=null,g=null,Ye.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&ot("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&ot("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",k),s.addEventListener("inputsourceschange",X),b.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(E),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,Ae=null,be=null;b.depth&&(be=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=b.stencil?yr:or,Ae=b.stencil?_r:Ei);let Ge={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Ge),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),g=new Hn(u.textureWidth,u.textureHeight,{format:Bn,type:Xn,depthTexture:new Es(u.textureWidth,u.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let me={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,me),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),g=new Hn(d.framebufferWidth,d.framebufferHeight,{format:Bn,type:Xn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}g.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ye.setContext(s),Ye.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function X(q){for(let ee=0;ee<q.removed.length;ee++){let me=q.removed[ee],Ae=S.indexOf(me);Ae>=0&&(S[Ae]=null,w[Ae].disconnect(me))}for(let ee=0;ee<q.added.length;ee++){let me=q.added[ee],Ae=S.indexOf(me);if(Ae===-1){for(let Ge=0;Ge<w.length;Ge++)if(Ge>=S.length){S.push(me),Ae=Ge;break}else if(S[Ge]===null){S[Ge]=me,Ae=Ge;break}if(Ae===-1)break}let be=w[Ae];be&&be.connect(me)}}let z=new Y,te=new Y;function ne(q,ee,me){z.setFromMatrixPosition(ee.matrixWorld),te.setFromMatrixPosition(me.matrixWorld);let Ae=z.distanceTo(te),be=ee.projectionMatrix.elements,Ge=me.projectionMatrix.elements,De=be[14]/(be[10]-1),Ee=be[14]/(be[10]+1),We=(be[9]+1)/be[5],L=(be[9]-1)/be[5],Ce=(be[8]-1)/be[0],Ue=(Ge[8]+1)/Ge[0],le=De*Ce,ie=De*Ue,ze=Ae/(-Ce+Ue),ue=ze*-Ce;if(ee.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(ue),q.translateZ(ze),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),be[10]===-1)q.projectionMatrix.copy(ee.projectionMatrix),q.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{let qe=De+ze,D=Ee+ze,A=le-ue,V=ie+(Ae-ue),j=We*Ee/D*qe,Q=L*Ee/D*qe;q.projectionMatrix.makePerspective(A,V,j,Q,qe,D),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function ae(q,ee){ee===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ee.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let ee=q.near,me=q.far;x.texture!==null&&(x.depthNear>0&&(ee=x.depthNear),x.depthFar>0&&(me=x.depthFar)),P.near=v.near=M.near=ee,P.far=v.far=M.far=me,(U!==P.near||N!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),U=P.near,N=P.far),P.layers.mask=q.layers.mask|6,M.layers.mask=P.layers.mask&3,v.layers.mask=P.layers.mask&5;let Ae=q.parent,be=P.cameras;ae(P,Ae);for(let Ge=0;Ge<be.length;Ge++)ae(be[Ge],Ae);be.length===2?ne(P,M,v):P.projectionMatrix.copy(M.projectionMatrix),ye(q,P,Ae)};function ye(q,ee,me){me===null?q.matrix.copy(ee.matrixWorld):(q.matrix.copy(me.matrixWorld),q.matrix.invert(),q.matrix.multiply(ee.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ee.projectionMatrix),q.projectionMatrixInverse.copy(ee.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=hr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(q){l=q,u!==null&&(u.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(P)},this.getCameraTexture=function(q){return p[q]};let Pe=null;function we(q,ee){if(h=ee.getViewerPose(c||a),m=ee,h!==null){let me=h.views;d!==null&&(e.setRenderTargetFramebuffer(g,d.framebuffer),e.setRenderTarget(g));let Ae=!1;me.length!==P.cameras.length&&(P.cameras.length=0,Ae=!0);for(let Ee=0;Ee<me.length;Ee++){let We=me[Ee],L=null;if(d!==null)L=d.getViewport(We);else{let Ue=f.getViewSubImage(u,We);L=Ue.viewport,Ee===0&&(e.setRenderTargetTextures(g,Ue.colorTexture,Ue.depthStencilTexture),e.setRenderTarget(g))}let Ce=C[Ee];Ce===void 0&&(Ce=new Tn,Ce.layers.enable(Ee),Ce.viewport=new Yt,C[Ee]=Ce),Ce.matrix.fromArray(We.transform.matrix),Ce.matrix.decompose(Ce.position,Ce.quaternion,Ce.scale),Ce.projectionMatrix.fromArray(We.projectionMatrix),Ce.projectionMatrixInverse.copy(Ce.projectionMatrix).invert(),Ce.viewport.set(L.x,L.y,L.width,L.height),Ee===0&&(P.matrix.copy(Ce.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Ae===!0&&P.cameras.push(Ce)}let be=s.enabledFeatures;if(be&&be.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){f=n.getBinding();let Ee=f.getDepthInformation(me[0]);Ee&&Ee.isValid&&Ee.texture&&x.init(Ee,s.renderState)}if(be&&be.includes("camera-access")&&y){e.state.unbindTexture(),f=n.getBinding();for(let Ee=0;Ee<me.length;Ee++){let We=me[Ee].camera;if(We){let L=p[We];L||(L=new na,p[We]=L);let Ce=f.getCameraImage(We);L.sourceTexture=Ce}}}}for(let me=0;me<w.length;me++){let Ae=S[me],be=w[me];Ae!==null&&be!==void 0&&be.update(Ae,ee,c||a)}Pe&&Pe(q,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),m=null}let Ye=new Sf;Ye.setAnimationLoop(we),this.setAnimationLoop=function(q){Pe=q},this.dispose=function(){}}},Us=new Qn,x1=new It;function g1(i,e){function t(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function n(x,p){p.color.getRGB(x.fogColor.value,Zl(i)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function s(x,p,b,_,g){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(x,p):p.isMeshToonMaterial?(r(x,p),f(x,p)):p.isMeshPhongMaterial?(r(x,p),h(x,p)):p.isMeshStandardMaterial?(r(x,p),u(x,p),p.isMeshPhysicalMaterial&&d(x,p,g)):p.isMeshMatcapMaterial?(r(x,p),m(x,p)):p.isMeshDepthMaterial?r(x,p):p.isMeshDistanceMaterial?(r(x,p),y(x,p)):p.isMeshNormalMaterial?r(x,p):p.isLineBasicMaterial?(a(x,p),p.isLineDashedMaterial&&o(x,p)):p.isPointsMaterial?l(x,p,b,_):p.isSpriteMaterial?c(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,t(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===Dn&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,t(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===Dn&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,t(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,t(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);let b=e.get(p),_=b.envMap,g=b.envMapRotation;_&&(x.envMap.value=_,Us.copy(g),Us.x*=-1,Us.y*=-1,Us.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Us.y*=-1,Us.z*=-1),x.envMapRotation.value.setFromMatrix4(x1.makeRotationFromEuler(Us)),x.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,x.aoMapTransform))}function a(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform))}function o(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function l(x,p,b,_){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*b,x.scale.value=_*.5,p.map&&(x.map.value=p.map,t(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function c(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function h(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function f(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function u(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function d(x,p,b){x.ior.value=p.ior,p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Dn&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=b.texture,x.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,p){p.matcap&&(x.matcap.value=p.matcap)}function y(x,p){let b=e.get(p).light;x.referencePosition.value.setFromMatrixPosition(b.matrixWorld),x.nearDistance.value=b.shadow.camera.near,x.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function v1(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,_){let g=_.program;n.uniformBlockBinding(b,g)}function c(b,_){let g=s[b.id];g===void 0&&(m(b),g=h(b),s[b.id]=g,b.addEventListener("dispose",x));let w=_.program;n.updateUBOMapping(b,w);let S=e.render.frame;r[b.id]!==S&&(u(b),r[b.id]=S)}function h(b){let _=f();b.__bindingPointIndex=_;let g=i.createBuffer(),w=b.__size,S=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,g),i.bufferData(i.UNIFORM_BUFFER,w,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,g),g}function f(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return dt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){let _=s[b.id],g=b.uniforms,w=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let S=0,E=g.length;S<E;S++){let T=Array.isArray(g[S])?g[S]:[g[S]];for(let M=0,v=T.length;M<v;M++){let C=T[M];if(d(C,S,M,w)===!0){let P=C.__offset,U=Array.isArray(C.value)?C.value:[C.value],N=0;for(let F=0;F<U.length;F++){let k=U[F],X=y(k);typeof k=="number"||typeof k=="boolean"?(C.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,P+N,C.__data)):k.isMatrix3?(C.__data[0]=k.elements[0],C.__data[1]=k.elements[1],C.__data[2]=k.elements[2],C.__data[3]=0,C.__data[4]=k.elements[3],C.__data[5]=k.elements[4],C.__data[6]=k.elements[5],C.__data[7]=0,C.__data[8]=k.elements[6],C.__data[9]=k.elements[7],C.__data[10]=k.elements[8],C.__data[11]=0):(k.toArray(C.__data,N),N+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,P,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(b,_,g,w){let S=b.value,E=_+"_"+g;if(w[E]===void 0)return typeof S=="number"||typeof S=="boolean"?w[E]=S:w[E]=S.clone(),!0;{let T=w[E];if(typeof S=="number"||typeof S=="boolean"){if(T!==S)return w[E]=S,!0}else if(T.equals(S)===!1)return T.copy(S),!0}return!1}function m(b){let _=b.uniforms,g=0,w=16;for(let E=0,T=_.length;E<T;E++){let M=Array.isArray(_[E])?_[E]:[_[E]];for(let v=0,C=M.length;v<C;v++){let P=M[v],U=Array.isArray(P.value)?P.value:[P.value];for(let N=0,F=U.length;N<F;N++){let k=U[N],X=y(k),z=g%w,te=z%X.boundary,ne=z+te;g+=te,ne!==0&&w-ne<X.storage&&(g+=w-ne),P.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=g,g+=X.storage}}}let S=g%w;return S>0&&(g+=w-S),b.__size=g,b.__cache={},this}function y(b){let _={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(_.boundary=4,_.storage=4):b.isVector2?(_.boundary=8,_.storage=8):b.isVector3||b.isColor?(_.boundary=16,_.storage=12):b.isVector4?(_.boundary=16,_.storage=16):b.isMatrix3?(_.boundary=48,_.storage=48):b.isMatrix4?(_.boundary=64,_.storage=64):b.isTexture?ot("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ot("WebGLRenderer: Unsupported uniform value type.",b),_}function x(b){let _=b.target;_.removeEventListener("dispose",x);let g=a.indexOf(_.__bindingPointIndex);a.splice(g,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let b in s)i.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var _1=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]),Xi=null;function y1(){return Xi===null&&(Xi=new Wt(_1,32,32,Zo,ei),Xi.minFilter=wt,Xi.magFilter=wt,Xi.wrapS=Mi,Xi.wrapT=Mi,Xi.generateMipmaps=!1,Xi.needsUpdate=!0),Xi}var Ic=class{constructor(e={}){let{canvas:t=Xu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let m=new Set([Jo,$o,Yo]),y=new Set([Xn,Ei,vr,_r,Xo,qo]),x=new Uint32Array(4),p=new Int32Array(4),b=null,_=null,g=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,E=!1;this._outputColorSpace=bn;let T=0,M=0,v=null,C=-1,P=null,U=new Yt,N=new Yt,F=null,k=new $e(0),X=0,z=t.width,te=t.height,ne=1,ae=null,ye=null,Pe=new Yt(0,0,z,te),we=new Yt(0,0,z,te),Ye=!1,q=new is,ee=!1,me=!1,Ae=new It,be=new Y,Ge=new Yt,De={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ee=!1;function We(){return v===null?ne:1}let L=n;function Ce(I,G){return t.getContext(I,G)}try{let I={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"181"}`),t.addEventListener("webglcontextlost",fe,!1),t.addEventListener("webglcontextrestored",re,!1),t.addEventListener("webglcontextcreationerror",Se,!1),L===null){let G="webgl2";if(L=Ce(G,I),L===null)throw Ce(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw I("WebGLRenderer: "+I.message),I}let Ue,le,ie,ze,ue,qe,D,A,V,j,Q,W,de,oe,Oe,Ne,se,he,Ze,ve,Re,nt,O,xe;function pe(){Ue=new Fx(L),Ue.init(),nt=new d1(L,Ue),le=new Ex(L,Ue,e,nt),ie=new u1(L,Ue),le.reversedDepthBuffer&&u&&ie.buffers.depth.setReversed(!0),ze=new zx(L),ue=new Kg,qe=new f1(L,Ue,ie,ue,le,nt,ze),D=new Rx(S),A=new Nx(S),V=new Hp(L),O=new Tx(L,V),j=new Ox(L,V,ze,O),Q=new Vx(L,j,V,ze),Ze=new kx(L,le,qe),Ne=new Cx(ue),W=new jg(S,D,A,Ue,le,O,Ne),de=new g1(S,ue),oe=new e1,Oe=new a1(Ue),he=new wx(S,D,A,ie,Q,d,l),se=new l1(S,Q,le),xe=new v1(L,ze,le,ie),ve=new Ax(L,Ue,ze),Re=new Bx(L,Ue,ze),ze.programs=W.programs,S.capabilities=le,S.extensions=Ue,S.properties=ue,S.renderLists=oe,S.shadowMap=se,S.state=ie,S.info=ze}pe();let _e=new hh(S,L);this.xr=_e,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let I=Ue.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=Ue.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(I){I!==void 0&&(ne=I,this.setSize(z,te,!1))},this.getSize=function(I){return I.set(z,te)},this.setSize=function(I,G,J=!0){if(_e.isPresenting){ot("WebGLRenderer: Can't change size while VR device is presenting.");return}z=I,te=G,t.width=Math.floor(I*ne),t.height=Math.floor(G*ne),J===!0&&(t.style.width=I+"px",t.style.height=G+"px"),this.setViewport(0,0,I,G)},this.getDrawingBufferSize=function(I){return I.set(z*ne,te*ne).floor()},this.setDrawingBufferSize=function(I,G,J){z=I,te=G,ne=J,t.width=Math.floor(I*J),t.height=Math.floor(G*J),this.setViewport(0,0,I,G)},this.getCurrentViewport=function(I){return I.copy(U)},this.getViewport=function(I){return I.copy(Pe)},this.setViewport=function(I,G,J,$){I.isVector4?Pe.set(I.x,I.y,I.z,I.w):Pe.set(I,G,J,$),ie.viewport(U.copy(Pe).multiplyScalar(ne).round())},this.getScissor=function(I){return I.copy(we)},this.setScissor=function(I,G,J,$){I.isVector4?we.set(I.x,I.y,I.z,I.w):we.set(I,G,J,$),ie.scissor(N.copy(we).multiplyScalar(ne).round())},this.getScissorTest=function(){return Ye},this.setScissorTest=function(I){ie.setScissorTest(Ye=I)},this.setOpaqueSort=function(I){ae=I},this.setTransparentSort=function(I){ye=I},this.getClearColor=function(I){return I.copy(he.getClearColor())},this.setClearColor=function(){he.setClearColor(...arguments)},this.getClearAlpha=function(){return he.getClearAlpha()},this.setClearAlpha=function(){he.setClearAlpha(...arguments)},this.clear=function(I=!0,G=!0,J=!0){let $=0;if(I){let H=!1;if(v!==null){let ge=v.texture.format;H=m.has(ge)}if(H){let ge=v.texture.type,Ie=y.has(ge),Ve=he.getClearColor(),Be=he.getClearAlpha(),et=Ve.r,st=Ve.g,Ke=Ve.b;Ie?(x[0]=et,x[1]=st,x[2]=Ke,x[3]=Be,L.clearBufferuiv(L.COLOR,0,x)):(p[0]=et,p[1]=st,p[2]=Ke,p[3]=Be,L.clearBufferiv(L.COLOR,0,p))}else $|=L.COLOR_BUFFER_BIT}G&&($|=L.DEPTH_BUFFER_BIT),J&&($|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",fe,!1),t.removeEventListener("webglcontextrestored",re,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),he.dispose(),oe.dispose(),Oe.dispose(),ue.dispose(),D.dispose(),A.dispose(),Q.dispose(),O.dispose(),xe.dispose(),W.dispose(),_e.dispose(),_e.removeEventListener("sessionstart",Na),_e.removeEventListener("sessionend",us),vi.stop()};function fe(I){I.preventDefault(),ql("WebGLRenderer: Context Lost."),E=!0}function re(){ql("WebGLRenderer: Context Restored."),E=!1;let I=ze.autoReset,G=se.enabled,J=se.autoUpdate,$=se.needsUpdate,H=se.type;pe(),ze.autoReset=I,se.enabled=G,se.autoUpdate=J,se.needsUpdate=$,se.type=H}function Se(I){dt("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function it(I){let G=I.target;G.removeEventListener("dispose",it),yt(G)}function yt(I){St(I),ue.remove(I)}function St(I){let G=ue.get(I).programs;G!==void 0&&(G.forEach(function(J){W.releaseProgram(J)}),I.isShaderMaterial&&W.releaseShaderCache(I))}this.renderBufferDirect=function(I,G,J,$,H,ge){G===null&&(G=De);let Ie=H.isMesh&&H.matrixWorld.determinant()<0,Ve=Hc(I,G,J,$,H);ie.setMaterial($,Ie);let Be=J.index,et=1;if($.wireframe===!0){if(Be=j.getWireframeAttribute(J),Be===void 0)return;et=2}let st=J.drawRange,Ke=J.attributes.position,ft=st.start*et,gt=(st.start+st.count)*et;ge!==null&&(ft=Math.max(ft,ge.start*et),gt=Math.min(gt,(ge.start+ge.count)*et)),Be!==null?(ft=Math.max(ft,0),gt=Math.min(gt,Be.count)):Ke!=null&&(ft=Math.max(ft,0),gt=Math.min(gt,Ke.count));let zt=gt-ft;if(zt<0||zt===1/0)return;O.setup(H,$,Ve,J,Be);let Ht,Et=ve;if(Be!==null&&(Ht=V.get(Be),Et=Re,Et.setIndex(Ht)),H.isMesh)$.wireframe===!0?(ie.setLineWidth($.wireframeLinewidth*We()),Et.setMode(L.LINES)):Et.setMode(L.TRIANGLES);else if(H.isLine){let Qe=$.linewidth;Qe===void 0&&(Qe=1),ie.setLineWidth(Qe*We()),H.isLineSegments?Et.setMode(L.LINES):H.isLineLoop?Et.setMode(L.LINE_LOOP):Et.setMode(L.LINE_STRIP)}else H.isPoints?Et.setMode(L.POINTS):H.isSprite&&Et.setMode(L.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)lr("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Et.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(Ue.get("WEBGL_multi_draw"))Et.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Qe=H._multiDrawStarts,Tt=H._multiDrawCounts,vt=H._multiDrawCount,Rn=Be?V.get(Be).bytesPerElement:1,Ct=ue.get($).currentProgram.getUniforms();for(let Nt=0;Nt<vt;Nt++)Ct.setValue(L,"_gl_DrawID",Nt),Et.render(Qe[Nt]/Rn,Tt[Nt])}else if(H.isInstancedMesh)Et.renderInstances(ft,zt,H.count);else if(J.isInstancedBufferGeometry){let Qe=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Tt=Math.min(J.instanceCount,Qe);Et.renderInstances(ft,zt,Tt)}else Et.render(ft,zt)};function zn(I,G,J){I.transparent===!0&&I.side===Bt&&I.forceSinglePass===!1?(I.side=Dn,I.needsUpdate=!0,Hs(I,G,J),I.side=Bi,I.needsUpdate=!0,Hs(I,G,J),I.side=Bt):Hs(I,G,J)}this.compile=function(I,G,J=null){J===null&&(J=I),_=Oe.get(J),_.init(G),w.push(_),J.traverseVisible(function(H){H.isLight&&H.layers.test(G.layers)&&(_.pushLight(H),H.castShadow&&_.pushShadow(H))}),I!==J&&I.traverseVisible(function(H){H.isLight&&H.layers.test(G.layers)&&(_.pushLight(H),H.castShadow&&_.pushShadow(H))}),_.setupLights();let $=new Set;return I.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let ge=H.material;if(ge)if(Array.isArray(ge))for(let Ie=0;Ie<ge.length;Ie++){let Ve=ge[Ie];zn(Ve,J,H),$.add(Ve)}else zn(ge,J,H),$.add(ge)}),_=w.pop(),$},this.compileAsync=function(I,G,J=null){let $=this.compile(I,G,J);return new Promise(H=>{function ge(){if($.forEach(function(Ie){ue.get(Ie).currentProgram.isReady()&&$.delete(Ie)}),$.size===0){H(I);return}setTimeout(ge,10)}Ue.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let Ln=null;function Ua(I){Ln&&Ln(I)}function Na(){vi.stop()}function us(){vi.start()}let vi=new Sf;vi.setAnimationLoop(Ua),typeof self<"u"&&vi.setContext(self),this.setAnimationLoop=function(I){Ln=I,_e.setAnimationLoop(I),I===null?vi.stop():vi.start()},_e.addEventListener("sessionstart",Na),_e.addEventListener("sessionend",us),this.render=function(I,G){if(G!==void 0&&G.isCamera!==!0){dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),_e.enabled===!0&&_e.isPresenting===!0&&(_e.cameraAutoUpdate===!0&&_e.updateCamera(G),G=_e.getCamera()),I.isScene===!0&&I.onBeforeRender(S,I,G,v),_=Oe.get(I,w.length),_.init(G),w.push(_),Ae.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),q.setFromProjectionMatrix(Ae,li,G.reversedDepth),me=this.localClippingEnabled,ee=Ne.init(this.clippingPlanes,me),b=oe.get(I,g.length),b.init(),g.push(b),_e.enabled===!0&&_e.isPresenting===!0){let ge=S.xr.getDepthSensingMesh();ge!==null&&$t(ge,G,-1/0,S.sortObjects)}$t(I,G,0,S.sortObjects),b.finish(),S.sortObjects===!0&&b.sort(ae,ye),Ee=_e.enabled===!1||_e.isPresenting===!1||_e.hasDepthSensing()===!1,Ee&&he.addToRenderList(b,I),this.info.render.frame++,ee===!0&&Ne.beginShadows();let J=_.state.shadowsArray;se.render(J,I,G),ee===!0&&Ne.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=b.opaque,H=b.transmissive;if(_.setupLights(),G.isArrayCamera){let ge=G.cameras;if(H.length>0)for(let Ie=0,Ve=ge.length;Ie<Ve;Ie++){let Be=ge[Ie];$n($,H,I,Be)}Ee&&he.render(I);for(let Ie=0,Ve=ge.length;Ie<Ve;Ie++){let Be=ge[Ie];yn(b,I,Be,Be.viewport)}}else H.length>0&&$n($,H,I,G),Ee&&he.render(I),yn(b,I,G);v!==null&&M===0&&(qe.updateMultisampleRenderTarget(v),qe.updateRenderTargetMipmap(v)),I.isScene===!0&&I.onAfterRender(S,I,G),O.resetDefaultState(),C=-1,P=null,w.pop(),w.length>0?(_=w[w.length-1],ee===!0&&Ne.setGlobalState(S.clippingPlanes,_.state.camera)):_=null,g.pop(),g.length>0?b=g[g.length-1]:b=null};function $t(I,G,J,$){if(I.visible===!1)return;if(I.layers.test(G.layers)){if(I.isGroup)J=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(G);else if(I.isLight)_.pushLight(I),I.castShadow&&_.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||q.intersectsSprite(I)){$&&Ge.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Ae);let Ie=Q.update(I),Ve=I.material;Ve.visible&&b.push(I,Ie,Ve,J,Ge.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||q.intersectsObject(I))){let Ie=Q.update(I),Ve=I.material;if($&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Ge.copy(I.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),Ge.copy(Ie.boundingSphere.center)),Ge.applyMatrix4(I.matrixWorld).applyMatrix4(Ae)),Array.isArray(Ve)){let Be=Ie.groups;for(let et=0,st=Be.length;et<st;et++){let Ke=Be[et],ft=Ve[Ke.materialIndex];ft&&ft.visible&&b.push(I,Ie,ft,J,Ge.z,Ke)}}else Ve.visible&&b.push(I,Ie,Ve,J,Ge.z,null)}}let ge=I.children;for(let Ie=0,Ve=ge.length;Ie<Ve;Ie++)$t(ge[Ie],G,J,$)}function yn(I,G,J,$){let{opaque:H,transmissive:ge,transparent:Ie}=I;_.setupLightsView(J),ee===!0&&Ne.setGlobalState(S.clippingPlanes,J),$&&ie.viewport(U.copy($)),H.length>0&&Vs(H,G,J),ge.length>0&&Vs(ge,G,J),Ie.length>0&&Vs(Ie,G,J),ie.buffers.depth.setTest(!0),ie.buffers.depth.setMask(!0),ie.buffers.color.setMask(!0),ie.setPolygonOffset(!1)}function $n(I,G,J,$){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;_.state.transmissionRenderTarget[$.id]===void 0&&(_.state.transmissionRenderTarget[$.id]=new Hn(1,1,{generateMipmaps:!0,type:Ue.has("EXT_color_buffer_half_float")||Ue.has("EXT_color_buffer_float")?ei:Xn,minFilter:vn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Mt.workingColorSpace}));let ge=_.state.transmissionRenderTarget[$.id],Ie=$.viewport||U;ge.setSize(Ie.z*S.transmissionResolutionScale,Ie.w*S.transmissionResolutionScale);let Ve=S.getRenderTarget(),Be=S.getActiveCubeFace(),et=S.getActiveMipmapLevel();S.setRenderTarget(ge),S.getClearColor(k),X=S.getClearAlpha(),X<1&&S.setClearColor(16777215,.5),S.clear(),Ee&&he.render(J);let st=S.toneMapping;S.toneMapping=Wi;let Ke=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),_.setupLightsView($),ee===!0&&Ne.setGlobalState(S.clippingPlanes,$),Vs(I,J,$),qe.updateMultisampleRenderTarget(ge),qe.updateRenderTargetMipmap(ge),Ue.has("WEBGL_multisampled_render_to_texture")===!1){let ft=!1;for(let gt=0,zt=G.length;gt<zt;gt++){let Ht=G[gt],{object:Et,geometry:Qe,material:Tt,group:vt}=Ht;if(Tt.side===Bt&&Et.layers.test($.layers)){let Rn=Tt.side;Tt.side=Dn,Tt.needsUpdate=!0,Gs(Et,J,$,Qe,Tt,vt),Tt.side=Rn,Tt.needsUpdate=!0,ft=!0}}ft===!0&&(qe.updateMultisampleRenderTarget(ge),qe.updateRenderTargetMipmap(ge))}S.setRenderTarget(Ve,Be,et),S.setClearColor(k,X),Ke!==void 0&&($.viewport=Ke),S.toneMapping=st}function Vs(I,G,J){let $=G.isScene===!0?G.overrideMaterial:null;for(let H=0,ge=I.length;H<ge;H++){let Ie=I[H],{object:Ve,geometry:Be,group:et}=Ie,st=Ie.material;st.allowOverride===!0&&$!==null&&(st=$),Ve.layers.test(J.layers)&&Gs(Ve,G,J,Be,st,et)}}function Gs(I,G,J,$,H,ge){I.onBeforeRender(S,G,J,$,H,ge),I.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),H.onBeforeRender(S,G,J,$,I,ge),H.transparent===!0&&H.side===Bt&&H.forceSinglePass===!1?(H.side=Dn,H.needsUpdate=!0,S.renderBufferDirect(J,G,$,H,I,ge),H.side=Bi,H.needsUpdate=!0,S.renderBufferDirect(J,G,$,H,I,ge),H.side=Bt):S.renderBufferDirect(J,G,$,H,I,ge),I.onAfterRender(S,G,J,$,H,ge)}function Hs(I,G,J){G.isScene!==!0&&(G=De);let $=ue.get(I),H=_.state.lights,ge=_.state.shadowsArray,Ie=H.state.version,Ve=W.getParameters(I,H.state,ge,G,J),Be=W.getProgramCacheKey(Ve),et=$.programs;$.environment=I.isMeshStandardMaterial?G.environment:null,$.fog=G.fog,$.envMap=(I.isMeshStandardMaterial?A:D).get(I.envMap||$.environment),$.envMapRotation=$.environment!==null&&I.envMap===null?G.environmentRotation:I.envMapRotation,et===void 0&&(I.addEventListener("dispose",it),et=new Map,$.programs=et);let st=et.get(Be);if(st!==void 0){if($.currentProgram===st&&$.lightsStateVersion===Ie)return Oa(I,Ve),st}else Ve.uniforms=W.getUniforms(I),I.onBeforeCompile(Ve,S),st=W.acquireProgram(Ve,Be),et.set(Be,st),$.uniforms=Ve.uniforms;let Ke=$.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Ke.clippingPlanes=Ne.uniform),Oa(I,Ve),$.needsLights=mn(I),$.lightsStateVersion=Ie,$.needsLights&&(Ke.ambientLightColor.value=H.state.ambient,Ke.lightProbe.value=H.state.probe,Ke.directionalLights.value=H.state.directional,Ke.directionalLightShadows.value=H.state.directionalShadow,Ke.spotLights.value=H.state.spot,Ke.spotLightShadows.value=H.state.spotShadow,Ke.rectAreaLights.value=H.state.rectArea,Ke.ltc_1.value=H.state.rectAreaLTC1,Ke.ltc_2.value=H.state.rectAreaLTC2,Ke.pointLights.value=H.state.point,Ke.pointLightShadows.value=H.state.pointShadow,Ke.hemisphereLights.value=H.state.hemi,Ke.directionalShadowMap.value=H.state.directionalShadowMap,Ke.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ke.spotShadowMap.value=H.state.spotShadowMap,Ke.spotLightMatrix.value=H.state.spotLightMatrix,Ke.spotLightMap.value=H.state.spotLightMap,Ke.pointShadowMap.value=H.state.pointShadowMap,Ke.pointShadowMatrix.value=H.state.pointShadowMatrix),$.currentProgram=st,$.uniformsList=null,st}function Fa(I){if(I.uniformsList===null){let G=I.currentProgram.getUniforms();I.uniformsList=Sr.seqWithValue(G.seq,I.uniforms)}return I.uniformsList}function Oa(I,G){let J=ue.get(I);J.outputColorSpace=G.outputColorSpace,J.batching=G.batching,J.batchingColor=G.batchingColor,J.instancing=G.instancing,J.instancingColor=G.instancingColor,J.instancingMorph=G.instancingMorph,J.skinning=G.skinning,J.morphTargets=G.morphTargets,J.morphNormals=G.morphNormals,J.morphColors=G.morphColors,J.morphTargetsCount=G.morphTargetsCount,J.numClippingPlanes=G.numClippingPlanes,J.numIntersection=G.numClipIntersection,J.vertexAlphas=G.vertexAlphas,J.vertexTangents=G.vertexTangents,J.toneMapping=G.toneMapping}function Hc(I,G,J,$,H){G.isScene!==!0&&(G=De),qe.resetTextureUnits();let ge=G.fog,Ie=$.isMeshStandardMaterial?G.environment:null,Ve=v===null?S.outputColorSpace:v.isXRRenderTarget===!0?v.texture.colorSpace:zi,Be=($.isMeshStandardMaterial?A:D).get($.envMap||Ie),et=$.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,st=!!J.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ke=!!J.morphAttributes.position,ft=!!J.morphAttributes.normal,gt=!!J.morphAttributes.color,zt=Wi;$.toneMapped&&(v===null||v.isXRRenderTarget===!0)&&(zt=S.toneMapping);let Ht=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Et=Ht!==void 0?Ht.length:0,Qe=ue.get($),Tt=_.state.lights;if(ee===!0&&(me===!0||I!==P)){let jt=I===P&&$.id===C;Ne.setState($,I,jt)}let vt=!1;$.version===Qe.__version?(Qe.needsLights&&Qe.lightsStateVersion!==Tt.state.version||Qe.outputColorSpace!==Ve||H.isBatchedMesh&&Qe.batching===!1||!H.isBatchedMesh&&Qe.batching===!0||H.isBatchedMesh&&Qe.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Qe.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Qe.instancing===!1||!H.isInstancedMesh&&Qe.instancing===!0||H.isSkinnedMesh&&Qe.skinning===!1||!H.isSkinnedMesh&&Qe.skinning===!0||H.isInstancedMesh&&Qe.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Qe.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Qe.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Qe.instancingMorph===!1&&H.morphTexture!==null||Qe.envMap!==Be||$.fog===!0&&Qe.fog!==ge||Qe.numClippingPlanes!==void 0&&(Qe.numClippingPlanes!==Ne.numPlanes||Qe.numIntersection!==Ne.numIntersection)||Qe.vertexAlphas!==et||Qe.vertexTangents!==st||Qe.morphTargets!==Ke||Qe.morphNormals!==ft||Qe.morphColors!==gt||Qe.toneMapping!==zt||Qe.morphTargetsCount!==Et)&&(vt=!0):(vt=!0,Qe.__version=$.version);let Rn=Qe.currentProgram;vt===!0&&(Rn=Hs($,G,H));let Ct=!1,Nt=!1,ni=!1,At=Rn.getUniforms(),Jt=Qe.uniforms;if(ie.useProgram(Rn.program)&&(Ct=!0,Nt=!0,ni=!0),$.id!==C&&(C=$.id,Nt=!0),Ct||P!==I){ie.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),At.setValue(L,"projectionMatrix",I.projectionMatrix),At.setValue(L,"viewMatrix",I.matrixWorldInverse);let xn=At.map.cameraPosition;xn!==void 0&&xn.setValue(L,be.setFromMatrixPosition(I.matrixWorld)),le.logarithmicDepthBuffer&&At.setValue(L,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&At.setValue(L,"isOrthographic",I.isOrthographicCamera===!0),P!==I&&(P=I,Nt=!0,ni=!0)}if(H.isSkinnedMesh){At.setOptional(L,H,"bindMatrix"),At.setOptional(L,H,"bindMatrixInverse");let jt=H.skeleton;jt&&(jt.boneTexture===null&&jt.computeBoneTexture(),At.setValue(L,"boneTexture",jt.boneTexture,qe))}H.isBatchedMesh&&(At.setOptional(L,H,"batchingTexture"),At.setValue(L,"batchingTexture",H._matricesTexture,qe),At.setOptional(L,H,"batchingIdTexture"),At.setValue(L,"batchingIdTexture",H._indirectTexture,qe),At.setOptional(L,H,"batchingColorTexture"),H._colorsTexture!==null&&At.setValue(L,"batchingColorTexture",H._colorsTexture,qe));let en=J.morphAttributes;if((en.position!==void 0||en.normal!==void 0||en.color!==void 0)&&Ze.update(H,J,Rn),(Nt||Qe.receiveShadow!==H.receiveShadow)&&(Qe.receiveShadow=H.receiveShadow,At.setValue(L,"receiveShadow",H.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Jt.envMap.value=Be,Jt.flipEnvMap.value=Be.isCubeTexture&&Be.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&G.environment!==null&&(Jt.envMapIntensity.value=G.environmentIntensity),Jt.dfgLUT!==void 0&&(Jt.dfgLUT.value=y1()),Nt&&(At.setValue(L,"toneMappingExposure",S.toneMappingExposure),Qe.needsLights&&Wc(Jt,ni),ge&&$.fog===!0&&de.refreshFogUniforms(Jt,ge),de.refreshMaterialUniforms(Jt,$,ne,te,_.state.transmissionRenderTarget[I.id]),Sr.upload(L,Fa(Qe),Jt,qe)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Sr.upload(L,Fa(Qe),Jt,qe),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&At.setValue(L,"center",H.center),At.setValue(L,"modelViewMatrix",H.modelViewMatrix),At.setValue(L,"normalMatrix",H.normalMatrix),At.setValue(L,"modelMatrix",H.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let jt=$.uniformsGroups;for(let xn=0,Lr=jt.length;xn<Lr;xn++){let ii=jt[xn];xe.update(ii,Rn),xe.bind(ii,Rn)}}return Rn}function Wc(I,G){I.ambientLightColor.needsUpdate=G,I.lightProbe.needsUpdate=G,I.directionalLights.needsUpdate=G,I.directionalLightShadows.needsUpdate=G,I.pointLights.needsUpdate=G,I.pointLightShadows.needsUpdate=G,I.spotLights.needsUpdate=G,I.spotLightShadows.needsUpdate=G,I.rectAreaLights.needsUpdate=G,I.hemisphereLights.needsUpdate=G}function mn(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return v},this.setRenderTargetTextures=function(I,G,J){let $=ue.get(I);$.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),ue.get(I.texture).__webglTexture=G,ue.get(I.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:J,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,G){let J=ue.get(I);J.__webglFramebuffer=G,J.__useDefaultFramebuffer=G===void 0};let Ba=L.createFramebuffer();this.setRenderTarget=function(I,G=0,J=0){v=I,T=G,M=J;let $=!0,H=null,ge=!1,Ie=!1;if(I){let Be=ue.get(I);if(Be.__useDefaultFramebuffer!==void 0)ie.bindFramebuffer(L.FRAMEBUFFER,null),$=!1;else if(Be.__webglFramebuffer===void 0)qe.setupRenderTarget(I);else if(Be.__hasExternalTextures)qe.rebindTextures(I,ue.get(I.texture).__webglTexture,ue.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Ke=I.depthTexture;if(Be.__boundDepthTexture!==Ke){if(Ke!==null&&ue.has(Ke)&&(I.width!==Ke.image.width||I.height!==Ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");qe.setupDepthRenderbuffer(I)}}let et=I.texture;(et.isData3DTexture||et.isDataArrayTexture||et.isCompressedArrayTexture)&&(Ie=!0);let st=ue.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(st[G])?H=st[G][J]:H=st[G],ge=!0):I.samples>0&&qe.useMultisampledRTT(I)===!1?H=ue.get(I).__webglMultisampledFramebuffer:Array.isArray(st)?H=st[J]:H=st,U.copy(I.viewport),N.copy(I.scissor),F=I.scissorTest}else U.copy(Pe).multiplyScalar(ne).floor(),N.copy(we).multiplyScalar(ne).floor(),F=Ye;if(J!==0&&(H=Ba),ie.bindFramebuffer(L.FRAMEBUFFER,H)&&$&&ie.drawBuffers(I,H),ie.viewport(U),ie.scissor(N),ie.setScissorTest(F),ge){let Be=ue.get(I.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+G,Be.__webglTexture,J)}else if(Ie){let Be=G;for(let et=0;et<I.textures.length;et++){let st=ue.get(I.textures[et]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+et,st.__webglTexture,J,Be)}}else if(I!==null&&J!==0){let Be=ue.get(I.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Be.__webglTexture,J)}C=-1},this.readRenderTargetPixels=function(I,G,J,$,H,ge,Ie,Ve=0){if(!(I&&I.isWebGLRenderTarget)){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=ue.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ie!==void 0&&(Be=Be[Ie]),Be){ie.bindFramebuffer(L.FRAMEBUFFER,Be);try{let et=I.textures[Ve],st=et.format,Ke=et.type;if(!le.textureFormatReadable(st)){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!le.textureTypeReadable(Ke)){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=I.width-$&&J>=0&&J<=I.height-H&&(I.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ve),L.readPixels(G,J,$,H,nt.convert(st),nt.convert(Ke),ge))}finally{let et=v!==null?ue.get(v).__webglFramebuffer:null;ie.bindFramebuffer(L.FRAMEBUFFER,et)}}},this.readRenderTargetPixelsAsync=async function(I,G,J,$,H,ge,Ie,Ve=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=ue.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ie!==void 0&&(Be=Be[Ie]),Be)if(G>=0&&G<=I.width-$&&J>=0&&J<=I.height-H){ie.bindFramebuffer(L.FRAMEBUFFER,Be);let et=I.textures[Ve],st=et.format,Ke=et.type;if(!le.textureFormatReadable(st))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!le.textureTypeReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ft=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,ft),L.bufferData(L.PIXEL_PACK_BUFFER,ge.byteLength,L.STREAM_READ),I.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ve),L.readPixels(G,J,$,H,nt.convert(st),nt.convert(Ke),0);let gt=v!==null?ue.get(v).__webglFramebuffer:null;ie.bindFramebuffer(L.FRAMEBUFFER,gt);let zt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await qu(L,zt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,ft),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ge),L.deleteBuffer(ft),L.deleteSync(zt),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,G=null,J=0){let $=Math.pow(2,-J),H=Math.floor(I.image.width*$),ge=Math.floor(I.image.height*$),Ie=G!==null?G.x:0,Ve=G!==null?G.y:0;qe.setTexture2D(I,0),L.copyTexSubImage2D(L.TEXTURE_2D,J,0,0,Ie,Ve,H,ge),ie.unbindTexture()};let fs=L.createFramebuffer(),ds=L.createFramebuffer();this.copyTextureToTexture=function(I,G,J=null,$=null,H=0,ge=null){ge===null&&(H!==0?(lr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ge=H,H=0):ge=0);let Ie,Ve,Be,et,st,Ke,ft,gt,zt,Ht=I.isCompressedTexture?I.mipmaps[ge]:I.image;if(J!==null)Ie=J.max.x-J.min.x,Ve=J.max.y-J.min.y,Be=J.isBox3?J.max.z-J.min.z:1,et=J.min.x,st=J.min.y,Ke=J.isBox3?J.min.z:0;else{let en=Math.pow(2,-H);Ie=Math.floor(Ht.width*en),Ve=Math.floor(Ht.height*en),I.isDataArrayTexture?Be=Ht.depth:I.isData3DTexture?Be=Math.floor(Ht.depth*en):Be=1,et=0,st=0,Ke=0}$!==null?(ft=$.x,gt=$.y,zt=$.z):(ft=0,gt=0,zt=0);let Et=nt.convert(G.format),Qe=nt.convert(G.type),Tt;G.isData3DTexture?(qe.setTexture3D(G,0),Tt=L.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(qe.setTexture2DArray(G,0),Tt=L.TEXTURE_2D_ARRAY):(qe.setTexture2D(G,0),Tt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,G.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,G.unpackAlignment);let vt=L.getParameter(L.UNPACK_ROW_LENGTH),Rn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Ct=L.getParameter(L.UNPACK_SKIP_PIXELS),Nt=L.getParameter(L.UNPACK_SKIP_ROWS),ni=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Ht.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ht.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,et),L.pixelStorei(L.UNPACK_SKIP_ROWS,st),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ke);let At=I.isDataArrayTexture||I.isData3DTexture,Jt=G.isDataArrayTexture||G.isData3DTexture;if(I.isDepthTexture){let en=ue.get(I),jt=ue.get(G),xn=ue.get(en.__renderTarget),Lr=ue.get(jt.__renderTarget);ie.bindFramebuffer(L.READ_FRAMEBUFFER,xn.__webglFramebuffer),ie.bindFramebuffer(L.DRAW_FRAMEBUFFER,Lr.__webglFramebuffer);for(let ii=0;ii<Be;ii++)At&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ue.get(I).__webglTexture,H,Ke+ii),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ue.get(G).__webglTexture,ge,zt+ii)),L.blitFramebuffer(et,st,Ie,Ve,ft,gt,Ie,Ve,L.DEPTH_BUFFER_BIT,L.NEAREST);ie.bindFramebuffer(L.READ_FRAMEBUFFER,null),ie.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(H!==0||I.isRenderTargetTexture||ue.has(I)){let en=ue.get(I),jt=ue.get(G);ie.bindFramebuffer(L.READ_FRAMEBUFFER,fs),ie.bindFramebuffer(L.DRAW_FRAMEBUFFER,ds);for(let xn=0;xn<Be;xn++)At?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,en.__webglTexture,H,Ke+xn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,en.__webglTexture,H),Jt?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,jt.__webglTexture,ge,zt+xn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,jt.__webglTexture,ge),H!==0?L.blitFramebuffer(et,st,Ie,Ve,ft,gt,Ie,Ve,L.COLOR_BUFFER_BIT,L.NEAREST):Jt?L.copyTexSubImage3D(Tt,ge,ft,gt,zt+xn,et,st,Ie,Ve):L.copyTexSubImage2D(Tt,ge,ft,gt,et,st,Ie,Ve);ie.bindFramebuffer(L.READ_FRAMEBUFFER,null),ie.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Jt?I.isDataTexture||I.isData3DTexture?L.texSubImage3D(Tt,ge,ft,gt,zt,Ie,Ve,Be,Et,Qe,Ht.data):G.isCompressedArrayTexture?L.compressedTexSubImage3D(Tt,ge,ft,gt,zt,Ie,Ve,Be,Et,Ht.data):L.texSubImage3D(Tt,ge,ft,gt,zt,Ie,Ve,Be,Et,Qe,Ht):I.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ge,ft,gt,Ie,Ve,Et,Qe,Ht.data):I.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ge,ft,gt,Ht.width,Ht.height,Et,Ht.data):L.texSubImage2D(L.TEXTURE_2D,ge,ft,gt,Ie,Ve,Et,Qe,Ht);L.pixelStorei(L.UNPACK_ROW_LENGTH,vt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Rn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ct),L.pixelStorei(L.UNPACK_SKIP_ROWS,Nt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,ni),ge===0&&G.generateMipmaps&&L.generateMipmap(Tt),ie.unbindTexture()},this.initRenderTarget=function(I){ue.get(I).__webglFramebuffer===void 0&&qe.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?qe.setTextureCube(I,0):I.isData3DTexture?qe.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?qe.setTexture2DArray(I,0):qe.setTexture2D(I,0),ie.unbindTexture()},this.resetState=function(){T=0,M=0,v=null,ie.reset(),O.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Mt._getUnpackColorSpace()}};var an=new Y(.893,.246,.374).normalize(),os=768,Fs=384,b1=`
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
}`;async function M1(){if(!navigator.gpu)return null;let i=await navigator.gpu.requestAdapter({powerPreference:"low-power"});if(!i)return null;let e=await i.requestDevice();try{let t=os*Fs*16,n=e.createShaderModule({code:b1}),s=await e.createComputePipelineAsync({layout:"auto",compute:{module:n,entryPoint:"main"}}),r=e.createBuffer({size:t,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC}),a=e.createBuffer({size:t,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),o=e.createBindGroup({layout:s.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:r}}]}),l=e.createCommandEncoder(),c=l.beginComputePass();c.setPipeline(s),c.setBindGroup(0,o),c.dispatchWorkgroups(os/8,Fs/8),c.end(),l.copyBufferToBuffer(r,0,a,0,t),e.queue.submit([l.finish()]),await a.mapAsync(GPUMapMode.READ);let h=a.getMappedRange().slice(0);return a.unmap(),new Float32Array(h)}finally{e.destroy()}}function S1(){let i=new Float32Array(os*Fs*4);for(let e=0;e<Fs;e++){let t=((e+.5)/Fs-.5)*Math.PI,n=Math.sin(t),s=Math.cos(t),r=1-Math.exp(-Math.max(0,n)*15.4);for(let a=0;a<os;a++){let o=((a+.5)/os-.5)*2*Math.PI,l=s*Math.cos(o),c=s*Math.sin(o),f=.075*Math.max(l*an.x+n*an.y+c*an.z,0)**5,u=4*(a+os*e),d=Math.min(1,Math.max(0,-n*4));i[u]=(.657-.605*r+f)*(1-d)+.16*d,i[u+1]=(.692-.491*r+.67*f)*(1-d)+.166*d,i[u+2]=(.691-.221*r+.365*f)*(1-d)+.122*d,i[u+3]=1}}return i}function Cf(i,e,t){rt.shadowmap_pars_fragment=rt.shadowmap_pars_fragment.replace("return mix( 1.0, shadow, shadowIntensity );",`float limit=max(abs(shadowCoord.x-.5),abs(shadowCoord.y-.5));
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
    #endif`,rt.tonemapping_fragment=`
      vec3 sceneEnergy=max(gl_FragColor.rgb,vec3(0.));
      float L=dot(sceneEnergy,vec3(.2126,.7152,.0722));
      sceneEnergy+=vec3(.002,.005,.009)*exp(-L*11.);
      vec3 over=max(vec3(0.),sceneEnergy-.59);
      gl_FragColor.rgb=min(sceneEnergy,vec3(.59))+over/(1.+over*2.35);
    `;let n,s=(r,a)=>{let o=new Uint16Array(os*Fs*4);for(let c=0;c<o.length;c++)o[c]=As.toHalfFloat(r[c]);let l=new Wt(o,os,Fs,Bn,ei);l.minFilter=l.magFilter=wt,l.mapping=gr,l.needsUpdate=!0,l.colorSpace=zi,i.background=i.environment=l,i.environmentIntensity=.27,i.userData.atmosphere=a?"WebGPU":"analytic",n?.dispose(),n=l,t()};return s(S1(),!1),Promise.race([M1(),new Promise(r=>setTimeout(()=>r(null),2800))]).then(r=>{r&&s(r,!0)}).catch(r=>{})}var Lc={value:null},uh={value:null},Rf={value:null},If={value:1};async function Pf(i){let e=new Uint8Array(256),t=0;for(let[r,a,o]of i)o===.5&&(e[2*r+32*a]=++t);uh.value=new Wt(e,16,16,qn),uh.value.needsUpdate=!0;let n=new Image,s=document.getElementById("irradiance");n.src="course-light.webp?v=1",s&&s.remove();try{await n.decode();let r=Lc.value=new cn(n);r.flipY=!1,r.colorSpace=Yn,r.magFilter=r.minFilter=wt,r.generateMipmaps=!1,r.needsUpdate=!0}catch{If.value=0,Lc.value=new Wt(new Uint8Array([0,0,0,255]),1,1),Lc.value.needsUpdate=!0}}function Df(i){Rf.value=i}var fh=`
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
`;function dh(i){Object.assign(i,{bounceAtlas:Lc,bounceIndex:uh,solarKey:{value:an},giAmount:If,groundAltitude:Rf})}function cs(i){dh(i.uniforms),i.fragmentShader=fh+i.fragmentShader.replace("#include <lights_fragment_begin>",`
        #include <lights_fragment_begin>
        #if defined(RE_IndirectDiffuse)
        vec3 cameraRelative=vViewPosition*mat3(viewMatrix);
        irradiance=localIrradiance(irradiance,cameraPosition-cameraRelative,
             geometryNormal*mat3(viewMatrix),length(cameraRelative));
        #endif
    `)}function Lf(i,e){let t=new Wt(i,e,e,qn);return t.magFilter=wt,t.minFilter=vn,t.generateMipmaps=!0,t.needsUpdate=!0,t}var w1=Lf(new Uint8Array(1),1);function Uf(i,e){let t=new Map,n=e?512:896;for(let[,s,,r]of i)for(let a=2;a<r.length;a+=2){let o=r[a-2]*.01,l=r[a-1]*.01,c=r[a]*.01-o,h=r[a+1]*.01-l,f=Math.ceil(Math.hypot(c,h)/38),u=s*.5;for(let d=0;d<f;d++){let m=o+c*d/f,y=l+h*d/f,x=c/f,p=h/f,b=Math.min(m,m+x)-u-12,_=Math.max(m,m+x)+u+12,g=Math.min(y,y+p)-u-12,w=Math.max(y,y+p)+u+12;for(let S=Math.floor(b/2020);S<=Math.floor(_/2020);S++)for(let E=Math.floor(g/2020);E<=Math.floor(w/2020);E++){let T=S*32+E;t.has(T)||t.set(T,[]),t.get(T).push([m-S*2020,y-E*2020,x,p,u])}}}return(s,r,a)=>{let o=t.get(64*s+2*r);if(a!==.5||!o)return w1;let l=new Uint8Array(n*n),c=2020/n;for(let[h,f,u,d,m]of o){let y=m+11,x=1/Math.max(1e-4,u*u+d*d),p=Math.max(0,Math.floor((Math.min(h,h+u)-y)/c)),b=Math.min(n,(Math.max(h,h+u)+y)/c),_=Math.max(0,Math.floor((Math.min(f,f+d)-y)/c)),g=Math.min(n,(Math.max(f,f+d)+y)/c);for(let w=_;w<g;w++)for(let S=p;S<b;S++){let E=(S+.5)*c-h,T=(w+.5)*c-f,M=Math.min(1,Math.max(0,(u*E+d*T)*x)),v=E-u*M,C=T-d*M,P=Math.sqrt(v*v+C*C)-m,U=S+w*n;l[U]=Math.max(l[U],Math.min(255,Math.round((10-P)*18.2)))}}return Lf(l,n)}}var ph=di.clamp,Os=di.smoothstep;function Tr(i,e,t=0){let n=i.length,s=Math.ceil(e*3),r=[],a=new Float64Array(n),o=0;for(let l=-s;l<=s;l++){let c=Math.exp(-.5*(l/e)**2);r.push(c),o+=c}for(let l=0;l<n;l++){let c=0;for(let h=-s;h<=s;h++)c+=r[h+s]*i[ph(l+h+t,0,n-1)];a[l]=c/o}return a}function Nf(i,e,t,n,s){let r=Math.ceil(i*256),a=r+1,o=()=>new Float64Array(a),l=Array.from({length:a},(T,M)=>e(M/r*i)),c=Tr(l.map(T=>T.x),2.7),h=Tr(l.map(T=>T.z),2.7),f=Tr(l.map(T=>T.y),5),u=o();for(let T=0;T<a;T++){let M=Math.max(0,T-4),v=Math.min(a-1,T+4),C=Math.atan2(c[M]-c[v],h[M]-h[v]),P=T?u[T-1]:C;u[T]=P+Math.atan2(Math.sin(C-P),Math.cos(C-P))}let d=Tr(u,14,4),m=o(),y=o(),x=o(),p=new Map,b=(T,M)=>Math.floor(T/40)*2048+Math.floor(M/40);function _(T,M,v,C){let P=b(T,M);p.has(P)||p.set(P,[]),p.get(P).push(T,M,v,C)}for(let[T,M,v,,C]of t)v>=9&&_(T,M,C+2,s(T,M)*1e3+v*1.07);for(let T of n){let M=1/0,v=-1/0,C=1/0,P=-1/0;for(let F=1;F<T.length;F+=2)M=Math.min(M,T[F]),v=Math.max(v,T[F]),C=Math.min(C,T[F+1]),P=Math.max(P,T[F+1]);let U=(M+v)*.5,N=(C+P)*.5;_(U,N,Math.min(34,Math.hypot(M-v,P-C)*.5),s(U,N)*1e3+T[0]*1.08+3.6)}let g=o();for(let T=0;T<a;T++)g[T]=Os(Math.abs(d[Math.min(a-1,T+16)]-d[Math.max(0,T-16)]),.14,1.46);let w=Tr(g,15,5);for(let T=0;T<a;T++){let M=T/r*i,v=(ne,ae,ye)=>Os(M,ne-ye,ne)*(1-Os(M,ae,ae+ye)),C=v(12.94,13.45,.56),P=v(18.38,18.74,.49),U=v(21.39,21.83,.45),N=v(5.41,5.68,.27),F=Os(M,25.91,26.15),k=C+P+U;d[T]+=.034*Math.sin(M*2.72)-.21*C+.32*P-.284*U-.119*N-.047*F;let X=1-Os(M,.03,.52);m[T]=.235-.054*X+.113*w[T]+.013*Math.cos(M*3.8)+.053*k-.018*N-.021*F,y[T]=.094+.022*X+.033*w[T]+.006*Math.cos(M*2.3)+.036*k-.013*N-.021*F;let z=Math.sin(d[T])*y[T]*1e3*Math.cos(m[T]),te=Math.cos(d[T])*y[T]*1e3*Math.cos(m[T]);for(let ne of[1,.79,.59]){let ae=(c[T]+16.16)*1e3+z*ne,ye=(h[T]+16.16)*1e3+te*ne,Pe=s(ae,ye)*1e3+5,we=b(ae,ye);for(let Ye=-1;Ye<=1;Ye++)for(let q=-1;q<=1;q++){let ee=p.get(we+2048*Ye+q);if(ee)for(let me=0;me<ee.length;me+=4){if(ee[me+3]<Pe)continue;let Ae=ee[me]-ae,be=ee[me+1]-ye,Ge=ee[me+2],De=1-Os(Ae*Ae+be*be,Ge*Ge,(Ge+9)**2);Pe=Math.max(Pe,f[T]*1e3+(ee[me+3]+2-f[T]*1e3)*De)}}x[T]=Math.max(x[T],(Pe*.001-f[T])/ne-Math.sin(m[T])*y[T])}}let S=o();for(let T=0;T<a;T++)for(let M=-24;M<=24;M++){let v=x[ph(T+M,0,a-1)]*(1-Os(Math.abs(M),4,24));S[T]=Math.max(S[T],v)}let E=Tr(S,6,2);return(T,M)=>{let v=ph(T/i*r,0,r),C=Math.min(r-1,Math.floor(v)),P=v-C,U=ne=>ne[C]+P*(ne[C+1]-ne[C]),N=U(m),F=U(y),k=F*Math.cos(N),X=F*Math.sin(N)+Math.min(.026,U(E)),z=e(T),te=M?.48:.78;return z.x+=(U(c)-z.x)*te,z.z+=(U(h)-z.z)*te,z.y=U(f),{center:z,yaw:U(d),pitch:Math.atan2(X,k)+(M?.023:0),dist:Math.hypot(k,X)*(M?1.09:1)}}}var dn=(i,e=0,t=1)=>Math.max(e,Math.min(i,t)),pi=(i,e,t)=>i+(e-i)*t,Ut=Math.PI*2,ba=Y,mt=i=>()=>(i=Math.imul(1664525,i)+1013904223>>>0,i/4294967296);function Qt(i,e){let t=Math.imul(i*97|0,1597334677)^Math.imul(e*89|0,3812015801);return t=Math.imul(t^t>>>16,569420461),(t^t>>>15)>>>0}var mh=new Map;function Uc(i){if(typeof i!="number")return i;if(!mh.has(i)){let e=new $e(i);mh.set(i,[e.r,e.g,e.b])}return mh.get(i)}var xt=(i,e)=>Uc(i).map(t=>t*e),Nc=(i,e,t)=>{let n=Uc(e);return Uc(i).map((s,r)=>pi(s,n[r],t))};var Bs=[0,1,0],pn=(i,e,t=1)=>[i[0]+e[0]*t,i[1]+e[1]*t,i[2]+e[2]*t],Ma=(i,e,t)=>[pi(i[0],e[0],t),pi(i[1],e[1],t),pi(i[2],e[2],t)];function ls(i,e,t){let n=e[0]-i[0],s=e[1]-i[1],r=e[2]-i[2],a=t[0]-i[0],o=t[1]-i[1],l=t[2]-i[2],c=s*l-r*o,h=r*a-n*l,f=n*o-s*a,u=Math.hypot(c,h,f)||1;return[c/u,h/u,f/u]}var Lt=class{constructor(){this.pos=[],this.uv=[],this.no=[],this.rgb=[],this.index=[]}vert(e,t,n,s){let r=this.pos.length/3;return this.pos.push(...e),this.uv.push(...t),this.no.push(...s),this.rgb.push(...Uc(n)),r}face(e,t,n,s,r,a=[0,0,1,1],o=null,l=null){let c=o||ls(e,t,n),[h,f,u,d]=a,m=this.vert(e,[h,f],l?l[0]:r,c);this.vert(t,[u,f],l?l[1]:r,c),this.vert(n,[u,d],l?l[2]:r,c),this.index.push(m,m+1,m+2),s&&(this.vert(s,[h,d],l?l[3]:r,c),this.index.push(m,m+2,m+3))}box(e,t,n,s,r,a,o,l=1,c=0,h=!1,f=[0,0,1,1],u=null){let d=l*s*.5,m=c*s*.5,y=-c*a*.5,x=l*a*.5,p=[e-d-y,t,n-m-x],b=[e+d-y,t,n+m-x],_=[e+d+y,t,n+m+x],g=[e-d+y,t,n-m+x],w=[p[0],t+r,p[2]],S=[b[0],t+r,b[2]],E=[_[0],t+r,_[2]],T=[g[0],t+r,g[2]];this.face(b,p,w,S,o,f,[c,0,-l]),this.face(_,b,S,E,o,f,[l,0,c]),this.face(g,_,E,T,o,f,[-c,0,l]),this.face(p,g,T,w,o,f,[-l,0,-c]),this.face(w,T,E,S,u||o,f,Bs),h&&this.face(p,b,_,g,xt(o,.6),f,[0,-1,0])}beam(e,t,n,s,r,a=5,o=[0,0,1,1]){let l=new ba(t[0]-e[0],t[1]-e[1],t[2]-e[2]).normalize(),c=new ba().crossVectors(l,Math.abs(l.z)<.93?new ba(0,0,1):new ba(1,0,0)).normalize(),h=new ba().crossVectors(l,c),f=(m,y,x)=>[y[0]+x*(c.x*Math.cos(m)+h.x*Math.sin(m)),y[1]+x*(c.y*Math.cos(m)+h.y*Math.sin(m)),y[2]+x*(c.z*Math.cos(m)+h.z*Math.sin(m))],u=f(0,e,n),d=f(0,t,s);for(let m=1;m<=a;m++){let y=Ut*m/a,x=f(y,e,n),p=f(y,t,s);this.face(u,x,p,d,r,o),u=x,d=p}}geometry(e=!0){let t=new Nn;if(e)for(let n=0;n<this.pos.length;n+=3)this.pos[n]=this.pos[n]*.001-16.16,this.pos[n+1]*=.001,this.pos[n+2]=this.pos[n+2]*.001-16.16;return t.setAttribute("position",new qt(this.pos,3)),t.setAttribute("normal",new qt(this.no,3)),t.setAttribute("uv",new qt(this.uv,2)),t.setAttribute("color",new qt(this.rgb,3)),t.setIndex(this.index),t}finish(e,t,n=!0,s=!0){if(!this.index.length)return;let r=new ln(this.geometry(),t);return r.castShadow=n,r.receiveShadow=s,e.add(r),r}};function Ar(i){i.removeFromParent(),i.traverse(e=>{e.isInstancedMesh?e.dispose():e.geometry&&!e.userData.shared&&e.geometry.dispose()})}var ti=320,Er,Cn=(i,e=.018,t=.018,n=.982,s=.982)=>[(i%4+e)*.25,(3-(i>>2)+t)*.25,(i%4+n)*.25,(3-(i>>2)+s)*.25];function T1(){if(Er)return Er;let i=document.createElement("canvas");i.width=i.height=4*ti;let e=i.getContext("2d"),t=mt(411),n=Array.from({length:256},(c,h)=>"rgb("+h+","+h+","+h+")"),s=c=>n[dn(c,0,255)|0],r=(c,h,f,u,d,m)=>{e.lineWidth=d,e.strokeStyle=s(m),e.beginPath(),e.moveTo(c,h),e.lineTo(f,u),e.stroke()},a=null,o=(c,h,f,u,d,m)=>{e.fillStyle=a?`rgb(${a[0]},${dn(m,0,255)|0},${a[1]})`:s(m),e.beginPath(),e.ellipse(c,h,f,u,d,0,Ut),e.fill()};function l(c,h){e.save(),e.translate(c%4*ti,(c>>2)*ti),e.beginPath(),e.rect(3,3,ti-6,ti-6),e.clip(),h(),e.restore()}for(let c of[0,1,2,3,4,8,9,10,12,15])l(c,()=>{let h=c===4,f=c===8,u=c===9,d=c>=10,m=h?77:d?47:f?37:41,y=mt(2421+c*1273),x=Array.from({length:7},(b,_)=>{let g=_*2.39996+y()*.63,w=_?54+y()*44:15;return[Math.cos(g)*w,Math.sin(g)*w]});e.translate(160,160);let p=[];for(let b=0;b<m;b++){let _=b*2.39996+t()*.8,g=Math.sqrt((b+t())/m),[w,S]=x[b%x.length],E=dn(Math.cos(_)*g*(h?121:93)+w*(h?.14:.39),-124,124),T=dn(Math.sin(_)*g*103+S*.32,-119,119),M=.63*Math.sqrt(1-g*g)+.37*t(),v=(d?23:26)*(t()*.69+.68);p.push([E,T,v,M]);let C=E*.51+t()*30-15,P=(T+99)*.44;r(0,94,C,P,t()*2.6+1.17,95),r(C,P,E,T,1.6,134)}p.sort((b,_)=>b[3]-_[3]);for(let[b,_,g,w]of p){let S=136+79*w;f||o(b,_,g*.74,g*.63,0,S*.73);let E=h?57:d?43:f?58:67;for(let T=0;T<E;T++){let M=t()*Ut,v=Math.sqrt(t()),C=Math.cos(M)*v,P=Math.sin(M)*v,U=S+t()*102-34*v-35*P-21*C-14,N=(h?4.65:f?10:u?8.6:6.12)*(.52+t()*.95),F=N*(f?.219:u?.41:.26+t()*.34),k=f?1.29-C*.89+t()*.64:M+t()-.5,X=b+C*g,z=_+P*g;c!==12&&(a=[Math.round(183+47*C+21*Math.cos(k)),Math.round(183-47*P-21*Math.sin(k))]),o(X,z,N,F,k,U),T%4===0&&o(X,z,N*.88,F*.29,k,U*1.28),a=null,c===12&&T%7===0&&w>.38&&(e.fillStyle=t()<.65?"#ff947b":"#ffcd6a",e.beginPath(),e.arc(X+2,z-3,4.6+t()*3.3,0,Ut),e.fill())}}});l(5,()=>{e.translate(160,0),r(0,320,0,7,8,171);for(let c=0;c<59;c++){let h=(c+t()*.47)/59;for(let f of[-1,1]){if(t()<.054)continue;let u=312-h*297+t()*2.45,d=f*(33+110*Math.pow(Math.sin(Math.PI*h),.62))*(.76+t()*.28),m=Math.min(u-7,21+39*h+t()*23),y=(t()-.6)*23,x=145+t()*111,p=d*(.84+t()*.15);e.beginPath(),e.moveTo(0,u+3.1),e.quadraticCurveTo(d*.66,u-m*.45+y,p,u-m),e.quadraticCurveTo(d*.56,u-m*.46+y-5.5,0,u-2.7),e.fillStyle=s(x),e.fill(),e.beginPath(),e.moveTo(0,u),e.quadraticCurveTo(d*.61,u-m*.46+y-3,p,u-m),e.strokeStyle=s(x*.63),e.lineWidth=1.3,e.stroke()}}r(0,320,0,16,3,238)}),l(6,()=>{e.translate(160,0),r(0,ti,0,4,8,110);for(let c=0;c<49;c++)for(let h of[-1,1]){let f=ti-22-c*5.8,u=h*(125-c*1.9)*(.72+t()*.38);r(0,f,u,f-23,4,130);for(let d=0;d<50;d++){let m=t();r(u*m,f-m*23,u*m+h*(3+t()*15),f-m*23-t()*17,2+t()*4,133+t()*118)}}}),l(13,()=>{r(160,319,160,168,10,184);for(let c=0;c<43;c++){let h=-1.62+c*.077,f=128+t()*20-13*Math.abs(h),u=(m,y)=>[160+Math.sin(m)*y,164-Math.cos(m)*y],d=u(h,f);e.fillStyle=s(134+t()*103),e.beginPath(),e.moveTo(160,178);for(let m of[u(h-.053,f*.74),d,u(h+.05,f*.64)])e.lineTo(...m);e.fill(),r(160,175,...d,1.73,241),t()<.38&&r(...d,d[0]+Math.sin(h)*6,d[1]+17+t()*21,1.8,158)}});for(let c of[7,14])l(c,()=>{e.fillStyle=s(212),e.fillRect(0,0,ti,ti);for(let h=0;h<2700;h++){let f=t()*ti,u=t()*ti;r(f,u,f+t()*9-4,u+4+t()*24,1+t()*5,161+t()*91)}if(c===14)for(let h=0;h<18;h++){let f=ti*h/18;for(let u=0;u<13;u++){let d=u*25,m=4*Math.sin(u*.41+h);r(d,f+m,d+26,f+m+2,4,111+t()*42),r(d,f+m+3,d+24,f+m+5,2,240)}}});return l(11,()=>{for(let c=0;c<87;c++){let h=t()*2-1,f=160+h*74,u=120+t()*143,d=f+h*54+t()*24;e.fillStyle=s(94+t()*97),e.beginPath(),e.moveTo(f-7,320),e.quadraticCurveTo(f,218,d,u),e.quadraticCurveTo(f+17,218,f+8,320),e.fill()}for(let c=0;c<179;c++){let h=(t()-.5)*2,f=160+h*(52+t()*92),u=19+h*h*144+t()*113,d=160+h*62,m=269-t()*104;if(e.beginPath(),e.moveTo(d,319),e.quadraticCurveTo(d,m,f,u),e.quadraticCurveTo(d+6+t()*4,m,d+4,319),e.fillStyle=s(132+t()*121),e.fill(),c%3===2&&(e.beginPath(),e.moveTo(d+1,318),e.quadraticCurveTo(d+1,m,f,u),e.lineWidth=1.79,e.strokeStyle=s(107+t()*64),e.stroke()),c%4===0)for(let y=0;y<8;y++)o(f-h*y*2.4,u+3*y,6,1.85,-1.57+h*.7+(y%2-.5)*.81,200+t()*54)}}),Er=new hi(i),Er.colorSpace=bn,Er.anisotropy=4,Er}function Sa(i,e=!1,t=!1){let n=new Pn({map:T1(),side:Bt,alphaTest:.32,alphaToCoverage:!0,vertexColors:!0});n.shadowSide=Bt,n.customProgramCacheKey=()=>e?"understory":t?"hillside":"canopy";let s=`
        #include <begin_vertex>
        float phase=instanceMatrix[3].x*143.+instanceMatrix[3].z*102.;
        float stiffness=max(position.y,0.)*max(position.y,0.)*${e?"3.7":"1.0"};
        transformed.x+=stiffness*(.018*gust.x+.009*sin(phase+gust.y*1.94));
        transformed.z+=stiffness*.009*cos(phase+gust.y*2.64);
        transformed.y+=stiffness*.0028*sin(phase+position.z*7.+gust.y*3.9);
    `,r=n.userData.shadow=new xr({map:n.map,alphaTest:.32,side:Bt,depthPacking:Tc});return r.customProgramCacheKey=()=>e?"grassShadow":"leafShadow",r.onBeforeCompile=a=>{a.uniforms.gust=i,a.vertexShader=`uniform vec2 gust;
`+a.vertexShader.replace("#include <begin_vertex>",s),a.fragmentShader=a.fragmentShader.replace("#include <alphatest_fragment>","if(diffuseColor.a < .345)discard;")},n.onBeforeCompile=a=>{cs(a),a.uniforms.gust=i,a.vertexShader=`uniform vec2 gust;
varying float blade;
`+a.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
            blade=float(!((uv.x>.75 && uv.y>.5 && uv.y<.75) || (uv.x>.5 && uv.x<.75 && uv.y<.25)));
            vColor.xyz=mix(color,vColor.xyz,blade);
        `).replace("#include <begin_vertex>",s),a.fragmentShader=`varying float blade;
`+a.fragmentShader.replace("#include <map_fragment>",`
            vec4 sampledDiffuseColor=texture2D(map,vMapUv);
            // Compensate for transparent texels in downsampled foliage,
            // preserving canopy hue and coverage as the camera moves.
            vec2 botCell=floor(vMapUv*4.);
            float folded=float(botCell.y==3.||(botCell.y==2.&&botCell.x==0.)||
                (botCell.y==1.&&botCell.x<3.)||(botCell.y==0.&&botCell.x==3.));
            float invCoverage=1./max(sampledDiffuseColor.a,.55);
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
        `).replace("#include <shadowmap_pars_fragment>",rt.shadowmap_pars_fragment.replace(/shadow = \(\s+texture2DCompare[\s\S]*?17\.0 \);/,`shadow = (texture2DCompare(shadowMap,shadowCoord.xy,shadowCoord.z)*2.
                +texture2DCompare(shadowMap,shadowCoord.xy+vec2(dx0,dy2),shadowCoord.z)
                +texture2DCompare(shadowMap,shadowCoord.xy+vec2(dx1,dy3),shadowCoord.z)
                +texture2DCompare(shadowMap,shadowCoord.xy+vec2(dx2,dy1),shadowCoord.z)
                +texture2DCompare(shadowMap,shadowCoord.xy+vec2(dx3,dy0),shadowCoord.z))/6.;`)).replace("#include <normal_fragment_begin>",rt.normal_fragment_begin.replace("normal *= faceDirection;","")).replace("#include <normal_fragment_maps>",`
            // Tilt the lobe normal towards each terminal leaflet. Use a fixed
            // world axis so reflected highlights do not rotate with the camera.
            vec3 axis=(mat3(viewMatrix)*vec3(.86,.24,.45));
            vec3 across=cross(normal,axis);
            normal=normalize(normal+.92*(across*foldNormal.x+cross(normal,across)*foldNormal.y));
        `).replace("#include <lights_lambert_pars_fragment>",rt.lights_lambert_pars_fragment.replace("vec3 irradiance = dotNL * directLight.color;",`
                float trans=pow(max(0.,dot(-directLight.direction,geometryViewDir)),4.);
                float rim=max(0.,dot(geometryNormal,normalize(directLight.direction+geometryViewDir)));
                float edge=1.-abs(dot(geometryViewDir,geometryNormal));
                float leafLight=.067+(.24+.33*edge)*trans+.07*edge;
                vec3 scattering=vec3(1.42,1.09,.39)*leafLight*(1.-dotNL*.76);
                vec3 irradiance = directLight.color*(dotNL+blade*scattering);
                reflectedLight.directSpecular+=directLight.color*(.016*blade*pow(rim,26.)*dotNL);
            `)).replace("#include <opaque_fragment>",`outgoingLight+=diffuseColor.rgb*blade*${e?".196":".066"};
            #include <opaque_fragment>`)},n}var Zn={value:new ct},A1,E1;function xh(){return E1??=Sa(Zn)}function Ff(i){return A1??=[gh(0,517,i),xh()]}function gh(i,e,t){let n=new Lt,s=mt(e),r=!t&&e%3===0,a=t?1.237:.854,o=t?.07:s()*.39+.095,l=m=>[o*m*(.23+.77*m),a*m,-.1*Math.sin(m*3.1)],c=[.39,.31,.238],h=Cn(14,.056,.06,.944,.94);if(t){let m=t.attributes.position;for(let y=0;y<504;y+=3){let x=[],p=[];for(let g=y;g<y+3;g++){let w=m.getY(g)/a,S=l(w),E=1.31+.62*(1-w)**6+.84*w**8;x.push([S[0]+m.getX(g)*E,S[1],S[2]+m.getZ(g)*E]);let T=Math.floor(y/84),M=Math.atan2(m.getZ(g),m.getX(g));p.push([.625+Math.sin(M*2+.4)*.105,.024+.201*dn(w*6-T)])}let b=ls(...x),_=n.pos.length/3;x.forEach((g,w)=>n.vert(g,p[w],c,b)),n.index.push(_,_+1,_+2)}}else{let m=[7,4,2,1][i],y=x=>(r?.045:.065)+.064*(1-x)**7+.019*x**6;for(let x=0;x<m;x++){let p=x/m,b=(x+1)/m;n.beam(l(x?p:-.03),l(b),y(p),y(b),c,i===0?8:5,h)}}let f=l(1);i<2&&(n.beam(l(.914),l(.967),.075,.123,[.184,.112,.053],8,h),n.beam(l(.967),f,.13,.084,[.224,.137,.076],8,h));let u=(r?[37,24,16,10]:[43,28,18,10])[i],d=[7,4,3,2][i];for(let m=0;m<u;m++){let y=(m+s()*.65)/u,x=m*2.39996+s()*.35,p=y>.808,b=(r?.76:1)*(.83+.33*s())*(p?.68:1),_=b*(t?.326:.243),g=(r?.264:.157)*(.78+.49*s())*(i>1?1.34:1),w=[-Math.sin(x),0,Math.cos(x)],S=1.4-y*2.13+.315*s(),E=(r?.69:1.38)*(.76+s()*.49+.23*y),T=s()-.5,M=p?[1.13,.618,.467]:y>.706?[.99,.945,.78]:[.83+s()*.28,1,.82+s()*.55],v=(1.35-.73*y)*(.71+.53*s());for(let C=0;C<=d;C++){let P=C/d,U=S-E*P,N=(Math.sin(S)-Math.sin(U))*b/E,F=(Math.cos(U)-Math.cos(S))*_/E,k=pn([f[0]+Math.cos(x)*N,f[1]+F-y*.025,f[2]+Math.sin(x)*N],w,T*P*P*.28),X=xt(M,v*(.42+P*.86+.29*Math.sin(P*3)));for(let z of[-1,0,1]){let te=pn(k,w,g*z);te[1]-=Math.abs(z)*(.022+.012*P+z*.048*T*P);let ne=pn([-Math.sin(U)*Math.cos(x),Math.cos(U)*1.88+.27,-Math.sin(U)*Math.sin(x)],w,.4*z+T*P),ae=Cn(r?13:5),ye=pi(ae[0],ae[2],.5+.5*z),Pe=n.vert(te,[ye,pi(ae[1],ae[3],P)],z?xt(X,.82):X,ne);C&&z!==-1&&n.index.push(Pe-4,Pe-3,Pe,Pe-4,Pe,Pe-1)}}}return n.geometry(!1)}var mi;function Of(){if(mi)return mi;let i=768,e=i*i,t=new Uint8Array(e*4),n=mt(714602);for(let s=0;s<e;s++)t[4*s]=128,t[4*s+1]=128,t[4*s+2]=Math.floor(n()*67+75),t[4*s+3]=Math.floor(n()*51+58);for(let s=0;s<6400;s++){let r=n()*i,a=n()*i,o=Math.sin(a*.0327+r*.01636)+Math.sin(.04909*r),l=5+Math.pow(n(),1.85)*19,c=dn(.16+.49*n()+.12*o),h=Math.floor(l*1.62);for(let f=0;f<h;f++){let u=f*2.4+n()*.64,d=Math.cos(u),m=Math.sin(u),y=l*(.46+.66*n()),x=n()*.32+.88,p=dn(c+.44*(n()-.5)),b=(n()-.5)*.54;for(let _=0;_<y;_++){let g=_/y,w=Math.floor(r+_*(d+b*g+.39*g)),E=4*((Math.floor(a+_*(m+.25*g*o))+i)%i*i+(w+i)%i);t[E]=127+d*101,t[E+1]=127+m*101,t[E+2]=p*255,t[E+3]=Math.min(255,(55+183*g)*x)}}}return mi=new Wt(t,i,i),mi.magFilter=wt,mi.minFilter=vn,mi.generateMipmaps=!0,mi.anisotropy=4,mi.wrapS=mi.wrapT=Kn,mi.needsUpdate=!0,mi}var Ri;function zf(){if(Ri)return Ri;let i=512,e=new Uint8Array(i*i*4),t=mt(971);for(let n=0;n<e.length;n+=4)e[n]=e[n+1]=128,e[n+2]=50,e[n+3]=75;for(let n=0;n<13e3;n++){let s=t()*i,r=t()*i,a=1.8+Math.pow(t(),6)*18;if(e[4*((s|0)+i*(r|0))+3]>84)continue;let o=6.283*t(),l=Math.cos(o),c=Math.sin(o),h=1+.9*t(),f=65+165*t();for(let u=Math.ceil(r-a);u<=r+a;u++)for(let d=Math.ceil(s-a);d<=s+a;d++){let m=(d-s)/a,y=(u-r)/a,x=m*l-y*c,p=h*(m*c+y*l),b=x*x+p*p+.085*Math.sin(6*x)*Math.cos(4*p);if(b>1)continue;let _=((d&511)+i*(u&511))*4;if(e[_+3]>84)continue;let g=Math.sqrt(1-b);e[_]=128+97*m,e[_+1]=128+97*y,e[_+2]=f*(.85+.14*g),e[_+3]=86+160*g}}return Ri=new Wt(e,i,i),Ri.generateMipmaps=!0,Ri.magFilter=wt,Ri.minFilter=vn,Ri.wrapS=Ri.wrapT=Kn,Ri.needsUpdate=!0,Ri}var Fc=new Map;function kf(i){for(let e of i)for(let t=1;t<e.length;t++){let[n,s]=e[t-1],[r,a]=e[t],o=Math.ceil(Math.hypot(r-n,a-s)/3);for(let l=0;l<o;l++){let c=n+(r-n)*l/o,h=s+(a-s)*l/o,f=(c>>5)*2048+(h>>5);Fc.has(f)||Fc.set(f,[]),Fc.get(f).push([c,h])}}}function C1(i,e){let t=1600;for(let n=-1;n<=1;n++)for(let s=-1;s<=1;s++){let r=Fc.get(((i>>5)+n)*2048+(e>>5)+s);if(r)for(let[a,o]of r)t=Math.min(t,(a-i)**2+(o-e)**2)}return Math.sqrt(t)}function Vf(i,e,t,n){let s=.5*Math.abs((e[0]-t[0])*(e[2]-n[2])-(e[2]-t[2])*(e[0]-n[0])),r=mt(Qt(e[0]+n[2],e[2]+t[0])),a=Math.floor(s/68+r());for(let o=0;o<a;o++){let l=Math.sqrt(r()),c=r(),h=p=>e[p]*(1-l)+l*(t[p]*(1-c)+n[p]*c),f=h(0),u=h(1),d=h(2),m=C1(f,d);if(m>=36||r()>(m<10?.075:m<16?.37:.72))continue;let y=(.31+.94*r()**2)*(m<12?.76:1),x=1+Math.floor(6*r());for(let p=0;p<x;p++){let b=y*(p?.26+.54*r():1);i.push(f+(p?(r()-.5)*y*3:0),u+.079*b,d+(p?(r()-.5)*y*6:0),b,r(),r(),r())}}}var vh=new aa(1,0),wa=vh.attributes.position;for(let i=0;i<wa.count;i++){let e=wa.getX(i),t=wa.getY(i),n=wa.getZ(i);wa.setXYZ(i,e+.19*t,Math.min(t,.69)+e*.14+.08*n,n-.17*e)}vh.computeVertexNormals();var R1=new ui({roughness:.69}),Bf=[8746852,6839632,10392451,11378308,5330003,6775385];function Gf(i,e){if(!e.length)return;let t=new On(vh,R1,e.length/7),n=new Ot,s=new $e;for(let r=0;r<e.length;r+=7){let a=.001*e[r+3],o=e[r+4],l=e[r+5];n.position.set(e[r]*.001-16.16,e[r+1]*.001,e[r+2]*.001-16.16),n.rotation.set((l-.5)*.43,o*6.28,(o-.5)*.38),n.scale.set(a,a*(.32+.43*l),a*(.55+.57*o)),n.updateMatrix(),t.setMatrixAt(r/7,n.matrix),t.setColorAt(r/7,s.setHex(Bf[Math.floor(e[r+6]*Bf.length)]))}t.receiveShadow=t.castShadow=!0,i.add(t)}var Wf,Xf;function Hf(i,e,t,n,s,r,a,o){let l=document.createElement("canvas");l.width=e,l.height=t;let c=l.getContext("2d",{alpha:!1});c.scale(e/r,t/a),c.translate(-n,-s),c.lineCap=c.lineJoin="round";let h=new Path2D;for(let u of i){h.moveTo(...u[0]);for(let d of u)h.lineTo(...d);o&&(h.lineTo(u[u.length-1][0],s+a+1e4),h.lineTo(u[0][0],s+a+1e4),h.closePath(),c.fillStyle="white",c.fill(h))}if(o){c.clip(h);for(let u=18;u>0;u--)c.lineWidth=u*u*2.46,c.strokeStyle="rgb("+[128+Math.floor(127*u/18),0,0].join(",")+")",c.stroke(h)}else for(let u=27;u>=1;u--)c.lineWidth=u*2.5,c.strokeStyle="rgb("+[255-8*(u-1),0,0].join(",")+")",c.stroke(h);let f=new hi(l);return f.flipY=!1,f}function qf({coast:i,river:e}){kf(e),Wf=Hf([i],2048,1024,-1e4,11e3,48e3,24e3,!0),Xf=Hf(e,1024,4096,15400,9e3,3100,19300,!1)}function Oc(i,e){let t=i.onBeforeCompile,n=i.customProgramCacheKey();return i.onBeforeCompile=(s,r)=>{t.call(i,s,r),s.uniforms.channelMap={value:e?Wf:Xf},s.uniforms.breeze=Zn,s.fragmentShader=`uniform sampler2D channelMap; uniform vec2 breeze;
`+s.fragmentShader,e||(s.uniforms.gravelBed={value:zf()},s.fragmentShader=`uniform sampler2D gravelBed;
`+s.fragmentShader),e||(s.fragmentShader=s.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
if(k==11.&&side>.014)gl_FragColor.a=.075+.22*(1.-side/.044);`))},i.customProgramCacheKey=()=>n+"wet"+e,i}var xi;function zs(){if(xi)return xi;let i=mt(5248),e=512,t=new Uint8Array(e*e*4),n=new Float32Array(e*e);for(let s=0;s<4;s++){n.fill(0);let r=0;for(let a=[3,5,7,9][s];a<=9;a++){let o=1<<a,l=o/e,c=2**(-.52*a);r+=c;let h=new Float32Array(o*o);for(let f=0;f<h.length;f++)h[f]=i();for(let f=0;f<e;f++)for(let u=0;u<e;u++){let d=u*l|0,m=f*l|0,y=(d+1)%o,x=u*l-d,p=f*l-m,b=m*o,_=(m+1)%o*o;n[f*e+u]+=c*pi(pi(h[b+d],h[b+y],x),pi(h[_+d],h[_+y],x),p)}}for(let a=0;a<n.length;a++)t[a*4+s]=Math.round(n[a]/r*255)}return xi=new Wt(t,e,e),xi.wrapS=xi.wrapT=Kn,xi.generateMipmaps=!0,xi.minFilter=vn,xi.magFilter=wt,xi.needsUpdate=!0,xi.anisotropy=4,xi}var I1=`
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
`;function Cr(i,e,t,n="",s=!1){return i.customProgramCacheKey=()=>t+n+e,i.onBeforeCompile=r=>{cs(r),r.uniforms.grain={value:zs()};let a="varying vec2 local; varying vec3 globalPos; "+(s?"varying vec4 data;":"")+`
`;r.vertexShader=(s?`attribute vec4 details;
`:"")+a+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 local=uv; globalPos=position; `+(s?"data=details;":"")+`
`),r.fragmentShader=I1+(s?`varying vec4 data;
`:"")+e+r.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+t+`
`).replace("#include <opaque_fragment>",n+`
#include <opaque_fragment>`)},i}var _h=()=>new Pn({vertexColors:!0,side:Bt});function Yf(){return Cr(_h(),"",`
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
    `,"outgoingLight+=glow*pane;",!0)}function Zf(){return Cr(_h(),"",`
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
    `,!0)}var hs=()=>Cr(_h(),"",`
    vec4 noise=texture2D(grain,globalPos.xz*100.+vec2(globalPos.y*27.,-globalPos.y*70.));
    diffuseColor.rgb*=.91+.12*noise.g+.06*noise.a;
`);function $f(i){let n=new Float32Array(37249),s=new Int32Array(37249),r=new Int32Array(32768),a=[1,-1,193,-193,194,192,-192,-194];for(let o of i.children){let l=o.geometry;if(!l?.attributes?.exposure)continue;let c=l.attributes.position.array,h=l.attributes.position.count,f=new Uint8Array(h);if(l.setAttribute("catchment",new rn(f,1,!0)),h===37249){r.fill(-1),n.fill(1);for(let u=1;u<192;u++)for(let d=1;d<192;d++){let m=u*193+d,y=Math.min(32767,Math.max(0,Math.round(c[m*3+1]*16e3)));s[m]=r[y],r[y]=m}for(let u=32767;u>=0;u--)for(let d=r[u];d>=0;d=s[d]){let m=0,y=0,x=0,p=0,b=c[d*3+1];for(let g=0;g<8;g++){let w=d+a[g],S=(b-c[w*3+1])*(g<4?1:.7071);S>m?(y=m,p=x,m=S,x=w):S>y&&(y=S,p=w)}let _=Math.min(d%193,192-d%193,d/193,(37249-d)/193);if(f[d]=Math.min(255,Math.log(n[d])*47)*Math.min(1,_*.16),m>0){let g=y/m,w=n[d]/(1+g**3);n[x]+=w,y>0&&(n[p]+=n[d]-w)}}}}}var Ii;function P1(){if(Ii)return Ii;let i=384,e=16,t=mt(77645),n=new Uint8Array(4*i*i),s=Array.from({length:e*e},()=>[t(),t(),t(),t()]);for(let r=0;r<i;r++)for(let a=0;a<i;a++){let o=a*e/i,l=r*e/i,c=9,h=9,f=0,u=0,d=0;for(let p=-1;p<=1;p++)for(let b=-1;b<=1;b++){let _=(o|0)+b,g=(l|0)+p,w=(_&15)+16*(g&15),S=o-_-s[w][0],E=l-g-s[w][1],T=S*S+E*E;T<c?(h=c,c=T,f=w,u=S,d=E):T<h&&(h=T)}let m=s[f],y=4*(a+i*r),x=Math.exp(-12*(h-c));n[y]=128+(m[2]-.5)*146+u*49,n[y+1]=128+(m[3]-.5)*146+d*49,n[y+2]=68+107*m[2]+(1-c)*39+31*t(),n[y+3]=255*x}return Ii=new Wt(n,i,i),Ii.wrapS=Ii.wrapT=Kn,Ii.minFilter=vn,Ii.magFilter=wt,Ii.generateMipmaps=!0,Ii.needsUpdate=!0,Ii}var ks=new ct(-200,-200),Ta=document.createElement("canvas");Ta.width=Ta.height=1024;var Bc=new hi(Ta);Bc.generateMipmaps=!1;Bc.minFilter=wt;var D1=`
 uniform sampler2D contactMap;
 uniform vec2 contactCenter;
 float ambientContact(vec2 pos){
   vec2 q=(pos-contactCenter)*vec2(1.,-1.)/.632;
   return mix(1.,texture2D(contactMap,.5+q).r,1.-smoothstep(.386,.499,max(abs(q.x),abs(q.y))));
 }
`;function zc(i,e="globalPos.xz"){let t=i.onBeforeCompile,n=i.customProgramCacheKey();return i.onBeforeCompile=(s,r)=>{t.call(i,s,r),s.uniforms.contactMap={value:Bc},s.uniforms.contactCenter={value:ks},s.fragmentShader=D1+s.fragmentShader.replace("#include <opaque_fragment>","outgoingLight*=ambientContact("+e+`);
#include <opaque_fragment>`)},i.customProgramCacheKey=()=>n+"contact"+e,i}function Jf(i,e){let t=Ta.getContext("2d",{alpha:!1}),n=new Map;function s(l,c){let h=Math.floor(l/160),f=Math.floor(c/160),u=h*1e3+f;return n.has(u)||n.set(u,{x:h*160+80,z:f*160+80,b:[],t:[]}),n.get(u)}for(let l of i)s(l[0],l[1]).t.push(l);for(let l of e)s(l[1],l[2]).b.push(l);let r=document.createElement("canvas");r.width=r.height=64;let a=r.getContext("2d"),o=a.createRadialGradient(32,32,0,32,32,32);return o.addColorStop(0,"#000000ad"),o.addColorStop(.33,"#0000006b"),o.addColorStop(.69,"#0000002a"),o.addColorStop(1,"#00000000"),a.fillStyle=o,a.fillRect(0,0,64,64),(l,c)=>{if(c>2.6){ks.set(-200,-200);return}if(Math.abs(l.x-ks.x)+Math.abs(l.z-ks.y)<.086)return;ks.set(Math.round(l.x*1024/.632)*.632/1024,Math.round(l.z*1024/.632)*.632/1024);let h=(ks.x+16.16)*1e3,f=(ks.y+16.16)*1e3,u=Ta.width/632;t.setTransform(1,0,0,1,0,0),t.fillStyle="white",t.fillRect(0,0,1024,1024),t.setTransform(u,0,0,u,512-h*u,512-f*u);for(let d of n.values())if(!(Math.abs(d.x-h)>452||Math.abs(d.z-f)>452)){for(let[m,y,x,p,b,_]of d.t){let g=_===4?b*.57:b*1.37;t.drawImage(r,m-g,y-g,g*2,g*2)}t.beginPath();for(let m of d.b){t.moveTo(m[1],m[2]);for(let y=3;y<m.length;y+=2)t.lineTo(m[y],m[y+1]);t.closePath()}t.lineJoin="round",t.fillStyle="#3a3a3a",t.fill();for(let m=1;m<=5;m++)t.lineWidth=m*1.17,t.strokeStyle="rgba(0,0,0,"+(.232-m*.038)+")",t.stroke()}Bc.needsUpdate=!0}}function jf(i,e=!1,t={},n){let s=new Pn({map:i,...t});return s.onBeforeCompile=r=>{cs(r),r.uniforms.blades={value:Of()},r.uniforms.formation={value:P1()},r.uniforms.grain={value:zs()},r.uniforms.verge={value:n},r.vertexShader=`attribute float exposure,catchment; varying float flowArea; varying vec3 surfacePosition; varying vec3 terrainNormal; varying float ridge;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
flowArea=catchment;ridge=exposure; terrainNormal=normal; surfacePosition=(modelMatrix*vec4(position,1.)).xyz;`),r.fragmentShader=`varying vec3 surfacePosition; varying vec3 terrainNormal; varying float ridge;
varying float flowArea; uniform sampler2D grain,verge,formation,blades;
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
            // Mixed oat, buckwheat and sage islands in the mapped dry
            // grasslands. Drainage and shallow hollows gather greener growth.
            float plain=smoothstep(.56,.96,dust)*(1.-.74*grass)*(1.-exposed);
            vec4 drifts=texture2D(grain,rotated*vec2(.0025,.0058)+scrub.gr*.081);
            float drainagePath=abs(drifts.r+.29*(rock.r-.5)+.11*(mid.g-.5)-.51);
            float hollow=(1.-smoothstep(.012,.077,drainagePath))*smoothstep(.27,.68,gaps.r+.2*flowArea);
            float massing=smoothstep(.47,.64,.52*drifts.g+.32*gaps.r+.24*scatter.r+.22*(rock.g-.5)+.14*(mid.r-.5)+.16*hollow);
            float grazing=smoothstep(.39,.56,brush.g+.34*(mid.b-.5)+.25*(rock.r-.5));
            vec3 stubble=mix(vec3(.27,.154,.06),vec3(.506,.386,.163),grazing);
            vec3 annuals=mix(vec3(.084,.097,.037),vec3(.211,.218,.076),grazing);
            vec3 oats=mix(stubble,annuals,massing)*(.61+.53*mid.g+.25*drifts.g+.24*(micro.g-.5));
            oats=mix(oats,thicket,hollow*.65);
            // Greener February growth remains in swales. Mix two sizes
            // and headings of seed heads so no repeating grid is visible.
            float winter=smoothstep(.31,.68,drifts.r*.65+.44*gaps.g+.23*hollow+.17*massing-.07*spur);
            oats=mix(oats,vec3(.102,.144,.044)*(.49+.84*mid.g+.22*gaps.r),.66*winter);
            cover=mix(cover,oats,.83*plain);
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
            float fieldMask=clamp(.89*plain+.89*meadowMask+.47*swale*valley,0.,1.)*
                (1.-dustBand)*(1.-smoothstep(.19,.65,length(vViewPosition)));
            vec4 tufts=texture2D(blades,pos*.0449+.082*rock.rg);
            vec4 stands=texture2D(blades,rotated*.0131+.069*drifts.gr);
            vec4 stalk=mix(tufts,stands,.31+.48*massing);
            vec3 oatTint=mix(vec3(1.31,1.08,.71),vec3(.73,1.06,.77),stalk.b);
            float seedHead=smoothstep(.63,.82,stalk.a)*(1.-stalk.b);
            cover*=mix(vec3(1.),oatTint*(.37+1.17*stalk.a),fieldMask);
            cover+=fieldMask*seedHead*vec3(.172,.132,.057);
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
            rippleN.xz+=(stalk.rg-.5)*1.07*fieldMask;
            rippleN+=vec3(ledge.r-.5,0.,ledge.g-.5)*exposed*.51;
            rippleN.xz+=1.55*(slab.rg-.5)*bluffMask*exposed;
            rippleN.xz+=(debris.rg-.5)*(.85*dustBand*scree+.32*exposed);
            normal=normalize(normal+mat3(viewMatrix)*rippleN*(1.-ocean));
        `),r.fragmentShader=r.fragmentShader.replace("#include <fog_fragment>",`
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
        `)},s.customProgramCacheKey=()=>e?"closeLand":"regionLand",Oc(zc(s,"surfacePosition.xz"),!0)}function L1(){let i=new Lt,e=mt(448),t=[[-.94,-.21],[-.46,-.56],[.72,-.48],[1,-.08],[.64,.49],[-.68,.58]],n;for(let[s,r,a]of[[-1.25,1.31,.15],[.18,1,.48],[.27,.84,.34],[.39,.91,.74],[.72,.68,.94]]){let o=t.map(([c,h])=>[c*r+.072*e(),s+c*.146+e()*.104,h*r+.1*e()]),l=xt(16777215,a);if(n)for(let c=0;c<6;c++){let h=(c+1)%6;i.face(n[c],o[c],o[h],n[h],xt(l,.77+e()*.31))}n=o}for(let s=0;s<6;s++)i.face(n[s],[.22,.91,.04],n[(s+1)%6],null,xt(16777215,.91+e()*.23));return i.geometry(!1)}function U1(){let i=new Lt;for(let e=0;e<3;e++){let t=2.39996*e,n=Math.cos(t),s=Math.sin(t),r=(l,c)=>[l*n+.34*c*s,c-.33,-l*s+.34*c*n],a=i.pos.length/3,o=Cn(e===1?4:1+e);for(let[l,c]of[[-1,0],[1,0],[1,1],[-1,1]]){let h=r(l,c*1.2);i.vert(h,[o[l+1],o[2*c+1]],xt(16777215,c?1.15:.22),[h[0]*.8,.15+c,h[2]*.8])}i.index.push(a,a+1,a+2,a,a+2,a+3)}return i.geometry(!1)}var Kf=[7435849,7501900,8620124,5860419,5857602,8288851,6057288];function Qf(i,e,t,n,s){$f(i);let r=U1(),a=Sa(Zn,!1,!0),o=L1(),l=new ui({vertexColors:!0,roughness:.91,side:Bt});l.onBeforeCompile=p=>{p.uniforms.grain={value:zs()},p.fragmentShader=`uniform sampler2D grain;
`+p.fragmentShader.replace("#include <color_fragment>",`
            #include <color_fragment>
            vec3 p=(cameraPosition-vViewPosition*mat3(viewMatrix))*1000.;
            vec2 section=vec2(p.x+p.z*.58,p.y+.14*p.x-.09*p.z);
            vec4 fleck=texture2D(grain,section*vec2(.061,.29));
            vec4 sand=texture2D(grain,p.xz*.174+p.y*.09);
            float vein=smoothstep(.46,.61,fleck.r+.21*(sand.g-.5));
            diffuseColor.rgb*=mix(vec3(.53,.43,.36),vec3(1.13,1.08,1.),vein)*(.58+.66*sand.g+.24*fleck.b);
        `)};let c=new Ot,h=new $e,f=new Map,u=(p,b,_,g,w,S,E)=>{s.push([p,b,g,0,_*.92,0]);let T=Math.floor(p/505)*512+Math.floor(b/505);f.has(T)||f.set(T,[[],[]]),f.get(T)[+S].push(p*.001-16.16,t(p,b)-(S?g*32e-5:0),b*.001-16.16,_*.001,g*.001,_*.001*(.52+.51*w()),S?E:w()*Ut,S?11046002:Kf[Math.floor(w()*Kf.length)],.72+w()*.66)};for(let p of e){if(p.n!==2020)continue;let b=p.r,_=b+1,g=p.n/b,w=p.heights,S=mt(Qt(p.x,p.z));for(let E=1;E<b;E++)for(let T=1;T<b;T++){let M=T+E*_,v=(w[M+1]-w[M-1])/(64*g),C=(w[M+_]-w[M-_])/(64*g),P=v*v+C*C;if(P<.021||w[M]<710)continue;let U=p.x+g*(T+S()-.5),N=p.z+g*(E+S()-.5),F=Math.sin(.023*U-.011*N+Math.sin(.044*N))*.19+Math.sin(.061*N+.027*U)*.13+C*.4;if(S()>(Math.min(.94,.18+P*3.7)+F)*(n?.74:.93))continue;let k=Math.sin(.085*w[M]/32+.017*U-.011*N);if(P>.17&&S()<.085+Math.min(.46,P*.58)+.21*k){let te=Math.atan2(v,C),ne=1/Math.sqrt(P),ae=1.19+S()*2.74,ye=1+Math.floor(S()*3);for(let Pe=0;Pe<ye;Pe++){let we=(Pe-(ye-1)*.5)*ae*1.09,Ye=ae*(.57+.57*S());u(U+we*C*ne,N-we*v*ne,Ye,Ye*(.34+.38*S()),S,!0,te+.72*(S()-.5))}continue}let z=3+Math.floor(S()*5);for(let te=0;te<z;te++){let ne=S()*Ut,ae=te?1+S()*5.6:0,ye=1.04+S()**1.18*3.12;u(U+Math.cos(ne)*ae,N+Math.sin(ne)*ae,ye,ye*(.48+S()*.46),S,!1)}}}let d=[];for(let[p,b]of f)for(let _=0;_<2;_++){let g=b[_];if(!g.length)continue;let w=new On(_?o:r,_?l:a,g.length/9);for(let S=0;S<g.length;S+=9)c.position.fromArray(g,S),c.scale.fromArray(g,S+3),c.rotation.y=g[S+6],_?(c.rotation.order="YXZ",c.rotation.x=(g[S+8]-.78)*-.39,c.rotation.z=Math.sin(g[S+6]*11)*.185):c.rotation.x=c.rotation.z=0,c.updateMatrix(),w.setMatrixAt(S/9,c.matrix),w.setColorAt(S/9,h.setHex(g[S+7]).multiplyScalar(g[S+8]));w.computeBoundingSphere(),w.receiveShadow=!0,w.matrixAutoUpdate=!1,i.add(w),d.push(w)}let m=-100,y=0,x=0;return(p,b)=>{if(!(Math.abs(m-p.x)+Math.abs(y-p.z)<.08&&Math.abs(x-b)<.1)){m=p.x,y=p.z,x=b;for(let _ of d){let g=_.boundingSphere;_.visible=b<1.45&&g.center.distanceToSquared(p)<(g.radius+2.35)**2}}}}var Rr=Math.PI/180,N1=Date.UTC(2027,1,21,14,30);function ed(i,e,t,n){let s=((1377+i)*360/8192-180)*Rr,r=Math.atan(Math.sinh(Math.PI*(1-(3258+e)/4096))),a=(N1+t*1e3)/864e5-10957.5,o=(357.529+.98560028*a)*Rr,l=(280.459+.98564736*a+1.915*Math.sin(o)+.02*Math.sin(2*o))*Rr,c=(23.439-36e-8*a)*Rr,h=Math.atan2(Math.cos(c)*Math.sin(l),Math.cos(l)),f=Math.asin(Math.sin(c)*Math.sin(l)),u=(280.46061837+360.98564736629*a)*Rr+s-h,d=Math.cos(f)*Math.cos(u),m=Math.sin(f);return n.set(-Math.cos(f)*Math.sin(u),d*Math.cos(r)+m*Math.sin(r),d*Math.sin(r)-m*Math.cos(r)).normalize(),Math.asin(n.y)/Rr}function td(i){let e=Math.floor(i/60)+390;return(Math.floor(e/60)%12||12)+":"+String(e%60).padStart(2,"0")+(e>=720?" PM":" AM")}var Ea=new Map,nd,id=i=>[Ea.get(i),nd[i]],sd=new ui({vertexColors:!0,roughness:.62,metalness:.075,side:Bt,envMapIntensity:.31}),rd=new Pn({vertexColors:!0,side:Bt});sd.onBeforeCompile=rd.onBeforeCompile=cs;var Aa=new Ot;function F1(){let i=new Lt;i.box(0,.037,0,1.53,.185,1.53,4338987);for(let e of[-1,1])i.box(0,.179,e*.764,1.61,.066,.078,6709850),i.box(e*.764,.179,0,.078,.066,1.45,6709850);for(let e=0;e<32;e++){let t=e*Ut/32,n=(e+1)*Ut/32,s=(a,o,l)=>[Math.cos(a)*o,l,Math.sin(a)*o],r=.728/Math.max(Math.abs(Math.cos(t)),Math.abs(Math.sin(t)));for(let a of[.468,.664])i.face(s(t,a+.032,.24),s(t,a-.032,.24),s(n,a-.032,.24),s(n,a+.032,.24),5459527,void 0,[0,1,0]);i.face(s(t-.042,.48,.233),s(t+.042,.48,.233),s(t+.042,r,.233),s(t-.042,r,.233),7169111,void 0,[0,1,0])}return i.geometry(!1)}function ad(i){Ea.set("Street grate",F1()),nd=i.growth,delete i.growth;let e=new $e;for(let[t,[n,s]]of Object.entries(i)){let r=new Nn,a=[],o=[];for(let l=0;l<s.length;l+=4){e.setHex(s[l+3]);for(let c=0;c<3;c++){let h=s[l+c]*3,f=n[h+2]*.001;t==="Date crown"&&(l>=672?f=1.237+(f-1.237)*.285:f*=1.237/1.256),a.push(n[h]*.001,f,-n[h+1]*.001),t==="Date crown"&&l>=672?o.push(e.r*.63,e.g*.66,e.b*.86):o.push(e.r,e.g,e.b)}}r.setAttribute("position",new qt(a,3)),r.setAttribute("color",new qt(o,3)),r.computeVertexNormals(),Ea.set(t,r)}}function _n(i,e,t,n,s,r=0,a=1,o=a,l=a){let c=i.userData.placements??=new Map;c.has(e)||c.set(e,[]),c.get(e).push([t,n,s,r,a,o,l])}function Ir(i){if(i.userData.placements){for(let[e,t]of i.userData.placements){let n=["Date crown","Wild oat","Agave"].includes(e),[s,r]=e==="Date crown"?Ff(Ea.get(e)):[Ea.get(e),n?rd:sd],a=new On(s,r,t.length);a.name=e;let o=0;for(let[l,c,h,f,u,d,m]of t)Aa.position.set(l*.001-16.16,c*.001,h*.001-16.16),Aa.rotation.set(0,f,0),Aa.scale.set(u*.001,d*.001,m*.001),Aa.updateMatrix(),e==="Date crown"&&a.setColorAt(o,new $e([8886114,8228196,7637588,8755049][Qt(l,h)%4])),a.setMatrixAt(o++,Aa.matrix);a.castShadow=e!=="Wild oat",a.receiveShadow=!0,i.add(a)}delete i.userData.placements}}function od(i,e){let t=new An,n=(s,r,a,o=0,l=1,c=l,h=l,f=0)=>_n(t,s,r,e(r,a)*1e3+f,a,o,l,c,h);n("Campanile",22197.7,8594.6,.074),n("PostHall",22207,8599,Math.PI+.074),n("Nave",17423.1,27133.5,.044,1,1,1,1.35),n("Basilica",17433.4,27151.1,.044);for(let s=0;s<34;s++)n("Arcade",22223+s*3.91,8564-s*.39,.099);for(let s=0;s<10;s++){let r=27182+s*9;for(let a of[-1,1])n("Date crown",17340+a*15,r,s,3.35,10+Math.sin(s*5+a)*1.8,3.35)}return Ir(t),i.add(t),t}function cd(i,e,t){let n=(s,r,a,o,l,c=l,h=l,f=0)=>_n(e,s,r,t(r,a)*1e3+f,a,o,l,c,h);for(let[s,r,a,o]of i.props)s===4&&n("Lantern",r,a,o,1,1,1,.14),s===5&&n("Slat bench",r,a,o,1,1,1,.12);for(let[s,r,a,o,l,c,h,f,u,d]of i.stripes){let m=mt(Qt(s,r)),y=(p,b,_,g,w,S=w,E=w,T=0)=>n(p,s+b*a-_*o,r+b*o+_*a,g,w,S,E,T),x=-Math.atan2(o,a);if(h===1&&l>14)for(let p of[-1,1])y("Inlet",l*.61,p*(f*.5-.34),x+Math.PI/2,1,1,1,.074);if(h===3&&c===0&&l>5&&y("Trail board",4,f*.5+1.16,x+Math.PI/2,1),h===1&&l>13&&d&2){let p=r>26500,b=p||s>21200&&s<23200&&r<9100,_=m()>.5?1:-1;if(m()>.4&&y("Hydrant",l*.48,_*(f/2+.44),x,.9,1,.9,.15),b&&l>21)for(let g of[-1,1])for(let w=7;w<l-5;w+=13.9){if(m()<.21)continue;let S=g*(f/2+1.18);if(p&&d&32&&m()>.14){let E=3.17+m()*1.08;y("Date crown",w,S,m()*6.28,E,7.5+m()*5.5,E),y("Street grate",w,S,x,1)}else y("Planter",w,S,x,1.48,1.02,1.39,.21),y("Agave",w,S,m()*6.28,.67,.71,.71,.63)}}if(h===3||h===2)for(let p of[-1,1]){let b=f*.5+(h===3?1.1:.5);for(let _=m()*2;_<l;_+=.75+m()*2.55){let g=p*(b+m()**2*2.9),w=.28+m()*.54;y("Wild oat",_,g,m()*6.28,w,w*.9,w),m()<.091&&y("Agave",_,g+p*.85,m()*6.28,w*1.07)}}}Ir(e)}function O1(i){let e=new Lt,t=mt(20314+701*i),n=i===1,s=i===3,r=n?8:s?12:10;for(let a=0;a<r;a++){let o=a*2.39996+t()*.41,l=Math.sin(o),c=Math.cos(o),h=a/r,f=l*h*(n?.56:.66),u=c*h*(n?.56:.66),d=n?.47+.24*t():.54+.23*t(),m=(s?1.18:.97)+t()*(s?.09:.42)-h*(s?.12:.41),y=n?.31+.69*h:s?.14:.18+.52*h,x=Cn(n?11:s&&a%4===1?12:i===2?10:t()*4|0),p=1.03+.48*t()+.31*(1-h),b=e.pos.length/3;for(let[_,g]of[[-1,0],[1,0],[1,1],[-1,1]]){let w=d*_*(g?.87:1),S=[f+c*w+l*y*g,g?m:-.18,u-l*w+c*y*g];e.vert(S,[_<0?x[0]:x[2],g?x[3]:x[1]],xt(n&&g===0?[.63,.83,.41]:[1,1,1],g?p:.31),[S[0],g?.91:.19,S[2]])}e.index.push(b,b+1,b+2,b,b+2,b+3)}for(let a=0;a<(n?6:4);a++){let o=a*2.4+t()*.73,l=Math.cos(o),c=Math.sin(o),h=.48+t()*.39,f=.23+t()*.29,u=(d,m)=>[l*(h+m*.87)+c*d,m,c*(h+m*.87)-l*d];e.face(u(-.41,-.15),u(.41,-.15),u(.53,f),u(-.53,f),xt([1.07,1,.72],.86),Cn(11),[l,1.57,c])}return e.geometry(!1)}var ld=[[7837508,7047752,9410891,7899471,6386754,9673056],[13941888,13545326,11377252,12034921,13806964,12560254],[9341014,6648149,8885864,7569475],[6781250,7438917,6191178,7440721,8683075,7831881]];function B1(){let i=new Lt,e=mt(565);for(let t=0;t<6;t++){let n=t*2.39996,s=Math.cos(n),r=Math.sin(n),a=t<3?.61+e()*.24:.92+e()*.44,o=t<3?.75:.37,l=.11+.19*e(),c=t<3?.54+.12*e():.06+.13*e(),h=i.pos.length/3,f=Cn(11);for(let[u,d]of[[-1,0],[1,0],[1,1],[-1,1]]){let m=u*o*(d?1:.66),y=l+c*d;i.vert([y*s-r*m,d?a:-.13,y*r+s*m],[u<0?f[0]:f[2],d?f[3]:f[1]],xt(d&&t>=3?[1.17,1.06,.91]:[.72,.9,.63],d?t<3?1.06:1.71:.26),[s*.74,d?.94:.27,r*.74])}i.index.push(h,h+1,h+2,h,h+2,h+3)}return i.geometry(!1)}var z1=[13019226,11707733,9215818,10071636,13411941];function hd({walls:i,beds:e,oats:t=[]},n,s,r){let a=new Map,o=new Set,l=[0,1,2,3].map(O1),c=hs(),h=B1(),f=Sa(Zn,!0),u=(g,w)=>{let S=Math.floor(g/95),E=Math.floor(w/95),T=S*4096+E;return a.has(T)||a.set(T,{x:S*95+47.5,z:E*95+47.5,w:[],b:[],o:[]}),a.get(T)};for(let g=0;g<t.length;g+=4)u(t[g]*.1,t[g+1]*.1).o.push(g);for(let g of i)u(g[0],g[1]).w.push(g);for(let g=0;g<e.length;g+=4)u(e[g]*.1,e[g+1]*.1).b.push(g);let d=new Ot,m=new $e;function y(g){let w=g.group=new An;if(g.o.length){let v=new On(h,f,g.o.length);for(let[C,P]of g.o.entries()){let U=t[P]*.1,N=t[P+1]*.1,F=t[P+2]*1e-4,k=mt(Qt(U,N));d.position.set(U*.001-16.16,s(U,N),N*.001-16.16),d.scale.set(F,F*(.62+.42*k()),F*.83),d.rotation.y=k()*Ut,d.updateMatrix(),v.setMatrixAt(C,d.matrix);let X=Math.sin(.087*U+.026*N+Math.sin(.157*N))*.18+.1*Math.sin(.25*U-.09*N);m.setHex(z1[t[P+3]]).multiplyScalar(.92+.36*k()),m.r*=1+X,m.g*=1-X*.24,v.setColorAt(C,m)}v.customDepthMaterial=f.userData.shadow,v.receiveShadow=!0,v.castShadow=!0,w.add(v)}let S=[0,0,0,0],E=[0,0,0,0];for(let v of g.b)S[e[v+3]]+=e[v+3]===3?1:3;let T=l.map((v,C)=>S[C]?new On(v,f,S[C]):null);for(let v of g.b){let C=e[v]*.1,P=e[v+1]*.1,U=e[v+3],N=e[v+2]*.1,F=mt(Qt(C,P)),k=T[U],X=U===3?1:F()<.68?3:1;for(let z=0;z<X;z++){let te=z?N*(.43+F()*.47):N,ne=C+(z?F()*2.5-1.25:0),ae=P+(z?F()*2.5-1.25:0),ye=s(ne,ae),Pe=U===3?1.12:U===1?.81:U===0?.91:1.01;if(d.position.set(ne*.001-16.16,ye,ae*.001-16.16),d.scale.set(.001*te*(U===3?1.21:1.04),.001*te*Pe*(.71+F()*.49),.001*te*.93),d.rotation.y=F()*Ut,d.updateMatrix(),k.setMatrixAt(E[U],d.matrix),k.setColorAt(E[U]++,m.setHex(ld[U][Math.floor(F()*ld[U].length)]).multiplyScalar(.87+.49*F())),z===0&&F()<.107){let we=te*.52;_n(w,U===1?"Shale":"Agave",ne+.49,ye*1e3,ae+.47,F()*Ut,we,U===1?.33*we:we*.91,we*.87)}}}T.forEach((v,C)=>{v&&(v.customDepthMaterial=f.userData.shadow,v.count=E[C],v.castShadow=!0,v.receiveShadow=!0,w.add(v))});let M=new Lt;for(let[v,C,P,U,N]of g.w){let F=Math.hypot(P-v,U-C),k=Math.ceil(F/2.31),X=(P-v)/F,z=(U-C)/F,te=mt(Qt(v,C)),ne=N?.87:1.24,ae=N?11969676:13351843;for(let ye=0;ye<k;ye++){let Pe=F*ye/k,we=F*(ye+1)/k,Ye=v+Pe*X,q=C+Pe*z,ee=s(Ye,q)*1e3,me=v+we*X,Ae=C+we*z,be=s(me,Ae)*1e3;if((ye===0||ye%3===0)&&M.box(Ye,ee-.18,q,.312,ne+.27,.312,ae,X,z),N)for(let Ge of[.36,.72])M.beam([Ye,ee+Ge,q],[me,be+Ge,Ae],.069,.069,8481361,4);else M.face([Ye,ee-.31,q],[me,be-.31,Ae],[me,be+ne,Ae],[Ye,ee+ne,q],ae),M.beam([Ye,ee+ne,q],[me,be+ne,Ae],.114,.114,12888974,4);ye===k-1&&M.box(me,be-.18,Ae,.312,ne+.26,.312,ae,X,z)}}M.finish(w,c),Ir(w),n.add(w),o.add(g)}let x=0,p=0,b=0,_=!1;return(g,w)=>{let S=(g.x+16.16)*1e3,E=(g.z+16.16)*1e3;if(!_&&Math.hypot(S-x,E-p)<15&&Math.abs(b-w)<.06)return!1;x=S,p=E,b=w;let T=[];for(let M of a.values()){let v=Math.hypot(S-M.x,E-M.z),C=v<(r?365:420)&&w<.51;M.group?(M.group.visible=C,(v>532||w>1.45)&&o.size>65&&(Ar(M.group),M.group=null,o.delete(M))):C&&T.push([v,M])}T.sort((M,v)=>M[0]-v[0]);for(let[,M]of T.slice(0,4))y(M);return _=T.length>4,T.length>0}}function ud(i,e,t){let n=t?384:640,s=n+2,r=n/2020,a=i.filter(f=>f.n===2020),o=new Uint8Array(s*s*a.length),l=new Uint8Array(256);for(let[f,u]of a.entries()){let d=Math.round(u.x/2020),m=Math.round(u.z/2020);l[d+16*m]=f+1;for(let[y,x,p,,b,_]of e.get(d*32+m)||[]){let g=(y-u.x)*r+.5,w=(x-u.z)*r+.5,S=Math.max(.68,b*r*(_===4?.52:1.08)),E=Math.min(p*8,255);for(let T=Math.max(0,Math.ceil(w-S));T<=Math.min(s-1,w+S);T++){let M=(f*s+T)*s;for(let v=Math.max(0,Math.ceil(g-S));v<=Math.min(s-1,g+S);v++){let C=1-((v-g)**2+(T-w)**2)/(S*S);if(C<=0)continue;let P=E*(.46+.54*Math.sqrt(C))*Math.min(1,C*4);o[M+v]=Math.max(o[M+v],P)}}}}let c=new Ts(o,s,s,a.length);c.format=qn,c.magFilter=c.minFilter=wt,c.needsUpdate=!0;let h=new Wt(l,16,16,qn);return h.needsUpdate=!0,{crowns:{value:c},woodID:{value:h},woodSpan:{value:n}}}var fd=`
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
`;var k1=`varying vec2 screenUV;
void main(){screenUV=uv;gl_Position=vec4(position.xy,0.,1.);}`,dd=`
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
`,V1=dd+`
 #include <packing>
 uniform mat4 cameraFrame;
 uniform sampler2D reliefMap;
 uniform vec3 keyDirection;
 ${fd}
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
 }`,G1=fh+dd+`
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
 }`;function pd(i,e,t,n){let s=i.extensions.has("EXT_color_buffer_float"),r=matchMedia("(pointer:coarse)").matches,a=new Hn(1,1,{type:s&&!r?ei:Xn,depthTexture:new Es(1,1,Ei),samples:r?2:4}),o=new Hn(1,1,{depthBuffer:!1}),l=new ct,c=new It,h=new It,f=new Y,u={currentTime:Zn,projection:{value:t.projectionMatrix},reliefMap:{value:null},keyDirection:{value:an},cameraFrame:{value:t.matrixWorld},cloudNoise:{value:zs()},sceneTex:{value:a.texture},depthBuffer:{value:a.depthTexture},shadowBuffer:{value:null},atmosphereBuffer:{value:o.texture},pixel:{value:new ct},toSun:{value:c},unproject:{value:h},sunlight:{value:f},nearPlane:{value:t.near},farPlane:{value:t.far},detail:{value:1}},d=new Hi(2,2);dh(u);let m=b=>{let _=new ln(d,new Fn({uniforms:u,vertexShader:k1,fragmentShader:b,depthTest:!1,depthWrite:!1}));return _.frustumCulled=!1,_},y=m(V1),x=m(G1),p=b=>{if(i.getDrawingBufferSize(l),a.setSize(l.x,l.y),o.setSize(Math.ceil(l.x/(r?3:2)),Math.ceil(l.y/(r?3:2))),u.pixel.value.set(1/l.x,1/l.y),u.detail.value=1-di.smoothstep(b,.43,1.5),i.setRenderTarget(a),i.render(e,t),!n.shadow.map){i.setRenderTarget(null),i.render(e,t);return}h.copy(t.projectionMatrix).invert(),c.multiplyMatrices(n.shadow.matrix,t.matrixWorld),f.copy(an).transformDirection(t.matrixWorldInverse),u.shadowBuffer.value=n.shadow.map.texture,u.atmosphereBuffer.value=null,i.setRenderTarget(o),i.render(y,t),u.atmosphereBuffer.value=o.texture,i.setRenderTarget(null),i.render(x,t)};return p.relief=(b,_)=>{Object.assign(u,ud(b,_,r));let g=1536,w=new Uint16Array(g*g);for(let E of[...b].reverse()){let T=Math.round(E.x*g/32320),M=Math.round(E.z*g/32320),v=Math.round(E.n*g/32320);for(let C=0;C<v;C++){let P=Math.round(C*E.r/v)*(E.r+1);for(let U=0;U<v;U++)w[(C+M)*g+U+T]=As.toHalfFloat(E.heights[P+Math.round(U*E.r/v)]/32e3)}}let S=new Wt(w,g,g,qn,ei);S.minFilter=S.magFilter=wt,S.needsUpdate=!0,u.reliefMap.value=S,Df(S)},p}var qi=3423036,kc=5000001,xd=10067609;function H1(i,e,t){let[n,s,r,a]=e,o=Math.cos(a),l=Math.sin(a),c=(u,d,m=0)=>[s+o*u-l*m,t+d,r+l*u+o*m],h=(u,d,m,y,x,p,b)=>{let _=c(u,d,m);i.box(_[0],_[1],_[2],y,x,p,b,o,l,!0)},f=(u,d,m,y,x,p=6)=>i.beam(c(0,u),c(0,d),m,y,x,p);if(n===1||n===4){let u=n===1,d=u?7.58:4.18;f(-.14,.49,.245,.207,qi),f(.48,d,.118,.064,kc),f(d-.41,d-.19,.102,.102,qi),u?(i.beam(c(0,d-.27),c(.88,d+.46),.071,.057,kc,5),i.beam(c(.88,d+.46),c(2.07,d+.57),.057,.049,kc,5),h(2.21,d+.421,0,.74,.15,.325,qi),h(2.21,d+.38,0,.63,.05,.272,15260609)):(f(d-.17,d+.072,.11,.253,kc),f(d+.071,d+.56,.233,.286,15985879),f(d+.56,d+.781,.344,.052,qi))}else if(n===8){f(-.42,9.54,.164,.117,7954500),h(0,8.34,0,.127,.14,2.55,7954500);for(let d of[-1,1])h(0,8.46,d*1.07,.132,.173,.154,7173491)}else if(n===2){f(-.4,2.61,.053,.045,xd,4);let u=c(.069,2.48),d=(m,y)=>c(.07,2.48+Math.cos(m*Ut/8+.3927)*y,Math.sin(m*Ut/8+.3927)*y);for(let m=0;m<8;m++)i.face(d(m,.448),d(m+1,.448),d(m+1,.397),d(m,.397),15985888),i.face(d(m,.397),d(m+1,.397),u,null,11941415)}else if(n===3){f(-.21,.59,.241,.203,qi),f(.48,6.65,.164,.089,qi),i.beam(c(0,6.21),c(0,6.45,5.69),.098,.071,qi),i.beam(c(0,5.25),c(0,6.29,1.8),.048,.048,qi,4);for(let u of[0,4.94]){let d=u?5.08:3.24;h(0,d,u,.28,1.31,.435,2698281);for(let m=0;m<3;m++)h(.17,d+.18+.38*m,u,.124,.208,.208,[3560519,9004083,10368301][m])}h(0,5.78,2.73,.128,.46,1.72,1860177),h(.067,5.94,2.73,.01,.048,1.38,14670278)}else if(n===5){for(let u of[-.76,.76])h(u,0,.1,.098,.58,.073,qi);for(let u=0;u<4;u++)h(0,.46,-.21+u*.146,1.94,.053,.132,9463371);h(0,.686,.236,1.94,.189,.061,10581588)}}function md(i,e,t){let[n,s,r,a,o,l,c]=e,h=(y,x,p=0)=>{let b=s+a*y-o*p,_=r+o*y+a*p;return[b,t(b,_)*1e3+x,_]},f=Math.max(1,Math.ceil(l/(n===4?3.8:n===1?3.3:3.17))),u=mt(Qt(s,r)),d=9598039,m=(y,x,p,b)=>{let[_,g,w]=h(y,0);p?(i.box(_,g-.11,w,.188,x+.15,.188,xt(b,.77+u()*.38),a,o,!1,void 0,12889224),i.box(_,g-.04,w,.197,.24,.197,5916724,a,o)):(i.beam([_,g-.11,w],[_,g+x,w],.061,.054,b,5),i.box(_,g-.035,w,.217,.14,.217,8484710,a,o))};for(let y=0;y<f;y++){let x=y/f*l,p=(y+1)/f*l;if(n===4){for(let b of[-.73,.73])i.beam(h(x,.145,b),h(p,.145,b),.093,.093,6118487,4);for(let b=x;b<p;b+=.8)i.beam(h(b,.073,-1.25),h(b,.073,1.25),.139,.139,7627863,4)}else if(n===1){for(let w of[-1,1]){let S=.109*w,E=xt(12169118,.87+u()*.17),T=E.map(C=>C*.51),M=w<0?x:p,v=w<0?p:x;i.face(h(M,-.11,S),h(M,1.44,S),h(v,1.44,S),h(v,-.11,S),E,void 0,void 0,[T,E,E,T])}let[b,_,g]=h(x,0);i.box(b,_-.14,g,.32,1.65,.32,11574919,a,o),i.box(b,_+1.51,g,.396,.094,.396,13812653,a,o),i.face(h(x,1.44,-.144),h(x,1.44,.144),h(p,1.44,.144),h(p,1.44,-.144),13617075)}else{let b=n===7,_=b?1.17:n===2?.903:1.39,g=b?d:n===2?xd:8024934;if(m(x,_,b,g),y===f-1&&m(p,_,b,g),b){for(let w of[.38,.93]){let S=xt(g,.81+.35*u()),E=h(x,w,.074),T=h(p,w,.074),M=h(x,w+.167,.074),v=h(p,w+.167,.074);i.face(E,T,v,M,S),i.face(v,h(p,w+.167,.136),h(x,w+.167,.136),M,xt(12031603,.89+.22*u())),i.face(h(p,w,.136),h(x,w,.136),h(x,w+.167,.136),h(p,w+.167,.136),S)}!y&&l>4&&i.beam(h(x,.24),h(p,1.03),.063,.063,g,4);continue}for(let w of n===2?[.772]:[.33,.91,1.32]){if(n===2){for(let[M,v,C,P,U]of[[-.19,-.098,.05,.15,6448739],[-.098,0,.15,.071,12696498],[0,.093,.071,.15,7961207],[.093,.177,.15,.043,13749443]])i.face(h(x,w+M,C),h(x,w+v,P),h(p,w+v,P),h(p,w+M,C),U);let[S,E,T]=h(x,w+.17);i.box(S,E,T,.067,.11,.13,15783850,a,o)}i.beam(h(x,w),h(p,w),.037,.037,g,4)}}}}function gd(i){let e=hs();return(t,n)=>{let s=new Lt;for(let[r,a,o,l]of t.banks){let c=mt(Qt(r,a)),h=Math.hypot(o,l);for(let f=c()*2;f<h;f+=1.05+c()*1.77){let u=r+o*f/h,d=a+l*f/h;for(let m=0;m<3;m++){let y=u+c()*7-3.5,x=d+c()*7-3.5,p=.28+c()**2*1.28,b=c()>.42;_n(n,b?"Wild oat":"Shale",y,i(y,x)*1e3+.077,x,c()*Ut,p*1.3,p*(b?1.1:.44),p)}}}for(let r of t.props){let[a,o,l]=r;a!==6&&a!==4&&a!==5&&H1(s,r,i(o,l)*1e3)}for(let r of t.fences)md(s,r,i);for(let[r,a,o,l,c,h,f,u,d,m]of t.stripes){let y=Qt(r,a),x=mt(y),p=(b,_)=>[r+b*o-_*l,a+b*l+_*o];if(f===1&&m&2&&c>21&&(a>26350||a<8800&&r<23100)&&y%3){let b=(y%2?1:-1)*(u/2+.78),_=(g,w)=>{let[S,E]=p(c*w,b);_n(n,g,S,i(S,E)*1e3+.182,E,-Math.atan2(l,o))};if(y%4===1)for(let g=0;g<3;g++)_("Cycle hoop",.31+g*1.344/c);else _("Litter bin",.28)}if(f===12&&m&64)for(let b of[-1,1]){let[_,g]=p(0,b*(u/2+.3));md(s,[2,_,g,o,l,c,0],i)}}for(let[r,a,o,l]of t.slots){if(!l)continue;let c=Math.cos(o),h=Math.sin(o),f=r+c*2.26,u=a+h*2.26;s.box(f,i(f,u)*1e3+.065,u,.192,.102,1.5,12170146,c,h)}s.finish(n,e),cd(t,n,i)}}async function Ra(i="grading"){let e;{let t=await fetch("course-"+i+".bin?v="+(i==="sites"?"oats1":"morning2"));if(!t.ok)throw new Error("Unable to load the street model");e=t.body}return await new Response(e.pipeThrough(new DecompressionStream("gzip"))).json()}var vd=[0,6250851,7171177,5132368,12236458,11376502,7960951,11366486,3973030,11578526,8885843,3767681,6251109,11179374],W1=[0,.044,.044,.086,.186,.05,.05,.181,.162,.206,.035,.05,.059,.055],_d=[0,0,0,0,9079682,0,0,9400669,13094601,10657684,0,0,0,0];function X1(){let i=Cr(new ui({side:Bt,vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:0,polygonOffsetUnits:-2,roughness:.87,envMapIntensity:.23}),"",`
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
        `)},Oc(zc(i),!1)}function q1(){return zc(Cr(new Pn({side:Bt,vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-.18,polygonOffsetUnits:-4}),"",`
        vec2 st=globalPos.xz*1000.;
        vec4 patchTone=texture2D(grain,st*.13);
        vec4 chalk=texture2D(grain,st*.023);
        float wear=smoothstep(.53,.72,patchTone.r+.41*(chalk.g-.5));
        diffuseColor.rgb*=.72+.24*patchTone.g+.26*patchTone.a-.38*wear;
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.1,.11,.11),.38*smoothstep(.5,.76,patchTone.b));
    `))}function bh(i,e,t,n){return Math.hypot(t-i,n-e)}function Pr(i,e){return[i[e]*.01,i[e+1]*.01]}var Ca=13420984,yh=13804110;function Y1(i,e,t,n,s){function r(o,l,c,h,f,u,d,m,y,x,p=.091){let b=(S,E)=>{let T=o+c*S-h*E,M=l+h*S+c*E;return[T,s(T,M)*1e3+p,M]},_=m-y*.5,g=m+y*.5,w=Math.ceil((d-u)/2.05);for(let S=0;S<w;S++){let E=u+(d-u)*S/w,T=u+(d-u)*(S+1)/w;i.face(b(E,_),b(E,g),b(T,g),b(T,_),x,void 0,Bs)}}function a(o,l,c,h){let f=(d,m)=>{let y=o+c*d-h*m,x=l+h*d+c*m;return[y,s(y,x)*1e3+.11,x]},u=(d,m,y,x,p=.072)=>{let b=p*.5/Math.hypot(y-d,x-m),_=(x-m)*b,g=(d-y)*b;i.face(f(d+_,m+g),f(d-_,m-g),f(y-_,x-g),f(y+_,x+g),Ca,void 0,Bs)};for(let d of[-.53,.53])for(let m=0;m<12;m++){let y=Ut*m/12,x=Ut*(m+1)/12;u(d+.32*Math.cos(y),.139+.242*Math.sin(y),d+.32*Math.cos(x),.139+.242*Math.sin(x))}u(-.53,.139,-.145,-.324),u(-.53,.139,-.042,.139),u(-.042,.139,-.17,-.335),u(-.17,-.272,.383,-.272),u(.383,-.272,-.042,.139),u(.53,.139,.31,-.41),u(-.279,-.343,-.056,-.343),u(.29,-.41,.549,-.41),u(1.25,0,2.66,0,.143);for(let d of[-1,1])u(2.69,0,2.03,d*.397,.146)}for(let[o,l,c,h,f,u,d,m,y,x]of e){let S=function(T,M,v,C=0,P=0){if(!C)r(o,l,c,h,f,0,f,T,M,v,w?.114:.097);else for(let U=-(u%P);U<f;U+=P){let N=Math.max(U,0),F=Math.min(U+C,f);F>N+.03&&r(o,l,c,h,f,N,F,T,M,v,w?.114:.097)}},p=m*.5,b=x&1,_=x&4,g=x&32,w=d===3;if(w){x&128&&S(0,.116,yh,1.14,4.21);continue}let E=y===3?1.54:0;if(!b&&x&8)for(let T of[-1,1])S(E+T*.143,.124,yh);if(d===1&&x&2)for(let T of[-1,1])S(T*(p-.196),.389,10197392),S(T*(p-.396),.066,4671561),S(T*(p-.045),.084,4604737);if(d===2||d===12||g||_){for(let T of[-1,1])if(S(T*(p-(_?1.92:g&&d!==2?1.11:d===12?1.19:.48)),d===12?.162:.127,d===12&&T<0?yh:Ca),_&&g&&(S(T*(p-.525),.095,Ca),S(T*(p-1.16),1.286,3765862,6.7,18.2),f>14&&m>7.9)){let M=T*(p-1.16),v=T>0?5:f-5;a(o+c*v-h*M,l+h*v+c*M,c*T,h*T)}}if(y>2||b&&y>1){let T=m-2*(_?1.92:d===12?1.19:1.01);for(let M=1;M<y;M++){let v=T*(M/y-.5);(b||Math.abs(v-E)>1.12)&&S(v,.15,Ca,2.87,8.8)}}}for(let[o,l]of t){let[c,h]=Pr(l,0),[f,u]=Pr(l,l.length-2),d=bh(c,h,f,u);if(d<1.4||d>45)continue;let m=(f-c)/d,y=(u-h)/d;for(let x of[-1,1])r(c,h,m,y,d,.08,d-.08,x*1.576,.169,Ca,.113);o&&r(c,h,m,y,d,.07,d-.08,0,2.79,9657673,.111);for(let x=.6;x<d-.29;x+=1.029)r(c,h,m,y,d,x,Math.min(d-.07,x+.488),0,2.7,o?11367265:14737103,.115);for(let x of[-1,1]){let p=x===1?d:0,b=(g,w,S)=>{let E=c+m*(p+x*g)-y*w,T=h+y*(p+x*g)+m*w;return[E,s(E,T)*1e3+S,T]},_=(g,w,S,E,T,M,v)=>i.face(b(g,-T,S),b(g,T,S),b(w,M,E),b(w,-M,E),v,void 0,Bs);_(-.11,.41,.101,.209,1.38,1.47,11511963),_(.41,1.89,.209,.204,1.47,1.61,12433063),_(.42,.96,.217,.214,1.03,1.03,13080387)}}for(let[o,l,c]of n){let h=Math.cos(c),f=Math.sin(c);for(let u of[-1,1])r(o,l,h,f,5,-2.64,2.48,1.405*u,.082,15131086,.078);r(o,l,h,f,5,2.39,2.49,0,2.83,14209990,.079)}}function Z1(i){let e=new Map;for(let[t,n,s,r]of i){let a=0,o=Qt(r[0],r[1])%71;for(let l=2;l<r.length;l+=2){let[c,h]=Pr(r,l-2),[f,u]=Pr(r,l),d=Math.hypot(f-c,u-h);if(d<.001)continue;let m=(f-c)/d,y=(u-h)/d,x=n*.5,p={x:c,z:h,C:m,S:y,L:d,r:x,k:t,station:a,seed:o,angle:Math.atan2(y,m)},b=Math.max(x+4,9),_=Math.floor((Math.min(c,f)-b)/16),g=Math.floor((Math.min(h,u)-b)/16),w=Math.floor((Math.max(c,f)+b)/16),S=Math.floor((Math.max(h,u)+b)/16);for(let E=_;E<=w;E++)for(let T=g;T<=S;T++){let M=E*4096+T;e.has(M)||e.set(M,[]),e.get(M).push(p)}a+=d}}return(t,n,s)=>{let r=e.get(Math.floor(t/16)*4096+Math.floor(n/16)),a=15,o=null;if(r)for(let l of r){let c=t-l.x,h=n-l.z,f=dn(l.C*c+l.S*h,0,l.L),u=c-l.C*f,d=h-l.S*f,m=Math.sqrt(u*u+d*d)-l.r+(l.k===s?0:5);m<a&&(a=m,o=l)}return o}}function yd(i,e,t,n){let s=new Map,r=236;function a(b,_){let g=Math.floor(b/r),w=Math.floor(_/r),S=g*1e3+w;return s.has(S)||s.set(S,{x:(g+.5)*r,z:(w+.5)*r,faces:[],sides:[],stripes:[],crossings:[],slots:[],fences:[],props:[],banks:[]}),s.get(S)}let o=Z1(i.axes);for(let b of Object.keys(i.mesh)){let[_,g]=i.mesh[b],w=+b,S=i.levels[b];for(let T=0;T<g.length;T+=3){let M=g[T]*2,v=g[T+1]*2,C=g[T+2]*2;a((_[M]+_[v]+_[C])/300,(_[M+1]+_[v+1]+_[C+1])/300).faces.push(w,_[M],_[M+1],S[M/2],_[v],_[v+1],S[v/2],_[C],_[C+1],S[C/2])}let E=i.edges[b]||[];for(let T=0;T<E.length;T+=4){let M=E[T],v=E[T+1],C=E[T+2],P=E[T+3],U=a((M+C)/200,(v+P)/200);w===11?v<258e4&&U.banks.push([M*.01,v*.01,(C-M)*.01,(P-v)*.01]):_d[w]&&U.sides.push(w,M,v,C,P)}delete i.mesh[b]}function l(b,_){let g=0;for(let w=2;w<b.length;w+=2){let[S,E]=Pr(b,w-2),[T,M]=Pr(b,w),v=bh(S,E,T,M);if(v<.025)continue;let C=(T-S)/v,P=(M-E)/v,U=Math.ceil(v/52);for(let N=0;N<U;N++){let F=v/U,k=S+C*F*N,X=E+P*F*N;_(a(k+C*F*.5,X+P*F*.5),k,X,C,P,F,g),g+=F}}}for(let[b,_,g,w,S]of i.lines)l(S,(E,T,M,v,C,P,U)=>E.stripes.push([T,M,v,C,P,U,b,_,g,w]));for(let[b,_]of i.fences)l(_,(g,w,S,E,T,M,v)=>g.fences.push([b,w,S,E,T,M,v]));for(let b of i.crossings)a(b[1][0]/100,b[1][1]/100).crossings.push(b);for(let b of i.props)a(b[1],b[2]).props.push(b);for(let b of i.slots)a(b[0],b[1]).slots.push(b);let c=X1(),h=q1(),f=hs();function u(b,_){let g=new Lt,w=new Lt,S=new Float32Array(b.faces.length/10*12),E=(N,F,k)=>[N*.01,e(N*.01,F*.01)*1e3+W1[k],F*.01],T=N=>[v[N]*.01,v[N+2]*.001,v[N+1]*.01],M=[],v=b.faces;for(let N=0;N<v.length;N+=10){let F=v[N],k=T(N+1),X=T(N+4),z=T(N+7);F===11&&Vf(M,k,X,z);let te=F<=4||F===9||F===7||F===12?o((k[0]+X[0]+z[0])/3,(k[2]+X[2]+z[2])/3,F):null,ne=te?te.angle:0,ae=ls(k,X,z),ye=ae[1]<0;if(te&&te.k===F){let Pe=N/10*12;for(let we of ye?[k,z,X]:[k,X,z]){let Ye=we[0]-te.x,q=we[2]-te.z;S[Pe++]=te.station+te.C*Ye+te.S*q,S[Pe++]=te.C*q-te.S*Ye,S[Pe++]=te.r,S[Pe++]=te.seed}}ye?g.face(k,z,X,null,vd[F],[F,ne,F,ne],ae.map(Pe=>-Pe)):g.face(k,X,z,null,vd[F],[F,ne,F,ne],ae)}let C=b.sides;for(let N=0;N<C.length;N+=5){let F=C[N],k=E(C[N+1],C[N+2],F),X=E(C[N+3],C[N+4],F);w.face(k,X,[X[0],X[1]-.24,X[2]],[k[0],k[1]-.24,k[2]],_d[F])}Gf(_,M);let P=g.finish(_,c,!1);P&&P.geometry.setAttribute("details",new rn(S,4)),w.finish(_,f,!1);let U=new Lt;Y1(U,b.stripes,b.crossings,b.slots,e),U.finish(_,h,!1)}for(let b of s.values())b.faces=Int32Array.from(b.faces);delete i.levels,delete i.edges;let d=new Set,m=1/0,y=0,x=0,p=!1;return(b,_)=>{let g=(b.x+16.16)*1e3,w=(b.z+16.16)*1e3;if(!p&&Math.abs(_-x)<.09&&Math.hypot(m-g,y-w)<20)return!1;m=g,y=w,x=_;let S=[];for(let M of s.values()){let v=bh(g,w,M.x,M.z),C=_<3.6&&v<Math.min(1530,1160+_*190),P=_<.85&&v<915;M.group&&(M.group.visible=C,C&&(M.seen=performance.now()),M.art&&(M.art.visible=C&&v<915)),C&&(!M.group||P&&!M.art)&&S.push([v,M,P])}S.sort((M,v)=>M[0]-v[0]);let E=0,T=performance.now();for(let[,M,v]of S)if(M.group||(M.group=new An,u(M,M.group),t.add(M.group),d.add(M)),v&&!M.art&&(M.art=new An,n(M,M.art),M.group.add(M.art)),M.seen=performance.now(),E++,E>=4&&performance.now()-T>9||E>=12)break;if(d.size>111)for(let M of[...d].sort((v,C)=>C.seen-v.seen).slice(83))M.group.visible||(Ar(M.group),M.group=null,M.art=null,d.delete(M));return p=E<S.length,E>0}}var Gc=class extends Lt{constructor(){super(),this.parameters=[]}set(...e){this.current=e}vert(e,t,n,s){return this.parameters.push(...this.current),super.vert(e,t,n,s)}geometry(){let e=super.geometry();return e.setAttribute("details",new qt(this.parameters,4)),e}};function $1(i,e,t,n,s,r,a,o,l){let c=(d,m,y)=>[e+d*r-m*a,s+y,t+d*a+m*r],h=l()>.5?12170663:10790297;if(i.box(e,s-.21,t,n*1.05,.49,n*.78,5724501,r,a),i.box(e,s+.28,t,n,.62,n*.75,h,r,a),!o)return;i.box(e,s+.9,t,n+.072,.072,n*.75+.075,14407883,r,a);let f=n*.22,u=c(-n*.135,0,.98);for(let d=0;d<10;d++){let m=Ut*d/10,y=Ut*(d+1)/10;i.face(u,c(Math.cos(y)*f-n*.135,Math.sin(y)*f,.981),c(Math.cos(m)*f-n*.135,Math.sin(m)*f,.981),null,4803657)}i.box(u[0],.983+s,u[2],n*.07,.025,n*.07,10593440,r,a);for(let d of[-1,1]){let m=c(.15*n,d*n*.38,.38);i.box(m[0],m[1],m[2],n*.58,.41,.044,5724499,r,a);for(let y=0;y<3;y++)i.box(m[0],m[1]+y*.125,m[2],n*.59,.034,.063,9934987,r,a)}}var gi={home:[15063235,13617336,15459024,14075045,13420466,15919315,12699841,11712170,13680045],shop:[14996405,15130055,15126965,14271913,13022885,12365729,13748142,15195339,14928045],brick:[11234643,10049598,11758411,10777434,9592395],mission:[15788252,15193265,15786441,15525851,14465428],tile:[11359552,12939599,12084803,11363398,12937543,12282184],asphalt:[6382178,7893868,6510931,9077628,8222316],tar:[12433579,10986135,13157559,9868947,14210763],metal:[11646902,10134951,12368814,8950419,12895936],canopy:[2640193,2448469,10240053,11827012,3421748,3560803,14867396]},Mh=(i,e)=>i[e%i.length],Vc;function J1(){if(Vc)return Vc;let i=document.createElement("canvas");i.width=i.height=1024;let e=i.getContext("2d"),t=["COFFEE","MARKET","BAKERY","STUDIO","KITCHEN","BOOKS","GALLERY","BICYCLES","BISTRO","C A F É","FLOWERS","SURF SHOP","HOTEL","DINING","PIZZERIA","RECORDS"];e.textAlign="center",e.textBaseline="middle",t.forEach((s,r)=>{let a=r%2*512,o=(r>>1)*128;e.fillStyle=["#243a36","#742f24","#393531","#eee0c4","#2b3d48"][r%5],e.fillRect(a,o,512,128),e.fillStyle=r%5===3?"#352b1e":"#fff0cb",e.font=r%3?"bold 56px Arial":"60px Georgia",e.fillText(s,a+256,o+64,440);for(let l of[15,110])e.fillRect(a+29,o+l,454,2)});let n=new hi(i);return n.colorSpace=bn,n.anisotropy=8,Vc=new Pn({map:n,side:Bt}),Vc}function j1(i,e,t,n,s,r,a,o){let l=Math.abs(i[1]-22369.3)<.2&&Math.abs(i[2]-8549.9)<.2,c=[],h=0,f=0,u=0,d=0,m=0;for(let De=1;De<i.length;De+=2){let Ee=i[De],We=i[De+1];l&&De<=9&&(We-=3.26),h+=Ee,f+=We,u+=s(Ee,We)*1e3,c.push(new ct(Ee,We))}let y=c.length;h/=y,f/=y,u/=y;let x=Math.abs(mr.area(c));if(x<8)return;for(let De=0;De<y;De++){let Ee=c[De].distanceTo(c[(De+1)%y]);Ee>d&&(d=Ee,m=De)}let p=c[m],b=c[(m+1)%y],_=(b.x-p.x)/d,g=(b.y-p.y)/d,w=Qt(h,f),S=mt(w),E=S()*21.374,T=i.mat||0,M=x<378&&i[0]<7.1,v=x>320&&x<1970,C=f>25950||h<24400&&h>22300&&f<9e3,P=T===1||!i.mat&&S()<.19,U=i[0]<5.8?1:Math.max(2,Math.round(i[0]/3.35));x>1550&&i[0]<8.4&&(U=1);let N=x>1770&&U<3&&!C,F=l?3:P?4:N?5:M&&!C?1:U>=4?6:C||v?S()<.22?2:3:1,k=Mh([[],gi.home,gi.brick,gi.shop,gi.mission,gi.shop,gi.home][F],w),X=xt(k,.88+S()*.17),z=Nc(X,15657178,.48),te=P?8602931:6907743,ne=P?.43:M?.34:.18,ae=Math.max(2.9,i[0])*1.075,ye=!!i.hips||y===4&&(P||M)&&(!i.data||P),Pe=P&&ye?1:ye?T===5||T===3&&S()<.13?3:2:N||T===7&&S()<.22?3:4,we=Mh([[],gi.tile,gi.asphalt,gi.metal,gi.tar][Pe],w>>>7);!P&&T===2&&(we=9271920),!P&&T===6&&(we=5593169),T===5&&Pe!==1&&(we=13684419),T===4&&Pe===2&&(we=9996150),we=xt(we,.85+S()*.27);let Ye=ye?dn(.173*x/d,.68,2.91):0,q=u+ae-Ye*.39,ee=i.front??m,me=Mh(gi.canopy,w>>>4),Ae=(q-u)/U;for(let De=0;De<y;De++){let Ee=c[De],We=c[(De+1)%y],L=Ee.distanceTo(We);if(L<.08)continue;let Ce=(We.x-Ee.x)/L,Ue=(We.y-Ee.y)/L,le=(D,A,V)=>[Ee.x+D*Ce+A*Ue,V,Ee.y+D*Ue-A*Ce],ie=(D,A,V,j,Q,W,de,oe=!1)=>{let Oe=le(D,A,V);n.box(Oe[0],V,Oe[2],j,Q,W,de,Ce,Ue,oe)},ze=Math.max(1,Math.round(L/(F===5?6.7:F===1?3.52:F===6?2.85:4.15))),ue=L/ze,qe=De===ee||!M&&C&&L>d*.63;if(e.set(L<1.34?0:F,E,ue,Ae),e.face(le(L,0,u-5.25),le(0,0,u-5.25),le(0,0,q),le(L,0,q),X,[L,-5.25,0,q-u]),!(L<.44)){if(ye)ie(L*.5,ne*.45,q-.168,L+ne*1.55,.173,ne*1.26,te,r),r&&ie(L*.5,ne*.52,q-.012,L+ne*1.8,.059,ne*1.29,we);else{let D=.315+w%5*.044;ie(L*.5,-.115,q-.21,L+.12,D+.21,.27,X),r&&(ie(L*.5,-.11,q+D,L+.24,.078,.46,z),ie(L*.5,.094,q-.29,L+.21,.165,.242,Nc(z,9798768,.39)))}if(r){if(L>3&&(ie(L*.5,.026,u-.25,L,.63,.099,xt(X,.6)),U>1&&F!==5&&ie(L*.5,.066,u+Ae-.092,L+.14,.21,.21,z)),F===1||F===5){if(qe&&L>5&&F===1){let D=le(1.1,.82,u);if(_n(a,"Cedar gate",D[0],D[1],D[2],Math.PI/2-Math.atan2(Ue,Ce)),L>8&&w%3===1)for(let V of[1.9,3.3,4.7]){let j=le(V,1.15,u);_n(a,"Planter",j[0],j[1],j[2],Math.atan2(-Ue,Ce),1.35,1,1.12),_n(a,"Agave",j[0],j[1]+.48,j[2],V,.78,.77,.59)}let A=(Math.floor(ze*.5)+.5)*ue;ie(A,.62,u+Ae*.79,2.45,.122,1.29,te,!0);for(let V of[-1,1])ie(A+V*1.08,1.14,u-.34,.13,Ae*.79+.34,.135,z)}L>3.5&&ie(.18,.075,u-.36,.102,q-u+.36,.135,7960688)}else if(L>3.8&&qe){let D=u+Math.min(3.35,Ae*.81),A=le(L*.5,1.07,u);if(ie(L*.5,.624,u-.33,L*.966,.47,1.37,12298386),l&&L>100)continue;if(P&&L>7&&L<38&&Ae>=3.44&&w%2===0){let j=Math.max(2,Math.round(L/3.9));for(let Q=0;Q<j;Q++){let W=le((Q+.5)*L/j,1.41,u+.106);_n(a,"Arcade",W[0],W[1],W[2],Math.PI-Math.atan2(Ue,Ce),L/j/3.968,Math.min(.926,Ae/5.65),.68)}continue}if(F===3&&L>14&&L<30&&w%7===3)for(let j of[L*.25,L*.68]){let Q=le(j,2.49,u);_n(a,"Terrace",Q[0],s(Q[0],Q[2])*1e3+.15,Q[2],Math.atan2(-Ue,Ce),.86)}let V=w%4!==0&&U<=3||P;for(let j=0;j<ze;j++){let Q=(j+.5)*ue;if(ie(j*ue,.096,u-.29,.31,D-u+.4,.252,z),V){let W=j*ue+.148,de=W+ue-.296;if(n.face(le(de,.06,D+.15),le(W,.06,D+.15),le(W,1.19,D-.26),le(de,1.19,D-.26),me),ie(Q,1.17,D-.47,ue-.296,.213,.081,xt(me,.83)),w%4===2)for(let oe=0;oe<7;oe++){let Oe=W+(de-W)*(oe+.27)/7,Ne=Oe+(de-W)*.054;n.face(le(Ne,.06,D+.158),le(Oe,.06,D+.158),le(Oe,1.2,D-.252),le(Ne,1.2,D-.252),14930869)}for(let oe of[W,de])n.face(le(oe,0,D+.15),le(oe,0,D-.26),le(oe,1.16,D-.26),null,me)}if(U>=2)for(let W=1;W<Math.min(4,U);W++){let de=u+W*Ae+Ae*.26;if(ie(Q,.098,de,ue*.61,.114,.28,z),(F===6||P)&&ue>2&&w%3===0){if(W===1&&j%2){let oe=le(Q,.69,de-.114);_n(a,"Juliet",oe[0],oe[1],oe[2],Math.PI-Math.atan2(Ue,Ce),ue*.24,1,1);continue}ie(Q,.496,de-.11,ue*.78,.14,1.02,z,!0),ie(Q,.953,de+.84,ue*.776,.073,.061,3421235);for(let oe of[-.355,-.17,0,.17,.355])ie(Q+oe*ue,.953,de,.052,.84,.056,3750455)}}}if(L>6&&C&&F!==6&&Ae>2.98){let j=(Math.floor(ze*.5)+.5)*ue,Q=(w>>>7)%16,W=le(j,.122,u+.023);ue>2.6&&_n(a,"Bronze entry",W[0],W[1],W[2],Math.atan2(-Ue,Ce),.89,Math.min(1,(D-u-.32)/2.79),1);let de=L*.5,oe=D+.266,Oe=Math.min(L*.34,1.78),Ne=Math.min(.75,Ae-.09-(oe-u));if(Ne>.295&&w%5!==1){ie(de,.182,oe,Oe*2+.1,Ne+.07,.296,3157289,!0);let se=Q%2*.5,he=1-((Q>>1)+1)/8;o.face(le(de+Oe,.335,oe+.035),le(de-Oe,.335,oe+.035),le(de-Oe,.335,oe+Ne+.035),le(de+Oe,.335,oe+Ne+.035),16777215,[se+.005,he+.003,se+.495,he+.122])}U===1&&L>9&&w%3!==1&&(ie(L*.5,.159,q-.483,L+.22,.199,.386,z,!0),ie(L*.5,.129,q-.61,L+.23,.062,.328,Nc(z,9857870,.35)))}}}}}function be(De,Ee,We,L=!1){let Ce=ls(De,Ee,We);if(Ce[1]<0){let ue=Ee;Ee=We,We=ue,Ce=ls(De,Ee,We)}let Ue=Math.hypot(Ce[0],Ce[2]),le=_,ie=g;!L&&Ue>.12&&(le=Ce[2]/Ue,ie=-Ce[0]/Ue),t.set(Pe,E,0,0);let ze=t.pos.length/3;for(let ue of[De,Ee,We]){let qe=ue[0]-h,D=ue[2]-f;t.vert(ue,[qe*le+D*ie,(-qe*ie+D*le)/Math.max(.73,Ce[1])],we,Ce)}t.index.push(ze,ze+1,ze+2)}let Ge=c.map(De=>[De.x,q,De.y]);if(ye&&y===4){let De=c[0].distanceTo(c[1])<c[1].distanceTo(c[2])?0:1,Ee=(ze,ue)=>Ma(Ge[(ze+De)%4],Ge[(ue+De)%4],.5),We=Ee(0,1),L=Ee(2,3),Ce=dn(.38*x/(d*d),.085,.416),Ue=Ma(We,L,Ce),le=Ma(L,We,Ce);if(Ue[1]+=Ye,le[1]+=Ye,i.ridge&&i.ridge[0]===De){let[,ze,ue,qe,D,A]=i.ridge;Ue.splice(0,3,ze,q+A,ue),le.splice(0,3,qe,q+A,D)}let ie=[Ue,le];for(let ze=0;ze<4;ze++){let ue=(ze+De)%4,qe=(ue+1)%4,D=Ge[ue],A=Ge[qe],V=ze>>1;be(A,D,ie[V]),ze%2&&be(A,ie[V],ie[1-V]),r&&n.beam(D,ie[V],.093,.093,xt(we,1.15),4)}if(r&&(n.beam(Ue,le,.127,.127,xt(we,1.15),5),w%3===1)){let ze=Ma(Ue,Ge[De],.48);n.box(ze[0],ze[1]-.87,ze[2],.71,1.95,.95,9987401,_,g),n.box(ze[0],ze[1]+1.08,ze[2],.83,.135,1.06,5590601,_,g)}}else if(i.hips||i.data&&r){let[De,Ee]=i.hips||i.data,We=Ge.slice();for(let L=0;L<De.length;L+=3)We.push([De[L],q+De[L+2]*(i.hips?1:.36),De[L+1]]);for(let L=0;L<Ee.length;L+=3)be(We[Ee[L]],We[Ee[L+1]],We[Ee[L+2]],!i.hips)}else for(let[De,Ee,We]of mr.triangulateShape(c,[]))be(Ge[De],Ge[Ee],Ge[We],!0);if(r&&!ye&&x>85){let De=(L,Ce)=>{let Ue=!1;for(let le=0,ie=y-1;le<y;ie=le++){let ze=c[le],ue=c[ie];ze.y>Ce!=ue.y>Ce&&L<ze.x+(Ce-ze.y)*(ue.x-ze.x)/(ue.y-ze.y)&&(Ue=!Ue)}return Ue},Ee=dn(Math.floor(x/237+S()),1,12),We=[];for(let L=0;L<Ee*4&&We.length<Ee;L++){let Ce=(S()-.5)*.86*d,Ue=(S()-.5)*.81*x/d,le=h+_*Ce-g*Ue,ie=f+g*Ce+_*Ue;if(!(!De(le,ie)||!De(le+1.6,ie+1.6)||!De(le-1.6,ie-1.6)||!De(le-1.6,ie+1.6)||!De(le+1.6,ie-1.6)||We.some(ze=>Math.hypot(le-ze[0],ie-ze[1])<3.42))){if(We.push([le,ie]),We.length===1&&x>401&&w%3===1&&De(le-4.6,ie-4.6)&&De(le+4.6,ie+4.6)&&De(le+4.6,ie-4.6)&&De(le-4.6,ie+4.6))_n(a,"Solar array",le,q+.187,ie,-Math.atan2(g,_),1.11,1,1),We.push([le+_*3,ie+g*3],[le-_*3,ie-g*3],[le+g*3,ie-_*3],[le-g*3,ie+_*3]);else if(L===0&&x>391&&w%2)_n(a,"Roof plant",le,q+.075,ie,-Math.atan2(g,_));else if(L<5){let ze=["Twin condenser","Clerestory","Flue","Twin condenser","Clerestory"][(L+w)%5];if(_n(a,ze,le,q+.097,ie,-Math.atan2(g,_),.87+S()*.22),ze==="Twin condenser")for(let ue of[1.19,1.42]){let qe=le+g*ue,D=ie-_*ue;n.box(qe,q+.08,D,2.75,.138,.107,6908770,_,g)}}else S()<.59?$1(n,le,ie,1.56+S()*.98,q+.091,_,g,!0,S):(n.box(le,q-.26,ie,1.72,.61,1.68,7698032,_,g),n.box(le,q+.35,ie,1.63,.14,1.58,9545130,_,g),n.box(le,q+.479,ie,.056,.04,1.64,13618368,_,g));if(L===0&&x>300){let ze=le+g*1.36,ue=ie-_*1.36;n.box(ze,q-.26,ue,2.4,.58,.38,11843245,_,g)}}}}}function bd(i){let e=Yf(),t=Zf(),n=hs();return(s,r,a)=>{let o=new Gc,l=new Gc,c=new Lt,h=new Lt;for(let f of r)j1(f,o,l,c,i,a,s,h);h.index.length&&h.finish(s,J1(),!1),Ir(s),o.finish(s,e),l.finish(s,t),c.finish(s,n)}}var Dr=Cn(7,.06,.06,.94,.94),La=[.238,.177,.115];function K1(i,e){let t=new Lt,n=mt(e);t.beam([0,-.04,0],[0,1,0],.079,.008,La,i<2?5:3,Dr);let s=[66,34,17,9][i];for(let r=0;r<s;r++){let a=r*2.399+n()*.23,o=r/s,l=.22+.78*o,c=(1-o*.86)*(.82+n()*.31),h=[0,l,0],f=[Math.cos(a)*c,l-.12*(1-o)+.052*n(),Math.sin(a)*c],u=[-Math.sin(a),0,Math.cos(a)],d=c*(i<2?.55:.91),m=[f[0],.8,f[2]],y=xt([.82,.92,1.18],(.43+.89*o)*(.7+n()*.61));if(t.face(pn(h,u,-d),pn(h,u,d),pn(f,u,d),pn(f,u,-d),y,Cn(6),m),i<2){let x=[f[0],f[1]+.077,f[2]];t.face(pn(f,u,-d),pn(f,u,d),pn(x,u,d*.79),pn(x,u,-d*.79),y,Cn(6),m)}}return t.geometry(!1)}function Q1(i,e){let t=new Lt,n=mt(e),s=i===1||i===5,r=i===2,a=s?.5:r?.58:.594,o=s?.49:r?.426:.404,l=s?.21:.336,c=[0,l,0],h=s?.045:.047;t.beam([0,-.12,0],c,h*1.38,h,xt(La,.77),4,Dr);let f=i===5?3:5,u=(i===5?.93:.84)*(s?1.08:1);for(let m=0;m<f;m++){let y=m*2.39996+e*.001+n()*.31,x=(m+.5)/f*1.8-.8,p=Math.sqrt(1-x*x),b=.71+.37*n()+.145*Math.sin(y*3.4),_=(1-u*.55)*b,g=Math.cos(y),w=Math.sin(y),S=[g*p*_,a+x*o*_,w*p*_],E=u*(.68+n()*.68),T=(.76+.44*n())*(.77+.48*x),v=Math.asin(x)*.93+(n()-.5)*.9,C=[-g*Math.sin(v),Math.cos(v)*o,-w*Math.sin(v)],P=[-w,0,g],U=Cn(r&&m%2?8:i===5?9:4),N=[[-1,-1],[1,-1],[1,1],[-1,1]],F=[T*(.88+n()*.39),T,T*(.83+.3*n())],k=t.pos.length/3;for(let[X,z]of N){let te=pn(pn(S,P,E*X),C,E*z),ne=[te[0],.25+(te[1]-a)/o*1.45,te[2]];t.vert(te,[U[X+1],U[z+2]],xt(F,.76+z*.15),ne)}t.index.push(k,k+1,k+2,k,k+2,k+3)}let d=xt([1,1,1],i===5?.87:.65);for(let m=0;m<3;m++){let y=m*Math.PI/3,x=i===5?.96:.71,p=x*Math.cos(y),b=x*Math.sin(y);t.face([-p,a-o*.81,-b],[p,a-o*.81,b],[p,a+o*.73,b],[-p,a+o*.73,-b],d,Cn(4),Bs)}return t.geometry(!1)}function ev(i,e,t,n){let s=new Lt,r=mt(n),o=(i===5||i===1?"Citrus":i===2?"Eucalyptus":"Live oak")+" "+t,[l,c]=id(o),h=l.attributes.position;if(e===0)for(let p=0;p<h.count;p+=3){let b=[];for(let _=p;_<p+3;_++)b.push([h.getX(_)*.179,h.getY(_)*.098,h.getZ(_)*.179]);s.face(b[0],b[1],b[2],null,xt(La,.89),Dr)}else s.beam([0,-.079,0],[0,.51,0],.061,.018,La,4,Dr);let f=i===5||i===1,u=i===2,d=xt(La,u?1.6:.83),m=mt(n+25679),y=c.map(([p,b,_])=>[p*.179,_*.098,-b*.179]);for(let[p,b]of y.entries()){if(e===1&&p%3===1){let U=[b[0]*.58,b[1]*.81,b[2]*.58];s.beam([0,.32,0],U,.032,.017,d,3,Dr),s.beam(U,b,.018,.006,d,3,Dr)}if(e===2&&p%3!==0)continue;let _=Math.atan2(b[2],b[0])+.49*(m()-.5),g=Math.cos(_),w=Math.sin(_),S=(f?.434:u?.31:.398)*(.83+m()*.27),E=S*(u?.66:.97),T=S*(u?.58:f?.45:.34),M=u?-.045:.023,v=Cn(f?9:4),C=xt(u?[.85,1,1.06]:[1.07,1,.76],.81+.52*m()),P=s.pos.length/3;for(let[U,N]of[[-1,-1],[1,-1],[1,1],[-1,1],[0,0]]){let F=E*N,k=[b[0]+F*g+w*U*S,b[1]+M+T*(U?-.34-.25*N:.97),b[2]+F*w-g*U*S],X=[k[0]*.55+N*g*.57+w*U*.66,U?.29+.18*N:1.2,k[2]*.55+N*w*.57-g*U*.66];s.vert(k,[U?v[U+1]:(v[0]+v[2])/2,U?v[N+2]:(v[1]+v[3])/2],xt(C,U?.58+.24*N:1.35),X)}for(let U=0;U<4;U++)s.index.push(P+U,P+4,P+(U+1)%4)}let x=e===0?5:e===1?3:1;for(let p=0;p<c.length;p++){let[b,_,g]=c[p],w=[b*.176,g*.098,-_*.176],S=0;for(let M of y){let v=M[1]-w[1];if(v<.03)continue;let C=M[0]-w[0],P=M[2]-w[2];S+=.05/(.06+C*C+P*P+v*v*1.8)}let E=(.83+.49*r()+.34*w[1])*(.47+.76*Math.exp(-.55*S)),T=(u?.93:f?1.02:1.065)*(e===0?.31:e===1?.368:.476);for(let M=0;M<x;M++){let v=M*2.399+r()*1.8,C=r()*1.75-.87,P=T*(.81+r()*.49),U=[Math.cos(v),0,Math.sin(v)],N=[Math.sin(v)*C,Math.sqrt(1-C*C)*.56,-Math.cos(v)*C],F=pn(pn(w,U,(r()-.5)*.27),N,(r()-.5)*.242),k=u&&M%2===1,X=Cn(M===0||e>=2?4:k?8:i===5?9:i===1?15:Math.floor(r()*4)),z=r()*.46+.69,te=z*E,ne=[te*(.84+r()*.32),te,te*(.87+.35*r())],ae=s.pos.length/3;for(let[ye,Pe]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let we=pn(pn(F,U,P*ye),N,Pe*P);k&&(we[1]+=(Pe-1)*.069);let Ye=dn(.32+we[1]*.99+.16*Pe,.32,1.39),q=[we[0]-.42*w[0],(we[1]-.52)*1.86+.24*Pe+.19,we[2]-.42*w[2]];s.vert(we,[X[ye+1],X[Pe+2]],xt(ne,Ye),q)}if(e===0&&M%2===0){let ye=[F[0]+N[0]*.079,F[1]+.048,F[2]+N[2]*.079],Pe=s.vert(ye,[(X[0]+X[2])*.5,(X[1]+X[3])*.5],xt(ne,.48+ye[1]),[ye[0]*.57,.32+(ye[1]-.55),ye[2]*.57]);for(let we=0;we<4;we++)s.index.push(ae+we,Pe,ae+(we+1)%4)}else s.index.push(ae,ae+1,ae+2,ae,ae+2,ae+3)}}return s.geometry(!1)}var Sh=0,Ia=0;function Md(i){Ia+=i;let e=.55*Math.sin(Ia*1.3)+.37*Math.sin(Ia*3.41)+.24*Math.sin(Ia*5.79);Sh+=(22*(e-Zn.value.x)-5.1*Sh)*i,Zn.value.x+=Sh*i,Zn.value.y=Ia}var tv=[[7635027,7374157,6190670,8553810,6518350,5861451,7833165,9344863],[7636826,6849107,8424021,7504719],[8425073,8490601,7373412,7767654],[5206862,5797457,5863506,4876364],[9740394,8294486,7767897,8492399],[5533504,5666123,6388812,5335363,5794621]],Pa=new Ot,Da=new $e;function Sd(i,e,t,n,s,r){let a=xh(),o=new Map,l=new Map,c=1e5,h=1e5,f=0;for(let _ of n){let[g,w]=_,S=Math.floor(g/155),E=Math.floor(w/155),T=S*1e3+E;o.has(T)||o.set(T,{x:S*155+77.5,z:E*155+77.5,trees:[]}),o.get(T).trees.push(_)}function u(_){let[g,w,S,E,T,M]=_,v=Qt(g,w),C=mt(v),P=w>24900,U=M??(P&&S>9.2&&T<4.4&&C()<.55?4:S>11&&C()<.1?3:S>8&&C()<.21?2:S<5.2?1:0),N=tv[U],F=U===4?dn(S*.218,2.5,4.6):U===3?T*.69:U===2?T*.94:T*1.14,k=U===4?S*1.13:S*1.05;Pa.position.set(g*.001-16.16,e(g,w),w*.001-16.16),Pa.scale.set(.001*F,.001*k,.001*F*(.86+C()*.31)),Pa.rotation.set(0,C()*Ut,0),Pa.updateMatrix();let X=Math.sin(.024*g+.014*w+.79*Math.cos(.042*w))*.61+Math.cos(.058*w-.016*g)*.39,z=(.89+.25*C())*dn(.63+E*.0045,.91,1.2);Da.setHex(N[v%N.length]).multiplyScalar(z),Da.r*=1-.128*X,Da.g*=1+.035*X,Da.b*=.93+.085*X;let te=s(g,w)*(U===5?1.85:S<5?1.32:1),ne=te<(t?27:40)?0:te<(t?84:122)?1:te<(t?240:325)?2:3,ae=U+"/"+ne+"/"+(ne<3&&U!==3?v%3:0);return{matrix:Pa.matrix.clone(),color:Da.clone(),key:ae}}function d(_,{objects:g,casters:w}){let[S,E,T]=_.split("/").map(Number),M=g.length+w.length,v=l.get(_);if(!v){let U=1147+T*1103+371*S;v={geo:S!==3&&S!==4&&E<3?ev(S,E,T,U):S===4?gh(E,U):S===3?K1(E,U):Q1(S,U)},l.set(_,v)}if(!v.mesh||v.capacity<M){v.mesh&&(i.remove(v.mesh),v.mesh.dispose());let U=Math.max(16,2**Math.ceil(Math.log2(M))),N=v.mesh=new On(v.geo,a,U);N.frustumCulled=!1,N.receiveShadow=E<3,N.customDepthMaterial=a.userData.shadow,N.onBeforeShadow=()=>{N.count=N.userData.casters},N.onAfterShadow=()=>{N.count=N.userData.total},N.instanceMatrix.setUsage(Hl),v.capacity=U,i.add(N)}let C=v.mesh,P=0;for(let U of w)C.setMatrixAt(P,U.matrix),C.setColorAt(P,U.color),P++;C.userData.casters=P,C.castShadow=E<3&&P>0;for(let U of g)C.setMatrixAt(P,U.matrix),C.setColorAt(P,U.color),P++;C.userData.total=P,C.visible=!0,C.count=M,C.instanceMatrix.needsUpdate=!0,C.instanceColor.needsUpdate=!0}let m=new Y,y=new Y,x=new It,p=new is,b=new wi;return(_,g)=>{let w=(_.x+16.16)*1e3,S=(_.z+16.16)*1e3;if(r.getWorldDirection(y),Math.hypot(c-w,h-S)<18&&Math.abs(g-f)<.035&&m.dot(y)>.997)return!1;m.copy(y),p.setFromProjectionMatrix(x.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse)),c=w,h=S,f=g;for(let{mesh:M}of l.values())M.visible=!1;if(g>3.3)return!1;let E=new Map,T=Math.min(1290,1040+g*205);for(let M of o.values())if(!(Math.hypot(M.x-w,M.z-S)>T+110))for(let v of M.trees){let C=Math.hypot(v[0]-w,v[1]-S);if(C>T)continue;let P=v.instance||(v.instance=u(v));if(b.center.setFromMatrixPosition(P.matrix),b.radius=.037+C*103e-6+Math.max(v[2],v[4])*.0013,!p.intersectsSphere(b)){if(C>285||an.y<-.018)continue;let N=Math.min(.228,.0016*v[2]/Math.max(.045,an.y));if(b.center.addScaledVector(an,-N*.5),b.radius+=N*.5,!p.intersectsSphere(b))continue}let U=P.key;E.has(U)||E.set(U,{objects:[],casters:[]}),E.get(U)[C<285?"casters":"objects"].push(P)}for(let[M,v]of E)d(M,v);return!0}}(async()=>{let i=R=>document.getElementById(R),t="#3385ff",n=(R,B,Z)=>Math.max(B,Math.min(R,Z)),s=(R,B,Z)=>R+(B-R)*Z,r=Math.PI,a={restore:"M3 9h6V3M15 3v6h6M21 15h-6v6M9 21v-6H3",map:"M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16M15 5v16",plane:"M2 11L22 2l-8 20-3-8zM11 14L22 2",list:"M8 5h13M8 12h13M8 19h13M3 5h.5M3 12h.5M3 19h.5",target:"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0",edit:"M4 16L17 3l4 4L8 20l-5 1zM14 6l4 4",north:"M12 2L4 21l8-5 8 5zM12 2v14",plus:"M4 12h16M12 4v16",minus:"M4 12h16",reset:"M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6",info:"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 11v5M12 7v.5",prev:"M5 5v14M19 5L8 12l11 7z",next:"M19 5v14M5 5l11 7-11 7z",play:"M6 3l15 9-15 9z",pause:"M6 4h4v16H6zM14 4h4v16h-4z",close:"M5 5l14 14M19 5L5 19"},o=R=>`<svg viewBox="0 0 24 24" fill="${["play","pause"].includes(R)?"currentColor":"none"}" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"><path d="${a[R]}"/></svg>`;document.querySelectorAll("[data-i]").forEach(R=>R.insertAdjacentHTML("afterbegin",o(R.dataset.i)));let l=R=>{let B=i(R),Z=JSON.parse(B.textContent);return B.remove(),Z},c=Promise.all([Ra("grading"),Ra("surface"),Ra("studio"),Ra("sites")]),h=fetch("course-districts.json").then(R=>R.json()),{tiles:f,route:u}=await fetch("highlands.json").then(R=>R.json()),d=Pf(f),m=`Community Data License Agreement - Permissive - Version 2.0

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
`,[[y,x],p,b=[],_={}]=await h,[g,w,S,E]=await c;qf(E),g.levels=w.streets,ad(S);let T=(()=>{let R=new Set(g.trees.remove),B=[],{adjust:Z,orchard:K,mapped:ce}=g.trees;x.forEach((Me,ke)=>{if(R.has(ke))return;let Fe=Z[ke];Fe?B.push([Me[0],Me[1],Fe[0],Me[3],Fe[1],Fe[2]]):B.push(Me)});for(let Me=0;Me<K.length;Me+=3){let ke=K[Me+2]*.1;B.push([K[Me]*.1,K[Me+1]*.1,ke,89,ke*.595,5])}return B.concat(ce)})(),M=[1.018,1.012,1.008,1.006,1.006,1.008,1.01,1.014,.986,.982,.98,.978,.98,.982,.985,.988,.992,1.002,1.004,1.006,1.006,1.006,1.006,1.004,1.002,.998,.995],v=1e4;try{v=+localStorage.venturaGoal||v}catch{}let C=+new URLSearchParams(location.search).get("goal");if(C>=3600&&C<=35999){v=Math.round(C);try{localStorage.venturaGoal=v,history.replaceState(null,"",location.pathname+location.hash)}catch{}}let P=0,U=!1,N="overview",F=[0,26.21875],k=-1,X=!0,z=[0,8,17,22,26.21875],te=["Ojai loop","Valley descent","River trail","Into Ventura"],ne=R=>String(R).padStart(2,"0"),ae=(R,B=!1)=>(R=Math.round(R),(B||R>=3600?Math.floor(R/3600)+":"+ne(Math.floor(R/60)%60):Math.floor(R/60))+":"+ne(R%60)),ye=M.reduce((R,B,Z)=>R+B*Math.min(1,26.21875-Z),0),Pe=R=>v*M[Math.min(26,R)]/ye,we=R=>M.reduce((B,Z,K)=>B+Pe(K)*n(R-K,0,1),0),Ye=Y,q=R=>new Ye((R[1]-4)*4.04,R[4]*.001,(R[2]-4)*4.04),ee=u.map(q),me=ee.map(()=>new Ye);function Ae(R){let B=0,Z=u.length-1;for(;Z>B+1;){let K=B+Z>>1;u[K][0]<=R?B=K:Z=K}return B}function be(R,B){R=n(R,0,26.21875);let Z=Ae(R),K=(R-u[Z][0])/(u[Z+1][0]-u[Z][0]);return B?s(u[Z][B],u[Z+1][B],K):ee[Z].clone().lerp(ee[Z+1],K)}let Ge=R=>be(R,3)*3.28084,De=(R,B)=>(Ge(B)-Ge(R))/((B-R)*52.8),Ee=R=>(R>.049?"+":"")+(Math.abs(R)<.05?0:R).toFixed(1)+"%",We=R=>R===26.21875?"26.2":String(R),L=[0];for(let R=1;R<u.length;R++)L.push(L[R-1]+Math.max(0,u[R-1][3]-u[R][3])*3.28084);function Ce(R){let B=Ae(R);return L[B]+Math.max(0,u[B][3]*3.28084-Ge(R))}let Ue=R=>Math.round(R).toLocaleString("en-US"),le=(R,B,Z="")=>`<div><small>${R}</small><b>${B} <em>${Z}</em></b></div>`,ie=R=>R===10500?"At BQ":ae(Math.abs(10500-R))+(R<10500?" under BQ":" over BQ");function ze(){return N==="fly"&&!U&&P>0&&Math.abs(Math.round(P)-P)<1e-5?Math.ceil(P)-1:Math.floor(P)}function ue(){let R=N==="overview",B=N==="fly",Z=ze(),[K,ce]=B?[Z,Math.min(Z+1,26.21875)]:F,Me=Ce(ce)-Ce(K),ke=we(ce)-we(K);i("time").textContent=ae(v),i("bq").textContent=ie(v),i("overview").innerHTML=o("map")+(R?"Sections":"Overview"),i("title").textContent=R?"Full course":B||k<0?P>=26.21875?"Finish":Z===26?"Final 0.22 mi":"Mile "+(Z+1):te[k],i("sub").textContent=R?"Ojai to Ventura":B?"":k>=0?"Mi "+K+"–"+We(ce)+" · "+ae(ke):"At "+ae(we(ce),!0),i("metrics").innerHTML=le(B?"Pace":"Avg pace",ae(ke/(ce-K)),"/mi")+le(B?"Mi grade":"Avg grade",Ee(De(K,ce)))+le(B?"Mi loss":"Descent",Ue(Me),"ft")+le(B?"Loss so far":"Climb",Ue(B?Ce(P):Me+Ge(ce)-Ge(K)),"ft"),i("play").innerHTML=o(U?"pause":"play"),i("play").title=U?"Pause":"Play flyover",i("play").setAttribute("aria-label",i("play").title)}let qe=-1,D="",A=!0,V="";function j(){let R=[N,k,v,U,ze(),P===26.21875].join();V!==R&&(ue(),V=R),N==="fly"&&(i("sub").textContent=ae(we(P),!0)+" elapsed",i("metrics").lastChild.lastChild.firstChild.nodeValue=Ue(Ce(P))+" "),i("distance").textContent=P.toFixed(2)+" / 26.22 mi",i("read").textContent=td(we(P))+"  ·  "+Ue(Ge(P))+" ft  ·  "+Ee(De(Math.max(0,P-.04),Math.min(26.21875,P+.04)))+" grade",re()}let Q,W,de,oe,Oe=0,Ne=0,se=i("profile"),he=se.getContext("2d"),Ze=i("overlay"),ve=Ze.getContext("2d"),Re=document.createElement("canvas"),nt=[0,5,10,15,20,26.21875],O,xe,pe=R=>6+R/26.21875*(O-12),_e=R=>xe-21-R/1080*(xe-30);function fe(){O=se.clientWidth,xe=se.clientHeight,Re.width=se.width,Re.height=se.height;let R=Re.getContext("2d");R.scale(oe,oe),R.font="11px -apple-system, Arial";for(let K of nt)R.textAlign=K===0?"left":K===26.21875?"right":"center",R.fillStyle="#e5edf9",R.fillText(We(K)+(K===26.21875?" mi":""),pe(K),xe-3),R.fillStyle="#ffffff24",R.fillRect(pe(K),8,1,xe-27);let B=new Path2D;for(let K of u)B.lineTo(pe(K[0]),_e(K[3]*3.28084));R.lineWidth=2,R.strokeStyle="#82bdff",R.stroke(B),B.lineTo(pe(26.21875),xe-19),B.lineTo(6,xe-19),B.closePath();let Z=R.createLinearGradient(0,0,0,xe-14);Z.addColorStop(0,"#4f9cffad"),Z.addColorStop(1,"#408aff10"),R.fillStyle=Z,R.fill(B)}function re(){he.clearRect(0,0,O,xe),he.drawImage(Re,0,0,O,xe),he.fillStyle="#579bff32",he.fillRect(pe(F[0]),4,pe(N==="section"?F[1]:P)-pe(F[0]),xe-22),he.fillStyle="#fff",he.fillRect(pe(P)-.75,4,1.5,xe-22),he.beginPath(),he.arc(pe(P),_e(Ge(P)),4,0,7),he.fill(),se.setAttribute("aria-valuenow",P.toFixed(4))}let Se=i("modal");function it(R){Yi(),Se.innerHTML='<button class=close title="Close">'+o("close")+"</button>"+R,Se.querySelector("button").onclick=()=>Se.close(),Se.showModal(),Se.scrollTop=0}i("goal").onclick=()=>{let R=v;it("<h2>Goal time</h2><div id=steps>"+["Hours","Minutes","Seconds"].map((K,ce)=>`<div><button aria-label="Increase ${K}" data-step="${[3600,60,1][ce]}">${o("plus")}</button><output></output><small>${K}</small><button aria-label="Decrease ${K}" data-step="-${[3600,60,1][ce]}">${o("minus")}</button></div>`).join("")+'</div><input aria-label="Target finish time" id=slider type=range step=5><p id=preview></p><button class=primary id=apply>Apply goal</button>');let B=i("slider");function Z(K,ce=!0){R=n(K,3600,35999),ce&&(B.min=Math.max(3600,Math.floor(R/300)*300-900),B.max=Math.min(35999,+B.min+2100)),B.value=R,B.setAttribute("aria-valuetext",ae(R));let Me=ae(R,!0).split(":");Se.querySelectorAll("output").forEach((ke,Fe)=>ke.textContent=Me[Fe]),i("preview").innerHTML=ae(R/26.21875)+" /mi · "+ie(R)+"<br><small>Dashboard BQ target · 2:55:00</small>"}Se.querySelectorAll("[data-step]").forEach(K=>K.onclick=()=>Z(R+Number(K.dataset.step))),B.oninput=()=>Z(+B.value,!1),Z(R),i("apply").onclick=()=>{v=R;try{localStorage.venturaGoal=v}catch{}Se.close(),X=!0}};let yt=!1;function St(R){yt=R,document.body.classList.toggle("cinema",R),R?i("restore").focus({preventScroll:!0}):i("cinema").focus({preventScroll:!0}),ps()}i("cinema").onclick=()=>St(!0),i("restore").onclick=()=>St(!1),i("layers").onclick=()=>{let R=[["startView","Ojai orchards",0,1,-.18,0],["arcadeView","Ojai arcade",5.55,.92,-.184,-.022],["valleyView","Valley descent",13.2,1.04,-.105,0],["riverView","Ventura River Trail",21.59,.97,-.043,-.009],["palmView","Palm promenade",25.995,.67,-.17,-.02],["finishView","Ventura approach",26.013,1,0,0],["avenueView","Downtown Ventura",26.105,.69,.08,-.035]];it(`<h2>Scenic views</h2>${R.map(([B,Z,K])=>`<button class=choice id="${B}">${Z}<span>${K===0?"Start":"Mi "+K.toFixed(2)}</span></button>`).join("")}
 <button class=primary id=wholeRun>${o("play")} Fly full course</button>
 <p>Drag to orbit and tilt. Pinch or scroll to zoom. Use the frame button to hide the route and controls, then tap the scene to play or pause.</p>
 <details><summary>Map data and credits</summary>
 <p>The streets follow <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap contributors</a> via Geofabrik, under the <a href="https://opendatacommons.org/licenses/odbl/1-0/" target="_blank" rel="noopener">ODbL</a>. Racecast provides the GPS route. The course uses USGS 3DEP elevations with physical vertical scale, road cuts and a graded river profile. Distant terrain uses Mapzen / AWS Terrain Tiles.</p>
 <p>Microsoft Global ML Building Footprints, USGS coastal LiDAR and land cover estimated from USDA NAIP inform the model. Architecture, vegetation and street details are reconstructed for visualization. Positions, dimensions and finishes are approximate.</p><details><summary>Microsoft data license</summary><pre>${m}</pre></details></details>`);for(let[B,,Z,K,ce,Me]of R)i(B).onclick=()=>{Se.close(),Ws(Z),Jt=K,ni=ce,At=Me,ps()};i("wholeRun").onclick=()=>{Se.close(),qc(),Eh()}};function zn(R=[0,1,2,3]){it("<h2>Course sections</h2>"+R.map(B=>`<button class=choice data-part="${B}">${te[B]} <span>Mi ${z[B]}–${We(z[B+1])} · ${ae(we(z[B+1])-we(z[B]))}</span></button>`).join("")),Se.querySelectorAll("[data-part]").forEach(B=>B.onclick=()=>{Se.close(),Yc(+B.dataset.part)})}i("splits").onclick=()=>{it("<h2>Mile splits</h2><p>"+ae(v)+" goal · Choose a row to view that mile.</p><table><thead><tr><th>Mile</th><th>Pace</th><th>Elapsed</th><th>Grade</th><th>Loss ft</th><th>Σ loss ft</th></tr></thead><tbody>"+M.map((R,B)=>{let Z=Math.min(B+1,26.21875);return`<tr class="${B===ze()?"current":""}"><td><button>${B===26?"0.22":B+1}</button></td><td>${ae(Pe(B))}</td><td>${ae(we(Z),!0)}</td><td>${Ee(De(B,Z))}</td><td>${Ue(Ce(Z)-Ce(B))}</td><td>${Ue(Ce(Z))}</td></tr>`}).join("")+'</tbody></table><p>Σ loss is cumulative descent. Grades use net change. GPS estimates via <a href="https://racecast.io/race/ventura-marathon" target="_blank">Racecast</a> · USDA NAIP / USGS · USGS 3DEP and Mapzen terrain.</p>'),Se.querySelectorAll("tbody tr").forEach((R,B)=>R.onclick=()=>{Se.close(),Zc(B)})};let Ln=new Map;function Ua(R,B){let Z=Math.floor(R*2),K=Math.floor(B*2),ce=Ln.get(Z+"-"+K);if(!ce)return null;let Me=(R*2-Z)*192,ke=(B*2-K)*192,Fe=Math.floor(ke)*193+Math.floor(Me),Le=Me%1,Xe=ke%1;return(Le+Xe<1?ce[Fe]*(1-Le-Xe)+ce[Fe+1]*Le+ce[Fe+193]*Xe:ce[Fe+194]*(Le+Xe-1)+ce[Fe+1]*(1-Xe)+ce[Fe+193]*(1-Le))/32e3}function Na(){u.forEach((R,B)=>ee[B].y=Ua(R[1],R[2])),ps()}let us=new Map;for(let R=1;R<ee.length;R++){let B=ee[R-1],Z=ee[R],K=(B.x+16.16)*1e3,ce=(B.z+16.16)*1e3,Me=(Z.x-B.x)*1e3,ke=(Z.z-B.z)*1e3,Fe={x:K,z:ce,u:Me,v:ke,s:1/Math.max(.01,Me*Me+ke*ke)};for(let Le=Math.floor((K-465)/215);Le<=Math.floor((K+465)/215);Le++)for(let Xe=Math.floor((ce-465)/215);Xe<=Math.floor((ce+465)/215);Xe++){let Je=Le*2048+Xe;us.has(Je)||us.set(Je,[]),us.get(Je).push(Fe)}}function vi(R,B){let Z=us.get(Math.floor(R/215)*2048+Math.floor(B/215));if(!Z)return 500;let K=25e4;for(let ce of Z){let Me=R-ce.x,ke=B-ce.z,Fe=n((Me*ce.u+ke*ce.v)*ce.s,0,1);Me-=Fe*ce.u,ke-=Fe*ce.v,K=Math.min(K,Me*Me+ke*ke)}return Math.sqrt(K)}let $t=new ea,yn=new Tn(43,1,.003,115);$t.background=new $e(11650251),$t.fog=new Qr(11650251,19,52);let $n;try{$n=new Ic({canvas:i("terrain"),antialias:!1,alpha:!1})}catch(R){throw i("loading").textContent="3D terrain needs WebGL 2. Try a browser with hardware acceleration.",R}i("terrain").addEventListener("webglcontextlost",R=>{R.preventDefault(),Yi(),jt=!1,i("loading").hidden=!1,i("loading").textContent="Restoring terrain…"}),i("terrain").addEventListener("webglcontextrestored",()=>{jt=!0,X=!0,i("loading").hidden=!0});let Vs=Cf($t,$n,()=>X=!0),Gs=new la(13230591,9994605,1.375);$t.add(Gs);let Hs=new $e(16756328),Fa=new $e(16772560),Oa=new $e(13028344),Hc=new $e(12638719);function Wc(){let R=ed(be(P,1),be(P,2),we(P),an),B=di.smoothstep(R,-3,14),Z=di.smoothstep(R,-.7,6);mn.color.copy(Hs).lerp(Fa,di.smoothstep(R,.5,32)),mn.intensity=Z*(5.12+1.07*(1-B)),Gs.intensity=1.305-.18*B,Gs.color.copy(Oa).lerp(Hc,B),$t.environmentIntensity=.15+.13*B}let mn=new ua(16768950,4.93);mn.position.set(-4,4,2),$t.add(mn);let Ba=pd($n,$t,yn,mn),fs=[],ds=new Map,I=160;function G(R,B){let Z=Math.floor(R/I)+":"+Math.floor(B/I);return ds.has(Z)||ds.set(Z,{x:(Math.floor(R/I)+.5)*I*.001-16.16,z:(Math.floor(B/I)+.5)*I*.001-16.16,b:[],roads:[]}),ds.get(Z)}function J(R,B){return fs.find(Z=>R>=Z.x&&B>=Z.z&&R<Z.x+Z.n&&B<Z.z+Z.n)}function $(R,B){let Z=Ua(R/4040,B/4040);if(Z!==null)return Z;let K=J(R,B);if(!K)return 0;let ce=(R-K.x)/K.n*K.r,Me=(B-K.z)/K.n*K.r,ke=Math.floor(ce),Fe=Math.floor(Me),Le=ke+Fe*(K.r+1),Xe=K.heights;return s(s(Xe[Le],Xe[Le+1],ce-ke),s(Xe[Le+K.r+1],Xe[Le+K.r+2],ce-ke),Me-Fe)/32e3}let H,ge,Ie,Ve,Be,et;function st(R,B){let Z=new An;R.b.length&&Ve(Z,R.b,B),$t.add(Z),R.group=Z,R.near=B}function Ke(){fs.sort((B,Z)=>B.n-Z.n),y.forEach((B,Z)=>{B.data=p[Z],B.ridge=w.roof[Z],B.mat=b[Z],B.hips=_[Z],B.id=Z,G(B[1],B[2]).b.push(B)}),od($t,$),Ve=bd($),et=yd(g,$,$t,gd($));let R=[];H=Qf($t,fs,$,de,R),Be=Jf(T.concat(R),y),Ie=Sd($t,$,de,T,vi,yn),ge=hd(E,$t,$,de),mn.castShadow=!0,mn.shadow.mapSize.set(2048,2048),Object.assign(mn.shadow.camera,{left:-.216,right:.216,top:.216,bottom:-.216,near:6.26,far:7.74}),mn.shadow.camera.updateProjectionMatrix(),mn.shadow.bias=-67e-6,mn.shadow.normalBias=155e-6,mn.shadow.radius=1.32,$t.add(mn.target),$n.shadowMap.type=fa,$n.shadowMap.autoUpdate=!1,$n.shadowMap.enabled=!0}let ft=new Ye(100,100,100),gt=[],zt=new Ye;function Ht(R,B){let Z=[];H(R,B),Be(R,B);let K=Ie(R,B),ce=ge(R,B);K=ce||K;let Me=et(R,B);K=K||Me;for(let Le of ds.values()){let Xe=Math.hypot(Le.x-R.x,Le.z-R.z),Je=B<3.6&&Xe<Math.min(1.6,1.045+B*.37),ht=Je&&(Le.near??vi((Le.x+16.16)*1e3,(Le.z+16.16)*1e3)<260);Le.group&&(Le.group.visible=Je,Je&&(Le.last=performance.now())),Je&&!Le.group&&Z.push([Xe,Le,ht])}Z.sort((Le,Xe)=>Le[0]-Xe[0]);let ke=performance.now(),Fe=0;for(let[,Le,Xe]of Z)if(gt.push(Le),st(Le,Xe),Le.last=performance.now(),K=!0,Fe++,Fe>=6&&performance.now()-ke>7||Fe>=19)break;if(gt.length>192){gt.sort((Xe,Je)=>Je.last-Xe.last);let Le=gt.filter((Xe,Je)=>Je<163||Xe.group.visible);for(let Xe of gt)Le.includes(Xe)||(Ar(Xe.group),Xe.group=null);gt=Le}if(ft.distanceTo(R)>.016||zt.distanceTo(an)>.0016||K&&!U){ft.copy(R),zt.copy(an);let Le=.432/mn.shadow.mapSize.x,Xe=new Ye(an.z,0,-an.x).normalize(),Je=new Ye().crossVectors(an,Xe),ht=mn.target.position.copy(R);for(let kt of[Xe,Je]){let Pt=R.dot(kt);ht.addScaledVector(kt,Math.round(Pt/Le)*Le-Pt)}mn.position.copy(ht).addScaledVector(an,7),$n.shadowMap.needsUpdate=!0}return Fe<Z.length||Me||ce}let Et=new Set(f.filter(R=>R[2]===.5).map(R=>R[0]+","+R[1])),Qe=Uf(g.axes,matchMedia("(pointer:coarse)").matches),Tt=new Map;for(let R of T){let B=Math.floor(R[0]/2020),Z=Math.floor(R[1]/2020);for(let K=B-1;K<=B+1;K++)for(let ce=Z-1;ce<=Z+1;ce++){if(Math.abs(R[0]-K*2020-1010)>1044||Math.abs(R[1]-ce*2020-1010)>1044)continue;let Me=K*32+ce;Tt.has(Me)||Tt.set(Me,[]),Tt.get(Me).push(R)}}function vt(R,B,Z){let K=Tt.get(2*B*32+2*Z);if(!K)return R;let ce=document.createElement("canvas"),Me=R.width,ke=Me/2020;ce.width=ce.height=Me;let Fe=ce.getContext("2d");Fe.drawImage(R,0,0),Fe.globalCompositeOperation="destination-out";let Le=document.createElement("canvas");Le.width=Le.height=48;let Xe=Le.getContext("2d"),Je=Xe.createRadialGradient(24,24,0,24,24,24);Je.addColorStop(0,"#000000ac"),Je.addColorStop(.49,"#00000075"),Je.addColorStop(1,"#00000000"),Xe.fillStyle=Je,Xe.fillRect(0,0,48,48);for(let[ht,kt,Pt,kn,je,tt]of K){let He=(tt===4?.78:je>2.5?1.425:1.65)*je*ke;Fe.drawImage(Le,(ht-B*4040)*ke-He,(kt-Z*4040)*ke-He,He*2,He*2)}return ce}async function Rn([R,B,Z,K,ce,Me]){let ke=new Image;ke.src="data:image/webp;base64,"+Me,await ke.decode();let Fe=Z===.5?vt(ke,R,B):ke;if(matchMedia("(pointer:coarse)").matches&&ke.width>768){let tt=Fe;Fe=document.createElement("canvas"),Fe.width=Fe.height=Z===.5?704:640,Fe.getContext("2d").drawImage(tt,0,0,Fe.width,Fe.height)}let Le=new cn(Fe);Le.colorSpace=Yn,Le.anisotropy=4,Le.needsUpdate=!0;let Xe=atob(ce),Je=new Uint8Array(Xe.length);for(let tt=0;tt<Xe.length;tt++)Je[tt]=Xe.charCodeAt(tt);let ht=new Uint16Array(Je.buffer);Z===.5&&Ln.set(R*2+"-"+B*2,ht);let kt=new Hi(Z*4.04,Z*4.04,K,K);kt.rotateX(-r/2);let Pt=kt.attributes.position;for(let tt=0;tt<Pt.count;tt++)Pt.setY(tt,ht[tt]/(Z>2?4e3:32e3));kt.computeVertexNormals();let kn=new Float32Array(Pt.count);for(let tt=0;tt<=K;tt++)for(let He=0;He<=K;He++){let at=tt*(K+1)+He,lt=Pt.getY(at),Vt=0;for(let bt of[1,4,12]){let Dt=Math.min(bt,He,K-He),_t=Math.min(bt,tt,K-tt)*(K+1),Zt=(4*lt-Pt.getY(at-Dt)-Pt.getY(at+Dt)-Pt.getY(at-_t)-Pt.getY(at+_t))*K/(bt*Z*4.04);Vt+=n(Zt,-.66,.44)*.34}kn[at]=Vt*n(Math.min(He,tt,K-He,K-tt)/5,0,1)}if(kt.setAttribute("exposure",new rn(kn,1)),Z===2){let tt=kt.index.array,He=[];for(let at=0;at<K;at++)for(let lt=0;lt<K;lt++){if(Et.has(R+Math.floor(lt/(K/4))/2+","+(B+Math.floor(at/(K/4))/2)))continue;let Vt=6*(lt+at*K);for(let bt=0;bt<6;bt++)He.push(tt[Vt+bt])}kt.setIndex(He)}let je=new ln(kt,jf(Le,!1,{polygonOffset:!0,polygonOffsetFactor:.01,polygonOffsetUnits:6},Qe(R,B,Z)));je.position.set((R+Z/2-4)*4.04,0,(B+Z/2-4)*4.04),$t.add(je),je.receiveShadow=Z===.5,Z<=2&&fs.push({x:R*4040,z:B*4040,n:Z*4040,r:K,heights:ht})}let Ct,Nt,ni=0,At=0,Jt=1,en=26.21875,jt=!1,xn=R=>Math.atan2(Math.sin(R),Math.cos(R));function Lr(){let[R,B]=F,Z=be(R),K=be(B),ce=K.clone().sub(Z),Me=de?Math.atan2(ce.x,ce.z):Math.atan2(ce.z,-ce.x);N==="overview"&&(Me=de?-.28:1.03);let ke=de?1.15:.84,Fe=Math.sin(Me),Le=Math.cos(Me),Xe=1/0,Je=-1/0,ht=1/0,kt=-1/0;for(let lt=Ae(R);lt<=Math.min(ee.length-1,Ae(B)+1);lt++){let{x:Vt,z:bt}=ee[lt],Dt=Vt*Le-bt*Fe,_t=Vt*Fe+bt*Le;Xe=Math.min(Xe,Dt),Je=Math.max(Je,Dt),ht=Math.min(ht,_t),kt=Math.max(kt,_t)}let Pt=(Xe+Je)/2,kn=(ht+kt)/2,je=new Ye(Pt*Le+kn*Fe,(Z.y+K.y)/2,kn*Le-Pt*Fe),tt=de?Q-60:Q-200,He=Ne,at=.72;for(let lt=Ae(R);lt<=Math.min(ee.length-1,Ae(B)+1);lt++){let{x:Vt,y:bt,z:Dt}=ee[lt].clone().sub(je),_t=Vt*Fe+Dt*Le,Zt=_t*Math.cos(ke)+bt*Math.sin(ke);at=Math.max(at,Zt+Math.max(Math.abs(Vt*Le-Dt*Fe)/Math.max(tt,160),Math.abs(_t*Math.sin(ke)-bt*Math.cos(ke))/Math.max(He,140))*W/Math.tan(43*r/360))}Nt={center:je,yaw:Me,pitch:ke,dist:at*1.04}}let ii;function Xc(){ii&&(Nt=ii(P,de))}function wh(){A=!0,Q=innerWidth,W=innerHeight,de=Q<=790&&W>550,oe=Math.min(devicePixelRatio,2),$n.setPixelRatio(Math.min(oe,1.65,Math.sqrt((de?89e4:2e6)/(Q*W)))),$n.setSize(Q,W,!1);for(let R of[Ze,se])R.width=R.clientWidth*oe,R.height=R.clientHeight*oe,R.getContext("2d").setTransform(oe,0,0,oe,0,0);fe(),yn.aspect=Q/W,yn.updateProjectionMatrix(),ps()}function wd(){let R=document.querySelector("footer").getBoundingClientRect();if(document.body.style.setProperty("--cardTop",W-R.top+"px"),yt){Oe=0,Ne=W*.85;return}let B=i("goal").getBoundingClientRect().bottom+(de?47:34),Z=R.top-24;Oe=(B+Z)/W-1,Ne=Z-B}function ps(){wd(),N==="fly"?Xc():Lr(),X=!0}function za(){ni=At=0,Jt=1,ps()}function Yi(){U=!1,X=!0}function qc(){Yi(),P=0,N="overview",k=-1,F=[0,26.21875],en=26.21875,za()}function Th(R,B,Z){Yi(),N="section",F=[R,B],k=Z,P=R,en=B,za()}let Ah=R=>R<8?0:R<17?1:R<22?2:3,Yc=R=>Th(z[R],z[R+1],R),Zc=R=>Th(R,Math.min(R+1,26.21875),-1);function Eh(R=!1){!R&&N!=="fly"&&(F=[0,26.21875],en=26.21875),P>=en-1e-4&&(P=F[0]);let B=N!=="fly";N="fly",U=!0,Xs=B?1.25:0,B?za():ps()}function Ws(R){gs=0;let B=N!=="fly";Yi(),P=n(R,0,26.21875),en=26.21875,F=[0,26.21875],N="fly",k=-1,B?za():Xc(),Ct=null,Xs=0,j(),X=!0}i("exit").onclick=R=>{R.preventDefault(),location.replace(i("exit").href)},i("overview").onclick=()=>N==="overview"?zn():qc(),i("play").onclick=()=>U?Yi():Eh(N==="section");function Ch(R){if(N==="section")return k>=0?Yc((k+R+4)%4):Zc((F[0]+R+27)%27);Ws(R<0?Math.ceil(P-1e-5)-1:Math.floor(P+1e-5)+1)}i("prev").onclick=()=>Ch(-1),i("next").onclick=()=>Ch(1),i("north").onclick=()=>{ni=-Nt.yaw,X=!0};function ka(R){Jt=n(Jt*R,N==="fly"?.32:.22,Math.max(1,Math.min(4,34/Nt.dist))),X=!0}i("plus").onclick=()=>ka(.72),i("minus").onclick=()=>ka(1.39),Ze.onwheel=R=>{R.preventDefault(),ka(Math.exp(n(R.deltaY*.002,-.3,.3)))};let Td=0,$c=0;function Jc(R){Td=R.pointerId,$c=performance.now();let B=se.getBoundingClientRect(),Z=(R.clientX-B.left)*O/B.width,K=(R.clientY-B.top)*xe/B.height,ce=nt.find(Me=>Math.abs(pe(Me)-Z)<(K>xe-18?16:0));Ws(ce??(Z-6)/(O-12)*26.21875)}se.onpointerdown=R=>{se.setPointerCapture(R.pointerId),Jc(R)},se.onpointermove=R=>{se.hasPointerCapture(R.pointerId)&&Jc(R)},se.onpointercancel=()=>{$c=0,X=!0},se.onpointerup=R=>{se.hasPointerCapture(R.pointerId)&&Jc(R),$c=0,X=!0},window.onkeydown=R=>{if(!(Se.open||R.target.tagName==="SELECT")){if(R.target===se){let B={Home:0,End:26.21875,ArrowRight:P+.1,ArrowUp:P+.1,ArrowLeft:P-.1,ArrowDown:P-.1,PageUp:P+1,PageDown:P-1};if(R.key in B){R.preventDefault(),Ws(B[R.key]);return}}if(R.key==="Escape"&&yt){St(!1);return}R.code==="Space"&&(yt||R.target.tagName!=="BUTTON")&&(R.preventDefault(),i("play").click()),R.key==="ArrowLeft"&&i("prev").click(),R.key==="ArrowRight"&&i("next").click(),R.key==="Escape"&&qc()}};let _i=new Map,Va=0,Rh=()=>{let[R,B]=_i.values();return Math.hypot(R.clientX-B.clientX,R.clientY-B.clientY)};Ze.onpointerdown=R=>{Ze.setPointerCapture(R.pointerId),_i.set(R.pointerId,R),Va=_i.size>1?100:0},Ze.onpointermove=R=>{if(!_i.has(R.pointerId))return;let B=_i.get(R.pointerId),Z=R.clientX-B.clientX,K=R.clientY-B.clientY;if(Va+=Math.abs(Z)+Math.abs(K),_i.size===2){let ce=Rh();_i.set(R.pointerId,R),ka(ce/Math.max(1,Rh()))}else Va>4&&(ni-=Z*.006,At=n(At+K*.005,-.49,.82),X=!0);_i.set(R.pointerId,R)},Ze.onpointercancel=R=>_i.delete(R.pointerId),Ze.onpointerup=R=>{if(_i.delete(R.pointerId),Va>6)return;if(yt){i("play").click();return}let B=30,Z=-1;if(me.forEach(({x:ce,y:Me,z:ke},Fe)=>{let Le=Math.hypot(ce-R.clientX,Me-R.clientY);ke<1&&ke>-1&&Le<B&&(B=Le,Z=Fe)}),Z<0)return;let K=u[Z][0];if(N==="overview"){let ce=new Set;me.forEach((Me,ke)=>{Math.hypot(Me.x-R.clientX,Me.y-R.clientY)<B+4&&ce.add(Ah(u[ke][0]))}),ce.size>1?zn([...ce]):Yc(Ah(K))}else N==="section"?Zc(Math.floor(K)):Ws(K)};function ms(R){return R.project(yn),R.x=(R.x+1)*Q/2,R.y=(1-R.y)*W/2,R}let Zi;function Ih(){let R=[{mi:0,world:ee[0]}];for(let B=1;B<ee.length-1;B++){let Z=u[B-1][0],K=u[B][0],ce=u[B+1][0],Me=Math.min(.0042,(K-Z)*.49,(ce-K)*.49);if(Me<=0)continue;let ke=be(K-Me),Fe=ee[B],Le=be(K+Me);if(ke.clone().add(Le).addScaledVector(Fe,-2).length()<15e-5){R.push({mi:K,world:Fe});continue}for(let Je=0;Je<=8;Je++){let ht=Je/8;R.push({mi:K+Me*(2*ht-1),world:ke.clone().multiplyScalar((1-ht)**2).addScaledVector(Fe,2*ht*(1-ht)).addScaledVector(Le,ht*ht)})}}return R.push({mi:26.21875,world:ee[ee.length-1]}),R}function jc(R){let B=0,Z=Zi.length-1;for(;Z>B+1;){let K=B+Z>>1;Zi[K].mi>R?Z=K:B=K}return B}function xs(R){R=n(R,0,26.21875);let B=jc(R),Z=Zi[B],K=Zi[B+1];return Z.world.clone().lerp(K.world,(R-Z.mi)/Math.max(1e-8,K.mi-Z.mi))}function Ad(){if(ve.clearRect(0,0,Q,W),yt)return;let R=N==="fly",B=n(Ct.dist*1.85,.15,.81),Z=new Path2D,K=new Path2D,ce=!1;for(let je=0;je<ee.length;je++){let tt=u[je][0];if(R&&Math.abs(tt-P)>B){me[je].z=2;continue}let{x:He,y:at,z:lt}=ms(me[je].copy(ee[je]));if(!R){if(lt>=1||lt<=-1||He<-1800||He>Q+1800||at<-1800||at>W+1800){ce=!1;continue}ce?Z.lineTo(He,at):Z.moveTo(He,at),ce=!0}}ve.save(),ve.lineJoin=ve.lineCap="round";function Me(je,tt,He){ve.lineWidth=He,ve.strokeStyle=tt,ve.stroke(je)}function ke(je,tt){ve.fillStyle=tt,ve.fill(je)}function Fe(je,tt,He,at){let lt=new Path2D;return lt.arc(je,tt,He,0,2*r),ke(lt,at),lt}function Le(je,tt,...He){let at=ve.createLinearGradient(0,je,0,tt);return He.forEach((lt,Vt)=>at.addColorStop(Vt/(He.length-1),lt)),at}function Xe(je=0,tt=0){ve.shadowColor="#04152973",ve.shadowBlur=je*oe,ve.shadowOffsetY=tt*oe}let Je=[],ht;if(R){let tt=function(He,at,lt){let Vt=(de?3.15:3.9)*(lt?1:.69),bt=jc(He)+1,Dt=jc(at),_t=[];function Zt(){if(_t.length<2){_t.length=0;return}for(let Kt=0;Kt<_t.length;Kt++){let Ft=_t[Kt],Mn=_t[Kt-1]||Ft,on=_t[Kt+1]||Ft,ri=Math.atan2(on.y-Mn.y,on.x-Mn.x);Ft.nx=-Math.sin(ri),Ft.ny=Math.cos(ri)}let nn=(Kt,Ft)=>{let Mn=new Path2D;for(let on of _t)Mn.lineTo(on.x+on.nx*on.k*Kt,on.y+on.ny*on.k*Kt);for(let on=_t.length-1;on>=0;on--){let ri=_t[on];Mn.lineTo(ri.x-ri.nx*ri.k*Kt,ri.y-ri.ny*ri.k*Kt)}Mn.closePath(),ke(Mn,Ft)};nn(Vt+2.25,"#05183b96"),nn(Vt+1.32,lt?"#f2fbff":"#e5f2ffcd"),nn(Vt,lt?Le(ht.y-W*.28,ht.y+W*.26,"#51cbff","#1774ff","#1553e8"):"#6387a9"),_t.length=0}let Ga=(nn,Kt)=>{let Ft=je(nn),Mn=n((B-Math.abs(Kt-P))/(B*.42),0,1);Ft.k*=Mn*Mn*(3-2*Mn);let on=_t[_t.length-1];(!on||Math.hypot(Ft.x-on.x,Ft.y-on.y)>.15)&&_t.push(Ft)},yi,tn,Jn=-yn.near,si=(nn,Kt)=>{let Ft=nn.clone().applyMatrix4(yn.matrixWorldInverse);if(yi&&Ft.z<Jn!=yi.z<Jn){let Mn=(Jn-yi.z)/(Ft.z-yi.z);Ga(yi.lerp(Ft,Mn),s(tn,Kt,Mn)),Ft.z>=Jn&&Zt()}yi=Ft,tn=Kt,Ft.z<Jn&&Ga(Ft.clone(),Kt)};si(xs(He),He);for(let nn=bt;nn<=Dt;nn++)si(Zi[nn].world,Zi[nn].mi);si(xs(at),at),Zt()};Zi??=Ih(),ht=ms(xs(P));let je=He=>{let at=-He.z;He.applyMatrix4(yn.projectionMatrix),He.x=(He.x+1)*Q/2,He.y=(1-He.y)*W/2;let lt=n(Ct.dist/at,.038,2.7);return{x:He.x,y:He.y,k:Math.pow(lt,.78)}};P>0&&tt(Math.max(0,P-B),P,!1),P<26.21875&&tt(P,Math.min(26.21875,P+B),!0),ve.globalCompositeOperation="destination-in",ve.fillStyle=Le(ht.y-W*.37,ht.y-W*.015,"#0000","#0007","#000f","#000f"),ve.fillRect(0,0,Q,W),ve.globalCompositeOperation="source-over",Je.push([ht.x,ht.y,25,25])}else{let je=de?3.6:4.35;if(N==="section"){let[He,at]=F,lt=ms(be(He)),Vt=ms(be(at));ce=!1;let bt=({x:Dt,y:_t,z:Zt})=>{if(Zt<=-1||Zt>=1){ce=!1;return}ce?K.lineTo(Dt,_t):K.moveTo(Dt,_t),ce=!0};bt(lt);for(let Dt=Ae(He)+1;Dt<=Ae(at);Dt++)bt(me[Dt]);bt(Vt),Me(Z,"#132d47a0",je+1.4),Me(Z,"#e2eeffc9",je-.8)}let tt=N==="section"?K:Z;Xe(4,1.5),Me(tt,"#082863c0",je+3.8),Xe(),Me(tt,"#f7fcff",je+2.5),Me(tt,"#176df6",je)}let kt=document.querySelector("footer").getBoundingClientRect().top,Pt=i("tools").getBoundingClientRect();function kn(je,tt,He=!1){if(R&&Math.abs(je-P)>B*.85)return;let{x:at,y:lt,z:Vt}=ms(R?xs(je):be(je));if(Vt>=1||Vt<=-1||lt>kt+10)return;let bt=He?je===0?32:36:12;if(at<0||at>Q||lt<0)return;let Dt,_t,Zt=1/0,Ga=He?R?[[0,-48]]:[[0,-30],[0,30],[44,-23],[-44,-23],[44,23],[-44,23]]:[[0,0]];for(let[tn,Jn]of Ga){let si=at+tn,nn=lt+Jn;if(si<bt+3||si>Q-bt-3||nn<75||nn>kt-15||nn<Pt.bottom+16&&nn>Pt.top-16&&si>=Pt.left-bt-4&&si<=Pt.right+bt+4||Je.some(([Ft,Mn,on,ri])=>Math.abs(Ft-si)<on+bt+6&&Math.abs(Mn-nn)<ri+17))continue;let Kt=0;if(He&&!R)for(let Ft of me)Ft.z<1&&Ft.z>-1&&Math.abs(Ft.x-si)<bt+6&&Math.abs(Ft.y-nn)<19&&Kt++;if(Kt<Zt&&(Zt=Kt,Dt=si,_t=nn),Kt===0)break}if(!isFinite(Zt))return;if(Je.push([Dt,_t,bt,12]),ve.save(),ve.translate(Dt,_t),He){let tn=new Path2D;tn.moveTo(0,0),tn.lineTo(at-Dt,lt-_t),Me(tn,"#14213ace",3.8),Me(tn,"#fff",2),(!R||Math.hypot(ht.x-at,ht.y-lt)>20)&&Fe(at-Dt,lt-_t,4,"white")}let yi=new Path2D;if(yi.roundRect(-bt,-12,2*bt,24,He?8:12),Xe(5,2),ke(yi,Le(-12,12,"#28333e","#111922")),Xe(),Me(yi,"#ffffffdf",1.35),He)if(je===0){let tn=new Path2D;tn.moveTo(-22,-5),tn.lineTo(-14,0),tn.lineTo(-22,5),tn.closePath(),ke(tn,"#73c4ff")}else{ve.fillStyle="#fff";for(let tn=0;tn<4;tn++)for(let Jn=0;Jn<3;Jn++)(tn+Jn)%2===0&&ve.fillRect(-26+tn*3,-4.5+Jn*3,3,3)}ve.fillStyle="white",ve.textAlign="center",ve.textBaseline="middle",ve.font=He?"650 12px system-ui, sans-serif":"650 11px system-ui, sans-serif",ve.fillText(tt,He?8:0,.35),ve.restore()}if(kn(0,"Start",!0),kn(26.21875,"Finish",!0),N==="overview")for(let je of[5,15,20,10,25])kn(je,je);else for(let je=1;je<=26;je++)(R||je>=F[0]&&je<=F[1])&&kn(je,je);if(R&&ht.z<1&&ht.z>-1){let je=ms(xs(P-.0018)),tt=ms(xs(P+.0035));ve.save(),ve.translate(ht.x,ht.y);let He=de?.93:1;ve.scale(He,He),Fe(0,0,24,"#126fff35"),Xe(6,2.5),Fe(0,0,16.1,Le(-16,16,"#ffffff","#ebf4ff")),Xe();let at=ve.createRadialGradient(-4,-11,1,0,2,16);at.addColorStop(0,"#55b6ff"),at.addColorStop(.65,"#1780ff"),at.addColorStop(1,"#0754e0"),Fe(0,0,13.35,at),ve.rotate(Math.atan2(tt.y-je.y,tt.x-je.x)+r/2);let lt=new Path2D("M -.9 -8.1 Q 0 -9.9 .9 -8.1 L 7.25 5.7 Q 7.85 7.2 6.3 6.65 L .75 4.05 Q 0 3.75 -.75 4.05 L -6.3 6.65 Q -7.85 7.2 -7.25 5.7 Z");ke(lt,"#fff"),ve.restore()}ve.restore(),i("north").firstChild.style.transform="rotate("+-Ct.yaw+"rad)"}let Ph=0,Xs=0,Dh=0,gs=0;function Ed(R,B,Z,K){let ce=0,Me=(R.x+16.16)*1e3,ke=(R.z+16.16)*1e3;for(let Fe of[0,.17,.33,.5,.71]){let Le=s(Me,(B.x+16.16)*1e3,Fe),Xe=s(ke,(B.z+16.16)*1e3,Fe),Je=$(Le,Xe)+.0055*(1-Fe);ce=Math.max(ce,(Je-s(R.y,B.y,Fe))/(1-Fe))}for(let Fe of[-1,0,1])for(let Le of[-1,0,1]){let Xe=ds.get(Math.floor(Me/I)+Fe+":"+(Math.floor(ke/I)+Le));if(Xe)for(let Je of Xe.b){if(!Je.extent){let lt=1/0,Vt=-1/0,bt=1/0,Dt=-1/0,_t=0;for(let Zt=1;Zt<Je.length;Zt+=2)lt=Math.min(lt,Je[Zt]),Vt=Math.max(Vt,Je[Zt]),bt=Math.min(bt,Je[Zt+1]),Dt=Math.max(Dt,Je[Zt+1]),_t+=$(Je[Zt],Je[Zt+1]);Je.extent=[lt,Vt,bt,Dt,_t*2/(Je.length-1)+Je[0]*.001075+.004]}let[ht,kt,Pt,kn,je]=Je.extent;if(je<R.y)continue;let tt=Math.max(0,ht-Me,Me-kt),He=Math.max(0,Pt-ke,ke-kn),at=1-di.smoothstep(Math.sqrt(tt*tt+He*He),1,24);ce=Math.max(ce,(je-R.y)*at)}}return gs=K?ce:s(gs,ce,1-Math.exp(-Z*(ce>gs?15:5))),R.y+=gs,Math.abs(gs-ce)}function Lh(R){requestAnimationFrame(Lh);let B=Math.min(.05,(R-Ph)/1e3);if(Ph=R,U&&Md(B),!jt||!U&&!X)return;let Z=Nt;U&&Xs>0?Xs-=B:U&&i("loading").hidden&&(P=Math.min(en,P+B*26.21875/600*Number(i("speed").value)),P>=en&&Yi(),Xc());let K=N==="fly",ce={...Nt,yaw:Nt.yaw+ni,pitch:n(Nt.pitch+At,.185,1.55),dist:Nt.dist*Jt,ox:0,oy:Oe+(K?yt?.108:.16:0)},Me=!Ct;Ct||(Ct={...ce,center:ce.center.clone()});let ke=1-Math.exp(-B*7);K&&Xs<=0?Ct.center.copy(ce.center):Ct.center.lerp(ce.center,ke),!Me&&K&&Xs<=0&&Z!==Nt&&(Ct.yaw+=xn(Nt.yaw-Z.yaw),Ct.pitch+=ce.pitch-n(Z.pitch+At,.185,1.55),Ct.dist+=(Nt.dist-Z.dist)*Jt),Ct.yaw+=xn(ce.yaw-Ct.yaw)*ke;let Fe=Ct.center.distanceTo(ce.center)+Math.abs(xn(ce.yaw-Ct.yaw));for(let Pt of["pitch","dist","ox","oy"])Ct[Pt]=s(Ct[Pt],ce[Pt],ke),Fe+=Math.abs(ce[Pt]-Ct[Pt]);let{yaw:Le,pitch:Xe,dist:Je,center:ht}=Ct;yn.position.setFromSphericalCoords(Je,r/2-Xe,Le).add(ht),K&&Je<.45?Fe+=Ed(yn.position,ht,B,Me):gs=0,yn.lookAt(ht),yn.updateMatrixWorld(),yn.projectionMatrix.elements[8]=-Ct.ox,yn.projectionMatrix.elements[9]=Ct.oy,$t.fog.near=Je*.66,$t.fog.far=Je*2.7+1.71,Wc();let kt=Ht(ht,Je);if(kt&&!i("loading").hidden){X=!0;return}Ba(Je),Ad(),(qe!==P&&(!U||R-Dh>45)||D!==N+U+v+k||A)&&(Dh=R,j(),qe=P,D=N+U+v+k,A=!1),X=kt||Fe>25e-6,!kt&&!i("loading").hidden&&(i("loading").hidden=!0)}document.addEventListener("visibilitychange",()=>{document.hidden&&Yi()}),window.onresize=wh,ue(),wh(),new ResizeObserver(()=>{jt&&ps()}).observe(document.querySelector("footer")),Promise.all([...f.map(Rn),Vs,d]).then(()=>{f=null,Na(),Ke(),Ba.relief(fs,Tt),Tt.clear(),jt=!0,Zi=Ih(),ii=Nf(26.21875,xs,T,y,$);let R=Number(new URLSearchParams(location.hash.slice(1)).get("mi")??0);Ws(isFinite(R)?R:26.013),requestAnimationFrame(Lh)}).catch(()=>{i("loading").textContent="Terrain could not load. Reload to retry."})})().catch(i=>{let e=document.getElementById("loading");e&&(e.hidden=!1,e.textContent="Map unavailable. Reload to retry."),console.error(i)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
