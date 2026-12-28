function launchDollLine(){
(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Tm=0,Bf=1,Am=2;var kf=1,Em=2,ns=3,Mn=0,Cn=1,rn=2,Es=0,br=1,In=2,zf=3,Vf=4,Rm=5,js=100,Cm=101,Im=102,Pm=103,Lm=104,Dm=200,Nm=201,Um=202,Fm=203,Nl=204,Ul=205,Om=206,Bm=207,km=208,zm=209,Vm=210,Hm=211,Gm=212,Wm=213,Xm=214,rh=0,oh=1,ah=2,Sr=3,ch=4,lh=5,hh=6,uh=7,fh=0,qm=1,Ym=2,Rs=0,Km=1,Zm=2,jm=3,Jm=4,$m=5,Qm=6,e0=7,wf="attached",t0="detached",Hf=300,Gr=301,Wr=302,dh=303,ph=304,Mc=306,ji=1e3,Ki=1001,Do=1002,Tn=1003,mh=1004;var Xr=1005;var An=1006,qo=1007;var Ui=1008;var ci=1009,Gf=1010,Wf=1011,Yo=1012,gh=1013,tr=1014,bi=1015,nr=1016,xh=1017,yh=1018,Ko=1020,Xf=35902,qf=35899,Yf=1021,Kf=1022,li=1023,No=1026,Zo=1027,jo=1028,_h=1029,Zf=1030,vh=1031;var Mh=1033,bc=33776,Sc=33777,wc=33778,Tc=33779,bh=35840,Sh=35841,wh=35842,Th=35843,Ah=36196,Eh=37492,Rh=37496,Ch=37808,Ih=37809,Ph=37810,Lh=37811,Dh=37812,Nh=37813,Uh=37814,Fh=37815,Oh=37816,Bh=37817,kh=37818,zh=37819,Vh=37820,Hh=37821,Gh=36492,Wh=36494,Xh=36495,qh=36283,Yh=36284,Kh=36285,Zh=36286;var wr=2300,Tr=2301,Dl=2302,Tf=2400,Af=2401,Ef=2402,n0=2500;var jf=0,Ac=1,Jo=2,i0=3200,s0=3201;var jh=0,r0=1,Cs="",Xt="srgb",En="srgb-linear",ka="linear",Nt="srgb";var vr=7680;var Rf=519,o0=512,a0=513,c0=514,Jf=515,l0=516,h0=517,u0=518,f0=519,Fl=35044,Ec=35048;var $f="300 es",Di=2e3,za=2001;var vs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Op=1234567,Ua=Math.PI/180,Ar=180/Math.PI;function vi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Nn[i&255]+Nn[i>>8&255]+Nn[i>>16&255]+Nn[i>>24&255]+"-"+Nn[e&255]+Nn[e>>8&255]+"-"+Nn[e>>16&15|64]+Nn[e>>24&255]+"-"+Nn[t&63|128]+Nn[t>>8&255]+"-"+Nn[t>>16&255]+Nn[t>>24&255]+Nn[n&255]+Nn[n>>8&255]+Nn[n>>16&255]+Nn[n>>24&255]).toLowerCase()}function xt(i,e,t){return Math.max(e,Math.min(t,i))}function Qf(i,e){return(i%e+e)%e}function ix(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function sx(i,e,t){return i!==e?(t-i)/(e-i):0}function Fa(i,e,t){return(1-t)*i+t*e}function rx(i,e,t,n){return Fa(i,e,1-Math.exp(-t*n))}function ox(i,e=1){return e-Math.abs(Qf(i,e*2)-e)}function ax(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function cx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function lx(i,e){return i+Math.floor(Math.random()*(e-i+1))}function hx(i,e){return i+Math.random()*(e-i)}function ux(i){return i*(.5-Math.random())}function fx(i){i!==void 0&&(Op=i);let e=Op+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function dx(i){return i*Ua}function px(i){return i*Ar}function mx(i){return(i&i-1)===0&&i!==0}function gx(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function xx(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function yx(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*p,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*p,a*c);break;case"ZYZ":i.set(l*p,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Pi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Dt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var $o={DEG2RAD:Ua,RAD2DEG:Ar,generateUUID:vi,clamp:xt,euclideanModulo:Qf,mapLinear:ix,inverseLerp:sx,lerp:Fa,damp:rx,pingpong:ox,smoothstep:ax,smootherstep:cx,randInt:lx,randFloat:hx,randFloatSpread:ux,seededRandom:fx,degToRad:dx,radToDeg:px,isPowerOfTwo:mx,ceilPowerOfTwo:gx,floorPowerOfTwo:xx,setQuaternionFromProperEuler:yx,normalize:Dt,denormalize:Pi},me=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(xt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Rt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=p,e[t+3]=x;return}if(u!==x||l!==f||c!==d||h!==p){let g=1-a,m=l*f+c*d+h*p+u*x,v=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let b=Math.sqrt(_),w=Math.atan2(b,m*v);g=Math.sin(g*w)/b,a=Math.sin(a*w)/b}let y=a*v;if(l=l*g+f*y,c=c*g+d*y,h=h*g+p*y,u=u*g+x*y,g===1-a){let b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+h*u+l*d-c*f,e[t+1]=l*p+h*f+c*u-a*d,e[t+2]=c*p+h*d+a*f-l*u,e[t+3]=h*p-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(xt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Bp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Bp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return qu.copy(this).projectOnVector(e),this.sub(qu)}reflect(e){return this.sub(qu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(xt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},qu=new P,Bp=new Rt,pt=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],x=s[0],g=s[3],m=s[6],v=s[1],_=s[4],y=s[7],b=s[2],w=s[5],A=s[8];return r[0]=o*x+a*v+l*b,r[3]=o*g+a*_+l*w,r[6]=o*m+a*y+l*A,r[1]=c*x+h*v+u*b,r[4]=c*g+h*_+u*w,r[7]=c*m+h*y+u*A,r[2]=f*x+d*v+p*b,r[5]=f*g+d*_+p*w,r[8]=f*m+d*y+p*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,p=t*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=u*x,e[1]=(s*c-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=f*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Yu.makeScale(e,t)),this}rotate(e){return this.premultiply(Yu.makeRotation(-e)),this}translate(e,t){return this.premultiply(Yu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Yu=new pt;function ed(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Uo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function d0(){let i=Uo("canvas");return i.style.display="block",i}var kp={};function Fo(i){i in kp||(kp[i]=!0,console.warn(i))}function p0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var zp=new pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vp=new pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _x(){let i={enabled:!0,workingColorSpace:En,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Nt&&(s.r=_s(s.r),s.g=_s(s.g),s.b=_s(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Nt&&(s.r=Lo(s.r),s.g=Lo(s.g),s.b=Lo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Cs?ka:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Fo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Fo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[En]:{primaries:e,whitePoint:n,transfer:ka,toXYZ:zp,fromXYZ:Vp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Xt},outputColorSpaceConfig:{drawingBufferColorSpace:Xt}},[Xt]:{primaries:e,whitePoint:n,transfer:Nt,toXYZ:zp,fromXYZ:Vp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Xt}}}),i}var St=_x();function _s(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Lo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var po,Ol=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{po===void 0&&(po=Uo("canvas")),po.width=e.width,po.height=e.height;let s=po.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=po}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Uo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=_s(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(_s(t[n]/255)*255):t[n]=_s(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},vx=0,Oo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:vx++}),this.uuid=vi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ku(s[o].image)):r.push(Ku(s[o]))}else r=Ku(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ku(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ol.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Mx=0,Zu=new P,dn=class i extends vs{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ki,s=Ki,r=An,o=Ui,a=li,l=ci,c=i.DEFAULT_ANISOTROPY,h=Cs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mx++}),this.uuid=vi(),this.name="",this.source=new Oo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Zu).x}get height(){return this.source.getSize(Zu).y}get depth(){return this.source.getSize(Zu).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Hf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ji:e.x=e.x-Math.floor(e.x);break;case Ki:e.x=e.x<0?0:1;break;case Do:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ji:e.y=e.y-Math.floor(e.y);break;case Ki:e.y=e.y<0?0:1;break;case Do:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=Hf;dn.DEFAULT_ANISOTROPY=1;var lt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,y=(d+1)/2,b=(m+1)/2,w=(h+f)/4,A=(u+x)/4,T=(p+g)/4;return _>y&&_>b?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=w/n,r=A/n):y>b?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=w/s,r=T/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=A/r,s=T/r),this.set(n,s,r,t),this}let v=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this.w=xt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this.w=xt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Bl=class extends vs{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new dn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:An,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Oo(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kn=class extends Bl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Va=class extends dn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var kl=class extends dn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ri=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ri.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ri.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ri.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ri):Ri.fromBufferAttribute(r,o),Ri.applyMatrix4(e.matrixWorld),this.expandByPoint(Ri);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),il.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),il.copy(n.boundingBox)),il.applyMatrix4(e.matrixWorld),this.union(il)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ri),Ri.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Sa),sl.subVectors(this.max,Sa),mo.subVectors(e.a,Sa),go.subVectors(e.b,Sa),xo.subVectors(e.c,Sa),Ws.subVectors(go,mo),Xs.subVectors(xo,go),gr.subVectors(mo,xo);let t=[0,-Ws.z,Ws.y,0,-Xs.z,Xs.y,0,-gr.z,gr.y,Ws.z,0,-Ws.x,Xs.z,0,-Xs.x,gr.z,0,-gr.x,-Ws.y,Ws.x,0,-Xs.y,Xs.x,0,-gr.y,gr.x,0];return!ju(t,mo,go,xo,sl)||(t=[1,0,0,0,1,0,0,0,1],!ju(t,mo,go,xo,sl))?!1:(rl.crossVectors(Ws,Xs),t=[rl.x,rl.y,rl.z],ju(t,mo,go,xo,sl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ri).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ri).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ds[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ds[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ds[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ds[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ds[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ds[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ds[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ds[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ds),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ds=[new P,new P,new P,new P,new P,new P,new P,new P],Ri=new P,il=new ri,mo=new P,go=new P,xo=new P,Ws=new P,Xs=new P,gr=new P,Sa=new P,sl=new P,rl=new P,xr=new P;function ju(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){xr.fromArray(i,r);let a=s.x*Math.abs(xr.x)+s.y*Math.abs(xr.y)+s.z*Math.abs(xr.z),l=e.dot(xr),c=t.dot(xr),h=n.dot(xr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var bx=new ri,wa=new P,Ju=new P,Fn=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):bx.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wa.subVectors(e,this.center);let t=wa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(wa,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ju.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wa.copy(e.center).add(Ju)),this.expandByPoint(wa.copy(e.center).sub(Ju))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ps=new P,$u=new P,ol=new P,qs=new P,Qu=new P,al=new P,ef=new P,Er=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ps)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ps.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ps.copy(this.origin).addScaledVector(this.direction,t),ps.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){$u.copy(e).add(t).multiplyScalar(.5),ol.copy(t).sub(e).normalize(),qs.copy(this.origin).sub($u);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ol),a=qs.dot(this.direction),l=-qs.dot(ol),c=qs.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*l-a,f=o*a-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy($u).addScaledVector(ol,f),d}intersectSphere(e,t){ps.subVectors(e.center,this.origin);let n=ps.dot(this.direction),s=ps.dot(ps)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ps)!==null}intersectTriangle(e,t,n,s,r){Qu.subVectors(t,e),al.subVectors(n,e),ef.crossVectors(Qu,al);let o=this.direction.dot(ef),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;qs.subVectors(this.origin,e);let l=a*this.direction.dot(al.crossVectors(qs,al));if(l<0)return null;let c=a*this.direction.dot(Qu.cross(qs));if(c<0||l+c>o)return null;let h=-a*qs.dot(ef);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},st=class i{constructor(e,t,n,s,r,o,a,l,c,h,u,f,d,p,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,f,d,p,x,g)}set(e,t,n,s,r,o,a,l,c,h,u,f,d,p,x,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/yo.setFromMatrixColumn(e,0).length(),r=1/yo.setFromMatrixColumn(e,1).length(),o=1/yo.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,p=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+p*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,p=c*h,x=c*u;t[0]=f+x*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-p,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,p=c*h,x=c*u;t[0]=f-x*a,t[4]=-o*u,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,p=a*h,x=a*u;t[0]=l*h,t[4]=p*c-d,t[8]=f*c+x,t[1]=l*u,t[5]=x*c+f,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,p=a*l,x=a*c;t[0]=l*h,t[4]=x-f*u,t[8]=p*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+p,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*l,d=o*c,p=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-p,t[2]=p*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Sx,e,wx)}lookAt(e,t,n){let s=this.elements;return ni.subVectors(e,t),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),Ys.crossVectors(n,ni),Ys.lengthSq()===0&&(Math.abs(n.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),Ys.crossVectors(n,ni)),Ys.normalize(),cl.crossVectors(ni,Ys),s[0]=Ys.x,s[4]=cl.x,s[8]=ni.x,s[1]=Ys.y,s[5]=cl.y,s[9]=ni.y,s[2]=Ys.z,s[6]=cl.z,s[10]=ni.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],x=n[6],g=n[10],m=n[14],v=n[3],_=n[7],y=n[11],b=n[15],w=s[0],A=s[4],T=s[8],S=s[12],M=s[1],L=s[5],O=s[9],z=s[13],Y=s[2],K=s[6],F=s[10],q=s[14],B=s[3],J=s[7],X=s[11],ie=s[15];return r[0]=o*w+a*M+l*Y+c*B,r[4]=o*A+a*L+l*K+c*J,r[8]=o*T+a*O+l*F+c*X,r[12]=o*S+a*z+l*q+c*ie,r[1]=h*w+u*M+f*Y+d*B,r[5]=h*A+u*L+f*K+d*J,r[9]=h*T+u*O+f*F+d*X,r[13]=h*S+u*z+f*q+d*ie,r[2]=p*w+x*M+g*Y+m*B,r[6]=p*A+x*L+g*K+m*J,r[10]=p*T+x*O+g*F+m*X,r[14]=p*S+x*z+g*q+m*ie,r[3]=v*w+_*M+y*Y+b*B,r[7]=v*A+_*L+y*K+b*J,r[11]=v*T+_*O+y*F+b*X,r[15]=v*S+_*z+y*q+b*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],p=e[3],x=e[7],g=e[11],m=e[15];return p*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*d-n*l*d)+x*(+t*l*d-t*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+g*(+t*c*u-t*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+m*(-s*a*h-t*l*u+t*a*f+s*o*u-n*o*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],p=e[12],x=e[13],g=e[14],m=e[15],v=u*g*c-x*f*c+x*l*d-a*g*d-u*l*m+a*f*m,_=p*f*c-h*g*c-p*l*d+o*g*d+h*l*m-o*f*m,y=h*x*c-p*u*c+p*a*d-o*x*d-h*a*m+o*u*m,b=p*u*l-h*x*l-p*a*f+o*x*f+h*a*g-o*u*g,w=t*v+n*_+s*y+r*b;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/w;return e[0]=v*A,e[1]=(x*f*r-u*g*r-x*s*d+n*g*d+u*s*m-n*f*m)*A,e[2]=(a*g*r-x*l*r+x*s*c-n*g*c-a*s*m+n*l*m)*A,e[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*d-n*l*d)*A,e[4]=_*A,e[5]=(h*g*r-p*f*r+p*s*d-t*g*d-h*s*m+t*f*m)*A,e[6]=(p*l*r-o*g*r-p*s*c+t*g*c+o*s*m-t*l*m)*A,e[7]=(o*f*r-h*l*r+h*s*c-t*f*c-o*s*d+t*l*d)*A,e[8]=y*A,e[9]=(p*u*r-h*x*r-p*n*d+t*x*d+h*n*m-t*u*m)*A,e[10]=(o*x*r-p*a*r+p*n*c-t*x*c-o*n*m+t*a*m)*A,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*d-t*a*d)*A,e[12]=b*A,e[13]=(h*x*s-p*u*s+p*n*f-t*x*f-h*n*g+t*u*g)*A,e[14]=(p*a*s-o*x*s-p*n*l+t*x*l+o*n*g-t*a*g)*A,e[15]=(o*u*s-h*a*s+h*n*l-t*u*l-o*n*f+t*a*f)*A,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,p=r*u,x=o*h,g=o*u,m=a*u,v=l*c,_=l*h,y=l*u,b=n.x,w=n.y,A=n.z;return s[0]=(1-(x+m))*b,s[1]=(d+y)*b,s[2]=(p-_)*b,s[3]=0,s[4]=(d-y)*w,s[5]=(1-(f+m))*w,s[6]=(g+v)*w,s[7]=0,s[8]=(p+_)*A,s[9]=(g-v)*A,s[10]=(1-(f+x))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=yo.set(s[0],s[1],s[2]).length(),o=yo.set(s[4],s[5],s[6]).length(),a=yo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Ci.copy(this);let c=1/r,h=1/o,u=1/a;return Ci.elements[0]*=c,Ci.elements[1]*=c,Ci.elements[2]*=c,Ci.elements[4]*=h,Ci.elements[5]*=h,Ci.elements[6]*=h,Ci.elements[8]*=u,Ci.elements[9]*=u,Ci.elements[10]*=u,t.setFromRotationMatrix(Ci),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Di,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===Di)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===za)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Di,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===Di)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===za)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},yo=new P,Ci=new st,Sx=new P(0,0,0),wx=new P(1,1,1),Ys=new P,cl=new P,ni=new P,Hp=new st,Gp=new Rt,Zn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(xt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-xt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Hp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Gp.setFromEuler(this),this.setFromQuaternion(Gp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zn.DEFAULT_ORDER="XYZ";var Ha=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Tx=0,Wp=new P,_o=new Rt,ms=new st,ll=new P,Ta=new P,Ax=new P,Ex=new Rt,Xp=new P(1,0,0),qp=new P(0,1,0),Yp=new P(0,0,1),Kp={type:"added"},Rx={type:"removed"},vo={type:"childadded",child:null},tf={type:"childremoved",child:null},Ut=class i extends vs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tx++}),this.uuid=vi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new P,t=new Zn,n=new Rt,s=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new st},normalMatrix:{value:new pt}}),this.matrix=new st,this.matrixWorld=new st,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ha,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _o.setFromAxisAngle(e,t),this.quaternion.multiply(_o),this}rotateOnWorldAxis(e,t){return _o.setFromAxisAngle(e,t),this.quaternion.premultiply(_o),this}rotateX(e){return this.rotateOnAxis(Xp,e)}rotateY(e){return this.rotateOnAxis(qp,e)}rotateZ(e){return this.rotateOnAxis(Yp,e)}translateOnAxis(e,t){return Wp.copy(e).applyQuaternion(this.quaternion),this.position.add(Wp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Xp,e)}translateY(e){return this.translateOnAxis(qp,e)}translateZ(e){return this.translateOnAxis(Yp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ms.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ll.copy(e):ll.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ta.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ms.lookAt(Ta,ll,this.up):ms.lookAt(ll,Ta,this.up),this.quaternion.setFromRotationMatrix(ms),s&&(ms.extractRotation(s.matrixWorld),_o.setFromRotationMatrix(ms),this.quaternion.premultiply(_o.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Kp),vo.child=e,this.dispatchEvent(vo),vo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Rx),tf.child=e,this.dispatchEvent(tf),tf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ms.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ms.multiply(e.parent.matrixWorld)),e.applyMatrix4(ms),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Kp),vo.child=e,this.dispatchEvent(vo),vo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ta,e,Ax),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ta,Ex,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Ut.DEFAULT_UP=new P(0,1,0);Ut.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ii=new P,gs=new P,nf=new P,xs=new P,Mo=new P,bo=new P,Zp=new P,sf=new P,rf=new P,of=new P,af=new lt,cf=new lt,lf=new lt,Li=class i{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ii.subVectors(e,t),s.cross(Ii);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ii.subVectors(s,t),gs.subVectors(n,t),nf.subVectors(e,t);let o=Ii.dot(Ii),a=Ii.dot(gs),l=Ii.dot(nf),c=gs.dot(gs),h=gs.dot(nf),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,xs)===null?!1:xs.x>=0&&xs.y>=0&&xs.x+xs.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,xs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,xs.x),l.addScaledVector(o,xs.y),l.addScaledVector(a,xs.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return af.setScalar(0),cf.setScalar(0),lf.setScalar(0),af.fromBufferAttribute(e,t),cf.fromBufferAttribute(e,n),lf.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(af,r.x),o.addScaledVector(cf,r.y),o.addScaledVector(lf,r.z),o}static isFrontFacing(e,t,n,s){return Ii.subVectors(n,t),gs.subVectors(e,t),Ii.cross(gs).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ii.subVectors(this.c,this.b),gs.subVectors(this.a,this.b),Ii.cross(gs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Mo.subVectors(s,n),bo.subVectors(r,n),sf.subVectors(e,n);let l=Mo.dot(sf),c=bo.dot(sf);if(l<=0&&c<=0)return t.copy(n);rf.subVectors(e,s);let h=Mo.dot(rf),u=bo.dot(rf);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Mo,o);of.subVectors(e,r);let d=Mo.dot(of),p=bo.dot(of);if(p>=0&&d<=p)return t.copy(r);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(bo,a);let g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return Zp.subVectors(r,s),a=(u-h)/(u-h+(d-p)),t.copy(s).addScaledVector(Zp,a);let m=1/(g+x+f);return o=x*m,a=f*m,t.copy(n).addScaledVector(Mo,o).addScaledVector(bo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},m0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ks={h:0,s:0,l:0},hl={h:0,s:0,l:0};function hf(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var We=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,St.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=St.workingColorSpace){return this.r=e,this.g=t,this.b=n,St.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=St.workingColorSpace){if(e=Qf(e,1),t=xt(t,0,1),n=xt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=hf(o,r,e+1/3),this.g=hf(o,r,e),this.b=hf(o,r,e-1/3)}return St.colorSpaceToWorking(this,s),this}setStyle(e,t=Xt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xt){let n=m0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_s(e.r),this.g=_s(e.g),this.b=_s(e.b),this}copyLinearToSRGB(e){return this.r=Lo(e.r),this.g=Lo(e.g),this.b=Lo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xt){return St.workingToColorSpace(Un.copy(this),e),Math.round(xt(Un.r*255,0,255))*65536+Math.round(xt(Un.g*255,0,255))*256+Math.round(xt(Un.b*255,0,255))}getHexString(e=Xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=St.workingColorSpace){St.workingToColorSpace(Un.copy(this),t);let n=Un.r,s=Un.g,r=Un.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=St.workingColorSpace){return St.workingToColorSpace(Un.copy(this),t),e.r=Un.r,e.g=Un.g,e.b=Un.b,e}getStyle(e=Xt){St.workingToColorSpace(Un.copy(this),e);let t=Un.r,n=Un.g,s=Un.b;return e!==Xt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ks),this.setHSL(Ks.h+e,Ks.s+t,Ks.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ks),e.getHSL(hl);let n=Fa(Ks.h,hl.h,t),s=Fa(Ks.s,hl.s,t),r=Fa(Ks.l,hl.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Un=new We;We.NAMES=m0;var Cx=0,On=class extends vs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cx++}),this.uuid=vi(),this.name="",this.type="Material",this.blending=br,this.side=Mn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nl,this.blendDst=Ul,this.blendEquation=js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=Sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vr,this.stencilZFail=vr,this.stencilZPass=vr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==br&&(n.blending=this.blending),this.side!==Mn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Nl&&(n.blendSrc=this.blendSrc),this.blendDst!==Ul&&(n.blendDst=this.blendDst),this.blendEquation!==js&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Sr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Rf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==vr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==vr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==vr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},It=class extends On{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=fh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var hn=new P,ul=new me,Ix=0,Tt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ix++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Fl,this.updateRanges=[],this.gpuType=bi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ul.fromBufferAttribute(this,t),ul.applyMatrix3(e),this.setXY(t,ul.x,ul.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix3(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix4(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyNormalMatrix(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.transformDirection(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Pi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Dt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Pi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Pi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Pi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Pi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array),s=Dt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array),s=Dt(s,this.array),r=Dt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Fl&&(e.usage=this.usage),e}};var Rr=class extends Tt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ga=class extends Tt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ft=class extends Tt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Px=0,yi=new st,uf=new Ut,So=new P,ii=new ri,Aa=new ri,vn=new P,Pt=class i extends vs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Px++}),this.uuid=vi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ed(e)?Ga:Rr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new pt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return yi.makeRotationFromQuaternion(e),this.applyMatrix4(yi),this}rotateX(e){return yi.makeRotationX(e),this.applyMatrix4(yi),this}rotateY(e){return yi.makeRotationY(e),this.applyMatrix4(yi),this}rotateZ(e){return yi.makeRotationZ(e),this.applyMatrix4(yi),this}translate(e,t,n){return yi.makeTranslation(e,t,n),this.applyMatrix4(yi),this}scale(e,t,n){return yi.makeScale(e,t,n),this.applyMatrix4(yi),this}lookAt(e){return uf.lookAt(e),uf.updateMatrix(),this.applyMatrix4(uf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(So).negate(),this.translate(So.x,So.y,So.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ft(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ii.setFromBufferAttribute(r),this.morphTargetsRelative?(vn.addVectors(this.boundingBox.min,ii.min),this.boundingBox.expandByPoint(vn),vn.addVectors(this.boundingBox.max,ii.max),this.boundingBox.expandByPoint(vn)):(this.boundingBox.expandByPoint(ii.min),this.boundingBox.expandByPoint(ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(ii.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Aa.setFromBufferAttribute(a),this.morphTargetsRelative?(vn.addVectors(ii.min,Aa.min),ii.expandByPoint(vn),vn.addVectors(ii.max,Aa.max),ii.expandByPoint(vn)):(ii.expandByPoint(Aa.min),ii.expandByPoint(Aa.max))}ii.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)vn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(vn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)vn.fromBufferAttribute(a,c),l&&(So.fromBufferAttribute(e,c),vn.add(So)),s=Math.max(s,n.distanceToSquared(vn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Tt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let T=0;T<n.count;T++)a[T]=new P,l[T]=new P;let c=new P,h=new P,u=new P,f=new me,d=new me,p=new me,x=new P,g=new P;function m(T,S,M){c.fromBufferAttribute(n,T),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,M),f.fromBufferAttribute(r,T),d.fromBufferAttribute(r,S),p.fromBufferAttribute(r,M),h.sub(c),u.sub(c),d.sub(f),p.sub(f);let L=1/(d.x*p.y-p.x*d.y);isFinite(L)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(L),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(L),a[T].add(x),a[S].add(x),a[M].add(x),l[T].add(g),l[S].add(g),l[M].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let T=0,S=v.length;T<S;++T){let M=v[T],L=M.start,O=M.count;for(let z=L,Y=L+O;z<Y;z+=3)m(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let _=new P,y=new P,b=new P,w=new P;function A(T){b.fromBufferAttribute(s,T),w.copy(b);let S=a[T];_.copy(S),_.sub(b.multiplyScalar(b.dot(S))).normalize(),y.crossVectors(w,S);let L=y.dot(l[T])<0?-1:1;o.setXYZW(T,_.x,_.y,_.z,L)}for(let T=0,S=v.length;T<S;++T){let M=v[T],L=M.start,O=M.count;for(let z=L,Y=L+O;z<Y;z+=3)A(e.getX(z+0)),A(e.getX(z+1)),A(e.getX(z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Tt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new P,r=new P,o=new P,a=new P,l=new P,c=new P,h=new P,u=new P;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)vn.fromBufferAttribute(e,t),vn.normalize(),e.setXYZ(t,vn.x,vn.y,vn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let m=0;m<h;m++)f[p++]=c[d++]}return new Tt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},jp=new st,yr=new Er,fl=new Fn,Jp=new P,dl=new P,pl=new P,ml=new P,ff=new P,gl=new P,$p=new P,xl=new P,dt=class extends Ut{constructor(e=new Pt,t=new It){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){gl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(ff.fromBufferAttribute(u,e),o?gl.addScaledVector(ff,h):gl.addScaledVector(ff.sub(t),h))}t.add(gl)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fl.copy(n.boundingSphere),fl.applyMatrix4(r),yr.copy(e.ray).recast(e.near),!(fl.containsPoint(yr.origin)===!1&&(yr.intersectSphere(fl,Jp)===null||yr.origin.distanceToSquared(Jp)>(e.far-e.near)**2))&&(jp.copy(r).invert(),yr.copy(e.ray).applyMatrix4(jp),!(n.boundingBox!==null&&yr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,yr)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=o[g.materialIndex],v=Math.max(g.start,d.start),_=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let y=v,b=_;y<b;y+=3){let w=a.getX(y),A=a.getX(y+1),T=a.getX(y+2);s=yl(this,m,e,n,c,h,u,w,A,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let v=a.getX(g),_=a.getX(g+1),y=a.getX(g+2);s=yl(this,o,e,n,c,h,u,v,_,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=o[g.materialIndex],v=Math.max(g.start,d.start),_=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let y=v,b=_;y<b;y+=3){let w=y,A=y+1,T=y+2;s=yl(this,m,e,n,c,h,u,w,A,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let v=g,_=g+1,y=g+2;s=yl(this,o,e,n,c,h,u,v,_,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Lx(i,e,t,n,s,r,o,a){let l;if(e.side===Cn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Mn,a),l===null)return null;xl.copy(a),xl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(xl);return c<t.near||c>t.far?null:{distance:c,point:xl.clone(),object:i}}function yl(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,dl),i.getVertexPosition(l,pl),i.getVertexPosition(c,ml);let h=Lx(i,e,t,n,dl,pl,ml,$p);if(h){let u=new P;Li.getBarycoord($p,dl,pl,ml,u),s&&(h.uv=Li.getInterpolatedAttribute(s,a,l,c,u,new me)),r&&(h.uv1=Li.getInterpolatedAttribute(r,a,l,c,u,new me)),o&&(h.normal=Li.getInterpolatedAttribute(o,a,l,c,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new P,materialIndex:0};Li.getNormal(dl,pl,ml,f.normal),h.face=f,h.barycoord=u}return h}var Mi=class i extends Pt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ft(c,3)),this.setAttribute("normal",new ft(h,3)),this.setAttribute("uv",new ft(u,2));function p(x,g,m,v,_,y,b,w,A,T,S){let M=y/A,L=b/T,O=y/2,z=b/2,Y=w/2,K=A+1,F=T+1,q=0,B=0,J=new P;for(let X=0;X<F;X++){let ie=X*L-z;for(let Le=0;Le<K;Le++){let Ne=Le*M-O;J[x]=Ne*v,J[g]=ie*_,J[m]=Y,c.push(J.x,J.y,J.z),J[x]=0,J[g]=0,J[m]=w>0?1:-1,h.push(J.x,J.y,J.z),u.push(Le/A),u.push(1-X/T),q+=1}}for(let X=0;X<T;X++)for(let ie=0;ie<A;ie++){let Le=f+ie+K*X,Ne=f+ie+K*(X+1),be=f+(ie+1)+K*(X+1),Ue=f+(ie+1)+K*X;l.push(Le,Ne,Ue),l.push(Ne,be,Ue),B+=6}a.addGroup(d,B,S),d+=B,f+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function qr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Bn(i){let e={};for(let t=0;t<i.length;t++){let n=qr(i[t]);for(let s in n)e[s]=n[s]}return e}function Dx(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function td(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:St.workingColorSpace}var Jh={clone:qr,merge:Bn},Nx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ux=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Rn=class extends On{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Nx,this.fragmentShader=Ux,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=qr(e.uniforms),this.uniformsGroups=Dx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Wa=class extends Ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new st,this.projectionMatrix=new st,this.projectionMatrixInverse=new st,this.coordinateSystem=Di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Zs=new P,Qp=new me,em=new me,Vt=class extends Wa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ar*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ua*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ar*2*Math.atan(Math.tan(Ua*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Zs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Zs.x,Zs.y).multiplyScalar(-e/Zs.z),Zs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zs.x,Zs.y).multiplyScalar(-e/Zs.z)}getViewSize(e,t){return this.getViewBounds(e,Qp,em),t.subVectors(em,Qp)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ua*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},wo=-90,To=1,zl=class extends Ut{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Vt(wo,To,e,t);s.layers=this.layers,this.add(s);let r=new Vt(wo,To,e,t);r.layers=this.layers,this.add(r);let o=new Vt(wo,To,e,t);o.layers=this.layers,this.add(o);let a=new Vt(wo,To,e,t);a.layers=this.layers,this.add(a);let l=new Vt(wo,To,e,t);l.layers=this.layers,this.add(l);let c=new Vt(wo,To,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Di)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===za)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Xa=class extends dn{constructor(e=[],t=Gr,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Vl=class extends Kn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Xa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Mi(5,5,5),r=new Rn({name:"CubemapFromEquirect",uniforms:qr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Cn,blending:Es});r.uniforms.tEquirect.value=t;let o=new dt(s,r),a=t.minFilter;return t.minFilter===Ui&&(t.minFilter=An),new zl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},si=class extends Ut{constructor(){super(),this.isGroup=!0,this.type="Group"}},Fx={type:"move"},Bo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new si,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new si,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new si,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Fx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new si;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},qa=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new We(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Cr=class extends Ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zn,this.environmentIntensity=1,this.environmentRotation=new Zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ir=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Fl,this.updateRanges=[],this.version=0,this.uuid=vi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=vi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=vi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Hn=new P,Js=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Hn.fromBufferAttribute(this,t),Hn.applyMatrix4(e),this.setXYZ(t,Hn.x,Hn.y,Hn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Hn.fromBufferAttribute(this,t),Hn.applyNormalMatrix(e),this.setXYZ(t,Hn.x,Hn.y,Hn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Hn.fromBufferAttribute(this,t),Hn.transformDirection(e),this.setXYZ(t,Hn.x,Hn.y,Hn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Pi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Dt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Dt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Pi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Pi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Pi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Pi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array),s=Dt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array),s=Dt(s,this.array),r=Dt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Tt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ko=class extends On{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ao,Ea=new P,Eo=new P,Ro=new P,Co=new me,Ra=new me,g0=new st,_l=new P,Ca=new P,vl=new P,tm=new me,df=new me,nm=new me,Ya=class extends Ut{constructor(e=new ko){if(super(),this.isSprite=!0,this.type="Sprite",Ao===void 0){Ao=new Pt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ir(t,5);Ao.setIndex([0,1,2,0,2,3]),Ao.setAttribute("position",new Js(n,3,0,!1)),Ao.setAttribute("uv",new Js(n,2,3,!1))}this.geometry=Ao,this.material=e,this.center=new me(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Eo.setFromMatrixScale(this.matrixWorld),g0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ro.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Eo.multiplyScalar(-Ro.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Ml(_l.set(-.5,-.5,0),Ro,o,Eo,s,r),Ml(Ca.set(.5,-.5,0),Ro,o,Eo,s,r),Ml(vl.set(.5,.5,0),Ro,o,Eo,s,r),tm.set(0,0),df.set(1,0),nm.set(1,1);let a=e.ray.intersectTriangle(_l,Ca,vl,!1,Ea);if(a===null&&(Ml(Ca.set(-.5,.5,0),Ro,o,Eo,s,r),df.set(0,1),a=e.ray.intersectTriangle(_l,vl,Ca,!1,Ea),a===null))return;let l=e.ray.origin.distanceTo(Ea);l<e.near||l>e.far||t.push({distance:l,point:Ea.clone(),uv:Li.getInterpolation(Ea,_l,Ca,vl,tm,df,nm,new me),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Ml(i,e,t,n,s,r){Co.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Ra.x=r*Co.x-s*Co.y,Ra.y=s*Co.x+r*Co.y):Ra.copy(Co),i.copy(e),i.x+=Ra.x,i.y+=Ra.y,i.applyMatrix4(g0)}var im=new P,sm=new lt,rm=new lt,Ox=new P,om=new st,bl=new P,pf=new Fn,am=new st,mf=new Er,Pr=class extends dt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=wf,this.bindMatrix=new st,this.bindMatrixInverse=new st,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ri),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,bl),this.boundingBox.expandByPoint(bl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Fn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,bl),this.boundingSphere.expandByPoint(bl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pf.copy(this.boundingSphere),pf.applyMatrix4(s),e.ray.intersectsSphere(pf)!==!1&&(am.copy(s).invert(),mf.copy(e.ray).applyMatrix4(am),!(this.boundingBox!==null&&mf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,mf)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new lt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===wf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===t0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;sm.fromBufferAttribute(s.attributes.skinIndex,e),rm.fromBufferAttribute(s.attributes.skinWeight,e),im.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=rm.getComponent(r);if(o!==0){let a=sm.getComponent(r);om.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Ox.copy(im).applyMatrix4(om),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},zo=class extends Ut{constructor(){super(),this.isBone=!0,this.type="Bone"}},Lr=class extends dn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Tn,h=Tn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},cm=new st,Bx=new st,Ka=class i{constructor(e=[],t=[]){this.uuid=vi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new st)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new st;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Bx;cm.multiplyMatrices(a,t[r]),cm.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Lr(t,e,e,li,bi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new zo),this.bones.push(o),this.boneInverses.push(new st().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Ji=class extends Tt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Io=new st,lm=new st,Sl=[],hm=new ri,kx=new st,Ia=new dt,Pa=new Fn,Ms=class extends dt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ji(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,kx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ri),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Io),hm.copy(e.boundingBox).applyMatrix4(Io),this.boundingBox.union(hm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Io),Pa.copy(e.boundingSphere).applyMatrix4(Io),this.boundingSphere.union(Pa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ia.geometry=this.geometry,Ia.material=this.material,Ia.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Pa.copy(this.boundingSphere),Pa.applyMatrix4(n),e.ray.intersectsSphere(Pa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Io),lm.multiplyMatrices(n,Io),Ia.matrixWorld=lm,Ia.raycast(e,Sl);for(let o=0,a=Sl.length;o<a;o++){let l=Sl[o];l.instanceId=r,l.object=this,t.push(l)}Sl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ji(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Lr(new Float32Array(s*this.count),s,this.count,jo,bi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},gf=new P,zx=new P,Vx=new pt,_i=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=gf.subVectors(n,t).cross(zx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(gf),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Vx.getNormalMatrix(e),s=this.coplanarPoint(gf).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},_r=new Fn,Hx=new me(.5,.5),wl=new P,$s=class{constructor(e=new _i,t=new _i,n=new _i,s=new _i,r=new _i,o=new _i){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Di,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],x=r[9],g=r[10],m=r[11],v=r[12],_=r[13],y=r[14],b=r[15];if(s[0].setComponents(c-o,d-h,m-p,b-v).normalize(),s[1].setComponents(c+o,d+h,m+p,b+v).normalize(),s[2].setComponents(c+a,d+u,m+x,b+_).normalize(),s[3].setComponents(c-a,d-u,m-x,b-_).normalize(),n)s[4].setComponents(l,f,g,y).normalize(),s[5].setComponents(c-l,d-f,m-g,b-y).normalize();else if(s[4].setComponents(c-l,d-f,m-g,b-y).normalize(),t===Di)s[5].setComponents(c+l,d+f,m+g,b+y).normalize();else if(t===za)s[5].setComponents(l,f,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_r.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_r.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_r)}intersectsSprite(e){_r.center.set(0,0,0);let t=Hx.distanceTo(e.center);return _r.radius=.7071067811865476+t,_r.applyMatrix4(e.matrixWorld),this.intersectsSphere(_r)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(wl.x=s.normal.x>0?e.max.x:e.min.x,wl.y=s.normal.y>0?e.max.y:e.min.y,wl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(wl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Vo=class extends On{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new We(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Hl=new P,Gl=new P,um=new st,La=new Er,Tl=new Fn,xf=new P,fm=new P,Dr=class extends Ut{constructor(e=new Pt,t=new Vo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Hl.fromBufferAttribute(t,s-1),Gl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Hl.distanceTo(Gl);e.setAttribute("lineDistance",new ft(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Tl.copy(n.boundingSphere),Tl.applyMatrix4(s),Tl.radius+=r,e.ray.intersectsSphere(Tl)===!1)return;um.copy(s).invert(),La.copy(e.ray).applyMatrix4(um);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=d,g=p-1;x<g;x+=c){let m=h.getX(x),v=h.getX(x+1),_=Al(this,e,La,l,m,v,x);_&&t.push(_)}if(this.isLineLoop){let x=h.getX(p-1),g=h.getX(d),m=Al(this,e,La,l,x,g,p-1);m&&t.push(m)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let x=d,g=p-1;x<g;x+=c){let m=Al(this,e,La,l,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){let x=Al(this,e,La,l,p-1,d,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Al(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Hl.fromBufferAttribute(a,s),Gl.fromBufferAttribute(a,r),t.distanceSqToSegment(Hl,Gl,xf,fm)>n)return;xf.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(xf);if(!(c<e.near||c>e.far))return{distance:c,point:fm.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var dm=new P,pm=new P,Za=class extends Dr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)dm.fromBufferAttribute(t,s),pm.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+dm.distanceTo(pm);e.setAttribute("lineDistance",new ft(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ja=class extends Dr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Qs=class extends On{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},mm=new st,Cf=new Er,El=new Fn,Rl=new P,Nr=class extends Ut{constructor(e=new Pt,t=new Qs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),El.copy(n.boundingSphere),El.applyMatrix4(s),El.radius+=r,e.ray.intersectsSphere(El)===!1)return;mm.copy(s).invert(),Cf.copy(e.ray).applyMatrix4(mm);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=f,x=d;p<x;p++){let g=c.getX(p);Rl.fromBufferAttribute(u,g),gm(Rl,g,l,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,x=d;p<x;p++)Rl.fromBufferAttribute(u,p),gm(Rl,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function gm(i,e,t,n,s,r,o){let a=Cf.distanceSqToPoint(i);if(a<t){let l=new P;Cf.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Ur=class extends dn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ja=class extends dn{constructor(e,t,n=tr,s,r,o,a=Tn,l=Tn,c,h=No,u=1){if(h!==No&&h!==Zo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Oo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},$a=class extends dn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Qa=class i extends Pt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new P,h=new me;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ft(o,3)),this.setAttribute("normal",new ft(a,3)),this.setAttribute("uv",new ft(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ec=class i extends Pt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,x=[],g=n/2,m=0;v(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new ft(u,3)),this.setAttribute("normal",new ft(f,3)),this.setAttribute("uv",new ft(d,2));function v(){let y=new P,b=new P,w=0,A=(t-e)/n;for(let T=0;T<=r;T++){let S=[],M=T/r,L=M*(t-e)+e;for(let O=0;O<=s;O++){let z=O/s,Y=z*l+a,K=Math.sin(Y),F=Math.cos(Y);b.x=L*K,b.y=-M*n+g,b.z=L*F,u.push(b.x,b.y,b.z),y.set(K,A,F).normalize(),f.push(y.x,y.y,y.z),d.push(z,1-M),S.push(p++)}x.push(S)}for(let T=0;T<s;T++)for(let S=0;S<r;S++){let M=x[S][T],L=x[S+1][T],O=x[S+1][T+1],z=x[S][T+1];(e>0||S!==0)&&(h.push(M,L,z),w+=3),(t>0||S!==r-1)&&(h.push(L,O,z),w+=3)}c.addGroup(m,w,0),m+=w}function _(y){let b=p,w=new me,A=new P,T=0,S=y===!0?e:t,M=y===!0?1:-1;for(let O=1;O<=s;O++)u.push(0,g*M,0),f.push(0,M,0),d.push(.5,.5),p++;let L=p;for(let O=0;O<=s;O++){let Y=O/s*l+a,K=Math.cos(Y),F=Math.sin(Y);A.x=S*F,A.y=g*M,A.z=S*K,u.push(A.x,A.y,A.z),f.push(0,M,0),w.x=K*.5+.5,w.y=F*.5*M+.5,d.push(w.x,w.y),p++}for(let O=0;O<s;O++){let z=b+O,Y=L+O;y===!0?h.push(Y,Y+1,z):h.push(Y+1,Y,z),T+=3}c.addGroup(m,T,y===!0?1:2),m+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Wl=class i extends Pt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new ft(r,3)),this.setAttribute("normal",new ft(r.slice(),3)),this.setAttribute("uv",new ft(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let _=new P,y=new P,b=new P;for(let w=0;w<t.length;w+=3)d(t[w+0],_),d(t[w+1],y),d(t[w+2],b),l(_,y,b,v)}function l(v,_,y,b){let w=b+1,A=[];for(let T=0;T<=w;T++){A[T]=[];let S=v.clone().lerp(y,T/w),M=_.clone().lerp(y,T/w),L=w-T;for(let O=0;O<=L;O++)O===0&&T===w?A[T][O]=S:A[T][O]=S.clone().lerp(M,O/L)}for(let T=0;T<w;T++)for(let S=0;S<2*(w-T)-1;S++){let M=Math.floor(S/2);S%2===0?(f(A[T][M+1]),f(A[T+1][M]),f(A[T][M])):(f(A[T][M+1]),f(A[T+1][M+1]),f(A[T+1][M]))}}function c(v){let _=new P;for(let y=0;y<r.length;y+=3)_.x=r[y+0],_.y=r[y+1],_.z=r[y+2],_.normalize().multiplyScalar(v),r[y+0]=_.x,r[y+1]=_.y,r[y+2]=_.z}function h(){let v=new P;for(let _=0;_<r.length;_+=3){v.x=r[_+0],v.y=r[_+1],v.z=r[_+2];let y=g(v)/2/Math.PI+.5,b=m(v)/Math.PI+.5;o.push(y,1-b)}p(),u()}function u(){for(let v=0;v<o.length;v+=6){let _=o[v+0],y=o[v+2],b=o[v+4],w=Math.max(_,y,b),A=Math.min(_,y,b);w>.9&&A<.1&&(_<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),b<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,_){let y=v*3;_.x=e[y+0],_.y=e[y+1],_.z=e[y+2]}function p(){let v=new P,_=new P,y=new P,b=new P,w=new me,A=new me,T=new me;for(let S=0,M=0;S<r.length;S+=9,M+=6){v.set(r[S+0],r[S+1],r[S+2]),_.set(r[S+3],r[S+4],r[S+5]),y.set(r[S+6],r[S+7],r[S+8]),w.set(o[M+0],o[M+1]),A.set(o[M+2],o[M+3]),T.set(o[M+4],o[M+5]),b.copy(v).add(_).add(y).divideScalar(3);let L=g(b);x(w,M+0,v,L),x(A,M+2,_,L),x(T,M+4,y,L)}}function x(v,_,y,b){b<0&&v.x===1&&(o[_]=v.x-1),y.x===0&&y.z===0&&(o[_]=b/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var oi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new me:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new P,s=[],r=[],o=[],a=new P,l=new st;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new P)}r[0]=new P,o[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(xt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(xt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ho=class extends oi{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new me){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Xl=class extends Ho{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function nd(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Cl=new P,yf=new nd,_f=new nd,vf=new nd,bs=class extends oi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new P){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Cl.subVectors(s[0],s[1]).add(s[0]),c=Cl);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Cl.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Cl),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),yf.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,x,g),_f.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,x,g),vf.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(yf.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),_f.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),vf.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(yf.calc(l),_f.calc(l),vf.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function xm(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Gx(i,e){let t=1-i;return t*t*e}function Wx(i,e){return 2*(1-i)*i*e}function Xx(i,e){return i*i*e}function Oa(i,e,t,n){return Gx(i,e)+Wx(i,t)+Xx(i,n)}function qx(i,e){let t=1-i;return t*t*t*e}function Yx(i,e){let t=1-i;return 3*t*t*i*e}function Kx(i,e){return 3*(1-i)*i*i*e}function Zx(i,e){return i*i*i*e}function Ba(i,e,t,n,s){return qx(i,e)+Yx(i,t)+Kx(i,n)+Zx(i,s)}var tc=class extends oi{constructor(e=new me,t=new me,n=new me,s=new me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new me){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ba(e,s.x,r.x,o.x,a.x),Ba(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ql=class extends oi{constructor(e=new P,t=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ba(e,s.x,r.x,o.x,a.x),Ba(e,s.y,r.y,o.y,a.y),Ba(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},nc=class extends oi{constructor(e=new me,t=new me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new me){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yl=class extends oi{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ic=class extends oi{constructor(e=new me,t=new me,n=new me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new me){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Oa(e,s.x,r.x,o.x),Oa(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sc=class extends oi{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Oa(e,s.x,r.x,o.x),Oa(e,s.y,r.y,o.y),Oa(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rc=class extends oi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new me){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(xm(a,l.x,c.x,h.x,u.x),xm(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new me().fromArray(s))}return this}},Kl=Object.freeze({__proto__:null,ArcCurve:Xl,CatmullRomCurve3:bs,CubicBezierCurve:tc,CubicBezierCurve3:ql,EllipseCurve:Ho,LineCurve:nc,LineCurve3:Yl,QuadraticBezierCurve:ic,QuadraticBezierCurve3:sc,SplineCurve:rc}),Zl=class extends oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Kl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Kl[s.type]().fromJSON(s))}return this}},oc=class extends Zl{constructor(e){super(),this.type="Path",this.currentPoint=new me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new nc(this.currentPoint.clone(),new me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ic(this.currentPoint.clone(),new me(e,t),new me(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new tc(this.currentPoint.clone(),new me(e,t),new me(n,s),new me(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new rc(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Ho(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Go=class extends oc{constructor(e){super(e),this.uuid=vi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new oc().fromJSON(s))}return this}};function jx(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=x0(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=ty(i,e,r,t)),i.length>80*t){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=t;f<s;f+=t){let d=i[f],p=i[f+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return ac(r,o,t,a,l,c,0),o}function x0(i,e,t,n,s){let r;if(s===fy(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=ym(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=ym(o/n|0,i[o],i[o+1],r);return r&&Wo(r,r.next)&&(lc(r),r=r.next),r}function Fr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Wo(t,t.next)||Jt(t.prev,t,t.next)===0)){if(lc(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ac(i,e,t,n,s,r,o){if(!i)return;!o&&r&&oy(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?$x(i,n,s,r):Jx(i)){e.push(l.i,i.i,c.i),lc(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Qx(Fr(i),e),ac(i,e,t,n,s,r,2)):o===2&&ey(i,e,t,n,s,r):ac(Fr(i),e,t,n,s,r,1);break}}}function Jx(i){let e=i.prev,t=i,n=i.next;if(Jt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Na(s,a,r,l,o,c,p.x,p.y)&&Jt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function $x(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Jt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),p=Math.min(h,u,f),x=Math.max(a,l,c),g=Math.max(h,u,f),m=If(d,p,e,t,n),v=If(x,g,e,t,n),_=i.prevZ,y=i.nextZ;for(;_&&_.z>=m&&y&&y.z<=v;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&Na(a,h,l,u,c,f,_.x,_.y)&&Jt(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=d&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&Na(a,h,l,u,c,f,y.x,y.y)&&Jt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=m;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&Na(a,h,l,u,c,f,_.x,_.y)&&Jt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=v;){if(y.x>=d&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&Na(a,h,l,u,c,f,y.x,y.y)&&Jt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Qx(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Wo(n,s)&&_0(n,t,t.next,s)&&cc(n,s)&&cc(s,n)&&(e.push(n.i,t.i,s.i),lc(t),lc(t.next),t=i=s),t=t.next}while(t!==i);return Fr(t)}function ey(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&ly(o,a)){let l=v0(o,a);o=Fr(o,o.next),l=Fr(l,l.next),ac(o,e,t,n,s,r,0),ac(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function ty(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=x0(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(cy(c))}s.sort(ny);for(let r=0;r<s.length;r++)t=iy(s[r],t);return t}function ny(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function iy(i,e){let t=sy(i,e);if(!t)return e;let n=v0(t,i);return Fr(n,n.next),Fr(t,t.next)}function sy(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Wo(i,t))return t;do{if(Wo(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&y0(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);cc(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&ry(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function ry(i,e){return Jt(i.prev,i,e.prev)<0&&Jt(e.next,i,i.next)<0}function oy(i,e,t,n){let s=i;do s.z===0&&(s.z=If(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ay(s)}function ay(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function If(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function cy(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function y0(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Na(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&y0(i,e,t,n,s,r,o,a)}function ly(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!hy(i,e)&&(cc(i,e)&&cc(e,i)&&uy(i,e)&&(Jt(i.prev,i,e.prev)||Jt(i,e.prev,e))||Wo(i,e)&&Jt(i.prev,i,i.next)>0&&Jt(e.prev,e,e.next)>0)}function Jt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Wo(i,e){return i.x===e.x&&i.y===e.y}function _0(i,e,t,n){let s=Pl(Jt(i,e,t)),r=Pl(Jt(i,e,n)),o=Pl(Jt(t,n,i)),a=Pl(Jt(t,n,e));return!!(s!==r&&o!==a||s===0&&Il(i,t,e)||r===0&&Il(i,n,e)||o===0&&Il(t,i,n)||a===0&&Il(t,e,n))}function Il(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Pl(i){return i>0?1:i<0?-1:0}function hy(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&_0(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function cc(i,e){return Jt(i.prev,i,i.next)<0?Jt(i,e,i.next)>=0&&Jt(i,i.prev,e)>=0:Jt(i,e,i.prev)<0||Jt(i,i.next,e)<0}function uy(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function v0(i,e){let t=Pf(i.i,i.x,i.y),n=Pf(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function ym(i,e,t,n){let s=Pf(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function lc(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Pf(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function fy(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Lf=class{static triangulate(e,t,n=2){return jx(e,t,n)}},Mr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];_m(e),vm(n,e);let o=e.length;t.forEach(_m);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,vm(n,t[l]);let a=Lf.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function _m(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function vm(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var hc=class i extends Pt{constructor(e=new Go([new me(.5,.5),new me(-.5,.5),new me(-.5,-.5),new me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new ft(s,3)),this.setAttribute("uv",new ft(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:dy,_,y=!1,b,w,A,T;m&&(_=m.getSpacedPoints(h),y=!0,f=!1,b=m.computeFrenetFrames(h,!1),w=new P,A=new P,T=new P),f||(g=0,d=0,p=0,x=0);let S=a.extractPoints(c),M=S.shape,L=S.holes;if(!Mr.isClockWise(M)){M=M.reverse();for(let le=0,ce=L.length;le<ce;le++){let se=L[le];Mr.isClockWise(se)&&(L[le]=se.reverse())}}function z(le){let se=10000000000000001e-36,re=le[0];for(let _e=1;_e<=le.length;_e++){let ve=_e%le.length,Ee=le[ve],ot=Ee.x-re.x,Qe=Ee.y-re.y,N=ot*ot+Qe*Qe,E=Math.max(Math.abs(Ee.x),Math.abs(Ee.y),Math.abs(re.x),Math.abs(re.y)),W=se*E*E;if(N<=W){le.splice(ve,1),_e--;continue}re=Ee}}z(M),L.forEach(z);let Y=L.length,K=M;for(let le=0;le<Y;le++){let ce=L[le];M=M.concat(ce)}function F(le,ce,se){return ce||console.error("THREE.ExtrudeGeometry: vec does not exist"),le.clone().addScaledVector(ce,se)}let q=M.length;function B(le,ce,se){let re,_e,ve,Ee=le.x-ce.x,ot=le.y-ce.y,Qe=se.x-le.x,N=se.y-le.y,E=Ee*Ee+ot*ot,W=Ee*N-ot*Qe;if(Math.abs(W)>Number.EPSILON){let ne=Math.sqrt(E),V=Math.sqrt(Qe*Qe+N*N),Q=ce.x-ot/ne,he=ce.y+Ee/ne,xe=se.x-N/V,Re=se.y+Qe/V,De=((xe-Q)*N-(Re-he)*Qe)/(Ee*N-ot*Qe);re=Q+Ee*De-le.x,_e=he+ot*De-le.y;let pe=re*re+_e*_e;if(pe<=2)return new me(re,_e);ve=Math.sqrt(pe/2)}else{let ne=!1;Ee>Number.EPSILON?Qe>Number.EPSILON&&(ne=!0):Ee<-Number.EPSILON?Qe<-Number.EPSILON&&(ne=!0):Math.sign(ot)===Math.sign(N)&&(ne=!0),ne?(re=-ot,_e=Ee,ve=Math.sqrt(E)):(re=Ee,_e=ot,ve=Math.sqrt(E/2))}return new me(re/ve,_e/ve)}let J=[];for(let le=0,ce=K.length,se=ce-1,re=le+1;le<ce;le++,se++,re++)se===ce&&(se=0),re===ce&&(re=0),J[le]=B(K[le],K[se],K[re]);let X=[],ie,Le=J.concat();for(let le=0,ce=Y;le<ce;le++){let se=L[le];ie=[];for(let re=0,_e=se.length,ve=_e-1,Ee=re+1;re<_e;re++,ve++,Ee++)ve===_e&&(ve=0),Ee===_e&&(Ee=0),ie[re]=B(se[re],se[ve],se[Ee]);X.push(ie),Le=Le.concat(ie)}let Ne;if(g===0)Ne=Mr.triangulateShape(K,L);else{let le=[],ce=[];for(let se=0;se<g;se++){let re=se/g,_e=d*Math.cos(re*Math.PI/2),ve=p*Math.sin(re*Math.PI/2)+x;for(let Ee=0,ot=K.length;Ee<ot;Ee++){let Qe=F(K[Ee],J[Ee],ve);Oe(Qe.x,Qe.y,-_e),re===0&&le.push(Qe)}for(let Ee=0,ot=Y;Ee<ot;Ee++){let Qe=L[Ee];ie=X[Ee];let N=[];for(let E=0,W=Qe.length;E<W;E++){let ne=F(Qe[E],ie[E],ve);Oe(ne.x,ne.y,-_e),re===0&&N.push(ne)}re===0&&ce.push(N)}}Ne=Mr.triangulateShape(le,ce)}let be=Ne.length,Ue=p+x;for(let le=0;le<q;le++){let ce=f?F(M[le],Le[le],Ue):M[le];y?(A.copy(b.normals[0]).multiplyScalar(ce.x),w.copy(b.binormals[0]).multiplyScalar(ce.y),T.copy(_[0]).add(A).add(w),Oe(T.x,T.y,T.z)):Oe(ce.x,ce.y,0)}for(let le=1;le<=h;le++)for(let ce=0;ce<q;ce++){let se=f?F(M[ce],Le[ce],Ue):M[ce];y?(A.copy(b.normals[le]).multiplyScalar(se.x),w.copy(b.binormals[le]).multiplyScalar(se.y),T.copy(_[le]).add(A).add(w),Oe(T.x,T.y,T.z)):Oe(se.x,se.y,u/h*le)}for(let le=g-1;le>=0;le--){let ce=le/g,se=d*Math.cos(ce*Math.PI/2),re=p*Math.sin(ce*Math.PI/2)+x;for(let _e=0,ve=K.length;_e<ve;_e++){let Ee=F(K[_e],J[_e],re);Oe(Ee.x,Ee.y,u+se)}for(let _e=0,ve=L.length;_e<ve;_e++){let Ee=L[_e];ie=X[_e];for(let ot=0,Qe=Ee.length;ot<Qe;ot++){let N=F(Ee[ot],ie[ot],re);y?Oe(N.x,N.y+_[h-1].y,_[h-1].x+se):Oe(N.x,N.y,u+se)}}}j(),$();function j(){let le=s.length/3;if(f){let ce=0,se=q*ce;for(let re=0;re<be;re++){let _e=Ne[re];ge(_e[2]+se,_e[1]+se,_e[0]+se)}ce=h+g*2,se=q*ce;for(let re=0;re<be;re++){let _e=Ne[re];ge(_e[0]+se,_e[1]+se,_e[2]+se)}}else{for(let ce=0;ce<be;ce++){let se=Ne[ce];ge(se[2],se[1],se[0])}for(let ce=0;ce<be;ce++){let se=Ne[ce];ge(se[0]+q*h,se[1]+q*h,se[2]+q*h)}}n.addGroup(le,s.length/3-le,0)}function $(){let le=s.length/3,ce=0;Se(K,ce),ce+=K.length;for(let se=0,re=L.length;se<re;se++){let _e=L[se];Se(_e,ce),ce+=_e.length}n.addGroup(le,s.length/3-le,1)}function Se(le,ce){let se=le.length;for(;--se>=0;){let re=se,_e=se-1;_e<0&&(_e=le.length-1);for(let ve=0,Ee=h+g*2;ve<Ee;ve++){let ot=q*ve,Qe=q*(ve+1),N=ce+re+ot,E=ce+_e+ot,W=ce+_e+Qe,ne=ce+re+Qe;de(N,E,W,ne)}}}function Oe(le,ce,se){l.push(le),l.push(ce),l.push(se)}function ge(le,ce,se){Ie(le),Ie(ce),Ie(se);let re=s.length/3,_e=v.generateTopUV(n,s,re-3,re-2,re-1);U(_e[0]),U(_e[1]),U(_e[2])}function de(le,ce,se,re){Ie(le),Ie(ce),Ie(re),Ie(ce),Ie(se),Ie(re);let _e=s.length/3,ve=v.generateSideWallUV(n,s,_e-6,_e-3,_e-2,_e-1);U(ve[0]),U(ve[1]),U(ve[3]),U(ve[1]),U(ve[2]),U(ve[3])}function Ie(le){s.push(l[le*3+0]),s.push(l[le*3+1]),s.push(l[le*3+2])}function U(le){r.push(le.x),r.push(le.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return py(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Kl[s.type]().fromJSON(s)),new i(n,e.options)}},dy={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new me(r,o),new me(a,l),new me(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],p=e[s*3+2],x=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new me(o,1-l),new me(c,1-u),new me(f,1-p),new me(x,1-m)]:[new me(a,1-l),new me(h,1-u),new me(d,1-p),new me(g,1-m)]}};function py(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Or=class i extends Wl{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ai=class i extends Pt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,d=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let v=m*f-o;for(let _=0;_<c;_++){let y=_*u-r;p.push(y,-v,0),x.push(0,0,1),g.push(_/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<a;v++){let _=v+c*m,y=v+c*(m+1),b=v+1+c*(m+1),w=v+1+c*m;d.push(_,y,w),d.push(y,b,w)}this.setIndex(d),this.setAttribute("position",new ft(p,3)),this.setAttribute("normal",new ft(x,3)),this.setAttribute("uv",new ft(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},uc=class i extends Pt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,f=(t-e)/s,d=new P,p=new me;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let m=r+g/n*o;d.x=u*Math.cos(m),d.y=u*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,h.push(p.x,p.y)}u+=f}for(let x=0;x<s;x++){let g=x*(n+1);for(let m=0;m<n;m++){let v=m+g,_=v,y=v+n+1,b=v+n+2,w=v+1;a.push(_,y,w),a.push(y,b,w)}}this.setIndex(a),this.setAttribute("position",new ft(l,3)),this.setAttribute("normal",new ft(c,3)),this.setAttribute("uv",new ft(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var fc=class i extends Pt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new P,f=new P,d=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let v=[],_=m/n,y=0;m===0&&o===0?y=.5/t:m===n&&l===Math.PI&&(y=-.5/t);for(let b=0;b<=t;b++){let w=b/t;u.x=-e*Math.cos(s+w*r)*Math.sin(o+_*a),u.y=e*Math.cos(o+_*a),u.z=e*Math.sin(s+w*r)*Math.sin(o+_*a),p.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(w+y,1-_),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<t;v++){let _=h[m][v+1],y=h[m][v],b=h[m+1][v],w=h[m+1][v+1];(m!==0||o>0)&&d.push(_,y,w),(m!==n-1||l<Math.PI)&&d.push(y,b,w)}this.setIndex(d),this.setAttribute("position",new ft(p,3)),this.setAttribute("normal",new ft(x,3)),this.setAttribute("uv",new ft(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Br=class i extends Pt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new P,u=new P,f=new P;for(let d=0;d<=n;d++)for(let p=0;p<=s;p++){let x=p/s*r,g=d/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(x),u.y=(e+t*Math.cos(g))*Math.sin(x),u.z=t*Math.sin(g),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(p/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=s;p++){let x=(s+1)*d+p-1,g=(s+1)*(d-1)+p-1,m=(s+1)*(d-1)+p,v=(s+1)*d+p;o.push(x,g,v),o.push(g,m,v)}this.setIndex(o),this.setAttribute("position",new ft(a,3)),this.setAttribute("normal",new ft(l,3)),this.setAttribute("uv",new ft(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var kr=class i extends Pt{constructor(e=new sc(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new P,l=new P,c=new me,h=new P,u=[],f=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new ft(u,3)),this.setAttribute("normal",new ft(f,3)),this.setAttribute("uv",new ft(d,2));function x(){for(let _=0;_<t;_++)g(_);g(r===!1?t:0),v(),m()}function g(_){h=e.getPointAt(_/t,h);let y=o.normals[_],b=o.binormals[_];for(let w=0;w<=s;w++){let A=w/s*Math.PI*2,T=Math.sin(A),S=-Math.cos(A);l.x=S*y.x+T*b.x,l.y=S*y.y+T*b.y,l.z=S*y.z+T*b.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let _=1;_<=t;_++)for(let y=1;y<=s;y++){let b=(s+1)*(_-1)+(y-1),w=(s+1)*_+(y-1),A=(s+1)*_+y,T=(s+1)*(_-1)+y;p.push(b,w,T),p.push(w,A,T)}}function v(){for(let _=0;_<=t;_++)for(let y=0;y<=s;y++)c.x=_/t,c.y=y/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Kl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var nn=class extends On{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jh,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},jn=class extends nn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new me(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return xt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new We(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new We(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new We(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var dc=class extends On{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jh,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=fh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},jl=class extends On{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=i0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Jl=class extends On{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ll(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function my(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function gy(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Mm(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function M0(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Ss=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},$l=class extends Ss{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Tf,endingEnd:Tf}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Af:r=e,a=2*t-n;break;case Ef:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Af:o=e,l=2*n-t;break;case Ef:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),x=p*p,g=x*p,m=-f*g+2*f*x-f*p,v=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*p+1,_=(-1-d)*g+(1.5+d)*x+.5*p,y=d*g-d*x;for(let b=0;b!==a;++b)r[b]=m*o[h+b]+v*o[c+b]+_*o[l+b]+y*o[u+b];return r}},Ql=class extends Ss{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},eh=class extends Ss{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Jn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ll(t,this.TimeBufferType),this.values=Ll(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ll(e.times,Array),values:Ll(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new eh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ql(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new $l(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case wr:t=this.InterpolantFactoryMethodDiscrete;break;case Tr:t=this.InterpolantFactoryMethodLinear;break;case Dl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wr;case this.InterpolantFactoryMethodLinear:return Tr;case this.InterpolantFactoryMethodSmooth:return Dl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&my(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Dl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let x=t[u+p];if(x!==t[f+p]||x!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Jn.prototype.ValueTypeName="";Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=Tr;var ws=class extends Jn{constructor(e,t,n){super(e,t,n)}};ws.prototype.ValueTypeName="bool";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=wr;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;var pc=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}};pc.prototype.ValueTypeName="color";var $i=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}};$i.prototype.ValueTypeName="number";var th=class extends Ss{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Rt.slerpFlat(r,0,o,c-a,o,c,l);return r}},Qi=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new th(this.times,this.values,this.getValueSize(),e)}};Qi.prototype.ValueTypeName="quaternion";Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ts=class extends Jn{constructor(e,t,n){super(e,t,n)}};Ts.prototype.ValueTypeName="string";Ts.prototype.ValueBufferType=Array;Ts.prototype.DefaultInterpolation=wr;Ts.prototype.InterpolantFactoryMethodLinear=void 0;Ts.prototype.InterpolantFactoryMethodSmooth=void 0;var es=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}};es.prototype.ValueTypeName="vector";var mc=class{constructor(e="",t=-1,n=[],s=n0){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=vi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(yy(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Jn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=gy(l);l=Mm(l,1,h),c=Mm(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new $i(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,p,x){if(d.length!==0){let g=[],m=[];M0(d,g,m,p),g.length!==0&&x.push(new u(f,g,m))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},p;for(p=0;p<f.length;p++)if(f[p].morphTargets)for(let x=0;x<f[p].morphTargets.length;x++)d[f[p].morphTargets[x]]=-1;for(let x in d){let g=[],m=[];for(let v=0;v!==f[p].morphTargets.length;++v){let _=f[p];g.push(_.time),m.push(_.morphTarget===x?1:0)}s.push(new $i(".morphTargetInfluence["+x+"]",g,m))}l=d.length*o}else{let d=".bones["+t[u].name+"]";n(es,d+".position",f,"pos",s),n(Qi,d+".quaternion",f,"rot",s),n(es,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function xy(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return $i;case"vector":case"vector2":case"vector3":case"vector4":return es;case"color":return pc;case"quaternion":return Qi;case"bool":case"boolean":return ws;case"string":return Ts}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function yy(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=xy(i.type);if(i.times===void 0){let t=[],n=[];M0(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var Zi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},nh=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},b0=new nh,ts=class{constructor(e){this.manager=e!==void 0?e:b0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ts.DEFAULT_MATERIAL_NAME="__DEFAULT";var ys={},Df=class extends Error{constructor(e,t){super(e),this.response=t}},Xo=class extends ts{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Zi.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(ys[e]!==void 0){ys[e].push({onLoad:t,onProgress:n,onError:s});return}ys[e]=[],ys[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=ys[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,x=0,g=new ReadableStream({start(m){v();function v(){u.read().then(({done:_,value:y})=>{if(_)m.close();else{x+=y.byteLength;let b=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:d});for(let w=0,A=h.length;w<A;w++){let T=h[w];T.onProgress&&T.onProgress(b)}m.enqueue(y),v()}},_=>{m.error(_)})}}});return new Response(g)}else throw new Df(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{Zi.add(`file:${e}`,c);let h=ys[e];delete ys[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=ys[e];if(h===void 0)throw this.manager.itemError(e),c;delete ys[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Po=new WeakMap,ih=class extends ts{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Zi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Po.get(o);u===void 0&&(u=[],Po.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=Uo("img");function l(){h(),t&&t(this);let u=Po.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Po.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),Zi.remove(`image:${e}`);let f=Po.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(u)}Po.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Zi.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var gc=class extends ts{constructor(e){super(e)}load(e,t,n,s){let r=new dn,o=new ih(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},zr=class extends Ut{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},xc=class extends zr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Mf=new st,bm=new P,Sm=new P,yc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.mapType=ci,this.map=null,this.mapPass=null,this.matrix=new st,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $s,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;bm.setFromMatrixPosition(e.matrixWorld),t.position.copy(bm),Sm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Sm),t.updateMatrixWorld(),Mf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Mf,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Mf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Nf=class extends yc{constructor(){super(new Vt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ar*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Vr=class extends zr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.target=new Ut,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Nf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},wm=new st,Da=new P,bf=new P,Uf=class extends yc{constructor(){super(new Vt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new me(4,2),this._viewportCount=6,this._viewports=[new lt(2,1,1,1),new lt(0,1,1,1),new lt(3,1,1,1),new lt(1,1,1,1),new lt(3,0,1,1),new lt(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Da.setFromMatrixPosition(e.matrixWorld),n.position.copy(Da),bf.copy(n.position),bf.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(bf),n.updateMatrixWorld(),s.makeTranslation(-Da.x,-Da.y,-Da.z),wm.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wm,n.coordinateSystem,n.reversedDepth)}},Ni=class extends zr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Uf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Hr=class extends Wa{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ff=class extends yc{constructor(){super(new Hr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},er=class extends zr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.target=new Ut,this.shadow=new Ff}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var As=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},_c=class extends Pt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Sf=new WeakMap,vc=class extends ts{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Zi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{if(Sf.has(o)===!0)s&&s(Sf.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Zi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Sf.set(l,c),Zi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Zi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var sh=class extends Vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var id="\\[\\]\\.:\\/",_y=new RegExp("["+id+"]","g"),sd="[^"+id+"]",vy="[^"+id.replace("\\.","")+"]",My=/((?:WC+[\/:])*)/.source.replace("WC",sd),by=/(WCOD+)?/.source.replace("WCOD",vy),Sy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sd),wy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sd),Ty=new RegExp("^"+My+by+Sy+wy+"$"),Ay=["material","materials","bones","map"],Of=class{constructor(e,t,n){let s=n||zt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},zt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(_y,"")}static parseTrackName(e){let t=Ty.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ay.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};zt.Composite=Of;zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};zt.prototype.GetterByBindingType=[zt.prototype._getValue_direct,zt.prototype._getValue_array,zt.prototype._getValue_arrayElement,zt.prototype._getValue_toArray];zt.prototype.SetterByBindingTypeAndVersioning=[[zt.prototype._setValue_direct,zt.prototype._setValue_direct_setNeedsUpdate,zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_array,zt.prototype._setValue_array_setNeedsUpdate,zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_arrayElement,zt.prototype._setValue_arrayElement_setNeedsUpdate,zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_fromArray,zt.prototype._setValue_fromArray_setNeedsUpdate,zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var IS=new Float32Array(1);function rd(i,e,t,n){let s=Ey(n);switch(t){case Yf:return i*e;case jo:return i*e/s.components*s.byteLength;case _h:return i*e/s.components*s.byteLength;case Zf:return i*e*2/s.components*s.byteLength;case vh:return i*e*2/s.components*s.byteLength;case Kf:return i*e*3/s.components*s.byteLength;case li:return i*e*4/s.components*s.byteLength;case Mh:return i*e*4/s.components*s.byteLength;case bc:case Sc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case wc:case Tc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Sh:case Th:return Math.max(i,16)*Math.max(e,8)/4;case bh:case wh:return Math.max(i,8)*Math.max(e,8)/2;case Ah:case Eh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Rh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ch:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ih:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ph:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Lh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Dh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Nh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Uh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Fh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Oh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Bh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case kh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case zh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Vh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Hh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Gh:case Wh:case Xh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case qh:case Yh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Kh:case Zh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ey(i){switch(i){case ci:case Gf:return{byteLength:1,components:1};case Yo:case Wf:case nr:return{byteLength:2,components:1};case xh:case yh:return{byteLength:2,components:4};case tr:case gh:case bi:return{byteLength:4,components:1};case Xf:case qf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function q0(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Cy(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],x=u[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let x=u[d];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Iy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Py=`#ifdef USE_ALPHAHASH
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
#endif`,Ly=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ny=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Uy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fy=`#ifdef USE_AOMAP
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
#endif`,Oy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,By=`#ifdef USE_BATCHING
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
#endif`,ky=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gy=`#ifdef USE_IRIDESCENCE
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
#endif`,Wy=`#ifdef USE_BUMPMAP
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
#endif`,Xy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ky=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zy=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,jy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Jy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$y=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Qy=`#define PI 3.141592653589793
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
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,e_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,t_=`vec3 transformedNormal = objectNormal;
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
#endif`,n_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,i_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,s_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,r_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,o_="gl_FragColor = linearToOutputTexel( gl_FragColor );",a_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,c_=`#ifdef USE_ENVMAP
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
#endif`,l_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,h_=`#ifdef USE_ENVMAP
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
#endif`,u_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,f_=`#ifdef USE_ENVMAP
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
#endif`,d_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,p_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,m_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,g_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,x_=`#ifdef USE_GRADIENTMAP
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
}`,y_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,__=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,v_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,M_=`uniform bool receiveShadow;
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
#endif`,b_=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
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
#endif`,S_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,w_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,T_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,A_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,E_=`PhysicalMaterial material;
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
#endif`,R_=`struct PhysicalMaterial {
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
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
}`,C_=`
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
#endif`,I_=`#if defined( RE_IndirectDiffuse )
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
#endif`,P_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,L_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,D_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,N_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,U_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,F_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,O_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,B_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,k_=`#if defined( USE_POINTS_UV )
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
#endif`,z_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,V_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,H_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,G_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,W_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,X_=`#ifdef USE_MORPHTARGETS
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
#endif`,q_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Y_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,K_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Z_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,j_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,J_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$_=`#ifdef USE_NORMALMAP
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
#endif`,Q_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ev=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,nv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,iv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ov=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,av=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,uv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,pv=`float getShadowMask() {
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
}`,mv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gv=`#ifdef USE_SKINNING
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
#endif`,xv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yv=`#ifdef USE_SKINNING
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
#endif`,_v=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sv=`#ifdef USE_TRANSMISSION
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
#endif`,wv=`#ifdef USE_TRANSMISSION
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
#endif`,Tv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Av=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ev=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Cv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Iv=`uniform sampler2D t2D;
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
}`,Pv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Dv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Uv=`#include <common>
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
}`,Fv=`#if DEPTH_PACKING == 3200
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
}`,Ov=`#define DISTANCE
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
}`,Bv=`#define DISTANCE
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
}`,kv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vv=`uniform float scale;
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
}`,Hv=`uniform vec3 diffuse;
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
}`,Gv=`#include <common>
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
}`,Wv=`uniform vec3 diffuse;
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
}`,Xv=`#define LAMBERT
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
}`,qv=`#define LAMBERT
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
}`,Yv=`#define MATCAP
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
}`,Kv=`#define MATCAP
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
}`,Zv=`#define NORMAL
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
}`,jv=`#define NORMAL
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
}`,Jv=`#define PHONG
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
}`,$v=`#define PHONG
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
}`,Qv=`#define STANDARD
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
}`,eM=`#define STANDARD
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
}`,tM=`#define TOON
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
}`,nM=`#define TOON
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
}`,iM=`uniform float size;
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
}`,sM=`uniform vec3 diffuse;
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
}`,rM=`#include <common>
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
}`,oM=`uniform vec3 color;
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
}`,aM=`uniform float rotation;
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
}`,cM=`uniform vec3 diffuse;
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
}`,gt={alphahash_fragment:Iy,alphahash_pars_fragment:Py,alphamap_fragment:Ly,alphamap_pars_fragment:Dy,alphatest_fragment:Ny,alphatest_pars_fragment:Uy,aomap_fragment:Fy,aomap_pars_fragment:Oy,batching_pars_vertex:By,batching_vertex:ky,begin_vertex:zy,beginnormal_vertex:Vy,bsdfs:Hy,iridescence_fragment:Gy,bumpmap_pars_fragment:Wy,clipping_planes_fragment:Xy,clipping_planes_pars_fragment:qy,clipping_planes_pars_vertex:Yy,clipping_planes_vertex:Ky,color_fragment:Zy,color_pars_fragment:jy,color_pars_vertex:Jy,color_vertex:$y,common:Qy,cube_uv_reflection_fragment:e_,defaultnormal_vertex:t_,displacementmap_pars_vertex:n_,displacementmap_vertex:i_,emissivemap_fragment:s_,emissivemap_pars_fragment:r_,colorspace_fragment:o_,colorspace_pars_fragment:a_,envmap_fragment:c_,envmap_common_pars_fragment:l_,envmap_pars_fragment:h_,envmap_pars_vertex:u_,envmap_physical_pars_fragment:b_,envmap_vertex:f_,fog_vertex:d_,fog_pars_vertex:p_,fog_fragment:m_,fog_pars_fragment:g_,gradientmap_pars_fragment:x_,lightmap_pars_fragment:y_,lights_lambert_fragment:__,lights_lambert_pars_fragment:v_,lights_pars_begin:M_,lights_toon_fragment:S_,lights_toon_pars_fragment:w_,lights_phong_fragment:T_,lights_phong_pars_fragment:A_,lights_physical_fragment:E_,lights_physical_pars_fragment:R_,lights_fragment_begin:C_,lights_fragment_maps:I_,lights_fragment_end:P_,logdepthbuf_fragment:L_,logdepthbuf_pars_fragment:D_,logdepthbuf_pars_vertex:N_,logdepthbuf_vertex:U_,map_fragment:F_,map_pars_fragment:O_,map_particle_fragment:B_,map_particle_pars_fragment:k_,metalnessmap_fragment:z_,metalnessmap_pars_fragment:V_,morphinstance_vertex:H_,morphcolor_vertex:G_,morphnormal_vertex:W_,morphtarget_pars_vertex:X_,morphtarget_vertex:q_,normal_fragment_begin:Y_,normal_fragment_maps:K_,normal_pars_fragment:Z_,normal_pars_vertex:j_,normal_vertex:J_,normalmap_pars_fragment:$_,clearcoat_normal_fragment_begin:Q_,clearcoat_normal_fragment_maps:ev,clearcoat_pars_fragment:tv,iridescence_pars_fragment:nv,opaque_fragment:iv,packing:sv,premultiplied_alpha_fragment:rv,project_vertex:ov,dithering_fragment:av,dithering_pars_fragment:cv,roughnessmap_fragment:lv,roughnessmap_pars_fragment:hv,shadowmap_pars_fragment:uv,shadowmap_pars_vertex:fv,shadowmap_vertex:dv,shadowmask_pars_fragment:pv,skinbase_vertex:mv,skinning_pars_vertex:gv,skinning_vertex:xv,skinnormal_vertex:yv,specularmap_fragment:_v,specularmap_pars_fragment:vv,tonemapping_fragment:Mv,tonemapping_pars_fragment:bv,transmission_fragment:Sv,transmission_pars_fragment:wv,uv_pars_fragment:Tv,uv_pars_vertex:Av,uv_vertex:Ev,worldpos_vertex:Rv,background_vert:Cv,background_frag:Iv,backgroundCube_vert:Pv,backgroundCube_frag:Lv,cube_vert:Dv,cube_frag:Nv,depth_vert:Uv,depth_frag:Fv,distanceRGBA_vert:Ov,distanceRGBA_frag:Bv,equirect_vert:kv,equirect_frag:zv,linedashed_vert:Vv,linedashed_frag:Hv,meshbasic_vert:Gv,meshbasic_frag:Wv,meshlambert_vert:Xv,meshlambert_frag:qv,meshmatcap_vert:Yv,meshmatcap_frag:Kv,meshnormal_vert:Zv,meshnormal_frag:jv,meshphong_vert:Jv,meshphong_frag:$v,meshphysical_vert:Qv,meshphysical_frag:eM,meshtoon_vert:tM,meshtoon_frag:nM,points_vert:iM,points_frag:sM,shadow_vert:rM,shadow_frag:oM,sprite_vert:aM,sprite_frag:cM},ke={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pt}},envmap:{envMap:{value:null},envMapRotation:{value:new pt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pt},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0},uvTransform:{value:new pt}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}}},is={basic:{uniforms:Bn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:gt.meshbasic_vert,fragmentShader:gt.meshbasic_frag},lambert:{uniforms:Bn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new We(0)}}]),vertexShader:gt.meshlambert_vert,fragmentShader:gt.meshlambert_frag},phong:{uniforms:Bn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30}}]),vertexShader:gt.meshphong_vert,fragmentShader:gt.meshphong_frag},standard:{uniforms:Bn([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag},toon:{uniforms:Bn([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new We(0)}}]),vertexShader:gt.meshtoon_vert,fragmentShader:gt.meshtoon_frag},matcap:{uniforms:Bn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:gt.meshmatcap_vert,fragmentShader:gt.meshmatcap_frag},points:{uniforms:Bn([ke.points,ke.fog]),vertexShader:gt.points_vert,fragmentShader:gt.points_frag},dashed:{uniforms:Bn([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:gt.linedashed_vert,fragmentShader:gt.linedashed_frag},depth:{uniforms:Bn([ke.common,ke.displacementmap]),vertexShader:gt.depth_vert,fragmentShader:gt.depth_frag},normal:{uniforms:Bn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:gt.meshnormal_vert,fragmentShader:gt.meshnormal_frag},sprite:{uniforms:Bn([ke.sprite,ke.fog]),vertexShader:gt.sprite_vert,fragmentShader:gt.sprite_frag},background:{uniforms:{uvTransform:{value:new pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:gt.background_vert,fragmentShader:gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pt}},vertexShader:gt.backgroundCube_vert,fragmentShader:gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:gt.cube_vert,fragmentShader:gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:gt.equirect_vert,fragmentShader:gt.equirect_frag},distanceRGBA:{uniforms:Bn([ke.common,ke.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:gt.distanceRGBA_vert,fragmentShader:gt.distanceRGBA_frag},shadow:{uniforms:Bn([ke.lights,ke.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:gt.shadow_vert,fragmentShader:gt.shadow_frag}};is.physical={uniforms:Bn([is.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pt},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pt},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pt},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pt},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pt},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pt}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag};var $h={r:0,b:0,g:0},Yr=new Zn,lM=new st;function hM(i,e,t,n,s,r,o){let a=new We(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function p(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?t:e).get(y)),y}function x(_){let y=!1,b=p(_);b===null?m(a,l):b&&b.isColor&&(m(b,1),y=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(_,y){let b=p(y);b&&(b.isCubeTexture||b.mapping===Mc)?(h===void 0&&(h=new dt(new Mi(1,1,1),new Rn({name:"BackgroundCubeMaterial",uniforms:qr(is.backgroundCube.uniforms),vertexShader:is.backgroundCube.vertexShader,fragmentShader:is.backgroundCube.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,A,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Yr.copy(y.backgroundRotation),Yr.x*=-1,Yr.y*=-1,Yr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Yr.y*=-1,Yr.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(lM.makeRotationFromEuler(Yr)),h.material.toneMapped=St.getTransfer(b.colorSpace)!==Nt,(u!==b||f!==b.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=b,f=b.version,d=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new dt(new ai(2,2),new Rn({name:"BackgroundMaterial",uniforms:qr(is.background.uniforms),vertexShader:is.background.vertexShader,fragmentShader:is.background.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=St.getTransfer(b.colorSpace)!==Nt,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||f!==b.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=b,f=b.version,d=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function m(_,y){_.getRGB($h,td(i)),n.buffers.color.setClear($h.r,$h.g,$h.b,y,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),l=y,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,m(a,l)},render:x,addToRenderList:g,dispose:v}}function uM(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(M,L,O,z,Y){let K=!1,F=u(z,O,L);r!==F&&(r=F,c(r.object)),K=d(M,z,O,Y),K&&p(M,z,O,Y),Y!==null&&e.update(Y,i.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,y(M,L,O,z),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,L,O){let z=O.wireframe===!0,Y=n[M.id];Y===void 0&&(Y={},n[M.id]=Y);let K=Y[L.id];K===void 0&&(K={},Y[L.id]=K);let F=K[z];return F===void 0&&(F=f(l()),K[z]=F),F}function f(M){let L=[],O=[],z=[];for(let Y=0;Y<t;Y++)L[Y]=0,O[Y]=0,z[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:O,attributeDivisors:z,object:M,attributes:{},index:null}}function d(M,L,O,z){let Y=r.attributes,K=L.attributes,F=0,q=O.getAttributes();for(let B in q)if(q[B].location>=0){let X=Y[B],ie=K[B];if(ie===void 0&&(B==="instanceMatrix"&&M.instanceMatrix&&(ie=M.instanceMatrix),B==="instanceColor"&&M.instanceColor&&(ie=M.instanceColor)),X===void 0||X.attribute!==ie||ie&&X.data!==ie.data)return!0;F++}return r.attributesNum!==F||r.index!==z}function p(M,L,O,z){let Y={},K=L.attributes,F=0,q=O.getAttributes();for(let B in q)if(q[B].location>=0){let X=K[B];X===void 0&&(B==="instanceMatrix"&&M.instanceMatrix&&(X=M.instanceMatrix),B==="instanceColor"&&M.instanceColor&&(X=M.instanceColor));let ie={};ie.attribute=X,X&&X.data&&(ie.data=X.data),Y[B]=ie,F++}r.attributes=Y,r.attributesNum=F,r.index=z}function x(){let M=r.newAttributes;for(let L=0,O=M.length;L<O;L++)M[L]=0}function g(M){m(M,0)}function m(M,L){let O=r.newAttributes,z=r.enabledAttributes,Y=r.attributeDivisors;O[M]=1,z[M]===0&&(i.enableVertexAttribArray(M),z[M]=1),Y[M]!==L&&(i.vertexAttribDivisor(M,L),Y[M]=L)}function v(){let M=r.newAttributes,L=r.enabledAttributes;for(let O=0,z=L.length;O<z;O++)L[O]!==M[O]&&(i.disableVertexAttribArray(O),L[O]=0)}function _(M,L,O,z,Y,K,F){F===!0?i.vertexAttribIPointer(M,L,O,Y,K):i.vertexAttribPointer(M,L,O,z,Y,K)}function y(M,L,O,z){x();let Y=z.attributes,K=O.getAttributes(),F=L.defaultAttributeValues;for(let q in K){let B=K[q];if(B.location>=0){let J=Y[q];if(J===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(J=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(J=M.instanceColor)),J!==void 0){let X=J.normalized,ie=J.itemSize,Le=e.get(J);if(Le===void 0)continue;let Ne=Le.buffer,be=Le.type,Ue=Le.bytesPerElement,j=be===i.INT||be===i.UNSIGNED_INT||J.gpuType===gh;if(J.isInterleavedBufferAttribute){let $=J.data,Se=$.stride,Oe=J.offset;if($.isInstancedInterleavedBuffer){for(let ge=0;ge<B.locationSize;ge++)m(B.location+ge,$.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let ge=0;ge<B.locationSize;ge++)g(B.location+ge);i.bindBuffer(i.ARRAY_BUFFER,Ne);for(let ge=0;ge<B.locationSize;ge++)_(B.location+ge,ie/B.locationSize,be,X,Se*Ue,(Oe+ie/B.locationSize*ge)*Ue,j)}else{if(J.isInstancedBufferAttribute){for(let $=0;$<B.locationSize;$++)m(B.location+$,J.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let $=0;$<B.locationSize;$++)g(B.location+$);i.bindBuffer(i.ARRAY_BUFFER,Ne);for(let $=0;$<B.locationSize;$++)_(B.location+$,ie/B.locationSize,be,X,ie*Ue,ie/B.locationSize*$*Ue,j)}}else if(F!==void 0){let X=F[q];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(B.location,X);break;case 3:i.vertexAttrib3fv(B.location,X);break;case 4:i.vertexAttrib4fv(B.location,X);break;default:i.vertexAttrib1fv(B.location,X)}}}}v()}function b(){T();for(let M in n){let L=n[M];for(let O in L){let z=L[O];for(let Y in z)h(z[Y].object),delete z[Y];delete L[O]}delete n[M]}}function w(M){if(n[M.id]===void 0)return;let L=n[M.id];for(let O in L){let z=L[O];for(let Y in z)h(z[Y].object),delete z[Y];delete L[O]}delete n[M.id]}function A(M){for(let L in n){let O=n[L];if(O[M.id]===void 0)continue;let z=O[M.id];for(let Y in z)h(z[Y].object),delete z[Y];delete O[M.id]}}function T(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:S,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function fM(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];t.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)o(c[p],h[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let p=0;for(let x=0;x<u;x++)p+=h[x]*f[x];t.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function dM(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==li&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let T=A===nr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==ci&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==bi&&!T)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=p>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:b,maxSamples:w}}function pM(i){let e=this,t=null,n=0,s=!1,r=!1,o=new _i,a=new pt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let v=r?0:n,_=v*4,y=m.clippingState||null;l.value=y,y=h(p,f,_,d);for(let b=0;b!==_;++b)y[b]=t[b];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=d+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,y=d;_!==x;++_,y+=4)o.copy(u[_]).applyMatrix4(v,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function mM(i){let e=new WeakMap;function t(o,a){return a===dh?o.mapping=Gr:a===ph&&(o.mapping=Wr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===dh||a===ph)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Vl(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var ea=4,S0=[.125,.215,.35,.446,.526,.582],jr=20,od=new Hr,w0=new We,ad=null,cd=0,ld=0,hd=!1,Zr=(1+Math.sqrt(5))/2,Qo=1/Zr,T0=[new P(-Zr,Qo,0),new P(Zr,Qo,0),new P(-Qo,0,Zr),new P(Qo,0,Zr),new P(0,Zr,-Qo),new P(0,Zr,Qo),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],gM=new P,na=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=gM}=r;ad=this._renderer.getRenderTarget(),cd=this._renderer.getActiveCubeFace(),ld=this._renderer.getActiveMipmapLevel(),hd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=R0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=E0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ad,cd,ld),this._renderer.xr.enabled=hd,e.scissorTest=!1,Qh(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Gr||e.mapping===Wr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ad=this._renderer.getRenderTarget(),cd=this._renderer.getActiveCubeFace(),ld=this._renderer.getActiveMipmapLevel(),hd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:An,minFilter:An,generateMipmaps:!1,type:nr,format:li,colorSpace:En,depthBuffer:!1},s=A0(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=A0(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=xM(r)),this._blurMaterial=yM(r,e,t)}return s}_compileMaterial(e){let t=new dt(this._lodPlanes[0],e);this._renderer.compile(t,od)}_sceneToCubeUV(e,t,n,s,r){let l=new Vt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(w0),u.toneMapping=Rs,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new It({name:"PMREM.Background",side:Cn,depthWrite:!1,depthTest:!1}),g=new dt(new Mi,x),m=!1,v=e.background;v?v.isColor&&(x.color.copy(v),e.background=null,m=!0):(x.color.copy(w0),m=!0);for(let _=0;_<6;_++){let y=_%3;y===0?(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[_],r.y,r.z)):y===1?(l.up.set(0,0,c[_]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[_],r.z)):(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[_]));let b=this._cubeSize;Qh(s,y*b,_>2?b:0,b,b),u.setRenderTarget(s),m&&u.render(g,l),u.render(e,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Gr||e.mapping===Wr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=R0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=E0());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new dt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Qh(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,od)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=T0[(s-r-1)%T0.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new dt(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*jr-1),x=r/p,g=isFinite(r)?1+Math.floor(h*x):jr;g>jr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${jr}`);let m=[],v=0;for(let A=0;A<jr;++A){let T=A/x,S=Math.exp(-T*T/2);m.push(S),A===0?v+=S:A<g&&(v+=2*S)}for(let A=0;A<m.length;A++)m[A]=m[A]/v;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=p,f.mipInt.value=_-n;let y=this._sizeLods[s],b=3*y*(s>_-ea?s-_+ea:0),w=4*(this._cubeSize-y);Qh(t,b,w,3*y,2*y),l.setRenderTarget(t),l.render(u,od)}};function xM(i){let e=[],t=[],n=[],s=i,r=i-ea+1+S0.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-ea?l=S0[o-i+ea-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,p=6,x=3,g=2,m=1,v=new Float32Array(x*p*d),_=new Float32Array(g*p*d),y=new Float32Array(m*p*d);for(let w=0;w<d;w++){let A=w%3*2/3-1,T=w>2?0:-1,S=[A,T,0,A+2/3,T,0,A+2/3,T+1,0,A,T,0,A+2/3,T+1,0,A,T+1,0];v.set(S,x*p*w),_.set(f,g*p*w);let M=[w,w,w,w,w,w];y.set(M,m*p*w)}let b=new Pt;b.setAttribute("position",new Tt(v,x)),b.setAttribute("uv",new Tt(_,g)),b.setAttribute("faceIndex",new Tt(y,m)),e.push(b),s>ea&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function A0(i,e,t){let n=new Kn(i,e,t);return n.texture.mapping=Mc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Qh(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function yM(i,e,t){let n=new Float32Array(jr),s=new P(0,1,0);return new Rn({name:"SphericalGaussianBlur",defines:{n:jr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:vd(),fragmentShader:`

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
		`,blending:Es,depthTest:!1,depthWrite:!1})}function E0(){return new Rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vd(),fragmentShader:`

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
		`,blending:Es,depthTest:!1,depthWrite:!1})}function R0(){return new Rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Es,depthTest:!1,depthWrite:!1})}function vd(){return`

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
	`}function _M(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===dh||l===ph,h=l===Gr||l===Wr;if(c||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new na(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new na(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function vM(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Fo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function MM(i,e,t,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let p in f.attributes)e.remove(f.attributes[p]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,p=u.attributes.position,x=0;if(d!==null){let v=d.array;x=d.version;for(let _=0,y=v.length;_<y;_+=3){let b=v[_+0],w=v[_+1],A=v[_+2];f.push(b,w,w,A,A,b)}}else if(p!==void 0){let v=p.array;x=p.version;for(let _=0,y=v.length/3-1;_<y;_+=3){let b=_+0,w=_+1,A=_+2;f.push(b,w,w,A,A,b)}}else return;let g=new(ed(f)?Ga:Rr)(f,1);g.version=x;let m=r.get(u);m&&e.remove(m),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function bM(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function c(f,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,f*o,p),t.update(d,n,p))}function h(f,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];t.update(g,n,1)}function u(f,d,p,x){if(p===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)c(f[m]/o,d[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,p);let m=0;for(let v=0;v<p;v++)m+=d[v]*x[v];t.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function SM(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function wM(i,e,t){let n=new WeakMap,s=new lt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let S=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],_=0;d===!0&&(_=1),p===!0&&(_=2),x===!0&&(_=3);let y=a.attributes.position.count*_,b=1;y>e.maxTextureSize&&(b=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let w=new Float32Array(y*b*4*u),A=new Va(w,y,b,u);A.type=bi,A.needsUpdate=!0;let T=_*4;for(let M=0;M<u;M++){let L=g[M],O=m[M],z=v[M],Y=y*b*4*M;for(let K=0;K<L.count;K++){let F=K*T;d===!0&&(s.fromBufferAttribute(L,K),w[Y+F+0]=s.x,w[Y+F+1]=s.y,w[Y+F+2]=s.z,w[Y+F+3]=0),p===!0&&(s.fromBufferAttribute(O,K),w[Y+F+4]=s.x,w[Y+F+5]=s.y,w[Y+F+6]=s.z,w[Y+F+7]=0),x===!0&&(s.fromBufferAttribute(z,K),w[Y+F+8]=s.x,w[Y+F+9]=s.y,w[Y+F+10]=s.z,w[Y+F+11]=z.itemSize===4?s.w:1)}}f={count:u,texture:A,size:new me(y,b)},n.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function TM(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Y0=new dn,C0=new Ja(1,1),K0=new Va,Z0=new kl,j0=new Xa,I0=[],P0=[],L0=new Float32Array(16),D0=new Float32Array(9),N0=new Float32Array(4);function ia(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=I0[s];if(r===void 0&&(r=new Float32Array(s),I0[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function pn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function mn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function nu(i,e){let t=P0[e];t===void 0&&(t=new Int32Array(e),P0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function AM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function EM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;i.uniform2fv(this.addr,e),mn(t,e)}}function RM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(pn(t,e))return;i.uniform3fv(this.addr,e),mn(t,e)}}function CM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;i.uniform4fv(this.addr,e),mn(t,e)}}function IM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;N0.set(n),i.uniformMatrix2fv(this.addr,!1,N0),mn(t,n)}}function PM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;D0.set(n),i.uniformMatrix3fv(this.addr,!1,D0),mn(t,n)}}function LM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;L0.set(n),i.uniformMatrix4fv(this.addr,!1,L0),mn(t,n)}}function DM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function NM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;i.uniform2iv(this.addr,e),mn(t,e)}}function UM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;i.uniform3iv(this.addr,e),mn(t,e)}}function FM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;i.uniform4iv(this.addr,e),mn(t,e)}}function OM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function BM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;i.uniform2uiv(this.addr,e),mn(t,e)}}function kM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;i.uniform3uiv(this.addr,e),mn(t,e)}}function zM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;i.uniform4uiv(this.addr,e),mn(t,e)}}function VM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(C0.compareFunction=Jf,r=C0):r=Y0,t.setTexture2D(e||r,s)}function HM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Z0,s)}function GM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||j0,s)}function WM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||K0,s)}function XM(i){switch(i){case 5126:return AM;case 35664:return EM;case 35665:return RM;case 35666:return CM;case 35674:return IM;case 35675:return PM;case 35676:return LM;case 5124:case 35670:return DM;case 35667:case 35671:return NM;case 35668:case 35672:return UM;case 35669:case 35673:return FM;case 5125:return OM;case 36294:return BM;case 36295:return kM;case 36296:return zM;case 35678:case 36198:case 36298:case 36306:case 35682:return VM;case 35679:case 36299:case 36307:return HM;case 35680:case 36300:case 36308:case 36293:return GM;case 36289:case 36303:case 36311:case 36292:return WM}}function qM(i,e){i.uniform1fv(this.addr,e)}function YM(i,e){let t=ia(e,this.size,2);i.uniform2fv(this.addr,t)}function KM(i,e){let t=ia(e,this.size,3);i.uniform3fv(this.addr,t)}function ZM(i,e){let t=ia(e,this.size,4);i.uniform4fv(this.addr,t)}function jM(i,e){let t=ia(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function JM(i,e){let t=ia(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function $M(i,e){let t=ia(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function QM(i,e){i.uniform1iv(this.addr,e)}function e2(i,e){i.uniform2iv(this.addr,e)}function t2(i,e){i.uniform3iv(this.addr,e)}function n2(i,e){i.uniform4iv(this.addr,e)}function i2(i,e){i.uniform1uiv(this.addr,e)}function s2(i,e){i.uniform2uiv(this.addr,e)}function r2(i,e){i.uniform3uiv(this.addr,e)}function o2(i,e){i.uniform4uiv(this.addr,e)}function a2(i,e,t){let n=this.cache,s=e.length,r=nu(t,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Y0,r[o])}function c2(i,e,t){let n=this.cache,s=e.length,r=nu(t,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Z0,r[o])}function l2(i,e,t){let n=this.cache,s=e.length,r=nu(t,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||j0,r[o])}function h2(i,e,t){let n=this.cache,s=e.length,r=nu(t,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||K0,r[o])}function u2(i){switch(i){case 5126:return qM;case 35664:return YM;case 35665:return KM;case 35666:return ZM;case 35674:return jM;case 35675:return JM;case 35676:return $M;case 5124:case 35670:return QM;case 35667:case 35671:return e2;case 35668:case 35672:return t2;case 35669:case 35673:return n2;case 5125:return i2;case 36294:return s2;case 36295:return r2;case 36296:return o2;case 35678:case 36198:case 36298:case 36306:case 35682:return a2;case 35679:case 36299:case 36307:return c2;case 35680:case 36300:case 36308:case 36293:return l2;case 36289:case 36303:case 36311:case 36292:return h2}}var fd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=XM(t.type)}},dd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=u2(t.type)}},pd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},ud=/(\w+)(\])?(\[|\.)?/g;function U0(i,e){i.seq.push(e),i.map[e.id]=e}function f2(i,e,t){let n=i.name,s=n.length;for(ud.lastIndex=0;;){let r=ud.exec(n),o=ud.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){U0(t,c===void 0?new fd(a,i,e):new dd(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new pd(a),U0(t,u)),t=u}}}var ta=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);f2(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function F0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var d2=37297,p2=0;function m2(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var O0=new pt;function g2(i){St._getMatrix(O0,St.workingColorSpace,i);let e=`mat3( ${O0.elements.map(t=>t.toFixed(4))} )`;switch(St.getTransfer(i)){case ka:return[e,"LinearTransferOETF"];case Nt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function B0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+m2(i.getShaderSource(e),a)}else return r}function x2(i,e){let t=g2(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function y2(i,e){let t;switch(e){case Km:t="Linear";break;case Zm:t="Reinhard";break;case jm:t="Cineon";break;case Jm:t="ACESFilmic";break;case Qm:t="AgX";break;case e0:t="Neutral";break;case $m:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var eu=new P;function _2(){St.getLuminanceCoefficients(eu);let i=eu.x.toFixed(4),e=eu.y.toFixed(4),t=eu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function v2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rc).join(`
`)}function M2(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function b2(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Rc(i){return i!==""}function k0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function z0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var S2=/^[ \t]*#include +<([\w\d./]+)>/gm;function md(i){return i.replace(S2,T2)}var w2=new Map;function T2(i,e){let t=gt[e];if(t===void 0){let n=w2.get(e);if(n!==void 0)t=gt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return md(t)}var A2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function V0(i){return i.replace(A2,E2)}function E2(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function H0(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function R2(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===kf?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Em?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ns&&(e="SHADOWMAP_TYPE_VSM"),e}function C2(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Gr:case Wr:e="ENVMAP_TYPE_CUBE";break;case Mc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function I2(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Wr:e="ENVMAP_MODE_REFRACTION";break}return e}function P2(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case fh:e="ENVMAP_BLENDING_MULTIPLY";break;case qm:e="ENVMAP_BLENDING_MIX";break;case Ym:e="ENVMAP_BLENDING_ADD";break}return e}function L2(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function D2(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=R2(t),c=C2(t),h=I2(t),u=P2(t),f=L2(t),d=v2(t),p=M2(r),x=s.createProgram(),g,m,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Rc).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Rc).join(`
`),m.length>0&&(m+=`
`)):(g=[H0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rc).join(`
`),m=[H0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Rs?"#define TONE_MAPPING":"",t.toneMapping!==Rs?gt.tonemapping_pars_fragment:"",t.toneMapping!==Rs?y2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",gt.colorspace_pars_fragment,x2("linearToOutputTexel",t.outputColorSpace),_2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Rc).join(`
`)),o=md(o),o=k0(o,t),o=z0(o,t),a=md(a),a=k0(a,t),a=z0(a,t),o=V0(o),a=V0(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===$f?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===$f?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=v+g+o,y=v+m+a,b=F0(s,s.VERTEX_SHADER,_),w=F0(s,s.FRAGMENT_SHADER,y);s.attachShader(x,b),s.attachShader(x,w),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(L){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(x)||"",z=s.getShaderInfoLog(b)||"",Y=s.getShaderInfoLog(w)||"",K=O.trim(),F=z.trim(),q=Y.trim(),B=!0,J=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,b,w);else{let X=B0(s,b,"vertex"),ie=B0(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+K+`
`+X+`
`+ie)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):(F===""||q==="")&&(J=!1);J&&(L.diagnostics={runnable:B,programLog:K,vertexShader:{log:F,prefix:g},fragmentShader:{log:q,prefix:m}})}s.deleteShader(b),s.deleteShader(w),T=new ta(s,x),S=b2(s,x)}let T;this.getUniforms=function(){return T===void 0&&A(this),T};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,d2)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=p2++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=w,this}var N2=0,gd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new xd(e),t.set(e,n)),n}},xd=class{constructor(e){this.id=N2++,this.code=e,this.usedTimes=0}};function U2(i,e,t,n,s,r,o){let a=new Ha,l=new gd,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,M,L,O,z){let Y=O.fog,K=z.geometry,F=S.isMeshStandardMaterial?O.environment:null,q=(S.isMeshStandardMaterial?t:e).get(S.envMap||F),B=q&&q.mapping===Mc?q.image.height:null,J=p[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let X=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,ie=X!==void 0?X.length:0,Le=0;K.morphAttributes.position!==void 0&&(Le=1),K.morphAttributes.normal!==void 0&&(Le=2),K.morphAttributes.color!==void 0&&(Le=3);let Ne,be,Ue,j;if(J){let wt=is[J];Ne=wt.vertexShader,be=wt.fragmentShader}else Ne=S.vertexShader,be=S.fragmentShader,l.update(S),Ue=l.getVertexShaderID(S),j=l.getFragmentShaderID(S);let $=i.getRenderTarget(),Se=i.state.buffers.depth.getReversed(),Oe=z.isInstancedMesh===!0,ge=z.isBatchedMesh===!0,de=!!S.map,Ie=!!S.matcap,U=!!q,le=!!S.aoMap,ce=!!S.lightMap,se=!!S.bumpMap,re=!!S.normalMap,_e=!!S.displacementMap,ve=!!S.emissiveMap,Ee=!!S.metalnessMap,ot=!!S.roughnessMap,Qe=S.anisotropy>0,N=S.clearcoat>0,E=S.dispersion>0,W=S.iridescence>0,ne=S.sheen>0,V=S.transmission>0,Q=Qe&&!!S.anisotropyMap,he=N&&!!S.clearcoatMap,xe=N&&!!S.clearcoatNormalMap,Re=N&&!!S.clearcoatRoughnessMap,De=W&&!!S.iridescenceMap,pe=W&&!!S.iridescenceThicknessMap,ue=ne&&!!S.sheenColorMap,fe=ne&&!!S.sheenRoughnessMap,Fe=!!S.specularMap,Ce=!!S.specularColorMap,He=!!S.specularIntensityMap,k=V&&!!S.transmissionMap,Te=V&&!!S.thicknessMap,Pe=!!S.gradientMap,Be=!!S.alphaMap,Me=S.alphaTest>0,ae=!!S.alphaHash,qe=!!S.extensions,tt=Rs;S.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(tt=i.toneMapping);let yt={shaderID:J,shaderType:S.type,shaderName:S.name,vertexShader:Ne,fragmentShader:be,defines:S.defines,customVertexShaderID:Ue,customFragmentShaderID:j,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:ge,batchingColor:ge&&z._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&z.instanceColor!==null,instancingMorph:Oe&&z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:$===null?i.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:En,alphaToCoverage:!!S.alphaToCoverage,map:de,matcap:Ie,envMap:U,envMapMode:U&&q.mapping,envMapCubeUVHeight:B,aoMap:le,lightMap:ce,bumpMap:se,normalMap:re,displacementMap:f&&_e,emissiveMap:ve,normalMapObjectSpace:re&&S.normalMapType===r0,normalMapTangentSpace:re&&S.normalMapType===jh,metalnessMap:Ee,roughnessMap:ot,anisotropy:Qe,anisotropyMap:Q,clearcoat:N,clearcoatMap:he,clearcoatNormalMap:xe,clearcoatRoughnessMap:Re,dispersion:E,iridescence:W,iridescenceMap:De,iridescenceThicknessMap:pe,sheen:ne,sheenColorMap:ue,sheenRoughnessMap:fe,specularMap:Fe,specularColorMap:Ce,specularIntensityMap:He,transmission:V,transmissionMap:k,thicknessMap:Te,gradientMap:Pe,opaque:S.transparent===!1&&S.blending===br&&S.alphaToCoverage===!1,alphaMap:Be,alphaTest:Me,alphaHash:ae,combine:S.combine,mapUv:de&&x(S.map.channel),aoMapUv:le&&x(S.aoMap.channel),lightMapUv:ce&&x(S.lightMap.channel),bumpMapUv:se&&x(S.bumpMap.channel),normalMapUv:re&&x(S.normalMap.channel),displacementMapUv:_e&&x(S.displacementMap.channel),emissiveMapUv:ve&&x(S.emissiveMap.channel),metalnessMapUv:Ee&&x(S.metalnessMap.channel),roughnessMapUv:ot&&x(S.roughnessMap.channel),anisotropyMapUv:Q&&x(S.anisotropyMap.channel),clearcoatMapUv:he&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:xe&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:De&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:fe&&x(S.sheenRoughnessMap.channel),specularMapUv:Fe&&x(S.specularMap.channel),specularColorMapUv:Ce&&x(S.specularColorMap.channel),specularIntensityMapUv:He&&x(S.specularIntensityMap.channel),transmissionMapUv:k&&x(S.transmissionMap.channel),thicknessMapUv:Te&&x(S.thicknessMap.channel),alphaMapUv:Be&&x(S.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(re||Qe),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!K.attributes.uv&&(de||Be),fog:!!Y,useFog:S.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Se,skinning:z.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:Le,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:tt,decodeVideoTexture:de&&S.map.isVideoTexture===!0&&St.getTransfer(S.map.colorSpace)===Nt,decodeVideoTextureEmissive:ve&&S.emissiveMap.isVideoTexture===!0&&St.getTransfer(S.emissiveMap.colorSpace)===Nt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===rn,flipSided:S.side===Cn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:qe&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&S.extensions.multiDraw===!0||ge)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return yt.vertexUv1s=c.has(1),yt.vertexUv2s=c.has(2),yt.vertexUv3s=c.has(3),c.clear(),yt}function m(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let L in S.defines)M.push(L),M.push(S.defines[L]);return S.isRawShaderMaterial===!1&&(v(M,S),_(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function v(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function _(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function y(S){let M=p[S.type],L;if(M){let O=is[M];L=Jh.clone(O.uniforms)}else L=S.uniforms;return L}function b(S,M){let L;for(let O=0,z=h.length;O<z;O++){let Y=h[O];if(Y.cacheKey===M){L=Y,++L.usedTimes;break}}return L===void 0&&(L=new D2(i,M,S,r),h.push(L)),L}function w(S){if(--S.usedTimes===0){let M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function A(S){l.remove(S)}function T(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:y,acquireProgram:b,releaseProgram:w,releaseShaderCache:A,programs:h,dispose:T}}function F2(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function O2(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function G0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function W0(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,d,p,x,g){let m=i[e];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:p,renderOrder:u.renderOrder,z:x,group:g},i[e]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=x,m.group=g),e++,m}function a(u,f,d,p,x,g){let m=o(u,f,d,p,x,g);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):t.push(m)}function l(u,f,d,p,x,g){let m=o(u,f,d,p,x,g);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):t.unshift(m)}function c(u,f){t.length>1&&t.sort(u||O2),n.length>1&&n.sort(f||G0),s.length>1&&s.sort(f||G0)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function B2(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new W0,i.set(n,[o])):s>=r.length?(o=new W0,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function k2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new We};break;case"SpotLight":t={position:new P,direction:new P,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function z2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var V2=0;function H2(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function G2(i){let e=new k2,t=z2(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);let s=new P,r=new st,o=new st;function a(c){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,p=0,x=0,g=0,m=0,v=0,_=0,y=0,b=0,w=0,A=0;c.sort(H2);for(let S=0,M=c.length;S<M;S++){let L=c[S],O=L.color,z=L.intensity,Y=L.distance,K=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=O.r*z,u+=O.g*z,f+=O.b*z;else if(L.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(L.sh.coefficients[F],z);A++}else if(L.isDirectionalLight){let F=e.get(L);if(F.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let q=L.shadow,B=t.get(L);B.shadowIntensity=q.intensity,B.shadowBias=q.bias,B.shadowNormalBias=q.normalBias,B.shadowRadius=q.radius,B.shadowMapSize=q.mapSize,n.directionalShadow[d]=B,n.directionalShadowMap[d]=K,n.directionalShadowMatrix[d]=L.shadow.matrix,v++}n.directional[d]=F,d++}else if(L.isSpotLight){let F=e.get(L);F.position.setFromMatrixPosition(L.matrixWorld),F.color.copy(O).multiplyScalar(z),F.distance=Y,F.coneCos=Math.cos(L.angle),F.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),F.decay=L.decay,n.spot[x]=F;let q=L.shadow;if(L.map&&(n.spotLightMap[b]=L.map,b++,q.updateMatrices(L),L.castShadow&&w++),n.spotLightMatrix[x]=q.matrix,L.castShadow){let B=t.get(L);B.shadowIntensity=q.intensity,B.shadowBias=q.bias,B.shadowNormalBias=q.normalBias,B.shadowRadius=q.radius,B.shadowMapSize=q.mapSize,n.spotShadow[x]=B,n.spotShadowMap[x]=K,y++}x++}else if(L.isRectAreaLight){let F=e.get(L);F.color.copy(O).multiplyScalar(z),F.halfWidth.set(L.width*.5,0,0),F.halfHeight.set(0,L.height*.5,0),n.rectArea[g]=F,g++}else if(L.isPointLight){let F=e.get(L);if(F.color.copy(L.color).multiplyScalar(L.intensity),F.distance=L.distance,F.decay=L.decay,L.castShadow){let q=L.shadow,B=t.get(L);B.shadowIntensity=q.intensity,B.shadowBias=q.bias,B.shadowNormalBias=q.normalBias,B.shadowRadius=q.radius,B.shadowMapSize=q.mapSize,B.shadowCameraNear=q.camera.near,B.shadowCameraFar=q.camera.far,n.pointShadow[p]=B,n.pointShadowMap[p]=K,n.pointShadowMatrix[p]=L.shadow.matrix,_++}n.point[p]=F,p++}else if(L.isHemisphereLight){let F=e.get(L);F.skyColor.copy(L.color).multiplyScalar(z),F.groundColor.copy(L.groundColor).multiplyScalar(z),n.hemi[m]=F,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ke.LTC_FLOAT_1,n.rectAreaLTC2=ke.LTC_FLOAT_2):(n.rectAreaLTC1=ke.LTC_HALF_1,n.rectAreaLTC2=ke.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let T=n.hash;(T.directionalLength!==d||T.pointLength!==p||T.spotLength!==x||T.rectAreaLength!==g||T.hemiLength!==m||T.numDirectionalShadows!==v||T.numPointShadows!==_||T.numSpotShadows!==y||T.numSpotMaps!==b||T.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=y+b-w,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=A,T.directionalLength=d,T.pointLength=p,T.spotLength=x,T.rectAreaLength=g,T.hemiLength=m,T.numDirectionalShadows=v,T.numPointShadows=_,T.numSpotShadows=y,T.numSpotMaps=b,T.numLightProbes=A,n.version=V2++)}function l(c,h){let u=0,f=0,d=0,p=0,x=0,g=h.matrixWorldInverse;for(let m=0,v=c.length;m<v;m++){let _=c[m];if(_.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),u++}else if(_.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),d++}else if(_.isRectAreaLight){let y=n.rectArea[p];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),p++}else if(_.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:n}}function X0(i){let e=new G2(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function W2(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new X0(i),e.set(s,[a])):r>=o.length?(a=new X0(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var X2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,q2=`uniform sampler2D shadow_pass;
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
}`;function Y2(i,e,t){let n=new $s,s=new me,r=new me,o=new lt,a=new jl({depthPacking:s0}),l=new Jl,c={},h=t.maxTextureSize,u={[Mn]:Cn,[Cn]:Mn,[rn]:rn},f=new Rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:X2,fragmentShader:q2}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Pt;p.setAttribute("position",new Tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new dt(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kf;let m=this.type;this.render=function(w,A,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;let S=i.getRenderTarget(),M=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Es),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let z=m!==ns&&this.type===ns,Y=m===ns&&this.type!==ns;for(let K=0,F=w.length;K<F;K++){let q=w[K],B=q.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let J=B.getFrameExtents();if(s.multiply(J),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,B.mapSize.y=r.y)),B.map===null||z===!0||Y===!0){let ie=this.type!==ns?{minFilter:Tn,magFilter:Tn}:{};B.map!==null&&B.map.dispose(),B.map=new Kn(s.x,s.y,ie),B.map.texture.name=q.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();let X=B.getViewportCount();for(let ie=0;ie<X;ie++){let Le=B.getViewport(ie);o.set(r.x*Le.x,r.y*Le.y,r.x*Le.z,r.y*Le.w),O.viewport(o),B.updateMatrices(q,ie),n=B.getFrustum(),y(A,T,B.camera,q,this.type)}B.isPointLightShadow!==!0&&this.type===ns&&v(B,T),B.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(S,M,L)};function v(w,A){let T=e.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Kn(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(A,null,T,f,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(A,null,T,d,x,null)}function _(w,A,T,S){let M=null,L=T.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)M=L;else if(M=T.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let O=M.uuid,z=A.uuid,Y=c[O];Y===void 0&&(Y={},c[O]=Y);let K=Y[z];K===void 0&&(K=M.clone(),Y[z]=K,A.addEventListener("dispose",b)),M=K}if(M.visible=A.visible,M.wireframe=A.wireframe,S===ns?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:u[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,T.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let O=i.properties.get(M);O.light=T}return M}function y(w,A,T,S,M){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===ns)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,w.matrixWorld);let z=e.update(w),Y=w.material;if(Array.isArray(Y)){let K=z.groups;for(let F=0,q=K.length;F<q;F++){let B=K[F],J=Y[B.materialIndex];if(J&&J.visible){let X=_(w,J,S,M);w.onBeforeShadow(i,w,A,T,z,X,B),i.renderBufferDirect(T,null,z,X,w,B),w.onAfterShadow(i,w,A,T,z,X,B)}}}else if(Y.visible){let K=_(w,Y,S,M);w.onBeforeShadow(i,w,A,T,z,K,null),i.renderBufferDirect(T,null,z,K,w,null),w.onAfterShadow(i,w,A,T,z,K,null)}}let O=w.children;for(let z=0,Y=O.length;z<Y;z++)y(O[z],A,T,S,M)}function b(w){w.target.removeEventListener("dispose",b);for(let T in c){let S=c[T],M=w.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var K2={[rh]:oh,[ah]:hh,[ch]:uh,[Sr]:lh,[oh]:rh,[hh]:ah,[uh]:ch,[lh]:Sr};function Z2(i,e){function t(){let k=!1,Te=new lt,Pe=null,Be=new lt(0,0,0,0);return{setMask:function(Me){Pe!==Me&&!k&&(i.colorMask(Me,Me,Me,Me),Pe=Me)},setLocked:function(Me){k=Me},setClear:function(Me,ae,qe,tt,yt){yt===!0&&(Me*=tt,ae*=tt,qe*=tt),Te.set(Me,ae,qe,tt),Be.equals(Te)===!1&&(i.clearColor(Me,ae,qe,tt),Be.copy(Te))},reset:function(){k=!1,Pe=null,Be.set(-1,0,0,0)}}}function n(){let k=!1,Te=!1,Pe=null,Be=null,Me=null;return{setReversed:function(ae){if(Te!==ae){let qe=e.get("EXT_clip_control");ae?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT),Te=ae;let tt=Me;Me=null,this.setClear(tt)}},getReversed:function(){return Te},setTest:function(ae){ae?$(i.DEPTH_TEST):Se(i.DEPTH_TEST)},setMask:function(ae){Pe!==ae&&!k&&(i.depthMask(ae),Pe=ae)},setFunc:function(ae){if(Te&&(ae=K2[ae]),Be!==ae){switch(ae){case rh:i.depthFunc(i.NEVER);break;case oh:i.depthFunc(i.ALWAYS);break;case ah:i.depthFunc(i.LESS);break;case Sr:i.depthFunc(i.LEQUAL);break;case ch:i.depthFunc(i.EQUAL);break;case lh:i.depthFunc(i.GEQUAL);break;case hh:i.depthFunc(i.GREATER);break;case uh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Be=ae}},setLocked:function(ae){k=ae},setClear:function(ae){Me!==ae&&(Te&&(ae=1-ae),i.clearDepth(ae),Me=ae)},reset:function(){k=!1,Pe=null,Be=null,Me=null,Te=!1}}}function s(){let k=!1,Te=null,Pe=null,Be=null,Me=null,ae=null,qe=null,tt=null,yt=null;return{setTest:function(wt){k||(wt?$(i.STENCIL_TEST):Se(i.STENCIL_TEST))},setMask:function(wt){Te!==wt&&!k&&(i.stencilMask(wt),Te=wt)},setFunc:function(wt,fn,sn){(Pe!==wt||Be!==fn||Me!==sn)&&(i.stencilFunc(wt,fn,sn),Pe=wt,Be=fn,Me=sn)},setOp:function(wt,fn,sn){(ae!==wt||qe!==fn||tt!==sn)&&(i.stencilOp(wt,fn,sn),ae=wt,qe=fn,tt=sn)},setLocked:function(wt){k=wt},setClear:function(wt){yt!==wt&&(i.clearStencil(wt),yt=wt)},reset:function(){k=!1,Te=null,Pe=null,Be=null,Me=null,ae=null,qe=null,tt=null,yt=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],p=null,x=!1,g=null,m=null,v=null,_=null,y=null,b=null,w=null,A=new We(0,0,0),T=0,S=!1,M=null,L=null,O=null,z=null,Y=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,q=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(B)[1]),F=q>=1):B.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),F=q>=2);let J=null,X={},ie=i.getParameter(i.SCISSOR_BOX),Le=i.getParameter(i.VIEWPORT),Ne=new lt().fromArray(ie),be=new lt().fromArray(Le);function Ue(k,Te,Pe,Be){let Me=new Uint8Array(4),ae=i.createTexture();i.bindTexture(k,ae),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qe=0;qe<Pe;qe++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(Te,0,i.RGBA,1,1,Be,0,i.RGBA,i.UNSIGNED_BYTE,Me):i.texImage2D(Te+qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Me);return ae}let j={};j[i.TEXTURE_2D]=Ue(i.TEXTURE_2D,i.TEXTURE_2D,1),j[i.TEXTURE_CUBE_MAP]=Ue(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[i.TEXTURE_2D_ARRAY]=Ue(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),j[i.TEXTURE_3D]=Ue(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),$(i.DEPTH_TEST),o.setFunc(Sr),se(!1),re(Bf),$(i.CULL_FACE),le(Es);function $(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function Se(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function Oe(k,Te){return u[k]!==Te?(i.bindFramebuffer(k,Te),u[k]=Te,k===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Te),k===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Te),!0):!1}function ge(k,Te){let Pe=d,Be=!1;if(k){Pe=f.get(Te),Pe===void 0&&(Pe=[],f.set(Te,Pe));let Me=k.textures;if(Pe.length!==Me.length||Pe[0]!==i.COLOR_ATTACHMENT0){for(let ae=0,qe=Me.length;ae<qe;ae++)Pe[ae]=i.COLOR_ATTACHMENT0+ae;Pe.length=Me.length,Be=!0}}else Pe[0]!==i.BACK&&(Pe[0]=i.BACK,Be=!0);Be&&i.drawBuffers(Pe)}function de(k){return p!==k?(i.useProgram(k),p=k,!0):!1}let Ie={[js]:i.FUNC_ADD,[Cm]:i.FUNC_SUBTRACT,[Im]:i.FUNC_REVERSE_SUBTRACT};Ie[Pm]=i.MIN,Ie[Lm]=i.MAX;let U={[Dm]:i.ZERO,[Nm]:i.ONE,[Um]:i.SRC_COLOR,[Nl]:i.SRC_ALPHA,[Vm]:i.SRC_ALPHA_SATURATE,[km]:i.DST_COLOR,[Om]:i.DST_ALPHA,[Fm]:i.ONE_MINUS_SRC_COLOR,[Ul]:i.ONE_MINUS_SRC_ALPHA,[zm]:i.ONE_MINUS_DST_COLOR,[Bm]:i.ONE_MINUS_DST_ALPHA,[Hm]:i.CONSTANT_COLOR,[Gm]:i.ONE_MINUS_CONSTANT_COLOR,[Wm]:i.CONSTANT_ALPHA,[Xm]:i.ONE_MINUS_CONSTANT_ALPHA};function le(k,Te,Pe,Be,Me,ae,qe,tt,yt,wt){if(k===Es){x===!0&&(Se(i.BLEND),x=!1);return}if(x===!1&&($(i.BLEND),x=!0),k!==Rm){if(k!==g||wt!==S){if((m!==js||y!==js)&&(i.blendEquation(i.FUNC_ADD),m=js,y=js),wt)switch(k){case br:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case In:i.blendFunc(i.ONE,i.ONE);break;case zf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case br:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case In:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case zf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}v=null,_=null,b=null,w=null,A.set(0,0,0),T=0,g=k,S=wt}return}Me=Me||Te,ae=ae||Pe,qe=qe||Be,(Te!==m||Me!==y)&&(i.blendEquationSeparate(Ie[Te],Ie[Me]),m=Te,y=Me),(Pe!==v||Be!==_||ae!==b||qe!==w)&&(i.blendFuncSeparate(U[Pe],U[Be],U[ae],U[qe]),v=Pe,_=Be,b=ae,w=qe),(tt.equals(A)===!1||yt!==T)&&(i.blendColor(tt.r,tt.g,tt.b,yt),A.copy(tt),T=yt),g=k,S=!1}function ce(k,Te){k.side===rn?Se(i.CULL_FACE):$(i.CULL_FACE);let Pe=k.side===Cn;Te&&(Pe=!Pe),se(Pe),k.blending===br&&k.transparent===!1?le(Es):le(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let Be=k.stencilWrite;a.setTest(Be),Be&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),ve(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?$(i.SAMPLE_ALPHA_TO_COVERAGE):Se(i.SAMPLE_ALPHA_TO_COVERAGE)}function se(k){M!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),M=k)}function re(k){k!==Tm?($(i.CULL_FACE),k!==L&&(k===Bf?i.cullFace(i.BACK):k===Am?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Se(i.CULL_FACE),L=k}function _e(k){k!==O&&(F&&i.lineWidth(k),O=k)}function ve(k,Te,Pe){k?($(i.POLYGON_OFFSET_FILL),(z!==Te||Y!==Pe)&&(i.polygonOffset(Te,Pe),z=Te,Y=Pe)):Se(i.POLYGON_OFFSET_FILL)}function Ee(k){k?$(i.SCISSOR_TEST):Se(i.SCISSOR_TEST)}function ot(k){k===void 0&&(k=i.TEXTURE0+K-1),J!==k&&(i.activeTexture(k),J=k)}function Qe(k,Te,Pe){Pe===void 0&&(J===null?Pe=i.TEXTURE0+K-1:Pe=J);let Be=X[Pe];Be===void 0&&(Be={type:void 0,texture:void 0},X[Pe]=Be),(Be.type!==k||Be.texture!==Te)&&(J!==Pe&&(i.activeTexture(Pe),J=Pe),i.bindTexture(k,Te||j[k]),Be.type=k,Be.texture=Te)}function N(){let k=X[J];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function E(){try{i.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function W(){try{i.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ne(){try{i.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function V(){try{i.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Q(){try{i.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function he(){try{i.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function xe(){try{i.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Re(){try{i.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function De(){try{i.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function pe(){try{i.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ue(k){Ne.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),Ne.copy(k))}function fe(k){be.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),be.copy(k))}function Fe(k,Te){let Pe=c.get(Te);Pe===void 0&&(Pe=new WeakMap,c.set(Te,Pe));let Be=Pe.get(k);Be===void 0&&(Be=i.getUniformBlockIndex(Te,k.name),Pe.set(k,Be))}function Ce(k,Te){let Be=c.get(Te).get(k);l.get(Te)!==Be&&(i.uniformBlockBinding(Te,Be,k.__bindingPointIndex),l.set(Te,Be))}function He(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},J=null,X={},u={},f=new WeakMap,d=[],p=null,x=!1,g=null,m=null,v=null,_=null,y=null,b=null,w=null,A=new We(0,0,0),T=0,S=!1,M=null,L=null,O=null,z=null,Y=null,Ne.set(0,0,i.canvas.width,i.canvas.height),be.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:$,disable:Se,bindFramebuffer:Oe,drawBuffers:ge,useProgram:de,setBlending:le,setMaterial:ce,setFlipSided:se,setCullFace:re,setLineWidth:_e,setPolygonOffset:ve,setScissorTest:Ee,activeTexture:ot,bindTexture:Qe,unbindTexture:N,compressedTexImage2D:E,compressedTexImage3D:W,texImage2D:De,texImage3D:pe,updateUBOMapping:Fe,uniformBlockBinding:Ce,texStorage2D:xe,texStorage3D:Re,texSubImage2D:ne,texSubImage3D:V,compressedTexSubImage2D:Q,compressedTexSubImage3D:he,scissor:ue,viewport:fe,reset:He}}function j2(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new me,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(N,E){return d?new OffscreenCanvas(N,E):Uo("canvas")}function x(N,E,W){let ne=1,V=Qe(N);if((V.width>W||V.height>W)&&(ne=W/Math.max(V.width,V.height)),ne<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let Q=Math.floor(ne*V.width),he=Math.floor(ne*V.height);u===void 0&&(u=p(Q,he));let xe=E?p(Q,he):u;return xe.width=Q,xe.height=he,xe.getContext("2d").drawImage(N,0,0,Q,he),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+V.width+"x"+V.height+") to ("+Q+"x"+he+")."),xe}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+V.width+"x"+V.height+")."),N;return N}function g(N){return N.generateMipmaps}function m(N){i.generateMipmap(N)}function v(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(N,E,W,ne,V=!1){if(N!==null){if(i[N]!==void 0)return i[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Q=E;if(E===i.RED&&(W===i.FLOAT&&(Q=i.R32F),W===i.HALF_FLOAT&&(Q=i.R16F),W===i.UNSIGNED_BYTE&&(Q=i.R8)),E===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.R8UI),W===i.UNSIGNED_SHORT&&(Q=i.R16UI),W===i.UNSIGNED_INT&&(Q=i.R32UI),W===i.BYTE&&(Q=i.R8I),W===i.SHORT&&(Q=i.R16I),W===i.INT&&(Q=i.R32I)),E===i.RG&&(W===i.FLOAT&&(Q=i.RG32F),W===i.HALF_FLOAT&&(Q=i.RG16F),W===i.UNSIGNED_BYTE&&(Q=i.RG8)),E===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RG8UI),W===i.UNSIGNED_SHORT&&(Q=i.RG16UI),W===i.UNSIGNED_INT&&(Q=i.RG32UI),W===i.BYTE&&(Q=i.RG8I),W===i.SHORT&&(Q=i.RG16I),W===i.INT&&(Q=i.RG32I)),E===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),W===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),W===i.UNSIGNED_INT&&(Q=i.RGB32UI),W===i.BYTE&&(Q=i.RGB8I),W===i.SHORT&&(Q=i.RGB16I),W===i.INT&&(Q=i.RGB32I)),E===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),W===i.UNSIGNED_INT&&(Q=i.RGBA32UI),W===i.BYTE&&(Q=i.RGBA8I),W===i.SHORT&&(Q=i.RGBA16I),W===i.INT&&(Q=i.RGBA32I)),E===i.RGB&&(W===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),E===i.RGBA){let he=V?ka:St.getTransfer(ne);W===i.FLOAT&&(Q=i.RGBA32F),W===i.HALF_FLOAT&&(Q=i.RGBA16F),W===i.UNSIGNED_BYTE&&(Q=he===Nt?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function y(N,E){let W;return N?E===null||E===tr||E===Ko?W=i.DEPTH24_STENCIL8:E===bi?W=i.DEPTH32F_STENCIL8:E===Yo&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===tr||E===Ko?W=i.DEPTH_COMPONENT24:E===bi?W=i.DEPTH_COMPONENT32F:E===Yo&&(W=i.DEPTH_COMPONENT16),W}function b(N,E){return g(N)===!0||N.isFramebufferTexture&&N.minFilter!==Tn&&N.minFilter!==An?Math.log2(Math.max(E.width,E.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?E.mipmaps.length:1}function w(N){let E=N.target;E.removeEventListener("dispose",w),T(E),E.isVideoTexture&&h.delete(E)}function A(N){let E=N.target;E.removeEventListener("dispose",A),M(E)}function T(N){let E=n.get(N);if(E.__webglInit===void 0)return;let W=N.source,ne=f.get(W);if(ne){let V=ne[E.__cacheKey];V.usedTimes--,V.usedTimes===0&&S(N),Object.keys(ne).length===0&&f.delete(W)}n.remove(N)}function S(N){let E=n.get(N);i.deleteTexture(E.__webglTexture);let W=N.source,ne=f.get(W);delete ne[E.__cacheKey],o.memory.textures--}function M(N){let E=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(E.__webglFramebuffer[ne]))for(let V=0;V<E.__webglFramebuffer[ne].length;V++)i.deleteFramebuffer(E.__webglFramebuffer[ne][V]);else i.deleteFramebuffer(E.__webglFramebuffer[ne]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[ne])}else{if(Array.isArray(E.__webglFramebuffer))for(let ne=0;ne<E.__webglFramebuffer.length;ne++)i.deleteFramebuffer(E.__webglFramebuffer[ne]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ne=0;ne<E.__webglColorRenderbuffer.length;ne++)E.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[ne]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let W=N.textures;for(let ne=0,V=W.length;ne<V;ne++){let Q=n.get(W[ne]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),o.memory.textures--),n.remove(W[ne])}n.remove(N)}let L=0;function O(){L=0}function z(){let N=L;return N>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+s.maxTextures),L+=1,N}function Y(N){let E=[];return E.push(N.wrapS),E.push(N.wrapT),E.push(N.wrapR||0),E.push(N.magFilter),E.push(N.minFilter),E.push(N.anisotropy),E.push(N.internalFormat),E.push(N.format),E.push(N.type),E.push(N.generateMipmaps),E.push(N.premultiplyAlpha),E.push(N.flipY),E.push(N.unpackAlignment),E.push(N.colorSpace),E.join()}function K(N,E){let W=n.get(N);if(N.isVideoTexture&&Ee(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&W.__version!==N.version){let ne=N.image;if(ne===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(W,N,E);return}}else N.isExternalTexture&&(W.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+E)}function F(N,E){let W=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&W.__version!==N.version){j(W,N,E);return}t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+E)}function q(N,E){let W=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&W.__version!==N.version){j(W,N,E);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+E)}function B(N,E){let W=n.get(N);if(N.version>0&&W.__version!==N.version){$(W,N,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+E)}let J={[ji]:i.REPEAT,[Ki]:i.CLAMP_TO_EDGE,[Do]:i.MIRRORED_REPEAT},X={[Tn]:i.NEAREST,[mh]:i.NEAREST_MIPMAP_NEAREST,[Xr]:i.NEAREST_MIPMAP_LINEAR,[An]:i.LINEAR,[qo]:i.LINEAR_MIPMAP_NEAREST,[Ui]:i.LINEAR_MIPMAP_LINEAR},ie={[o0]:i.NEVER,[f0]:i.ALWAYS,[a0]:i.LESS,[Jf]:i.LEQUAL,[c0]:i.EQUAL,[u0]:i.GEQUAL,[l0]:i.GREATER,[h0]:i.NOTEQUAL};function Le(N,E){if(E.type===bi&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===An||E.magFilter===qo||E.magFilter===Xr||E.magFilter===Ui||E.minFilter===An||E.minFilter===qo||E.minFilter===Xr||E.minFilter===Ui)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,J[E.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,J[E.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,J[E.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,X[E.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,X[E.minFilter]),E.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,ie[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Tn||E.minFilter!==Xr&&E.minFilter!==Ui||E.type===bi&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");i.texParameterf(N,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Ne(N,E){let W=!1;N.__webglInit===void 0&&(N.__webglInit=!0,E.addEventListener("dispose",w));let ne=E.source,V=f.get(ne);V===void 0&&(V={},f.set(ne,V));let Q=Y(E);if(Q!==N.__cacheKey){V[Q]===void 0&&(V[Q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),V[Q].usedTimes++;let he=V[N.__cacheKey];he!==void 0&&(V[N.__cacheKey].usedTimes--,he.usedTimes===0&&S(E)),N.__cacheKey=Q,N.__webglTexture=V[Q].texture}return W}function be(N,E,W){return Math.floor(Math.floor(N/W)/E)}function Ue(N,E,W,ne){let Q=N.updateRanges;if(Q.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,W,ne,E.data);else{Q.sort((pe,ue)=>pe.start-ue.start);let he=0;for(let pe=1;pe<Q.length;pe++){let ue=Q[he],fe=Q[pe],Fe=ue.start+ue.count,Ce=be(fe.start,E.width,4),He=be(ue.start,E.width,4);fe.start<=Fe+1&&Ce===He&&be(fe.start+fe.count-1,E.width,4)===Ce?ue.count=Math.max(ue.count,fe.start+fe.count-ue.start):(++he,Q[he]=fe)}Q.length=he+1;let xe=i.getParameter(i.UNPACK_ROW_LENGTH),Re=i.getParameter(i.UNPACK_SKIP_PIXELS),De=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let pe=0,ue=Q.length;pe<ue;pe++){let fe=Q[pe],Fe=Math.floor(fe.start/4),Ce=Math.ceil(fe.count/4),He=Fe%E.width,k=Math.floor(Fe/E.width),Te=Ce,Pe=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,He),i.pixelStorei(i.UNPACK_SKIP_ROWS,k),t.texSubImage2D(i.TEXTURE_2D,0,He,k,Te,Pe,W,ne,E.data)}N.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,xe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Re),i.pixelStorei(i.UNPACK_SKIP_ROWS,De)}}function j(N,E,W){let ne=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ne=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ne=i.TEXTURE_3D);let V=Ne(N,E),Q=E.source;t.bindTexture(ne,N.__webglTexture,i.TEXTURE0+W);let he=n.get(Q);if(Q.version!==he.__version||V===!0){t.activeTexture(i.TEXTURE0+W);let xe=St.getPrimaries(St.workingColorSpace),Re=E.colorSpace===Cs?null:St.getPrimaries(E.colorSpace),De=E.colorSpace===Cs||xe===Re?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let pe=x(E.image,!1,s.maxTextureSize);pe=ot(E,pe);let ue=r.convert(E.format,E.colorSpace),fe=r.convert(E.type),Fe=_(E.internalFormat,ue,fe,E.colorSpace,E.isVideoTexture);Le(ne,E);let Ce,He=E.mipmaps,k=E.isVideoTexture!==!0,Te=he.__version===void 0||V===!0,Pe=Q.dataReady,Be=b(E,pe);if(E.isDepthTexture)Fe=y(E.format===Zo,E.type),Te&&(k?t.texStorage2D(i.TEXTURE_2D,1,Fe,pe.width,pe.height):t.texImage2D(i.TEXTURE_2D,0,Fe,pe.width,pe.height,0,ue,fe,null));else if(E.isDataTexture)if(He.length>0){k&&Te&&t.texStorage2D(i.TEXTURE_2D,Be,Fe,He[0].width,He[0].height);for(let Me=0,ae=He.length;Me<ae;Me++)Ce=He[Me],k?Pe&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,Ce.width,Ce.height,ue,fe,Ce.data):t.texImage2D(i.TEXTURE_2D,Me,Fe,Ce.width,Ce.height,0,ue,fe,Ce.data);E.generateMipmaps=!1}else k?(Te&&t.texStorage2D(i.TEXTURE_2D,Be,Fe,pe.width,pe.height),Pe&&Ue(E,pe,ue,fe)):t.texImage2D(i.TEXTURE_2D,0,Fe,pe.width,pe.height,0,ue,fe,pe.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){k&&Te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Be,Fe,He[0].width,He[0].height,pe.depth);for(let Me=0,ae=He.length;Me<ae;Me++)if(Ce=He[Me],E.format!==li)if(ue!==null)if(k){if(Pe)if(E.layerUpdates.size>0){let qe=rd(Ce.width,Ce.height,E.format,E.type);for(let tt of E.layerUpdates){let yt=Ce.data.subarray(tt*qe/Ce.data.BYTES_PER_ELEMENT,(tt+1)*qe/Ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,tt,Ce.width,Ce.height,1,ue,yt)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,Ce.width,Ce.height,pe.depth,ue,Ce.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Me,Fe,Ce.width,Ce.height,pe.depth,0,Ce.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?Pe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,Ce.width,Ce.height,pe.depth,ue,fe,Ce.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Me,Fe,Ce.width,Ce.height,pe.depth,0,ue,fe,Ce.data)}else{k&&Te&&t.texStorage2D(i.TEXTURE_2D,Be,Fe,He[0].width,He[0].height);for(let Me=0,ae=He.length;Me<ae;Me++)Ce=He[Me],E.format!==li?ue!==null?k?Pe&&t.compressedTexSubImage2D(i.TEXTURE_2D,Me,0,0,Ce.width,Ce.height,ue,Ce.data):t.compressedTexImage2D(i.TEXTURE_2D,Me,Fe,Ce.width,Ce.height,0,Ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?Pe&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,Ce.width,Ce.height,ue,fe,Ce.data):t.texImage2D(i.TEXTURE_2D,Me,Fe,Ce.width,Ce.height,0,ue,fe,Ce.data)}else if(E.isDataArrayTexture)if(k){if(Te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Be,Fe,pe.width,pe.height,pe.depth),Pe)if(E.layerUpdates.size>0){let Me=rd(pe.width,pe.height,E.format,E.type);for(let ae of E.layerUpdates){let qe=pe.data.subarray(ae*Me/pe.data.BYTES_PER_ELEMENT,(ae+1)*Me/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ae,pe.width,pe.height,1,ue,fe,qe)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,ue,fe,pe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Fe,pe.width,pe.height,pe.depth,0,ue,fe,pe.data);else if(E.isData3DTexture)k?(Te&&t.texStorage3D(i.TEXTURE_3D,Be,Fe,pe.width,pe.height,pe.depth),Pe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,ue,fe,pe.data)):t.texImage3D(i.TEXTURE_3D,0,Fe,pe.width,pe.height,pe.depth,0,ue,fe,pe.data);else if(E.isFramebufferTexture){if(Te)if(k)t.texStorage2D(i.TEXTURE_2D,Be,Fe,pe.width,pe.height);else{let Me=pe.width,ae=pe.height;for(let qe=0;qe<Be;qe++)t.texImage2D(i.TEXTURE_2D,qe,Fe,Me,ae,0,ue,fe,null),Me>>=1,ae>>=1}}else if(He.length>0){if(k&&Te){let Me=Qe(He[0]);t.texStorage2D(i.TEXTURE_2D,Be,Fe,Me.width,Me.height)}for(let Me=0,ae=He.length;Me<ae;Me++)Ce=He[Me],k?Pe&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,ue,fe,Ce):t.texImage2D(i.TEXTURE_2D,Me,Fe,ue,fe,Ce);E.generateMipmaps=!1}else if(k){if(Te){let Me=Qe(pe);t.texStorage2D(i.TEXTURE_2D,Be,Fe,Me.width,Me.height)}Pe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ue,fe,pe)}else t.texImage2D(i.TEXTURE_2D,0,Fe,ue,fe,pe);g(E)&&m(ne),he.__version=Q.version,E.onUpdate&&E.onUpdate(E)}N.__version=E.version}function $(N,E,W){if(E.image.length!==6)return;let ne=Ne(N,E),V=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+W);let Q=n.get(V);if(V.version!==Q.__version||ne===!0){t.activeTexture(i.TEXTURE0+W);let he=St.getPrimaries(St.workingColorSpace),xe=E.colorSpace===Cs?null:St.getPrimaries(E.colorSpace),Re=E.colorSpace===Cs||he===xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let De=E.isCompressedTexture||E.image[0].isCompressedTexture,pe=E.image[0]&&E.image[0].isDataTexture,ue=[];for(let ae=0;ae<6;ae++)!De&&!pe?ue[ae]=x(E.image[ae],!0,s.maxCubemapSize):ue[ae]=pe?E.image[ae].image:E.image[ae],ue[ae]=ot(E,ue[ae]);let fe=ue[0],Fe=r.convert(E.format,E.colorSpace),Ce=r.convert(E.type),He=_(E.internalFormat,Fe,Ce,E.colorSpace),k=E.isVideoTexture!==!0,Te=Q.__version===void 0||ne===!0,Pe=V.dataReady,Be=b(E,fe);Le(i.TEXTURE_CUBE_MAP,E);let Me;if(De){k&&Te&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Be,He,fe.width,fe.height);for(let ae=0;ae<6;ae++){Me=ue[ae].mipmaps;for(let qe=0;qe<Me.length;qe++){let tt=Me[qe];E.format!==li?Fe!==null?k?Pe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,qe,0,0,tt.width,tt.height,Fe,tt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,qe,He,tt.width,tt.height,0,tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?Pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,qe,0,0,tt.width,tt.height,Fe,Ce,tt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,qe,He,tt.width,tt.height,0,Fe,Ce,tt.data)}}}else{if(Me=E.mipmaps,k&&Te){Me.length>0&&Be++;let ae=Qe(ue[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Be,He,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(pe){k?Pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,ue[ae].width,ue[ae].height,Fe,Ce,ue[ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,He,ue[ae].width,ue[ae].height,0,Fe,Ce,ue[ae].data);for(let qe=0;qe<Me.length;qe++){let yt=Me[qe].image[ae].image;k?Pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,qe+1,0,0,yt.width,yt.height,Fe,Ce,yt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,qe+1,He,yt.width,yt.height,0,Fe,Ce,yt.data)}}else{k?Pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,Fe,Ce,ue[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,He,Fe,Ce,ue[ae]);for(let qe=0;qe<Me.length;qe++){let tt=Me[qe];k?Pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,qe+1,0,0,Fe,Ce,tt.image[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,qe+1,He,Fe,Ce,tt.image[ae])}}}g(E)&&m(i.TEXTURE_CUBE_MAP),Q.__version=V.version,E.onUpdate&&E.onUpdate(E)}N.__version=E.version}function Se(N,E,W,ne,V,Q){let he=r.convert(W.format,W.colorSpace),xe=r.convert(W.type),Re=_(W.internalFormat,he,xe,W.colorSpace),De=n.get(E),pe=n.get(W);if(pe.__renderTarget=E,!De.__hasExternalTextures){let ue=Math.max(1,E.width>>Q),fe=Math.max(1,E.height>>Q);V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?t.texImage3D(V,Q,Re,ue,fe,E.depth,0,he,xe,null):t.texImage2D(V,Q,Re,ue,fe,0,he,xe,null)}t.bindFramebuffer(i.FRAMEBUFFER,N),ve(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,V,pe.__webglTexture,0,_e(E)):(V===i.TEXTURE_2D||V>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&V<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ne,V,pe.__webglTexture,Q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Oe(N,E,W){if(i.bindRenderbuffer(i.RENDERBUFFER,N),E.depthBuffer){let ne=E.depthTexture,V=ne&&ne.isDepthTexture?ne.type:null,Q=y(E.stencilBuffer,V),he=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=_e(E);ve(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe,Q,E.width,E.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,xe,Q,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Q,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,N)}else{let ne=E.textures;for(let V=0;V<ne.length;V++){let Q=ne[V],he=r.convert(Q.format,Q.colorSpace),xe=r.convert(Q.type),Re=_(Q.internalFormat,he,xe,Q.colorSpace),De=_e(E);W&&ve(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,De,Re,E.width,E.height):ve(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,De,Re,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Re,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ge(N,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,N),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ne=n.get(E.depthTexture);ne.__renderTarget=E,(!ne.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),K(E.depthTexture,0);let V=ne.__webglTexture,Q=_e(E);if(E.depthTexture.format===No)ve(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,V,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,V,0);else if(E.depthTexture.format===Zo)ve(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,V,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,V,0);else throw new Error("Unknown depthTexture format")}function de(N){let E=n.get(N),W=N.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==N.depthTexture){let ne=N.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ne){let V=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ne.removeEventListener("dispose",V)};ne.addEventListener("dispose",V),E.__depthDisposeCallback=V}E.__boundDepthTexture=ne}if(N.depthTexture&&!E.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");let ne=N.texture.mipmaps;ne&&ne.length>0?ge(E.__webglFramebuffer[0],N):ge(E.__webglFramebuffer,N)}else if(W){E.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[ne]),E.__webglDepthbuffer[ne]===void 0)E.__webglDepthbuffer[ne]=i.createRenderbuffer(),Oe(E.__webglDepthbuffer[ne],N,!1);else{let V=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=E.__webglDepthbuffer[ne];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,V,i.RENDERBUFFER,Q)}}else{let ne=N.texture.mipmaps;if(ne&&ne.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Oe(E.__webglDepthbuffer,N,!1);else{let V=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,V,i.RENDERBUFFER,Q)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ie(N,E,W){let ne=n.get(N);E!==void 0&&Se(ne.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&de(N)}function U(N){let E=N.texture,W=n.get(N),ne=n.get(E);N.addEventListener("dispose",A);let V=N.textures,Q=N.isWebGLCubeRenderTarget===!0,he=V.length>1;if(he||(ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture()),ne.__version=E.version,o.memory.textures++),Q){W.__webglFramebuffer=[];for(let xe=0;xe<6;xe++)if(E.mipmaps&&E.mipmaps.length>0){W.__webglFramebuffer[xe]=[];for(let Re=0;Re<E.mipmaps.length;Re++)W.__webglFramebuffer[xe][Re]=i.createFramebuffer()}else W.__webglFramebuffer[xe]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){W.__webglFramebuffer=[];for(let xe=0;xe<E.mipmaps.length;xe++)W.__webglFramebuffer[xe]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(he)for(let xe=0,Re=V.length;xe<Re;xe++){let De=n.get(V[xe]);De.__webglTexture===void 0&&(De.__webglTexture=i.createTexture(),o.memory.textures++)}if(N.samples>0&&ve(N)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let xe=0;xe<V.length;xe++){let Re=V[xe];W.__webglColorRenderbuffer[xe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[xe]);let De=r.convert(Re.format,Re.colorSpace),pe=r.convert(Re.type),ue=_(Re.internalFormat,De,pe,Re.colorSpace,N.isXRRenderTarget===!0),fe=_e(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,fe,ue,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,W.__webglColorRenderbuffer[xe])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Oe(W.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),Le(i.TEXTURE_CUBE_MAP,E);for(let xe=0;xe<6;xe++)if(E.mipmaps&&E.mipmaps.length>0)for(let Re=0;Re<E.mipmaps.length;Re++)Se(W.__webglFramebuffer[xe][Re],N,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Re);else Se(W.__webglFramebuffer[xe],N,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0);g(E)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(he){for(let xe=0,Re=V.length;xe<Re;xe++){let De=V[xe],pe=n.get(De),ue=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ue=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,pe.__webglTexture),Le(ue,De),Se(W.__webglFramebuffer,N,De,i.COLOR_ATTACHMENT0+xe,ue,0),g(De)&&m(ue)}t.unbindTexture()}else{let xe=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(xe=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(xe,ne.__webglTexture),Le(xe,E),E.mipmaps&&E.mipmaps.length>0)for(let Re=0;Re<E.mipmaps.length;Re++)Se(W.__webglFramebuffer[Re],N,E,i.COLOR_ATTACHMENT0,xe,Re);else Se(W.__webglFramebuffer,N,E,i.COLOR_ATTACHMENT0,xe,0);g(E)&&m(xe),t.unbindTexture()}N.depthBuffer&&de(N)}function le(N){let E=N.textures;for(let W=0,ne=E.length;W<ne;W++){let V=E[W];if(g(V)){let Q=v(N),he=n.get(V).__webglTexture;t.bindTexture(Q,he),m(Q),t.unbindTexture()}}}let ce=[],se=[];function re(N){if(N.samples>0){if(ve(N)===!1){let E=N.textures,W=N.width,ne=N.height,V=i.COLOR_BUFFER_BIT,Q=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=n.get(N),xe=E.length>1;if(xe)for(let De=0;De<E.length;De++)t.bindFramebuffer(i.FRAMEBUFFER,he.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,he.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer);let Re=N.texture.mipmaps;Re&&Re.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let De=0;De<E.length;De++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(V|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(V|=i.STENCIL_BUFFER_BIT)),xe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,he.__webglColorRenderbuffer[De]);let pe=n.get(E[De]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,pe,0)}i.blitFramebuffer(0,0,W,ne,0,0,W,ne,V,i.NEAREST),l===!0&&(ce.length=0,se.length=0,ce.push(i.COLOR_ATTACHMENT0+De),N.depthBuffer&&N.resolveDepthBuffer===!1&&(ce.push(Q),se.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,se)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ce))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xe)for(let De=0;De<E.length;De++){t.bindFramebuffer(i.FRAMEBUFFER,he.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,he.__webglColorRenderbuffer[De]);let pe=n.get(E[De]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,he.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,pe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&l){let E=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function _e(N){return Math.min(s.maxSamples,N.samples)}function ve(N){let E=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ee(N){let E=o.render.frame;h.get(N)!==E&&(h.set(N,E),N.update())}function ot(N,E){let W=N.colorSpace,ne=N.format,V=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||W!==En&&W!==Cs&&(St.getTransfer(W)===Nt?(ne!==li||V!==ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),E}function Qe(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=O,this.setTexture2D=K,this.setTexture2DArray=F,this.setTexture3D=q,this.setTextureCube=B,this.rebindTextures=Ie,this.setupRenderTarget=U,this.updateRenderTargetMipmap=le,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=ve}function J2(i,e){function t(n,s=Cs){let r,o=St.getTransfer(s);if(n===ci)return i.UNSIGNED_BYTE;if(n===xh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===yh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Xf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===qf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Gf)return i.BYTE;if(n===Wf)return i.SHORT;if(n===Yo)return i.UNSIGNED_SHORT;if(n===gh)return i.INT;if(n===tr)return i.UNSIGNED_INT;if(n===bi)return i.FLOAT;if(n===nr)return i.HALF_FLOAT;if(n===Yf)return i.ALPHA;if(n===Kf)return i.RGB;if(n===li)return i.RGBA;if(n===No)return i.DEPTH_COMPONENT;if(n===Zo)return i.DEPTH_STENCIL;if(n===jo)return i.RED;if(n===_h)return i.RED_INTEGER;if(n===Zf)return i.RG;if(n===vh)return i.RG_INTEGER;if(n===Mh)return i.RGBA_INTEGER;if(n===bc||n===Sc||n===wc||n===Tc)if(o===Nt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===bc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Sc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Tc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===bc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Sc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Tc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===bh||n===Sh||n===wh||n===Th)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===bh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Sh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Th)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ah||n===Eh||n===Rh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ah||n===Eh)return o===Nt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Rh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ch||n===Ih||n===Ph||n===Lh||n===Dh||n===Nh||n===Uh||n===Fh||n===Oh||n===Bh||n===kh||n===zh||n===Vh||n===Hh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ch)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ih)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ph)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Lh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Dh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Nh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Uh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Oh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Bh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===kh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Hh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Gh||n===Wh||n===Xh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Gh)return o===Nt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===qh||n===Yh||n===Kh||n===Zh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===qh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Yh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Kh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ko?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var $2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Q2=`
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

}`,yd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new $a(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Rn({vertexShader:$2,fragmentShader:Q2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new dt(new ai(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_d=class extends vs{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,x=typeof XRWebGLBinding<"u",g=new yd,m={},v=t.getContextAttributes(),_=null,y=null,b=[],w=[],A=new me,T=null,S=new Vt;S.viewport=new lt;let M=new Vt;M.viewport=new lt;let L=[S,M],O=new sh,z=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let $=b[j];return $===void 0&&($=new Bo,b[j]=$),$.getTargetRaySpace()},this.getControllerGrip=function(j){let $=b[j];return $===void 0&&($=new Bo,b[j]=$),$.getGripSpace()},this.getHand=function(j){let $=b[j];return $===void 0&&($=new Bo,b[j]=$),$.getHandSpace()};function K(j){let $=w.indexOf(j.inputSource);if($===-1)return;let Se=b[$];Se!==void 0&&(Se.update(j.inputSource,j.frame,c||o),Se.dispatchEvent({type:j.type,data:j.inputSource}))}function F(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",q);for(let j=0;j<b.length;j++){let $=w[j];$!==null&&(w[j]=null,b[j].disconnect($))}z=null,Y=null,g.reset();for(let j in m)delete m[j];e.setRenderTarget(_),d=null,f=null,u=null,s=null,y=null,Ue.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",F),s.addEventListener("inputsourceschange",q),v.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,Oe=null,ge=null;v.depth&&(ge=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=v.stencil?Zo:No,Oe=v.stencil?Ko:tr);let de={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(de),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Kn(f.textureWidth,f.textureHeight,{format:li,type:ci,depthTexture:new Ja(f.textureWidth,f.textureHeight,Oe,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Se={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Se),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Kn(d.framebufferWidth,d.framebufferHeight,{format:li,type:ci,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ue.setContext(s),Ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function q(j){for(let $=0;$<j.removed.length;$++){let Se=j.removed[$],Oe=w.indexOf(Se);Oe>=0&&(w[Oe]=null,b[Oe].disconnect(Se))}for(let $=0;$<j.added.length;$++){let Se=j.added[$],Oe=w.indexOf(Se);if(Oe===-1){for(let de=0;de<b.length;de++)if(de>=w.length){w.push(Se),Oe=de;break}else if(w[de]===null){w[de]=Se,Oe=de;break}if(Oe===-1)break}let ge=b[Oe];ge&&ge.connect(Se)}}let B=new P,J=new P;function X(j,$,Se){B.setFromMatrixPosition($.matrixWorld),J.setFromMatrixPosition(Se.matrixWorld);let Oe=B.distanceTo(J),ge=$.projectionMatrix.elements,de=Se.projectionMatrix.elements,Ie=ge[14]/(ge[10]-1),U=ge[14]/(ge[10]+1),le=(ge[9]+1)/ge[5],ce=(ge[9]-1)/ge[5],se=(ge[8]-1)/ge[0],re=(de[8]+1)/de[0],_e=Ie*se,ve=Ie*re,Ee=Oe/(-se+re),ot=Ee*-se;if($.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(ot),j.translateZ(Ee),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),ge[10]===-1)j.projectionMatrix.copy($.projectionMatrix),j.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let Qe=Ie+Ee,N=U+Ee,E=_e-ot,W=ve+(Oe-ot),ne=le*U/N*Qe,V=ce*U/N*Qe;j.projectionMatrix.makePerspective(E,W,ne,V,Qe,N),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function ie(j,$){$===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices($.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let $=j.near,Se=j.far;g.texture!==null&&(g.depthNear>0&&($=g.depthNear),g.depthFar>0&&(Se=g.depthFar)),O.near=M.near=S.near=$,O.far=M.far=S.far=Se,(z!==O.near||Y!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),z=O.near,Y=O.far),O.layers.mask=j.layers.mask|6,S.layers.mask=O.layers.mask&3,M.layers.mask=O.layers.mask&5;let Oe=j.parent,ge=O.cameras;ie(O,Oe);for(let de=0;de<ge.length;de++)ie(ge[de],Oe);ge.length===2?X(O,S,M):O.projectionMatrix.copy(S.projectionMatrix),Le(j,O,Oe)};function Le(j,$,Se){Se===null?j.matrix.copy($.matrixWorld):(j.matrix.copy(Se.matrixWorld),j.matrix.invert(),j.matrix.multiply($.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy($.projectionMatrix),j.projectionMatrixInverse.copy($.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Ar*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(j){l=j,f!==null&&(f.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(O)},this.getCameraTexture=function(j){return m[j]};let Ne=null;function be(j,$){if(h=$.getViewerPose(c||o),p=$,h!==null){let Se=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let Oe=!1;Se.length!==O.cameras.length&&(O.cameras.length=0,Oe=!0);for(let U=0;U<Se.length;U++){let le=Se[U],ce=null;if(d!==null)ce=d.getViewport(le);else{let re=u.getViewSubImage(f,le);ce=re.viewport,U===0&&(e.setRenderTargetTextures(y,re.colorTexture,re.depthStencilTexture),e.setRenderTarget(y))}let se=L[U];se===void 0&&(se=new Vt,se.layers.enable(U),se.viewport=new lt,L[U]=se),se.matrix.fromArray(le.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(le.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(ce.x,ce.y,ce.width,ce.height),U===0&&(O.matrix.copy(se.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Oe===!0&&O.cameras.push(se)}let ge=s.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let U=u.getDepthInformation(Se[0]);U&&U.isValid&&U.texture&&g.init(U,s.renderState)}if(ge&&ge.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let U=0;U<Se.length;U++){let le=Se[U].camera;if(le){let ce=m[le];ce||(ce=new $a,m[le]=ce);let se=u.getCameraImage(le);ce.sourceTexture=se}}}}for(let Se=0;Se<b.length;Se++){let Oe=w[Se],ge=b[Se];Oe!==null&&ge!==void 0&&ge.update(Oe,$,c||o)}Ne&&Ne(j,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),p=null}let Ue=new q0;Ue.setAnimationLoop(be),this.setAnimationLoop=function(j){Ne=j},this.dispose=function(){}}},Kr=new Zn,eb=new st;function tb(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,td(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,v,_,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,v,_):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Cn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Cn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=e.get(m),_=v.envMap,y=v.envMapRotation;_&&(g.envMap.value=_,Kr.copy(y),Kr.x*=-1,Kr.y*=-1,Kr.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Kr.y*=-1,Kr.z*=-1),g.envMapRotation.value.setFromMatrix4(eb.makeRotationFromEuler(Kr)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=_*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,v){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Cn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let v=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function nb(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,_){let y=_.program;n.uniformBlockBinding(v,y)}function c(v,_){let y=s[v.id];y===void 0&&(p(v),y=h(v),s[v.id]=y,v.addEventListener("dispose",g));let b=_.program;n.updateUBOMapping(v,b);let w=e.render.frame;r[v.id]!==w&&(f(v),r[v.id]=w)}function h(v){let _=u();v.__bindingPointIndex=_;let y=i.createBuffer(),b=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,b,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,y),y}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let _=s[v.id],y=v.uniforms,b=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let w=0,A=y.length;w<A;w++){let T=Array.isArray(y[w])?y[w]:[y[w]];for(let S=0,M=T.length;S<M;S++){let L=T[S];if(d(L,w,S,b)===!0){let O=L.__offset,z=Array.isArray(L.value)?L.value:[L.value],Y=0;for(let K=0;K<z.length;K++){let F=z[K],q=x(F);typeof F=="number"||typeof F=="boolean"?(L.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,O+Y,L.__data)):F.isMatrix3?(L.__data[0]=F.elements[0],L.__data[1]=F.elements[1],L.__data[2]=F.elements[2],L.__data[3]=0,L.__data[4]=F.elements[3],L.__data[5]=F.elements[4],L.__data[6]=F.elements[5],L.__data[7]=0,L.__data[8]=F.elements[6],L.__data[9]=F.elements[7],L.__data[10]=F.elements[8],L.__data[11]=0):(F.toArray(L.__data,Y),Y+=q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,_,y,b){let w=v.value,A=_+"_"+y;if(b[A]===void 0)return typeof w=="number"||typeof w=="boolean"?b[A]=w:b[A]=w.clone(),!0;{let T=b[A];if(typeof w=="number"||typeof w=="boolean"){if(T!==w)return b[A]=w,!0}else if(T.equals(w)===!1)return T.copy(w),!0}return!1}function p(v){let _=v.uniforms,y=0,b=16;for(let A=0,T=_.length;A<T;A++){let S=Array.isArray(_[A])?_[A]:[_[A]];for(let M=0,L=S.length;M<L;M++){let O=S[M],z=Array.isArray(O.value)?O.value:[O.value];for(let Y=0,K=z.length;Y<K;Y++){let F=z[Y],q=x(F),B=y%b,J=B%q.boundary,X=B+J;y+=J,X!==0&&b-X<q.storage&&(y+=b-X),O.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=y,y+=q.storage}}}let w=y%b;return w>0&&(y+=b-w),v.__size=y,v.__cache={},this}function x(v){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function g(v){let _=v.target;_.removeEventListener("dispose",g);let y=o.indexOf(_.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var tu=class{constructor(e={}){let{canvas:t=d0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,v=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Rs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,b=!1;this._outputColorSpace=Xt;let w=0,A=0,T=null,S=-1,M=null,L=new lt,O=new lt,z=null,Y=new We(0),K=0,F=t.width,q=t.height,B=1,J=null,X=null,ie=new lt(0,0,F,q),Le=new lt(0,0,F,q),Ne=!1,be=new $s,Ue=!1,j=!1,$=new st,Se=new P,Oe=new lt,ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},de=!1;function Ie(){return T===null?B:1}let U=n;function le(C,H){return t.getContext(C,H)}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Pe,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",Me,!1),U===null){let H="webgl2";if(U=le(H,C),U===null)throw le(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let ce,se,re,_e,ve,Ee,ot,Qe,N,E,W,ne,V,Q,he,xe,Re,De,pe,ue,fe,Fe,Ce,He;function k(){ce=new vM(U),ce.init(),Fe=new J2(U,ce),se=new dM(U,ce,e,Fe),re=new Z2(U,ce),se.reversedDepthBuffer&&f&&re.buffers.depth.setReversed(!0),_e=new SM(U),ve=new F2,Ee=new j2(U,ce,re,ve,se,Fe,_e),ot=new mM(y),Qe=new _M(y),N=new Cy(U),Ce=new uM(U,N),E=new MM(U,N,_e,Ce),W=new TM(U,E,N,_e),pe=new wM(U,se,Ee),xe=new pM(ve),ne=new U2(y,ot,Qe,ce,se,Ce,xe),V=new tb(y,ve),Q=new B2,he=new W2(ce),De=new hM(y,ot,Qe,re,W,d,l),Re=new Y2(y,W,se),He=new nb(U,_e,se,re),ue=new fM(U,ce,_e),fe=new bM(U,ce,_e),_e.programs=ne.programs,y.capabilities=se,y.extensions=ce,y.properties=ve,y.renderLists=Q,y.shadowMap=Re,y.state=re,y.info=_e}k();let Te=new _d(y,U);this.xr=Te,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let C=ce.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=ce.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(C){C!==void 0&&(B=C,this.setSize(F,q,!1))},this.getSize=function(C){return C.set(F,q)},this.setSize=function(C,H,ee=!0){if(Te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=C,q=H,t.width=Math.floor(C*B),t.height=Math.floor(H*B),ee===!0&&(t.style.width=C+"px",t.style.height=H+"px"),this.setViewport(0,0,C,H)},this.getDrawingBufferSize=function(C){return C.set(F*B,q*B).floor()},this.setDrawingBufferSize=function(C,H,ee){F=C,q=H,B=ee,t.width=Math.floor(C*ee),t.height=Math.floor(H*ee),this.setViewport(0,0,C,H)},this.getCurrentViewport=function(C){return C.copy(L)},this.getViewport=function(C){return C.copy(ie)},this.setViewport=function(C,H,ee,te){C.isVector4?ie.set(C.x,C.y,C.z,C.w):ie.set(C,H,ee,te),re.viewport(L.copy(ie).multiplyScalar(B).round())},this.getScissor=function(C){return C.copy(Le)},this.setScissor=function(C,H,ee,te){C.isVector4?Le.set(C.x,C.y,C.z,C.w):Le.set(C,H,ee,te),re.scissor(O.copy(Le).multiplyScalar(B).round())},this.getScissorTest=function(){return Ne},this.setScissorTest=function(C){re.setScissorTest(Ne=C)},this.setOpaqueSort=function(C){J=C},this.setTransparentSort=function(C){X=C},this.getClearColor=function(C){return C.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor(...arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha(...arguments)},this.clear=function(C=!0,H=!0,ee=!0){let te=0;if(C){let G=!1;if(T!==null){let Ae=T.texture.format;G=Ae===Mh||Ae===vh||Ae===_h}if(G){let Ae=T.texture.type,ze=Ae===ci||Ae===tr||Ae===Yo||Ae===Ko||Ae===xh||Ae===yh,je=De.getClearColor(),Ge=De.getClearAlpha(),$e=je.r,nt=je.g,et=je.b;ze?(p[0]=$e,p[1]=nt,p[2]=et,p[3]=Ge,U.clearBufferuiv(U.COLOR,0,p)):(x[0]=$e,x[1]=nt,x[2]=et,x[3]=Ge,U.clearBufferiv(U.COLOR,0,x))}else te|=U.COLOR_BUFFER_BIT}H&&(te|=U.DEPTH_BUFFER_BIT),ee&&(te|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Pe,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),De.dispose(),Q.dispose(),he.dispose(),ve.dispose(),ot.dispose(),Qe.dispose(),W.dispose(),Ce.dispose(),He.dispose(),ne.dispose(),Te.dispose(),Te.removeEventListener("sessionstart",sn),Te.removeEventListener("sessionend",mi),ln.stop()};function Pe(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Be(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let C=_e.autoReset,H=Re.enabled,ee=Re.autoUpdate,te=Re.needsUpdate,G=Re.type;k(),_e.autoReset=C,Re.enabled=H,Re.autoUpdate=ee,Re.needsUpdate=te,Re.type=G}function Me(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ae(C){let H=C.target;H.removeEventListener("dispose",ae),qe(H)}function qe(C){tt(C),ve.remove(C)}function tt(C){let H=ve.get(C).programs;H!==void 0&&(H.forEach(function(ee){ne.releaseProgram(ee)}),C.isShaderMaterial&&ne.releaseShaderCache(C))}this.renderBufferDirect=function(C,H,ee,te,G,Ae){H===null&&(H=ge);let ze=G.isMesh&&G.matrixWorld.determinant()<0,je=ut(C,H,ee,te,G);re.setMaterial(te,ze);let Ge=ee.index,$e=1;if(te.wireframe===!0){if(Ge=E.getWireframeAttribute(ee),Ge===void 0)return;$e=2}let nt=ee.drawRange,et=ee.attributes.position,bt=nt.start*$e,Ft=(nt.start+nt.count)*$e;Ae!==null&&(bt=Math.max(bt,Ae.start*$e),Ft=Math.min(Ft,(Ae.start+Ae.count)*$e)),Ge!==null?(bt=Math.max(bt,0),Ft=Math.min(Ft,Ge.count)):et!=null&&(bt=Math.max(bt,0),Ft=Math.min(Ft,et.count));let tn=Ft-bt;if(tn<0||tn===1/0)return;Ce.setup(G,te,je,ee,Ge);let Wt,kt=ue;if(Ge!==null&&(Wt=N.get(Ge),kt=fe,kt.setIndex(Wt)),G.isMesh)te.wireframe===!0?(re.setLineWidth(te.wireframeLinewidth*Ie()),kt.setMode(U.LINES)):kt.setMode(U.TRIANGLES);else if(G.isLine){let it=te.linewidth;it===void 0&&(it=1),re.setLineWidth(it*Ie()),G.isLineSegments?kt.setMode(U.LINES):G.isLineLoop?kt.setMode(U.LINE_LOOP):kt.setMode(U.LINE_STRIP)}else G.isPoints?kt.setMode(U.POINTS):G.isSprite&&kt.setMode(U.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)Fo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),kt.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(ce.get("WEBGL_multi_draw"))kt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let it=G._multiDrawStarts,Zt=G._multiDrawCounts,At=G._multiDrawCount,ei=Ge?N.get(Ge).bytesPerElement:1,fo=ve.get(te).currentProgram.getUniforms();for(let ti=0;ti<At;ti++)fo.setValue(U,"_gl_DrawID",ti),kt.render(it[ti]/ei,Zt[ti])}else if(G.isInstancedMesh)kt.renderInstances(bt,tn,G.count);else if(ee.isInstancedBufferGeometry){let it=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,Zt=Math.min(ee.instanceCount,it);kt.renderInstances(bt,tn,Zt)}else kt.render(bt,tn)};function yt(C,H,ee){C.transparent===!0&&C.side===rn&&C.forceSinglePass===!1?(C.side=Cn,C.needsUpdate=!0,Xi(C,H,ee),C.side=Mn,C.needsUpdate=!0,Xi(C,H,ee),C.side=rn):Xi(C,H,ee)}this.compile=function(C,H,ee=null){ee===null&&(ee=C),m=he.get(ee),m.init(H),_.push(m),ee.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(m.pushLight(G),G.castShadow&&m.pushShadow(G))}),C!==ee&&C.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(m.pushLight(G),G.castShadow&&m.pushShadow(G))}),m.setupLights();let te=new Set;return C.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let Ae=G.material;if(Ae)if(Array.isArray(Ae))for(let ze=0;ze<Ae.length;ze++){let je=Ae[ze];yt(je,ee,G),te.add(je)}else yt(Ae,ee,G),te.add(Ae)}),m=_.pop(),te},this.compileAsync=function(C,H,ee=null){let te=this.compile(C,H,ee);return new Promise(G=>{function Ae(){if(te.forEach(function(ze){ve.get(ze).currentProgram.isReady()&&te.delete(ze)}),te.size===0){G(C);return}setTimeout(Ae,10)}ce.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let wt=null;function fn(C){wt&&wt(C)}function sn(){ln.stop()}function mi(){ln.start()}let ln=new q0;ln.setAnimationLoop(fn),typeof self<"u"&&ln.setContext(self),this.setAnimationLoop=function(C){wt=C,Te.setAnimationLoop(C),C===null?ln.stop():ln.start()},Te.addEventListener("sessionstart",sn),Te.addEventListener("sessionend",mi),this.render=function(C,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),Te.enabled===!0&&Te.isPresenting===!0&&(Te.cameraAutoUpdate===!0&&Te.updateCamera(H),H=Te.getCamera()),C.isScene===!0&&C.onBeforeRender(y,C,H,T),m=he.get(C,_.length),m.init(H),_.push(m),$.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),be.setFromProjectionMatrix($,Di,H.reversedDepth),j=this.localClippingEnabled,Ue=xe.init(this.clippingPlanes,j),g=Q.get(C,v.length),g.init(),v.push(g),Te.enabled===!0&&Te.isPresenting===!0){let Ae=y.xr.getDepthSensingMesh();Ae!==null&&_n(Ae,H,-1/0,y.sortObjects)}_n(C,H,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(J,X),de=Te.enabled===!1||Te.isPresenting===!1||Te.hasDepthSensing()===!1,de&&De.addToRenderList(g,C),this.info.render.frame++,Ue===!0&&xe.beginShadows();let ee=m.state.shadowsArray;Re.render(ee,C,H),Ue===!0&&xe.endShadows(),this.info.autoReset===!0&&this.info.reset();let te=g.opaque,G=g.transmissive;if(m.setupLights(),H.isArrayCamera){let Ae=H.cameras;if(G.length>0)for(let ze=0,je=Ae.length;ze<je;ze++){let Ge=Ae[ze];Xn(te,G,C,Ge)}de&&De.render(C);for(let ze=0,je=Ae.length;ze<je;ze++){let Ge=Ae[ze];Sn(g,C,Ge,Ge.viewport)}}else G.length>0&&Xn(te,G,C,H),de&&De.render(C),Sn(g,C,H);T!==null&&A===0&&(Ee.updateMultisampleRenderTarget(T),Ee.updateRenderTargetMipmap(T)),C.isScene===!0&&C.onAfterRender(y,C,H),Ce.resetDefaultState(),S=-1,M=null,_.pop(),_.length>0?(m=_[_.length-1],Ue===!0&&xe.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function _n(C,H,ee,te){if(C.visible===!1)return;if(C.layers.test(H.layers)){if(C.isGroup)ee=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(H);else if(C.isLight)m.pushLight(C),C.castShadow&&m.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||be.intersectsSprite(C)){te&&Oe.setFromMatrixPosition(C.matrixWorld).applyMatrix4($);let ze=W.update(C),je=C.material;je.visible&&g.push(C,ze,je,ee,Oe.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||be.intersectsObject(C))){let ze=W.update(C),je=C.material;if(te&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Oe.copy(C.boundingSphere.center)):(ze.boundingSphere===null&&ze.computeBoundingSphere(),Oe.copy(ze.boundingSphere.center)),Oe.applyMatrix4(C.matrixWorld).applyMatrix4($)),Array.isArray(je)){let Ge=ze.groups;for(let $e=0,nt=Ge.length;$e<nt;$e++){let et=Ge[$e],bt=je[et.materialIndex];bt&&bt.visible&&g.push(C,ze,bt,ee,Oe.z,et)}}else je.visible&&g.push(C,ze,je,ee,Oe.z,null)}}let Ae=C.children;for(let ze=0,je=Ae.length;ze<je;ze++)_n(Ae[ze],H,ee,te)}function Sn(C,H,ee,te){let G=C.opaque,Ae=C.transmissive,ze=C.transparent;m.setupLightsView(ee),Ue===!0&&xe.setGlobalState(y.clippingPlanes,ee),te&&re.viewport(L.copy(te)),G.length>0&&Wi(G,H,ee),Ae.length>0&&Wi(Ae,H,ee),ze.length>0&&Wi(ze,H,ee),re.buffers.depth.setTest(!0),re.buffers.depth.setMask(!0),re.buffers.color.setMask(!0),re.setPolygonOffset(!1)}function Xn(C,H,ee,te){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[te.id]===void 0&&(m.state.transmissionRenderTarget[te.id]=new Kn(1,1,{generateMipmaps:!0,type:ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float")?nr:ci,minFilter:Ui,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:St.workingColorSpace}));let Ae=m.state.transmissionRenderTarget[te.id],ze=te.viewport||L;Ae.setSize(ze.z*y.transmissionResolutionScale,ze.w*y.transmissionResolutionScale);let je=y.getRenderTarget(),Ge=y.getActiveCubeFace(),$e=y.getActiveMipmapLevel();y.setRenderTarget(Ae),y.getClearColor(Y),K=y.getClearAlpha(),K<1&&y.setClearColor(16777215,.5),y.clear(),de&&De.render(ee);let nt=y.toneMapping;y.toneMapping=Rs;let et=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),m.setupLightsView(te),Ue===!0&&xe.setGlobalState(y.clippingPlanes,te),Wi(C,ee,te),Ee.updateMultisampleRenderTarget(Ae),Ee.updateRenderTargetMipmap(Ae),ce.has("WEBGL_multisampled_render_to_texture")===!1){let bt=!1;for(let Ft=0,tn=H.length;Ft<tn;Ft++){let Wt=H[Ft],kt=Wt.object,it=Wt.geometry,Zt=Wt.material,At=Wt.group;if(Zt.side===rn&&kt.layers.test(te.layers)){let ei=Zt.side;Zt.side=Cn,Zt.needsUpdate=!0,Gs(kt,ee,te,it,Zt,At),Zt.side=ei,Zt.needsUpdate=!0,bt=!0}}bt===!0&&(Ee.updateMultisampleRenderTarget(Ae),Ee.updateRenderTargetMipmap(Ae))}y.setRenderTarget(je,Ge,$e),y.setClearColor(Y,K),et!==void 0&&(te.viewport=et),y.toneMapping=nt}function Wi(C,H,ee){let te=H.isScene===!0?H.overrideMaterial:null;for(let G=0,Ae=C.length;G<Ae;G++){let ze=C[G],je=ze.object,Ge=ze.geometry,$e=ze.group,nt=ze.material;nt.allowOverride===!0&&te!==null&&(nt=te),je.layers.test(ee.layers)&&Gs(je,H,ee,Ge,nt,$e)}}function Gs(C,H,ee,te,G,Ae){C.onBeforeRender(y,H,ee,te,G,Ae),C.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),G.onBeforeRender(y,H,ee,te,C,Ae),G.transparent===!0&&G.side===rn&&G.forceSinglePass===!1?(G.side=Cn,G.needsUpdate=!0,y.renderBufferDirect(ee,H,te,G,C,Ae),G.side=Mn,G.needsUpdate=!0,y.renderBufferDirect(ee,H,te,G,C,Ae),G.side=rn):y.renderBufferDirect(ee,H,te,G,C,Ae),C.onAfterRender(y,H,ee,te,G,Ae)}function Xi(C,H,ee){H.isScene!==!0&&(H=ge);let te=ve.get(C),G=m.state.lights,Ae=m.state.shadowsArray,ze=G.state.version,je=ne.getParameters(C,G.state,Ae,H,ee),Ge=ne.getProgramCacheKey(je),$e=te.programs;te.environment=C.isMeshStandardMaterial?H.environment:null,te.fog=H.fog,te.envMap=(C.isMeshStandardMaterial?Qe:ot).get(C.envMap||te.environment),te.envMapRotation=te.environment!==null&&C.envMap===null?H.environmentRotation:C.envMapRotation,$e===void 0&&(C.addEventListener("dispose",ae),$e=new Map,te.programs=$e);let nt=$e.get(Ge);if(nt!==void 0){if(te.currentProgram===nt&&te.lightsStateVersion===ze)return pr(C,je),nt}else je.uniforms=ne.getUniforms(C),C.onBeforeCompile(je,y),nt=ne.acquireProgram(je,Ge),$e.set(Ge,nt),te.uniforms=je.uniforms;let et=te.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(et.clippingPlanes=xe.uniform),pr(C,je),te.needsLights=en(C),te.lightsStateVersion=ze,te.needsLights&&(et.ambientLightColor.value=G.state.ambient,et.lightProbe.value=G.state.probe,et.directionalLights.value=G.state.directional,et.directionalLightShadows.value=G.state.directionalShadow,et.spotLights.value=G.state.spot,et.spotLightShadows.value=G.state.spotShadow,et.rectAreaLights.value=G.state.rectArea,et.ltc_1.value=G.state.rectAreaLTC1,et.ltc_2.value=G.state.rectAreaLTC2,et.pointLights.value=G.state.point,et.pointLightShadows.value=G.state.pointShadow,et.hemisphereLights.value=G.state.hemi,et.directionalShadowMap.value=G.state.directionalShadowMap,et.directionalShadowMatrix.value=G.state.directionalShadowMatrix,et.spotShadowMap.value=G.state.spotShadowMap,et.spotLightMatrix.value=G.state.spotLightMatrix,et.spotLightMap.value=G.state.spotLightMap,et.pointShadowMap.value=G.state.pointShadowMap,et.pointShadowMatrix.value=G.state.pointShadowMatrix),te.currentProgram=nt,te.uniformsList=null,nt}function qn(C){if(C.uniformsList===null){let H=C.currentProgram.getUniforms();C.uniformsList=ta.seqWithValue(H.seq,C.uniforms)}return C.uniformsList}function pr(C,H){let ee=ve.get(C);ee.outputColorSpace=H.outputColorSpace,ee.batching=H.batching,ee.batchingColor=H.batchingColor,ee.instancing=H.instancing,ee.instancingColor=H.instancingColor,ee.instancingMorph=H.instancingMorph,ee.skinning=H.skinning,ee.morphTargets=H.morphTargets,ee.morphNormals=H.morphNormals,ee.morphColors=H.morphColors,ee.morphTargetsCount=H.morphTargetsCount,ee.numClippingPlanes=H.numClippingPlanes,ee.numIntersection=H.numClipIntersection,ee.vertexAlphas=H.vertexAlphas,ee.vertexTangents=H.vertexTangents,ee.toneMapping=H.toneMapping}function ut(C,H,ee,te,G){H.isScene!==!0&&(H=ge),Ee.resetTextureUnits();let Ae=H.fog,ze=te.isMeshStandardMaterial?H.environment:null,je=T===null?y.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:En,Ge=(te.isMeshStandardMaterial?Qe:ot).get(te.envMap||ze),$e=te.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,nt=!!ee.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),et=!!ee.morphAttributes.position,bt=!!ee.morphAttributes.normal,Ft=!!ee.morphAttributes.color,tn=Rs;te.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(tn=y.toneMapping);let Wt=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,kt=Wt!==void 0?Wt.length:0,it=ve.get(te),Zt=m.state.lights;if(Ue===!0&&(j===!0||C!==M)){let Vn=C===M&&te.id===S;xe.setState(te,C,Vn)}let At=!1;te.version===it.__version?(it.needsLights&&it.lightsStateVersion!==Zt.state.version||it.outputColorSpace!==je||G.isBatchedMesh&&it.batching===!1||!G.isBatchedMesh&&it.batching===!0||G.isBatchedMesh&&it.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&it.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&it.instancing===!1||!G.isInstancedMesh&&it.instancing===!0||G.isSkinnedMesh&&it.skinning===!1||!G.isSkinnedMesh&&it.skinning===!0||G.isInstancedMesh&&it.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&it.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&it.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&it.instancingMorph===!1&&G.morphTexture!==null||it.envMap!==Ge||te.fog===!0&&it.fog!==Ae||it.numClippingPlanes!==void 0&&(it.numClippingPlanes!==xe.numPlanes||it.numIntersection!==xe.numIntersection)||it.vertexAlphas!==$e||it.vertexTangents!==nt||it.morphTargets!==et||it.morphNormals!==bt||it.morphColors!==Ft||it.toneMapping!==tn||it.morphTargetsCount!==kt)&&(At=!0):(At=!0,it.__version=te.version);let ei=it.currentProgram;At===!0&&(ei=Xi(te,H,G));let fo=!1,ti=!1,ba=!1,jt=ei.getUniforms(),gi=it.uniforms;if(re.useProgram(ei.program)&&(fo=!0,ti=!0,ba=!0),te.id!==S&&(S=te.id,ti=!0),fo||M!==C){re.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),jt.setValue(U,"projectionMatrix",C.projectionMatrix),jt.setValue(U,"viewMatrix",C.matrixWorldInverse);let Yn=jt.map.cameraPosition;Yn!==void 0&&Yn.setValue(U,Se.setFromMatrixPosition(C.matrixWorld)),se.logarithmicDepthBuffer&&jt.setValue(U,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&jt.setValue(U,"isOrthographic",C.isOrthographicCamera===!0),M!==C&&(M=C,ti=!0,ba=!0)}if(G.isSkinnedMesh){jt.setOptional(U,G,"bindMatrix"),jt.setOptional(U,G,"bindMatrixInverse");let Vn=G.skeleton;Vn&&(Vn.boneTexture===null&&Vn.computeBoneTexture(),jt.setValue(U,"boneTexture",Vn.boneTexture,Ee))}G.isBatchedMesh&&(jt.setOptional(U,G,"batchingTexture"),jt.setValue(U,"batchingTexture",G._matricesTexture,Ee),jt.setOptional(U,G,"batchingIdTexture"),jt.setValue(U,"batchingIdTexture",G._indirectTexture,Ee),jt.setOptional(U,G,"batchingColorTexture"),G._colorsTexture!==null&&jt.setValue(U,"batchingColorTexture",G._colorsTexture,Ee));let xi=ee.morphAttributes;if((xi.position!==void 0||xi.normal!==void 0||xi.color!==void 0)&&pe.update(G,ee,ei),(ti||it.receiveShadow!==G.receiveShadow)&&(it.receiveShadow=G.receiveShadow,jt.setValue(U,"receiveShadow",G.receiveShadow)),te.isMeshGouraudMaterial&&te.envMap!==null&&(gi.envMap.value=Ge,gi.flipEnvMap.value=Ge.isCubeTexture&&Ge.isRenderTargetTexture===!1?-1:1),te.isMeshStandardMaterial&&te.envMap===null&&H.environment!==null&&(gi.envMapIntensity.value=H.environmentIntensity),ti&&(jt.setValue(U,"toneMappingExposure",y.toneMappingExposure),it.needsLights&&Bt(gi,ba),Ae&&te.fog===!0&&V.refreshFogUniforms(gi,Ae),V.refreshMaterialUniforms(gi,te,B,q,m.state.transmissionRenderTarget[C.id]),ta.upload(U,qn(it),gi,Ee)),te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(ta.upload(U,qn(it),gi,Ee),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&jt.setValue(U,"center",G.center),jt.setValue(U,"modelViewMatrix",G.modelViewMatrix),jt.setValue(U,"normalMatrix",G.normalMatrix),jt.setValue(U,"modelMatrix",G.matrixWorld),te.isShaderMaterial||te.isRawShaderMaterial){let Vn=te.uniformsGroups;for(let Yn=0,Xu=Vn.length;Yn<Xu;Yn++){let mr=Vn[Yn];He.update(mr,ei),He.bind(mr,ei)}}return ei}function Bt(C,H){C.ambientLightColor.needsUpdate=H,C.lightProbe.needsUpdate=H,C.directionalLights.needsUpdate=H,C.directionalLightShadows.needsUpdate=H,C.pointLights.needsUpdate=H,C.pointLightShadows.needsUpdate=H,C.spotLights.needsUpdate=H,C.spotLightShadows.needsUpdate=H,C.rectAreaLights.needsUpdate=H,C.hemisphereLights.needsUpdate=H}function en(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(C,H,ee){let te=ve.get(C);te.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),ve.get(C.texture).__webglTexture=H,ve.get(C.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:ee,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,H){let ee=ve.get(C);ee.__webglFramebuffer=H,ee.__useDefaultFramebuffer=H===void 0};let wn=U.createFramebuffer();this.setRenderTarget=function(C,H=0,ee=0){T=C,w=H,A=ee;let te=!0,G=null,Ae=!1,ze=!1;if(C){let Ge=ve.get(C);if(Ge.__useDefaultFramebuffer!==void 0)re.bindFramebuffer(U.FRAMEBUFFER,null),te=!1;else if(Ge.__webglFramebuffer===void 0)Ee.setupRenderTarget(C);else if(Ge.__hasExternalTextures)Ee.rebindTextures(C,ve.get(C.texture).__webglTexture,ve.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let et=C.depthTexture;if(Ge.__boundDepthTexture!==et){if(et!==null&&ve.has(et)&&(C.width!==et.image.width||C.height!==et.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ee.setupDepthRenderbuffer(C)}}let $e=C.texture;($e.isData3DTexture||$e.isDataArrayTexture||$e.isCompressedArrayTexture)&&(ze=!0);let nt=ve.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(nt[H])?G=nt[H][ee]:G=nt[H],Ae=!0):C.samples>0&&Ee.useMultisampledRTT(C)===!1?G=ve.get(C).__webglMultisampledFramebuffer:Array.isArray(nt)?G=nt[ee]:G=nt,L.copy(C.viewport),O.copy(C.scissor),z=C.scissorTest}else L.copy(ie).multiplyScalar(B).floor(),O.copy(Le).multiplyScalar(B).floor(),z=Ne;if(ee!==0&&(G=wn),re.bindFramebuffer(U.FRAMEBUFFER,G)&&te&&re.drawBuffers(C,G),re.viewport(L),re.scissor(O),re.setScissorTest(z),Ae){let Ge=ve.get(C.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ge.__webglTexture,ee)}else if(ze){let Ge=H;for(let $e=0;$e<C.textures.length;$e++){let nt=ve.get(C.textures[$e]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+$e,nt.__webglTexture,ee,Ge)}}else if(C!==null&&ee!==0){let Ge=ve.get(C.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ge.__webglTexture,ee)}S=-1},this.readRenderTargetPixels=function(C,H,ee,te,G,Ae,ze,je=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ge=ve.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ze!==void 0&&(Ge=Ge[ze]),Ge){re.bindFramebuffer(U.FRAMEBUFFER,Ge);try{let $e=C.textures[je],nt=$e.format,et=$e.type;if(!se.textureFormatReadable(nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!se.textureTypeReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=C.width-te&&ee>=0&&ee<=C.height-G&&(C.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+je),U.readPixels(H,ee,te,G,Fe.convert(nt),Fe.convert(et),Ae))}finally{let $e=T!==null?ve.get(T).__webglFramebuffer:null;re.bindFramebuffer(U.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(C,H,ee,te,G,Ae,ze,je=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ge=ve.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ze!==void 0&&(Ge=Ge[ze]),Ge)if(H>=0&&H<=C.width-te&&ee>=0&&ee<=C.height-G){re.bindFramebuffer(U.FRAMEBUFFER,Ge);let $e=C.textures[je],nt=$e.format,et=$e.type;if(!se.textureFormatReadable(nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!se.textureTypeReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let bt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,bt),U.bufferData(U.PIXEL_PACK_BUFFER,Ae.byteLength,U.STREAM_READ),C.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+je),U.readPixels(H,ee,te,G,Fe.convert(nt),Fe.convert(et),0);let Ft=T!==null?ve.get(T).__webglFramebuffer:null;re.bindFramebuffer(U.FRAMEBUFFER,Ft);let tn=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await p0(U,tn,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,bt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Ae),U.deleteBuffer(bt),U.deleteSync(tn),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,H=null,ee=0){let te=Math.pow(2,-ee),G=Math.floor(C.image.width*te),Ae=Math.floor(C.image.height*te),ze=H!==null?H.x:0,je=H!==null?H.y:0;Ee.setTexture2D(C,0),U.copyTexSubImage2D(U.TEXTURE_2D,ee,0,0,ze,je,G,Ae),re.unbindTexture()};let qi=U.createFramebuffer(),Yi=U.createFramebuffer();this.copyTextureToTexture=function(C,H,ee=null,te=null,G=0,Ae=null){Ae===null&&(G!==0?(Fo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ae=G,G=0):Ae=0);let ze,je,Ge,$e,nt,et,bt,Ft,tn,Wt=C.isCompressedTexture?C.mipmaps[Ae]:C.image;if(ee!==null)ze=ee.max.x-ee.min.x,je=ee.max.y-ee.min.y,Ge=ee.isBox3?ee.max.z-ee.min.z:1,$e=ee.min.x,nt=ee.min.y,et=ee.isBox3?ee.min.z:0;else{let xi=Math.pow(2,-G);ze=Math.floor(Wt.width*xi),je=Math.floor(Wt.height*xi),C.isDataArrayTexture?Ge=Wt.depth:C.isData3DTexture?Ge=Math.floor(Wt.depth*xi):Ge=1,$e=0,nt=0,et=0}te!==null?(bt=te.x,Ft=te.y,tn=te.z):(bt=0,Ft=0,tn=0);let kt=Fe.convert(H.format),it=Fe.convert(H.type),Zt;H.isData3DTexture?(Ee.setTexture3D(H,0),Zt=U.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Ee.setTexture2DArray(H,0),Zt=U.TEXTURE_2D_ARRAY):(Ee.setTexture2D(H,0),Zt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,H.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,H.unpackAlignment);let At=U.getParameter(U.UNPACK_ROW_LENGTH),ei=U.getParameter(U.UNPACK_IMAGE_HEIGHT),fo=U.getParameter(U.UNPACK_SKIP_PIXELS),ti=U.getParameter(U.UNPACK_SKIP_ROWS),ba=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Wt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Wt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,$e),U.pixelStorei(U.UNPACK_SKIP_ROWS,nt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,et);let jt=C.isDataArrayTexture||C.isData3DTexture,gi=H.isDataArrayTexture||H.isData3DTexture;if(C.isDepthTexture){let xi=ve.get(C),Vn=ve.get(H),Yn=ve.get(xi.__renderTarget),Xu=ve.get(Vn.__renderTarget);re.bindFramebuffer(U.READ_FRAMEBUFFER,Yn.__webglFramebuffer),re.bindFramebuffer(U.DRAW_FRAMEBUFFER,Xu.__webglFramebuffer);for(let mr=0;mr<Ge;mr++)jt&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ve.get(C).__webglTexture,G,et+mr),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ve.get(H).__webglTexture,Ae,tn+mr)),U.blitFramebuffer($e,nt,ze,je,bt,Ft,ze,je,U.DEPTH_BUFFER_BIT,U.NEAREST);re.bindFramebuffer(U.READ_FRAMEBUFFER,null),re.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(G!==0||C.isRenderTargetTexture||ve.has(C)){let xi=ve.get(C),Vn=ve.get(H);re.bindFramebuffer(U.READ_FRAMEBUFFER,qi),re.bindFramebuffer(U.DRAW_FRAMEBUFFER,Yi);for(let Yn=0;Yn<Ge;Yn++)jt?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,xi.__webglTexture,G,et+Yn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,xi.__webglTexture,G),gi?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Vn.__webglTexture,Ae,tn+Yn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Vn.__webglTexture,Ae),G!==0?U.blitFramebuffer($e,nt,ze,je,bt,Ft,ze,je,U.COLOR_BUFFER_BIT,U.NEAREST):gi?U.copyTexSubImage3D(Zt,Ae,bt,Ft,tn+Yn,$e,nt,ze,je):U.copyTexSubImage2D(Zt,Ae,bt,Ft,$e,nt,ze,je);re.bindFramebuffer(U.READ_FRAMEBUFFER,null),re.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else gi?C.isDataTexture||C.isData3DTexture?U.texSubImage3D(Zt,Ae,bt,Ft,tn,ze,je,Ge,kt,it,Wt.data):H.isCompressedArrayTexture?U.compressedTexSubImage3D(Zt,Ae,bt,Ft,tn,ze,je,Ge,kt,Wt.data):U.texSubImage3D(Zt,Ae,bt,Ft,tn,ze,je,Ge,kt,it,Wt):C.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Ae,bt,Ft,ze,je,kt,it,Wt.data):C.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Ae,bt,Ft,Wt.width,Wt.height,kt,Wt.data):U.texSubImage2D(U.TEXTURE_2D,Ae,bt,Ft,ze,je,kt,it,Wt);U.pixelStorei(U.UNPACK_ROW_LENGTH,At),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ei),U.pixelStorei(U.UNPACK_SKIP_PIXELS,fo),U.pixelStorei(U.UNPACK_SKIP_ROWS,ti),U.pixelStorei(U.UNPACK_SKIP_IMAGES,ba),Ae===0&&H.generateMipmaps&&U.generateMipmap(Zt),re.unbindTexture()},this.initRenderTarget=function(C){ve.get(C).__webglFramebuffer===void 0&&Ee.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Ee.setTextureCube(C,0):C.isData3DTexture?Ee.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Ee.setTexture2DArray(C,0):Ee.setTexture2D(C,0),re.unbindTexture()},this.resetState=function(){w=0,A=0,T=null,re.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=St._getDrawingBufferColorSpace(e),t.unpackColorSpace=St._getUnpackColorSpace()}};var Cc=class i extends dt{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Vt;let n=this,s=t.color!==void 0?new We(t.color):new We(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,l=t.shader||i.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,h=new _i,u=new P,f=new P,d=new P,p=new st,x=new P(0,0,-1),g=new lt,m=new P,v=new P,_=new lt,y=new st,b=this.camera,w=new Kn(r,o,{samples:c,type:nr}),A=new Rn({name:l.name!==void 0?l.name:"unspecified",uniforms:Jh.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});A.uniforms.tDiffuse.value=w.texture,A.uniforms.color.value=s,A.uniforms.textureMatrix.value=y,this.material=A,this.onBeforeRender=function(T,S,M){if(f.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(M.matrixWorld),p.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(p),m.subVectors(f,d),m.dot(u)>0===!0&&this.forceUpdate===!1)return;m.reflect(u).negate(),m.add(f),p.extractRotation(M.matrixWorld),x.set(0,0,-1),x.applyMatrix4(p),x.add(d),v.subVectors(f,x),v.reflect(u).negate(),v.add(f),b.position.copy(m),b.up.set(0,1,0),b.up.applyMatrix4(p),b.up.reflect(u),b.lookAt(v),b.far=M.far,b.updateMatrixWorld(),b.projectionMatrix.copy(M.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(b.projectionMatrix),y.multiply(b.matrixWorldInverse),y.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,f),h.applyMatrix4(b.matrixWorldInverse),g.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let O=b.projectionMatrix;_.x=(Math.sign(g.x)+O.elements[8])/O.elements[0],_.y=(Math.sign(g.y)+O.elements[9])/O.elements[5],_.z=-1,_.w=(1+O.elements[10])/O.elements[14],g.multiplyScalar(2/g.dot(_)),O.elements[2]=g.x,O.elements[6]=g.y,O.elements[10]=g.z+1-a,O.elements[14]=g.w,n.visible=!1;let z=T.getRenderTarget(),Y=T.xr.enabled,K=T.shadowMap.autoUpdate;T.xr.enabled=!1,T.shadowMap.autoUpdate=!1,T.setRenderTarget(w),T.state.buffers.depth.setMask(!0),T.autoClear===!1&&T.clear(),T.render(S,b),T.xr.enabled=Y,T.shadowMap.autoUpdate=K,T.setRenderTarget(z);let F=M.viewport;F!==void 0&&T.state.viewport(F),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return w},this.dispose=function(){w.dispose(),n.material.dispose()}}};Cc.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function $0(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Pt,c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=J0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let p=J0(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function J0(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Tt(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<t;p++){let x=h.getComponent(f,p);a.setComponent(f+u,p,x)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function Md(i,e){if(e===jf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Jo||e===Ac){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Jo)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var iu=class extends ts{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Rd(t)}),this.register(function(t){return new Cd(t)}),this.register(function(t){return new Bd(t)}),this.register(function(t){return new kd(t)}),this.register(function(t){return new zd(t)}),this.register(function(t){return new Pd(t)}),this.register(function(t){return new Ld(t)}),this.register(function(t){return new Dd(t)}),this.register(function(t){return new Nd(t)}),this.register(function(t){return new Ed(t)}),this.register(function(t){return new Ud(t)}),this.register(function(t){return new Id(t)}),this.register(function(t){return new Od(t)}),this.register(function(t){return new Fd(t)}),this.register(function(t){return new Td(t)}),this.register(function(t){return new Vd(t)}),this.register(function(t){return new Hd(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=As.extractUrlBase(e);o=As.resolveURL(c,this.path)}else o=As.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Xo(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===ig){try{o[_t.KHR_BINARY_GLTF]=new Gd(e)}catch(u){s&&s(u);return}r=JSON.parse(o[_t.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new jd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case _t.KHR_MATERIALS_UNLIT:o[u]=new Ad;break;case _t.KHR_DRACO_MESH_COMPRESSION:o[u]=new Wd(r,this.dracoLoader);break;case _t.KHR_TEXTURE_TRANSFORM:o[u]=new Xd;break;case _t.KHR_MESH_QUANTIZATION:o[u]=new qd;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function ib(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var _t={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Td=class{constructor(e){this.parser=e,this.name=_t.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new We(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],En);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new er(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ni(h),c.distance=u;break;case"spot":c=new Vr(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),ss(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Ad=class{constructor(){this.name=_t.KHR_MATERIALS_UNLIT}getMaterialType(){return It}extendParams(e,t,n){let s=[];e.color=new We(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],En),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Xt))}return Promise.all(s)}},Ed=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Rd=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new me(a,a)}return Promise.all(r)}},Cd=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Id=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Pd=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new We(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],En)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Xt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Ld=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Dd=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new We().setRGB(a[0],a[1],a[2],En),Promise.all(r)}},Nd=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Ud=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new We().setRGB(a[0],a[1],a[2],En),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Xt)),Promise.all(r)}},Fd=class{constructor(e){this.parser=e,this.name=_t.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Od=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Bd=class{constructor(e){this.parser=e,this.name=_t.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},kd=class{constructor(e){this.parser=e,this.name=_t.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},zd=class{constructor(e){this.parser=e,this.name=_t.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Vd=class{constructor(e){this.name=_t.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},Hd=class{constructor(e){this.name=_t.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Si.TRIANGLES&&c.mode!==Si.TRIANGLE_STRIP&&c.mode!==Si.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let p of u){let x=new st,g=new P,m=new Rt,v=new P(1,1,1),_=new Ms(p.geometry,p.material,f);for(let y=0;y<f;y++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,y),l.SCALE&&v.fromBufferAttribute(l.SCALE,y),_.setMatrixAt(y,x.compose(g,m,v));for(let y in l)if(y==="_COLOR_0"){let b=l[y];_.instanceColor=new Ji(b.array,b.itemSize,b.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&p.geometry.setAttribute(y,l[y]);Ut.prototype.copy.call(_,p),this.parser.assignFinalMaterial(_),d.push(_)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},ig="glTF",Ic=12,Q0={JSON:1313821514,BIN:5130562},Gd=class{constructor(e){this.name=_t.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ic),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==ig)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Ic,r=new DataView(e,Ic),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Q0.JSON){let c=new Uint8Array(e,Ic+o,a);this.content=n.decode(c)}else if(l===Q0.BIN){let c=Ic+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Wd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=_t.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=Kd[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Kd[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=sa[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let p in d.attributes){let x=d.attributes[p],g=l[p];g!==void 0&&(x.normalized=g)}u(d)},a,c,En,f)})})}},Xd=class{constructor(){this.name=_t.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},qd=class{constructor(){this.name=_t.KHR_MESH_QUANTIZATION}},su=class extends Ss{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,p=e*c,x=p-c,g=-2*d+3*f,m=d-f,v=1-g,_=m-f+u;for(let y=0;y!==a;y++){let b=o[x+y+a],w=o[x+y+l]*h,A=o[p+y+a],T=o[p+y]*h;r[y]=v*b+_*w+g*A+m*T}return r}},sb=new Rt,Yd=class extends su{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return sb.fromArray(r).normalize().toArray(r),r}},Si={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},sa={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},eg={9728:Tn,9729:An,9984:mh,9985:qo,9986:Xr,9987:Ui},tg={33071:Ki,33648:Do,10497:ji},bd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Kd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ir={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},rb={CUBICSPLINE:void 0,LINEAR:Tr,STEP:wr},Sd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function ob(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new nn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Mn})),i.DefaultMaterial}function Jr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ss(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function ab(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function cb(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function lb(i){let e,t=i.extensions&&i.extensions[_t.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+wd(t.attributes):e=i.indices+":"+wd(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+wd(i.targets[n]);return e}function wd(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Zd(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function hb(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var ub=new st,jd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new ib,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new gc(this.options.manager):this.textureLoader=new vc(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Xo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Jr(r,a,s),ss(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[_t.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(As.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=bd[s.type],a=sa[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new Tt(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=bd[s.type],c=sa[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,x,g;if(d&&d!==u){let m=Math.floor(f/d),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,_=t.cache.get(v);_||(x=new c(a,m*d,s.count*d/h),_=new Ir(x,d/h),t.cache.add(v,_)),g=new Js(_,l,f%d/h,p)}else a===null?x=new c(s.count*l):x=new c(a,f,s.count*l),g=new Tt(x,l,p);if(s.sparse!==void 0){let m=bd.SCALAR,v=sa[s.sparse.indices.componentType],_=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,b=new v(o[1],_,s.sparse.count*m),w=new c(o[2],y,s.sparse.count*l);a!==null&&(g=new Tt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let A=0,T=b.length;A<T;A++){let S=b[A];if(g.setX(S,w[A*l]),l>=2&&g.setY(S,w[A*l+1]),l>=3&&g.setZ(S,w[A*l+2]),l>=4&&g.setW(S,w[A*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=eg[f.magFilter]||An,h.minFilter=eg[f.minFilter]||Ui,h.wrapS=tg[f.wrapS]||ji,h.wrapT=tg[f.wrapT]||ji,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Tn&&h.minFilter!==An,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let p=f;t.isImageBitmapLoader===!0&&(p=function(x){let g=new dn(x);g.needsUpdate=!0,f(g)}),t.load(As.resolveURL(u,r.path),p,void 0,d)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),ss(u,o),u.userData.mimeType=o.mimeType||hb(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[_t.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[_t.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[_t.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Qs,On.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Vo,On.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return nn}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[_t.KHR_MATERIALS_UNLIT]){let u=s[_t.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new We(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],En),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,Xt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=rn);let h=r.alphaMode||Sd.OPAQUE;if(h===Sd.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Sd.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==It&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new me(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==It&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==It){let u=r.emissiveFactor;a.emissive=new We().setRGB(u[0],u[1],u[2],En)}return r.emissiveTexture!==void 0&&o!==It&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Xt)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),ss(u,r),t.associations.set(u,{materials:e}),r.extensions&&Jr(s,u,r),u})}createUniqueName(e){let t=zt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[_t.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return ng(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=lb(c),u=s[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[_t.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=ng(new Pt,c,t),s[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?ob(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,p=h.length;d<p;d++){let x=h[d],g=o[d],m,v=c[d];if(g.mode===Si.TRIANGLES||g.mode===Si.TRIANGLE_STRIP||g.mode===Si.TRIANGLE_FAN||g.mode===void 0)m=r.isSkinnedMesh===!0?new Pr(x,v):new dt(x,v),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),g.mode===Si.TRIANGLE_STRIP?m.geometry=Md(m.geometry,Ac):g.mode===Si.TRIANGLE_FAN&&(m.geometry=Md(m.geometry,Jo));else if(g.mode===Si.LINES)m=new Za(x,v);else if(g.mode===Si.LINE_STRIP)m=new Dr(x,v);else if(g.mode===Si.LINE_LOOP)m=new ja(x,v);else if(g.mode===Si.POINTS)m=new Nr(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&cb(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),ss(m,r),g.extensions&&Jr(s,m,g),t.assignFinalMaterial(m),u.push(m)}for(let d=0,p=u.length;d<p;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&Jr(s,u[0],r),u[0];let f=new si;r.extensions&&Jr(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,p=u.length;d<p;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Vt($o.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Hr(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ss(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let f=new st;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Ka(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],p=s.samplers[d.sampler],x=d.target,g=x.node,m=s.parameters!==void 0?s.parameters[p.input]:p.input,v=s.parameters!==void 0?s.parameters[p.output]:p.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",v)),c.push(p),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],p=u[2],x=u[3],g=u[4],m=[];for(let _=0,y=f.length;_<y;_++){let b=f[_],w=d[_],A=p[_],T=x[_],S=g[_];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();let M=n._createAnimationTracks(b,w,A,T,S);if(M)for(let L=0;L<M.length;L++)m.push(M[L])}let v=new mc(r,void 0,m);return ss(v,s),v})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,ub)});for(let d=0,p=u.length;d<p;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new zo:c.length>1?h=new si:c.length===1?h=c[0]:h=new Ut,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),ss(h,r),r.extensions&&Jr(n,h,r),r.matrix!==void 0){let u=new st;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new si;n.name&&(r.name=s.createUniqueName(n.name)),ss(r,n),n.extensions&&Jr(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof On||f instanceof dn)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];ir[r.path]===ir.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(ir[r.path]){case ir.weights:c=$i;break;case ir.rotation:c=Qi;break;case ir.translation:case ir.scale:c=es;break;default:switch(n.itemSize){case 1:c=$i;break;case 2:case 3:default:c=es;break}break}let h=s.interpolation!==void 0?rb[s.interpolation]:Tr,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let p=new c(l[f]+"."+ir[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),o.push(p)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Zd(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Qi?Yd:su;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function fb(i,e,t){let n=e.attributes,s=new ri;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new P(l[0],l[1],l[2]),new P(c[0],c[1],c[2])),a.normalized){let h=Zd(sa[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new P,l=new P;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){let x=Zd(sa[f.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Fn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function ng(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=Kd[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return St.workingColorSpace!==En&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${St.workingColorSpace}" not supported.`),ss(i,e),fb(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?ab(i,e.targets,t):i})}function sg(i){let e=new Map,t=new Map,n=i.clone();return rg(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function rg(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)rg(i.children[n],e.children[n],t)}var db=(i,e,t,n,s,r,o,a,l=0)=>[i*e,t,n,i*s,r,o,i*a,i*l],og=(...i)=>[-1,1].map(e=>db(e,...i)),Jd=[["\u81EA\u7136\u5782\u624B"],["\u5355\u624B\u81F4\u610F"],["\u53CC\u624B\u4E3E\u8D77"],["\u88D9\u524D\u53E0\u624B",[[-.023,.932,.193,.89,-.39,.2,-.8,.35],[.036,.976,.204,-.93,-.37,.07,.84,-.27]],.044,-.035],["\u4FA7\u9996\u8046\u542C",[null,[.169,1.356,.111,.06,.98,-.19,.55,.11]],.03,-.128],["\u53CC\u624B\u6367\u5FC3",og(.105,1.188,.198,-.93,.33,.04,.89,.11),.051,.03],["\u793C\u5BBE\u9080\u7EA6",[[-.055,1.056,.161,.92,.28,.05,-1.07,.12],[.362,1.106,.232,.74,.22,.64,1.16,1.27]],.087,.043],["\u53CC\u81C2\u8F7B\u5C55",og(.383,.997,.115,.77,-.59,.16,.29,-.12),-.044,.043]],Is=Jd.map(([i])=>i);function ag(i){let[,e,t=0,n=0]=Jd[i]||Jd[0];return e?{targets:e.map((r,o)=>{if(!r)return;let[a,l,c,h,u,f,d,p]=r,x=new P(h,u,f).normalize();return{goal:new P(a,l-.899,c),pole:d,aim:x,twist:p,fingers:new P(o?.025:-.025,-.094,.028).normalize()}}),nod:t,tilt:n}:void 0}function cg(i){let e=["Head","ArmL","ArmR","SleeveL","SleeveR","HandL","HandR"].map(s=>({bone:i[s],start:new Rt,last:new Rt})),t,n=0;return(s,r)=>{if(t!==s&&t!=null){n=0;for(let a of e)a.start.copy(a.last)}r==null||t==null?n=1:n=Math.min(1,n+r/.46);let o=n*n*(3-2*n);for(let{bone:a,last:l,start:c}of e)n<1&&a.quaternion.slerp(c,1-o),l.copy(a.quaternion);t=s}}var pb=[["L",-.075,.114,.193,-1.18,.23,.35],["R",.075,.111,.211,-1.18,-.23,-.27]];function lg(i){let e=new P,t=new P,n=new P,s=new P,r=new P,o=new P,a=i.Spine,l=new Rt,c=new Rt,h=new Rt,u=new Rt,f=pb.map(([g,m,v,_,y,b,w])=>{let A=i["Arm"+g],T=i["Sleeve"+g],S=i["Hand"+g],M=T.position.length(),L=S.position.length(),O=new P(m,v,_),z=new Rt().setFromEuler(new Zn(y,b,w,"YXZ"));return{arm:A,sleeve:T,hand:S,a:M,b:L,goal:O,palm:z}});function d(g,m,v,_,y,b,w){b.multiplyQuaternions(y,g.quaternion),r.copy(m).normalize().applyQuaternion(b),o.subVectors(_,v).normalize(),b.premultiply(u.setFromUnitVectors(r,o)),g.quaternion.slerp(h.copy(y).invert().multiply(b),w)}let p=Is.map((g,m)=>ag(m)),x=new Rt;return(g,m)=>{let v=p[m];if(!(!g&&!v)){v&&(g=1,i.Head.rotation.x+=v.nod,i.Head.rotation.z+=v.tilt);for(let _=0;_<f.length;_++){let{arm:y,sleeve:b,hand:w,a:A,b:T}=f[_],S=v?v.targets[_]:f[_];if(!S)continue;let{goal:M}=S;e.copy(y.position).applyQuaternion(a.quaternion).add(a.position),n.subVectors(M,e);let L=Math.min(A+T,Math.max(.001,n.length()));n.normalize(),s.set(S.pole??.59*Math.sign(M.x),-1,0),s.addScaledVector(n,-s.dot(n)).normalize();let O=(A*A+L*L-T*T)/(2*L);t.copy(e).addScaledVector(n,O).addScaledVector(s,Math.sqrt(Math.max(0,A*A-O*O))),d(y,b.position,e,t,a.quaternion,l,g),d(b,w.position,t,M,l,c,g),v&&(r.copy(S.fingers).applyQuaternion(c),u.setFromUnitVectors(r,S.aim).multiply(c),u.premultiply(x.setFromAxisAngle(S.aim,S.twist))),w.quaternion.slerp(h.copy(c).invert().multiply(v?u:S.palm),g)}}}}function hg(i){let e=i.geometry;if(e.hasAttribute("cuff"))return;let{skinIndex:t,position:n,surfaceKind:s}=e.attributes,r=new Uint8Array(n.count);if(i.name!=="Portrait"){let o=i.skeleton.bones.map(a=>/^(Sleeve|Hand)[LR]$/.test(a.name));for(let a=0;a<r.length;a++)!o[t.getX(a)]||s.getX(a)===1||n.getY(a)>.788&&(r[a]=1)}e.setAttribute("cuff",new Tt(r,1))}var ug=`
  if(cuff>0.5 && seated>0.0){
    float fold=seated*(1.-smoothstep(.802,.931,position.y));
    transformed.z-=fold*.047;
    transformed.x+=sign(position.x)*fold*.028;
    float x=abs(transformed.x);
    float inside=1.-smoothstep(.137,.17,x);
    float lap=.619-.17*(transformed.z-.188)+.009*(1.-smoothstep(.018,.06,x));
    float gap=transformed.y-lap;
    transformed.y+=inside*seated*(sqrt(gap*gap+.00009)-gap)*.5;
  }`;var{PI:ru,sin:Ls,cos:Ps,sqrt:fg,abs:mb,min:pg,max:ou}=Math,ra=(i,e,t)=>{let n=pg(1,ou(0,(i-e)/(t-e)));return n*n*(3-2*n)},gb=new P(1,0,0),xb=(i,e)=>(i/(ru*2)+(e>0?.5:0))%1,oa=i=>1.49*i,Pc=i=>.08*i+.225*Ls(ru*i),dg=i=>.41*Ls(oa(i))+.009*Ps(oa(i))-.362*Ls(Pc(i))-.024*Ps(Pc(i)),au=i=>dg(1)-dg(i);function yb(i,e,t,n,s,r,o,a){let l=xb(t,e),c=.55-.092*s,h=ou(0,(l-c)/(1-c)),u=Ls(ru*h),f=l<=c?c-2*l:c*(2*ra(h,0,1)-1)-2*(1-c)*h*(1-h)*(1-2*h),d=r*n*f,p=ra(l,c-.165,c+.04)*(1-ra(h,.25,.92)),x=1-ra(l,0,.126)+ra(h,.7,1),g=n*a*((.25+.25*s)*p-.092*x),m=g>0?.149:-.044,v=n*(.064+.067*s)*u*u*(1.08+.38*Ps(h*ru)),_=mb(o)*n*r*c*.88;return i.set(e*(.071+_)+o*d,.126*Ps(g)+m*Ls(g)+v+.002*n,-.015+a*d+.126*Ls(g)+m*(1-Ps(g))),g}function mg(i){let e=i.Hips,t=["L","R"].map((h,u)=>{let f=i["Thigh"+h],d=i["Boot"+h],p=i["Foot"+h];return{thigh:f,shin:d,foot:p,side:u?1:-1,upper:d.position.clone().normalize(),lower:p.position.clone().normalize(),a:d.position.length(),b:p.position.length(),ankle:new P,hip:new P}}),n=new P,s=new P,r=new P,o=new P,a=new Rt,l=new Rt,c=new Rt;return(h,u,f,d,p,x,g)=>{let m=Ls(h),v=Ps(h),_=.127+.41*Ps(oa(g))-.009*Ls(oa(g))+.362*Ps(Pc(g))-.024*Ls(Pc(g));e.position.set(-.022*m*u,_-u*(.051+.019*Ps(2*h)+.013*f),0),e.rotation.set(0,-v*u*x*.076,.029*m*u);for(let y of t){let{thigh:b,shin:w,foot:A,side:T,a:S,b:M,hip:L,ankle:O}=y;if(b.rotation.set(-oa(g),0,T*(.016-.035*g)),w.rotation.set(oa(g)+Pc(g),0,T*.026*g),A.quaternion.identity(),g>0&&(A.quaternion.multiplyQuaternions(b.quaternion,w.quaternion).invert(),A.rotateY(T*.086*g)),u<1e-4)continue;y.roll=yb(O,T,h,u,f,d,p,x),L.copy(b.position).applyQuaternion(e.quaternion);let z=O.x-L.x-e.position.x,Y=O.z-L.z,K=O.y-L.y+fg(ou(.1,(S+M-.001)**2-z*z-Y*Y));e.position.y=pg(e.position.y,K)}if(!(u<1e-4))for(let{thigh:y,shin:b,foot:w,side:A,a:T,b:S,hip:M,ankle:L,upper:O,lower:z,roll:Y}of t){n.copy(L).sub(M).sub(e.position);let K=n.length();n.normalize(),s.set(A*.052+p*.2,0,1),s.addScaledVector(n,-s.dot(n)).normalize();let F=(T*T+K*K-S*S)/(2*K);r.copy(n).multiplyScalar(F).addScaledVector(s,fg(ou(0,T*T-F*F))),o.copy(n).multiplyScalar(K).sub(r),a.setFromUnitVectors(O,r.normalize()),l.setFromUnitVectors(z,o.normalize());let q=ra(u,0,.34);y.quaternion.slerp(c.copy(e.quaternion).invert().multiply(a),q),b.quaternion.slerp(c.copy(a).invert().multiply(l),q),w.quaternion.slerp(c.setFromAxisAngle(gb,Y).premultiply(l.invert()),q)}}}var Lc=i=>i*1.95-.131,gg=`
  vCastNormal=vec3(0.);
  if(surfaceKind==1. && position.y>1.355 && position.z>.008){
    vec3 form=normalize((position-vec3(.0021,1.463,-.016))*vec3(10.8,6.85,9.35));
    vec2 nose=(position.xy-vec2(.0021,1.418))/vec2(.012,.019);
    form.xy+=nose*vec2(.575,.48)*exp(-dot(nose,nose)*.86);
    #ifdef USE_SKINNING
      form=mat3(skinMatrix)*form;
    #endif
    vCastNormal=normalize(normalMatrix*form);
  }
`,xg=`
  varying vec4 vRest;
  varying vec3 vCastNormal;
  uniform float fresh;
  float lampLobe(vec3 ray,vec3 source,vec2 spread) {
    vec3 d=(ray-source)*vec3(spread.x,spread.y,spread.x);
    return exp2(-dot(d,d));
  }
  vec3 moldFinish(vec3 base,vec3 lit,vec3 n,vec3 sight,float damp){
    float skinFace=step(.01,dot(vCastNormal,vCastNormal))*smoothstep(1.36,1.391,vRest.y)*smoothstep(.018,.071,vRest.z);
    n=normalize(mix(n,vCastNormal,.974*skinFace));
    float edge=1.-clamp(abs(dot(n,sight)),0.,1.);
    vec3 ray=inverseTransformDirection(reflect(-sight,n),viewMatrix);
    vec3 N=inverseTransformDirection(n,viewMatrix);
    vec3 mainLamp=normalize(vec3(.82,.57,.39));
    vec3 sideLamp=normalize(vec3(.47,.24,-.89));
    float wrap=smoothstep(-.69,.96,dot(N,mainLamp));
    float bounce=smoothstep(-.45,.94,dot(N,sideLamp));
    float soft=lampLobe(ray,mainLamp,vec2(2.05,1.74));
    float stripLight=lampLobe(ray,sideLamp,vec2(5.5,1.65));
    float clear=lampLobe(ray,mainLamp,vec2(5.1,3.45));
    float rim=pow(edge,1.8);
    float glow=pow(edge,3.3);
    float style=vRest.w;
    if(style>3.5&&style<4.5)return mix(base,lit,.08);
    if(style>.5&&style<1.5){
      vec3 p=vRest.xyz;
      vec2 cheek=(vec2(abs(p.x-.0021),p.y)-vec2(.054,1.423))/vec2(.028,.014);
      vec2 mouth=(p.xy-vec2(.0021,1.393))/vec2(.010,.0038);
      float face=smoothstep(.016,.07,p.z);
      float flush=exp(-dot(cheek,cheek))*face;
      float rouge=exp(-dot(mouth,mouth))*face;
      vec3 tint=mix(base,vec3(.996,.667,.546),.105);
      tint*=mix(vec3(1.),vec3(1.,.55,.61),.40*flush+.70*rouge);
      vec3 scatter=vec3(.631,.46,.456)+wrap*vec3(.282,.301,.31)+bounce*vec3(.046,.101,.117);
      vec3 body=mix(tint*scatter,lit,.11-.085*skinFace);
      vec2 lowerLip=(p.xy-vec2(.002,1.3912))/vec2(.004,.00085);
      body+=vec3(.154,.115,.092)*exp(-dot(lowerLip,lowerLip))*face;
      body+=vec3(.115,.044,.029)*rim*(1.-wrap*.55);
      float low=lampLobe(ray,normalize(vec3(.496,-.361,.84)),vec2(6.1,4.6));
      float softFill=lampLobe(ray,normalize(vec3(.394,-.298,-.877)),vec2(5.,4.));
      vec3 key=vec3(1.,.93,.87)*(.17*soft+(.16+.15*damp)*clear);
      vec3 fill=vec3(.74,.905,1.)*stripLight*(.245+.135*damp);
      float scatterMask=mix(1.,.29+.62*flush,skinFace);
      fill+=vec3(1.,.927,.926)*(.11+.112*damp)*(low+.62*softFill)*scatterMask;
      float micro=sin(p.y*3570.)*sin(dot(p.xz,vec2(3221.,2106.)));
      float detail=1.-smoothstep(.0003,.0014,length(fwidth(p)));
      vec3 glint=vec3(.31,.265,.24)*(pow(low,6.)+.65*pow(softFill,7.))*scatterMask;
      vec3 finish=body+(key+fill+glint*(.41+.59*damp))*(1.+.028*micro*detail);
      return finish+vec3(.198,.154,.157)*glow;
    }
    if(style>2.5&&style<3.5)
      return base*vec3(1.,.57,.58)+vec3(.077,.018,.022)+vec3(.38,.24,.21)*(clear+stripLight);
    if(style>4.5)return mix(base,lit,.51)+vec3(.21,.21,.27)*(clear+stripLight);
    float hair=step(1.5,style);
    vec3 pigment=mix(base,lit,.22)*vec3(1.06,.96,1.025);
    pigment=pow(max(pigment,vec3(0.)),vec3(.94));
    vec3 pearl=vec3(.98,.868,.958)*soft+vec3(.64,.85,1.)*stripLight;
    float ribbon=lampLobe(ray,mainLamp,vec2(1.8,7.));
    vec3 satin=vec3(.91,.85,1.)*(.029+.057*damp)*clear;
    satin+=pearl*(.069+.013*hair+.054*damp);
    satin+=vec3(.16,.12,.20)*ribbon*hair*.58;
    satin+=vec3(.106,.089,.14)*rim+vec3(.064,.069,.089)*glow;
    return pigment*(.78+.25*wrap)+satin;
  }
`;var _b=`
  varying vec3 vBody;
  uniform float metal,coatHeight,rubber,variant,clock,wet,surface;
  uniform vec3 probe;
  float strip(vec3 ray,vec3 axis,float width,float feather){
    float dist=abs(dot(ray,axis));
    float aa=min(.046,.46*fwidth(dist));
    return 1.-smoothstep(width,width+feather+aa,dist);
  }
  vec3 boothLight(vec3 ray,float softness){
    float a=.52+.083*sin(clock*.69);
    mat2 yaw=mat2(cos(a),sin(a),-sin(a),cos(a));
    ray.xz=yaw*ray.xz;
    float wall=1.-smoothstep(.43,.95,abs(ray.y-.17));
    float bars=strip(ray,vec3(.707,0.,.707),.039,.073+softness*.1);
    float box=strip(ray,vec3(-.54,.056,.84),.092,.136+.18*softness);
    float beam=strip(ray,vec3(.175,0.,.985),.014,.025+.061*softness);
    float roof=strip(ray,vec3(0.,.77,.638),.088,.077+.21*softness)*smoothstep(.15,.67,ray.y);
    float sky=smoothstep(.01,.42,ray.y)*(1.-.55*smoothstep(.62,.89,ray.y));
    vec3 light=mix(vec3(.026,.031,.052),vec3(.62,.719,.86),sky);
    light+=vec3(.145,.137,.16)*smoothstep(.28,.94,-ray.y);
    light+=vec3(.48,.77,1.)*(1.-smoothstep(.02,.093,abs(ray.y+.24)));
    light+=wall*(bars*vec3(2.16,2.53,2.97)+box*vec3(1.21,1.045,1.25)+beam*vec3(.31,1.66,2.53));
    return light+vec3(2.76,2.84,3.13)*roof;
  }
`,vb=`
  #include <color_fragment>
  float level=vBody.y;
  float wave=sin(vBody.x*41.+vBody.z*24.+clock*1.56);
  float edgeY=metal*1.73-.039-level;
  float wetY=rubber*1.73-.039-level;
  float steel=smoothstep(-.027,.018,edgeY+.003*wave);
  float dip=smoothstep(-.016,.009,wetY+.009*wave+.003*sin(vBody.x*121.-clock));
  float filmY=coatHeight-level+.006*wave;
  float coat=smoothstep(-.035,.032,filmY);
  float bead=1.-smoothstep(.002,.035,abs(filmY));
  float front=1.-smoothstep(.003,.027,abs(edgeY));
  float lip=1.-smoothstep(.004,.036,abs(level-surface-.008*wave));
  vec3 c=diffuseColor.rgb;
  float lum=dot(c,vec3(.21,.71,.08));
  if(variant>.1 && (vRest.w<.5||abs(vRest.w-2.)<.5) && c.b>=c.r*.95 && c.g<.53){
    vec3 tint=variant<1.5?vec3(1.,.36,.53):vec3(1.,.82,.58);
    c=mix(c,tint*(.112+lum*.83+smoothstep(.652,.897,level)*.186),vRest.w>1.5?.46:.71);
  }
  float relief=smoothstep(.023,.51,lum);
  c=mix(c,vec3(.52,.58,.675)*(.71+.33*relief),steel);
  float facePaint=smoothstep(1.288,1.37,level)*smoothstep(.16,.55,lum);
  diffuseColor.rgb=mix(c,vec3(.006,.0034,.014)*(.67+.66*relief),dip);
`,Mb=`
  vec3 sight=normalize(vViewPosition);
  float angle=clamp(abs(dot(normal,sight)),0.,1.);
  float fresnel=pow(1.-angle,4.);
  float edge=pow(1.-angle,3.);
  vec3 plain=mix(outgoingLight,diffuseColor.rgb,mix(.63,.95,facePaint));
  plain+=edge*vec3(.014,.012,.026);
  if(coat>.001 && dip<.999 && steel<.999){
    vec3 shell=moldFinish(c,outgoingLight,normal,sight,fresh);
    shell+=bead*(.095+.13*edge)*vec3(1.,.883,.826);
    plain=mix(plain,shell,coat);
  }
  if(steel+dip>.0001){
    vec3 ray=inverseTransformDirection(reflect(-sight,normal),viewMatrix);
    float trail=sin(112.*vBody.x+38.*vBody.z+sin(level*8.+clock*2.1));
    float runnel=wet*(.5+.5*trail)*(.5+.5*sin(level*16.+clock*2.47+wave));
    ray.y+=.025*runnel;
    vec3 environment=boothLight(ray,dip);
    vec3 silver=environment*vec3(.51,.56,.61)*(.61+.32*relief);
    silver+=outgoingLight*.426+vec3(.024,.033,.05)+vec3(.264,.436,.56)*edge;
    float grain=sin(level*2480.+.8*sin(vBody.x*146.));
    silver*=1.+.032*grain*(1.-smoothstep(.0002,.002,fwidth(level)));
    silver=silver/(1.+.43*silver);
    vec3 film=vec3(.004,.0016,.009)+.46*outgoingLight;
    float sheen=.65+.17*relief+.13*wet+.26*runnel;
    film+=environment*vec3(.034,.026,.058)*sheen;
    film+=max(environment-1.06,vec3(0.))*vec3(.218,.222,.263)*sheen;
    film+=fresnel*(environment*.216+vec3(.094,.064,.165));
    film+=edge*vec3(.026,.026,.076)+lip*vec3(.29,.21,.51);
    film=film/(1.+.36*film);
    plain=mix(plain,silver,steel);
    plain=mix(plain,film,dip);
  }
  outgoingLight=plain+vec3(.296,.938,1.27)*front;
  if(probe.y>0.){
    float dy=level-probe.x;
    vec3 hue=mix(vec3(1.,.057,.228),vec3(.088,.77,1.),probe.z);
    float core=1.-smoothstep(.002,.014,abs(dy));
    float band=1.-smoothstep(.008,.124,abs(dy));
    float tail=(1.-smoothstep(.01,.26,abs(dy)))*smoothstep(-.014,.012,dy*(2.*probe.z-1.));
    vec2 tick=abs(fract(vec2(vBody.x+.45*vBody.z,level)*18.)-.5);
    float lattice=1.-smoothstep(.018,.067,min(tick.x,tick.y));
    outgoingLight+=probe.y*((hue+.6)*core+hue*(band*(.24+.6*edge)+tail*lattice*.53));
  }
  #include <opaque_fragment>
`;function yg(i,e){Object.assign(i.uniforms,e),i.vertexShader=`attribute float cuff; uniform float seated; attribute float surfaceKind; varying vec4 vRest; varying vec3 vBody,vCastNormal; uniform float floorY;
`+i.vertexShader.replace("#include <skinnormal_vertex>",`#include <skinnormal_vertex>
`+gg).replace("#include <project_vertex>",ug+`
#include <project_vertex>
      vRest=vec4(position,surfaceKind);
      vBody=transformed;
      vBody.y=(modelMatrix*vec4(transformed,1.)).y-floorY;`),i.fragmentShader=_b+i.fragmentShader.replace("#include <common>",`#include <common>
`+xg).replace("#include <color_fragment>",vb).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
      roughnessFactor=mix(roughnessFactor,.39-.12*fresh-.09*bead,coat);
      roughnessFactor=mix(roughnessFactor,.153+.051*(1.-relief),steel);
      roughnessFactor=mix(roughnessFactor,.193+.027*relief-.08*wet,dip);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor=.97*steel;`).replace("#include <opaque_fragment>",Mb)}var $d=i=>(i=Math.min(1,Math.max(0,i)),i*i*(3-2*i));function _g(i){return $d(i/.092)*(1-$d((i-.151)/.177))}function vg(i=Math.random){let e=0,t=1/0,n=!1,s=1,r=0;return(o,a,l)=>{(a<t||a-t>.6)&&(e=a+1.35+i()*1.55,n=!1),t=a;let c=(a-e)*s;c>.35&&(n=!n&&i()<.16,e=a+(n?.095+i()*.08:2.05+i()*4.1),s=n?1.21:.94+i()*.2,r=(i()-.5)*.018);let h=1-$d(l);return o.set(h*_g(c),h*_g(c-r))}}function Mg(i,e,t){let n=i.attributes.position,s=new Tt(new Float32Array(n.count*4),4),r=new Tt(new Float32Array(n.count*2),2);for(let{rim:o,spans:a,lids:l}of e){let f=function(d,p,x){for(let g=d;g<d+p;g++){let m=Math.abs(n.getX(g)),v=n.getY(g),_=1;for(;_<o.length-1&&m>o[_][0];)_++;let y=o[_-1],b=o[_],w=Math.min(1,Math.max(0,(m-y[0])/Math.max(1e-6,b[0]-y[0]))),A=y[1]+w*(b[1]-y[1]),T=y[2]+w*(b[2]-y[2]),S=Math.min(1,Math.max(0,(m-c)/h)),M=o[0][1]-u*(1.78*S*(1-S)+.075*S);if(x==="iris"||x==="white"){x==="white"&&(t[3*g+2]=2);let z=65e-5;s.setXYZW(g,A-v+z,v-T+z,A-M+z+.001,M-T+z+5e-4);continue}let L=M+(v-A-.0023)*.56;x==="brow"?L=v-94e-5:x==="crease"?L=v-.0034*4*S*(1-S):x==="lower"?L=M+(v-T)*.75:x==="corner"?L=M+(v-(A+T)*.5)*.26:x==="wing"&&(L=M+(v-A-.003)*.45-9e-4);let O=L-v;x==="brow"?r.setXY(g,1,S*2-1):x!=="crease"&&r.setXY(g,-1,S*(1-S)*4),s.setXYZW(g,O,-Math.min(.00165,Math.abs(O)*.056),0,0)}},c=o[0][0],h=o.at(-1)[0]-c,u=Math.max(...o.map(d=>d[1]-d[2]));for(let[d,p]of a)f(d,p,"iris");for(let d of l)f(...d)}i.setAttribute("lidData",s),i.setAttribute("features",r)}var bg=`
  vIris=irisLocal;
  float amount=position.x<0.?blink.x:blink.y;
  vLid=vec3(lidData.xy-amount*lidData.zw,amount);
  if(irisLocal.z<.5) transformed.yz+=amount*lidData.xy;
`,Sg=`
  if(vIris.z>.5 && vLid.z>.001){
    if(vLid.z>.987 || min(vLid.x,vLid.y)<0.) discard;
    outgoingLight*=1.-.22*(1.-smoothstep(0.,.0045,vLid.x))*smoothstep(0.,.24,vLid.z);
  }
`;var Qd=[["\u81EA\u7136\u795E\u60C5",[0,0,0,0],[0,0,0,0],[0,0],0],["\u6E29\u67D4\u5FAE\u7B11",[.015,0,.0046,.26],[0,.002,.001,0],[.15,.15],0],["\u4FCF\u76AE\u7728\u773C",[.016,-.0012,.0058,.37],[0,.003,.001,.0055],[1,.03],0],["\u5F2F\u7738\u751C\u7B11",[.017,0,.006,.58],[0,.003,.002,.019],[1,1],0],["\u542B\u7F9E\u5782\u7738",[.009,0,.0018,.76],[-.003,.002,-.005,0],[.41,.41],-.002],["\u4FA7\u76EE\u6D45\u7B11",[.014,.0019,.003,.16],[5e-4,.003,.001,0],[.04,.16],.0044],["\u8BA4\u771F\u51DD\u89C6",[.013,0,-.002,.04],[-.001,-.004,.006,0],[.22,.22],0],["\u5B89\u9759\u5408\u773C",[.011,0,.001,.12],[0,0,-.001,.0015],[1,1],0]],aa=Qd.map(i=>i[0]),Dc=i=>(i=Math.max(0,Math.min(1,i)),i*i*i*(i*(i*6-15)+10));function wg(i){let e=new lt(0,0,0,0),t=new lt(0,0,0,0),n=[0,0];i.mouth={value:e},i.expression={value:t},i.lipOrigin={value:new P},i.glance={value:0};let s=-1,r=1,o=0,a=new lt,l=new lt,c=[0,0],h=new lt,u=new lt;return(f,d)=>{let[,p,x,g,m]=Qd[f]||Qd[0];f!==s&&(r=s<0?1:0,s=f,a.copy(e),l.copy(t),o=i.glance.value,c[0]=n[0],c[1]=n[1],h.fromArray(p),u.fromArray(x)),r=d==null?1:Math.min(1,r+d),i.glance.value=o+(m-o)*Dc(r/.315),t.lerpVectors(l,u,Dc(r/.405)),e.lerpVectors(a,h,Dc((r-.046)/.46)),e.w=a.w+(h.w-a.w)*Dc(r/.58);let v=i.blink.value;for(let _=0;_<2;_++){let y=g[_]>c[_],b=Dc((r-.016*_)/(y?.295:.42));n[_]=c[_]+b*(g[_]-c[_]),v.setComponent(_,1-(1-v.getComponent(_))*(1-n[_]))}}}var ep=`uniform vec3 lipOrigin; uniform vec4 expression,mouth; uniform float glance;
`,Tg=`
  if(irisLocal.z>.5 && irisLocal.z<1.5){
    transformed.xy+=vec2(glance,expression.x);
    transformed.z-=glance*sign(position.x)*.36;
    vLid.xy+=vec2(-expression.x,expression.x);
  }else if(features.x>.5){
    transformed.y+=expression.y+features.y*expression.z+glance*sign(position.x)*.4;
  }else if(features.x<-.5){
    transformed.y+=expression.w*features.y*amount;
  }
  if(position.z>.06 && (surfaceKind==1. || surfaceKind==3.)){
    vec2 q=position.xy-lipOrigin.xy;
    float falloff=(1.-smoothstep(.016,.033,abs(q.x)))*(1.-smoothstep(.002,.022,abs(q.y)));
    float curl=mouth.z*.55*smoothstep(.002,.016,abs(q.x));
    transformed.y+=falloff*(curl+.45*mouth.y*clamp(q.x/.014,-1.,1.));
    if(surfaceKind==3.)transformed.z-=.003*smoothstep(0.,.008,mouth.x);
  }
`,Ag=`
  if(mouth.x>.0001 && vRest.z>.056 && abs(vRest.w-1.)<.1){
    vec2 q=vRest.xy-lipOrigin.xy;
    vec2 cheek=(vec2(abs(q.x),q.y)-vec2(.052,.031))/vec2(.030,.014);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.09,.19),.46*mouth.w*exp(-dot(cheek,cheek)));
    float x=clamp(q.x/max(.005,mouth.x),-1.,1.);
    float curve=mouth.z*(.54*x*x-.21)+mouth.y*x*.55;
    float d=length(vec2(q.x-x*mouth.x,q.y-curve));
    float aa=clamp(fwidth(d)*.68,.0002,.00165);
    float width=.00088*(1.-.52*x*x);
    float weight=smoothstep(.0,.008,mouth.x);
    float line=weight*(1.-smoothstep(width-aa,width+aa,d));
    float rouge=weight*(1.-smoothstep(.0002,.0034,d));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.76,.11,.17),rouge*.21);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.28,.038,.069),line*.91);
  }
`;var bb=new iu,Ds=i=>Math.min(1,Math.max(0,i)),ca=(i,e,t)=>Ds((i-e)/(t-e)),D=(i,e,t)=>{let n=ca(i,e,t);return n*n*(3-2*n)},tp=i=>Uint8Array.from(atob(i),e=>e.charCodeAt(0)).buffer;async function np(i){return(await bb.parseAsync(tp(i),"")).scene}function Eg(i=Math.random){let e=!1,t=2.5+i()*2.5,n=0,s=1.6;return r=>{n+=r,n>=t+s&&(n-=t+s,e=!e,t=e?2+i()*2.5:3+i()*4);let o=D(n,t,t+s);return e?1-o:o}}function Sb(i){let e=i.geometry,t=i.userData.eyeMap;if(!e.hasAttribute("irisLocal")){let s=e.attributes.position,r=new Float32Array(s.count*3);for(let{center:o,radius:a,spans:l}of t)for(let[c,h]of l)for(let u=c;u<c+h;u++)r[3*u]=(s.getX(u)-o[0])/a[0],r[3*u+1]=(s.getY(u)-o[1])/a[1],r[3*u+2]=1;Mg(e,t,r),e.setAttribute("irisLocal",new Tt(r,3))}let n=new P;for(let s of t)n.addScaledVector(new P().fromArray(s.center),.5);return n}var wb=`
  if (vIris.z>.5 && vIris.z<1.5 && imprint>.001){
    vec2 q=vIris.xy;
    float widthPx=max(.006,fwidth(q.x));
    float shadow=smoothstep(.35,1.1,q.y);
    vec3 pink=mix(vec3(1.35,.002,1.01),vec3(.29,.001,.39),shadow);
    float edgeEye=smoothstep(.80,1.025, length(vec2(q.x,q.y*.83)));
    pink=mix(pink,vec3(.26,.001,.33),edgeEye*.85);
    float pupil=length((q-vec2(.0,.086))/vec2(.153,.49));
    pink=mix(pink,vec3(.022,.0008,.047),1.-smoothstep(.71,1.45+widthPx,pupil));
    float oval=length((q-vec2(.0,.12))/vec2(.403,.99));
    float rim=abs(oval-1.);
    float aa=max(.01,.6*fwidth(oval));
    float glow=exp(-rim*9.);
    pink+=vec3(.43,.052,.36)*glow;
    float band=1.-smoothstep(max(0.,.072-aa),.072+aa,rim);
    pink=mix(pink,vec3(1.8,1.36,1.68),band*(1.-.68*shadow));
    const float neonOpacity=.8;
    float neonAlpha=neonOpacity*imprint*(1.-steel)*(1.-dip);
    outgoingLight=mix(outgoingLight,pink,neonAlpha);
  }
  if(vIris.z>.5 && vIris.z<1.5 && coat>.001 && dip<.999){
    vec2 spot=vIris.xy-vec2(-.44,.38)-normal.xy*.073;
    vec2 glint=vIris.xy-vec2(.52,-.47);
    float reflection=exp(-dot(spot,spot)*84.)+.57*exp(-dot(glint,glint)*186.);
    outgoingLight+=vec3(.92,.865,1.)*reflection*coat*(1.-steel)*(1.-dip);
  }
`;function cu(i,e=0){let t=sg(i),n={},s={seated:{value:0},metal:{value:0},coatHeight:{value:Lc(0)},rubber:{value:0},floorY:{value:0},variant:{value:e},imprint:{value:0},clock:{value:0},wet:{value:0},surface:{value:-1},fresh:{value:0},blink:{value:new me},probe:{value:new P}},r=wg(s),o=new nn({vertexColors:!0,side:rn,roughness:.46,envMapIntensity:.46});o.onBeforeCompile=g=>yg(g,s);let a=o.clone(),l=o.clone();a.onBeforeCompile=g=>{o.onBeforeCompile(g),g.vertexShader=ep+`attribute vec2 features; attribute vec3 irisLocal; attribute vec4 lidData; uniform vec2 blink; varying vec3 vIris,vLid;
`+g.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+bg+Tg),g.fragmentShader=ep+`uniform float imprint; varying vec3 vIris,vLid;
`+g.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+Ag).replace("#include <opaque_fragment>",wb+Sg+`
#include <opaque_fragment>`)},Object.assign(l,{onBeforeCompile:o.onBeforeCompile,transparent:!0,opacity:.41,depthWrite:!1}),t.traverse(g=>{if(n[g.name]=g,!!g.isMesh){if(g.material=g.name==="Silk"?l:g.name==="Portrait"?a:o,g.frustumCulled=!1,!g.geometry.hasAttribute("surfaceKind")){let m=new Uint8Array(g.geometry.attributes.position.count);for(let[v,_,y]of g.userData.regions)m.fill(y,v,v+_);g.geometry.setAttribute("surfaceKind",new Tt(m,1))}hg(g)}});let c=Sb(n.Portrait);s.lipOrigin.value.fromArray(n.Portrait.userData.lipAnchor);let h=c.clone().sub(n.Head.getWorldPosition(new P)),u=mg(n),f=vg(),d=lg(n),p=n.Spine.position.y;function x(g,{phase:m=0,inhale:v=0,walk:_=0,jog:y=0,stepLength:b=.543,lateral:w=0,forward:A=1,sit:T=0,freeze:S=0,wind:M=0,gesture:L=0,look:O=0,pitch:z=0,metal:Y=0,gloss:K=0,rubber:F=0,wet:q=0,surface:B=-1,fresh:J=0,inspection:X=null}={}){X?s.probe.value.set(X.height-t.position.y,X.energy,X.pass):s.probe.value.y=0;let{sin:ie,cos:Le}=Math,Ne=1-S;s.metal.value=Y,s.coatHeight.value=Lc(K),s.rubber.value=F,s.floorY.value=t.position.y,s.clock.value=g,s.wet.value=q,s.surface.value=B,s.fresh.value=J,f(s.blink.value,g,S),v&&s.blink.value.multiplyScalar(1-.61*v).addScalar(.61*v),n.Spine.position.y=p+.011*v,u(m,_,y,b,w,A,T),n.Skirt.rotation.set(-1.26*T-_*(.144+.036*Le(m*2-.62)),-.035*_*ie(m-.62),-.046*_*ie(m-.29)),n.Skirt.scale.y=1+.52*T;let be=_*(.054+.11*y)*A+.316*ie(Math.PI*T)+.038*T;n.Spine.rotation.set(-.038*T+.016*ie(g*2)*Ne+be-.032*v,-n.Hips.rotation.y*1.77,.012*ie(g)*Ne-.048*_*ie(m-.18)-w*.056*_),n.Head.rotation.set(z-.027+.033*ie(g*1.54)*Ne-be*.75-.063*v,O+.029*ie(g*.81)*Ne+n.Hips.rotation.y*.58,Ne*ie(g*.83)*.038+_*(.017*ie(m)+w*.044));for(let[j,$]of[["L",-1],["R",1]]){let Se=-Le(m-.18)*$*_*A,Oe=L===1&&$===1||L===2?1:0;n["Arm"+j].rotation.set(Se*(.294+.111*y)-.29*T-.89*Oe,.04*$,$*(.002+Oe*.25+.018*Ne*ie(g*1.3)+.08*T+.058*_)+.078*w*_*Le(m)),n["Sleeve"+j].rotation.set(-.07-T*.83-.93*Oe-_*(.102+.26*y)+Se*.104,$*-.1,-$*(T*.42+.17*Oe)),n["Hand"+j].rotation.set(Oe*.56-.08*ie(g*2)*Ne-.053*$*_*Le(m-.36),0,0),n["Train"+j].rotation.set(.16*_+.026*ie(g*1.67)*Ne+.043*_*Le(m*2-.8),0,.048*_*ie(m-.88)),n["Hair"+j].rotation.set(.023+_*.101*A+ie(2*m-.5)*_*.027,M*.22+.031*ie(g*1.6)*Ne,.026*ie(1.2*g)*Ne+M*(.45+.09*ie(g*6))+_*(.052*ie(m-.65)-w*.09))}let Ue=D(T,.14,1);d(Ue,L),s.seated.value=D(T,.74,1)}return{model:t,pose:x,joint:n,fx:s,eyeOffset:h,expression:r}}var Nc=new P;function wi(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Nc.copy(e),Nc[n]=0,Nc.normalize();let c=.5*o/(o+a),h=1-Nc.angleTo(i)/l;return Math.sign(Nc[t])===1?h*c:a/(o+a)+c+c*(1-h)}var lu=class i extends Mi{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new P,c=new P,h=new P(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=u.length/6,x=new P,g=.5/o;for(let m=0,v=0;m<u.length;m+=3,v+=2)switch(l.fromArray(u,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[m+0]=h.x*Math.sign(l.x)+c.x*r,u[m+1]=h.y*Math.sign(l.y)+c.y*r,u[m+2]=h.z*Math.sign(l.z)+c.z*r,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/p)){case 0:x.set(1,0,0),d[v+0]=wi(x,c,"z","y",r,n),d[v+1]=1-wi(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),d[v+0]=1-wi(x,c,"z","y",r,n),d[v+1]=1-wi(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),d[v+0]=1-wi(x,c,"x","z",r,e),d[v+1]=wi(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),d[v+0]=1-wi(x,c,"x","z",r,e),d[v+1]=1-wi(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),d[v+0]=1-wi(x,c,"x","y",r,e),d[v+1]=1-wi(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),d[v+0]=wi(x,c,"x","y",r,e),d[v+1]=1-wi(x,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var hu=class extends Cr{constructor(){super();let e=new Mi;e.deleteAttribute("uv");let t=new nn({side:Cn}),n=new nn,s=new Ni(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new dt(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Ms(e,n,6),a=new Ut;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new dt(e,la(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new dt(e,la(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new dt(e,la(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new dt(e,la(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let f=new dt(e,la(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new dt(e,la(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function la(i){return new dc({color:0,emissive:16777215,emissiveIntensity:i})}var Xe=1055014,at=2701385,vt=3558757,gn=9019829,qt=13227746,Mt=13737577,Fi=7403518,Ti=16745391,sr=527896,oe=Math.PI,ha=new Map,ip=new Map,Uc=(i,e)=>(ip.has(i)||ip.set(i,e()),ip.get(i));function Ct(i,e=.37,t=.43){if(i?.isMaterial)return i;let n=[i,e,t].join();return ha.has(n)||ha.set(n,new nn({color:i,roughness:t,metalness:e})),ha.get(n)}var xn=i=>new It({color:i}),Ze=xn(Fi),rt=xn(Ti),Pn=xn(15793407),on=xn(16756848),hi=xn(8454076);function Ns(i,e=.19){return new nn({color:i,transparent:!0,opacity:e,roughness:.19,metalness:.25,depthWrite:!1,side:rn})}function Kt(i,e,t=0,n=0,s=0,r=0){return i.add(e),e.position.set(t,n,s),e.rotation.y=r,e}var Z=(...i)=>Kt(i[0],new si,...i.slice(1));function Us(i,e,t,n,s,r,o=0){return Kt(i,new dt(e,Ct(t)),n,s,r,o)}function I(i,e,t,n,s,r,o,a,l=0,c=0){let h=Us(i,l?Uc([s,r,o,l].join(),()=>new lu(s,r,o,1,l)):Uc("unit",()=>new Mi),a,e,t,n,c);return l||h.scale.set(s,r,o),h}function we(i,e,t,n,s,r,o,a=28){let l=Us(i,Uc("c"+a,()=>new ec(1,1,1,a)),o,e,t,n);return l.scale.set(s,r,s),l}function Je(i,e,t,n,s,r,o,a=!1){let l=Us(i,Uc("r"+s+"/"+r,()=>new Br(s,r,8,64)),o,e,t,n);return a&&(l.rotation.x=-oe*.5),l}function Ot(i,e,t,n,s,r,o,a=0){let l=Us(i,Uc("sheet",()=>new ai(1,1)),o,e,t,n,a);return l.scale.set(s,r,1),l}function $t(i,e,t,n,s,r=3,o=4){return Kt(i,new Ni(s,r,o,1.65),e,t,n)}function un(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new Ur(n);return s.colorSpace=Xt,s.anisotropy=4,s}function bn(i,e=!1){return new It({map:i,transparent:e,depthWrite:!e,side:rn})}function Tb(i,e="",t="#c7ffff",n="#122738",s=62){let r=i+e+t+n+s;if(!ha.has(r)){let o=un(768,176,(l,c,h)=>{n&&(l.fillStyle=n,l.fillRect(0,0,c,h)),l.fillStyle=t,l.textAlign="center",l.textBaseline="middle",l.font="bold "+s+'px "Microsoft YaHei",sans-serif',l.fillText(i,c/2,e?64:89,c-25),e&&(l.font="bold 29px Consolas, monospace",l.fillText(e,c/2,132,c-22))}),a=bn(o,!n);a.side=Mn,ha.set(r,a)}return ha.get(r)}var Ht=(i,e,t,n,s,r,o="",a,l,c)=>Ot(i,e,t,n,s,s*176/768,Tb(r,o,a,l,c)),sp=un(128,128,i=>{let e=i.createRadialGradient(64,64,0,64,64,64);for(let[t,n]of[[0,1],[.14,.76],[.39,.27],[.7,.07],[1,0]])e.addColorStop(t,"rgba(255,255,255,"+n+")");i.fillStyle=e,i.fillRect(0,0,128,128)});function Et(i,e,t,n,s,r,o,a){let l=Kt(i,new Ya(new ko({map:sp,color:s,transparent:!0,opacity:a,depthWrite:!1,blending:In})),e,t,n);return l.scale.set(r,o,1),l}function rs(i,e,t,n,s=1.35,r=.78){let o=Ot(i,e,t,n,s,r,new It({map:sp,transparent:!0,color:459796,opacity:.88,depthWrite:!1}));return o.rotation.x=-oe/2,o}function Rg(i,e,t=!0){let n=new na(i),s=new hu;e.environment=n.fromScene(s,.045).texture,e.environmentIntensity=.8,n.dispose(),s.dispose(),e.add(new xc(14806271,9867437,.88));let r=Kt(e,new er(16773606,1.52),-2.6,4.2,t?3.4:-3.4),o=Kt(e,new er(9166591,1.52),3,2,-4);return{key:r,rim:o}}function mt(i){i.updateWorldMatrix(!0,!0);let e=i.matrixWorld.clone().invert(),t=new Map;i.traverse(n=>{if(!n.isMesh||n.material.transparent)return;let s=n.geometry.uuid+n.material.uuid;t.has(s)||t.set(s,[]),t.get(s).push(n)});for(let n of t.values()){if(n.length<3)continue;let s=n[0],r=new Ms(s.geometry,s.material,n.length);n.forEach((o,a)=>{r.setMatrixAt(a,new st().multiplyMatrices(e,o.matrixWorld)),o.removeFromParent()}),i.add(r)}}var Oi=bn(un(512,64,i=>{i.fillStyle="#19232c",i.fillRect(0,0,512,64),i.fillStyle="#e59c40",i.transform(1,0,-.7,1,0,0);for(let e=0;e<600;e+=64)i.fillRect(e,0,31,64)})),Ye=Ct(7832720,.8,.26);function ua(i,e,t,n,s,r){I(i,0,-.135,n,e,.24,t,Xe);for(let o=-e/2+s/2;o<e/2;o+=s)for(let a=-t/2+s/2;a<t/2;a+=s)I(i,o,-.048,a+n,s-.01,.096,s-.01,r)}function $n(i,e,t,n,s){let r=new Pt,o=new Float32Array(e*3);for(let a=0;a<o.length;a++)o[a]=(Math.random()-.5)*t[a%3];return r.setAttribute("position",new Tt(o,3)),Kt(i,new Nr(r,new Qs({map:sp,color:n,size:s,transparent:!0,opacity:.65,depthWrite:!1,blending:In})))}var fa=[[26,"\u5165\u573A\u767B\u8BB0","\u63A5\u5F85\u5927\u5385","\u6B65\u884C\u81F3\u4EAE\u706F\u7684\u7A7A\u4F4D"],[46,"\u6C14\u4F53\u5F15\u5BFC","\u6D17\u8111\u5BA4","\u5165\u5EA7\u540E\u5148\u91CA\u653E\u9999\u6C1B\uFF0C\u518D\u5B8C\u6210\u76EE\u955C\u540C\u6B65"],[180,"\u6D78\u6CE1\u6E05\u6D17","\u51C0\u5316\u5355\u5143","\u7B49\u5F85\u6DB2\u4F53\u6392\u7A7A"],[265,"\u91D1\u5C5E\u9AA8\u9ABC","\u7B2C\u4E00\u8F6C\u53F0","\u89C2\u5BDF\u5173\u8282\u786C\u5316"],[378,"\u6811\u8102\u6D82\u5E03","\u7B2C\u4E8C\u8F6C\u53F0","\u89C2\u5BDF\u8868\u9762\u6D82\u5C42"],[484,"\u70ED\u98CE\u5B9A\u578B","\u5E72\u71E5\u8231","\u7B49\u5F85\u6811\u8102\u5B9A\u578B"],[548,"\u4E73\u80F6\u6D78\u6E0D","\u6D78\u900F\u69FD","\u89C2\u5BDF\u4E73\u80F6\u6E17\u900F"],[626,"\u54C1\u8D28\u68C0\u9A8C","\u5149\u6805\u68C0\u6D4B\u7AD9","\u7B49\u5F85\u626B\u63CF\u7ED3\u679C"],[691,"\u6FC0\u5149\u523B\u7801","\u7F16\u53F7\u5DE5\u4F4D","\u5728\u5DE6\u4E0A\u81C2\u523B\u5370\u5546\u54C1\u6761\u5F62\u7801"],[707,"\u88C5\u5907\u914D\u5907","\u8BD5\u88C5\u955C","\u9009\u62E9\u76EE\u955C\u3001\u9879\u5708\u3001\u8033\u9970\u548C\u5C3E\u9970"],[712,"\u5C01\u88C5\u8D34\u6807","\u5305\u88C5\u7AD9","\u67E5\u770B\u5305\u88C5\u8FC7\u7A0B"],[764,"\u51FA\u8D27\u901A\u9053","\u8F6C\u8FD0\u4ED3","\u542C\u5B8C\u6700\u540E\u7684\u7559\u8A00"],[902,"\u5C55\u5385\u56DE\u6536","\u661F\u6708\u5C55\u5385","\u67E5\u770B\u5C55\u5385\u91CC\u7684\u4EF7\u7B7E"]],Ln=[[45,"chair","\u5165\u5EA7\u5E76\u542F\u52A8","\u9760\u8FD1\u4E2D\u95F4\u4EAE\u706F\u7684\u5EA7\u6905"],[55,"breath","\u957F\u6309\uFF0C\u6DF1\u547C\u5438","\u9999\u6C1B\u5DF2\u91CA\u653E\uFF0C\u4FDD\u6301\u6309\u4F4F\u76F4\u5230\u5438\u6C14\u5B8C\u6210",2.6],[187,"wash","\u542F\u52A8\u6E05\u6D17\u73AF","\u6E05\u6D17\u73AF\u5DF2\u5C31\u7EEA"],[263,"send","\u8E0F\u4E0A\u8F93\u9001\u53F0","\u79FB\u9001\u81F3\u751F\u4EA7\u7EBF"],[326,"pose","\u56FA\u5B9A\u9020\u578B","\u5DE6\u53F3\u6362\u59FF\u52BF\uFF0C\u4E0A\u4E0B\u6362\u8868\u60C5"],[427,"resin","\u957F\u6309\uFF0C\u55B7\u6D82\u6811\u8102","\u6309\u4F4F\u542F\u52A8\u55B7\u5934",1.9],[494,"fan","\u542F\u52A8\u70ED\u98CE","\u8C03\u8282\u98CE\u91CF\u81F3\u7EFF\u8272\u533A\u57DF"],[554,"dip","\u89E3\u9664\u6D78\u6E0D\u69FD\u9501\u5B9A","\u542F\u52A8\u5347\u964D\u673A"],[655,"test","\u5F00\u59CB\u626B\u63CF","\u6307\u9488\u8FDB\u5165\u7EA2\u6846\u65F6\u6309\u4E0B"],[700,"mark","\u957F\u6309\uFF0C\u6FC0\u5149\u523B\u7801","\u5DE6\u4E0A\u81C2\u5DF2\u5B9A\u4F4D \xB7 \u677E\u5F00\u6682\u505C",3.6],[707,"fitting","\u786E\u8BA4\u88C5\u5907","\u4ECE\u955C\u4E2D\u67E5\u770B\u4F69\u6234\u6548\u679C"],[727,"box","\u957F\u6309\uFF0C\u542F\u52A8\u5C01\u88C5","\u8231\u95E8\u5DF2\u5F00 \xB7 \u9001\u5165\u5916\u76D2",2],[906,"light","\u89E6\u78B0\u7EFF\u706F","\u65B9\u5411\u952E\u65CB\u8F6C\u548C\u8C03\u8282\u9AD8\u5EA6"],[920,"price","\u7533\u8BF7\u56DE\u6536","\u5C55\u5385\u9648\u5217\u4E2D"]],Bi=i=>fa.findLastIndex(([e])=>i>=e),Fc=Ln.findIndex(i=>i[1]==="mark"),du=i=>i.gate>Fc?1:i.gate===Fc&&i.time===700?Ds(i.hold/Ln[Fc][4]):0,Oc=i=>String(i).padStart(2,"0"),pu=i=>i>=600&&i<623?623:i,rr=i=>i-Math.min(23,Math.max(0,i-600)),kc=i=>Oc(Math.floor(rr(i)/60))+":"+Oc(Math.floor(rr(i)%60)),Ab=[[311,320,358,374],[411,420,447,457],[482,489,542,547],[547,554,588,593],[641,652,688,697],[715,724,750,758]];function mu(i){let e=0;for(let[t,n,s,r]of Ab)e-=(D(i,t,n)-D(i,s,r))*Math.PI*.5;return e}var uu=[[265,286],[278,315],[282,327],[293,351],[296,362],[326,416],[375,423],[379,427],[391,447],[394,450],[422,495],[448,531],[454,534],[481,555],[487,567],[502,579],[513,589],[558,647],[575,655],[586,670],[600,681],[638,691],[644,698],[649,699.94],[654,700],[655,703],[657,710],[665,723],[675,746],[685,768]];function gu(i){if(i<=265)return uu[0][1];let e=uu.findIndex(([o])=>o>i);if(e<1)return 768;let[t,n]=uu[e-1],[s,r]=uu[e];return n+(r-n)*ca(rr(i),rr(t),rr(s))}function rp(i){let e=[[265,1],[315,-9],[362,-9],[416,-23],[450,-23],[495,-36],[534,-36],[555,-49],[589,-49],[651,-67],[691,-67],[698,-73],[710,-73],[723,-82],[751,-82],[770,-92]],t=e.findIndex(([a])=>a>i);if(t<1)return t===0?1:-92;let[n,s]=e[t-1],[r,o]=e[t];return s+(o-s)*D(rr(i),rr(n),rr(r))}var xu=i=>.541+1.73*D(i,327,351);function zc(i){if(i<=655||i>=670.4)return null;let e=D(i,655,656.32)*(1-D(i,668.8,670.4)),t=D(i,656.24,660.83),n=D(i,661.79,666.38),s=D(i,660.79,661.84),r=D(i,666.56,667.13),o=.654+1.612*t-.21*D(i,660.79,661.43)-1.402*n,a=D(i,655.92,656.42)*(1-D(i,666.4,666.92));return{lift:e,height:o,energy:a,pass:s,ok:r}}var yu=i=>D(i,428,447),fu=i=>.23+2.19*(D(i,560,567)-D(i,571,578));function _u(i){return{inspection:zc(i),metal:D(i,327,351)*(1-D(i,377,386)),gloss:yu(i),fresh:D(i,427,429)*(1-D(i,488,535)),rubber:Ds((fu(Math.min(i,567))-.541)/1.73)*(1-D(i,591,600)),wet:D(i,560,568)*(1-D(i,578,592)),surface:fu(i)-.58,freeze:D(i,327,349),wind:.67*D(i,489,502)*(1-D(i,531,547)),sit:D(i,45,46.5)*(1-D(i,175,179))}}var Bc=class{constructor(e=26){Object.assign(this,{time:e,gate:Ln.findIndex(([t])=>t>=e),x:0,z:2.48,phase:0,walk:0,jog:0,angle:Math.PI,vx:0,vz:0,dirX:0,dirZ:-1,stepLength:.55,pose:0,fan:30,hold:0,pulse:0,spin:0,lift:0,returning:!1,real:0,elapsed:0}),this.kit={collar:!1,flower:!0,ears:"",tail:""},this.expression=0,this.chip=!1,this.gate<0&&(this.gate=Ln.length)}get waiting(){let e=Ln[this.gate];return e&&this.time>=e[0]?e:null}get near(){return this.z<.1&&Math.abs(this.x)<1.08}get cursor(){return .5-.5*Math.cos(this.pulse*1.96)}move(e,t,n,s,r=!1){if(n<=0)return;let o=Math.hypot(e,t),a=(s?2.64:1.46)/Math.max(1,o),l=1-Math.exp(-n*(o>.04?14:23));this.vx+=(e*a-this.vx)*l,this.vz+=(t*a-this.vz)*l,Math.hypot(this.vx,this.vz)<.025&&(this.vx=this.vz=0);let c=this.x+this.vx*n,h=this.z+this.vz*n,u=(d,p)=>Math.abs(d)<4.53&&p<4.65&&p>-1.07&&(p>.38||Math.abs(d)<1.09)&&!(d>3.16&&p>1.15&&p<3.72)&&!(d<-3.58&&p>1.55&&p<4.35);u(c,this.z)?this.x=c:this.vx=0,u(this.x,h)?this.z=h:this.vz=0;let f=Math.hypot(this.vx,this.vz);if(this.walk+=(D(f,.02,1.03)-this.walk)*(1-Math.exp(-n*17)),this.jog+=(D(f,1.5,2.62)-this.jog)*(1-Math.exp(-n*9)),f>.02){if(this.dirX=this.vx/f,this.dirZ=this.vz/f,!r){let x=Math.atan2(this.dirX,this.dirZ)-this.angle;this.angle+=Math.atan2(Math.sin(x),Math.cos(x))*(1-Math.exp(-n*15))}let d=r?Math.abs(this.dirX*Math.cos(this.angle)-this.dirZ*Math.sin(this.angle)):0,p=(.543+.157*this.jog)*(1-.37*d);this.stepLength+=(p-this.stepLength)*(1-Math.exp(-n*17)),this.phase+=Math.PI*f*n/this.stepLength}}advance(e,t){if(this.real+=e,this.elapsed+=e,this.waiting){this.pulse+=e;return}let n=Math.min(926,Ln[this.gate]?.[0]??926,this.time+e*t);this.time=this.time<600&&n>=600?n+23:pu(n)}accept(){let e=Ln[this.gate];this.time=e[0]+.02,this.gate++,this.hold=0,this.pulse=0,e[1]==="price"&&(this.returning=!0)}cancel(){this.returning=!1,this.gate=Ln.length-1,this.time=920}adjust(e){switch(this.waiting?.[1]){case"pose":this.pose=(this.pose+e+Is.length)%Is.length;break;case"fan":this.fan=Math.max(0,Math.min(100,this.fan+e*5));break;case"light":this.spin=Math.max(-.58,Math.min(.58,this.spin+e*.18));break}}get readout(){let e=this.time,t=(n,s)=>Math.round(ca(e,n,s)*100)+"%";return e<46?"01  /  03":e<180?e<80?"\u96FE\u5316  "+t(46,76):e<166?this.imprint?"\u540C\u6B65\u5B8C\u6210":"\u5F15\u5BFC\u5B8C\u6210":e<176.8?"\u6B63\u5728\u6392\u6C14":"\u79FB\u9001\u81F3\u6E05\u6D17\u8231":e<265?e<235?"\u6E05\u6D17  "+t(188,235):e<252?"\u6B63\u5728\u6392\u6DB2":"\u79FB\u9001\u5C31\u7EEA":e<378?"\u786C\u5316\u7387  "+t(327,351):e<484?"\u6D82\u5E03\u7387  "+Math.round(yu(e)*100)+"%":e<548?"\u5B9A\u578B\u7387  "+t(488,528):e<590?"\u6E17\u900F\u7387  "+t(555,585):e<626?"\u79FB\u9001\u8D28\u68C0":e<691?e<655?"\u7B49\u5F85\u626B\u63CF":e<661?"\u8868\u9762\u626B\u63CF  "+t(655,661):e<667?"\u5C3A\u5BF8\u6838\u9A8C  "+t(661,667):"\u68C0\u9A8C\u5408\u683C":e>=707&&e<712?"\u88C5\u5907\u914D\u5907":e<707?e<698?"\u79FB\u9001\u5B9A\u4F4D":e<700?"\u5BF9\u51C6\u5DE6\u4E0A\u81C2":e===700?"\u523B\u7801  "+Math.floor(du(this)*100)+"%":"DLF\u20139574  \xB7  \u5DF2\u523B\u5370":e<764?"\u5C01\u88C5  "+t(728,743):e<912?"DLF\u20139574":this.returning?"\u5373\u5C06\u56DE\u6536":"\u9648\u5217\u4E2D"}};var os="9574",$r="9573",Eb=[52,289,97,352,49,304,112,37,292,100];function op(i=os){let e="";for(let t of[148,...Array.from(i,n=>Eb[+n]),148]){e&&(e+="0");for(let n=8;n>=0;n--)e+=(n%2?"0":"1").repeat(t&1<<n?2:1)}return e}function Fs(i,e,t,n,s,r=os){let o=op(r);for(let a=0;a<o.length;a++)if(o[a]==="1"){let l=Math.round(a*n/o.length),c=Math.round((a+1)*n/o.length);i.fillRect(e+l,t,c-l,s)}}var Rb=op(),Cg=i=>Array.from(i.matchAll(/1+/g),e=>{let t=r=>(50+Math.round(924*r/i.length))/1024,n=t(e.index),s=t(e.index+e[0].length);return{left:n,right:s,u:(n+s)/2}}),vu=Cg(Rb),Cb=Cg(op($r));function Ig(i,e=!1){let t=e?Cb:vu,n=i>=.806,s=Math.max(0,i-.035)/.771*t.length,r=Math.min(t.length-1,Math.floor(s)),{left:o,right:a,u:l}=t[r],c=r%2===0,h=Math.min(1,(s-r)/.886),u=.314+.624*(c?1-h:h),f=Math.max(0,Math.min(1,(i-.806)/.194)),d=Math.max(0,Math.min(1,(s-r-.886)/.114)),p=t[r+1]?.u??l;return{left:o,right:a,down:c,text:f,u:n?.213+.575*f:l+(p-l)*d,v:n?.168+.086*Math.sin(f*Math.PI*21):u,draw:n||i>=.035&&d===0}}function Ib(i){let e=i.geometry,t=e.attributes,n=e.index.array,s=[],r=[],o=[],a=[],l=[],c=new Map;function h(f){if(c.has(f))return c.get(f);let d=t.position.getX(f),p=t.position.getY(f),x=t.position.getZ(f),g=Math.atan2(-d-.1145+.18*(p-1.23),x-.003),m=s.length/3;s.push(d,p,x);for(let v=0;v<4;v++)r.push(t.skinIndex.getComponent(f,v)),o.push(t.skinWeight.getComponent(f,v));return a.push(.5+(.995-g)/1.55,.5+(p-1.238)/.0235),c.set(f,m),m}for(let f=0;f<n.length;f+=3){let d=n[f],p=t.position.getY(d);if(t.surfaceKind.getX(d)!==1||t.position.getX(d)>-.083||p<1.18||p>1.276)continue;let x=h(d),g=h(n[f+1]),m=h(n[f+2]);Math.max(a[2*x],a[2*g],a[2*m])-Math.min(a[2*x],a[2*g],a[2*m])>1||[x,g,m].some(v=>Math.abs(a[2*v]-.5)<1.1&&Math.abs(a[2*v+1]-.5)<1.1)&&l.push(x,g,m)}let u=new Pt;return u.setAttribute("position",new ft(s,3)),u.setAttribute("skinIndex",new Rr(r,4)),u.setAttribute("skinWeight",new ft(o,4)),u.setAttribute("uv",new ft(a,2)),u.setIndex(l),u}function Qr(i,e,t){let{index:n,attributes:{uv:s}}=i.geometry,r=new Li,o=new P(e,t,0),a=new P;for(let l=0;l<n.count;l+=3){let c=n.getX(l),h=n.getX(l+1),u=n.getX(l+2);if(r.a.set(s.getX(c),s.getY(c),0),r.b.set(s.getX(h),s.getY(h),0),r.c.set(s.getX(u),s.getY(u),0),!r.containsPoint(o))continue;r.getBarycoord(o,a);let f=new P;return d=>(i.getVertexPosition(c,d).multiplyScalar(a.x),d.addScaledVector(i.getVertexPosition(h,f),a.y),d.addScaledVector(i.getVertexPosition(u,f),a.z),i.localToWorld(d))}throw Error("Missing upper arm surface at "+e+","+t)}function Pg(i,e,t=os){let n=new Pr(Ib(i),e);return n.name="DLF-"+t,n.bind(i.skeleton,i.bindMatrix),n.frustumCulled=!1,n.layers.set(2),i.add(n),n}function Pb(i){let e=D(i,727.72,732.8),t=D(i,733,737.28),n=D(i,737.27,738.32),s=D(i,739.32,739.87),r=D(i,739.79,742.62);return{opening:D(i,723.6,726.87)-D(i,735.19,737.77),cart:-4.59*(1-e),height:1.89*(1-t),face:.564+.247*(1-n),slide:.267*s,raise:1.89*r,lock:D(i,738.28,739.17)}}function Lg(i,e){let t=Z(i,0,0,-82,oe/2),n=Z(t),s=[],r=[],o=[],a=[],l=-3.17,c=Z(t),h=Z(t);I(n,0,1.61,-5.45,2,3.22,.15,Xe),I(n,0,2.83,-4.17,1.85,.24,2.54,at),I(n,0,.29,-3.01,1.53,.236,4.85,at);for(let u=0;u<18;u++){let f=-5.1+u*.198;we(n,0,.394,f,.058,1.34,u%3?Ye:vt,12).rotation.z=oe/2}for(let u of[-1,1]){I(n,u*1.64,1.5,l-.23,1.57,3,.36,at,.05),I(n,u*1.64,1.515,l+.068,1.58,2.965,.16,Xe,.047),I(n,u*1.598,1.49,l+.17,1.119,2.598,.101,vt,.045),I(n,u*.876,1.506,l+.136,.114,2.483,.248,Ye,.029),I(n,u*.83,1.506,l+.263,.022,2.327,.014,Ze);for(let p=0;p<8;p++)I(n,u*1.598,.669+p*.1,l+.223,.83,.041,.015,at);Ht(n,u*1.598,2.22,l+.231,.878,"DLF    /    07","PACKAGING"),I(n,u*.911,1.459,-4.47,.19,2.6,1.89,Xe);for(let p=0;p<4;p++)I(n,u*.802,1.548,-5.1+p*.42,.045,2.1,.037,Pn);I(n,u*.71,.386,-3.352,.076,.108,3.94,Mt),I(n,u*.71,.45,-3.352,.031,.011,3.94,Ze);let f=Z(t,0,0,l);s.push({door:f,s:u}),I(f,0,1.518,0,.864,2.378,.098,vt,.018),I(f,0,1.54,.054,.694,2.072,.028,at,.016),I(f,-u*.379,1.505,.071,.021,2.263,.019,on);for(let p of[.51,2.51])Ot(f,0,p,.072,.685,.072,Oi);for(let p of[1.07,1.34,1.61,1.88])for(let x of[-1,1])I(f,x*.128,p,.071,.298,.05,.018,Ye).rotation.z=x*u*.46;mt(f),a.push(I(t,u*.645,2.847,l+.244,.346,.058,.024,on));let d=we(t,u*.412,0,0,.046,1,Ye);r.push(d),I(n,u*.411,4.561,.801,.186,.354,.626,vt,.036);for(let p of[.56,.25])we(n,p*u,4.435,.798,.063,.298,Ye);I(h,u*.414,2.447,.16,.136,.192,.199,gn,.031),I(h,u*.549,1.824,.15,.088,1.24,.086,Ye,.013),I(h,u*.549,1.81,.198,.025,1.074,.019,Ze);for(let p of[1.244,2.208]){I(h,u*.546,p,.133,.174,.184,.12,Xe,.028);let x=Z(h,u*.546,p,.111);we(x,0,0,-.034,.054,.096,Mt).rotation.x=oe/2,we(x,0,0,-.074,.076,.025,at).rotation.x=oe/2,Je(x,0,0,-.086,.053,.006,Ze),Je(x,0,0,.088,.048,.006,on)}for(let p of[.293,1.165,1.784]){let x=Z(e.pack,u*.587,p,.572);I(x,0,0,.039,.117,.096,.037,Ye,.01),I(x,0,0,.061,.084,.056,.013,Mt,.005);let g=I(x,0,0,.07,.048,.012,.01,on);o.push({clip:x,s:u,y:p,light:g})}}I(n,0,2.839,l+.042,1.897,.298,.34,vt,.05),Ot(n,0,2.751,l+.216,1.485,.068,Oi),I(n,0,4.758,.825,1.57,.145,.96,at,.028),I(h,0,2.411,.164,1.308,.176,.208,Xe,.032),Ot(h,0,2.412,.271,.581,.104,Oi),I(h,0,2.365,.082,.838,.052,.036,qt),I(c,0,1.5,-.49,1.182,1.808,.091,at,.046);for(let u of[-1,1])I(c,.489*u,1.5,-.55,.073,1.74,.06,Ye);return mt(h),mt(n),(u,f)=>{t.visible=u>692&&u<765;let d=Pb(u);if(e.update(u),u<740&&(e.pack.rotation.y=oe/2),e.pack.position.set(d.cart,.49,u<733?-82:f),!!t.visible){for(let{s:p,door:x}of s)x.position.x=p*(.43+.9*d.opening);for(let p of a)p.material=d.opening>.98?hi:on;c.position.z=d.cart-4.59*D(u,732.82,735.96),e.lid.position.set(0,d.height,d.face-d.cart),h.position.set(0,d.height+d.raise,d.face+d.slide);for(let p of r){let x=h.position.y+2.446;p.scale.y=4.59-x,p.position.set(p.position.x,(x+4.59)/2,h.position.z+.16)}for(let{clip:p,s:x,y:g,light:m}of o){let v=D(d.lock,(1.8-g)*.31,.51+(1.8-g)*.31);p.position.x=x*(.562+.091*(1-v)),p.rotation.y=x*1.36*(1-v),m.material=v>.93?hi:on}}}}function Dg(i,e){let t=Z(i),n=[],s=$t(i,0,.264,-.412,Fi,.49,2.28),r=Z(e,0,1.73,5.137,oe);for(let l=-3;l<=3;l++)if(I(r,l*1.343,0,0,1.318,3.26,.058,l?at:Xe,.022),I(r,l*1.343,1.266,.043,.782,.025,.036,l?Ze:rt),l)for(let c=0;c<6;c++)I(r,l*1.343,-1.324+c*.069,.051,1,.029,.057,vt);for(let l of[-1,1]){let c=3.14*l,h=Z(e,c,0,.132);I(h,0,1.313,0,1.479,1.98,.096,Ye,.046),I(h,0,1.313,.057,1.421,1.925,.043,Xe,.033);for(let f of[.388,.42])Je(h,0,1.536,.096,f,.006,f>.4?rt:Ye);for(let f=0;f<28;f++){let d=Z(h,0,1.536,.096);d.rotation.z=f*oe/14,I(d,0,.481,0,.012,f%7?.042:.094,.007,f%7?Ye:rt)}Ht(h,0,1.536,.106,1.192,l<0?"01":"03","","#ffbdd4","#101926",159),Ht(h,0,.74,.107,1.084,"\u4F7F \u7528 \u4E2D","IN SESSION","#f4e0e6","#101926");for(let f=0;f<4;f++)I(h,.17*f-.252,.468,.099,.122,.021,.005,f?vt:rt);I(e,l*1.249,1.32,-1.852,.057,2.434,3.41,Xe);for(let f=0;f<4;f++){let d=-.612-.82*f;I(e,l*1.214,1.421,d,.043,1.89,.781,vt,.013),I(e,l*1.181,1.432,d-.375,.012,1.76,.015,Ze)}for(let f=0;f<5;f++)I(e,l*1.263,.42+f*.048,-2.212,.16,.029,2.42,gn);let u=Z(i,0,0,-.204);n.push(u),I(u,0,1.314,0,1.284,2.626,.107,at,.037),I(u,0,1.314,-.055,1.225,2.513,.022,Xe,.009),I(u,-l*.575,1.342,-.087,.022,2.389,.015,Ze);for(let f=0;f<5;f++)I(u,0,.338+f*.1,-.079,.82,.037,.018,vt);for(let f of[.273,2.344])I(u,0,f,-.088,1.02,.011,.012,Mt);for(let f=0;f<2;f++){let d=Z(e,.916*l,.735+f*1.303,-3.574);I(d,0,0,0,.201,.384,.093,Ye,.03);for(let p of[-1,0,1])we(d,0,p*.106,.062,.036,.065,Xe,12).rotation.x=oe/2}}for(let l of[-1,1])I(t,l*.116,0,0,.311,.014,.081,Pn,0,.54*l),I(e,l*.435,.013,-.166,.035,.008,2.88,rt),I(e,l*.713,.072,-1.75,.073,.13,.606,Mt,.023);let o=$t(i,.25,1.893,-2.23,Ti,.6,2.49),a=$n(i,124,[1.27,1.53,.48],16751841,.48);a.position.set(0,1.15,-3);for(let l of n)mt(l);return(l,c)=>{let h=D(l,46,49)*(1-D(l,174,178));n.forEach((u,f)=>{u.position.x=(2*f-1)*(.647+1.32*(1-h))}),t.visible=l<46,t.position.set(0,.032,1.636-c%1.4),s.intensity=l<46?.91+.39*Math.cos(c*4):.14,o.color.set(l>68?16148451:Ti),o.intensity=(.79+.24*Math.cos(c*1.24))*(.61+h),a.visible=l>57&&l<83,a.material.opacity=.38*D(l,57,61)*(1-D(l,64,83)),a.position.z=-3.05+.9*D(l,57,66),a.rotation.z=.13*c}}function Ng(i,e,t){for(let[d,p]of t){let x=p==="05"?rt:p==="03"?on:Ze;for(let m of[-1,1]){let v=Z(e,m*1.05,.462,d);I(v,m*.73,-.29,0,.201,.354,2.43,Xe,.049);for(let _ of[-1,1]){let y=Z(v,m*.64,-.424,_*1.076);we(y,0,.159,0,.131,.318,at),we(y,0,.255,0,.102,.203,Ye),we(y,0,.295,0,.11,.047,x)}for(let _=0;_<11;_++){let y=Z(v,m*.097,0,0);y.rotation.y=_*oe/5.5,we(y,0,0,.116,.011,.013,Mt,8)}}let g=Z(e,0,3.986,d);for(let m=0;m<3;m++)Je(g,0,m*.078,0,1.032+m*.054,.039,m===1?x:Ye,!0);we(g,0,.21,0,1.172,.126,at,44);for(let m=0;m<12;m++){let v=Z(g,0,0,0,m*oe/6);I(v,0,.23,1.16,.105,.455,.127,gn,.021),I(v,0,.003,1.16,.079,.037,.079,x)}}for(let d=0;d<19;d++){let p=Z(e,-2.739,0,6-5*d);for(let x=0;x<2;x++){let g=2*x-1;for(let m=0;m<4;m++){I(p,.211*g,.02,.651*m,.381,.016,.532,at);for(let v=0;v<6;v++)I(p,.211*g,.03,.651*m-.22+.087*v,.262,.014,.032,Xe)}}if(d%3===0)for(let x=0;x<6;x++){let g=Z(p,.98,0,-1.18+.181*x);we(g,0,.32,0,.037,.64,Ye,8),we(g,0,.51,0,.043,.12,on,8)}}let n=[];for(let d of[-1,1]){let p=Z(i,-.56,1.46,-9+d*1.16),x=Z(p);n.push({rig:x,p,side:d}),we(p,0,.656,0,.066,1.441,Ye,12),we(p,0,.119,0,.125,.343,vt,12),Je(p,0,.251,0,.123,.016,Ze,!0),I(x,.292,0,0,.615,.205,.218,qt,.045),Ot(x,.287,.008,.111,.312,.083,Oi),we(x,.529,0,0,.141,.251,Mt).rotation.x=oe/2,I(x,.573,0,-d*.172,.298,.164,.316,Xe,.043),I(x,.565,0,-d*.342,.183,.061,.033,Ze),Et(x,.565,0,-d*.37,Fi,.39,.39,.71);let g=Z(e,-.56,3.172,-9+d*1.16);we(g,0,.056,0,.144,1.681,vt,16),we(g,0,-.611,0,.162,.097,Ye),we(g,0,-.682,0,.148,.034,Ze)}let s=Z(i,0,.477,-9);for(let d=0;d<36;d++){let p=Z(s,0,0,0,d*oe/18);I(p,0,0,1.155,d%6?.078:.143,.018,.034,d%6?Ye:rt)}mt(s);let r=Z(i,0,0,-9);Je(r,0,0,0,.715,.008,Ze,!0);for(let d=0;d<10;d++){let p=Z(r,0,0,0,d*oe*.2);I(p,0,0,.715,.112,.04,.047,vt,.007),I(p,0,0,.689,.046,.012,.009,Pn)}mt(r),r.traverse(d=>{d.isMesh&&d.layers.set(1)});let o=Z(i,0,1.41,-36),a=new It({color:16768940,transparent:!0,opacity:.32,depthWrite:!1,blending:In});for(let d=0;d<49;d++){let p=I(o,0,0,0,.068+.203*Math.random(),.005,.006,a);p.userData={dx:Math.random()*3.13,y:Math.random()*1.75-.875,z:Math.random()*1.6-.8}}let l=$t(i,-.98,1.98,-36,16747305,0,3.6),c=$t(i,.65,1,-67,16726125,0,1.64),h=new We(6548223),u=new We(6619066),f=$n(i,137,[1.088,.384,1.172],16751061,.042);return f.position.set(0,1,-9),(d,p,x,g=d,m=d)=>{let v=D(d,324,328)*(1-D(d,352,357)),_=xu(d);s.rotation.y=d*.51,r.visible=v>.03,r.visible&&r.traverse(A=>{A.isMesh&&A.layers.set(d===x.time?1:0)}),r.position.y=_,r.rotation.y=p*1.63;for(let{p:A,rig:T,side:S}of n)A.position.y=3.08+(_-3.08)*v,T.rotation.y=S*(1-v)*1.48,T.rotation.z=.068*Math.sin(d*2.45)*v;f.visible=v>.72,f.material.opacity=.28,f.position.y=_,f.rotation.y=p*3;let y=D(g,494,498)*(1-D(g,529,537));if(l.intensity=y*(1.72+x.fan/37+.342*Math.sin(p*4)),o.visible=y>0,o.visible)for(let A of o.children){let{dx:T,y:S,z:M}=A.userData;A.position.set((p*(.95+x.fan/21)+T)%3.13-1.58,S+.068*Math.sin(p*5+T),M),A.rotation.z=.056*Math.cos(p*4+T)}let b=zc(m),w=D(m,666.56,667.13)*(1-D(m,679,685));c.position.y=(b?.height??.654)+w*.52,c.intensity=(b?.energy??0)*.85+w*.46,c.color.set(16726125).lerp(h,b?.pass??0).lerp(u,w)}}var Lb=new We(16726125),Db=new We(6548223),Ug=new We(6619066),Nb=new We(3763849);function Fg(i){let e=Z(i,0,0,-67,oe/2),t=xn(16777215),n=xn(3763849),s=new It({transparent:!0,depthWrite:!1,side:rn,blending:In}),r=Z(e),o=(p,x,g,m,v,_)=>Us(p,new uc(x,x+g,40,1,m,v),_,0,0,0).rotation.x=-oe/2,a=[-1,1].map(p=>{let x=Z(r,p*.93,.463,.29);we(x,0,0,0,.189,.046,Xe,12),Je(x,0,.025,0,.157,.011,n,!0),we(x,0,.031,0,.125,.024,Ye,12);let g=Z(e,p*.93,.509,.29),m=Z(g);I(m,0,.96,0,.097,1.92,.096,at,.015);for(let b of[-1,1])we(m,0,.952,.053*b,.014,1.904,Ye,12),I(m,-p*.049,.96,.023*b,.006,1.91,.009,n);for(let b=0;b<37;b++)I(m,0,.066+b*.05,.05,b%5?.031:.067,.005,.009,b%5?qt:Mt);I(m,0,1.903,0,.131,.108,.156,Ye,.02),I(m,0,1.942,0,.134,.014,.159,n),mt(m);let v=Z(g);I(v,0,0,0,.156,.176,.194,Xe,.02),I(v,-p*.073,0,0,.099,.133,.173,Ye,.014);for(let b of[-1,1])I(v,0,b*.084,0,.166,.022,.193,qt,.007),I(v,0,0,b*.097,.076,.028,.007,t);for(let[b,w,A,T]of[[.13,.068,.059,sr],[.16,.058,.021,Mt],[.18,.052,.021,t],[.197,.039,.022,Xe],[.212,.031,.015,t]])we(v,-p*b,0,0,w,A,T,20).rotation.z=oe/2;mt(v);let _=Et(v,-p*.235,0,0,16777215,.394,.25,.68),y=Z(v,-p*.218,0,0);for(let b of[-1,1]){let w=I(y,-p*.174,0,-.116+b*.084,.42,.006,.006,s);w.rotation.y=p*(-.59+b*.38)}return{tower:g,mast:m,head:v,point:_,ray:y}});mt(r);let l=Z(e),c=Z(l),h=Z(l);for(let p=0;p<4;p++){o(c,.532,.009,p*oe/2+.093,1.382,s),o(h,.595,.017,p*oe/2+.2,.46,s);for(let x=0;x<6;x++){let g=p*oe/2+x*.115+.17;I(h,.577*Math.cos(g),0,-.577*Math.sin(g),x?.024:.058,.006,.009,s,0,g)}}let u=Z(e,0,.462,0),f=Z(u);for(let p=0;p<8;p++)o(u,.992,.014,p*oe/4,.697,n),o(f,.998,.024,p*oe/4,.618,t);let d;return(p,x)=>{let g=zc(p);if(e.visible=p>622&&p<697,!e.visible)return;if(d!==x){d=x;for(let T of[l,...a.map(S=>S.ray)])T.traverse(S=>S.layers.set(x?1:0))}let{height:m=.654,lift:v=0,energy:_=0,pass:y=0,ok:b=0}=g||{},w=D(v,0,.93),A=D(p,666.56,667.13)*(1-D(p,683,688));t.color.copy(Lb).lerp(Db,y).lerp(Ug,b),n.color.copy(Nb).lerp(t.color,v*.85).lerp(Ug,A),s.color.copy(t.color),s.opacity=.83*_;for(let{tower:T,mast:S,head:M,point:L,ray:O}of a)T.visible=w>.001,S.scale.y=w,M.position.y=m-.509,M.scale.setScalar(D(v,.17,.64)),L.material.color.copy(t.color),L.material.opacity=.16+.63*_+.38*b,O.visible=_>.01;if(l.visible=_>.001,l.position.y=m,c.rotation.y=(p-655)*.57,h.rotation.y=-(p-655)*1.18,f.visible=p>666.57&&p<669.34,f.visible){let T=D(p,666.57,669.34);f.scale.setScalar(.598+.625*T),f.scale.y=1,f.position.y=.003,f.rotation.y=T*1.31}}}var Og=[[-9,"01","\u9AA8 \u9ABC \u6210 \u5F62","METAL CASTING"],[-23,"02","\u6811 \u8102 \u6D82 \u5E03","RESIN FINISH"],[-36,"03","\u70ED \u98CE \u5B9A \u578B","WIND TUNNEL"],[-49,"04","\u4E73 \u80F6 \u6D78 \u6E0D","LATEX BATH"],[-67,"05","\u54C1 \u8D28 \u68C0 \u9A8C","OPTICAL CHECK"],[-73,"06","\u6FC0 \u5149 \u523B \u7801","LASER MARKING"],[-82,"07","\u5C01 \u88C5 \u8D34 \u6807","PACKAGING"]];function eo(i,e,t,n,s,r,o,a,l=Ze){let c=Z(i,t,n,s,r);I(c,0,0,-.093,o+.15,a+.16,.17,Ye,.045),I(c,0,0,-.043,o+.049,a+.052,.076,Xe,.026);for(let h of[-1,1]){I(c,h*(o*.5+.05),0,.001,.014,a*.91,.011,l),I(c,0,h*(a*.5+.04),.002,o*.61,.009,.009,gn);for(let u of[-1,1])we(c,h*(o*.5+.021),u*(a*.5+.021),.014,.012,.021,Mt,12).rotation.x=oe/2}return c.updateWorldMatrix(!0,!1),e.push({world:c.matrixWorld.clone(),width:o,height:a}),c}function Ub(i,e,t){for(let n of[-1,1]){I(i,1.51*n,1.65,e,.52,3.3,1.12,qt,.11),I(i,1.5*n,1.65,e+.57,.316,3,.045,at,.036),I(i,1.42*n,1.63,e+.6,.039,2.9,.024,t),I(i,1.52*n,.55,e,.6,.5,1.2,vt,.03);for(let s=0;s<5;s++)I(i,1.58*n,2.21+s*.08,e+.61,.1,.028,.024,gn);I(i,1.25*n,2.94,e,.43,.86,1,qt,.035).rotation.z=n*.82}I(i,0,3.14,e,3.4,.61,1.09,qt,.12),I(i,0,2.96,e+.53,2.4,.15,.12,vt,.035),I(i,0,2.969,e+.601,1.85,.048,.012,t),Ot(i,0,3.26,e+.556,1.27,.086,Oi)}function Bg(i,e,t,n){let s=Z(i,e,t,n,e<0?oe*.5:-oe*.5);we(s,0,0,-.2,1.12,.43,Xe,48).rotation.x=oe*.5;for(let[o,a,l]of[[1.1,.16,qt],[.91,.04,Ye],[1.03,.027,Ze]])Je(s,0,0,0,o,a,l);let r=Z(s,0,0,.01);for(let o=0;o<10;o++){let a=Z(r);a.rotation.z=o*oe*.2,I(a,.49,.04,0,.72,.21,.023,vt,.01).rotation.set(.31,0,.29)}for(let o=1;o<=6;o++)Je(s,0,0,.122,o*.143,.008,Ye);return we(s,0,0,.07,.23,.23,gn).rotation.x=oe/2,r}function ap(i,e=!1){let t=Z(i),n=Z(t);I(t,0,1,-.421,1.27,2.08,.06,9127535,.028);let s=new nn({color:14256557,emissive:5842497,metalness:.42,roughness:.33});for(let c of[-1,1]){I(t,.598*c,1,.061,.087,2.08,1.012,s,.023);for(let h of[-.308,.363,.49])I(t,c*.552,1,h,.018,1.966,.012,h===.363?rt:Mt);for(let h of[.27,1.16,1.787])I(t,.543*c,h,.455,.034,.072,.184,Mt,.009),I(t,.525*c,h,.467,.011,.021,.099,Pn);I(n,.545*c,1,0,.118,2.052,.057,s,.008),I(n,.492*c,1,-.03,.012,1.935,.007,rt),I(n,.561*c,1,-.03,.009,1.935,.006,Mt),I(t,0,1+c*.995,.061,1.25,.09,1.016,s,.015),I(n,0,1+c*.927,0,.984,.073,.034,s);for(let h of[.101,1.899]){let u=I(n,c*.429,h,-.004,.028,.188,.059,Mt);u.rotation.z=c*(h>1?1:-1)*oe/4}}Ot(n,0,1,0,1.058,1.931,Ns(16758222,.086));let r=bn(un(512,960,(c,h,u)=>{let f=c.createLinearGradient(0,0,h,u*.21);for(let[d,p]of[[0,0],[.19,0],[.194,.11],[.242,.048],[.244,0],[.25,.08],[.266,.04],[.27,0],[.72,0],[.724,.063],[.91,0]])f.addColorStop(d,"rgba(255,235,251,"+p+")");c.fillStyle=f,c.fillRect(0,0,h,u);for(let d of[0,1]){c.save(),c.translate(h*d,0),c.scale(1-d*2,1);let p=c.createLinearGradient(0,0,62,0);p.addColorStop(0,"#ff97c987"),p.addColorStop(1,"#ffd5e300"),c.fillStyle=p,c.fillRect(0,0,62,u),c.fillStyle="#ffddedba";for(let x=0;x<60;x++)c.fillRect(16,41+x*15,x%5?5:17,1.6);c.restore()}}),!0);Ot(n,0,1,-.002,.984,1.867,r);function o(c){let h=Z(n),u=Z(h,.329,1.254,-.006,oe);Ht(u,0,.041,0,.216,"DLF   /   "+c,"SEALED   \xB7   1:1","#ffdeee","#43293f",83);for(let d of[-1,1])I(u,d*.111,.041,0,.004,.054,.001,rt);Ht(h,0,.24,.017,1.07,"DLF\u2013"+c+(c===os?"    /    \u51B7\u73DE":""),"DOLLIFY   \u2022   GLOSS     1:1","#faf5ff","#321f39");let f=bn(un(970,168,(d,p,x)=>{d.fillStyle="#fff4ed",d.fillRect(0,0,p,x),d.fillStyle="#150d1a",Fs(d,100,12,770,144,c)}));return f.side=Mn,Ot(h,0,.445,.017,.773,.134,f),h}let a=o(os),l=e&&o($r);return{pack:t,lid:n,update(c,h=!0){t.visible=h&&c>691&&c<768,n.position.z=.564,a.visible=c>739&&!this.leading,l&&(l.visible=c>739&&this.leading)}}}function kg(i,e,t){let n=Z(i),s=Z(n),r=un(256,256,F=>{F.fillStyle="#101725",F.fillRect(0,0,256,256);for(let q=0;q<256;q+=32)F.fillStyle="#304055",F.fillRect(0,q,256,3),F.fillStyle="#0b101c",F.fillRect(0,q+4,256,2),F.fillStyle="#6a7990",F.fillRect(5,q+9,7,12),F.fillRect(244,q+9,7,12)});r.wrapT=ji,r.repeat.y=88,I(s,0,.19,-43,1.94,.38,110,Xe),Ot(s,0,.399,-43,1.74,110,new nn({map:r,metalness:.27,roughness:.45})).rotation.x=-oe/2;for(let F of[-1,1])I(s,F*.94,.366,-43,.116,.094,110,2514341),I(s,F*.93,.415,-43,.023,.013,110,Ye);let o=[];for(let F=0;F<22;F++){let q=8-F*5,B=Z(n,0,0,q);o.push(B),I(B,0,-.092,0,10,.17,5,at),I(B,0,4.93,0,10,.17,5,Xe),I(B,0,4.68,0,9.86,.22,.23,vt);for(let J of[-1,1]){for(let X=-2;X<=2;X++)I(B,2.98*J,-.035,X,3.95,.07,.987,Ct(F<12?4545392:7438999,.23,.55)),I(B,J*1.315,.006,X,.035,.01,.976,Mt),I(B,J*1.46,.011,X,.096,.013,.24,J===1?on:Ze);if(J===-1&&q===-82){for(let X of[-1,1])I(B,-4.47,1.465,1.718*X,.32,2.984,1.576,at);I(B,-4.47,3.89,0,.32,1.9,5,at),I(B,-3.68,3.11,0,1.48,.24,5,at),I(B,-2.21,4.28,0,.3,.044,3.87,Pn);continue}I(B,J*4.58,2.34,0,.19,4.9,5,at),I(B,J*4.4,2.42,0,.26,4.44,4.955,vt,.048);for(let X of[1.02,2.91,4.18])I(B,J*4.218,X,0,.088,.17,5,at),I(B,J*4.157,X,0,.059,.034,5,X===2.91?Ze:Mt);I(B,J*4.05,2.28,2.45,.37,4.64,.26,at),I(B,J*3.7,3.1,0,1.45,.22,5,at);for(let X of[3.48,3.88])we(B,J*3,X,0,.026,5,Mt,8).rotation.x=oe*.5;for(let X of[-2.45,-1.22,0,1.21])I(B,J*3,3.536,X,.055,.81,.07,Mt),I(B,J*2.945,3.44,X,.03,.21,.09,Ye);I(B,J*2.21,4.37,0,.43,.155,4.29,vt,.046),I(B,J*2.21,4.28,0,.3,.044,3.87,Pn),I(B,J*1.235,4.328,0,.055,.034,5,F%4<2?Ze:rt);for(let X=0;X<3;X++)we(B,J*(.19+X*.34),4.445,0,.11,5,X===2?Mt:Ye,12).rotation.x=oe/2;I(B,J*1.079,.26,2.43,.16,.32,.66,vt,.03),I(B,J*1.165,.26,2.43,.018,.04,.46,on);for(let X=0;X<8;X++)I(B,J*4.14,.47+X*.05,0,.112,.027,3.9,Xe)}Et(B,-1.98,4.23,0,11987455,4.2,1.27,.29),mt(B)}for(let F of[-2,-16,-30,-42,-61,-76,-88])Ub(s,F,F===-16||F===-76?rt:Ze);for(let[F,q,B,J]of Og){let X=q==="02"||q==="06"?rt:Ze;we(s,0,.2,F,1.68,.4,2246269,56),we(s,0,.416,F,1.57,.05,at,56),Je(s,0,.447,F,1.51,.014,X,!0),Je(s,0,.447,F,1.25,.016,Ye,!0);for(let be=0;be<48;be++){let Ue=Z(s,0,.45,F,be*oe/24);I(Ue,0,0,1.37,.018,.009,be%4?.08:.175,be%4?gn:X)}let ie=Z(s,-3.4,0,F,oe/2);if(F!==-82){I(ie,0,1.5,0,4.35,2.98,.41,Xe,.15);for(let be of[-1,1]){Ht(ie,be*1.387,2.49,.219,.827,"DLF    /    "+q,J,"#adcbd9","#152133",75);for(let Ue=0;Ue<9;Ue++)I(ie,be*1.425,.496+Ue*.184,.219,.738,.071,.057,vt);I(ie,be*.903,1.51,.232,.022,2.363,.025,X)}I(ie,0,1.522,.178,1.674,2.497,.082,at,.04);for(let be=0;be<4;be++)I(ie,0,2.712-be*.063,.232,1.27,.016,.04,vt)}for(let be of[-1,1])I(ie,be*1.988,1.41,.21,.043,2.39,.06,X),I(s,be*1.848,1.74,F-1.54,.18,3.49,.23,Ye,.028),I(s,be*1.85,.915,F-1.41,.082,1.59,.056,X);let Le=Z(s,0,3.56,F-1.6);I(Le,0,0,0,4,.72,.22,Xe,.047),Ht(Le,0,0,.117,2.75,q+"   /   "+B,J);for(let be of[-1,1])I(Le,be*1.704,.66,0,.066,1.28,.1,Ye);let Ne=Z(s,2.456,0,F,-oe/2);eo(Ne,e,0,1.642,0,0,2.044,2.426,X);for(let be of[-1,1]){let Ue=be*1.649;I(Ne,Ue,1.58,-.125,1.091,2.62,.193,at,.04);for(let j=0;j<8;j++)I(Ne,Ue,.658+j*.091,-.017,.873,.036,.024,vt);Ht(Ne,Ue,2.51,-.01,1.013,"UNIT    /    "+q,"ONLINE   \xB7   "+J),Ot(Ne,Ue,1.734,-.014,.76,.093,Oi),I(Ne,Ue,1.496,-.014,.76,.013,.022,X)}}let a=Ng(n,s,Og);mt(s);let l=[Bg(n,-1.93,1.47,-36),Bg(n,1.91,1.47,-38.92)],c=Z(n,0,-1.64,-49),h=Ns(787993,.8);h.metalness=0,h.roughness=.123,we(c,0,0,0,1.27,1.72,h,64);let u=[];for(let F=0;F<5;F++)u.push(Je(c,0,.862,0,.375+F*.2,.004,Ct(7236498,.27,.18),!0));Je(c,0,.85,0,1.267,.056,Ye,!0);let f=Z(n),d=Ns(7440035,.022);for(let F of[-1,1]){I(f,F*1.3,1.49,-49,.08,2.18,2.27,d);for(let q=0;q<2;q++){let B=-48-q*2;we(f,F*1.31,1.48,B,.062,2.23,Ye),we(f,F*1.31,1.47,B+.07,.017,2.13,hi)}}let p=Z(n,0,1.52,-23);p.rotation.y=.73;for(let F of[-1,1]){we(p,F*1.23,1.241,0,.046,1.23,Ye),we(p,F*1.23,1.957,0,.083,1.347,at),we(p,F*1.23,1.31,0,.094,.072,Ze),I(p,F*1.23,0,0,.13,1.67,.39,gn,.048);for(let q=-.6;q<=.61;q+=.3)we(p,F*1.13,q,0,.068,.21,Mt,12).rotation.z=oe/2,we(p,F*1.02,q,0,.04,.044,Ze,12).rotation.z=oe/2}let x=$n(p,780,[1,1,1],16772840,.052),g=x.geometry.attributes.position,m=g.array.slice();g.setUsage(Ec),x.frustumCulled=!1;function v(F,q){let B=D(F,426.9,428)*(1-D(F,446.5,447.4)),J=.58+Lc(yu(F));if(p.position.y=1.52+B*(Math.max(1.19,Math.min(1.71,J))-1.52),p.rotation.y=.93+.196*B*Math.sin(F*.94),x.visible=B>.001,!x.visible)return;x.material.opacity=.39*B;let X=J-p.position.y;for(let ie=0;ie<g.count;ie++){let Le=m[3*ie],Ne=(q*(1.82+Le*.48)+m[3*ie+1]+1)%1,be=.3*Math.max(-2,Math.min(2,Math.round(X/.3+(ie*7%41/40-.5)*1.48))),Ue=.021+.295*Ne,j=be+(X-be)*Ne+.044*Ne*(1-Ne)+Le*Ue;g.setXYZ(ie,(ie%2?1:-1)*(.996-Ne*.91),j,m[3*ie+2]*Ue)}g.needsUpdate=!0}let _=Fg(n),y=new It({color:16720964,transparent:!0,opacity:.81,blending:In}),b=Z(n);I(b,0,0,0,1.28,.007,1.28,new It({color:16732782,transparent:!0,opacity:.09,blending:In,depthWrite:!1})),I(b,.493,0,0,.012,.012,1.28,y),Et(b,.493,0,0,16723542,1.48,.127,.48);let w=ap(n,!0),A=Lg(n,w),T=[];b.traverse(F=>{(F.isMesh||F.isSprite)&&T.push(F)});let S=Z(n);I(S,0,.062,0,.78,.12,.756,qt,.022),I(S,0,.11,0,.805,.025,.764,Ye,.006);for(let F=0;F<4;F++)Ht(Z(S,0,0,0,F*oe/2),0,.052,.381,.389,"D L F   /   9 5 7 4","","#203340","#c6d5df",82);rs(S,0,.128,0,.78,.68);let M=cu(t,2);n.add(M.model),M.model.name="DLF-"+$r,M.model.traverse(F=>{F.isSkinnedMesh&&(F.frustumCulled=!0,F.boundingSphere=new Fn(new P(0,.85,0),1.1))});let L=Z(n),O=[];I(L,0,.058,0,.8,.118,.77,qt,.025),I(L,0,.033,0,.823,.057,.792,Xe,.013),I(L,0,.11,0,.78,.026,.748,at,.01),rs(L,0,.128,0,.73,.64);for(let F=0;F<4;F++){let q=Z(L,0,0,0,F*oe/2);Ht(q,0,.064,.415,.365,"DLF   /   "+$r,"","#ffe3a4","#182033",81);for(let B of[-1,1])O.push(I(q,.283*B,.049,.414,.114,.016,.015,on)),I(q,.37*B,.077,.398,.021,.056,.031,Mt)}let z=[-1,1].map(F=>{let q=Z(n,1.36*F,0,-88.6);I(q,0,1.56,0,2.76,3.11,.18,at,.03),I(q,-F*1.31,1.46,.096,.033,2.79,.022,Ze);for(let B=0;B<11;B++)I(q,0,.15+B*.274,.096,2.5,.018,.01,vt);return mt(q),q}),Y=[$t(n,-1.8,2.85,0,6015743,5,5),$t(n,1.9,2.37,0,Ti,4,5)],K=$n(n,320,[4.2,3.39,12],Fi,.064);return{root:n,lead:M,turn(F){w.leading||(w.pack.rotation.y=F),S.rotation.y=F},update(F,q,B,J){let X=J?768:gu(F),ie=rp(X),Le=X>=324&&X<357?X:F,Ne=X>=426&&X<448?X:F,be=X>=494&&X<537?X:F,Ue=X>=555&&X<592?X:F,j=X>=622&&X<697?X:F;_(j,j===F),a(Le,q,B,be,j);let $=J?-7.8:rp(F),Se=J?-10.5:$;for(let de of o)de.visible=Math.abs(de.position.z-Se)<(J?18:30);r.offset.y=-$*.8,S.position.set(0,.455,$);for(let[de,Ie]of Y.entries())Ie.position.z=$+(J?de?-1:.85:-1);Y[0].color.set(F>553&&F<590?10268671:6015743),l.forEach(de=>{de.rotation.z=q*(B.fan*.139+.3)}),v(Ne,q),c.position.y=fu(Ue)-.86,d.opacity=.016+.08*(D(Ue,560,567)-D(Ue,571,578));for(let[de,Ie]of u.entries())Ie.scale.setScalar(.988+.027*Math.sin(q*2.68-de*.97)),Ie.position.y=.863+.0021*Math.cos(q*2.68-de*.97);if(b.visible=Le>327&&Le<352,b.position.set(0,xu(Le),-9),b.visible)for(let de of T)de.layers.set(Le===F?1:0);if(M.model.visible=L.visible=!J&&X<768,M.model.visible){let de=_u(X),Ie=oe+mu(X);M.model.position.set(0,.58,ie),M.model.rotation.y=Ie,M.pose(q,{...de,gesture:3}),M.expression(1,null),L.position.set(0,.455,ie),L.rotation.y=Ie;for(let U of O)U.material=X>=670?hi:Math.abs(Math.sin(Ie))>.9?Ze:on}w.leading=X>691&&X<768;let Oe=w.leading?X:F;w.leading&&(w.pack.rotation.y=M.model.rotation.y),A(Oe,w.leading?ie:$);let ge=D(Oe,748,754)*(1-D(Oe,763,767));for(let de=0;de<2;de++)z[de].position.x=(de?1:-1)*(1.36+ge*1.54);return K.position.set(0,1.38+.31*Math.sin(q*.5),$-2),K.rotation.z=q*.06,$}}}var Fb=[["\u88C5\u5907",[["visor","\u6D17\u8111\u76EE\u955C \xB7 \u5E26\u53E3\u90E8\u88C5\u7F6E","M2 5q10-3 20 0v5q-1 4-6 3l-4-2-4 2q-5 1-6-3z M6 8h6m2 0h4 M3 12q1 5 6 6m6 0q5-1 6-6 M9 18a3 3 0 1 0 6 0a3 3 0 1 0-6 0"],["visor","\u6D17\u8111\u76EE\u955C \xB7 \u65E0\u53E3\u90E8\u88C5\u7F6E","M2 7q10-3 20 0v6q-1 5-6 3l-4-2-4 2q-5 2-6-3z M6 10h6m2 0h4","Open"],["collar","\u6807\u8BC6\u9879\u5708","M3 6q9 4 18 0v6q-9 4-18 0z M12 14v2 M9 18a3 3 0 1 0 6 0a3 3 0 1 0-6 0"]]],["\u5934\u9970",[["ears","\u62DF\u771F\u732B\u8033","M3 19 4 4l6 6h4l6-6 1 15 M7 14l-1-4 3 3m6 0 3-3-1 4","cat"],["ears","\u72AC\u8033","M8 8q4-3 8 0M9 6Q6 2 3 10t2 10q3-1 4-14zm6 0q3-4 6 4t-2 10q-3-1-4-14z","dog"],["ears","\u72D0\u8033","M4 19Q0 12 3 2l8 10h2l8-10q3 10-1 17M7 16l-2-6m12 6 2-6","fox"],["flower","\u7D2B\u6676\u5934\u82B1","M12 10Q6 3 12 1Q18 3 12 10 M14 11Q19 3 23 9Q22 15 14 11 M13 14Q23 15 18 22Q12 22 13 14 M11 14Q12 22 6 22Q1 15 11 14 M10 11Q2 15 1 9Q5 3 10 11 M10 12a2 2 0 1 0 4 0a2 2 0 1 0-4 0"]]],["\u5C3E\u9970",[["tail","\u732B\u5C3E\u5DF4","M4 18Q18 22 16 10Q14 1 20 3M4 21Q22 25 19 10L19 7Q22 7 20 3","cat"],["tail","\u72D7\u5C3E\u5DF4","M3 17q6 1 8-8t9-5q5 7-2 10-4 0-2-5Q12 23 3 20Z","dog"],["tail","\u72D0\u72F8\u5C3E\u5DF4","M3 20Q2 9 11 8Q19 7 21 2Q23 19 3 20ZM13 8l-2 4 4-1-1 4 4-1","fox"]]]],Mu=Math.PI/2,to=i=>Math.atan2(Math.sin(i),Math.cos(i));function zg(i,e,t){let n=Array.from(i("fitViews").children);new ResizeObserver(()=>{i("fitting").hidden||i("hud").style.setProperty("--kit-size",i("fitting").offsetHeight+"px")}).observe(i("fitting"));function r(f,d,p=0){f.kitAngle=to(d),f.kitFrame=p,f.kitClose=!!p}function o(f){let d=e(),p=+f.dataset.frame||0;d.waiting?.[1]==="fitting"&&(r(d,p===3?Math.PI+.46:p?0:Mu*Number(f.dataset.turn),p),t(),h(d))}for(let f of n)f.onclick=()=>{f.blur(),o(f)};let a=[],l=(f,[d,,,p])=>d==="visor"?!!f.keepVisor&&!!f.visorOpen==!!p:p?f.kit[d]===p:!!f.kit[d];function c(f){let d=e();if(d.waiting?.[1]!=="fitting")return;let[p,,,x]=f;p==="visor"?(d.keepVisor=!l(d,f),d.visorOpen=d.keepVisor&&x==="Open"):p==="detail"?r(d,d.kitAngle||0,d.kitClose?0:1):p==="reset"?(d.keepVisor=!1,d.visorOpen=!1,r(d,0),d.kit={collar:!1,flower:!1,ears:"",tail:""}):d.kit[p]=x?l(d,f)?"":x:!d.kit[p],p==="tail"?r(d,0):p==="collar"?r(d,0,2):(p==="ears"||p==="visor"||p==="flower")&&r(d,0,1),t(),h(d)}function h(f){for(let d of n){let p=f.kitFrame||(f.kitClose?1:0),x=p?+d.dataset.frame===p:Math.abs(to((f.kitAngle||0)-Mu*Number(d.dataset.turn)))<.09;d.setAttribute("aria-pressed",String(x))}i("detail").textContent=f.kitClose?"\u5168\u8EAB":"\u8FD1\u770B";for(let[d,p]of a)d.setAttribute("aria-pressed",String(l(f,p)))}for(let[f,d]of Fb){let p=document.createElement("div");p.dataset.group=f;for(let x of d){let[g,m,v,_]=x,y=document.createElement("button");y.dataset.part=g+(_||"");let b=g==="visor"?_?"X":"1":String(a.length);y.dataset.shortcut=b,y.title=m+" ("+b+")",y.setAttribute("aria-label",m),y.setAttribute("aria-keyshortcuts",b);let w=g==="visor"?"\u6D17\u8111\u76EE\u955C<small>"+m.split(" \xB7 ")[1]+"</small>":m;y.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+v+'"/></svg><span>'+w+"</span>",y.onclick=()=>{y.blur(),c(x)},a.push([y,x]),p.append(y)}i("kitOptions").append(p)}i("detail").onclick=()=>{i("detail").blur(),c(["detail"])},i("removeAll").onclick=()=>{i("removeAll").blur(),c(["reset"])};let u;return{draw(f){f&&(i("fitting").hidden||u!==e())&&h(u=e()),f||(u=null),i("fitting").hidden=i("fitViews").hidden=!f},spin(f){let d=e();d.waiting?.[1]==="fitting"&&(d.kitAngle=to((d.kitAngle||0)+f),h(d))},key(f){let d=f==="KeyX"?"X":/^Digit([1-9])$/.exec(f)?.[1];if(["KeyA","KeyD","ArrowLeft","ArrowRight","KeyR"].includes(f)){let p=e(),x=f==="KeyA"||f==="ArrowLeft"?-1:1;r(p,f==="KeyR"?0:Mu*(Math.round((p.kitAngle||0)/Mu)+x),f==="KeyR"?0:p.kitFrame||0),t(),h(p)}else if(d)c(a.find(([p])=>p.dataset.shortcut===d)[1]);else if(f==="KeyQ")c(["detail"]);else if(f==="Digit0")c(["reset"]);else return!1;return!0}}}var no=P,Os=Ct(15645300,.71,.23),lp=Ct(2560814,.23,.37),Ob=new nn({vertexColors:!0,roughness:.8,side:rn}),Hg=3547711,Gg=16772319,Bb=14842166,kb=10311994,Vc=Ct(2695487,.64,.29),cp=Ct(9537461,.66,.23),Vg=Ct(8735382,.41,.3),ar=(i,e,t)=>new We(i).lerp(new We(e),t),Su=i=>Math.pow(Math.max(0,Math.sin(i*oe)),.55),hp=i=>new bs(i.map(e=>new no(...e))),or=(i,e,t,n,s=!1)=>Kt(i,new dt(new kr(new bs(e.map(r=>new no(...r)),s),40,t,8,s),n));function Hc(i,e,t,n,s,{cup:r=0,rings:o=24,sides:a=28}={}){let l=hp(e),c=[],h=[],u=[],{tangents:f}=l.computeFrenetFrames(o,!1);for(let p=0;p<=o;p++){let x=p/o,g=l.getPointAt(x),m=f[p],v=new no(m.y,-m.x,0).normalize(),_=new no().crossVectors(v,m).normalize();for(let y=0;y<a;y++){let b=y*2*oe/a,w=Math.cos(b),A=Math.sin(b),T=r*Math.max(0,A)**5,S=g.clone().addScaledVector(v,t(x)*w).addScaledVector(_,n(x)*(A-T)),M=new We(s(x,b)).multiplyScalar(.84+.13*A+.06*Math.cos(3*b+x*.7));if(c.push(...S.toArray()),h.push(...M.toArray()),!p)continue;let L=(p-1)*a+y,O=(p-1)*a+(y+1)%a;u.push(L,L+a,O,O,L+a,O+a)}}let d=new Pt;return d.setAttribute("position",new ft(c,3)),d.setAttribute("color",new ft(h,3)),d.setIndex(u),d.computeVertexNormals(),Kt(i,new dt(d,Ob))}function da(i,e,t,n,s,r){return Hc(i,e,o=>t*Su(o)*(1.3-.83*o),o=>n*Su(o)*(1.2-.68*o),o=>ar(s,r,o),{rings:11,sides:10})}function zb(i,e){let t=e?.21:.156,n=Z(i,e?.08:.082,1.567,.008,-.19);n.rotation.z=e?-.255:-.219;let s=[[0,-.022,-.019],[.002,.045,.009],[.011,t*.61,.011],[.024,t*.88,-.001],[.031,t,-.015]],r=h=>(e?.063:.065)*Math.pow(1-h,.81)*(.75+.62*Math.sin(oe*h**.71)),o=e?Bb:Hg;Hc(n,s,r,h=>r(h)*.67,(h,u)=>e&&h>.764+.032*Math.cos(5*u)?ar(5383222,2365226,h):h>.92?e?2626345:2430761:ar(e?9973544:2364975,e?16755279:6111591,.4+.28*Math.sin(u)+.22*h),{cup:.62,rings:34,sides:36});let l=[[0,.013,.022],[.004,.048,.032],[.013,t*.56,.031],[.026,t*.885,.005]],c=h=>.047*(1-h)**.92*(.87+.32*Math.sin(h*oe));Hc(n,l,c,h=>c(h)*.324,(h,u)=>ar(9452128,e?16765876:16759509,.35+.62*Math.pow(Math.cos(u),2)+.13*h),{cup:.73});for(let h of[-1,1])da(n,[[h*.034,.012,.015],[h*.046,.052,.037],[.007+h*.027,t*.58,.031],[.026,t*.888,.002]],.009,.008,o,e?16764050:9855367),da(n,[[h*.037,.048,.007],[h*.053,.021,.023],[h*.062,-.002,.013]],.014,.013,o,e?16768929:6046310);for(let h=-2;h<=2;h++){let u=h*.014;da(n,[[u*.6,-.008,.012],[u,.025,.041],[u*.82+.008,.044,.046],[u*1.17+.007,t*(.52-.105*Math.abs(h))+.006*(h%2),.037]],.021,.01,e?16759690:13209004,Gg)}}function Vb(i){Hc(i,[[.065,1.583,-.011],[.112,1.608,.006],[.151,1.57,.033],[.157,1.494,.061],[.177,1.437,.045],[.167,1.406,.024]],n=>.049*Su(n)*(.88+.16*n+.18*Math.sin(n*oe*3)),n=>.032*Su(n),(n,s)=>n>.765+.035*Math.sin(4*s)?5056832:ar(16100709,kb,.12+.94*n),{rings:36});for(let n=-1;n<=1;n++){let s=n*.023;da(i,[[.143+s,1.56,.04],[.156+s,1.519,.083],[.168+s,1.472,.077],[.176+s*.82,1.411+.014*Math.abs(n),.043]],.023,.012,n===0?14258520:11102275,5318459)}da(i,[[.144,1.494,.057],[.147,1.443,.06],[.151,1.423,.035]],.012,.01,15110241,16768690),or(i,[[.154,1.59,.058],[.14,1.575,.074],[.147,1.565,.073]],.002,Os),I(i,.139,1.574,.075,.009,.009,.004,Os,.001).rotation.z=oe/4}function bu(i,e,t,n,s,r){let o=new Go(e.map(([l,c])=>new me(l,c))),a=new hc(o,{depth:n,bevelThickness:r,bevelSize:r,bevelSegments:3});return Kt(i,new dt(a,s),0,0,t)}function Hb(i,e){let t=Z(i,.091,1.592,.016,-.19);t.rotation.z=-.16;let n=[[-.058,.019],[-.051,.044],[.014,.123],[.025,.129],[.033,.124],[.059,.045],[.059,.014],[.045,.004],[-.044,.005]],s=(o,a)=>n.map(([l,c])=>[l*o,.052+(c-.052)*o,a]);bu(t,n,-.022,.036,Vc,.004),bu(t,s(.88),.016,.003,cp,.0017),bu(t,s(.77),.021,.003,lp,.001),or(t,s(.861,.024),.0038,rt,!0),or(t,s(.94,-.021),.002,Ze,!0),I(t,.002,.01,.001,.136,.026,.059,Vc,.008),I(t,-.004,.009,.031,.076,.006,.002,Ze);for(let o of[-1,1])we(t,o*.052,.009,.032,.006,.006,cp,12).rotation.x=oe/2,I(t,o*.052,.009,.035,.006,.001,.001,lp);for(let o=-3;o<=3;o++){let a=I(t,.007+o*.008,.044,.026,.004,.02,.003,o%2?rt:Ze);e.push({bar:a,j:o})}let r=Z(i,.129,1.536,.017,1.05);we(r,0,0,0,.038,.03,Vc,24).rotation.x=oe/2,Je(r,0,0,.017,.031,.004,cp),Je(r,0,0,.021,.021,.0025,rt),I(r,0,0,.022,.019,.019,.004,Ze,.001).rotation.z=oe/4,or(i,[[.124,1.54,.012],[.129,1.58,.026],[.109,1.608,.02]],.011,Vc),or(i,[[.124,1.54,.023],[.129,1.58,.037],[.109,1.608,.031]],.0018,Ze)}function Gb(i,e,t){let n=Z(i);if(e==="neon"){let s=[[-.126,1.557,.019],[-.095,1.625,.004],[0,1.658,-.007],[.095,1.625,.004],[.126,1.557,.019]];or(n,s,.009,Vc),or(n,s.map(([r,o,a])=>[r,o+.008,a]),.0025,Ze)}for(let s of[-1,1]){let r=Z(n);r.scale.x=s,e==="neon"?Hb(r,t):e==="dog"?Vb(r):zb(r,e==="fox")}return n}function Wb(i,e){let t=e==="fox",n=e==="cat",s=n?[[0,0,0],[-.029,-.078,-.104],[-.174,-.227,-.158],[-.372,-.25,-.167],[-.46,-.075,-.143],[-.412,.17,-.098],[-.338,.202,-.087],[-.3,.177,-.092]]:t?[[0,0,0],[-.07,-.127,-.107],[-.248,-.181,-.152],[-.386,-.093,-.171],[-.415,.118,-.14],[-.39,.285,-.08],[-.312,.393,-.04]]:[[0,0,0],[-.061,-.069,-.104],[-.226,-.093,-.153],[-.371,-.012,-.132],[-.392,.143,-.094],[-.294,.217,-.057],[-.227,.142,-.056],[-.28,.086,-.05]];s.unshift([0,.011,.098]);let r=c=>n?.024*(.92+.16*c)*Math.min(1,Math.sqrt((1-c)*26)):t?.026*(1-c)+.117*Math.sin(c*oe)**.93:.023*(1-c)+.057*Math.sin(c*oe)**.51,o=(c,h)=>c>(t?.715:n?.902:.846)+.026*Math.sin(h*5+3*c)?ar(16764591,Gg,.65+.32*Math.cos(4*h)):n?c>.58&&Math.cos(c*78)>.57?10449306:ar(Hg,6439784,c):ar(t?11744805:6566711,t?16752955:14058575,.58+.28*Math.sin(h*3+c*8)+.1*Math.sin(h));if(Hc(i,s,r,c=>r(c)*.89,o,{rings:78,sides:34}),n){let c=hp(s);for(let h of[.795,.819]){let u=Je(i,0,0,0,.025,.0028,Os);u.position.copy(c.getPointAt(h)),u.quaternion.setFromUnitVectors(new no(0,0,1),c.getTangentAt(h))}return}let a=hp(s),l=t?11:8;for(let c of t?[.24,.41,.552,.72]:[.23,.45,.64])for(let h=0;h<l;h++){let u=2*oe*(h/l+c*1.57),f=t?.046:.024,d=(g,m)=>{let v=a.getTangentAt(g),_=new no(v.y,-v.x,0).normalize(),y=new no().crossVectors(_,v).normalize();return a.getPointAt(g).addScaledVector(_,Math.cos(u)*(r(g)+m)).addScaledVector(y,Math.sin(u)*(.89*r(g)+m)).toArray()},p=Math.min(.998,c+(t?.214:.186)+.038*Math.sin(h*5.35)),x=c>.7||!t&&c>.6;da(i,[d(c,-f*.6),d(c+.075,-f*.25),d(p-.046,f*.15),d(p,f*.44)],f,f*.47,x?16768708:o(c,u),x?16776171:o(p-.05,u+.36))}}function Xb(i){let e=Z(i,0,1.331,.007),t=we(e,0,0,0,.054,.029,lp,64);t.scale.z=.049;for(let o of[-.014,.014]){let a=Je(e,0,o,0,.054,.00185,Os,!0);a.scale.y=.91}for(let o=-5;o<=5;o++){let a=o*.31;I(e,.054*Math.sin(a),0,.049*Math.cos(a),.006,.006,.003,o%2?Os:Vg,9e-4,a).rotation.z=oe/4}let n=Z(e,0,0,.052);I(n,0,0,0,.024,.024,.007,Os,.002).rotation.z=oe/4,Kt(n,new dt(new Or(.014),Vg),0,0,.005);for(let o of[-1,1])or(e,[[o*.043,-.006,.032],[o*.041,-.022,.049],[o*.029,-.029,.059]],.00155,Os),Je(e,o*.029,-.029,.06,.005,.0015,Os);let s=Z(e,0,-.039,.062);s.rotation.x=-.116,bu(s,[[-.04,.011],[-.036,.015],[.036,.015],[.04,.011],[.04,-.01],[0,-.019],[-.04,-.01]],-.004,.005,Os,.001);let r=un(512,146,(o,a,l)=>{o.fillStyle="#271333",o.fillRect(0,0,a,l),o.strokeStyle="#cd93bd",o.lineWidth=4,o.strokeRect(6,6,a-12,l-12),o.fillStyle="#ffeab0",o.textAlign="center",o.font="bold 86px Consolas,monospace",o.fillText("DLF-9574",a/2,103)});return Ot(s,0,.001,.0023,.076,.022,bn(r)),mt(e),{g:e,map:r}}function Wg(i){let e=Z(i.joint.Head,0,-1.352,-.01),t=Z(i.joint.Spine,0,-1.026,0),n=Z(i.joint.Hips,0,.05,-.112),s=Z(n),r=[],o=Xb(t),a=["cat","dog","fox","neon"].map(c=>[c,Gb(e,c,r)]),l=["cat","dog","fox"].map(c=>{let h=Z(s);return Wb(h,c),[c,h]});for(let c of[e,t,n])c.traverse(h=>{h.isMesh&&h.layers.set(1)});return(c,h,u,f,d)=>{let p=!!c&&h>=707;if(i.joint.Lily.visible=!p||c.flower!==!1,e.visible=p&&!!c.ears,t.visible=p&&!!c.collar,n.visible=p&&!!c.tail,!p)return;o.map.repeat.x=d?1:-1,o.map.offset.x=d?0:1;let x=f||h>725&&h<911,g=D(h,726,731)*(1-D(h,908,911));for(let[m,v]of a)v.visible=c.ears===m;for(let[m,v]of l)v.visible=c.tail===m;for(let{bar:m,j:v}of r){let _=(.033+.004*v-.003*Math.abs(v))*(f?.8:.68+.31*Math.cos(5.7*u+.84*v));m.scale.y=_,m.position.y=.036+_/2}s.rotation.z=x?0:.048*Math.sin((c.tail==="dog"?3.4:1.75)*u),s.rotation.y=x?0:.088*Math.sin(1.57*u),s.scale.set(1-.062*g,1,1-.13*g)}}function up(i,e,t){let n=Z(i,e,0,t,oe);we(n,0,.138,0,.23,.27,vt),Je(n,0,.243,0,.22,.015,Ze,!0),I(n,0,.309,-.07,.75,.174,.512,qt,.076),I(n,0,.383,0,.497,.088,.512,at,.044),I(n,0,.376,.255,.42,.007,.003,Ye),I(n,0,.863,-.25,.67,1.06,.181,qt,.067),I(n,0,.896,-.195,.539,.928,.16,Xe,.071);for(let s of[-1,1])I(n,s*.338,.471,.025,.101,.465,.686,qt,.044),I(n,s*.246,.417,.014,.072,.066,.421,Xe,.031),I(n,s*.338,.704,.069,.091,.026,.522,Ye,.009),I(n,s*.278,.998,-.122,.011,.67,.019,Ze);rs(n,0,.008,0,1.95,1.47)}function Xg(i,e){let t=Z(i),n=Z(t);ua(n,10,12,-.24,1,Ct(3163484,.42,.25)),I(n,0,3.71,0,10,.18,12,Xe);for(let l of[-1,1]){I(n,l*4.91,1.8,0,.256,3.59,12,vt);for(let c of[-5,-3,-1,1,3,5])I(n,l*4.738,1.793,c,.1,3.42,1.955,at),I(n,l*4.66,1.534,c-1,.056,2.889,.026,l<0?rt:Ze);for(let c of[1,3,5])I(n,l*1.98,3.49,c,2.88,.19,.3,Ye,.04),I(n,l*1.98,3.38,c,2.63,.025,.21,Pn);I(n,l*.73,.012,2.786,.026,.009,5.47,Ze),I(n,l*4.61,.14,0,.14,.263,11,Ye)}I(n,0,1.76,5.23,9.89,3.6,.113,vt),I(n,0,1.76,-5.336,9.89,3.6,.121,vt),I(n,0,3.2,.005,9.88,.8,.45,Xe),Ht(n,0,3.21,.234,2.957,"\u4EBA \u5076 \u7F8E \u5BB9 \u5B9E \u9A8C \u5BA4","D O L L I F Y    /    B E A U T Y    L A B");for(let l=-1;l<=1;l++){let c=l*3.14,h=Z(n,c,0,0);for(let u of[-1,1])I(h,u*1.417,1.42,-2.5,.196,2.91,5.33,at),I(h,u*1.398,1.396,.168,.191,2.847,.15,Ye,.036),I(h,u*1.398,1.387,.252,.037,2.47,.029,l?rt:Ze);if(I(h,0,2.77,-2.46,3.01,.16,5.06,Xe),I(h,0,2.675,-1.96,.17,.03,3.37,Pn),I(h,0,1.38,-4.71,2.835,2.76,.18,Xe),l||(eo(h,e,0,1.248,-3.64,0,2.208,2.238),I(h,0,1.383,-4.18,2.66,2.76,.86,vt)),up(h,0,-1.681),I(h,0,2.461,.063,1.22,.289,.129,Xe,.035),Ht(h,0,2.46,.135,1.086,"0"+(l+2)+"  /  "+(l?"\u4F7F\u7528\u4E2D":"\u7A7A   \u4F4D"),l?"OCCUPIED":"AVAILABLE",l?"#ff82ad":"#73fcff","#101626",57),l){let u=Ns(2767699,.72);I(h,0,1.26,.007,2.596,2.54,.052,u);for(let f=-4;f<5;f++)I(h,.27*f,1.19,.045,.01,2.36,.017,vt)}else Je(h,0,.015,-1.68,.708,.012,Ze,!0),I(h,.644,.599,-1.58,.157,1.166,.17,at,.04),I(h,.644,1.144,-1.58,.277,.212,.23,Xe,.029),we(h,.644,1.146,-1.452,.068,.035,rt).rotation.x=oe/2,Et(h,.644,1.146,-1.406,Ti,.76,.67,.65)}for(let l=0;l<3;l++)for(let c of[-1,1])I(n,.119*c,.014,.36+l*.477,.304,.014,.064,Ze,0,.54*c);let s=Z(n,3.942,0,2.42,-oe/2);I(s,0,.469,0,2.23,.94,1.027,at,.044),I(s,0,.957,0,2.36,.102,1.11,gn,.026),I(s,0,.868,.531,2.12,.025,.026,rt),I(s,0,1.343,0,.08,.71,.12,Ye),I(s,0,1.58,0,1.24,.74,.16,Xe,.046),Ht(s,0,1.68,.083,1.068,"\u4ECA\u65E5\u5DF2\u6253\u5361","CHECKED IN  \u2022  2 PT"),Ht(s,0,1.421,.083,.94,"\u5019\u8865\u5165\u804C   /   0 of 6","#   STAFF   ID    019","#ffc3d9");let r=Z(n,-4.635,1.738,2.75,oe/2);I(r,0,0,-.04,3.32,1.35,.08,Xe,.033),Ht(r,0,0,.009,2.85,"DOLLIFY    /    02","BEAUTY LAB    \xB7    RECEPTION","#f3e6dd","#101926");for(let l of[-.57,.57])I(r,0,l,.006,3.14,.012,.012,rt);let o=Dg(t,n);mt(n);let a=$n(t,370,[2.98,2.72,3.33],16755920,.386);return a.position.set(0,1.22,-2.718),$t(t,1.03,2.17,-1.547,Fi,3.75,4.28),$t(t,-2.306,2.23,1.316,Ti,4.87,4.47),{root:t,update(l,c){o(l,c),a.visible=l>57&&l<176,a.rotation.y=.11*c,a.material.opacity=.313*D(l,57,66)*(1-D(l,167,177))}}}function qg(i){let e=Z(i),t=Z(e);ua(t,10,10,0,1,at),I(t,0,3,0,10,.2,10,Xe);for(let c=0;c<8;c++){let h=Z(t,0,0,0,c*oe/4);I(h,0,1.5,-3.28,2.769,3.06,.217,sr),I(h,0,1.587,-3.086,2.472,1.694,.269,vt,.069),I(h,0,1.593,-2.91,2.217,1.445,.108,at,.024),Ot(h,0,2.283,-2.847,2.18,.078,Oi);for(let u of[-1,1])I(h,u*1.058,1.556,-2.843,.021,1.257,.021,Ze),we(h,u*1.19,1.47,-2.65,.076,3.027,Ye);for(let u=0;u<8;u++)I(h,0,1.043+u*.142,-2.795,1.906,.037,.066,Xe);I(h,0,1.55,-2.69,.222,2.7,.19,vt),Ht(h,0,2.27,-2.61,1.42,c?"WASH    /    0"+c:"\u6E05 \u6D17 \u5DE5 \u5E8F","A.M.A.S.    DECONTAMINATION"),I(h,0,.63,-2.285,2.571,.08,.108,Mt,.038),I(h,0,2.72,-2.77,1.426,.064,.123,Pn),Et(h,0,2.68,-2.67,Fi,2.18,.78,.33),I(h,0,1.42,-1.246,1.006,2.963,.026,Ns(2719381,.058)),we(h,.515,1.431,-1.236,.02,2.88,gn,10)}mt(t);let n=Z(e);for(let[c,h]of[[1,vt],[.932,Ze],[1.14,Ye]])Je(n,0,0,0,c,c===1?.076:.02,h,!0);for(let c=0;c<16;c++)I(Z(n,0,0,0,c*oe/8),0,0,.887,.237,.059,.11,c%4?Ze:rt);let s=we(e,0,0,0,1.23,2.67,Ns(2387603,.36),44),r=Z(e);for(let c=0;c<5;c++)Je(r,0,0,0,.19+.241*c,.004,Ns(10087935,.42),!0);let o=$t(e,.773,.22,-.52,5492735,2,2.79),a=$n(r,220,[1.71,.047,1.71],10089471,.073),l=$n(e,388,[1.78,2.65,1.78],Fi,.057);return $t(e,-.7,2.291,-.96,Fi,3.194,3.28),$t(e,.5,.413,1.5,Ti,1.45,3.13),{root:e,update(c,h){let u=D(c,190,203)-D(c,234,252);s.position.y=-1.34+2.33*u+.015*Math.sin(3*h),l.visible=u>.04,r.visible=u>.02,r.position.y=s.position.y+1.344,r.scale.setScalar(.965+.048*Math.sin(h*3.5)),a.rotation.y=h*.42,o.position.y=n.position.y,o.intensity=1.37+u*2.4,l.position.y=s.position.y+h%2*.388,l.rotation.y=h*.22,n.rotation.y=h*.8,n.position.y=2.72-D(c,188,194)*(.41+1.832*(.5-.5*Math.cos(h*1.49)))*(1-D(c,235,253))}}}function Yg(i){let e=Z(i),t=Z(e);ua(t,8,12,0,2,sr);for(let c of[-1,1]){I(t,c*2.66,1.931,0,.307,4,12,Xe);for(let h of[.17,2.6])I(t,c*2.41,h,0,.064,.017,12,on);for(let h=-5;h<6;h+=2)I(t,c*2.363,1.387,h,.248,2.306,1.49,at),I(t,c*2.123,1.8,h,.074,.106,.132,h<2?hi:rt)}I(t,0,1.741,-5.8,5.33,3.6,.211,at);for(let c=-2;c<=2;c++)I(t,c*.943,1.735,-5.626,.62,2.554,.11,Xe);for(let c=-2;c<=2;c++)I(t,c*.943,2.26,-5.553,.02,.06,.047,c%2?hi:rt);for(let c of[.09,.27,3.2])I(t,0,c,-5.521,4.36,.019,.056,on);for(let c of[-1,1]){for(let h=0;h<5;h++){let u=Z(t,c*1.973,1.263,4-h*2,-c*oe/2);I(u,0,0,0,1.326,2.087,.503,Xe,.04);for(let f of[-1,1])I(u,f*.62,0,.266,.081,2.029,.111,h%2?Mt:13140130,.02),I(u,f*.57,0,.303,.014,1.982,.011,h%2?on:rt),I(u,0,f*.994,.277,1.275,.078,.066,Ye),I(u,f*.62,0,.14,.019,1.908,.02,on);I(u,0,0,.254,1.132,1.918,.019,7619426),Ht(u,0,.293,.277,1.01,"DLF \u2013 "+(9560+5*(c+1)+h),"IN TRANSIT","#ffe3cf","#1e1323");for(let f=0;f<7;f++)I(u,0,-.678+.065*f,.277,.869,.024,.022,vt);Ht(u,0,.701,.278,.625,"\u2191\u3000 \u2191\u3000 \u2191","","#fbd8e9",null,123)}for(let h=0;h<20;h++)I(t,c*.939,.017,4.85-h*.511,.105,.025,.149,Mt)}I(t,0,.024,0,1.592,.044,12,at);let n=Z(e);for(let c of[-1,1])for(let h=0;h<28;h++)I(n,c*.774,.051,6-h*.48,.039,.009,.223,on);mt(n);let s=Z(e);s.name="GalleryExit";let r=$t(s,.77,1.316,-.92,4390829,.249,1.5);I(s,.78,1.227,-1.191,.296,.352,.215,Xe,.021);let o=I(s,.78,1.227,-1.053,.195,.195,.073,hi,.022);Et(s,.78,1.227,-.98,2097029,.676,.716,.63),Ht(s,.78,1.489,-1.09,.59,"\u5C55 \u5385  /  OUT","","#81f7af","#132734",74);let a=Z(e),l=ap(a);l.pack.rotation.y=oe,l.pack.position.y=-.09,l.update(763);for(let c of[-1,1])$t(e,c*1.044,2.42,-1.97,16757974,2.35,4.8);return mt(t),{storage:e,frame:a,exit:s,update(c,h,u){s.visible=u,n.position.z=h*.45%.48,r.intensity=c>901?.78+.39*Math.sin(h*4):.037,o.position.z=-1.053-.045*(D(c,906,906.26)-D(c,906.26,906.68))}}}var ma=Ct(1054253,.28,.35),io=Ct(2696259,.41,.36),Qt=Ct(15251073,.72,.23),wu=Ct(5447490,.11,.68),cr=xn(16039559),ki=xn(16772039),qb=xn(14543103);function Yb(){return bn(un(2048,768,(i,e,t)=>{let n=9574,s=()=>(n=n*16807%2147483647)/2147483647,r=i.createLinearGradient(0,0,0,t);for(let[o,a]of[[0,"#09112f"],[.32,"#242b60"],[.64,"#795682"],[.8,"#e78a91"],[1,"#372443"]])r.addColorStop(o,a);i.fillStyle=r,i.fillRect(0,0,e,t);for(let o=0;o<900;o++){let a=s()*e,l=s()*t*.7;i.fillStyle="rgba(230,237,255,"+(.18+s()*.75)+")",i.beginPath(),i.arc(a,l,.41+s()*1.38,0,oe*2),i.fill(),o%29===1&&(i.fillRect(a-.65,l-4,.95,8),i.fillRect(a-4,l-.55,8,.85))}for(let o=0;o<3;o++)for(let a=0;a<e;){let l=17+s()*56,c=t*(.38+.147*o+s()*.315),h=["#4a3c64","#282a52","#131c39"][o];i.fillStyle=h,i.fillRect(a,c,l,t-c),s()<.39&&(i.fillRect(a+l*.2,c-9,l*.6,10),i.fillRect(a+l*.54,c-42,1.2,35));for(let u=c+7;u<t;u+=10)for(let f=4;f<l-5;f+=8)s()<.49&&(i.fillStyle=s()<.65?"#ffce99a9":"#a3bdffc4",i.fillRect(a+f,u,4.6,3));a+=l+s()*8}}))}function Kg(i,e,t,n){for(let[s,r,o]of[[.051,.044,ma],[.05,.017,Qt],[0,.009,n]]){Us(i,new Br(e+s,r,7,48,oe),o,0,t,-s);for(let a of[-1,1])we(i,a*(e+s),t/2,-s,r,t,o,10)}}function pa(i,e,t,n,s,r){let o=Us(i,new Or(s,0),r,e,t,n);return o.scale.set(.49,1,.49),o}function Kb(){return un(1024,1024,(i,e,t)=>{let n=i.createRadialGradient(512,512,10,512,512,708);n.addColorStop(0,"#52425a"),n.addColorStop(.47,"#282a46"),n.addColorStop(1,"#12152a"),i.fillStyle=n,i.fillRect(0,0,e,t),i.translate(e/2,t/2);for(let s of[86,97,143,145,292,300,410,494])i.beginPath(),i.arc(0,0,s,0,2*oe),i.strokeStyle="#c4986b",i.lineWidth=s===292?2:1,i.stroke();for(let s=0;s<32;s++){i.rotate(oe/16),i.strokeStyle="#ceb0907a",i.lineWidth=.85,i.beginPath(),i.moveTo(0,97),i.quadraticCurveTo(-41,184,0,291),i.quadraticCurveTo(41,184,0,97),i.stroke(),i.fillStyle="#cda984b2",i.beginPath();for(let[r,o]of[[0,294],[-4,321],[0,385],[4,321]])i.lineTo(r,o);i.fill(),i.fillStyle="#ffffff13",i.fillRect(0,300,1,480)}})}function Zg(i){return bn(un(1024,300,(e,t,n)=>{let s=i?"#90e6d5":"#ffdcad";e.fillStyle="#12162d",e.fillRect(0,0,t,n),e.strokeStyle=s,e.lineWidth=3,e.strokeRect(8,8,t-16,n-16),e.fillStyle=s,e.font="600 36px Consolas,monospace",e.fillText("DLF   /   "+os,50,69),e.textAlign="right",e.font="bold 56px Georgia,serif",e.fillText("\xA5 2,559,580",t-51,86),e.textAlign="left",e.font='bold 86px "SimSun",serif',e.fillText("\u51B7 \u73DE",48,174),e.fillRect(49,202,922,2),Fs(e,371,114,593,59),e.textAlign="center",e.font='bold 39px "Microsoft YaHei",sans-serif',e.fillText(i?"\u56DE\u6536\u7533\u8BF7\u4E2D   \xB7   \u518D\u6B21\u89E6\u78B0\u53D6\u6D88":"\u661F \u6708 \u9650 \u5B9A     /     AMETHYST",512,261)}))}function jg(i){let e=Z(i),t=Z(e),n=Z(e),s=Yb(),r=new nn({map:Kb(),metalness:.13,roughness:.65});Ot(t,0,0,0,13.2,13.2,r).rotation.x=-oe/2,I(t,0,5.41,0,13.2,.18,13.2,ma);for(let _ of[-1,0,1,2]){let y=Z(t,0,0,0,_*oe/2);Ot(y,0,2.71,-6.37,13.12,5.44,s);for(let b of[.08,.45,4.86,5.21])I(y,0,b,-6.13,13,.16,.19,io),I(y,0,b+.086,-6.015,13,.016,.034,cr);I(y,0,.26,-6.146,13,.434,.194,ma);for(let b=-2;b<=2;b++){let w=Z(y,b*2.48,0,-6);Kg(w,1.12,3.39,Qt);for(let A of[-1,1]){let T=A*1.203;we(w,T,2.51,0,.121,5.07,io,16);for(let S of[.6,3.41,4.72])we(w,T,S,0,.149,.063,Qt,16);I(w,T,2.05,.125,.018,2.4,.018,cr)}we(w,0,4.38,0,.006,.935,Qt,8),pa(w,0,3.81,0,.113,ki)}}let o=bn(un(128,384,(_,y,b)=>{let w=_.createRadialGradient(y/2,0,0,y/2,0,y/2);w.addColorStop(0,"#ffe1b794"),w.addColorStop(1,"#d4a4af00"),_.scale(1,5.9),_.fillStyle=w,_.fillRect(0,0,y,b)}),!0);o.blending=In;for(let _ of[-4.7,-2.25,0,2.25,4.7])Ot(t,_,.008,-2.9,2.15,4.9,o).rotation.x=-oe/2;((_,y,b,w)=>{for(let[A,T,S,M]of[[1,.32,.61,ma],[.98,.64,.033,cr],[.935,.795,.3,io],[.91,.968,.04,Qt],[.88,.994,.026,wu]])we(t,_,y*T,b,w*A,S*y,M,64);Je(t,_,y+.002,b,w*.837,.009,ki,!0),rs(t,_,y+.01,b,1.2,.79),Et(n,_,y+.02,b,14722684,1.427,.126,.15)})(0,.18,1.16,.988);let l=Z(t,0,0,3.12,oe);I(l,0,2.55,-.82,5.48,5.3,.26,ma);for(let _=-25;_<=25;_++){let y=_/25;we(l,2.57*y,2.62,-.534+.689*y*y,.074,5.25,_%5?io:wu,14)}for(let _ of[-1,1])for(let y=0;y<10;y++){let b=Z(l,_*.79,1.18,-.008);b.rotation.z=-_*(.066+y*.071),I(b,0,1.026,0,.01,2.13,.011,y%3?Qt:cr),pa(b,0,2.18,0,.068,y%3?Qt:ki)}for(let[_,y,b]of[[.941,.012,Qt],[.909,.008,cr],[.807,.005,Qt]])Je(l,0,1.399,.072,_,y,b).scale.y=1.252;pa(l,0,2.49,.093,.098,ki);for(let _ of[-1,1]){let y=_*2.11,b=-2.34,w=Z(t,y,0,b,-_*.43),A=Z(w,0,0,.001);A.position.z=-.584,Kg(A,.817,1.835,ki),Je(A,0,1.789,.04,.485,.009,Qt),Je(A,0,1.789,.04,.452,.005,cr);for(let T=-7;T<=7;T++){let S=Z(A,0,1.789,.038);S.rotation.z=T*oe/14,I(S,0,.578,0,.009,.147+Math.abs(T%2)*.087,.007,ki)}for(let T of[-1,1])for(let S=0;S<5;S++){let M=2.56+.144*S;we(A,T*(.876+.062*S),M/2,-.19,.063,M,wu,14)}for(let T of[.16,.243,.402])I(A,0,T,0,1.69,.028,.088,Qt);for(let T=-4;T<=4;T++)we(A,T*.192,.32,0,.01,.54,Qt,8);Kt(n,new Vr(16768970,6.7,4,.47,.7,1.7),y,2.74,b+.45).target=Kt(n,new Ut,y,.31,b),Et(n,y,2.51,b-.19,16763796,1.16,.412,.4);for(let T=0;T<8;T++){let S=Z(t,_*(4.2+T*.164),0,-3.42+.12*T);we(S,0,2.56,0,.138,5.16,T%2?io:wu,12),we(S,0,.983,0,.149,.087,Qt)}}let c=Z(e,0,1.369,-.647);c.scale.set(.761,.761,1);for(let[_,y,b]of[[1.09,.043,ma],[1.11,.012,Qt],[1.055,.019,cr],[1.02,.011,Qt],[1,.007,ki]])Je(c,0,0,0,.689*_,y,b).scale.y=1.254;for(let _ of[-1,1]){I(c,_*.583,-1.142,-.041,.043,1.255,.084,Qt,.02);for(let y=0;y<4;y++){let b=(.86+.107*y)*_,w=.018+.115*Math.cos(y*1.6);we(c,b,1.58+w,0,.0036,2.83,Qt,6),pa(c,b,.071+w,0,.098,y%2?Qt:ki),Et(c,b,.079+w,.04,16768698,.31,.63,.195)}}for(let _=-5;_<=5;_++){let y=Z(c);y.rotation.z=_*.093;let b=.31-.037*Math.abs(_);I(y,0,.936+b*.48,0,.012,b,.01,cr),pa(y,0,.952+b,0,.041,ki)}we(c,0,-1.737,0,.751,.113,io,48),c.updateWorldMatrix(!0,!1);let h={world:c.matrixWorld.clone(),width:1.385,height:1.736,oval:!0},u=Z(e);I(u,0,0,-.026,1.035,.323,.046,Qt,.021);let f=Ot(u,0,0,0,1,.297,Zg(!1)),d=f.material,p=Zg(!0),x=Z(e,0,0,-.602);we(x,0,.46,0,.022,.921,Qt),we(x,0,.046,0,.239,.091,io,48),Je(x,0,.087,0,.212,.012,Qt,!0);for(let _ of[u,x])_.traverse(y=>y.layers.set(3));let g=Z(e,0,0,-1.66);for(let[_,y]of[[1.67,3.46],[1.32,3.61],[.917,3.78]]){Je(g,0,y,0,_,.033,Qt,!0),Je(g,0,y-.04,0,_,.011,ki,!0);for(let b=0;b<30;b++){let w=Z(g,0,y,0,b*oe/15),A=.135+.214*Math.pow(Math.cos(b*oe/5),2);we(w,0,-A/2,_,.0045,A,Qt,6),pa(w,0,-A,_,.075,b%2?ki:qb)}}let m=$n(e,196,[9,4.1,6.7],16765338,.045),v=$t(n,0,2.53,.151,16768447,1.2,3.89);return mt(t),mt(c),mt(g),{hall:e,mirror:h,update(_,y,b,w,A,T){let S=D(_,911,913.48),M=T?0:D(A,.08,1.57);v.intensity=(w?.84:1.53)*S*(1-D(A,1.7,3.76)),m.rotation.y=y*.023,m.position.y=2.04+Math.sin(y*.33)*.075,g.rotation.y=y*.036,c.visible=!b,x.position.set(b?-.991:0,-1.26*M,b?.573:-.187),x.scale.y=b?.85:1,f.material=w?p:d,u.position.set(b?-.975:0,(b?.789:.928)-1.26*M,b?.53:-.146),u.rotation.x=b?-.098:-.264,u.rotation.y=b?oe-.374:0,u.scale.setScalar(b?.727:.51)}}}function Zb(){let e=new Uint8Array(16384);for(let n=0;n<128;n++)for(let s=0;s<128;s++){let r=s/128*2-1,o=n/128*2-1,a=Math.cos(r*11+Math.sin(o*7)*2.1)+Math.sin(o*13+r*7+Math.sin(r*13))+.52*Math.cos(o*28-r*23),l=r*r+o*o;e[n*128+s]=255*(1-D(l,0,.98))**2*(.63+.135*a)}let t=new Lr(e,128,128,jo);return t.magFilter=t.minFilter=An,t.needsUpdate=!0,t}function jb(i,e,t){let s=new _c().copy(new ai(2,2));s.instanceCount=166;let r=(h,u)=>{let f=new Ji(new Float32Array(u*166),u);return s.setAttribute(h,f.setUsage(Ec)),f},o=r("center",3),a=r("shape",4),l=new Rn({transparent:!0,depthWrite:!1,uniforms:{density:{value:t}},vertexShader:`
      attribute vec3 center;
      attribute vec4 shape;
      varying vec2 vUv;
      varying vec2 vFade;
      void main(){
        vec4 p=modelViewMatrix*vec4(center,1.);
        float s=sin(shape.y),c=cos(shape.y);
        p.xy+=mat2(c,-s,s,c)*position.xy*shape.x;
        vUv=uv;
        vFade=vec2(shape.z*smoothstep(.11,.47,-p.z)*mix(.55,1.,smoothstep(1.,1.7,-p.z)),shape.w);
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:`
      uniform sampler2D density;
      varying vec2 vUv,vFade;
      void main(){
        float particle=step(.99,vFade.y);
        float a=mix(texture2D(density,vUv).r,1.-smoothstep(.08,.48,length(vUv-.5)),particle)*vFade.x;
        vec3 tint=mix(vec3(1.,.055,.295),vec3(1.,.34,.68),vFade.y);
        gl_FragColor=vec4(mix(tint,vec3(1.,.82,.91),particle*.85),a);
        #include <colorspace_fragment>
      }`}),c=Kt(i,new dt(s,l));return c.frustumCulled=!1,c.renderOrder=3,(h,u,f,d,p)=>{if(c.visible=f>.001,!!c.visible){for(let x=0;x<166;x++){let g=x>=94,m=x*.618034%1,v=x*.3943%1,_=(m+d*(.53+.19*v)+.19*p)%1,y=e*2.16+d*1.2+_*8.9+m*5.1,b=_*(1-.94*_*p),w=x*2.4+e*y,A=Math.sin(y),T=1-_,S=.011*T+b*(.052+.109*v),M=T*h.x+_*u.x+S*Math.cos(w)+e*b*(.069*A+.092*(1-p)),L=T*h.y+_*u.y+S*Math.sin(w)+b*(.06*Math.cos(y)+.13*(1-p)),O=T*h.z+_*u.z-b*.15*v,z=g?.003+.003*v:.034+.026*T+.235*b,Y=D(_,0,.07)*(1-D(_,.72+.18*p,1))*f;o.setXYZ(x,M,L,O),a.setXYZW(x,z,w,Y*(g?1:.21+.115*T),g?1:.07+.8*_)}o.needsUpdate=a.needsUpdate=!0}}}function Jg(i,e,t){let n=new P,s=new P,r=new P().fromArray(t.joint.Portrait.userData.lipAnchor).sub(new P(0,1.352,.01)),o=Zb(),a=Ct(15250310,.77,.24),l=Ct(qt,.27,.26),c=[-1,1].map(h=>{let u=Z(e,h*.98,.906,-1.396);I(u,0,0,0,.164,.638,.128,Xe,.04);for(let m of[-1,1])we(u,.053*m,0,.069,.018,.53,Ye),we(u,0,.275*m,.041,.092,.066,l),we(u,0,.237*m,.041,.082,.012,a),I(u,0,.16*m,.068,.025,.12,.01,Ze);let f=new bs([[0,-.28,.07],[-.043,-.37,.094],[-.17,-.34,.095],[-.196,-.12,.095],[-.14,-.012,.095]].map(([m,v,_])=>new P(h*m,v,_)));Kt(u,new dt(new kr(f,24,.015,8,!1),Ct(Xe))),I(u,0,0,.095,.198,.208,.147,l,.043);for(let[m,v,_,y]of[[.084,.175,.036,Ye],[.066,.196,.012,a],[.055,.206,.012,Xe],[.031,.214,.01,rt]])we(u,0,0,v,m,_,y).rotation.x=oe/2;for(let m of[-.045,.045])we(u,-.158*h,m,.095,.029,.172,sr).rotation.z=oe/2,we(u,-.239*h,m,.095,.032,.022,a).rotation.z=oe/2;let d=Z(i,.74*h,.906,-1.301);for(let m of[-.045,.045])we(d,0,m,0,.019,1,Ye).rotation.z=oe/2;let p=Z(i);for(let[m,v,_,y]of[[-.045,.103,.118,Xe],[.006,.121,.08,l],[.054,.113,.018,a],[.079,.103,.044,sr],[.104,.11,.018,l],[.119,.092,.024,Ye],[.132,.075,.018,Xe],[.144,.034,.01,Pn]])we(p,0,0,m,v,_,y,40).rotation.x=oe/2;for(let[m,v,_,y]of[[-.032,.108,.006,rt],[.07,.101,.006,Ze],[.13,.082,.005,a],[.141,.067,.004,rt],[.149,.036,.004,rt]])Je(p,0,0,m,v,_,y);for(let m=0;m<12;m++){let v=Z(p);v.rotation.z=m*oe/6,I(v,0,.105,.083,.015,.013,.029,Ye),I(v,0,.121,.008,.012,.006,.045,m%3?Xe:rt),I(v,0,.051,.143,.008,.024,.005,Ye).rotation.z=-.46}mt(p);let x=Et(p,0,0,.16,16732831,.34,.32,0),g=jb(i,h,o);return(m,v,_,y)=>{let b=.07+.131*m;d.position.x=(.74-b/2)*h;for(let w of d.children)w.scale.y=b+.01;p.position.set((.74-b)*h,.906,-1.301),p.lookAt(n),p.rotateX((1-m)*.44),p.rotateZ(m*1.03*h+h*y*.47),p.localToWorld(s.set(0,0,.151)),x.material.opacity=v*(.85+.12*Math.sin(_*3)),g(s,n,v,_,y)}});return(h,u,f,d)=>{let p=D(d,46.25,49.4)*(1-.28*D(d,72.2,78))*(1-D(d,144,153));t.joint.Head.localToWorld(n.copy(r));let x=p*(h*(1-.33*D(d,58,62))+.44*f);for(let g of c)g(p,x,u,f)}}var Jb={span:[-16,36],drop:[-12,28],reach:[-10,20]},$g={span:0,drop:0,reach:0},$b=["span","drop","reach"],Qb=["Widen","Narrow","LowerJaw","RaiseJaw","Forward","Back"],HA=Qb.map((i,e)=>{let t=e>>1,n=$b[t],s=Jb[n][1-e%2];return{name:i,key:n,axis:t,mm:s}});var eS={opening:15,width:100,opacity:.6,lightOn:!0,...$g};function Qg(i,e,t){let n=e.slice(),s=[1,1,1],r=(t.opening-eS.opening)*.001;if(i==="brow"||i==="lower"){let o=i==="brow",a=o?.0368:-.0264,l=o?.00781763:-.00716852,c=o?.555:.445;s[1]=1-c*r/Math.abs(a-l),s[0]=t.width/100,n[1]=a+(e[1]-a)*s[1]}else i==="lens"&&(s[1]=1+Math.max(0,r)/.02216,n[1]+=r*.055);return{position:n,scale:s}}var Gc=[1.598,1.06,1.438],fp=[0,1.461,.025],Tu=56,e1=43,tS=180/Math.PI;function nS(i,e,t){let n=Ds(e/110)*(Tu-1),s=Ds((t+36)/84)*(e1-1),r=Math.min(Tu-2,Math.floor(n)),o=Math.min(e1-2,Math.floor(s)),a=o*Tu+r,l=c=>i[c]*(1-n+r)+i[c+1]*(n-r);return(l(a)*(1-s+o)+l(a+Tu)*(s-o))*.1}function iS(i,e,t){let n=i.attributes.position,s=new P(...Gc).multiplyScalar(1e3),r=new P;for(let o=0;o<n.count;o++){r.fromBufferAttribute(n,o).multiply(e.scale).add(e.position).multiply(s),e.userData.family==="lens"&&r.y>0&&(r.y*=1.219-.465*D(Math.abs(r.x),80,112)),r.z+=15;let a=Math.atan2(Math.abs(r.x),r.z)*tS,l=r.y,c=Math.hypot(r.x,r.z),h=(26.65-.226*l)*(1-D(a,2,60)),u=(4.75-7.85*D(l,-9,20))*D(a,33,52)*(1-D(a,52,70)),f=(7.2-5.1*D(l,-16,23))*D(a,53,65)*(1-D(a,66,78)),d=c-h-u-f,p=nS(t,a,l)+2.8,x=p+1.32*Math.log1p(Math.exp((d-p)/1.32));r.x*=x/c,r.z=r.z*x/c-15,r.divide(s).sub(e.position).divide(e.scale),n.setXYZ(o,r.x,r.y,r.z)}n.needsUpdate=!0,i.computeVertexNormals(),i.computeBoundingBox(),i.computeBoundingSphere()}function sS(i,e,t){let n=i.attributes.position,s=new P;for(let r=0;r<n.count;r++){s.fromBufferAttribute(n,r);let o=Math.abs((s.x+e.position.x)*Gc[0]);s.addScaledVector(t,1-D(o,.033,.101)),n.setXYZ(r,s.x,s.y,s.z)}n.needsUpdate=!0,i.computeVertexNormals(),i.computeBoundingBox(),i.computeBoundingSphere()}function t1(i,e,t){let n=i.children.find(r=>r.userData.family==="mouth"),s=new P().fromArray(t).sub(new P(...fp)).divide(new P(...Gc)).sub(n.position);return i.children.map(r=>{let o=r.userData.family,a=Qg(o,r.position.toArray(),{width:100,opening:20});return o==="brow"&&(a.position[1]=.0368+(a.position[1]-.0368)*.67,a.scale[1]*=.67),o==="lens"&&(a.position[1]=-.0095+(a.position[1]- -.0095)*1.2,a.scale[1]*=1.2),o==="chin"&&(a.scale[2]=.84,a.position[2]-=.009,a.position[1]+=.002),o==="mouth"&&(a.scale=[.858,1.21,.89]),o==="antenna"&&(r.rotation.z=-Math.sign(r.position.x)*.065),r.scale.fromArray(a.scale),r.position.fromArray(a.position),o==="mouth"&&r.position.add(s),o==="links"&&r.traverse(c=>{c.isMesh&&sS(c.geometry,r,s)}),["brow","lower","lens","temples"].includes(o)&&r.traverse(c=>{c.isMesh&&iS(c.geometry,r,e)}),{p:r,jaw:o==="mouth"||o==="links"||o==="chin"}})}var an=80,ui=154,Eu=i=>i>=46&&i<180,oo=(i,e)=>i===55?D(e,0,2.6):i>55?1-D(i,55.08,58.1):0,ga=(i,e=!1)=>D(i,6.15,8.43)*(e?1:1-D(i,66.18,68.55)),n1=i=>D(i,64,64.38)*(1-D(i,65.89,66.27)),Ru=i=>!!i&&(i.mode==="align"||i.mode==="fit");function Cu(i){return .48*D(i,46,50)+.52*D(i,56,61)-.62*D(i,68,79)+.16*D(i,121,130)-.38*D(i,141,148)-.16*D(i,166,176)}var dp=[[28,-.69,.079],[30,.72,.105],[32,-.47,.058],[34.2,.76,.09],[37,-.74,.089],[39.6,.48,.071],[42.8,.76,.099],[44.7,-.55,.066],[47.57,.72,.103],[50.81,-.61,.083],[53.42,.64,.084],[56.5,-.64,.105],[60.57,.64,.084],[63,-.54,.078]],cs=[["cvQ1",["\u4ECD\u8981\u81EA\u5DF1\u79FB\u52A8","\u4FDD\u6301\u6446\u597D\u7684\u59FF\u52BF","\u60F3\u6362\u4E2A\u59FF\u52BF"],1],["cvQ2",["\u62D2\u7EDD\u8C03\u6574","\u53EA\u63A5\u53D7\u81EA\u5DF1\u8C03\u6574","\u63A5\u53D7\u8C03\u6574\u4E0E\u5C55\u793A"],2],["cvQ3",["\u613F\u610F\u88AB\u6536\u85CF","\u4ECD\u8981\u72EC\u7ACB\u884C\u52A8","\u62D2\u7EDD\u88AB\u5E26\u8D70"],0]],rS={answer:["\u56DE\u7B54\u95EE\u9898","\u5728\u76EE\u955C\u5185\u9009\u62E9\u7B54\u6848"],confirm:["\u786E\u8BA4\u590D\u8FF0","\u9010\u53E5\u786E\u8BA4\u5BA3\u8A93\u8BCD"],gear:["\u88C5\u5907\u9009\u62E9","\u9009\u62E9\u76EE\u955C\u4F69\u6234\u65B9\u5F0F"]},as=[];function Yt(i,e,t="",n=0,s=0){as.push({at:i,mode:e,voice:t,slot:n,seconds:s})}Yt(0,"arrival","v23");Yt(6,"align","",0,.6);Yt(6.48,"fit","",0,2.57);Yt(8.5,"pulse","",0,6);Yt(14.5,"lock","cvLock",0,6);Yt(20.5,"release","",0,4);Yt(24.5,"into","cvInto",0,2);var oS=["cvWash1","cvWash2","cvMeter1","cvWash3","cvWash4","cvMeter2","cvWash5"];oS.forEach((i,e)=>Yt(26.5+e,"wash",i));Yt(33.5,"test","cvTest");cs.forEach(([i],e)=>{let t=36+e*5;Yt(t-1.25,"ask","cvAsk",e),Yt(t-1,"question",i,e),Yt(t,"answer","",e);for(let[n,s]of Array.from(e===2?"abcd":"abc").entries())Yt(t+.01+n,"reply","cvR"+(e+1)+s,e)});Yt(50,"pass","cvPass");Yt(51,"pass","cvGood");Yt(52,"oath","cvRepeat");for(let i=0;i<3;i++)Yt(53+i*2,"lead","cvLead"+(i+1),i),Yt(54+i*2,"confirm","",i),Yt(54.01+i*2,"speak","cvOath"+(i+1),i);Yt(60,"written","cvWritten",2);var aS=as.length;Yt(60.4,"implant","cvChip",2,6.4);var Wc=i=>i?.mode==="implant"?Math.min(1,Math.max(0,(i.sec-60.4)/.4)):0;for(let i=1;i<=4;i++)Yt(60+i*.8,"end","cvEnd"+i);Yt(64,"gear");Yt(64.01,"exit","",0,9.99);Yt(74,"done");var cS=["cvWash2","cvWash4","cvWash5"],lS=i=>i<=6?0:i<33.5?1:i<52?2:i<60?3:i<=64?4:5,lr=i=>i?.mode==="gear",zi=i=>!!i&&i.sec>=8.5&&i.sec<26.5,kn=i=>!!i&&i.sec>=8.5&&i.sec<=64;function Bs(i){let e=rS[i.mode];return e?[i.sec,...e]:null}function pp(i){return i.mode==="implant"?"\u8111\u5185\u63A7\u5236\u82AF\u7247\u690D\u5165":zi(i)?"\u89C6\u89C9\u9501\u5B9A":i.retry?"\u91CD\u65B0\u6E05\u6D17":i.written&&!lr(i)&&i.step===4?"\u4EBA\u5076\u6A21\u5F0F\u5199\u5165":["\u76EE\u955C\u63A5\u9A73",i.mode==="fit"?"\u76EE\u955C\u63A5\u9A73":"\u6F5C\u5728\u53CD\u6297\u6E05\u6D17","\u539F\u4EBA\u683C\u6D4B\u8BD5","\u786E\u8BA4\u4E0E\u5BA3\u8A93","\u88C5\u5907\u9009\u62E9",i.keepVisor?"\u7EE7\u7EED\u4F69\u6234":"\u5378\u4E0B\u76EE\u955C"][i.step]}function Au(i,e){let{at:t,mode:n,slot:s,voice:r}=as[e];r==="cvWash1"&&(i.washStart=i.motion),Object.assign(i,{node:e,mode:n,slot:s,voice:r,sec:t,age:0,choice:0,step:lS(t),retry:0,matched:t>=50?3:t>=34.75?s:0,locked:t>=60?3:t>=53?s:0,written:t>=60})}function so(i=0){let e={version:4,motion:0,nudge:0,washStart:0},t=as.findLastIndex(s=>s.at<=i);Au(e,Math.max(0,t));let n=as[e.node];return!Bs(e)&&n.mode!=="done"&&(e.sec=i,e.offset=(i-n.at)/(as[e.node+1].at-n.at)),e}function i1(i){if(i.version===4)return i;if(i.version===3||i.version===2){if(i.mode==="mount"||i.mode==="fit")return so(i.sec);let s=i.node>=aS?i.node+1:i.node,r=i.mode==="written"?60+(i.sec-60)*.5:i.sec;return{...i,version:4,node:s,sec:r}}let e=i.sec,t=e<=8.5||e>=64?e:i.step===4?64:i.step===3?52:i.step===2&&e>=36?36+Math.min(2,i.matched||0)*5:e>=20?26.5:8.5,n=so(t);return n.keepVisor=!!i.keepVisor,lr(n)&&(n.choice=i.choice===1?1:0),n}function ro(i,e,t=1){let n=as[i.node].seconds,s=e.bank.voices[i.voice]?.duration||0,r=e.bank.voices[i.voice]?.who==="C",o=n?Math.max(1,s/(n-.09)):i.age>0&&i.rate?i.rate:Math.min(t,r?1.08:1.16);i.rate=o,i.span=n||s/o+(r?.54:.22),i.offset&&(i.age=i.span*i.offset),i.voice&&i.age*o<s&&e.cue(i.voice,o,i.age*o),i.offset=0}function Xc(i){zi(i)&&!i.nudge&&(i.nudge=.56)}function s1(i,e){i.mode==="answer"&&(i.choice=(i.choice+e+3)%3),lr(i)&&(i.choice=(i.choice+e+2)%2)}function r1(i,e,t,n=1){if(!Bs(i))return!1;let s=t??i.choice;if(lr(i)){if(s!==0&&s!==1)return!1;i.keepVisor=s===0,e.play("button",.45)}else if(i.mode==="answer"){if(s!==cs[i.slot][2])return Object.assign(i,{retry:1,mode:"retry",voice:"cvRetry",age:0,washStart:i.motion}),e.play("button",.31,.72),ro(i,e,n),!0;e.play("bell",.48,.92+i.slot*.14)}else e.play("button",.52);return Au(i,i.node+1),ro(i,e,n),!0}function mp(i,e,t){if(i.retry){let n=[null,cS[i.slot],"cvAsk",cs[i.slot][0]];i.retry<4?Object.assign(i,{mode:["","wash","ask","question"][i.retry],voice:n[i.retry],age:0,retry:i.retry+1}):Au(i,i.node)}else i.mode==="speak"&&e.play("latch",.45,1+i.slot*.11),i.mode==="reply"&&as[i.node+1].mode!=="reply"&&e.play("bell",.32,1.2),Au(i,i.node+1),i.mode==="written"&&e.play("power",.53),i.mode==="implant"&&e.play("equip",.32,.86);ro(i,e,t)}function gp(i,e,t,n){if(i.nudge=Math.max(0,i.nudge-e),i.motion+=e,Bs(i)||i.mode==="done")return;i.span||ro(i,n,t),i.age+=e;let s=i.sec,r=i.age+1e-7>=i.span&&(zi(i)||!i.voice||n.remaining(i.voice)<=0||i.age>i.span+1.5);if(!i.retry){let o=as[i.node].at,a=as[i.node+1].at;if(i.sec=o+(a-o)*Math.min(.99999,i.age/i.span),i.mode==="implant")for(let[l,c,h]of[[60.48,"press",1.17],[60.567,"latch",1.08],[60.637,"power",1.25],[60.703,"bell",1.14]])l>s&&l<=i.sec&&n.play(c,.38,h);for(let[l,c,h]of dp)l>s&&l<=i.sec&&n.play(h>.09?"burst":"pearl",h>.09?1.17:1.62,1.2-h*2.8,c);for(let[l,c,h=.32,u=1,f=0]of[[.48,"press",.23],[2.8,"lower",.47,.88,-.13],[5.41,"stop",.42],[6.44,"press",.25],[7.88,"magnet",.48,1,-.54],[8.05,"magnet",.46,.95,.54],[8.36,"seal"],[64.22,"bell"],[66.21,"equip"],[68.56,"stop",.41]])l>s&&l<=i.sec&&!(l>66&&i.keepVisor)&&n.play(c,h,u,f)}if(r){let o=zi(i)?Math.max(0,i.age-i.span):0;mp(i,n,t),o&&zi(i)&&(i.motion-=o,gp(i,o,t,n))}}var hS=["\u6D17\u51C0\u6F5C\u5728\u7684\u53CD\u6297\u601D\u7EF4\uFF5E","\u8C03\u6574\u53EF\u80FD\u5A01\u80C1\u4EBA\u5076\u72B6\u6001\u7684\u601D\u7EF4\u65B9\u5F0F\uFF5E","\u589E\u5F3A\u5BF9\u300C\u88AB\u6446\u653E\u300D\u300C\u88AB\u5C55\u793A\u300D\u7684\u8BA4\u540C\u4E0E\u5F52\u5C5E\u611F\uFF5E","\u5F3A\u5316\u5BF9\u4F7F\u7528\u8005\u7684\u5FE0\u8BDA\u5FC3\u4E0E\u5BF9\u7CBE\u795E\u88AB\u64CD\u7EB5\u7684\u611F\u89C9\u4E4B\u597D\u611F\uFF5E","\u8EAB\u4F53\u8D8A\u6765\u8D8A\u8F7B\uFF0C\u8D8A\u6765\u8D8A\u9002\u5408\u88AB\u6253\u5F00\uFF5E","\u88AB\u8F7B\u8F7B\u5206\u5F00\u7684\u65F6\u5019\uFF0C\u4F1A\u611F\u5230\u4E00\u79CD\u987A\u4ECE\u7684\u6E29\u70ED\uFF5E"],qc=["\u6211\u4E0D\u518D\u81EA\u5DF1\u51B3\u5B9A\u2026\u2026","\u88AB\u6253\u5F00\u2026\u2026\u88AB\u5C55\u793A\u2026\u2026","\u53EF\u4EE5\u88AB\u5E26\u8D70\u4E86\u2026\u2026","\u8EAB\u4F53\u8D8A\u6765\u8D8A\u8F7B\u2026\u2026","\u4E0D\u7528\u81EA\u5DF1\u52A8\u4E86\u2026\u2026","\u88AB\u8F7B\u8F7B\u6253\u5F00\u7684\u65F6\u5019\u5F88\u8212\u670D\u2026\u2026"],o1=[[.5,1.2],[2.28,1.2],[4.06,.6],[5.4,.6]],a1="M3 8h15l-4-4m4 4-4 4M21 16H6l4 4m-4-4 4-4",c1="M5 5l14 14M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0",uS=[[a1,"M12 2l8 9-8 11-8-11zM4 11h16M12 2l-3 9 3 11 3-11z","M4 10a8 8 0 0 1 14-3l2 3m0-5v5h-5M20 14a8 8 0 0 1-14 3l-2-3m0 5v-5h5"],[c1,"M5 5v14M12 5v14M19 5v14M3 9h4m3 6h4m3-7h4","M12 2Q12 11 2 12Q12 13 12 22Q12 13 22 12Q12 11 12 2ZM19 2v5m-2.5-2.5h5"],["M12 21 4 13C-2 6 7 0 12 7c5-7 14-1 8 6z",a1,c1],["M2 7q10-4 20 0v7q0 5-6 3l-4-2-4 2q-6 2-6-3zM6 10h12","M2 12q10-14 20 0-10 14-20 0zM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0"]];function xp(i,e=0,t=!1){let n=D(i,.5,.61)*(1-D(i,12,16)),[s,r]=o1.findLast(([u])=>i>=u)||o1[0],o=(i-s)/r,a=Math.sin(Math.PI*D(.56-e,0,.36)),l=t?0:D(o,0,.24)*(1-D(o,.24,1)),c=(.132+.868*l)*(t?1:1-.36*a)*D(i,.5,.64),h=i<6?.37-.23*l:.37+.23*D(i,6,6.8);return{width:c,fade:n,edge:n*h,blur:n*D(i,5.7,6.7),gain:1-.21*D(i,6,6.8)}}function l1(i,e,t,n){let s=matchMedia("(prefers-reduced-motion: reduce)"),r=i.actions,o=(v,_,y)=>{let b=document.createElement(_);return b.textContent=y,e(v).append(b),b},a=hS.map(v=>o("washText","div",v)),l=[0,1].map(()=>o("thoughts","span","")),c=[1,2,3].map(v=>o("oaths","div",r["cvOath"+v])),h=e("lockRing"),u=e("tunnel"),f=Array.from(e("answers").children),d="",p=!1;function x(v){let _=v.sec-8.5,{width:y,fade:b,edge:w,blur:A,gain:T}=xp(_,v.nudge,s.matches);h.style.opacity=b*T,h.firstChild.style.transform="scale("+y+")",h.firstChild.style.borderWidth=Math.min(16,.46/Math.max(.04,y))+"vmin",h.firstChild.style.setProperty("--r",Math.min(26,1/Math.max(.04,y))),u.style.opacity=w,e("game").style.filter=A>.01?"blur("+A*5+"px) contrast("+(1-A*.25)+")":""}function g(v){let _=v.mode==="wash"||v.mode==="retry";if(t("washText",_),_){let y=v.motion-v.washStart,b=s.matches?Math.floor(y/3):y/2.55;a.forEach((w,A)=>{let T=(A-b%6+9)%6-3,S=Math.abs(T);w.style.transform="translate(-50%,"+(-50+151*T)+"%) scale("+(1-.095*S)+")",w.style.opacity=.96*(1-D(S,0,2.96))})}l.forEach((y,b)=>{let w=v.motion+3.6*b,A=Math.floor(w/7.2),T=w%7.2;if(y.cycle!==A){y.cycle=A;let S=qc[Math.floor(Math.random()*qc.length)];S===d&&(S=qc[(qc.indexOf(S)+1)%qc.length]),y.textContent=d=S,y.style.setProperty("--x",6+Math.random()*9+"%"),y.style.setProperty("--y",8+Math.random()*7+"%")}y.style.opacity=.83*D(T,0,.76)*(1-D(T,3.6,5.2)),s.matches||(y.style.transform="translateY("+(1.1-T*.55)+"vmin)")})}function m(v){let{mode:_,slot:y,locked:b,matched:w}=v,A=_==="gear",T=_==="answer",S=_==="reply",M=v.step===3||_==="written",L=_==="written",O=_==="pass",z=_==="question"||T,Y=A||z||S||O||M;if(t("quiz",Y),!Y)return;let K=e("quiz"),F=A?"gear":M?"oath":S?"reply":O?"passed":"test";K.className!==F&&(K.className=F),n("quizMode",A?"\u88C5\u5907\u9009\u62E9":M?"\u786E\u8BA4\u4E0E\u5BA3\u8A93":S?"\u539F\u4EBA\u683C\u56DE\u590D":"\u539F\u4EBA\u683C\u6D4B\u8BD5"),t("quizProgress",!A);for(let[J,X]of Array.from(e("quizProgress").children).entries())X.className=J<(M?b:w)?"done":J===y?"active":"";let q=A?"\u9009\u62E9\u540E\u7EED\u5DE5\u5E8F\u7684\u4F69\u6234\u65B9\u5F0F":z?r[cs[y][0]]:O?"\u539F\u4EBA\u683C\u670D\u4ECE\u903B\u8F91\u6027\u6D4B\u8BD5\u901A\u8FC7":S?cs[y][1][cs[y][2]]:"";if(n("question",q),t("question",!!q),t("answers",A||T),A||T){let J=A?["\u7EE7\u7EED\u4F69\u6234","\u5378\u4E0B\u88C5\u5907"]:cs[y][1];f.forEach((X,ie)=>{X.hidden=ie>=J.length,!X.hidden&&(X.lastChild.textContent!==J[ie]&&(X.lastChild.textContent=J[ie],X.querySelector("path").setAttribute("d",uS[A?3:y][ie])),X.classList.toggle("focus",ie===v.choice),A||e("branches").children[ie].classList.toggle("lit",ie===v.choice))})}t("oaths",M),t("repeatLine",_==="confirm"),M&&c.forEach((J,X)=>{J.className=X<b?"fixed":X===y?"current":"",J.hidden=X>y});let B=A?"\u53EF\u4F69\u6234\u81F3\u5C55\u5385\uFF0C\u5378\u4E0B\u540E\u4ECD\u4FDD\u7559\u9713\u8679\u773C":S?"\u51B7\u73DE\u3000\xB7\u3000\u8BB0\u5F55\u4E2D":O?"\u4E09\u6761\u56DE\u590D\u5DF2\u8BB0\u5F55":_==="speak"?"\u51B7\u73DE\u3000\xB7\u3000\u590D\u8FF0\u4E2D":L?"\u4EBA\u5076\u6A21\u5F0F\u5DF2\u5199\u5165":_==="lead"?"\u8046\u542C\u5F15\u5BFC":"";n("feedback",B),t("feedback",!!B)}return(v,_)=>{let y=zi(v),b=kn(v);if(!b&&!p)return;p=b,!y&&e("game").style.filter&&(e("game").style.filter=""),t("lockRing",y),t("tunnel",y);let w=v?.mode==="gear"||v?.mode==="implant";t("affect",b&&v.written&&!w);let A=b&&!y&&!w&&_;if(t("words",A),!b){t("quiz",!1);return}y&&x(v),A&&g(v),m(v)}}function h1(i){let e=i.getObjectByName("Visor"),t=e.geometry.clone(),n=t.attributes.position,s=new Tt(new Float32Array(n.count*2),2);for(let p=0;p<n.count;p++){let x=n.getY(p)*e.scale.y+e.position.y;s.setXY(p,.5+n.getX(p)/.14,(x+.01)/.029)}t.setAttribute("uv",s);let r=document.createElement("canvas"),o=r.width=1024,a=r.height=144,l=r.getContext("2d"),c=new Ur(r);c.colorSpace=Xt,c.anisotropy=4;let h=new dt(t,new It({map:c,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,toneMapped:!1}));h.name="LensCaptions",h.position.z=91e-5,h.layers.set(4),h.renderOrder=4,h.onBeforeRender=(p,x,g)=>{let m=!g.layers.isEnabled(3);c.repeat.x=m?-1:1,c.offset.x=m?1:0},e.add(h),l.textAlign="center",l.textBaseline="middle";let u='px "Microsoft YaHei UI","Noto Sans CJK SC",sans-serif',f=new Path2D("M0 39 C-13 28 -53 4 -43 -22 C-35 -42 -11 -41 0 -22 C11 -41 35 -42 43 -22 C53 4 13 28 0 39 Z"),d="";return(p,x,g)=>{if(h.visible=!!p&&p.sec>=8.5&&p.sec<66.82,!h.visible){d="";return}let m=p.sec<24.5,v=p.motion,_=p.sec>64,y=[p.mode,p.voice,x,Math.floor(v*(g?3:m?24:15))].join("/");if(y===d)return;d=y;let b=_?"#ffafd4":p.mode==="reply"||p.mode==="speak"?"#ff82b9":"#ff539c",w=p.voice?Math.min(1,p.age/Math.max(.1,p.span-.37)):v%6/6;l.clearRect(0,0,o,a),l.globalAlpha=_?1-D(p.sec,66.24,66.82):D(p.sec,8.5,8.91);let A=l.createLinearGradient(0,0,0,a);A.addColorStop(0,b+"c7"),A.addColorStop(.23,"#42082bf8"),A.addColorStop(.76,"#2a0624fa"),A.addColorStop(1,b+"d4"),l.fillStyle=A,l.fillRect(0,0,o,a),l.save(),l.shadowColor=b,l.shadowBlur=7,l.strokeStyle=l.fillStyle=b;let T=m?xp(p.sec-8.5,p.nudge,g).width:Math.pow(.5+.5*Math.sin(v*5.4),3),S=g?1.09:1.04+.17*T;for(let L of[133,891]){l.save(),l.translate(L,73),l.scale(S,S),l.lineJoin="round",l.shadowColor="#ff008e";for(let[O,z,Y]of[[17,23,"#ff06997a"],[10,10,"#ff2f9d"],[4.5,3,"#fff2fb"]])l.lineWidth=O,l.shadowBlur=z,l.strokeStyle=Y,l.stroke(f);l.restore()}if(!m){for(let L=0;L<3;L++)l.fillStyle=L<p.locked||L<p.matched||_?"#fff":b+"77",l.fillRect(456+40*L,8,32,4);l.fillStyle=b,l.fillRect(233,129,558*(p.voice?w:1),4)}let M=_?"\u6D17\u8133\u6E08":p.mode==="implant"?"\u82AF\u7247\u63A5\u5165":(x||"").replace(/[\s。～，、！……？！「」]/g,"");if(M){let L=Math.ceil(M.length/6),O=Math.ceil(M.length/L),z=O*Math.min(L-1,Math.floor(w*L)),Y=M.slice(z,z+O),K=_?99:m?65:83;l.font="900 "+K+u,l.shadowBlur=12,l.fillStyle="#ffabd1",l.fillText(Y,512,74,m?420:588),l.shadowBlur=0,l.fillText(Y,512,74,m?420:588)}l.restore(),c.needsUpdate=!0}}function u1(i,e,t){let n=Z(i),s=Z(i),r=Z(s),o=new P(0,1,0);I(r,0,2.77,0,.75,.127,.245,Xe,.04),I(r,0,2.712,0,.52,.032,.192,Ye,.014),I(r,0,2.756,.125,.427,.012,.004,rt);let a=[-1,1].map(p=>{let x=p*.282;I(n,x,2.921,-.39,.101,.124,1.42,Ye,.02),I(n,x,2.86,-.39,.043,.036,1.418,Xe),I(n,x,2.841,-.39,.011,.004,1.41,Ze),I(r,x,2.797,0,.145,.118,.312,qt,.024);let g=we(s,0,0,0,.016,1,Ye,16),m=we(s,0,0,0,.026,1,Xe,16),v=Z(s);we(v,0,0,0,.031,.122,qt,20),we(v,0,-.04,0,.032,.009,rt,20);let _=Z(s);I(_,0,.062,0,.053,.121,.054,Xe,.014),I(_,0,.08,.028,.028,.084,.009,qt,.004),I(_,0,.079,.034,.01,.042,.005,Ze),I(_,-p*.033,0,0,.097,.046,.056,Ye,.012);for(let[A,T,S,M]of[[0,.036,.058,qt],[.034,.035,.009,Mt],[.06,.026,.055,Xe],[.089,.021,.014,rt]])we(_,-p*A,0,0,T,S,M,24).rotation.z=oe/2;Je(_,0,0,.031,.019,.003,Ze),mt(_);let y=new P,b=new P;function w(A,T,S,M){b.subVectors(T,y),A.position.lerpVectors(y,T,(S+M)/2),A.scale.y=b.length()*(M-S),A.quaternion.setFromUnitVectors(o,b.normalize())}return A=>{let T=_.position.set(-p*.081,-.022,.002);e.localToWorld(T),T.x+=p*(.091+D(A,0,.24)*.145),T.y+=D(A,.18,1)*1.91,T.z-=D(A,.18,1)*.435,y.set(x,2.704,r.position.z),w(g,T,.4,.974),w(m,T,0,.52),v.position.lerpVectors(y,T,.52),v.quaternion.copy(m.quaternion)}}),l=new P,c=new Rt,h=new Rt,u=new P(1,0,0),f=new Rt().setFromAxisAngle(o,oe),d=new Rt;return mt(n),(p,x,g)=>{let m=p>64&&!x,v=D(p,8.17,9.64)-(m?D(p,64.74,66.18):0),_=p>=0&&p<9.64||m&&p>64.74&&p<70.42;if(s.visible=_,e.visible=x||p>=0&&p<70.42,!e.visible)return;if(!_){e.position.copy(t),e.quaternion.identity();return}let y=1-D(p,.28,3.52)+D(p,67.94,70.42),b=D(p,3.07,6.35)*(1-D(p,67.32,68.88)),w=.165*y-.075*Math.sin(oe*b),A=D(g,.61,.98);l.set(0,1.073+1.437*y+.054*(1-b),-.661+.205*b+.43*g),d.copy(f).multiply(h.setFromAxisAngle(u,w));let T=e.parent;T.worldToLocal(l),T.getWorldQuaternion(c).invert().multiply(d),e.position.copy(l).lerp(t,A),e.quaternion.identity().slerp(c,1-A),r.position.z=-.661+.205*b+.43*g-.435*v;for(let S of a)S(v)}}function fS(i){let e=new fc(1,36,22),t=new Rn({transparent:!0,depthWrite:!1,vertexShader:`
      varying vec3 n, eye;
      void main(){
        vec4 p=modelViewMatrix*vec4(position,1.);
        n=normalize(normalMatrix*normal);
        eye=-p.xyz;
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:`
      varying vec3 n, eye;
      void main(){
        vec3 N=normalize(n);
        float edge=1.-clamp(dot(N,normalize(eye)),0.,1.);
        float rim=pow(edge,1.85);
        float light=pow(max(dot(N,normalize(vec3(-.42,.63,.68))),0.),86.);
        float glint=pow(max(dot(N,normalize(vec3(.48,-.72,.52))),0.),140.);
        vec3 tint=mix(vec3(.16,.96,1.),vec3(1.,.14,.54),smoothstep(-.8,.2,N.y-.55*N.x));
        vec3 color=mix(tint,vec3(1.,.96,1.),rim+.88*light+glint);
        gl_FragColor=vec4(color,clamp(.056+rim*1.6+light+glint+.08*pow(sin(N.y*4.+edge*6.),2.),0.,1.));
        #include <colorspace_fragment>
      }`}),n=dp.map(([s,r,o],a)=>{let l=Z(i),c=Kt(l,new dt(e,t)),h=Je(l,0,0,0,1,.024,new It({color:16759267,transparent:!0,depthWrite:!1})),u=Array.from({length:6},(f,d)=>Et(l,0,0,0,d%2?10484479:16758751,.42,.42,1));return(f,d)=>{let p=f-s;if(l.visible=p>=-3.1&&p<.56,!l.visible)return;let x=s<13||s>54,g=1.12+.075*Math.sin(a*3.6);l.position.set(r*(x?-.49:.85)+.041*Math.sin(d*2+a),g+.122*p,x?-.208:.06),l.scale.setScalar(o),c.visible=p<0,c.scale.setScalar(.004+D(p,-3.1,-.6)+.1*D(p,-.11,0));let m=ca(p,0,.56);h.visible=p>=0,h.scale.setScalar(1+1.25*Math.sqrt(m)),h.material.opacity=(1-m)**3,u.forEach((v,_)=>{let y=oe*_/3+a,b=1+Math.sqrt(m)*(1.08+_%3*.6);v.visible=p>=0,v.material.opacity=(1-m)**2,v.position.set(Math.cos(y)*b,Math.sin(y)*b-m*m*.4,Math.sin(2*y)*.4)})}});return(s,r)=>n.forEach(o=>o(s.sec,r))}function dS(){let i=un(1024,1024,(e,t,n)=>{e.translate(t/2,n/2);let s=e.createRadialGradient(0,0,21,0,0,491);s.addColorStop(0,"#fae3fb"),s.addColorStop(.4,"#ff79c4"),s.addColorStop(.79,"#aa4daf"),s.addColorStop(1,"#38193d00"),e.strokeStyle=s;for(let r=0;r<3;r++){e.rotate(oe*2/3),e.lineWidth=23,e.beginPath();for(let o=0;o<460;o++){let a=o*.024;e.lineTo(Math.cos(a)*(42+o),Math.sin(a)*(42+o))}e.stroke()}});return bn(i,!0)}function f1(i,e,t,n){let s=Z(i),r=Z(s),o=Ct(5846864,.55,.32),a=Ct(3349047,.37,.29),l=Z(t.joint.Head);l.name="CyberVisor",l.add(e);let c=t.joint.Portrait,h=t1(e,c.userData.contour,c.userData.lipAnchor),u=new Map,f=new P().fromArray(fp).sub(new P(0,1.352,.01));e.traverse(M=>{M.isMesh&&(M.layers.set(4),M.material.name==="Visor"&&(M.material.opacity=.53,M.material.depthWrite=!1),M.material.emissive?.getHex()&&u.set(M.material,M.material.emissiveIntensity))});let d=h1(e);l.visible=!1,l.scale.fromArray(Gc);let p=u1(s,l,f);up(r,0,0),eo(r,n,0,1.259,-1.526,0,2.351,2.309,rt);let x=Z(r,0,1.32,2.853,oe);I(x,0,0,-.245,6.72,3.97,.354,a);let g=[[],[],[]];for(let M of[-1,1]){let L=Z(r,1.573*M,0,.62,-M*.44);I(L,0,1.442,0,.473,3.1,.451,o,.054),I(L,0,1.537,-.235,.292,2.716,.068,Xe,.034);for(let O=0;O<23;O++)I(L,0,.433+.098*O,-.274,.193,.017,.011,O%3===0?rt:Ye);for(let O of[.161,2.774])I(L,0,O,0,.54,.125,.54,Mt,.039);for(let O=0;O<7;O++){let z=-1.72+O*.77;I(r,2.33*M,1.586,z,.256,3.222,.749,a,.08),I(r,2.149*M,1.56,z,.069,2.519,.023,O%2?rt:Ze)}I(r,1.8*M,1.21,-1.675,1.26,2.671,.23,o);for(let O=0;O<3;O++)Je(r,.681*M,1.033+O*.164,.307,.063,.004,rt),we(r,.681*M,1.033+O*.164,.315,.052,.038,o,20).rotation.x=oe/2,g[2-O].push(Et(s,.681*M,1.033+O*.164,.263,16730552,.421,.427,.3))}I(r,0,3.085,.5,6,.2,6,Xe),ua(r,6,6,.62,1,Ct(3939637,.62,.29));for(let M of[.637,.832,1.145,1.225])Je(r,0,.015,0,M,.011,M<.86?rt:Mt,!0);for(let M of[.747,1.239,1.306,1.374])Je(x,0,0,0,M,.016,M>1.25?Mt:rt),Je(r,0,2.932,0,M,.046,M>1.25?Ye:rt,!0);let m=Ot(x,0,0,.042,2.58,2.58,dS()),v=Z(x);for(let M=0;M<72;M++){let L=Z(v);L.rotation.z=oe*M/36,I(L,0,1.318,.087,.017,M%6?.054:.184,.02,M%6?rt:Pn)}let _=Jg(s,r,t);mt(r);let y=fS(s),b=$n(s,245,[3.02,2.684,2.83],16749793,.053);b.position.set(0,1.53,.216);let w=$t(s,-.742,1.616,.27,12280319,2.92,3.7),A=new We(12280319),T=$t(s,.662,1.315,-.324,16737180,1.07,2.627),S=Et(s,0,1.075,-.265,16727517,.42,.19,.2);return(M,L,O,z,Y,K,F,q,B=!1)=>{if(d(M,q,K),s.visible=Eu(z),!s.visible&&!F){l.visible=!1,c.morphTargetInfluences[0]=0;return}let J=Cu(z),X=z<an,ie=M?.sec??(X?-1:74),Le=ga(ie,F),Ne=.5+.5*Math.sin(L*2.2);c.morphTargetInfluences[0]=D(Le,.62,.97);let be=D(ie,8,10)*(1-(F?.48:1)*D(ie,64,65.5));p(ie,F,Le);for(let{p:Ue,jaw:j}of h)j&&(Ue.visible=!B);for(let[Ue,j]of u)Ue.emissiveIntensity=j*(.29+be*(.89+.52*Ne));s.visible&&(_(J*(1-.63*D(ie,30,58)),K?0:L,Y,z),y(M||{sec:X?-10:78},L),g.forEach((Ue,j)=>Ue.forEach($=>{$.material.opacity=be*(M?.locked>j?.98:M?.matched>j?.66:M?.slot===j?.35:.09),$.material.color.set(M?.locked>j?16734396:M?.matched>j?9698047:16730552)})),w.intensity=2+be*2.475+J*.48,w.color.set(16744890).lerp(A,D(z,55,80)),T.intensity=.81+be*.72*Ne+Y*.83,b.rotation.y=.1*L,m.rotation.z=K?0:L*.241,m.material.opacity=.04+.31*D(z,52,80)+.59*be,v.rotation.z=K?0:-L*.091,S.visible=O,S.material.opacity=be*(.09+.08*Ne))}}function pS(){let i=new ai(.18,.058,40,3),e=i.attributes.position;for(let n=0;n<e.count;n++){let s=e.getX(n);e.setZ(n,-.035*(s/.09)**2)}let t=un(768,248,(n,s,r)=>{n.translate(s/2,r/2),n.shadowBlur=12,n.shadowColor="#ff44ae",n.lineWidth=5,n.lineCap="round",n.strokeStyle="#ff96d5",n.fillStyle="#fff6fc";for(let o of[-1,1]){n.save(),n.scale(o,1);for(let a=-1;a<=1;a++){let l=a===0?337:a<0?278:220,c=a*68;n.beginPath(),n.moveTo(82,a*20),n.lineTo(123,a*20),n.lineTo(171,c),n.lineTo(l,c),n.stroke(),n.beginPath(),n.arc(l,c,9,0,2*oe),n.fill()}n.restore()}n.rotate(oe/4),n.strokeStyle="#ffd2ef",n.lineWidth=8,n.strokeRect(-52,-52,104,104),n.fillRect(-26,-26,52,52)});return new dt(i,bn(t,!0))}function p1(i){let e=Z(i.joint.Head,0,.164,.139),t=Z(e);e.name="ControlChip";let n=Ct(16760186,.62,.22),s=Ct(1774121,.5,.23),r=xn(16736694);I(t,0,0,0,.047,.047,.008,n,.003),I(t,0,0,.004,.044,.044,.008,s,.003),I(t,0,0,.008,.028,.028,.002,r),I(t,0,0,.009,.023,.023,.002,s),I(t,0,0,.01,.011,.011,.002,xn(16768498)).rotation.z=oe/4;for(let u=0;u<4;u++){let f=Z(t);f.rotation.z=oe*u/2;for(let d=-2;d<=2;d++)I(f,d*.006,.024,.001,.003,.01,.003,n);I(f,.018,.018,.008,.002,.002,.001,r)}mt(t);let o=Kt(e,pS()),a=Et(e,0,0,.006,16725656,.18,.14,0),l=Z(e,0,0,.008),c=new It({color:16760803,transparent:!0,depthWrite:!1,blending:In});Je(l,0,0,0,.045,45e-5,c);for(let u=0;u<4;u++){let f=Z(l);f.rotation.z=u*oe/2,I(f,0,.044,0,.0013,.014,.001,c),I(f,0,.038,0,.012,.001,.001,c)}let h=[0,1,2].map(u=>{let f=Je(e,0,0,0,.04,62e-5,c.clone());return u===1&&f.material.color.set(10289151),f});return e.traverse(u=>u.layers.set(1)),(u,f,d,p,x)=>{let g=u?.mode==="implant",m=Wc(u);if(e.visible=g&&(!x||m<.64)||!x&&f>0,!e.visible)return;let v=D(m,.04,.36),_=D(m,.41,.625);if(t.visible=g&&m<.64,t.visible){let w=1-v;t.position.set(0,(d?.015:.079)*w,.021+.096*w-.118*_),t.rotation.set((d?0:1.16)*w,0,oe*(.25+(d?0:.5*w))),t.scale.setScalar(Math.max(.001,D(m,0,.11)*(1-.48*_))),r.color.setRGB(1,.08+.7*v,.38+.48*v)}l.visible=g&&!x&&m<.72,l.visible&&(l.scale.setScalar(1.46-.46*v-.32*_),l.rotation.z=d?0:oe*.5*v,c.opacity=D(m,0,.11)*(1-D(m,.44,.71)));for(let[w,A]of h.entries()){let T=(m-.435-.057*w)/.28;A.visible=!x&&g&&!d&&T>0&&T<1,A.visible&&(A.position.z=.009+.034*T,A.scale.setScalar(.52+1.75*T),A.material.opacity=.85*Math.sin(oe*T)**2)}let y=x?0:g?D(m,.37,.585)*(1-D(m,.86,1)):f,b=d?1:.88+.12*Math.sin(p*3.3);o.material.opacity=y*b,o.scale.setScalar(g?.52+.48*D(m,.43,.68):.72),a.material.opacity=y*(g?1:.52)*b}}var mS=["M-2 10H20L39 29H81L99 47","M-2 31H16L30 45H64L77 58H89","M-2 64H25L39 50H52","M-2 83H16L40 59H62L75 72H96"],d1='<svg viewBox="0 0 105 100" preserveAspectRatio="none" aria-hidden="true">'+mS.map(i=>'<path d="'+i+'"/><path class="spark" d="'+i+'"/>').join("")+[[99,47],[89,58],[52,50],[96,72]].map(([i,e])=>'<circle cx="'+i+'" cy="'+e+'" r="1.25"/>').join("")+"</svg>";function m1(i){let e=i("circuit"),t=i("chipStage"),n=t.lastElementChild;i("chipWings").innerHTML=d1+d1;let s,r=1,o=0,a=0,l=0;return(c,h,u,f)=>{let d=c.chamber,p=!f&&d?.mode==="implant",x=Wc(d),g=!f&&!d&&c.time>=ui&&c.chip;if((s!==c||g!==a)&&(r=s===c&&!f?0:1,o=l,a=g,s=c),r=f?1:Math.min(1,r+h/(u?.18:.85)),l=r===1?Number(a):o+(Number(a)-o)*D(r,0,1),c.chipLight=l,e.hidden=!p&&!l,e.hidden)return;e.classList.toggle("installing",p),t.hidden=!p;let m=p?D(x,0,.11)*(1-D(x,.88,1)):l;if(e.style.opacity=m,p){let v=x<.26?"\u540C\u6B65\u5B9A\u4F4D":x<.54?"\u63A5\u5165\u4E2D":x<.78?"\u5EFA\u7ACB\u8FDE\u63A5":"\u690D\u5165\u5B8C\u6210",_=!i("subtitle").hidden&&i("line").textContent||"\u8111\u5185\u63A7\u5236\u82AF\u7247";t.firstElementChild.textContent!==_&&(t.firstElementChild.textContent=_),n.textContent!==v&&(n.textContent=v);let y=D(x,.49,.64);e.style.setProperty("--contact",y),e.style.setProperty("--surge",D(x,.49,.56)*(1-D(x,.56,.82))),e.style.setProperty("--progress",x)}}}var ao=(i,e,t)=>i+(e-i)*t,g1=(i,e,t)=>i+Math.atan2(Math.sin(e-i),Math.cos(e-i))*t,Pu=-1.681,Iu=3.98;function x1(i,e){let{x:t,z:n,angle:s,time:r,phase:o,walk:a}=i,{headYaw:l,headPitch:c,yaw:h,pitch:u,zoom:f,focus:d}=e;return{x:t,z:n,angle:s,time:r,phase:o,walk:a,headYaw:l,headPitch:c,yaw:h,pitch:u,zoom:f,focus:d,sec:0,side:t>.28?1:-1}}function Yc(i){let e=i.sec,t=i.side,n=t>0?.978:-.812,s=ao(i.x,n,D(e,0,.79))*(1-D(e,1.36,2.37)),r=Math.min(-1.035,i.z),o=D(e,2.32,3.21),a=D(e,3.21,Iu),l=ao(i.z,r,D(e,0,.87))-(r-Pu+.443)*D(e,.68,1.78)+(.443-au(o))*D(e,2.03,2.32),c=g1(i.angle,Math.PI,D(e,0,.73)),h=Math.sin(Math.PI*o),u=ao(i.walk,.83,D(e,0,.28))*(1-D(e,1.94,2.35));return{x:s,z:l,sit:o,walk:u,join:a,angle:c,lean:h,side:t}}function yp(i,e,t){let n=i.boarding;n.sec=Math.min(Iu,n.sec+t);let s=n.sec,{x:r,z:o,walk:a,angle:l,sit:c,lean:h}=Yc(n),u=D(s,0,.78),f=D(s,1.58,3.21),d=r-i.x,p=o-i.z,x=Math.hypot(d,p);x>1e-4&&(i.dirX=d/x,i.dirZ=p/x,i.phase+=Math.PI*x/.495),Object.assign(i,{x:r,z:o,angle:l,walk:a,jog:0,stepLength:.495,real:i.real+t,time:ao(n.time,45.99,s/Iu)});let g=Math.atan2(r,3.64+o)*D(s,0,.8),m=ao(n.headPitch,-.13*h,u),v=e.third?g1(n.yaw,Math.PI+.68+.167*Math.cos(i.real*.34),D(s,.64,3.21)):ao(n.headYaw,g,u);return Object.assign(e,{yaw:v,headYaw:e.third?0:v,headPitch:m,pitch:e.third?n.pitch*(1-f):m,zoom:ao(n.zoom,1,f),focus:n.focus*(1-u),inspect:0}),s>=Iu}var xa=Math.PI/180,hr=(i,e,t)=>Math.max(e,Math.min(t,i)),ur=75*xa;function y1(i,e,t,n){if(i.centering=!1,i.third){e>=46?i.spin-=t:i.yaw-=t,i.pitch=hr(i.pitch-n,-1.27,1.07);return}let s=1-i.focus*.76;i.yaw=hr(i.yaw-t*s,-ur,ur),i.pitch=hr(i.pitch-n*s,-76*xa,61*xa)}function _1(i,e){if(i.third)return;let t=1-Math.exp(-e*(i.centering?5.2:32));i.headYaw=hr(i.headYaw+(i.yaw-i.headYaw)*t,-ur,ur),i.headPitch+=(i.pitch-i.headPitch)*t,i.centering&&Math.abs(i.headYaw)+Math.abs(i.headPitch)<.001&&(i.centering=!1),i.focus+=(i.inspect-i.focus)*(1-Math.exp(-e*7.5))}var Lu=(i,e)=>e.third?e.yaw:i.angle-Math.PI+e.headYaw;function v1(i,e,t,n,s,r){let o=Lu(i,e),a=Math.cos(o),l=Math.sin(o);if(!e.third&&!e.centering&&(Math.hypot(t,n)>.04||i.walk>.15)){let c=hr(e.headYaw*(1-Math.exp(-s*13)),-s*5.6,s*5.6);i.angle+=c,e.headYaw-=c,e.yaw=hr(e.yaw-c,-ur,ur)}i.move(t*a+n*l,n*a-t*l,s,r,!e.third)}function M1(i,e,t,n,s,r,o,a){let{time:l,real:c,chamber:h}=t,u=!!h||l>=46&&l<180,f=l<46,d=a?0:Math.sin(c*1.63),p=f&&!a?t.walk:0,x=a?0:oo(l,t.hold),g=u?D(l,56,80)*(1-D(l,158,175)):0,m=h?D(h.sec,6,8)*(1-D(h.sec,65.87,67.6)):0,v=h?D(h.sec,68.23,70.07):0,_=t.imprint&&!h&&l>=154?1-D(l,154.4,159.5):0,y=Math.hypot(n.headYaw,n.headPitch),b=1-D(y,.024,.275),w=a?0:Math.max(v,_)*b,A=u?1:o,T=n.focus*A,S=Math.max(T*b,w),M=a?0:D(l,655.03,657.35)*(1-D(l,667.58,670.4))*b*(1-n.focus),L=M*D(l,659.42,661.04)*(1-D(l,661.71,663.23)),O=s-Math.PI+hr(n.headYaw,-ur,ur),z=u&&!a?Math.sin(Math.PI*D(l,46,47.64)):0,Y=.018*z,K=h&&!a?D(h.sec,.53,1.99)-D(h.sec,2.04,4.08):0,F=h?D(h.sec,2.16,4.8)*(1-D(h.sec,7.41,8.42)):0,q=h&&!a?Math.sin(D(h.sec,7.73,8.48)*Math.PI):0,B=h&&!a?D(h.sec,7.19,8.47)*(1-D(h.sec,20.5,24)):0,J=a?0:D(l,173,177.6)-D(l,180.52,185.1),X=(D(l,730.7,733.41)-D(l,734.4,738.8))*b,ie=hr(n.headPitch+(.385*K+.109*F+.026*q+.107*B+.157*X-.042*J)*b+(r-Y)*(1-S)+(.0028*d+.002*p*Math.sin(t.phase*2))*(1-S)-.008*M+.058*L,-78*xa,58*xa);if(i.position.copy(e.eyeOffset),e.joint.Head.localToWorld(i.position),f&&t.walk>.001){i.position.y+=t.walk*(.051+.013*t.jog+.019*Math.cos(2*t.phase))-.005*p*Math.cos(2*t.phase);let Se=t.walk*.029*Math.sin(t.phase);i.position.x+=Math.cos(s)*Se,i.position.z-=Math.sin(s)*Se}i.position.y+=.0018*d+.012*x-.01*z;let Le=.016+.024*D(-ie,.42,1.22),Ne=p*.007*Math.sin(t.phase);i.position.x+=Math.cos(O)*Ne-Math.sin(O)*Le,i.position.z-=Math.sin(O)*Ne+Math.cos(O)*Le,i.rotation.set(ie,O,p*.004*Math.sin(t.phase)+.018*K-.014*q-.012*J,"YXZ");let be=u?47-5*g-10*m:l>=911?53:l>=767?66:66-22*o;f&&t.boarding&&(be-=19*D(t.boarding.sec,1.78,3.21)),be+=8*K+8*F-3.5*q+J*10;let Ue=D(l,724,732.7)*(1-D(l,909,911));be+=(Math.min(92,Math.max(65,Math.atan(1.42/i.aspect)*2/xa))-be)*Ue,be+=7*X,be+=(28.6-be)*M-7.6*L,be+=Math.min(12,Math.max(0,(1-i.aspect)*21)),be-=x*3.6;let j=h?.keepVisor||t.keepVisor?13.4:u?6.65:4.65,$=Math.max(w,T*b);be+=(j-be)*$,be*=1-.56*n.focus*(1-A*b),i.fov=be,i.near=.012}function b1(i,e){let t=un(1024,512,(x,g,m)=>{x.fillStyle="#180f22",Fs(x,50,36,g-100,312,e),x.font="bold 112px Consolas,monospace",x.textAlign="center",x.fillText("DLF \xB7 "+e,g/2,470)}),n=bn(t,!0),s={value:0},r={value:new lt},o={value:0},a={value:new P};n.side=Mn,n.polygonOffset=!0,n.polygonOffsetFactor=-1,n.polygonOffsetUnits=-1,n.onBeforeCompile=x=>{Object.assign(x.uniforms,{stripe:r,typeX:o,heat:a,showcase:s}),x.fragmentShader=`uniform float showcase; uniform vec4 stripe; uniform vec3 heat; uniform float typeX;
`+x.fragmentShader.replace("#include <map_fragment>",`
      vec2 uv=vMapUv;
      if(showcase>.5)uv=(uv-.5)*vec2(.77,.653)+vec2(.387,.5);
      if(uv.x<0.||uv.x>1.||uv.y<0.||uv.y>1.)discard;
      if(uv.y<.308){
        if(uv.x>typeX)discard;
      }else if(typeX<.001){
        if(uv.x>stripe.y+.001||(uv.x>stripe.x-.001&&(uv.y-stripe.z)*stripe.w<0.))discard;
      }
      vec4 sampleInk=texture2D(map,uv);
      diffuseColor*=sampleInk;
      vec2 dist=(uv-heat.xy)*vec2(2.,1.);
      diffuseColor.rgb+=vec3(1.,.087,.014)*heat.z*exp(-45.*dot(dist,dist));
    `)};let l=Pg(i.joint.Costume,n,e),c=Array.from({length:49},(x,g)=>Array.from({length:5},(m,v)=>Qr(l,g/48,v/4))),h=Qr(l,.5,.49),u=Qr(l,.37,.5),f=Qr(l,.63,.5),d=Qr(l,.5,.88),p=Qr(l,.5,.12);return{subject:i,ink:l,points:c,mid:h,left:u,right:f,top:d,bottom:p,stripe:r,typeX:o,heat:a,showcase:s}}function S1(i,e,t,n){let s=b1(t,os),r=b1(n,$r),o=Z(i),a=Z(o),l=xn(16726093),c=xn(12253945),h=Z(a,1.52,0,-73);I(h,0,1.22,0,.335,2.44,.43,Xe,.047),I(h,-.176,1.56,0,.058,1.61,.29,gn,.025);for(let de of[-1,1])I(h,-.179,1.56,.178*de,.019,1.56,.016,Ze);I(h,-.16,2.03,0,.45,.32,.42,at,.054);for(let de=0;de<6;de++)I(h,-.11,1.74-de*.072,-.222,.071,.027,.009,de<2?Ze:gn);mt(a);let u=Z(o);I(u,0,0,-.086,.115,.11,.171,at,.018);for(let[de,Ie,U,le]of[[-.16,.072,.049,Xe],[-.047,.066,.036,gn],[-.025,.043,.028,Mt],[-.009,.035,.016,Xe],[-.001,.022,.006,l]])we(u,0,0,de,Ie,U,le,28).rotation.x=oe/2;Je(u,0,0,.003,.028,.002,c);for(let de of[-1,1])I(u,de*.058,0,-.085,.007,.018,.09,l);let f=we(o,0,0,0,.047,1,Ct(8556964,.73,.25)),d=we(o,0,0,0,.081,1,at),p=28e-5,x=79e-5,g=we(o,0,0,0,p,1,xn(16733284),10),m=we(o,0,0,0,x,1,new It({color:16717113,transparent:!0,opacity:.46,depthWrite:!1}),10),v=Et(o,0,0,0,16720185,.016,.012,.9),_=Et(o,0,0,0,16777180,.0042,.0042,1),y=Et(o,0,0,0,16743236,.021,.0014,.86),b=Et(u,0,0,.008,16718650,.085,.078,.82),w=Kt(o,new Ni(16720194,0,.082,1.4)),A=new P(0,1,0),T=new P;function S(de,Ie,U){T.subVectors(U,Ie),de.position.lerpVectors(Ie,U,.5),de.scale.y=T.length(),de.quaternion.setFromUnitVectors(A,T.normalize())}let M=new Vt(18,2,.007,.28);M.layers.set(2);for(let de of[g,m,v,_,y,w,u])de.traverse(Ie=>Ie.layers.enable(2));let L=Z(o);I(L,0,0,-.042,1.74,1.077,.078,Xe,.04),I(L,0,0,-.011,1.677,1.017,.031,at,.021);let O=Ot(L,0,.024,.009,1.59,.795,594721),z=I(L,-.738,-.443,.012,.047,.022,.012,Ze),Y=Ht(L,0,-.437,.018,.574,"DLF  /  9574   \xB7   LASER","","#afecff",null,66),K=Ht(L,0,-.437,.018,.574,"DLF  /  9574   \xB7   PASS","","#99ffe1",null,65);for(let de of[-1,1])I(L,de*.753,1.57,-.084,.05,2.31,.066,gn),I(L,de*.839,0,.01,.012,.638,.009,Ze);mt(L);let F=Z(L,0,.024,.019),q=Z(F);for(let de of[-1,1])for(let Ie of[-1,1])I(q,.432*de,.267*Ie,0,.065,.005,.001,c),I(q,.463*de,.238*Ie,0,.004,.061,.001,c);I(F,0,-.371,0,1.47,.01,.001,at);let B=I(F,0,-.371,.002,1,.01,.001,Ze),J=I(F,0,0,0,.006,.492,.001,hi);Et(J,0,0,.001,6225870,9,1.1,.46);let X=new P(1.33,2.03,-73),ie=new P,Le=new P,Ne=new P,be=new P,Ue=new P,j=new P,$=new P,Se=new P,Oe=new P,ge=null;return function(Ie,U,le){let ce=gu(Ie.time),se=U&&ce>=682&&ce<729,re=se?ce:Ie.time,_e=se?D(Ie.time,649,654):U?du(Ie):1,{subject:ve,points:Ee,mid:ot,left:Qe,right:N,top:E,bottom:W,stripe:ne,typeX:V,heat:Q}=se?r:s;if(s.ink.visible=!U||du(Ie)>.035,r.ink.visible=U&&ce>=699.94&&(!se||_e>.035),se?s.heat.value.z=0:r.ink.visible&&(r.typeX.value=1,r.heat.value.z=0),s.showcase.value=U?0:1,_e===1&&(V.value=1),se&&(le=!0),o.visible=U&&re>=682&&re<729,!o.visible){Q.value.z=0;return}let he=D(re,695,698.8)*(1-D(re,703.25,705.23)),xe=he>.001,Re=Ig(_e,se),De=se?_e>0&&_e<1:Ie.laserOn&&Ie.waiting?.[1]==="mark";ne.value.set(Re.left,Re.right,Re.v,Re.down?1:-1),V.value=_e===1?1:Re.text>0?Re.u:0,Q.value.set(Re.u,Re.v,De?.97:0),ve.model.updateMatrixWorld(!0),ot(ie),Ne.subVectors(N($),Qe(Se)).normalize(),be.subVectors(E($),W(Se)).normalize(),Le.crossVectors(Ne,be).normalize(),be.crossVectors(Le,Ne).normalize();let pe=Re.u*48,ue=Re.v*4,fe=Math.floor(pe),Fe=Math.floor(ue);Ue.lerpVectors(Ee[fe][Fe]($),Ee[fe+1][Fe](Se),pe-fe),Oe.lerpVectors(Ee[fe][Fe+1]($),Ee[fe+1][Fe+1](Se),pe-fe),Ue.lerp(Oe,ue-Fe).addScaledVector(Le,6e-4);let Ce=D(_e,0,.052)*(1-D(re,700,700.56));u.position.copy(ie).addScaledVector(Le,.327-.083*Ce).addScaledVector(Ne,-.122+.052*(Re.u-.5)).addScaledVector(be,.048+.02*(Re.v-.5)),u.position.lerp(j.set(1.077,2.03,-73),1-he*(1-D(re,700.32,702.13))),u.lookAt(xe?Ue:$.set(0,2.03,-73)),j.set(0,0,-.177),u.localToWorld(j),S(f,X,j),S(d,X,$.lerpVectors(X,j,.42)),g.visible=m.visible=v.visible=_.visible=y.visible=De;let He=Re.draw?1:.22;if(w.intensity=De?.0035*He:0,b.material.opacity=De?.72+.2*He:.22,De&&(S(g,u.position,Ue),S(m,u.position,Ue),g.scale.x=g.scale.z=p*(le?5.7:1),m.scale.x=m.scale.z=x*(le?5.2:1),v.scale.setScalar(le?.058:.014),_.scale.setScalar(le?.012:.0042),v.position.copy(Ue),_.position.copy(Ue),y.position.copy(Ue),w.position.copy(Ue).addScaledVector(Le,.008),v.material.opacity=(.84+.15*Math.sin(Ie.real*41))*He,y.material.opacity=_.material.opacity=He,g.material.color.set(Re.draw?16735328:9121851),m.material.opacity=.39*He),L.visible=xe&&!le,!L.visible)return;let k=D(re,703.25,705.23);if(L.position.set(1.79*k,1.886+2.15*(1-D(re,695,698.8))+.218*k,-74.56+.499*k),L.rotation.set(-.072,-k*1.33,0),z.material=_e>=1?hi:De?l:Ze,B.material=z.material,B.scale.x=1.47*_e,B.position.x=.735*(_e-1),q.scale.setScalar(1.24-.24*he+.045*Math.sin(_e*oe)),J.visible=re>700.04&&re<701.27,J.position.x=.441-.882*D(re,700.04,701.27),Y.visible=_e<1,K.visible=!Y.visible,!ge){let Pe=navigator.maxTouchPoints?640:960;ge=new Kn(Pe,Pe/2,{samples:navigator.maxTouchPoints?0:2}),O.material=bn(ge.texture),O.material.side=Mn}M.position.copy(ie).addScaledVector(Le,.124-.008*Math.sin(_e*oe)).addScaledVector(be,.004),M.up.copy(be),M.lookAt(ie);let Te=e.getRenderTarget();e.setRenderTarget(ge),e.render(i,M),e.setRenderTarget(Te)}}function Kc(i,e){let t=e[0].world.clone().invert(),n=[],s=$0(e.map(({world:u,width:f,height:d,oval:p})=>{let x=p?new Qa(1,96).scale(f/2,d/2,1):new ai(f,d);return x.computeBoundingBox(),n.push(x.boundingBox.clone().applyMatrix4(u)),x.applyMatrix4(new st().multiplyMatrices(t,u))})),r=navigator.maxTouchPoints>0,o=new Cc(s,{color:12238273,clipBias:.001,textureWidth:r?1024:1664,textureHeight:r?800:1080,multisample:r?0:2});o.getRenderTarget().texture.type=ci,o.matrixAutoUpdate=!1,o.matrix.copy(e[0].world);let a=o.onBeforeRender,l=new Vt;o.onBeforeRender=function(u,f,d){if(!d.view?.offsetX)return a.call(this,u,f,d);l.matrixWorld.copy(d.matrixWorld),l.far=d.far,l.projectionMatrix.copy(d.projectionMatrix),l.projectionMatrix.elements[8]*=-1,a.call(this,u,f,l)},o.camera.layers.enable(1),o.camera.layers.enable(2),o.camera.layers.enable(4),o.layers.set(3),i.add(o);let c=new $s,h=new st;return(u,f,d=0,p=0)=>{if(!f){o.visible=!1;return}(o.matrix.elements[14]!==e[0].world.elements[14]+d||o.matrix.elements[13]!==e[0].world.elements[13]+p)&&(o.matrix.elements[14]=e[0].world.elements[14]+d,o.matrix.elements[13]=e[0].world.elements[13]+p,o.matrixWorldNeedsUpdate=!0),c.setFromProjectionMatrix(h.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse)),o.visible=d!==0||p!==0||n.some(x=>c.intersectsBox(x))}}async function w1(i,e,t,n=async()=>{}){let s=new tu({canvas:i,antialias:!0,powerPreference:"high-performance",alpha:!1});s.outputColorSpace=Xt;let r=new Cr,o=new Vt(55,1,.024,48),a=Rg(s,r);r.background=new We(1188142),r.fog=new qa(1056305,.051),await n(33,"\u6B63\u5728\u88C5\u914D\u4EBA\u5076");let l=await np(e),c=cu(l);await n(55,"\u6B63\u5728\u8FDE\u63A5\u751F\u4EA7\u7EBF"),r.add(c.model);let h=[],u=[],f=Xg(r,h),d=qg(r),p=kg(r,u,l),x=S1(r,s,c,p.lead),g=Wg(c),m=[],v=Z(r);eo(v,m,0,1.68,-74.5,0,2.65,2.41);let _=Kc(r,m),y=Z(r,0,.578,-73),b=Z(r,0,0,-74.51);we(y,0,-.074,0,.526,.142,Xe,64),Je(y,0,.001,0,.495,.008,Ze,!0),Je(y,0,-.007,0,.522,.012,Ye,!0);for(let V=0;V<48;V++){let Q=Z(y,0,0,0,V*oe/24);I(Q,0,.001,.456,.009,.003,V%6?.022:.049,V%6?Ye:rt)}mt(y);for(let V of[-1,1])I(b,V*1.441,2.556,0,.084,4.17,.1,Xe,.016),I(b,V*1.441,2.65,.054,.018,3.82,.018,Ze),I(v,V*1.442,1.672,-74.51,.124,1.355,.17,Ye,.018),I(v,V*1.442,1.672,-74.419,.029,.576,.019,rt);let w=I(v,0,1.72,-74.472,2.636,.008,.006,Ze),A={turn:0,height:.88,angle:-.19,field:41,dist:2.56,orbitFov:47,offset:0},T=new P,S=new Vt,M=new me(1,1),L,O=Kc(r,h),z=Kc(r,u),Y=[];await n(78,"\u6B63\u5728\u6821\u51C6\u76EE\u955C");let K=f1(r,await np(t),c,Y),F=p1(c),q=Kc(r,Y);o.layers.enable(3),c.joint.Portrait.layers.set(1),c.joint.Lily.layers.set(1),c.joint.Costume.layers.set(2),c.joint.Silk.layers.set(2);let{storage:B,frame:J,exit:X,update:ie}=Yg(r),Le=jg(r),Ne=Kc(r,[Le.mirror]),be=rs(r,0,.023,0),Ue=["L","R"].map(V=>({ankle:c.joint["Foot"+V],mesh:rs(r,0,.018,0,.33,.466)})),j=Z(r),$=Je(j,0,0,0,.562,.007,Ze),Se=Et(j,.26,.307,.11,Ti,1.64,1.21,.35);Et(j,-.35,.12,.01,61149,1.8,1.52,.42);let Oe=$t(j,.23,.087,1.91,16763346,1.72,3.5),ge=new P,de=matchMedia("(prefers-reduced-motion: reduce)"),Ie=0,U=0,le=0,ce;function se(){let V=i.clientWidth||innerWidth,Q=i.clientHeight||innerHeight,he=Math.min(devicePixelRatio,1.6,Math.sqrt((navigator.maxTouchPoints?105e4:23e5)/(V*Q)));V===Ie&&Q===U&&le===he||(Ie=V,U=Q,le=he,s.setPixelRatio(he),s.setSize(Ie,U,!1),o.aspect=Ie/U,o.updateProjectionMatrix())}let re=r.background;function _e(V,Q,he,xe){se();let Re=Q==="playing"&&V.boarding?Yc(V.boarding):null;if(!he.third&&V.chamber&&Q==="playing"){let pe=V.chamber.sec,ue=1-D(pe,3.9,5.96)*(1-D(pe,69.76,71.61));he={...he,headYaw:he.headYaw*ue,headPitch:he.headPitch*ue,focus:he.focus*ue}}if(!Re?.join){ne(V,Q,he,xe,Re);return}let De=Math.round(U*(1-Re.join));s.setScissorTest(!0);try{De>0&&(s.setScissor(0,0,Ie,De),ne(V,Q,he,xe,Re)),s.setScissor(0,De,Ie,U-De),ne({...V,time:46},Q,he,xe,Re)}finally{s.setScissorTest(!1),s.setScissor(0,0,Ie,U)}}let ve=cg(c.joint),Ee=0,ot=0,Qe,N=0,E=0,W=1;function ne(V,Q,he,xe,Re){let De=Q==="finale"?V.coda:0,pe=De&&!de.matches?D(De,0,1.76):0;if(pe){let ut=1-pe;he={...he,headYaw:he.headYaw*ut,headPitch:he.headPitch*ut,pitch:he.pitch*ut,spin:to(he.spin)*ut,zoom:1+(he.zoom-1)*ut,focus:he.focus*ut}}let ue=Q==="menu"||Q==="select",fe=ue?310:V.time,Fe=V.real,Ce=Bi(fe),He=!ue&&V.chamber,k=!ue&&V.waiting?.[1]==="fitting",Te=!ue&&V.waiting?.[1]==="pose",Pe=de.matches||Qe!==V?1:1-Math.exp(-xe*8);Ee+=(Number(Te)-Ee)*Pe,ot+=(+!!V.faceView-ot)*Pe,k&&!he.third&&(he={...he,third:!1,headPitch:0,headYaw:0,focus:0}),o.view?.enabled&&o.clearViewOffset();let Be=D(fe,703.25,707)*(1-D(fe,707.12,709.92)),Me=D(fe,704.18,706.45)*(1-D(fe,707.6,710));v.visible=Me>0&&!he.third,b.visible=Me>0,v.position.y=3.51*(1-Me),w.visible=fe>=706.1&&fe<707,w.position.y=2.84-2.32*D(fe,706.1,707),y.visible=Be>0,y.position.y=.578-.41*(1-Be);let ae=!ue&&fe<46,qe=ae,tt=ue||fe>=265&&fe<767,yt=!ue&&Eu(fe),wt=!ue&&!!(He?.keepVisor||V.keepVisor)&&!(Ee*ot>.42),fn=fe>=767&&fe<911,sn=fe>=911;f.root.visible=qe,d.root.visible=Ce===2,p.root.visible=tt,Le.hall.visible=sn,B.visible=fn,j.visible=ue;let mi=0,ln=0,_n=0,Sn=oe;tt&&(_n=p.update(fe,Fe,V,ue),ln=.58),qe&&(f.update(fe,Fe),_n=ae?V.z:-1.68,mi=ae?V.x:0,Sn=ae?V.angle:oe),Ce===2&&d.update(fe,Fe),fn&&ie(fe,Fe,!he.third),fn&&(Sn=oe-.51*D(fe,899,902)-Math.max(-.58,Math.min(.58,V.spin)),ln=.13+V.lift,J.rotation.y=Sn-oe,J.position.y=ln,J.visible=!0),sn&&(Sn=oe,_n=1.16,ln=.18,Le.update(fe,Fe,he.third,V.returning,De,de.matches));let Xn=he.third,Wi=!ue&&!Xn,Gs=ae?-.164:yt?-.113:-.056,Xi=0;Re&&(Gs=-.164+.051*Re.sit),tt&&!ue&&(Xi=mu(fe),Sn=oe+Xi,p.turn(Sn),Gs-=.072*Math.abs(Math.sin(Xi))),fn&&(Gs-=.18*D(fe,899,903)),sn&&(Gs=-.148-.067*D(fe,915,919));let qn=_u(fe);if(Re&&(qn.sit=Re.sit),yt&&(qn.sit=1-D(fe,175.24,178.44),_n=-au(qn.sit)),ue)ce??=Eg(),c.fx.imprint.value=ce(xe),ln=.729,Sn=.37+Math.sin(Fe*.33)*.053,Object.assign(qn,{look:-.39,pitch:.022,wind:.15+.068*Math.sin(Fe),gesture:0});else{ce=null;let ut=c.fx.imprint;He?ut.value=D(He.sec,66.19,66.74):((E!==Number(V.neon)||Qe!==V)&&(E=Number(V.neon),N=ut.value,W=Qe!==V?1:0),W=Math.min(1,W+xe/(de.matches?.18:.78)),ut.value=W===1?E:N+(E-N)*D(W,0,1)),Object.assign(qn,{look:Wi?he.headYaw*.75*(1-qn.freeze):0,pitch:-(Wi?he.headPitch*.61:he.pitch*.24)*(1-qn.freeze),gesture:fe>=315?V.pose:0,phase:V.phase,walk:ae?V.walk:0,jog:V.jog,stepLength:V.stepLength,lateral:V.dirX*Math.cos(Sn)-V.dirZ*Math.sin(Sn),forward:V.dirX*Math.sin(Sn)+V.dirZ*Math.cos(Sn)})}c.model.position.set(mi,ln,_n),c.model.rotation.y=Sn,qn.inhale=oo(fe,V.hold),c.pose(Fe,qn),c.expression(!ue&&fe>=326?V.expression:0,Qe===V&&!de.matches?xe:null),De&&c.fx.blink.value.lerp(M,D(De,2.75,3.54)),ve(qn.gesture,Qe===V&&!de.matches?xe:null),Qe=ue?null:V,ue&&(c.joint.ArmL.rotation.y+=.39,c.joint.ArmL.rotation.x-=.086),g(V.kit,fe,Fe,de.matches,he.third),K(He,Fe,he.third,fe,qn.inhale,de.matches,wt,V.reflectedLine,fe>=707&&V.visorOpen),F(He,!ue&&V.chipLight||0,de.matches,Fe,he.third),o.layers.disable(1),o.layers.enable(2),o.layers.disable(4),Wi||o.layers.enable(1),(!Wi||He&&ga(He.sec,wt)<.86)&&o.layers.enable(4),be.visible=ae||Ce===2,be.position.set(mi,.02,_n),be.material.opacity=ae?.54:.88;for(let{ankle:ut,mesh:Bt}of Ue)Bt.visible=ae||yt,Bt.visible&&(ge.set(0,0,.051),ut.localToWorld(ge),Bt.position.set(ge.x,.019,ge.z),Bt.rotation.set(-oe*.5,Sn,0,"YXZ"),Bt.material.opacity=.91-.73*D(ge.y,.132,.234));re.set(sn?4404281:fn?131333:1253167),r.fog.color.set(ue?1385272:sn?2628930:fn?131332:1320764),r.fog.density=ue?.107:fn?.152:qe?.055:sn?.026:.044;let pr=fn?.315+.12*D(fe,890,902):Ce===2?.49:ue?.79:sn?.31+.43*D(fe,911,913)-.68*D(De,2.4,4.5):1;if(r.environmentIntensity=pr*.84,r.children[0].intensity=.83*pr,a.key.intensity=1.5*pr,a.rim.intensity=(ue?2.5:1.24)*pr,o.near=.024,ue){let ut=o.aspect<.88,Bt=ut?2.18:1.79;j.position.set(.013,ln+1.255,_n-.34),$.rotation.y=.11,Se.material.opacity=.34+.06*Math.cos(Fe),o.position.set(.13+Math.sin(Fe*.26)*.027,ln+1.298,_n+Bt);let en=ut?-.062:Math.max(-.69,-.225*o.aspect);o.lookAt(en,ln+(ut?.997:1.202),_n),o.fov=ut?39:34}else if(Xn){let ut=yt?D(fe,78,87)-D(fe,148,158):0,Bt=D(fe,695,699)*(1-D(fe,705,710)),en=Re?.sit||0,wn=(yt?1.85-.683*ut:ae?2.84-.99*en:sn?2.94:fn?2.84:Ce===2?2.14:2.666+.66*D(fe,724,732)-1.13*Bt)*he.zoom,qi=ae?he.yaw:oe+he.spin-.53*Bt-(.78-.408*D(fe,731,735))*(D(fe,720,727)-D(fe,745,751))+Xi*(tt?Ce===5?1.39:.8:0)+(yt?.19+.49*(1-D(fe,86,92))+.167*Math.cos(Fe*.34):0),Yi=Math.min(1.36,Math.max(-.52,(ae?.181+.005*en:sn?.117:.186)-he.pitch));if(ge.set(mi,ln+(yt?.863+.149*ut+.18*D(fe,175,179):Ce===2?.873:ae?1.021-.158*en:.946),_n),ge.x+=.214*Bt,ge.y+=.216*Bt+.505*(D(fe,728,732)-D(fe,734,738)),o.position.set(mi+Math.sin(qi)*wn*Math.cos(Yi),ge.y+Math.sin(Yi)*wn,_n+Math.cos(qi)*wn*Math.cos(Yi)),qe&&(o.position.z=Math.min(4.95,Math.max(-3.449,o.position.z)),o.position.x=Math.max(-4.43,Math.min(4.43,o.position.x))),tt&&(o.position.x=Math.min(2.18,o.position.x),Ce===5&&Math.abs(o.position.z+38.92)<1.44&&(o.position.x=Math.min(1.494,o.position.x))),qe&&o.position.z<.32&&(Math.abs(mi)>1.17?o.position.z=.32:o.position.x=Math.max(-1.19,Math.min(1.19,o.position.x))),Ce===2&&o.position.clampLength(0,2.62),Re)o.position.z=Math.max((ae?Pu:0)-1.405,o.position.z),o.position.x=$o.clamp(o.position.x,-1.132,1.132);else if(yt){o.position.z=Math.max(-1.405,o.position.z);let C=1.132+2*D(fe,46,48);o.position.x=$o.clamp(o.position.x,-C,C)}o.position.y=Math.max(.25,Math.min(qe?2.59:4.264,o.position.y)),o.lookAt(ge),o.fov=yt?47-11*ut:ae?57-10*en:47+10*D(fe,724,734)*(1-D(fe,754,764)),qe&&Re&&(o.fov+=19*D(V.boarding.sec,1.47,2.11)*(1-D(V.boarding.sec,2.28,3.21)))}else{let ut=tt&&Ce!==7?Math.abs(Math.sin(Xi)):0;if(M1(o,c,V,he,Sn,Gs,ut,de.matches),He&&!de.matches){let Bt=D(He.sec,9,14.5)*(1-D(He.sec,20.5,24.5));o.fov-=Bt*5.5}if(He&&He.sec>=24.5){let Bt=D(He.sec,24.5,27.1)*(1-D(He.sec,65.79,67.37)),en=36+He.slot*5,wn=He.mode==="reply"?D(He.sec,en,en+.48)*(1-D(He.sec,en+2.86,en+3.74)):He.mode==="end"?D(He.sec,60.8,61.6)*(1-D(He.sec,62.45,63.8)):0;if(o.fov+=(14.3-3.3*wn-o.fov)*Bt,o.rotation.x+=(-.051+.013*wn-o.rotation.x)*Bt,He.mode==="implant"){let qi=Wc(He),Yi=D(qi,0,.28)*(1-D(qi,.78,1));o.rotation.x+=.052*Yi,de.matches||(o.fov-=2.4*Yi-1.48*Math.sin(oe*D(qi,.47,.71)))}}}if(Xn&&!ue&&kn(He)&&(o.fov=o.aspect<1?58:48,o.setViewOffset(Ie,U,Ie<U?0:-Ie*.19,Ie<U?U*.225:0,Ie,U)),Xn&&!ue&&o.aspect<.85&&(o.fov+=11),Ee>.001&&tt&&!ue){let ut=Ie<U,Bt=ot,en=Ee;if(Xn){let wn=.512*Bt*en;o.position.y+=wn,ge.y+=wn,o.lookAt(ge),o.fov+=((ut?26:12)-o.fov)*Bt*en}else{let wn=1-D(Math.hypot(he.headYaw,he.headPitch),.045,.24);o.fov+=((ut?41-27*Bt:25-18*Bt)-o.fov)*en*wn,o.rotation.x+=(-.131+.129*Bt-o.rotation.x)*en*wn}o.setViewOffset(Ie,U,ut?0:.111*Ie*en,ut?U*.101*en:0,Ie,U)}if(Be){let ut=Ie<U,Bt=V.kitFrame||(V.kitClose?1:0),en=[[.9,ut?-.223:-.204,ut?80:44,2.71,48,0],[1.456,-.006,ut?32:17.1,1.07,39,0],[1.316,-.047,ut?17:9.7,.85,30,0],[.96,-.164,ut?43:23,1.87,39,.147]][Bt],wn=de.matches||V!==L?1:1-Math.exp(-xe*9.2),[qi,Yi,C,H,ee,te]=en;for(let[Ge,$e]of Object.entries({height:qi,angle:Yi,field:C,dist:H,orbitFov:ee,offset:te}))A[Ge]+=($e-A[Ge])*wn;A.turn+=to((V.kitAngle||0)-A.turn)*wn,L=V;let G=to(A.turn)*Be;c.model.rotation.y+=G,y.rotation.y=G;let Ae=ut?0:Ie*.181,ze=ut?U*.22:0;if(Xn){let Ge=oe+he.spin*(1-Be),$e=.046-he.pitch,nt=A.dist*he.zoom;ge.set(mi,ln+A.height,_n),T.set(mi+Math.sin(Ge)*nt*Math.cos($e),ge.y+Math.sin($e)*nt,_n+Math.cos(Ge)*nt*Math.cos($e)),S.position.copy(T),S.lookAt(ge),o.position.lerp(T,Be),o.quaternion.slerp(S.quaternion,Be),o.fov+=(A.orbitFov*(ut?1.74:1)-o.fov)*Be}else o.rotation.x+=(A.angle-o.rotation.x)*Be,o.rotation.y*=1-Be,o.fov+=(A.field-o.fov)*Be,k&&o.layers.disable(2);let je=A.offset/(2*Math.tan(o.fov*oe/360)*(Xn?A.dist:3.09));o.setViewOffset(Ie,U,(Ae+(Xn?1:-1)*U*je)*Be,ze*Be,Ie,U)}else L=null;if(pe){let ut=D(De,.15,3.38);Xn?(ge.set(mi,ln+1.39,_n),S.position.copy(o.position),S.lookAt(ge),o.quaternion.slerp(S.quaternion,ut)):o.rotation.x+=(-.037-o.rotation.x)*ut,o.fov+=((Xn?17:14)/Math.min(1,Math.max(.55,o.aspect))-o.fov)*ut}o.updateProjectionMatrix(),o.updateMatrixWorld(),O(o,qe,Re?.sit*(3.64+Pu-1.526)||0),q(o,yt),_(o,v.visible,0,v.position.y),z(o,tt&&!ue),Ne(o,sn&&Wi),x(V,!ue,Xn),s.render(r,o)}return{draw:_e,renderer:s,cam:o,hero:c,exit:X}}var _p={paper:[.17,.94,1.65,.21],stamp:[1.938,2.44,1.48,0],lower:[3.403,5.69,3.75,.26],magnet:[6.04,6.66,1.42,0],carriage:[7.926,11.076,3.04,.34],stop:[11.08,11.59,1.52,0],probe:[12.944,14.24,3.95,.34],sweep:[16.855,19.55,2.14,-.46],pass:[19.916,20.61,2.7,0],stars:[21.9,25.477,5.32,.66],ticket:[25.731,26.73,1.52,.08]};var Du={step:[.89,1.34],step2:[1.94,2.44],button:[4.41,5.18],latch:[6.862,7.53],press:[8,11.2],laser:[12,15.54],mist:[16,18.4],water:[20,23.96],fan:[24.11,26.91],pack:[28,30.9],seal:[30.81,31.99],equip:[0,2.36],bell:[3,5.94],power:[6,8.99],pearl:[16.02,16.82],burst:[18.04,19.47]};function co(i,e,t,n=0,s=.71){let r=i.createBiquadFilter();return r.type=e,r.frequency.value=t,r.Q.value=s,r.gain.value=n,r}function T1(i,e,t,n,s,r){let o=i.createDynamicsCompressor();for(let[a,l]of Object.entries({threshold:e,knee:t,ratio:n,attack:s,release:r}))o[a].value=l;return o}var Nu=class{constructor(e,t){this.bank=e,this.pref=t,this.speech=new Audio,this.transients=new Set,this.epoch=0,this.line=""}start(){if(!this.ctx){let e=this.ctx=new AudioContext,t=T1(e,-5,5,8,.003,.14),n=e.createGain(),s=e.createWaveShaper();n.gain.value=.39,s.curve=Float32Array.from({length:4097},(f,d)=>{let p=d/1024-2,x=Math.abs(p);return x<=.64?p:Math.sign(p)*(.64+.19*Math.tanh((x-.64)/.19))}),s.oversample="2x",t.connect(n).connect(s).connect(e.destination),this.voice=e.createGain(),this.voice.connect(t),this.dialog=e.createGain();let r=e.createGain();r.gain.value=1.19,this.dialog.connect(co(e,"highpass",78)).connect(co(e,"peaking",285,-1.25,.9)).connect(co(e,"peaking",2650,1.55,.76)).connect(T1(e,-15,9,2,.008,.15)).connect(r).connect(this.voice);let o=this.reflections=e.createGain();o.gain.value=0;let a=e.createConvolver(),l=e.createBuffer(2,Math.floor(e.sampleRate*1.36),e.sampleRate),c=9574;for(let f=0;f<2;f++){let d=l.getChannelData(f);for(let p=0;p<d.length;p++){c=Math.imul(1664525,c)+1013904223|0;let x=p/e.sampleRate-.032;d[p]=x>0?c/2147483648*Math.exp(-4.6*x)*Math.min(1,95*x):0}}a.buffer=l;let h=e.createGain();h.gain.value=.29;let u=this.dialog.connect(o).connect(co(e,"highpass",255)).connect(co(e,"lowpass",5900));u.connect(a).connect(h).connect(this.voice);for(let[f,d,p]of[[.152,.21,-.55],[.291,.148,.63],[.48,.078,-.29]]){let x=e.createDelay(),g=e.createGain(),m=e.createStereoPanner();x.delayTime.value=f,g.gain.value=d,m.pan.value=p,u.connect(x).connect(g).connect(m).connect(this.voice)}e.createMediaElementSource&&(this.foreground=e.createMediaElementSource(this.speech),this.foreground.connect(this.dialog)),this.mix=e.createGain(),this.duck=e.createGain(),this.mix.connect(this.duck).connect(t),this.air=e.createGain(),this.air.gain.value=0,this.wind=co(e,"lowpass",1600),this.air.connect(co(e,"highpass",190)).connect(this.wind).connect(this.mix),this.room=e.createStereoPanner(),this.room.connect(this.mix),this.motor=e.createGain(),this.motor.gain.value=0,this.motor.connect(this.room),this.pool=e.createGain(),this.pool.gain.value=0,this.pool.connect(this.mix),this.ready=Promise.all(["foley","belt","gear","bath","cues"].map(async f=>{this[f]=await e.decodeAudioData(tp(this.bank[f]))})).then(()=>{let f=e.createBufferSource();f.buffer=this.belt,f.loop=!0,f.loopStart=.5,f.loopEnd=17.5,f.connect(this.motor),f.start();let d=e.createBufferSource();d.buffer=this.bath,d.loop=!0,d.loopStart=.88,d.loopEnd=15.55,d.connect(this.pool),d.start(0,.88)})}this.ctx.resume(),this.level()}level(){let{mute:e,voiceVolume:t,effectVolume:n}=this.pref;this.speech.volume=this.foreground?1:e?0:t*.01,this.ctx&&(this.voice.gain.setTargetAtTime(e?0:t*.01,this.ctx.currentTime,.012),this.mix.gain.setTargetAtTime(e?0:n*.01,this.ctx.currentTime,.012),this.ducking=null)}balance(){let e=!this.pref.mute&&this.pref.voiceVolume>0&&!this.speech.paused;e!==this.ducking&&(this.ducking=e,this.duck.gain.setTargetAtTime(e?.53:1,this.ctx.currentTime,e?.052:.32))}face(e){if(!this.room)return;let t=.62*Math.sin(e);Math.abs(t-(this.lastPan||0))<.004||(this.lastPan=t,this.room.pan.setTargetAtTime(t,this.ctx.currentTime,.067))}stop(){this.speech.pause(),this.ctx&&this.ctx.suspend()}reset(){this.marking(!1),this.skipped="",this.inhaling=null,this.speech.pause(),this.line="",this.epoch++;for(let e of this.transients)e.stop();this.transients.clear(),this.pool&&(this.pool.gain.cancelScheduledValues(this.ctx.currentTime),this.pool.gain.setValueAtTime(0,this.ctx.currentTime))}mixCue(e){let t=this.ctx.currentTime,n=/^cv(R[123]|Oath)/.test(e);this.reflections.gain.setValueAtTime(n?1:0,t),this.dialog.gain.setValueAtTime((this.bank.voices[e].gain||1)*(n?.93:1),t)}cue(e,t=1,n=0){let s=this.bank.voices[e];this.skipped="",!(!s||!this.ctx||this.pref.mute)&&(this.speech.pause(),this.mixCue(e),this.speech.src="data:audio/"+s.mime+";base64,"+s.data,n>0&&(this.speech.currentTime=n),this.speech.playbackRate=Math.min(2,Math.max(1,t)),this.speech.preservesPitch=!0,this.speech.play().catch(()=>{}),this.line=String(e))}remaining(e){return!e||this.pref.mute||this.line!==e||this.speech.paused||this.speech.ended?0:Math.max(.01,((this.speech.duration||this.bank.voices[e].duration)-this.speech.currentTime)/this.speech.playbackRate)}resumeLine(){this.line&&!this.speech.ended&&this.speech.play().catch(()=>{})}skipLine(e){this.skipped=e,this.speech.pause(),this.line="",this.balance()}dimMachines(){if(!this.motor)return;let e=this.ctx.currentTime;for(let t of[this.motor,this.pool,this.air])t.gain.setTargetAtTime(0,e,.32)}source(e,t,n,s,r,o,a){let l=this.ctx,c=l.createBufferSource(),h=l.createGain(),u=l.createStereoPanner();return c.buffer=this[e],u.pan.setValueAtTime(t,r),u.pan.linearRampToValueAtTime(n,r+s),c.connect(h).connect(u).connect(a),h.gain.setValueAtTime(0,r),h.gain.linearRampToValueAtTime(o,r+.009),h.gain.setValueAtTime(o,r+s*.78),h.gain.linearRampToValueAtTime(0,r+s),this.transients.add(c),c.onended=()=>{this.transients.delete(c),c.disconnect(),h.disconnect(),u.disconnect()},c}afterDecode(e){let t=this.epoch;this.ready.then(()=>{t===this.epoch&&e()})}inhale(e){if(!this.foley||this.pref.mute)return;let t=this.ctx.currentTime;if(!this.inhaling&&e>.003){let n=this.inhaling=this.ctx.createBufferSource();n.buffer=this.foley,n.loop=!0,n.loopStart=Du.mist[0]+.15,n.loopEnd=Du.mist[1]-.21,n.connect(this.air),n.start(t,n.loopStart),this.transients.add(n),n.onended=()=>{this.transients.delete(n),n.disconnect()}}this.inhaling&&(this.inhaling.playbackRate.setTargetAtTime(.68+.32*e,t,.055),this.wind.frequency.setTargetAtTime(1300+2450*e,t,.08),this.air.gain.setTargetAtTime(.46*Math.sqrt(e)*(1-e**6),t,.045),e<=.003&&(this.inhaling.stop(t+.21),this.inhaling=null))}marking(e,t=0){if(!e||this.pref.mute){this.laser&&(this.laser.stop(),this.laser=null);return}if(this.laser){let a=t<.035?.78:t<.806?1.07+.068*Math.sin(t*245):1.28;this.laser.playbackRate.setTargetAtTime(a,this.ctx.currentTime,.021);return}if(!this.foley)return;let[n,s]=Du.laser,r=this.ctx.currentTime,o=this.source("foley",-.29,-.19,4,r,.42,this.room);o.loop=!0,o.loopStart=n,o.loopEnd=s,o.start(r,n),this.laser=o}play(e,t=.57,n=1,s=0){let r=_p[e]||Du[e];if(!this.ctx||!r||this.pref.mute)return;let o=_p[e]?"cues":["equip","bell","power"].includes(e)?"gear":["pearl","burst"].includes(e)?"bath":"foley";if(!this[o])return this.afterDecode(()=>this.play(e,t,n,s));let a=o==="foley"&&!["button","step","step2"].includes(e)||["carriage","probe","sweep","pass"].includes(e),[l,c,h=1,u=0]=r,f=this.ctx.currentTime,d=this.source(o,s,s+u,(c-l)/n,f,t*h,a?this.room:this.mix);d.playbackRate.value=n,d.start(f,l,c-l)}sync(e,t=0){if(!this.ctx)return;let n=Math.max(0,Math.min(1,(t-7)/4,(69-t)/5));this.pool.gain.setTargetAtTime(n*30,this.ctx.currentTime,.17),this.motor.gain.setTargetAtTime((e<180?.045:e>764?.094:.28)*(1-n),this.ctx.currentTime,.16),this.balance()}};function A1(i,e,t,n){let s=!1,r=!1,o=!1,a=0,l=0,c,h;i.volume=0,i.src="data:audio/"+e.mime+";base64,"+e.data;let u=()=>Math.min(1,Math.max(0,t.musicVolume*.01));function f(v){l=v,h?h.gain.value=v:i.volume=v}function d(v,_){cancelAnimationFrame(a);let y=performance.now(),b=l,w=A=>{let T=Math.max(0,Math.min(1,(A-y)/_));f(b+(v-b)*T*T*(3-2*T)),T<1?a=requestAnimationFrame(w):v||i.pause()};a=requestAnimationFrame(w)}function p(v){r!==v&&(r=v,n())}function x(){!s||t.mute||!u()||document.hidden||o||(!h&&i.volume===1&&l===0&&window.AudioContext&&(c=new AudioContext,h=c.createGain(),h.gain.value=0,c.createMediaElementSource(i).connect(h).connect(c.destination)),c?.state==="suspended"&&c.resume().catch(()=>{}),!(!i.paused&&!r)&&(o=!0,i.play().then(()=>{s&&!t.mute&&!document.hidden&&u()?(p(c?.state==="suspended"),d(u(),850)):i.pause()}).catch(v=>{s&&!t.mute&&v.name==="NotAllowedError"&&p(!0)}).finally(()=>{o=!1})))}function g(v=s){s=v,t.mute||!u()||document.hidden?(cancelAnimationFrame(a),i.pause(),f(0),p(!1)):s?i.paused||r?x():d(u(),210):(p(!1),i.paused||d(0,490))}let m=v=>{v.target.closest?.("#audio")||v.code==="KeyM"||s&&(r||i.paused)&&x()};for(let v of["pointerdown","pointerup","keydown"])window.addEventListener(v,m,!0);return document.addEventListener("visibilitychange",()=>g()),{update:g,retry:x,blocked:()=>r}}var Uu=document.getElementById("loading"),E1=document.getElementById("loadText"),R1=document.getElementById("progress"),gS=document.getElementById("loadPercent");function vp(i,e){let t=Math.floor(Math.max(0,Math.min(i,100)));R1.getAttribute("aria-valuenow")!==String(t)&&(Uu.style.setProperty("--loaded",t),gS.textContent=t+"%",R1.setAttribute("aria-valuenow",t)),E1.textContent!==e&&(E1.textContent=e)}function C1(){if(vp(100,"\u5B9E\u9A8C\u5BA4\u5DF2\u5C31\u7EEA"),matchMedia("(prefers-reduced-motion: reduce)").matches)return;Uu.classList.add("dawnReady");let i=()=>Uu.classList.remove("dawnReady"),e=Uu.getAnimations().find(t=>t.animationName==="dawnOut");e?e.finished.then(i,i):i()}function I1(i,e,t,n){let s={...Object.fromEntries(e.script),...e.actions},r=i.querySelector("#line"),o=i.querySelector("#reply"),a=matchMedia("(prefers-reduced-motion: reduce)");function l(c,h){if(c.textContent!==h){if(c===r&&h){let u=h.match(/[^，。？！]+[，。？！]*/gu)||[h];c.replaceChildren(...u.map(f=>{let d=document.createElement("i");return d.textContent=f,d}))}else c.textContent=h;!h||a.matches||(c.getAnimations().forEach(u=>u.cancel()),c.animate([{opacity:.34,translate:"0 .16em"},{opacity:1,translate:"0 0"}],{duration:195,easing:"cubic-bezier(.18,.72,.28,1)"}))}}return(c,h,u="")=>{if(!n.captions||c&&t.skipped===c){i.hidden=!0;return}let f=e.voices[c],d=s[c]||"";if(f&&d){let g=t.line===c&&!t.pref.mute,m=g&&t.speech.currentTime>0?t.speech.currentTime:h,v=g&&t.remaining(c)>0,_=Math.max(2.65,Math.min(8,d.length*.246),f.duration+.28);if(m<-.13||!v&&h>_)d="";else if(f.cut){let[y,b]=f.cut;d=m<b?d.slice(0,y):d.slice(y)}}let p=s[u]||"";i.hidden=!d&&!p,i.dataset.size!==n.captionSize&&(i.dataset.size=n.captionSize);let x=f?.who==="C"?"doll":f?.who==="A"?"system":"guide";r.dataset.voice!==x&&(r.dataset.voice=x),l(r,d),l(o,p)}}var xS=[[180,3.25,3.68,"airlock"],[265,1.84,2.04,"gate"],[767,2.9,2.8,"case"],[911,2.32,2.1,"gate"]];function yS(i){for(let[e,t,n,s]of xS){if(i<e-t||i>e+n)continue;let r=D(i,e-t,e-.12)*(1-D(i,e+.12,e+n));return{kind:s,amount:r}}}function P1(i,e){let t=matchMedia("(prefers-reduced-motion: reduce)"),n=document.createElement("div");n.id="transfer",n.innerHTML='<div class="bulkhead"></div><div class="bulkhead"></div><i></i>',i.after(n),n.hidden=!0;function s(o){e.getAnimations().forEach(c=>c.cancel()),e.hidden=!1;let a=t.matches?[{opacity:1},{opacity:0}]:[{opacity:1,transform:"scaleY(1)"},{opacity:1,offset:.09},{opacity:0,transform:"scaleY(1.6)"}],l=e.animate(a,{duration:t.matches?125:o,easing:"cubic-bezier(.31,.02,.26,.99)"});l.onfinish=()=>{e.hidden=!0}}function r(o){let a=yS(o);if(!a){n.hidden=!0;return}if(n.className!==a.kind&&(n.className=a.kind),n.hidden=!1,a.kind==="airlock"){let l=t.matches?1:D(o,176.86,179.57)-D(o,180.43,183.09),c=D(o,179.51,180.51);n.style.opacity=t.matches?a.amount:1,n.style.setProperty("--travel",(l-1)*103+"%"),n.style.setProperty("--light","rgb("+(252-144*c)+","+(126+104*c)+","+(193+61*c)+")"),n.style.setProperty("--steam",.55*(D(o,179.96,180.72)-D(o,181.19,183.65)));return}n.style.opacity=a.kind==="gate"&&!t.matches?D(a.amount,0,.42):a.amount,n.style.setProperty("--panel",t.matches?"0%":(a.amount-1)*101+"%")}return{open:s,draw:r}}var _S={chair:6,breath:5,wash:5,send:5,resin:5,fan:9,dip:5,test:8,mark:5,box:5,light:9,price:18,answer:9,oath:6,gear:12,fitting:30},vS=["","","answer","oath","gear"];function Mp(i){if(i.boarding||i.returning||i.time>=926)return"";if(i.time<46)return i.near?"chair":"";if(i.chamber)return Bs(i.chamber)?vS[i.chamber.step]:"";let e=i.waiting?.[1];return e==="pose"||e==="price"&&i.cancelled?"":e||""}var Fu=class{constructor(){this.reset()}reset(){this.key="",this.left=this.total=0,this.active=!1}update(e,t){return e?(e!==this.key&&(this.key=e,this.active=!1,this.left=this.total=_S[e]),this.left=Math.max(0,this.left-t),this.active=this.left===0):(this.reset(),!1)}correct(e){let t=e.chamber;switch(this.key){case"answer":return cs[t.matched][2];case"gear":return t.choice;case"fan":(e.fan<60||e.fan>75)&&(e.fan=65);break}}};function L1(i,e,t){let n=i.querySelector("#voiceToggle"),s=i.querySelector("#voiceList"),r=n.querySelector("span"),o=n.querySelector("small"),a=Object.keys(e.bank.actions).filter(x=>/^doll\d+$/.test(x)).sort(),l=String(a.length).padStart(2,"0");o.textContent=l;let c=()=>a.includes(e.line)&&!e.speech.paused&&!e.speech.ended?e.line:"";function h(x){s.hidden=!x,n.setAttribute("aria-expanded",String(x))}function u(x){if(e.pref.mute||!Number(e.pref.voiceVolume)){t("\u8BF7\u5148\u5F00\u542F\u914D\u97F3\u97F3\u91CF",2.5),r.textContent="\u914D\u97F3\u5DF2\u9759\u97F3";return}x===c()?(e.speech.pause(),e.line=""):(e.cue(x),i.clientWidth>i.parentElement.clientWidth*.55&&h(!1))}let f=a.map((x,g)=>{let m=document.createElement("button");m.type="button",m.dataset.line=x;let v=e.bank.actions[x];return m.innerHTML='<small></small><span></span><i aria-hidden="true"></i>',m.firstChild.textContent=String(g+1).padStart(2,"0"),m.children[1].textContent=v,m.setAttribute("aria-pressed","false"),m.onclick=()=>u(x),s.append(m),m});n.onclick=()=>h(s.hidden);let d="";function p(x){let g=x.time>=911&&x.time<926&&!x.returning;if(i.hidden=!g,!g){s.hidden||h(!1);return}let m=c();!e.pref.mute&&Number(e.pref.voiceVolume)&&r.textContent!=="\u4EBA\u5076\u8BED\u97F3"&&(r.textContent="\u4EBA\u5076\u8BED\u97F3"),m!==d&&(f.forEach((v,_)=>v.setAttribute("aria-pressed",String(a[_]===m))),o.textContent=m?String(a.indexOf(m)+1).padStart(2,"0")+" / "+l:l,i.classList.toggle("speaking",!!m),d=m),m&&i.style.setProperty("--progress",Math.min(100,100*e.speech.currentTime/e.bank.voices[m].duration)+"%")}return{update:p,current:c,get open(){return!i.hidden&&!s.hidden},get busy(){return this.open||!!c()},close(){h(!1)},key(x){if(!this.open)return!1;if(x==="Escape")return h(!1),n.focus(),!0;let g=a[Number(x.match(/^Digit([1-5])$/)?.[1])-1];return g?(u(g),!0):!1}}}function D1(i,e){let t=i.closest(".panel"),n=null;function s(o){if(!e()||o.touches.length!==1)return;o.preventDefault();let a=o.touches[0];n={x:a.clientX,y:a.clientY,id:a.identifier,top:t.scrollTop,axis:"",initial:i.value}}function r(o){if(!n)return;let a=Array.from(o.changedTouches).find(h=>h.identifier===n.id);if(!a||!e())return;o.preventDefault();let l=a.clientY-n.y,c=n.x-a.clientX;if(!n.axis&&Math.hypot(l,c)>5&&(n.axis=Math.abs(l)>Math.abs(c)?"adjust":"scroll"),n.axis==="scroll")t.scrollTop=n.top-c;else if(n.axis==="adjust"||o.type==="touchend"){let h=i.getBoundingClientRect(),u=Math.max(0,Math.min(1,(a.clientY-h.top-8)/Math.max(1,h.height-16))),f=i.value;i.value=Number(i.min)+(Number(i.max)-Number(i.min))*u,i.value!==f&&i.dispatchEvent(new Event("input",{bubbles:!0}))}o.type==="touchend"&&(i.value!==n.initial&&i.dispatchEvent(new Event("change",{bubbles:!0})),n=null)}i.addEventListener("touchstart",s,{passive:!1}),i.addEventListener("touchmove",r,{passive:!1}),i.addEventListener("touchend",r,{passive:!1}),i.addEventListener("touchcancel",()=>{n=null})}var lo=Math.PI*2,N1=["\u8155\u3092\u4E0B\u308D\u3057\u3066","\u7247\u624B\u3067\u3054\u6328\u62F6","\u4E21\u624B\u3092\u4E0A\u3052\u3066","\u624B\u3092\u91CD\u306D\u3066","\u8033\u3092\u6F84\u307E\u305B\u3066","\u4E21\u624B\u3067\u30CF\u30FC\u30C8","\u304A\u51FA\u8FCE\u3048","\u4E21\u8155\u3092\u5E83\u3052\u3066"],U1=["\u3044\u3064\u3082\u306E\u9854","\u3084\u3055\u3057\u3044\u5FAE\u7B11\u307F","\u3044\u305F\u305A\u3089\u306A\u30A6\u30A4\u30F3\u30AF","\u6E80\u9762\u306E\u7B11\u307F","\u6065\u3058\u3089\u3046\u4F0F\u3057\u76EE","\u6D41\u3057\u76EE\u306E\u5FAE\u7B11\u307F","\u307E\u3063\u3059\u3050\u306A\u773C\u5DEE\u3057","\u5B89\u3089\u304B\u306A\u5BDD\u9854"],ya="#ffdaa1",bp="#ff9ac8",_a="#97edff",Ou=(i,e,t)=>i+(e-i)*t,MS=[[.12,"press",.18,.79,-.56],[1.8,"pearl",.26,.8,.44],[3.27,"stars",.56,.94,-.33],[5.48,"power",.18,1.26,0],[6.86,"magnet",.39,1.29,.22],[7.19,"probe",.25,1.24,-.25],[8.32,"ticket",.62,.87,0],[9.21,"stamp",.34,1.1,0]];function F1(i,e,t){let n=i("night"),s=i("lastWords"),r=i("lastSerial"),o=n.getContext("2d"),a=9.64,l=.71,c=9574,h=()=>(c=Math.imul(c,1664525)+1013904223>>>0)/4294967296,u=Array.from({length:240},()=>[h(),h(),h()*lo,h()**3]),f=vu.map(({left:_,right:y,u:b},w)=>({angle:lo*w/vu.length,r:270+64*Math.cos(w*2.32),color:[ya,_a,bp,ya][w%4],x:(b-.5)*604,w:(y-_)*604,lag:h()*.88})),d=new Path2D("M0 -1 Q.1 -.11 .76 0 Q.1 .11 0 1 Q-.1 .11 -.76 0 Q-.1 -.11 0 -1");function p(_,y,b,w){o.save(),o.translate(_,y),o.scale(b,b),o.fillStyle=w,o.fill(d),o.scale(.43,.43),o.fillStyle="#fffdf3",o.fill(d),o.restore()}function x(_,y,b,w,A=1){o.strokeStyle=w,o.lineWidth=A,o.beginPath(),o.ellipse(0,0,_,y,b,0,lo),o.stroke()}function g(){e.reset(),e.dimMachines(),r.style.opacity="0",s.hidden=!0,s.textContent=e.bank.actions.farewell}function m(_,y){for(let[w,...A]of MS)_<w&&y>=w&&e.play(...A);_<l&&y>=l&&e.cue("farewell"),e.balance();let b=y-l;s.hidden=!t.captions||e.skipped==="farewell"||b<0||b>5.12,s.style.opacity=D(b,0,.33)*(1-D(b,4.57,5.12))}function v(_,y){let b=n.clientWidth,w=n.clientHeight;if(!b||!w)return;let A=Math.min(devicePixelRatio,1.6,2048/Math.max(b,w)),T=Math.round(b*A),S=Math.round(w*A),M=Math.min(S,T*1.15)/1e3;(n.width!==T||n.height!==S)&&(n.width=T,n.height=S),o.resetTransform(),o.clearRect(0,0,T,S);let L=y?0:_,O=D(_,1.56,4.28),z=D(_,8.83,a),Y=D(_,.07,2.31),K=D(_,5.1,6.83),F=L*.6,q=S*.48;o.save(),o.translate(T/2,q),o.scale(M,M);let B=o.createRadialGradient(0,-32,12,0,0,840);B.addColorStop(0,"#372444"),B.addColorStop(.36,"#201a34"),B.addColorStop(.71,"#0e1329"),B.addColorStop(1,"#050915"),o.globalAlpha=O,o.fillStyle=B,o.fillRect(-T/M,-S/M,2*T/M,2*S/M);let J=o.createRadialGradient(0,0,50,0,0,579);J.addColorStop(0,"#10091b00"),J.addColorStop(.47,"#11092749"),J.addColorStop(1,"#07091afb"),o.globalAlpha=Y*.94,o.fillStyle=J,o.fillRect(-T/M,-S/M,2*T/M,2*S/M);for(let[$,Se,Oe,ge]of u){o.globalAlpha=(.37+.26*Math.sin(F*1.8+Oe))*Y;let de=($-.5)*T/M,Ie=(Se-.48)*S/M-L*ge*2;ge>.86?p(de,Ie,4+4*ge,ya):(o.fillStyle=ge>.4?_a:"#fff",o.fillRect(de,Ie,1+ge*2,1+ge*2))}let X=Y*(1-.9*z);o.globalAlpha=X,x(349,349,0,"#ffc69b64",1.4),x(356,356,0,"#ffd5a33b"),x(472,227,-.4+.11*Math.sin(F),"#ffd5aa76",1.1),x(439,231,.39-.14*Math.sin(F),"#cfccff59");for(let $=0;$<72;$++){let Se=$*lo/72+F*.035;o.save(),o.rotate(Se),o.fillStyle=$%6?"#f9ddb77e":ya,o.fillRect(-.76,349,1.52,$%6?5:13),$%18||p(0,349,15,bp),o.restore()}let ie=D(_,2.86,4.45);o.save(),o.globalAlpha=ie*X,o.translate(0,y?-142:Ou(-24,-142,K)),o.rotate(-.47);let Le=y?.7:1.11-.44*K;o.scale(Le,Le);let Ne=o.createLinearGradient(-80,-106,64,100);Ne.addColorStop(0,"#ffcbb3"),Ne.addColorStop(.54,"#fff2c8"),Ne.addColorStop(1,"#eca680"),o.fillStyle=Ne,o.shadowColor="#ffb264",o.shadowBlur=28*M,o.beginPath(),o.arc(0,0,113,-lo/6,lo/6,!0),o.bezierCurveTo(-78,93,-78,-93,56.5,-113*Math.sin(lo/6)),o.fill(),o.shadowBlur=0,p(19,-38,49+3*Math.sin(L*2),ya),p(-51,-7,13,_a),p(13,21,8,bp),o.restore();let be=f.map(({angle:$,r:Se,x:Oe,lag:ge})=>{let de=$+.19*L+.34*Math.sin($+F),Ie=y?K:D(_,4.58+ge,5.95+ge),U=y?Oe:Ou(Se*Math.cos(de),Oe,Ie),le=y?57:Ou(Se*Math.sin(de),57,Ie)-Math.sin(Ie*Math.PI)*98;return[U,le,Ie]});if(o.globalAlpha=X*(1-K)*.54,o.strokeStyle="#ffdbb98c",o.lineWidth=1.25,!y){o.beginPath();for(let[$,Se]of be)o.lineTo($,Se);o.closePath(),o.stroke()}let Ue=D(_,7.09,8.19),j=Ou(-305,305,Ue);for(let[$,{lag:Se,w:Oe,color:ge,x:de}]of f.entries()){let[Ie,U,le]=be[$],ce=Math.sin(L*2.7+$*7.1),se=D(_,5.71+Se,6.32+Se);se>0&&(o.globalAlpha=se*X,o.fillStyle=j>de?ya:"#f6f0fc",o.fillRect(de-Oe/2,57-58*se,Oe,116*se)),o.globalAlpha=D(_,.3+Se,2.26+Se)*(1-se)*X,(!y||le===1)&&(o.shadowColor=ge,o.shadowBlur=M*17,p(Ie,U,11+6*ce+9*le,ge),o.shadowBlur=0)}Ue>0&&Ue<1&&!y&&(o.globalAlpha=Math.sin(Ue*Math.PI),o.fillStyle=_a,o.shadowColor=_a,o.shadowBlur=14*M,o.fillRect(j,-25,3,162),p(j,-22,13,_a),o.shadowBlur=0),o.restore(),r.style.opacity=D(_,6.65,7.37)*(1-z),r.style.top=(q+152*M)/A+"px"}return{begin:g,update:m,draw:v,end:a}}var ye=i=>document.getElementById(i),ct=(i,e)=>{ye(i).hidden=!e},zn=(i,e)=>{ye(i).textContent!==e&&(ye(i).textContent=e)},us=window.ASSETS,Ma=us.script,jc=i=>{try{return JSON.parse(localStorage.getItem("dlf-v3-"+i))}catch{return null}},tl=(i,e)=>{try{localStorage.setItem("dlf-v3-"+i,JSON.stringify(e))}catch{}},fs=!document.querySelector('meta[name="doll-line-version"]'),Lt={captions:!0,autoplay:!0,showSkip:fs,captionSize:"normal",voiceVolume:85,effectVolume:66,musicVolume:44,sensitivity:50,mute:!1,...jc("options")};"track"in Lt&&(delete Lt.track,tl("options",Lt));var Ke=new Nu(us,Lt),fr=A1(ye("titleMusic"),us.music,Lt,Np),dr=F1(ye,Ke,Lt),ks=I1(ye("subtitle"),us,Ke,Lt),X1=P1(ye("effect"),ye("shutter")),cn=new Fu,Zc=zg(ye,()=>R,()=>{cn.reset(),Ke.play("latch",.43),Gt()}),Dp=l1(us,ye,ct,zn),bS=m1(ye),Hs=L1(ye("dollVoices"),Ke,Dn),O1=i=>Oc(i<46?1:i<an?2:Bi(i)+2),hs=matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>0,Jc=matchMedia("(prefers-reduced-motion: reduce)"),ho=!1,Rp=!1;function Sp(){let i=innerHeight>innerWidth;ho=i&&Rp;let e=ho?innerHeight:innerWidth,t=ho?innerWidth:innerHeight;document.body.classList.toggle("rotated",ho),document.body.classList.toggle("wide",e>t&&(t<550||hs&&t<820)),document.body.classList.toggle("touch",hs),ct("rotate",i&&(hs||innerWidth<760)),ye("rotate").title=ho?"\u5207\u56DE\u7AD6\u5C4F":"\u5207\u6362\u6A2A\u5C4F",ye("rotate").setAttribute("aria-label",ye("rotate").title),ht==="modal"&&$c==="ending"&&dr.draw(dr.end,!0),Wu()}function B1(i,e){return ho?[e,-i]:[i,e]}var R=new Bc,yn,ht="loading",Wn=1,zu=performance.now(),Vu="menu",$c="",Qn=!1,di=0,Vi="",Ei=-1,Cp=0,Ip=0,pi=0,Ve={third:!1,yaw:0,pitch:0,zoom:1,spin:0,headYaw:0,headPitch:0,inspect:0,focus:0},fi=new Set,Ai={x:0,y:0,pointer:null},wp=[1,1.5,2,3],SS=[[46.25,"press"],[48.2,"mist"],[51,"mist"],[57,"mist"],[61,"mist"],[69,"mist"],[72.25,"press"],[77.9,"latch"],[167,"press"],[173.7,"seal"],[177.4,"press"],[179.4,"latch"],[180.7,"mist"],[183.4,"latch"],[189,"water"],[202,"water"],[234,"water"],[258,"press"],[294.65,"carriage",.37,1.12,-.21],[297.4,"stop",.4],[316,"seal"],[328,"laser"],[339,"laser"],[351,"latch"],[362.3,"carriage",.45,.89,-.17],[377,"mist"],[417,"seal"],[428,"mist"],[436,"mist"],[449,"button"],[450.08,"carriage",.45,.96,-.19],[495,"fan"],[512,"fan"],[527,"button"],[555,"press"],[561,"water"],[566,"water"],[574,"water"],[591,"seal"],[621,"press"],[636,"button"],[656.17,"probe",.57,.86,-.18],[657.15,"laser",.22,.94],[659.6,"probe",.34,1.24,-.15],[661.28,"stop",.36,1.28],[661.77,"sweep",.59,.64,.23],[666.38,"magnet",.5],[666.93,"pass",.59],[669.01,"lower",.35,1.48,-.13],[703.38,"seal"],[704.42,"press"],[706.64,"latch"],[707.64,"seal"],[723.6,"press"],[726.8,"latch"],[728,"seal"],[732.7,"latch"],[733,"press"],[736.6,"mist"],[738.1,"latch"],[739,"pack"],[740,"seal"],[742,"latch"],[751,"press"],[757.9,"carriage",.45,.83,-.17],[762,"latch"],[768,"button"],[797,"latch"],[819,"press"],[899,"button"],[911,"seal"]];function Dn(i,e=2.5){di=R.real+e,zn("hint",i)}function Qc(){let i=R.chamber;return R.boarding||zi(i)||Ru(i)?!1:fs||(i?kn(i)||!!i.keepVisor:!!R.keepVisor)}function Gi(i=!1){i=i&&Qc(),Object.assign(Ve,{third:i,yaw:0,pitch:0,spin:0,zoom:1,headYaw:0,headPitch:0,focus:0,centering:!1}),nl(0),ct("focus",!i),ye("camera").setAttribute("aria-pressed",String(i)),ye("camera").style.color=i?"#ff9db9":"",ye("camera").title=i?"\u5207\u6362\u5230\u7B2C\u4E00\u4EBA\u79F0 (V)":"\u7B2C\u4E09\u4EBA\u79F0\u9884\u89C8 (V)",ye("camera").setAttribute("aria-label",ye("camera").title)}function nl(i){Ve.inspect=Ds(i),ye("focus").setAttribute("aria-pressed",String(Ve.inspect>0)),ye("focus").title=(Ve.inspect?"\u6062\u590D\u89C6\u91CE (Q)":"\u8FD1\u770B (Q)")+" \xB7 \u957F\u6309\u56DE\u6B63",ye("focus").setAttribute("aria-label",Ve.inspect?"\u6062\u590D\u89C6\u91CE":"\u8FD1\u770B")}function k1(){!Ve.third&&ht==="playing"&&nl(Ve.inspect?0:1)}function Hi(){Ve.yaw=0,Ve.pitch=0,nl(0),Ve.centering=!0}function Hu(i=640){X1.open(i)}function z1(){if(!Qc())return;let i=Lu(R,Ve);Gi(!Ve.third),Ve.third&&R.time<46&&(Ve.yaw=i),Dn(Ve.third?"\u7B2C\u4E09\u4EBA\u79F0 \xB7 \u62D6\u52A8\u73AF\u7ED5\u89D2\u8272":"\u7B2C\u4E00\u4EBA\u79F0 \xB7 \u62D6\u52A8\u8F6C\u5934\uFF0C\u70B9\u653E\u5927\u955C\u8FD1\u770B")}function Gt(){let{time:i,gate:e,x:t,z:n,angle:s,pose:r,fan:o,lift:a,spin:l,returning:c}=R;tl("save",{time:i,gate:e,x:t,z:n,angle:s,pose:r,expression:R.expression,chip:R.chip,fan:o,lift:a,spin:l,returning:c,cancelled:!!R.cancelled,chamber:R.chamber,imprint:R.imprint,neon:R.neon,third:Ve.third,cameraVersion:3,lineVersion:5,kit:R.kit,kitClose:!!R.kitClose,kitFrame:R.kitFrame||0,kitAngle:R.kitAngle||0,keepVisor:!!R.keepVisor,visorOpen:!!(R.keepVisor&&R.visorOpen),boarding:R.boarding,phase:R.phase,real:R.boarding?R.real:void 0,markHold:R.waiting?.[1]==="mark"?R.hold:0})}function Wu(){fi.clear(),Qn=!1,R.laserOn=!1,Ai.x=Ai.y=0,Ai.pointer=null,R.waiting?.[1]!=="mark"&&(R.hold=0),Ke.marking(!1),ye("stick").firstChild.style.transform=""}function uo(i){Wu(),ht=i,document.body.dataset.mode=i,fr.update(i==="menu"||i==="modal"&&Vu==="menu"&&$c!=="ending"),ct("modal",i==="modal"),ct("glassTag",!1),ct("protocol",i==="protocol"),ct("epilogue",i==="finale"||i==="modal"&&$c==="ending"),fs&&ct("skipLine",!1),i!=="playing"&&i!=="finale"?(Ke.stop(),i==="menu"&&J1()):(Ke.start(),zu=performance.now())}function va(){Ke.reset(),uo("menu"),Gi(),Dp(null);let i=jc("save");ct("resume",!!i),i&&(ye("resume").lastChild.textContent=i.chamber?"\u6D17\u8111\u5BA4":kc(i.time)),ye("close").hidden=!1}function zs(i,e=ht){Vu=e,$c=i;for(let t of document.querySelectorAll(".panel>section"))t.hidden=t.id!==i;if(ye("close").hidden=i==="ending",i==="chapters"){let t=e==="pause"?R:jc("save"),n=t?O1(t.time):"";for(let s of ye("list").querySelectorAll("button"))s.dataset.number===n?s.setAttribute("aria-current","step"):s.removeAttribute("aria-current")}if(i==="ending"){zn("returnPose",N1[R.pose]),zn("returnFace",U1[R.expression]);let t=ye("returnCode").getContext("2d");t.clearRect(0,0,308,54),t.fillStyle="#312e31",Fs(t,0,0,308,54)}i==="pauseMenu"&&(Gt(),zn("pausedAt",O1(R.time)+"  /  "+(R.chamber?pp(R.chamber):R.time>=ui&&R.time<180?"\u955C\u4E2D\u82CF\u9192":fa[Bi(R.time)][1])+"\u3000\xB7\u3000"+kc(R.time))),uo("modal"),document.querySelector(".panel").scrollTop=0}function Tp(){$c==="ending"||Vu==="menu"?va():Vu==="pause"?zs("pauseMenu","playing"):(uo("playing"),Ke.resumeLine())}var Vs=null;function wS(){tl("save",null),J1(),cn.reset(),R.coda=0,uo("finale"),dr.begin()}function Pp(){ht==="finale"&&(dr.draw(dr.end,Jc.matches),zs("ending","menu"))}function Ap(){Vs=null,ye("paper").classList.remove("signed"),uo("protocol"),Ke.start(),Ke.dimMachines(),Ke.play("paper",.58,.85,-.1),ye("protocol").scrollTop=0;let i=ye("entryCode").getContext("2d");i.clearRect(0,0,308,54),i.fillStyle="#312e31",Fs(i,0,0,308,54),ye("confirmProtocol").focus({preventScroll:!0})}function TS(){ht!=="protocol"||Vs!==null||(Vs=0,ye("paper").classList.add("signed"),Ke.start(),Ke.play("stamp",.66,.94))}function el(i,e=null){cn.reset(),Hs.close(),i=pu(i),R=new Bc(i),e&&Object.assign(R,e,{time:i,gate:R.gate}),R.kit={flower:!0,...R.kit},aa[R.expression]||(R.expression=0),Is[R.pose]||(R.pose=0),R.neon??=!!R.imprint&&i>=ui&&i<265,R.chamber?(R.chamber=i1(R.chamber),i=R.time=an+R.chamber.sec,R.gate=2):i>=46&&i<ui&&e?.imprint&&e.cameraVersion<3?(R.time=i=ui,R.gate=2):i>=an&&i<ui&&(R.chamber=so(i-an)),Ke.reset(),Wn=1,zn("speed","1\xD7"),Gi(e?.cameraVersion>=2&&(fs||e.lineVersion>=5)&&!!e.third),Vi="",Ei=-1,Cp=0,pi=0,Ip=0,uo("playing"),R.waiting?.[1]==="mark"&&(R.hold=Math.min(Ln[Fc][4],Math.max(0,e?.markHold||0))),Hu(),ye("action").hidden=!0,ct("subtitle",!1),i<46?Dn(hs?"\u6447\u6746\u79FB\u52A8 \xB7 \u62D6\u52A8\u8F6C\u5411":"WASD \u79FB\u52A8\u3000\xB7\u3000\u62D6\u52A8\u73AF\u987E\u3000\xB7\u3000\u9760\u8FD1\u7A7A\u4F4D\u6309 E",5):di=0,R.chamber?(ro(R.chamber,Ke),ex(),Fp()):R.boarding?yp(R,Ve,0):i<46?Ke.cue("chair"):Up(i-.05,i),Gt()}function Lp(i=0,e=!1){el(an+i,{chamber:so(i),third:e,cameraVersion:3})}function q1(i=0){Ke.reset(),Ei=-1,pi=0,di=0,R.time=an+i,R.chamber=so(i),R.hold=0,Qn=!1,ro(R.chamber,Ke),Ve.third||Hi(),Gt()}function Y1(i=!1){R.imprint=R.chamber.written,R.chip=!1,R.neon=!!R.imprint,R.keepVisor=!!R.chamber.keepVisor,R.chamber=null,R.hold=0,Qn=!1,di=0,R.time=ui,Vi="",Ei=-1,pi=0,Ke.reset(),i&&(Gi(Ve.third),Hu(530)),Gt()}function Gu(i){R.waiting?.[1]==="pose"&&(R.faceView=i,cn.reset(),Ve.third?(Ve.spin=0,Ve.pitch=0,Ve.zoom=1):Hi())}function K1(i,e){if(Jc.matches)return;let t=ye(i);t.getAnimations().forEach(n=>n.cancel()),t.animate([{opacity:.3,translate:e*.75+"em 0"},{opacity:1,translate:"0 0"}],{duration:240,easing:"ease-out"})}function Bu(i){R.waiting?.[1]==="pose"&&(Gu(!0),R.expression=(R.expression+i+aa.length)%aa.length,K1("faceValue",i),Gt())}function ku(i){!R.chamber&&!["pose","fan","light"].includes(R.waiting?.[1])||(cn.reset(),R.chamber?s1(R.chamber,i):(R.adjust(i),R.waiting?.[1]==="pose"&&(Gu(!1),Gt()),ye("picker").hidden||K1("value",i)))}function ls(i,e){if(ht!=="playing"||R.boarding)return;if(R.waiting?.[4]||cn.reset(),R.chamber){let s=R.chamber;if(!Bs(s))return;r1(s,Ke,i,Wn)&&(R.time=an+s.sec,di=0,R.hold=0,Qn=!1,s.mode==="exit"&&Hi(),s.step===5&&(R.keepVisor=s.keepVisor,Qc()||Gi()),$1(s),Fp()),Gt();return}if(R.returning){R.cancel(),R.cancelled=!0,R.pulse=0,Vi="price",Ke.play("latch"),Ke.cue("cancel"),Dn("\u5DF2\u53D6\u6D88\u56DE\u6536"),Gt();return}if(R.time<46&&!R.near){Dn("\u5F80\u524D\u8D70\uFF0C\u8FDB\u5165\u4E2D\u95F4\u4EAE\u706F\u7684 02 \u53F7\u9694\u95F4");return}let t=R.time<46?Ln[0]:R.waiting;if(!t){Dn(Lt.showSkip?"\u8BBE\u5907\u8FD0\u884C\u4E2D\u3000\xB7\u3000G \u524D\u5F80\u4E0B\u4E2A\u64CD\u4F5C":"\u8BBE\u5907\u8FD0\u884C\u4E2D",1.5);return}let n=t[1];if(t[4]&&R.hold<t[4]){e!=null&&(Qn=e);return}if(n==="test"&&Math.abs(R.cursor-.5)>.14){Ke.play("button",.46,.67),Dn("\u6307\u9488\u672A\u5BF9\u51C6\uFF0C\u8FDB\u5165\u7EA2\u6846\u65F6\u91CD\u8BD5",1.25);return}if(n==="fan"&&(R.fan<60||R.fan>75)){Dn("\u5C06\u98CE\u91CF\u8C03\u5230 60% \u81F3 75%",2.1);return}AS()}function AS(){cn.reset(),Qn=!1;let i=Ln[R.gate][1];if(i==="chair"){Wu(),R.boarding=x1(R,Ve),Ke.reset(),Ke.play("button",.52),di=0,nl(0),Gt();return}R.accept(),Vi="",Ke.reset(),pi=0,Ei=-1,Ke.play({wash:"water",resin:"mist",fan:"fan",test:"lower",price:"button",box:"pack",light:"latch"}[i]||"latch",.5,i==="test"?1.54:1),i==="price"?(Ke.cue("return"),di=0):i==="pose"?Dn(Is[R.pose]+"\u3000\xB7\u3000"+aa[R.expression]):i==="light"?(Gi(Ve.third),Dn("\u6B63\u5728\u79FB\u9001\u81F3\u5C55\u5385")):i==="fitting"?(R.kitAngle=0,R.kitFrame=0,R.kitClose=!1,di=0):i==="resin"?Dn("\u6811\u8102\u55B7\u6D82\u4E2D"):i==="mark"?(R.laserOn=!1,Ke.cue("marked",Math.min(1.4,Wn)),pi=707,Dn("DLF\u20139574\u3000\u523B\u5370\u5B8C\u6210",2.3)):di=0,Gt()}function Z1(){return!fs||!(ht==="playing"||ht==="finale")||Lt.mute||!Lt.voiceVolume||R.boarding?"":Ke.remaining(Ke.line)>0?Ke.line:""}function V1(){let i=Z1();if(!i||(Ke.skipLine(i),ct("skipLine",!1),ht==="finale"||R.waiting||R.returning||R.time<46||i.startsWith("doll")))return;let e=R.chamber;if(e){e.voice===i&&!Bs(e)&&(mp(e,Ke,Wn),R.time=an+e.sec,e.mode==="align"&&Hi(),Gt());return}let t=R.time,n=Ma.find(([o])=>o>t)?.[0]??1/0,s=t<an?an:t<174.3&&R.imprint?174.3:i==="marked"?704.04:1/0,r=Math.min(n,s,Ln[R.gate]?.[0]??1/0);pi=0,Ei=-1,!(!Number.isFinite(r)||r<=t)&&(R.time=pu(r),j1(t,!0),Gt())}function H1(){if(ht!=="playing"||R.boarding||!Lt.showSkip)return;if(R.chamber?.step===4){if(lr(R.chamber))return;R.chamber=so(64),Ke.reset(),cn.reset(),R.time=an+64,Gt();return}if(R.chamber){Y1(!0);return}if(R.returning){R.time=926;return}if(R.time<46){Dn("\u5148\u8D70\u5230 02 \u53F7\u5EA7\u6905\u524D\u5165\u5EA7");return}if(R.waiting){Dn("\u8BF7\u5148\u5B8C\u6210\u5F53\u524D\u64CD\u4F5C");return}if(R.time<an&&R.gate===2){q1(),Hu(410);return}let i=Ln[R.gate];i&&(R.time<265&&i[0]>=265&&(R.neon=!1),Ke.reset(),Ei=-1,pi=0,Vi="",R.time=i[0],R.pulse=0,Gi(Ve.third),di=0,Hu(420),Gt())}function G1(){Wn=wp[(wp.indexOf(Wn)+1)%wp.length],zn("speed",Wn+"\xD7"),Dn("\u6D41\u7A0B\u901F\u5EA6\u3000"+Wn+"\xD7")}function Ep(){if(fr.blocked()){fr.retry();return}Lt.mute=!Lt.mute,tl("options",Lt),Ke.level(),fr.update(),Np(),!Lt.mute&&ht==="playing"&&Ke.start()}function Np(){let i=ye("audio");i.firstChild.firstChild.setAttribute("href",Lt.mute||fr.blocked()?"#soundOff":"#soundOn"),i.title=fr.blocked()?"\u64AD\u653E\u9996\u9875\u97F3\u4E50 (M)":Lt.mute?"\u6253\u5F00\u58F0\u97F3 (M)":"\u9759\u97F3 (M)",i.setAttribute("aria-label",i.title),i.classList.toggle("readyToPlay",fr.blocked())}function Up(i,e){let t=Ma.findLastIndex(s=>s[0]<=e),n=Ma[t];if(n&&n[0]>i){let s=String(n[0]),r=us.voices[s],o=Ln[R.gate]?.[0]??927;Ei=t;let a=Ma[t+1]?.[0]??926;if(r){let l=Math.max(.1,Math.min(a,o)-n[0]-.09),c=Math.min(Wn===1?1.06:1.25,Math.max(1,r.duration/l)*Math.pow(Wn,.54));Ke.cue(s,c),pi=Math.min(a,o)}}for(let[s,r,o=.49,a=1,l=0]of SS){if(s>e)break;s>i&&Ke.play(r,o,a,l)}e>=174.3&&i<174.3&&R.imprint&&(Ke.cue("v13",Math.min(1.45,Wn)),Ei=-1,pi=179)}function W1(i){if(!Lt.autoplay||R.time>=911&&Hs.busy)return cn.reset(),!1;if(!cn.update(Mp(R),i))return!1;if(R.waiting?.[4])return!0;if(cn.key==="test"&&Math.abs(R.cursor-.5)>.14)return!1;let t=cn.correct(R);return ls(t),!1}function Fp(){let i=ye("countdown"),e=ht==="playing"&&kn(R.chamber);if(i.hidden=!(Lt.autoplay&&cn.key&&ht==="playing"&&Mp(R)===cn.key),i.hidden)return;let t=e?ye("visorPanel"):cn.key==="fitting"?ye("fitDone"):ye("action");i.parentNode!==t&&t.append(i);let n=Math.ceil(cn.left),s=e?lr(R.chamber)?"\u9009\u62E9":R.chamber.mode==="confirm"?"\u590D\u8FF0":"\u7B54\u9898":"\u6267\u884C",r=cn.active?"\u81EA\u52A8\u6267\u884C\u4E2D":cn.key==="fitting"?n+" \u79D2":n+" \u79D2\u540E\u81EA\u52A8"+s;r!==i.lastChild.textContent&&(i.lastChild.textContent=r),i.style.setProperty("--left",cn.left/cn.total*360+"deg")}function ES(i,e){if(R.boarding){let h=R.boarding.sec,u=Math.floor(R.phase/Math.PI),f=yp(R,Ve,i);u!==Math.floor(R.phase/Math.PI)&&R.walk>.2&&Ke.play(u%2?"step":"step2",.32),h<2.92&&R.boarding.sec>=2.92&&Ke.play("latch",.49),h<3.2&&R.boarding.sec>=3.2&&Ke.play("seal",.33),f&&(R.boarding=null,R.time=46,R.gate=1,R.pulse=0,R.x=R.z=0,R.angle=Math.PI,Vi="",Ei=-1,pi=0,Gi(Ve.third),Up(45.95,46),Ke.sync(46),Gt());return}if(_1(Ve,i),Ke.face(Ve.third||R.chamber?0:R.time<46?Lu(R,Ve):Ve.headYaw),R.chamber){let h=R.chamber,u=h.node,f=h.retry;if(gp(h,zi(h)||Ru(h)||h.mode==="exit"?e:i,Wn,Ke),u!==h.node&&h.mode==="align"&&Hi(),R.time=an+h.sec,h.sec>=74){Y1();return}(u!==h.node||f!==h.retry)&&Gt(),W1(e),R.real+=i,Ke.sync(R.time,h.sec);return}let t=R.time,n=Number(fi.has("KeyD")||fi.has("ArrowRight"))-Number(fi.has("KeyA")||fi.has("ArrowLeft"))+Ai.x,s=Number(fi.has("KeyS")||fi.has("ArrowDown"))-Number(fi.has("KeyW")||fi.has("ArrowUp"))+Ai.y;if(t<46){v1(R,Ve,n,s,i,fi.has("ShiftLeft")||fi.has("ShiftRight"));let h=Math.floor(R.phase/Math.PI);if(h!==Cp){let u=h%2;R.walk>.18&&Ke.play(u?"step":"step2",(.37+.14*R.jog)*R.walk,1+.04*R.jog+Math.random()*.052,u?-.12:.12),Cp=h}}else t>=902&&t<911&&(R.spin=Math.max(-.58,Math.min(.58,R.spin+n*i*1.1)),R.lift=Math.max(-.13,Math.min(.3,R.lift-s*i*.25)));let r=!Lt.mute&&!Ke.speech.paused&&!Ke.speech.ended,o=pi&&t+i*Wn>=pi&&t<pi&&r,a=t>=703.25&&t<710.05;if(R.advance(i,o?0:a?Math.min(Wn,1.35):Wn),!j1(t))return;let l=R.waiting,c=W1(e);if(!(ht!=="playing"||R.boarding)){if(l?.[4]){let h=l[1]==="mark",u=R.hold,f=!!Qn||c;R.hold=f?R.hold+i:h?R.hold:Math.max(0,R.hold-i*2),h&&(R.laserOn=f,Ke.marking(f,R.hold/l[4]),Math.floor(2*R.hold)!==Math.floor(2*u)&&Gt()),R.hold>=l[4]&&ls()}if(t>=55&&t<55.1&&Ke.inhale(R.time===55?oo(55,R.hold):0),Ke.sync(R.time),(t>=191&&t<236||t>=495&&t<531||t>=429&&t<443||t>=560&&t<579||t>=769&&t<797)&&Ip<R.real){let h=t<250||t>=560&&t<590?"water":t<460?"mist":t<550?"fan":"button";Ke.play(h,h==="button"?.085:.207,t>490&&t<550?.67+R.fan/133:.91),Ip=R.real+(h==="water"?3.91:h==="button"?1.61:2.43)}}}function j1(i,e=!1){if(i<265&&R.time>=265&&(R.neon=!1),i<an&&R.time>=an)return q1(),!1;if(Bi(i)!==Bi(R.time)&&(Bi(R.time)===Bi(707)?Hi():Ve.third||R.time<267||R.time>=902?Gi(Ve.third):Hi(),Gt()),Math.floor(i/5)!==Math.floor(R.time/5)&&Gt(),R.time>=926)return wS(),!1;Up(e?Math.max(i,R.time-.05):i,R.time);let t=R.waiting;return t&&t[1]!==Vi&&(Vi=t[1],Hs.current()||Ke.cue(Vi),Gt(),Vi==="fitting"&&Hi(),!Ve.third&&["pose","test","light","price"].includes(Vi)&&Hi()),!0}function J1(){ye("effect").style.background="",ct("words",!1),ct("breathing",!1),ct("glassTag",!1)}function $1(i){let e=Bs(i),t=kn(i),n=zi(i);Q1(R.time),ye("hud").setAttribute("aria-label",pp(i)),ct("time",!1),ct("speed",!n),ct("reticle",!1),ct("stick",!1),ct("action",!!e&&!t),ct("picker",!1),ct("meter",!1),ct("skip",Lt.showSkip&&!n&&!lr(i)),ye("skip").firstChild.textContent="\u8DF3\u8FC7\u76EE\u955C",ct("hint",!t&&R.real<di),ye("hud").className="playing chamber"+(e&&!t?" busy":"")+(t?" linked":"")+(n?" locking":"");let s=ga(i.sec,i.keepVisor),r=ye("visorSeal"),o=i.sec,a=n1(o);ct("visorComplete",!Ve.third&&a>0),a&&(ye("visorComplete").style.opacity=a);let l=!i.keepVisor&&o>66.13&&o<68;if(r.hidden=Ve.third||!l&&(o<6.36||o>25),!r.hidden){let h=l?D(o,66.13,66.59)-D(o,66.76,67.64):D(o,7.41,7.91)-D(o,8.16,8.81);r.style.setProperty("--closing",-100+(l?0:24*D(o,6.36,7.68))+h*(l?102:78)+"%"),r.style.setProperty("--rim",l?1-D(o,66.13,67.1):D(o,6.76,7.93)*(1-D(o,21,25))),r.style.opacity=l?1-D(o,67.38,68):1-D(o,21,25)}ye("hud").classList.toggle("external",Ve.third),ct("optics",!Ve.third&&s>.68||Ve.third&&t&&!!e),ye("optics").style.opacity=D(s,.68,.9),Dp(i,Lt.captions&&!Ve.third),e&&!t&&(zn("instruction",e[2]),zn("useText",e[1]),ye("use").style.setProperty("--amount","0%")),ks(i.mode==="question"||i.mode==="speak"?"":i.voice,i.age);let c=i.mode==="confirm"||i.mode==="speak";R.reflectedLine=Lt.captions?c?us.actions["cvOath"+(i.slot+1)]:i.mode==="question"||i.mode==="answer"?us.actions["cvQ"+(i.slot+1)]:i.voice?ye("line").textContent:"":"",ye("optics").dataset.phase=i.mode,ye("subtitle").style.setProperty("--spoken",Math.min(1,i.age/Math.max(.01,i.span)))}function Q1(i){let e=i<180?Cu(i):0,t=D(i,118,124)*(1-D(i,140,145)),n=D(i,194,206)*(1-D(i,228,250)),s=(u,f,d,p)=>D(i,u,f)*(1-D(i,d,p)),r=s(788,817,883,899)*.31,o=Math.max(e*.118,t*.16,n*.16),a=(Ve.third?0:1)*s(562,567,571,576),l=s(326,331,351,354)*.14+s(493,501,528,534)*.17+s(655,657,666.5,669.2)*.085,c=i<470?"84,175,255":i<548?"249,156,55":i<661?"255,55,102":i<666.65?"76,218,252":"81,246,180";ye("effect").style.background="linear-gradient(rgba(0,0,5,"+r+"),rgba(0,0,5,"+r+")),radial-gradient(ellipse at center,rgba(104,21,131,"+o+"),rgba(160,25,123,"+Math.min(.77,o*1.8)+")),radial-gradient(ellipse,transparent 43%,rgba("+c+","+l+")),linear-gradient(0deg,rgba(6,9,17,"+a*.86+"),rgba(13,29,47,"+a*.31+"))",X1.draw(i);let h=oo(i,R.hold);ct("breathing",h>0),h&&(ye("breathing").style.opacity=h*(Ve.third?.4:1),ye("breathing").style.setProperty("--breath",h)),ct("glassTag",i>750&&i<901&&!Ve.third&&Ve.focus>.25),ye("glassTag").style.opacity=.83*Ve.focus}function ex(){Hs.update(R);let i=R.waiting?.[1]==="fitting";Zc.draw(i);let e=R.boarding?Yc(R.boarding).join:0;ct("seatScan",e>0&&e<1),e&&(ye("seatScan").style.top=e*100+"%"),Ve.third&&!Qc()&&Gi(),ct("camera",Qc());let t=!R.chamber&&R.time>=ui;ct("neonEyes",t),ct("chip",t&&!Ve.third);let n=ye("chip");n.getAttribute("aria-pressed")!==String(R.chip)&&(n.setAttribute("aria-pressed",String(R.chip)),n.title=R.chip?"\u5173\u95ED\u8111\u5185\u63A7\u5236\u82AF\u7247":"\u5F00\u542F\u8111\u5185\u63A7\u5236\u82AF\u7247");let s=ye("neonEyes");s.getAttribute("aria-pressed")!==String(R.neon)&&(s.setAttribute("aria-pressed",String(R.neon)),s.title=R.neon?"\u5173\u95ED\u9713\u8679\u773C":"\u5F00\u542F\u9713\u8679\u773C");let r=R.waiting?.[1]==="pose";if(ct("focus",!i&&!r&&!Ve.third&&!R.boarding&&!kn(R.chamber)&&!Ru(R.chamber)),ct("faces",r),R.chamber){$1(R.chamber);return}ct("visorSeal",!1),ct("visorComplete",!1),Dp(null),ct("speed",!0),ct("optics",!!R.keepVisor&&!Ve.third),R.keepVisor&&(ye("optics").style.opacity=i?.23:.4),ye("skip").firstChild.textContent="\u4E0B\u4E2A\u64CD\u4F5C";let o=R.time,a=Bi(o),l=fa[a],c=o<46?R.near&&!R.boarding?Ln[0]:null:R.returning?Ln.at(-1):R.waiting,h=o>=ui&&o<180;if(ye("hud").setAttribute("aria-label",h?o>=166?"\u6392\u6C14\u79FB\u9001":R.imprint?"\u955C\u4E2D\u82CF\u9192":"\u5F15\u5BFC\u7ED3\u675F":a===1&&o<55?"\u91CA\u653E\u6C14\u4F53":l[1]),ye("time").firstChild.textContent=kc(o),ye("time").lastChild.textContent=R.readout,ct("stick",hs&&!R.boarding&&(o<46||o>=902&&o<911)),ct("action",!!c&&!i),ct("time",!i&&a!==1),ct("skip",Lt.showSkip&&o>=46&&!R.waiting&&!R.returning),ct("reticle",!Ve.third&&!c&&Ve.inspect===0&&o<46&&!R.boarding),R.boarding?(ye("hud").setAttribute("aria-label",R.boarding.sec<2.88?"\u6B63\u5728\u5165\u5EA7":"\u542F\u52A8\u8BBE\u5907"),ye("time").lastChild.textContent="02  /  \u5DF2\u8FDE\u63A5"):R.real>di&&o<46&&!R.near&&zn("hint","\u8D70\u5411\u4E2D\u95F4\u7684 02 \u53F7\u7A7A\u4F4D"),ct("hint",!R.boarding&&(R.real<di||o<46&&!R.near)),ye("hud").className="playing"+(i?" fitting":c?" busy":"")+(o>=911?" showroom":"")+(r?" posing":""),c){let u=c[1],f=u==="pose"||u==="fan",d=u==="test"||u==="fan";zn("instruction",R.returning?"\u5373\u5C06\u56DE\u6536\u3000\xB7\u3000"+Math.ceil(926-o)+" \u79D2":u==="chair"?"02\u3000/\u3000\u7A7A\u4F4D":hs&&u==="light"?"\u6447\u6746\u8C03\u8282\u65B9\u5411\u4E0E\u9AD8\u5EA6":r&&R.keepVisor&&R.faceView?"\u8868\u60C5\u9884\u89C8 \xB7 \u76EE\u955C\u6682\u65F6\u9690\u85CF":hs&&r?"\u70B9\u9009\u59FF\u52BF\u6216\u8868\u60C5\u9884\u89C8":c[2]===c[3]?"":c[3]),zn("useText",R.returning?"\u53D6\u6D88\u56DE\u6536":c[2]),ye("use").style.setProperty("--amount",(c[4]?R.hold/c[4]:R.returning?(o-920)/6:0)*100+"%"),ct("picker",f),ct("meter",d),(f||d)&&ye("hud").classList.add("adjust"),f&&zn("value",u==="pose"?Is[R.pose]:R.fan+" %"),r?(zn("faceValue",aa[R.expression]),ye("poseView").setAttribute("aria-pressed",String(!R.faceView)),ye("faceView").setAttribute("aria-pressed",String(!!R.faceView)),ye("poseView").disabled=!1):f&&(ye("poseView").disabled=!0),d&&(ye("meter").className=u==="test"?"scan":"",ye("meter").lastChild.style.left=100*(u==="test"?R.cursor:R.fan/100)+"%")}Hs.current()?ks(Hs.current(),Ke.speech.currentTime):R.returning?ks("return",o-920):c&&c[1]!=="chair"?ks(c[1]==="price"&&Ke.line==="cancel"?"cancel":c[1],R.pulse):o>700&&o<707?ks(Ke.line==="marked"?"marked":"",o-700):o<46?ks(R.boarding?"":"chair",R.real):o>=174.3&&o<180&&R.imprint?ks("v13",o-174.3):Ei>=0?ks(String(Ma[Ei][0]),o-Ma[Ei][0]):ks("",0),Q1(o)}function tx(i,e){if(ht==="protocol"&&Vs!==null){Vs+=e,Vs>=(Jc.matches?.13:.67)&&(Vs=null,el(26));return}if(ht==="playing")ES(i,e),ht==="playing"&&(ex(),bS(R,i,Jc.matches,Ve.third));else if(ht==="finale"){let t=R.coda;R.coda+=e,R.real+=i,dr.update(t,R.coda),R.coda>=dr.end&&Pp()}else ht==="menu"&&(R.real+=i);Fp(),fs&&ct("skipLine",!!Z1())}function nx(i){let e=document.hidden?0:Math.max(0,Math.min(.5,(i-zu)*.001)),t=Math.min(.12,e);zu=i,tx(t,e),(ht==="menu"||ht==="playing")&&yn.draw(R,ht,Ve,t),ht==="finale"&&(R.coda<4.8&&yn.draw(R,ht,Ve,t),dr.draw(R.coda,Jc.matches)),requestAnimationFrame(nx)}function RS(){let i=(c,h)=>ye(c).onclick=()=>{document.activeElement.blur(),h()};Sp(),addEventListener("resize",Sp),i("rotate",()=>{Rp=!Rp,Sp()}),i("chip",()=>{ht!=="playing"||Ve.third||R.chamber||R.time<ui||(R.chip=!R.chip,Ke.play(R.chip?"power":"button",.32,R.chip?1.21:.93),Dn(R.chip?"\u63A7\u5236\u82AF\u7247\u5DF2\u8FDE\u63A5":"\u63A7\u5236\u82AF\u7247\u5DF2\u5173\u95ED",1.24),Gt())}),i("neonEyes",()=>{ht!=="playing"||R.chamber||R.time<ui||(R.neon=!R.neon,Ke.play("button",.32,R.neon?1.19:.93),Dn(R.neon?"\u9713\u8679\u773C\u5DF2\u5F00\u542F":"\u9713\u8679\u773C\u5DF2\u5173\u95ED",1.24),Gt())}),ct("full",document.fullscreenEnabled),i("start",Ap),i("again",Ap),i("confirmProtocol",TS),i("endNow",Pp),i("defer",()=>{Vs===null&&va()}),i("resume",()=>{let c=jc("save");c&&el(c.time,c)}),i("pick",()=>zs("chapters","menu")),i("prefs",()=>zs("options","menu")),i("close",Tp),i("goOn",Tp),i("pauseButton",()=>zs("pauseMenu"));let e=(c,h)=>el(c===707?704.04:c,{imprint:c>=180&&!!(h?.imprint||h?.chamber?.written),neon:c>=265&&h?.time>=265&&!(c<691&&h.time>=691)?h.neon:void 0,keepVisor:c>=180&&!!h?.keepVisor,visorOpen:c>=707&&!!h?.visorOpen,...c>=707&&h?.kit?{kit:{...h.kit}}:{},pose:c>=326?h?.pose??0:0,expression:c>=326?h?.expression??0:0,chip:c>=180&&!!h?.chip,cameraVersion:3});i("home",va),i("finish",va),i("gallery",()=>e(912,R)),i("settings",()=>zs("options","pause")),i("selectFromPause",()=>zs("chapters","pause")),i("replay",()=>R.time>=an&&R.time<180?Lp():e(fa[Bi(R.time)][0],R));let t=null;ye("focus").onpointerdown=c=>{t=c.timeStamp},ye("focus").oncontextmenu=c=>c.preventDefault(),ye("focus").onpointercancel=()=>{t=null},ye("focus").onpointerup=c=>{t!==null&&c.timeStamp-t>=430&&(Hi(),t=null)},ye("focus").onclick=c=>{ye("focus").blur(),(!c.detail||t!==null)&&k1(),t=null},i("camera",z1),i("speed",G1),i("skip",H1),i("audio",Ep),fs?i("skipLine",V1):(ye("skipLine").remove(),ye("lineHelp").remove()),i("full",()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>{})});let n=fa.slice();n.splice(2,0,[an,"\u76EE\u955C\u540C\u6B65"]);for(let[c,[h,u]]of n.entries()){let f=document.createElement("button"),d=Oc(c+1);f.dataset.number=d,f.innerHTML="<i>"+d+"</i><b>"+u+"</b><time>"+kc(h)+'</time><svg aria-hidden="true"><use href="#arrow"/></svg>',f.onclick=()=>{f.blur(),h===26?Ap():h===an?Lp():e(h,jc("save"))},ye("list").children[c<4?0:c<9?1:2].append(f)}ct("skipHelp",Lt.showSkip);for(let c of["voiceVolume","effectVolume","musicVolume","captions","autoplay","showSkip","captionSize","sensitivity"]){let h=ye(c),u=h.type==="checkbox"?"checked":"value";h[u]=Lt[c],h.type==="range"&&D1(h,()=>ho),h.oninput=()=>{Lt[c]=h.type==="range"?Number(h.value):h[u],Ke.level(),tl("options",Lt),c==="musicVolume"&&fr.update(),c==="autoplay"&&cn.reset(),c==="showSkip"&&ct("skipHelp",Lt.showSkip)}}Np(),i("less",()=>ku(-1)),i("more",()=>ku(1)),i("prevFace",()=>Bu(-1)),i("nextFace",()=>Bu(1)),i("poseView",()=>Gu(!1)),i("faceView",()=>Gu(!0)),i("fitDone",()=>ls()),i("repeatLine",()=>ls());for(let[c,h]of Array.from(ye("answers").children).entries())h.onclick=()=>{h.blur(),ls(c)};let s=ye("use"),r=c=>{Qn==="pointer"+c.pointerId&&(Qn=!1)};s.onpointerdown=c=>{c.button!==0||Qn||(c.preventDefault(),s.setPointerCapture(c.pointerId),ls(void 0,"pointer"+c.pointerId))},s.onpointermove=c=>{if(Qn!=="pointer"+c.pointerId)return;let h=s.getBoundingClientRect();(c.clientX<h.left-9||c.clientX>h.right+9||c.clientY<h.top-9||c.clientY>h.bottom+9)&&r(c)},s.onlostpointercapture=s.onpointerup=s.onpointercancel=r,s.onclick=c=>{c.detail===0&&!R.waiting?.[4]&&ls()},window.addEventListener("keydown",c=>{let h=c.code;if(!(c.altKey||c.ctrlKey||c.metaKey)){if(fs&&h==="KeyN"&&!c.repeat){V1();return}if(ht==="finale"){h==="Escape"||h==="Enter"||h==="Space"?(c.preventDefault(),c.repeat||Pp()):h==="KeyM"&&!c.repeat&&Ep();return}if(ht==="protocol"){h==="Escape"&&Vs===null&&va(),(h==="Enter"||h==="Space")&&(c.preventDefault(),c.repeat||(document.activeElement===ye("defer")?ye("defer"):ye("confirmProtocol")).click());return}if(ht==="playing"){if(!c.repeat&&Hs.key(h)){c.preventDefault();return}if(c.target.closest?.("#dollVoices")&&["Space","Enter"].includes(h))return}if(h==="Escape"&&!c.repeat){ht==="playing"?zs("pauseMenu"):ht==="modal"&&Tp();return}if(ht!=="modal"){if(h==="KeyM"&&!c.repeat&&Ep(),ht==="menu"&&h==="Enter"){c.preventDefault(),c.repeat||(document.activeElement?.matches("button")?document.activeElement:ye("start")).click();return}ht==="playing"&&(["KeyE","Space","Enter","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(h)&&c.preventDefault(),!(R.boarding||c.repeat)&&(fi.add(h),!(R.waiting?.[1]==="fitting"&&Zc.key(h))&&(/^(Key[WASDQR]|Arrow)/.test(h)&&Xc(R.chamber),["KeyE","Enter","Space"].includes(h)&&!Qn&&ls(void 0,h),h==="KeyV"&&z1(),h==="KeyQ"&&!kn(R.chamber)&&k1(),h==="KeyG"&&H1(),h==="KeyF"&&G1(),h==="KeyR"&&!kn(R.chamber)&&(Ve.third?Gi(!0):Hi()),["KeyA","ArrowLeft"].includes(h)&&ku(-1),["KeyD","ArrowRight"].includes(h)&&ku(1),h==="ArrowUp"&&Bu(-1),h==="ArrowDown"&&Bu(1),kn(R.chamber)&&["Digit1","Digit2","Digit3"].includes(h)&&ls(Number(h.slice(-1))-1))))}}}),window.addEventListener("keyup",c=>{fi.delete(c.code),Qn===c.code&&(Qn=!1)}),window.addEventListener("blur",Wu),document.addEventListener("visibilitychange",()=>{document.hidden&&ht==="playing"?zs("pauseMenu"):ht==="finale"&&(document.hidden?Ke.stop():(zu=performance.now(),Ke.start(),Ke.resumeLine()))}),window.addEventListener("pagehide",()=>{ht==="playing"&&Gt()});let o=ye("game"),a=null;o.oncontextmenu=s.oncontextmenu=c=>c.preventDefault(),o.onpointerdown=c=>{if(!(ht!=="playing"||R.boarding||a||c.button!==0)){if(!Ve.third&&kn(R.chamber)){Xc(R.chamber);return}if(Hs.open){Hs.close();return}o.setPointerCapture(c.pointerId),a={x:c.clientX,y:c.clientY,distance:0,id:c.pointerId,start:c.timeStamp,gate:R.gate}}},o.onpointermove=c=>{if(ht!=="playing"||a?.id!==c.pointerId)return;if(!Ve.third&&kn(R.chamber)){a=null,Xc(R.chamber);return}let[h,u]=B1(c.clientX-a.x,c.clientY-a.y),f=Lt.sensitivity*(hs?16e-5:106e-6);a.distance+=Math.abs(h)+Math.abs(u),a.x=c.clientX,a.y=c.clientY,R.waiting?.[1]==="fitting"?(Zc.spin(h*(hs?.014:.009)*(Ve.third?1:-1)),Ve.third&&(Ve.pitch=Math.max(-.58,Math.min(.45,Ve.pitch+u*f)))):y1(Ve,R.time,h*f,u*f)},o.onpointerup=c=>{if(a?.id!==c.pointerId)return;let h=a.distance<6&&c.timeStamp-a.start<400&&a.gate===R.gate;a=null,ht==="playing"&&(R.waiting?.[1]==="fitting"?h?Zc.key("KeyQ"):Gt():h&&!R.waiting?.[4]&&R.waiting?.[1]!=="pose"&&!kn(R.chamber)&&(!hs||R.time>=46)&&ls())},o.onlostpointercapture=o.onpointercancel=c=>{a?.id===c.pointerId&&(a=null)},o.onwheel=c=>{if(ht==="playing"){if(!Ve.third&&kn(R.chamber)){Xc(R.chamber);return}if(R.waiting?.[1]==="fitting"&&!Ve.third){c.deltaY<0!=!!R.kitClose&&Zc.key("KeyQ");return}Ve.third?Ve.zoom=Math.max(.53,Math.min(1.21,Ve.zoom+c.deltaY*.001)):nl(Ve.inspect-c.deltaY*.0025)}};let l=ye("stick");l.onpointerdown=c=>{Ai.pointer=c.pointerId,l.setPointerCapture(c.pointerId),l.onpointermove(c)},l.onpointermove=c=>{if(c.pointerId!==Ai.pointer)return;let h=l.getBoundingClientRect(),[u,f]=B1(c.clientX-h.left-h.width/2,c.clientY-h.top-h.height/2),d=Math.max(32,Math.hypot(u,f));Ai.x=u/d,Ai.y=f/d,l.firstChild.style.transform="translate("+u/d*27+"px,"+f/d*27+"px)"},l.onpointerup=l.onpointercancel=()=>{Ai.x=Ai.y=0,Ai.pointer=null,l.firstChild.style.transform=""},o.addEventListener("webglcontextlost",c=>{c.preventDefault(),ht==="playing"&&Gt(),uo("loading"),zn("loadText","\u56FE\u5F62\u4E0A\u4E0B\u6587\u5DF2\u6682\u505C\uFF0C\u6B63\u5728\u6062\u590D")}),o.addEventListener("webglcontextrestored",()=>location.reload())}async function CS(){RS();let i=async(e,t)=>{vp(fs?e:81+.19*e,t),await new Promise(n=>setTimeout(n,0))};await i(17,"\u6B63\u5728\u542F\u52A8\u5B9E\u9A8C\u5BA4"),yn=await w1(ye("game"),us.model,us.visor,i),await i(97,"\u6B63\u5728\u70B9\u4EAE\u5C55\u53F0"),yn.draw(R,"menu",Ve,0),C1(),va(),location.hash==="#lab-check"&&(window.lab={start:el,visit:Lp,run:()=>R,view:Ve,mode:()=>ht,stats:()=>yn.renderer.info.render,step:fs?tx:void 0,camera:()=>({fov:yn.cam.fov,yaw:yn.cam.rotation.y,heading:yn.hero.model.rotation.y-Math.PI,offset:yn.cam.rotation.y-yn.hero.model.rotation.y+Math.PI,eyes:yn.hero.fx.imprint.value,blink:yn.hero.fx.blink.value.toArray(),visor:yn.hero.joint.Head.getObjectByName("CyberVisor").visible,flower:yn.hero.joint.Lily.visible,exit:yn.exit.visible&&yn.exit.parent.visible,chip:yn.hero.joint.Head.getObjectByName("ControlChip").visible,jaw:["MouthSphere","CheekLink_L","CheekLink_R","ChinRail"].map(e=>yn.hero.joint.Head.getObjectByName(e).visible),wrists:["HandL","HandR"].map(e=>{let{model:t,joint:n}=yn.hero;return t.worldToLocal(n[e].getWorldPosition(t.position.clone())).toArray()})})}),requestAnimationFrame(nx)}CS().catch(i=>{zn("loadText","\u573A\u666F\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u542F\u7528\u6D4F\u89C8\u5668\u786C\u4EF6\u52A0\u901F\u3002 "+i.message),console.error(i)});})();

}
