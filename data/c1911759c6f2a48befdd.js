function launchDollLine(){
(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Hp=0,lf=1,Gp=2;var hf=1,Wp=2,Vi=3,fn=0,_n=1,on=2,ls=0,sr=1,Jn=2,uf=3,ff=4,Xp=5,Ls=100,qp=101,Yp=102,Kp=103,Zp=104,Jp=200,jp=201,$p=202,Qp=203,dl=204,pl=205,em=206,tm=207,nm=208,im=209,sm=210,rm=211,om=212,am=213,cm=214,Bl=0,kl=1,zl=2,rr=3,Vl=4,Hl=5,Gl=6,Wl=7,Xl=0,lm=1,hm=2,hs=0,um=1,fm=2,dm=3,pm=4,mm=5,gm=6,xm=7,Ku="attached",ym="detached",df=300,wr=301,Ar=302,ql=303,Yl=304,ec=306,Ui=1e3,Di=1001,po=1002,mn=1003,Kl=1004;var Er=1005;var gn=1006,Eo=1007;var Ti=1008;var jn=1009,pf=1010,mf=1011,Ro=1012,Zl=1013,Os=1014,li=1015,Bs=1016,Jl=1017,jl=1018,Co=1020,gf=35902,xf=35899,yf=1021,_f=1022,$n=1023,mo=1026,Io=1027,Po=1028,$l=1029,vf=1030,Ql=1031;var eh=1033,tc=33776,nc=33777,ic=33778,sc=33779,th=35840,nh=35841,ih=35842,sh=35843,rh=36196,oh=37492,ah=37496,ch=37808,lh=37809,hh=37810,uh=37811,fh=37812,dh=37813,ph=37814,mh=37815,gh=37816,xh=37817,yh=37818,_h=37819,vh=37820,Mh=37821,bh=36492,Sh=36494,Th=36495,wh=36283,Ah=36284,Eh=36285,Rh=36286;var or=2300,ar=2301,fl=2302,Zu=2400,Ju=2401,ju=2402,_m=2500;var Mf=0,rc=1,Lo=2,vm=3200,Mm=3201;var Ch=0,bm=1,us="",Vt="srgb",xn="srgb-linear",_a="linear",Et="srgb";var nr=7680;var $u=519,Sm=512,Tm=513,wm=514,bf=515,Am=516,Em=517,Rm=518,Cm=519,ml=35044,oc=35048;var Sf="300 es",Mi=2e3,va=2001;var ns=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ep=1234567,ma=Math.PI/180,cr=180/Math.PI;function ai(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]+"-"+Mn[e&255]+Mn[e>>8&255]+"-"+Mn[e>>16&15|64]+Mn[e>>24&255]+"-"+Mn[t&63|128]+Mn[t>>8&255]+"-"+Mn[t>>16&255]+Mn[t>>24&255]+Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]).toLowerCase()}function pt(i,e,t){return Math.max(e,Math.min(t,i))}function Tf(i,e){return(i%e+e)%e}function n1(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function i1(i,e,t){return i!==e?(t-i)/(e-i):0}function ga(i,e,t){return(1-t)*i+t*e}function s1(i,e,t,n){return ga(i,e,1-Math.exp(-t*n))}function r1(i,e=1){return e-Math.abs(Tf(i,e*2)-e)}function o1(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function a1(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function c1(i,e){return i+Math.floor(Math.random()*(e-i+1))}function l1(i,e){return i+Math.random()*(e-i)}function h1(i){return i*(.5-Math.random())}function u1(i){i!==void 0&&(ep=i);let e=ep+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function f1(i){return i*ma}function d1(i){return i*cr}function p1(i){return(i&i-1)===0&&i!==0}function m1(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function g1(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function x1(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*p,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*p,a*c);break;case"ZYZ":i.set(l*p,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function _i(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function At(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Do={DEG2RAD:ma,RAD2DEG:cr,generateUUID:ai,clamp:pt,euclideanModulo:Tf,mapLinear:n1,inverseLerp:i1,lerp:ga,damp:s1,pingpong:r1,smoothstep:o1,smootherstep:a1,randInt:c1,randFloat:l1,randFloatSpread:h1,seededRandom:u1,degToRad:f1,radToDeg:d1,isPowerOfTwo:p1,ceilPowerOfTwo:m1,floorPowerOfTwo:g1,setQuaternionFromProperEuler:x1,normalize:At,denormalize:_i},ge=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ft=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=p,e[t+3]=x;return}if(u!==x||l!==f||c!==d||h!==p){let g=1-a,m=l*f+c*d+h*p+u*x,v=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let b=Math.sqrt(_),w=Math.atan2(b,m*v);g=Math.sin(g*w)/b,a=Math.sin(a*w)/b}let y=a*v;if(l=l*g+f*y,c=c*g+d*y,h=h*g+p*y,u=u*g+x*y,g===1-a){let b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+h*u+l*d-c*f,e[t+1]=l*p+h*f+c*u-a*d,e[t+2]=c*p+h*d+a*f-l*u,e[t+3]=h*p-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(tp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(tp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return xu.copy(this).projectOnVector(e),this.sub(xu)}reflect(e){return this.sub(xu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xu=new I,tp=new Ft,ht=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],x=s[0],g=s[3],m=s[6],v=s[1],_=s[4],y=s[7],b=s[2],w=s[5],E=s[8];return r[0]=o*x+a*v+l*b,r[3]=o*g+a*_+l*w,r[6]=o*m+a*y+l*E,r[1]=c*x+h*v+u*b,r[4]=c*g+h*_+u*w,r[7]=c*m+h*y+u*E,r[2]=f*x+d*v+p*b,r[5]=f*g+d*_+p*w,r[8]=f*m+d*y+p*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,p=t*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=u*x,e[1]=(s*c-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=f*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(yu.makeScale(e,t)),this}rotate(e){return this.premultiply(yu.makeRotation(-e)),this}translate(e,t){return this.premultiply(yu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},yu=new ht;function wf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function go(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Im(){let i=go("canvas");return i.style.display="block",i}var np={};function xo(i){i in np||(np[i]=!0,console.warn(i))}function Pm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var ip=new ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sp=new ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function y1(){let i={enabled:!0,workingColorSpace:xn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Et&&(s.r=ts(s.r),s.g=ts(s.g),s.b=ts(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Et&&(s.r=fo(s.r),s.g=fo(s.g),s.b=fo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===us?_a:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return xo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return xo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[xn]:{primaries:e,whitePoint:n,transfer:_a,toXYZ:ip,fromXYZ:sp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Vt},outputColorSpaceConfig:{drawingBufferColorSpace:Vt}},[Vt]:{primaries:e,whitePoint:n,transfer:Et,toXYZ:ip,fromXYZ:sp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Vt}}}),i}var _t=y1();function ts(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function fo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Kr,gl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Kr===void 0&&(Kr=go("canvas")),Kr.width=e.width,Kr.height=e.height;let s=Kr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Kr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=go("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ts(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ts(t[n]/255)*255):t[n]=ts(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},_1=0,yo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_1++}),this.uuid=ai(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(_u(s[o].image)):r.push(_u(s[o]))}else r=_u(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function _u(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?gl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var v1=0,vu=new I,rn=class i extends ns{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Di,s=Di,r=gn,o=Ti,a=$n,l=jn,c=i.DEFAULT_ANISOTROPY,h=us){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:v1++}),this.uuid=ai(),this.name="",this.source=new yo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(vu).x}get height(){return this.source.getSize(vu).y}get depth(){return this.source.getSize(vu).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==df)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ui:e.x=e.x-Math.floor(e.x);break;case Di:e.x=e.x<0?0:1;break;case po:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ui:e.y=e.y-Math.floor(e.y);break;case Di:e.y=e.y<0?0:1;break;case po:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=df;rn.DEFAULT_ANISOTROPY=1;var gt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,y=(d+1)/2,b=(m+1)/2,w=(h+f)/4,E=(u+x)/4,R=(p+g)/4;return _>y&&_>b?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=w/n,r=E/n):y>b?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=w/s,r=R/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=E/r,s=R/r),this.set(n,s,r,t),this}let v=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},xl=class extends ns{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new rn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:gn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new yo(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Un=class extends xl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ma=class extends rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var yl=class extends rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Kn=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(gi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(gi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=gi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,gi):gi.fromBufferAttribute(r,o),gi.applyMatrix4(e.matrixWorld),this.expandByPoint(gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Fc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fc.copy(n.boundingBox)),Fc.applyMatrix4(e.matrixWorld),this.union(Fc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,gi),gi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ia),Oc.subVectors(this.max,ia),Zr.subVectors(e.a,ia),Jr.subVectors(e.b,ia),jr.subVectors(e.c,ia),As.subVectors(Jr,Zr),Es.subVectors(jr,Jr),$s.subVectors(Zr,jr);let t=[0,-As.z,As.y,0,-Es.z,Es.y,0,-$s.z,$s.y,As.z,0,-As.x,Es.z,0,-Es.x,$s.z,0,-$s.x,-As.y,As.x,0,-Es.y,Es.x,0,-$s.y,$s.x,0];return!Mu(t,Zr,Jr,jr,Oc)||(t=[1,0,0,0,1,0,0,0,1],!Mu(t,Zr,Jr,jr,Oc))?!1:(Bc.crossVectors(As,Es),t=[Bc.x,Bc.y,Bc.z],Mu(t,Zr,Jr,jr,Oc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Zi=[new I,new I,new I,new I,new I,new I,new I,new I],gi=new I,Fc=new Kn,Zr=new I,Jr=new I,jr=new I,As=new I,Es=new I,$s=new I,ia=new I,Oc=new I,Bc=new I,Qs=new I;function Mu(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Qs.fromArray(i,r);let a=s.x*Math.abs(Qs.x)+s.y*Math.abs(Qs.y)+s.z*Math.abs(Qs.z),l=e.dot(Qs),c=t.dot(Qs),h=n.dot(Qs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var M1=new Kn,sa=new I,bu=new I,Fn=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):M1.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;sa.subVectors(e,this.center);let t=sa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(sa,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(bu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(sa.copy(e.center).add(bu)),this.expandByPoint(sa.copy(e.center).sub(bu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ji=new I,Su=new I,kc=new I,Rs=new I,Tu=new I,zc=new I,wu=new I,lr=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ji)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ji.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ji.copy(this.origin).addScaledVector(this.direction,t),Ji.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Su.copy(e).add(t).multiplyScalar(.5),kc.copy(t).sub(e).normalize(),Rs.copy(this.origin).sub(Su);let r=e.distanceTo(t)*.5,o=-this.direction.dot(kc),a=Rs.dot(this.direction),l=-Rs.dot(kc),c=Rs.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*l-a,f=o*a-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Su).addScaledVector(kc,f),d}intersectSphere(e,t){Ji.subVectors(e.center,this.origin);let n=Ji.dot(this.direction),s=Ji.dot(Ji)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ji)!==null}intersectTriangle(e,t,n,s,r){Tu.subVectors(t,e),zc.subVectors(n,e),wu.crossVectors(Tu,zc);let o=this.direction.dot(wu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Rs.subVectors(this.origin,e);let l=a*this.direction.dot(zc.crossVectors(Rs,zc));if(l<0)return null;let c=a*this.direction.dot(Tu.cross(Rs));if(c<0||l+c>o)return null;let h=-a*Rs.dot(wu);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$e=class i{constructor(e,t,n,s,r,o,a,l,c,h,u,f,d,p,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,f,d,p,x,g)}set(e,t,n,s,r,o,a,l,c,h,u,f,d,p,x,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/$r.setFromMatrixColumn(e,0).length(),r=1/$r.setFromMatrixColumn(e,1).length(),o=1/$r.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,p=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+p*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,p=c*h,x=c*u;t[0]=f+x*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-p,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,p=c*h,x=c*u;t[0]=f-x*a,t[4]=-o*u,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,p=a*h,x=a*u;t[0]=l*h,t[4]=p*c-d,t[8]=f*c+x,t[1]=l*u,t[5]=x*c+f,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,p=a*l,x=a*c;t[0]=l*h,t[4]=x-f*u,t[8]=p*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+p,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*l,d=o*c,p=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-p,t[2]=p*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(b1,e,S1)}lookAt(e,t,n){let s=this.elements;return Xn.subVectors(e,t),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),Cs.crossVectors(n,Xn),Cs.lengthSq()===0&&(Math.abs(n.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),Cs.crossVectors(n,Xn)),Cs.normalize(),Vc.crossVectors(Xn,Cs),s[0]=Cs.x,s[4]=Vc.x,s[8]=Xn.x,s[1]=Cs.y,s[5]=Vc.y,s[9]=Xn.y,s[2]=Cs.z,s[6]=Vc.z,s[10]=Xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],x=n[6],g=n[10],m=n[14],v=n[3],_=n[7],y=n[11],b=n[15],w=s[0],E=s[4],R=s[8],S=s[12],M=s[1],D=s[5],F=s[9],N=s[13],k=s[2],z=s[6],V=s[10],Y=s[14],W=s[3],ie=s[7],ae=s[11],te=s[15];return r[0]=o*w+a*M+l*k+c*W,r[4]=o*E+a*D+l*z+c*ie,r[8]=o*R+a*F+l*V+c*ae,r[12]=o*S+a*N+l*Y+c*te,r[1]=h*w+u*M+f*k+d*W,r[5]=h*E+u*D+f*z+d*ie,r[9]=h*R+u*F+f*V+d*ae,r[13]=h*S+u*N+f*Y+d*te,r[2]=p*w+x*M+g*k+m*W,r[6]=p*E+x*D+g*z+m*ie,r[10]=p*R+x*F+g*V+m*ae,r[14]=p*S+x*N+g*Y+m*te,r[3]=v*w+_*M+y*k+b*W,r[7]=v*E+_*D+y*z+b*ie,r[11]=v*R+_*F+y*V+b*ae,r[15]=v*S+_*N+y*Y+b*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],p=e[3],x=e[7],g=e[11],m=e[15];return p*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*d-n*l*d)+x*(+t*l*d-t*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+g*(+t*c*u-t*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+m*(-s*a*h-t*l*u+t*a*f+s*o*u-n*o*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],p=e[12],x=e[13],g=e[14],m=e[15],v=u*g*c-x*f*c+x*l*d-a*g*d-u*l*m+a*f*m,_=p*f*c-h*g*c-p*l*d+o*g*d+h*l*m-o*f*m,y=h*x*c-p*u*c+p*a*d-o*x*d-h*a*m+o*u*m,b=p*u*l-h*x*l-p*a*f+o*x*f+h*a*g-o*u*g,w=t*v+n*_+s*y+r*b;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/w;return e[0]=v*E,e[1]=(x*f*r-u*g*r-x*s*d+n*g*d+u*s*m-n*f*m)*E,e[2]=(a*g*r-x*l*r+x*s*c-n*g*c-a*s*m+n*l*m)*E,e[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*d-n*l*d)*E,e[4]=_*E,e[5]=(h*g*r-p*f*r+p*s*d-t*g*d-h*s*m+t*f*m)*E,e[6]=(p*l*r-o*g*r-p*s*c+t*g*c+o*s*m-t*l*m)*E,e[7]=(o*f*r-h*l*r+h*s*c-t*f*c-o*s*d+t*l*d)*E,e[8]=y*E,e[9]=(p*u*r-h*x*r-p*n*d+t*x*d+h*n*m-t*u*m)*E,e[10]=(o*x*r-p*a*r+p*n*c-t*x*c-o*n*m+t*a*m)*E,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*d-t*a*d)*E,e[12]=b*E,e[13]=(h*x*s-p*u*s+p*n*f-t*x*f-h*n*g+t*u*g)*E,e[14]=(p*a*s-o*x*s-p*n*l+t*x*l+o*n*g-t*a*g)*E,e[15]=(o*u*s-h*a*s+h*n*l-t*u*l-o*n*f+t*a*f)*E,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,p=r*u,x=o*h,g=o*u,m=a*u,v=l*c,_=l*h,y=l*u,b=n.x,w=n.y,E=n.z;return s[0]=(1-(x+m))*b,s[1]=(d+y)*b,s[2]=(p-_)*b,s[3]=0,s[4]=(d-y)*w,s[5]=(1-(f+m))*w,s[6]=(g+v)*w,s[7]=0,s[8]=(p+_)*E,s[9]=(g-v)*E,s[10]=(1-(f+x))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=$r.set(s[0],s[1],s[2]).length(),o=$r.set(s[4],s[5],s[6]).length(),a=$r.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],xi.copy(this);let c=1/r,h=1/o,u=1/a;return xi.elements[0]*=c,xi.elements[1]*=c,xi.elements[2]*=c,xi.elements[4]*=h,xi.elements[5]*=h,xi.elements[6]*=h,xi.elements[8]*=u,xi.elements[9]*=u,xi.elements[10]*=u,t.setFromRotationMatrix(xi),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Mi,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===Mi)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===va)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Mi,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===Mi)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===va)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},$r=new I,xi=new $e,b1=new I(0,0,0),S1=new I(1,1,1),Cs=new I,Vc=new I,Xn=new I,rp=new $e,op=new Ft,On=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(pt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-pt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return rp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(rp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return op.setFromEuler(this),this.setFromQuaternion(op,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};On.DEFAULT_ORDER="XYZ";var ba=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},T1=0,ap=new I,Qr=new Ft,ji=new $e,Hc=new I,ra=new I,w1=new I,A1=new Ft,cp=new I(1,0,0),lp=new I(0,1,0),hp=new I(0,0,1),up={type:"added"},E1={type:"removed"},eo={type:"childadded",child:null},Au={type:"childremoved",child:null},Rt=class i extends ns{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:T1++}),this.uuid=ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new I,t=new On,n=new Ft,s=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $e},normalMatrix:{value:new ht}}),this.matrix=new $e,this.matrixWorld=new $e,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ba,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Qr.setFromAxisAngle(e,t),this.quaternion.multiply(Qr),this}rotateOnWorldAxis(e,t){return Qr.setFromAxisAngle(e,t),this.quaternion.premultiply(Qr),this}rotateX(e){return this.rotateOnAxis(cp,e)}rotateY(e){return this.rotateOnAxis(lp,e)}rotateZ(e){return this.rotateOnAxis(hp,e)}translateOnAxis(e,t){return ap.copy(e).applyQuaternion(this.quaternion),this.position.add(ap.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(cp,e)}translateY(e){return this.translateOnAxis(lp,e)}translateZ(e){return this.translateOnAxis(hp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ji.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Hc.copy(e):Hc.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ra.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ji.lookAt(ra,Hc,this.up):ji.lookAt(Hc,ra,this.up),this.quaternion.setFromRotationMatrix(ji),s&&(ji.extractRotation(s.matrixWorld),Qr.setFromRotationMatrix(ji),this.quaternion.premultiply(Qr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(up),eo.child=e,this.dispatchEvent(eo),eo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(E1),Au.child=e,this.dispatchEvent(Au),Au.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ji.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ji.multiply(e.parent.matrixWorld)),e.applyMatrix4(ji),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(up),eo.child=e,this.dispatchEvent(eo),eo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,e,w1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,A1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Rt.DEFAULT_UP=new I(0,1,0);Rt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var yi=new I,$i=new I,Eu=new I,Qi=new I,to=new I,no=new I,fp=new I,Ru=new I,Cu=new I,Iu=new I,Pu=new gt,Lu=new gt,Du=new gt,vi=class i{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),yi.subVectors(e,t),s.cross(yi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){yi.subVectors(s,t),$i.subVectors(n,t),Eu.subVectors(e,t);let o=yi.dot(yi),a=yi.dot($i),l=yi.dot(Eu),c=$i.dot($i),h=$i.dot(Eu),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Qi.x),l.addScaledVector(o,Qi.y),l.addScaledVector(a,Qi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Pu.setScalar(0),Lu.setScalar(0),Du.setScalar(0),Pu.fromBufferAttribute(e,t),Lu.fromBufferAttribute(e,n),Du.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Pu,r.x),o.addScaledVector(Lu,r.y),o.addScaledVector(Du,r.z),o}static isFrontFacing(e,t,n,s){return yi.subVectors(n,t),$i.subVectors(e,t),yi.cross($i).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yi.subVectors(this.c,this.b),$i.subVectors(this.a,this.b),yi.cross($i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;to.subVectors(s,n),no.subVectors(r,n),Ru.subVectors(e,n);let l=to.dot(Ru),c=no.dot(Ru);if(l<=0&&c<=0)return t.copy(n);Cu.subVectors(e,s);let h=to.dot(Cu),u=no.dot(Cu);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(to,o);Iu.subVectors(e,r);let d=to.dot(Iu),p=no.dot(Iu);if(p>=0&&d<=p)return t.copy(r);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(no,a);let g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return fp.subVectors(r,s),a=(u-h)/(u-h+(d-p)),t.copy(s).addScaledVector(fp,a);let m=1/(g+x+f);return o=x*m,a=f*m,t.copy(n).addScaledVector(to,o).addScaledVector(no,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Lm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Is={h:0,s:0,l:0},Gc={h:0,s:0,l:0};function Nu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var He=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_t.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=_t.workingColorSpace){return this.r=e,this.g=t,this.b=n,_t.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=_t.workingColorSpace){if(e=Tf(e,1),t=pt(t,0,1),n=pt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Nu(o,r,e+1/3),this.g=Nu(o,r,e),this.b=Nu(o,r,e-1/3)}return _t.colorSpaceToWorking(this,s),this}setStyle(e,t=Vt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vt){let n=Lm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ts(e.r),this.g=ts(e.g),this.b=ts(e.b),this}copyLinearToSRGB(e){return this.r=fo(e.r),this.g=fo(e.g),this.b=fo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vt){return _t.workingToColorSpace(bn.copy(this),e),Math.round(pt(bn.r*255,0,255))*65536+Math.round(pt(bn.g*255,0,255))*256+Math.round(pt(bn.b*255,0,255))}getHexString(e=Vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_t.workingColorSpace){_t.workingToColorSpace(bn.copy(this),t);let n=bn.r,s=bn.g,r=bn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=_t.workingColorSpace){return _t.workingToColorSpace(bn.copy(this),t),e.r=bn.r,e.g=bn.g,e.b=bn.b,e}getStyle(e=Vt){_t.workingToColorSpace(bn.copy(this),e);let t=bn.r,n=bn.g,s=bn.b;return e!==Vt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Is),this.setHSL(Is.h+e,Is.s+t,Is.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Is),e.getHSL(Gc);let n=ga(Is.h,Gc.h,t),s=ga(Is.s,Gc.s,t),r=ga(Is.l,Gc.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bn=new He;He.NAMES=Lm;var R1=0,Sn=class extends ns{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:R1++}),this.uuid=ai(),this.name="",this.type="Material",this.blending=sr,this.side=fn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dl,this.blendDst=pl,this.blendEquation=Ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$u,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=nr,this.stencilZFail=nr,this.stencilZPass=nr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==sr&&(n.blending=this.blending),this.side!==fn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==dl&&(n.blendSrc=this.blendSrc),this.blendDst!==pl&&(n.blendDst=this.blendDst),this.blendEquation!==Ls&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==rr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==$u&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==nr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==nr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==nr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Bt=class extends Sn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=Xl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var sn=new I,Wc=new ge,C1=0,Tt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:C1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ml,this.updateRanges=[],this.gpuType=li,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Wc.fromBufferAttribute(this,t),Wc.applyMatrix3(e),this.setXY(t,Wc.x,Wc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix3(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=_i(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=At(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=_i(t,this.array)),t}setX(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=_i(t,this.array)),t}setY(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=_i(t,this.array)),t}setZ(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=_i(t,this.array)),t}setW(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=At(t,this.array),n=At(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=At(t,this.array),n=At(n,this.array),s=At(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=At(t,this.array),n=At(n,this.array),s=At(s,this.array),r=At(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ml&&(e.usage=this.usage),e}};var hr=class extends Tt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Sa=class extends Tt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ft=class extends Tt{constructor(e,t,n){super(new Float32Array(e),t,n)}},I1=0,ri=new $e,Uu=new Rt,io=new I,qn=new Kn,oa=new Kn,un=new I,Ct=class i extends ns{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:I1++}),this.uuid=ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(wf(e)?Sa:hr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ht().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ri.makeRotationFromQuaternion(e),this.applyMatrix4(ri),this}rotateX(e){return ri.makeRotationX(e),this.applyMatrix4(ri),this}rotateY(e){return ri.makeRotationY(e),this.applyMatrix4(ri),this}rotateZ(e){return ri.makeRotationZ(e),this.applyMatrix4(ri),this}translate(e,t,n){return ri.makeTranslation(e,t,n),this.applyMatrix4(ri),this}scale(e,t,n){return ri.makeScale(e,t,n),this.applyMatrix4(ri),this}lookAt(e){return Uu.lookAt(e),Uu.updateMatrix(),this.applyMatrix4(Uu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(io).negate(),this.translate(io.x,io.y,io.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ft(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];qn.setFromBufferAttribute(r),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,qn.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if(qn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];oa.setFromBufferAttribute(a),this.morphTargetsRelative?(un.addVectors(qn.min,oa.min),qn.expandByPoint(un),un.addVectors(qn.max,oa.max),qn.expandByPoint(un)):(qn.expandByPoint(oa.min),qn.expandByPoint(oa.max))}qn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)un.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(un));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)un.fromBufferAttribute(a,c),l&&(io.fromBufferAttribute(e,c),un.add(io)),s=Math.max(s,n.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Tt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new I,l[R]=new I;let c=new I,h=new I,u=new I,f=new ge,d=new ge,p=new ge,x=new I,g=new I;function m(R,S,M){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,M),f.fromBufferAttribute(r,R),d.fromBufferAttribute(r,S),p.fromBufferAttribute(r,M),h.sub(c),u.sub(c),d.sub(f),p.sub(f);let D=1/(d.x*p.y-p.x*d.y);isFinite(D)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(D),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(D),a[R].add(x),a[S].add(x),a[M].add(x),l[R].add(g),l[S].add(g),l[M].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let R=0,S=v.length;R<S;++R){let M=v[R],D=M.start,F=M.count;for(let N=D,k=D+F;N<k;N+=3)m(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let _=new I,y=new I,b=new I,w=new I;function E(R){b.fromBufferAttribute(s,R),w.copy(b);let S=a[R];_.copy(S),_.sub(b.multiplyScalar(b.dot(S))).normalize(),y.crossVectors(w,S);let D=y.dot(l[R])<0?-1:1;o.setXYZW(R,_.x,_.y,_.z,D)}for(let R=0,S=v.length;R<S;++R){let M=v[R],D=M.start,F=M.count;for(let N=D,k=D+F;N<k;N+=3)E(e.getX(N+0)),E(e.getX(N+1)),E(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Tt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new I,r=new I,o=new I,a=new I,l=new I,c=new I,h=new I,u=new I;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)un.fromBufferAttribute(e,t),un.normalize(),e.setXYZ(t,un.x,un.y,un.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let m=0;m<h;m++)f[p++]=c[d++]}return new Tt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},dp=new $e,er=new lr,Xc=new Fn,pp=new I,qc=new I,Yc=new I,Kc=new I,Fu=new I,Zc=new I,mp=new I,Jc=new I,ut=class extends Rt{constructor(e=new Ct,t=new Bt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Zc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Fu.fromBufferAttribute(u,e),o?Zc.addScaledVector(Fu,h):Zc.addScaledVector(Fu.sub(t),h))}t.add(Zc)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xc.copy(n.boundingSphere),Xc.applyMatrix4(r),er.copy(e.ray).recast(e.near),!(Xc.containsPoint(er.origin)===!1&&(er.intersectSphere(Xc,pp)===null||er.origin.distanceToSquared(pp)>(e.far-e.near)**2))&&(dp.copy(r).invert(),er.copy(e.ray).applyMatrix4(dp),!(n.boundingBox!==null&&er.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,er)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=o[g.materialIndex],v=Math.max(g.start,d.start),_=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let y=v,b=_;y<b;y+=3){let w=a.getX(y),E=a.getX(y+1),R=a.getX(y+2);s=jc(this,m,e,n,c,h,u,w,E,R),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let v=a.getX(g),_=a.getX(g+1),y=a.getX(g+2);s=jc(this,o,e,n,c,h,u,v,_,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=o[g.materialIndex],v=Math.max(g.start,d.start),_=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let y=v,b=_;y<b;y+=3){let w=y,E=y+1,R=y+2;s=jc(this,m,e,n,c,h,u,w,E,R),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let v=g,_=g+1,y=g+2;s=jc(this,o,e,n,c,h,u,v,_,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function P1(i,e,t,n,s,r,o,a){let l;if(e.side===_n?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===fn,a),l===null)return null;Jc.copy(a),Jc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Jc);return c<t.near||c>t.far?null:{distance:c,point:Jc.clone(),object:i}}function jc(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,qc),i.getVertexPosition(l,Yc),i.getVertexPosition(c,Kc);let h=P1(i,e,t,n,qc,Yc,Kc,mp);if(h){let u=new I;vi.getBarycoord(mp,qc,Yc,Kc,u),s&&(h.uv=vi.getInterpolatedAttribute(s,a,l,c,u,new ge)),r&&(h.uv1=vi.getInterpolatedAttribute(r,a,l,c,u,new ge)),o&&(h.normal=vi.getInterpolatedAttribute(o,a,l,c,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new I,materialIndex:0};vi.getNormal(qc,Yc,Kc,f.normal),h.face=f,h.barycoord=u}return h}var ci=class i extends Ct{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ft(c,3)),this.setAttribute("normal",new ft(h,3)),this.setAttribute("uv",new ft(u,2));function p(x,g,m,v,_,y,b,w,E,R,S){let M=y/E,D=b/R,F=y/2,N=b/2,k=w/2,z=E+1,V=R+1,Y=0,W=0,ie=new I;for(let ae=0;ae<V;ae++){let te=ae*D-N;for(let we=0;we<z;we++){let qe=we*M-F;ie[x]=qe*v,ie[g]=te*_,ie[m]=k,c.push(ie.x,ie.y,ie.z),ie[x]=0,ie[g]=0,ie[m]=w>0?1:-1,h.push(ie.x,ie.y,ie.z),u.push(we/E),u.push(1-ae/R),Y+=1}}for(let ae=0;ae<R;ae++)for(let te=0;te<E;te++){let we=f+te+z*ae,qe=f+te+z*(ae+1),nt=f+(te+1)+z*(ae+1),it=f+(te+1)+z*ae;l.push(we,qe,it),l.push(qe,nt,it),W+=6}a.addGroup(d,W,S),d+=W,f+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Rr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Tn(i){let e={};for(let t=0;t<i.length;t++){let n=Rr(i[t]);for(let s in n)e[s]=n[s]}return e}function L1(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Af(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:_t.workingColorSpace}var Ih={clone:Rr,merge:Tn},D1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,N1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yn=class extends Sn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=D1,this.fragmentShader=N1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Rr(e.uniforms),this.uniformsGroups=L1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ta=class extends Rt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $e,this.projectionMatrix=new $e,this.projectionMatrixInverse=new $e,this.coordinateSystem=Mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ps=new I,gp=new ge,xp=new ge,Ot=class extends Ta{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=cr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ma*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return cr*2*Math.atan(Math.tan(ma*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ps.x,Ps.y).multiplyScalar(-e/Ps.z),Ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ps.x,Ps.y).multiplyScalar(-e/Ps.z)}getViewSize(e,t){return this.getViewBounds(e,gp,xp),t.subVectors(xp,gp)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ma*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},so=-90,ro=1,_l=class extends Rt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ot(so,ro,e,t);s.layers=this.layers,this.add(s);let r=new Ot(so,ro,e,t);r.layers=this.layers,this.add(r);let o=new Ot(so,ro,e,t);o.layers=this.layers,this.add(o);let a=new Ot(so,ro,e,t);a.layers=this.layers,this.add(a);let l=new Ot(so,ro,e,t);l.layers=this.layers,this.add(l);let c=new Ot(so,ro,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Mi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===va)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},wa=class extends rn{constructor(e=[],t=wr,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},vl=class extends Un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new wa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ci(5,5,5),r=new yn({name:"CubemapFromEquirect",uniforms:Rr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:_n,blending:ls});r.uniforms.tEquirect.value=t;let o=new ut(s,r),a=t.minFilter;return t.minFilter===Ti&&(t.minFilter=gn),new _l(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Yn=class extends Rt{constructor(){super(),this.isGroup=!0,this.type="Group"}},U1={type:"move"},_o=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(U1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Yn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Aa=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new He(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ur=class extends Rt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},fr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ml,this.updateRanges=[],this.version=0,this.uuid=ai()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ai()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ai()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ln=new I,Ds=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ln.fromBufferAttribute(this,t),Ln.applyMatrix4(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ln.fromBufferAttribute(this,t),Ln.applyNormalMatrix(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ln.fromBufferAttribute(this,t),Ln.transformDirection(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=_i(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=At(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=At(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=At(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=At(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=At(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=_i(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=_i(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=_i(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=_i(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=At(t,this.array),n=At(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=At(t,this.array),n=At(n,this.array),s=At(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=At(t,this.array),n=At(n,this.array),s=At(s,this.array),r=At(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Tt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},vo=class extends Sn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},oo,aa=new I,ao=new I,co=new I,lo=new ge,ca=new ge,Dm=new $e,$c=new I,la=new I,Qc=new I,yp=new ge,Ou=new ge,_p=new ge,Ea=class extends Rt{constructor(e=new vo){if(super(),this.isSprite=!0,this.type="Sprite",oo===void 0){oo=new Ct;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new fr(t,5);oo.setIndex([0,1,2,0,2,3]),oo.setAttribute("position",new Ds(n,3,0,!1)),oo.setAttribute("uv",new Ds(n,2,3,!1))}this.geometry=oo,this.material=e,this.center=new ge(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ao.setFromMatrixScale(this.matrixWorld),Dm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),co.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ao.multiplyScalar(-co.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;el($c.set(-.5,-.5,0),co,o,ao,s,r),el(la.set(.5,-.5,0),co,o,ao,s,r),el(Qc.set(.5,.5,0),co,o,ao,s,r),yp.set(0,0),Ou.set(1,0),_p.set(1,1);let a=e.ray.intersectTriangle($c,la,Qc,!1,aa);if(a===null&&(el(la.set(-.5,.5,0),co,o,ao,s,r),Ou.set(0,1),a=e.ray.intersectTriangle($c,Qc,la,!1,aa),a===null))return;let l=e.ray.origin.distanceTo(aa);l<e.near||l>e.far||t.push({distance:l,point:aa.clone(),uv:vi.getInterpolation(aa,$c,la,Qc,yp,Ou,_p,new ge),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function el(i,e,t,n,s,r){lo.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(ca.x=r*lo.x-s*lo.y,ca.y=s*lo.x+r*lo.y):ca.copy(lo),i.copy(e),i.x+=ca.x,i.y+=ca.y,i.applyMatrix4(Dm)}var vp=new I,Mp=new gt,bp=new gt,F1=new I,Sp=new $e,tl=new I,Bu=new Fn,Tp=new $e,ku=new lr,dr=class extends ut{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ku,this.bindMatrix=new $e,this.bindMatrixInverse=new $e,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Kn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,tl),this.boundingBox.expandByPoint(tl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Fn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,tl),this.boundingSphere.expandByPoint(tl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bu.copy(this.boundingSphere),Bu.applyMatrix4(s),e.ray.intersectsSphere(Bu)!==!1&&(Tp.copy(s).invert(),ku.copy(e.ray).applyMatrix4(Tp),!(this.boundingBox!==null&&ku.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ku)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new gt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ku?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ym?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Mp.fromBufferAttribute(s.attributes.skinIndex,e),bp.fromBufferAttribute(s.attributes.skinWeight,e),vp.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=bp.getComponent(r);if(o!==0){let a=Mp.getComponent(r);Sp.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(F1.copy(vp).applyMatrix4(Sp),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Mo=class extends Rt{constructor(){super(),this.isBone=!0,this.type="Bone"}},pr=class extends rn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=mn,h=mn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},wp=new $e,O1=new $e,Ra=class i{constructor(e=[],t=[]){this.uuid=ai(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new $e)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new $e;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:O1;wp.multiplyMatrices(a,t[r]),wp.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new pr(t,e,e,$n,li);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Mo),this.bones.push(o),this.boneInverses.push(new $e().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Fi=class extends Tt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ho=new $e,Ap=new $e,nl=[],Ep=new Kn,B1=new $e,ha=new ut,ua=new Fn,is=class extends ut{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Fi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,B1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Kn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ho),Ep.copy(e.boundingBox).applyMatrix4(ho),this.boundingBox.union(Ep)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ho),ua.copy(e.boundingSphere).applyMatrix4(ho),this.boundingSphere.union(ua)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ha.geometry=this.geometry,ha.material=this.material,ha.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ua.copy(this.boundingSphere),ua.applyMatrix4(n),e.ray.intersectsSphere(ua)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ho),Ap.multiplyMatrices(n,ho),ha.matrixWorld=Ap,ha.raycast(e,nl);for(let o=0,a=nl.length;o<a;o++){let l=nl[o];l.instanceId=r,l.object=this,t.push(l)}nl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Fi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new pr(new Float32Array(s*this.count),s,this.count,Po,li));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},zu=new I,k1=new I,z1=new ht,oi=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=zu.subVectors(n,t).cross(k1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(zu),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||z1.getNormalMatrix(e),s=this.coplanarPoint(zu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},tr=new Fn,V1=new ge(.5,.5),il=new I,Ns=class{constructor(e=new oi,t=new oi,n=new oi,s=new oi,r=new oi,o=new oi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Mi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],x=r[9],g=r[10],m=r[11],v=r[12],_=r[13],y=r[14],b=r[15];if(s[0].setComponents(c-o,d-h,m-p,b-v).normalize(),s[1].setComponents(c+o,d+h,m+p,b+v).normalize(),s[2].setComponents(c+a,d+u,m+x,b+_).normalize(),s[3].setComponents(c-a,d-u,m-x,b-_).normalize(),n)s[4].setComponents(l,f,g,y).normalize(),s[5].setComponents(c-l,d-f,m-g,b-y).normalize();else if(s[4].setComponents(c-l,d-f,m-g,b-y).normalize(),t===Mi)s[5].setComponents(c+l,d+f,m+g,b+y).normalize();else if(t===va)s[5].setComponents(l,f,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),tr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),tr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(tr)}intersectsSprite(e){tr.center.set(0,0,0);let t=V1.distanceTo(e.center);return tr.radius=.7071067811865476+t,tr.applyMatrix4(e.matrixWorld),this.intersectsSphere(tr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(il.x=s.normal.x>0?e.max.x:e.min.x,il.y=s.normal.y>0?e.max.y:e.min.y,il.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(il)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var bo=class extends Sn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new He(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ml=new I,bl=new I,Rp=new $e,fa=new lr,sl=new Fn,Vu=new I,Cp=new I,mr=class extends Rt{constructor(e=new Ct,t=new bo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ml.fromBufferAttribute(t,s-1),bl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ml.distanceTo(bl);e.setAttribute("lineDistance",new ft(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sl.copy(n.boundingSphere),sl.applyMatrix4(s),sl.radius+=r,e.ray.intersectsSphere(sl)===!1)return;Rp.copy(s).invert(),fa.copy(e.ray).applyMatrix4(Rp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=d,g=p-1;x<g;x+=c){let m=h.getX(x),v=h.getX(x+1),_=rl(this,e,fa,l,m,v,x);_&&t.push(_)}if(this.isLineLoop){let x=h.getX(p-1),g=h.getX(d),m=rl(this,e,fa,l,x,g,p-1);m&&t.push(m)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let x=d,g=p-1;x<g;x+=c){let m=rl(this,e,fa,l,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){let x=rl(this,e,fa,l,p-1,d,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function rl(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Ml.fromBufferAttribute(a,s),bl.fromBufferAttribute(a,r),t.distanceSqToSegment(Ml,bl,Vu,Cp)>n)return;Vu.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Vu);if(!(c<e.near||c>e.far))return{distance:c,point:Cp.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Ip=new I,Pp=new I,Ca=class extends mr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Ip.fromBufferAttribute(t,s),Pp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ip.distanceTo(Pp);e.setAttribute("lineDistance",new ft(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ia=class extends mr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Us=class extends Sn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Lp=new $e,Qu=new lr,ol=new Fn,al=new I,gr=class extends Rt{constructor(e=new Ct,t=new Us){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ol.copy(n.boundingSphere),ol.applyMatrix4(s),ol.radius+=r,e.ray.intersectsSphere(ol)===!1)return;Lp.copy(s).invert(),Qu.copy(e.ray).applyMatrix4(Lp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=f,x=d;p<x;p++){let g=c.getX(p);al.fromBufferAttribute(u,g),Dp(al,g,l,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,x=d;p<x;p++)al.fromBufferAttribute(u,p),Dp(al,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Dp(i,e,t,n,s,r,o){let a=Qu.distanceSqToPoint(i);if(a<t){let l=new I;Qu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var xr=class extends rn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Pa=class extends rn{constructor(e,t,n=Os,s,r,o,a=mn,l=mn,c,h=mo,u=1){if(h!==mo&&h!==Io)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new yo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},La=class extends rn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Da=class i extends Ct{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new I,h=new ge;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ft(o,3)),this.setAttribute("normal",new ft(a,3)),this.setAttribute("uv",new ft(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Na=class i extends Ct{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,x=[],g=n/2,m=0;v(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new ft(u,3)),this.setAttribute("normal",new ft(f,3)),this.setAttribute("uv",new ft(d,2));function v(){let y=new I,b=new I,w=0,E=(t-e)/n;for(let R=0;R<=r;R++){let S=[],M=R/r,D=M*(t-e)+e;for(let F=0;F<=s;F++){let N=F/s,k=N*l+a,z=Math.sin(k),V=Math.cos(k);b.x=D*z,b.y=-M*n+g,b.z=D*V,u.push(b.x,b.y,b.z),y.set(z,E,V).normalize(),f.push(y.x,y.y,y.z),d.push(N,1-M),S.push(p++)}x.push(S)}for(let R=0;R<s;R++)for(let S=0;S<r;S++){let M=x[S][R],D=x[S+1][R],F=x[S+1][R+1],N=x[S][R+1];(e>0||S!==0)&&(h.push(M,D,N),w+=3),(t>0||S!==r-1)&&(h.push(D,F,N),w+=3)}c.addGroup(m,w,0),m+=w}function _(y){let b=p,w=new ge,E=new I,R=0,S=y===!0?e:t,M=y===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,g*M,0),f.push(0,M,0),d.push(.5,.5),p++;let D=p;for(let F=0;F<=s;F++){let k=F/s*l+a,z=Math.cos(k),V=Math.sin(k);E.x=S*V,E.y=g*M,E.z=S*z,u.push(E.x,E.y,E.z),f.push(0,M,0),w.x=z*.5+.5,w.y=V*.5*M+.5,d.push(w.x,w.y),p++}for(let F=0;F<s;F++){let N=b+F,k=D+F;y===!0?h.push(k,k+1,N):h.push(k+1,k,N),R+=3}c.addGroup(m,R,y===!0?1:2),m+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Sl=class i extends Ct{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new ft(r,3)),this.setAttribute("normal",new ft(r.slice(),3)),this.setAttribute("uv",new ft(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let _=new I,y=new I,b=new I;for(let w=0;w<t.length;w+=3)d(t[w+0],_),d(t[w+1],y),d(t[w+2],b),l(_,y,b,v)}function l(v,_,y,b){let w=b+1,E=[];for(let R=0;R<=w;R++){E[R]=[];let S=v.clone().lerp(y,R/w),M=_.clone().lerp(y,R/w),D=w-R;for(let F=0;F<=D;F++)F===0&&R===w?E[R][F]=S:E[R][F]=S.clone().lerp(M,F/D)}for(let R=0;R<w;R++)for(let S=0;S<2*(w-R)-1;S++){let M=Math.floor(S/2);S%2===0?(f(E[R][M+1]),f(E[R+1][M]),f(E[R][M])):(f(E[R][M+1]),f(E[R+1][M+1]),f(E[R+1][M]))}}function c(v){let _=new I;for(let y=0;y<r.length;y+=3)_.x=r[y+0],_.y=r[y+1],_.z=r[y+2],_.normalize().multiplyScalar(v),r[y+0]=_.x,r[y+1]=_.y,r[y+2]=_.z}function h(){let v=new I;for(let _=0;_<r.length;_+=3){v.x=r[_+0],v.y=r[_+1],v.z=r[_+2];let y=g(v)/2/Math.PI+.5,b=m(v)/Math.PI+.5;o.push(y,1-b)}p(),u()}function u(){for(let v=0;v<o.length;v+=6){let _=o[v+0],y=o[v+2],b=o[v+4],w=Math.max(_,y,b),E=Math.min(_,y,b);w>.9&&E<.1&&(_<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),b<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,_){let y=v*3;_.x=e[y+0],_.y=e[y+1],_.z=e[y+2]}function p(){let v=new I,_=new I,y=new I,b=new I,w=new ge,E=new ge,R=new ge;for(let S=0,M=0;S<r.length;S+=9,M+=6){v.set(r[S+0],r[S+1],r[S+2]),_.set(r[S+3],r[S+4],r[S+5]),y.set(r[S+6],r[S+7],r[S+8]),w.set(o[M+0],o[M+1]),E.set(o[M+2],o[M+3]),R.set(o[M+4],o[M+5]),b.copy(v).add(_).add(y).divideScalar(3);let D=g(b);x(w,M+0,v,D),x(E,M+2,_,D),x(R,M+4,y,D)}}function x(v,_,y,b){b<0&&v.x===1&&(o[_]=v.x-1),y.x===0&&y.z===0&&(o[_]=b/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var Zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ge:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new I,s=[],r=[],o=[],a=new I,l=new $e;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new I)}r[0]=new I,o[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(pt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(pt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},So=class extends Zn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ge){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Tl=class extends So{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ef(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var cl=new I,Hu=new Ef,Gu=new Ef,Wu=new Ef,ss=class extends Zn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new I){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(cl.subVectors(s[0],s[1]).add(s[0]),c=cl);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(cl.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=cl),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),Hu.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,x,g),Gu.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,x,g),Wu.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(Hu.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Gu.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Wu.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Hu.calc(l),Gu.calc(l),Wu.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Np(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function H1(i,e){let t=1-i;return t*t*e}function G1(i,e){return 2*(1-i)*i*e}function W1(i,e){return i*i*e}function xa(i,e,t,n){return H1(i,e)+G1(i,t)+W1(i,n)}function X1(i,e){let t=1-i;return t*t*t*e}function q1(i,e){let t=1-i;return 3*t*t*i*e}function Y1(i,e){return 3*(1-i)*i*i*e}function K1(i,e){return i*i*i*e}function ya(i,e,t,n,s){return X1(i,e)+q1(i,t)+Y1(i,n)+K1(i,s)}var Ua=class extends Zn{constructor(e=new ge,t=new ge,n=new ge,s=new ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ge){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ya(e,s.x,r.x,o.x,a.x),ya(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},wl=class extends Zn{constructor(e=new I,t=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new I){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ya(e,s.x,r.x,o.x,a.x),ya(e,s.y,r.y,o.y,a.y),ya(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Fa=class extends Zn{constructor(e=new ge,t=new ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ge){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Al=class extends Zn{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oa=class extends Zn{constructor(e=new ge,t=new ge,n=new ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ge){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(xa(e,s.x,r.x,o.x),xa(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ba=class extends Zn{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(xa(e,s.x,r.x,o.x),xa(e,s.y,r.y,o.y),xa(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ka=class extends Zn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ge){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Np(a,l.x,c.x,h.x,u.x),Np(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ge().fromArray(s))}return this}},El=Object.freeze({__proto__:null,ArcCurve:Tl,CatmullRomCurve3:ss,CubicBezierCurve:Ua,CubicBezierCurve3:wl,EllipseCurve:So,LineCurve:Fa,LineCurve3:Al,QuadraticBezierCurve:Oa,QuadraticBezierCurve3:Ba,SplineCurve:ka}),Rl=class extends Zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new El[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new El[s.type]().fromJSON(s))}return this}},za=class extends Rl{constructor(e){super(),this.type="Path",this.currentPoint=new ge,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Fa(this.currentPoint.clone(),new ge(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Oa(this.currentPoint.clone(),new ge(e,t),new ge(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Ua(this.currentPoint.clone(),new ge(e,t),new ge(n,s),new ge(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ka(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new So(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},To=class extends za{constructor(e){super(e),this.uuid=ai(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new za().fromJSON(s))}return this}};function Z1(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Nm(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=ex(i,e,r,t)),i.length>80*t){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=t;f<s;f+=t){let d=i[f],p=i[f+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Va(r,o,t,a,l,c,0),o}function Nm(i,e,t,n,s){let r;if(s===ux(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Up(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Up(o/n|0,i[o],i[o+1],r);return r&&wo(r,r.next)&&(Ga(r),r=r.next),r}function yr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(wo(t,t.next)||Yt(t.prev,t,t.next)===0)){if(Ga(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Va(i,e,t,n,s,r,o){if(!i)return;!o&&r&&rx(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?j1(i,n,s,r):J1(i)){e.push(l.i,i.i,c.i),Ga(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=$1(yr(i),e),Va(i,e,t,n,s,r,2)):o===2&&Q1(i,e,t,n,s,r):Va(yr(i),e,t,n,s,r,1);break}}}function J1(i){let e=i.prev,t=i,n=i.next;if(Yt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&pa(s,a,r,l,o,c,p.x,p.y)&&Yt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function j1(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Yt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),p=Math.min(h,u,f),x=Math.max(a,l,c),g=Math.max(h,u,f),m=ef(d,p,e,t,n),v=ef(x,g,e,t,n),_=i.prevZ,y=i.nextZ;for(;_&&_.z>=m&&y&&y.z<=v;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&pa(a,h,l,u,c,f,_.x,_.y)&&Yt(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=d&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&pa(a,h,l,u,c,f,y.x,y.y)&&Yt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=m;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&pa(a,h,l,u,c,f,_.x,_.y)&&Yt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=v;){if(y.x>=d&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&pa(a,h,l,u,c,f,y.x,y.y)&&Yt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function $1(i,e){let t=i;do{let n=t.prev,s=t.next.next;!wo(n,s)&&Fm(n,t,t.next,s)&&Ha(n,s)&&Ha(s,n)&&(e.push(n.i,t.i,s.i),Ga(t),Ga(t.next),t=i=s),t=t.next}while(t!==i);return yr(t)}function Q1(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&cx(o,a)){let l=Om(o,a);o=yr(o,o.next),l=yr(l,l.next),Va(o,e,t,n,s,r,0),Va(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function ex(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Nm(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(ax(c))}s.sort(tx);for(let r=0;r<s.length;r++)t=nx(s[r],t);return t}function tx(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function nx(i,e){let t=ix(i,e);if(!t)return e;let n=Om(t,i);return yr(n,n.next),yr(t,t.next)}function ix(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(wo(i,t))return t;do{if(wo(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Um(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Ha(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&sx(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function sx(i,e){return Yt(i.prev,i,e.prev)<0&&Yt(e.next,i,i.next)<0}function rx(i,e,t,n){let s=i;do s.z===0&&(s.z=ef(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ox(s)}function ox(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function ef(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function ax(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Um(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function pa(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Um(i,e,t,n,s,r,o,a)}function cx(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!lx(i,e)&&(Ha(i,e)&&Ha(e,i)&&hx(i,e)&&(Yt(i.prev,i,e.prev)||Yt(i,e.prev,e))||wo(i,e)&&Yt(i.prev,i,i.next)>0&&Yt(e.prev,e,e.next)>0)}function Yt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function wo(i,e){return i.x===e.x&&i.y===e.y}function Fm(i,e,t,n){let s=hl(Yt(i,e,t)),r=hl(Yt(i,e,n)),o=hl(Yt(t,n,i)),a=hl(Yt(t,n,e));return!!(s!==r&&o!==a||s===0&&ll(i,t,e)||r===0&&ll(i,n,e)||o===0&&ll(t,i,n)||a===0&&ll(t,e,n))}function ll(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function hl(i){return i>0?1:i<0?-1:0}function lx(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Fm(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ha(i,e){return Yt(i.prev,i,i.next)<0?Yt(i,e,i.next)>=0&&Yt(i,i.prev,e)>=0:Yt(i,e,i.prev)<0||Yt(i,i.next,e)<0}function hx(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Om(i,e){let t=tf(i.i,i.x,i.y),n=tf(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Up(i,e,t,n){let s=tf(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ga(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function tf(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ux(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var nf=class{static triangulate(e,t,n=2){return Z1(e,t,n)}},ir=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Fp(e),Op(n,e);let o=e.length;t.forEach(Fp);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Op(n,t[l]);let a=nf.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Fp(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Op(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Wa=class i extends Ct{constructor(e=new To([new ge(.5,.5),new ge(-.5,.5),new ge(-.5,-.5),new ge(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new ft(s,3)),this.setAttribute("uv",new ft(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:fx,_,y=!1,b,w,E,R;m&&(_=m.getSpacedPoints(h),y=!0,f=!1,b=m.computeFrenetFrames(h,!1),w=new I,E=new I,R=new I),f||(g=0,d=0,p=0,x=0);let S=a.extractPoints(c),M=S.shape,D=S.holes;if(!ir.isClockWise(M)){M=M.reverse();for(let ce=0,re=D.length;ce<re;ce++){let se=D[ce];ir.isClockWise(se)&&(D[ce]=se.reverse())}}function N(ce){let se=10000000000000001e-36,G=ce[0];for(let pe=1;pe<=ce.length;pe++){let ne=pe%ce.length,_e=ce[ne],ye=_e.x-G.x,xe=_e.y-G.y,A=ye*ye+xe*xe,T=Math.max(Math.abs(_e.x),Math.abs(_e.y),Math.abs(G.x),Math.abs(G.y)),H=se*T*T;if(A<=H){ce.splice(ne,1),pe--;continue}G=_e}}N(M),D.forEach(N);let k=D.length,z=M;for(let ce=0;ce<k;ce++){let re=D[ce];M=M.concat(re)}function V(ce,re,se){return re||console.error("THREE.ExtrudeGeometry: vec does not exist"),ce.clone().addScaledVector(re,se)}let Y=M.length;function W(ce,re,se){let G,pe,ne,_e=ce.x-re.x,ye=ce.y-re.y,xe=se.x-ce.x,A=se.y-ce.y,T=_e*_e+ye*ye,H=_e*A-ye*xe;if(Math.abs(H)>Number.EPSILON){let K=Math.sqrt(T),he=Math.sqrt(xe*xe+A*A),Z=re.x-ye/K,Ie=re.y+_e/K,ue=se.x-A/he,De=se.y+xe/he,Ue=((ue-Z)*A-(De-Ie)*xe)/(_e*A-ye*xe);G=Z+_e*Ue-ce.x,pe=Ie+ye*Ue-ce.y;let le=G*G+pe*pe;if(le<=2)return new ge(G,pe);ne=Math.sqrt(le/2)}else{let K=!1;_e>Number.EPSILON?xe>Number.EPSILON&&(K=!0):_e<-Number.EPSILON?xe<-Number.EPSILON&&(K=!0):Math.sign(ye)===Math.sign(A)&&(K=!0),K?(G=-ye,pe=_e,ne=Math.sqrt(T)):(G=_e,pe=ye,ne=Math.sqrt(T/2))}return new ge(G/ne,pe/ne)}let ie=[];for(let ce=0,re=z.length,se=re-1,G=ce+1;ce<re;ce++,se++,G++)se===re&&(se=0),G===re&&(G=0),ie[ce]=W(z[ce],z[se],z[G]);let ae=[],te,we=ie.concat();for(let ce=0,re=k;ce<re;ce++){let se=D[ce];te=[];for(let G=0,pe=se.length,ne=pe-1,_e=G+1;G<pe;G++,ne++,_e++)ne===pe&&(ne=0),_e===pe&&(_e=0),te[G]=W(se[G],se[ne],se[_e]);ae.push(te),we=we.concat(te)}let qe;if(g===0)qe=ir.triangulateShape(z,D);else{let ce=[],re=[];for(let se=0;se<g;se++){let G=se/g,pe=d*Math.cos(G*Math.PI/2),ne=p*Math.sin(G*Math.PI/2)+x;for(let _e=0,ye=z.length;_e<ye;_e++){let xe=V(z[_e],ie[_e],ne);Re(xe.x,xe.y,-pe),G===0&&ce.push(xe)}for(let _e=0,ye=k;_e<ye;_e++){let xe=D[_e];te=ae[_e];let A=[];for(let T=0,H=xe.length;T<H;T++){let K=V(xe[T],te[T],ne);Re(K.x,K.y,-pe),G===0&&A.push(K)}G===0&&re.push(A)}}qe=ir.triangulateShape(ce,re)}let nt=qe.length,it=p+x;for(let ce=0;ce<Y;ce++){let re=f?V(M[ce],we[ce],it):M[ce];y?(E.copy(b.normals[0]).multiplyScalar(re.x),w.copy(b.binormals[0]).multiplyScalar(re.y),R.copy(_[0]).add(E).add(w),Re(R.x,R.y,R.z)):Re(re.x,re.y,0)}for(let ce=1;ce<=h;ce++)for(let re=0;re<Y;re++){let se=f?V(M[re],we[re],it):M[re];y?(E.copy(b.normals[ce]).multiplyScalar(se.x),w.copy(b.binormals[ce]).multiplyScalar(se.y),R.copy(_[ce]).add(E).add(w),Re(R.x,R.y,R.z)):Re(se.x,se.y,u/h*ce)}for(let ce=g-1;ce>=0;ce--){let re=ce/g,se=d*Math.cos(re*Math.PI/2),G=p*Math.sin(re*Math.PI/2)+x;for(let pe=0,ne=z.length;pe<ne;pe++){let _e=V(z[pe],ie[pe],G);Re(_e.x,_e.y,u+se)}for(let pe=0,ne=D.length;pe<ne;pe++){let _e=D[pe];te=ae[pe];for(let ye=0,xe=_e.length;ye<xe;ye++){let A=V(_e[ye],te[ye],G);y?Re(A.x,A.y+_[h-1].y,_[h-1].x+se):Re(A.x,A.y,u+se)}}}Q(),ee();function Q(){let ce=s.length/3;if(f){let re=0,se=Y*re;for(let G=0;G<nt;G++){let pe=qe[G];Te(pe[2]+se,pe[1]+se,pe[0]+se)}re=h+g*2,se=Y*re;for(let G=0;G<nt;G++){let pe=qe[G];Te(pe[0]+se,pe[1]+se,pe[2]+se)}}else{for(let re=0;re<nt;re++){let se=qe[re];Te(se[2],se[1],se[0])}for(let re=0;re<nt;re++){let se=qe[re];Te(se[0]+Y*h,se[1]+Y*h,se[2]+Y*h)}}n.addGroup(ce,s.length/3-ce,0)}function ee(){let ce=s.length/3,re=0;Ee(z,re),re+=z.length;for(let se=0,G=D.length;se<G;se++){let pe=D[se];Ee(pe,re),re+=pe.length}n.addGroup(ce,s.length/3-ce,1)}function Ee(ce,re){let se=ce.length;for(;--se>=0;){let G=se,pe=se-1;pe<0&&(pe=ce.length-1);for(let ne=0,_e=h+g*2;ne<_e;ne++){let ye=Y*ne,xe=Y*(ne+1),A=re+G+ye,T=re+pe+ye,H=re+pe+xe,K=re+G+xe;at(A,T,H,K)}}}function Re(ce,re,se){l.push(ce),l.push(re),l.push(se)}function Te(ce,re,se){mt(ce),mt(re),mt(se);let G=s.length/3,pe=v.generateTopUV(n,s,G-3,G-2,G-1);O(pe[0]),O(pe[1]),O(pe[2])}function at(ce,re,se,G){mt(ce),mt(re),mt(G),mt(re),mt(se),mt(G);let pe=s.length/3,ne=v.generateSideWallUV(n,s,pe-6,pe-3,pe-2,pe-1);O(ne[0]),O(ne[1]),O(ne[3]),O(ne[1]),O(ne[2]),O(ne[3])}function mt(ce){s.push(l[ce*3+0]),s.push(l[ce*3+1]),s.push(l[ce*3+2])}function O(ce){r.push(ce.x),r.push(ce.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return dx(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new El[s.type]().fromJSON(s)),new i(n,e.options)}},fx={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ge(r,o),new ge(a,l),new ge(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],p=e[s*3+2],x=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ge(o,1-l),new ge(c,1-u),new ge(f,1-p),new ge(x,1-m)]:[new ge(a,1-l),new ge(h,1-u),new ge(d,1-p),new ge(g,1-m)]}};function dx(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var _r=class i extends Sl{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},bi=class i extends Ct{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,d=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let v=m*f-o;for(let _=0;_<c;_++){let y=_*u-r;p.push(y,-v,0),x.push(0,0,1),g.push(_/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<a;v++){let _=v+c*m,y=v+c*(m+1),b=v+1+c*(m+1),w=v+1+c*m;d.push(_,y,w),d.push(y,b,w)}this.setIndex(d),this.setAttribute("position",new ft(p,3)),this.setAttribute("normal",new ft(x,3)),this.setAttribute("uv",new ft(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Xa=class i extends Ct{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new I,f=new I,d=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let v=[],_=m/n,y=0;m===0&&o===0?y=.5/t:m===n&&l===Math.PI&&(y=-.5/t);for(let b=0;b<=t;b++){let w=b/t;u.x=-e*Math.cos(s+w*r)*Math.sin(o+_*a),u.y=e*Math.cos(o+_*a),u.z=e*Math.sin(s+w*r)*Math.sin(o+_*a),p.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(w+y,1-_),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<t;v++){let _=h[m][v+1],y=h[m][v],b=h[m+1][v],w=h[m+1][v+1];(m!==0||o>0)&&d.push(_,y,w),(m!==n-1||l<Math.PI)&&d.push(y,b,w)}this.setIndex(d),this.setAttribute("position",new ft(p,3)),this.setAttribute("normal",new ft(x,3)),this.setAttribute("uv",new ft(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var vr=class i extends Ct{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new I,u=new I,f=new I;for(let d=0;d<=n;d++)for(let p=0;p<=s;p++){let x=p/s*r,g=d/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(x),u.y=(e+t*Math.cos(g))*Math.sin(x),u.z=t*Math.sin(g),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(p/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=s;p++){let x=(s+1)*d+p-1,g=(s+1)*(d-1)+p-1,m=(s+1)*(d-1)+p,v=(s+1)*d+p;o.push(x,g,v),o.push(g,m,v)}this.setIndex(o),this.setAttribute("position",new ft(a,3)),this.setAttribute("normal",new ft(l,3)),this.setAttribute("uv",new ft(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Mr=class i extends Ct{constructor(e=new Ba(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new I,l=new I,c=new ge,h=new I,u=[],f=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new ft(u,3)),this.setAttribute("normal",new ft(f,3)),this.setAttribute("uv",new ft(d,2));function x(){for(let _=0;_<t;_++)g(_);g(r===!1?t:0),v(),m()}function g(_){h=e.getPointAt(_/t,h);let y=o.normals[_],b=o.binormals[_];for(let w=0;w<=s;w++){let E=w/s*Math.PI*2,R=Math.sin(E),S=-Math.cos(E);l.x=S*y.x+R*b.x,l.y=S*y.y+R*b.y,l.z=S*y.z+R*b.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let _=1;_<=t;_++)for(let y=1;y<=s;y++){let b=(s+1)*(_-1)+(y-1),w=(s+1)*_+(y-1),E=(s+1)*_+y,R=(s+1)*(_-1)+y;p.push(b,w,R),p.push(w,E,R)}}function v(){for(let _=0;_<=t;_++)for(let y=0;y<=s;y++)c.x=_/t,c.y=y/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new El[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var $t=class extends Sn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ch,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Bn=class extends $t{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ge(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return pt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new He(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new He(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new He(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var qa=class extends Sn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ch,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=Xl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Cl=class extends Sn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Il=class extends Sn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ul(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function px(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function mx(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Bp(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function Bm(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var rs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Pl=class extends rs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zu,endingEnd:Zu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ju:r=e,a=2*t-n;break;case ju:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ju:o=e,l=2*n-t;break;case ju:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),x=p*p,g=x*p,m=-f*g+2*f*x-f*p,v=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*p+1,_=(-1-d)*g+(1.5+d)*x+.5*p,y=d*g-d*x;for(let b=0;b!==a;++b)r[b]=m*o[h+b]+v*o[c+b]+_*o[l+b]+y*o[u+b];return r}},Ll=class extends rs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Dl=class extends rs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},kn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ul(t,this.TimeBufferType),this.values=ul(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ul(e.times,Array),values:ul(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Dl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ll(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Pl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case or:t=this.InterpolantFactoryMethodDiscrete;break;case ar:t=this.InterpolantFactoryMethodLinear;break;case fl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return or;case this.InterpolantFactoryMethodLinear:return ar;case this.InterpolantFactoryMethodSmooth:return fl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&px(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===fl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let x=t[u+p];if(x!==t[f+p]||x!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};kn.prototype.ValueTypeName="";kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=ar;var os=class extends kn{constructor(e,t,n){super(e,t,n)}};os.prototype.ValueTypeName="bool";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=or;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var Ya=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}};Ya.prototype.ValueTypeName="color";var Oi=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}};Oi.prototype.ValueTypeName="number";var Nl=class extends rs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Ft.slerpFlat(r,0,o,c-a,o,c,l);return r}},Bi=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Nl(this.times,this.values,this.getValueSize(),e)}};Bi.prototype.ValueTypeName="quaternion";Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var as=class extends kn{constructor(e,t,n){super(e,t,n)}};as.prototype.ValueTypeName="string";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=or;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var ki=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}};ki.prototype.ValueTypeName="vector";var Ka=class{constructor(e="",t=-1,n=[],s=_m){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=ai(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(xx(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(kn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=mx(l);l=Bp(l,1,h),c=Bp(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Oi(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,p,x){if(d.length!==0){let g=[],m=[];Bm(d,g,m,p),g.length!==0&&x.push(new u(f,g,m))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},p;for(p=0;p<f.length;p++)if(f[p].morphTargets)for(let x=0;x<f[p].morphTargets.length;x++)d[f[p].morphTargets[x]]=-1;for(let x in d){let g=[],m=[];for(let v=0;v!==f[p].morphTargets.length;++v){let _=f[p];g.push(_.time),m.push(_.morphTarget===x?1:0)}s.push(new Oi(".morphTargetInfluence["+x+"]",g,m))}l=d.length*o}else{let d=".bones["+t[u].name+"]";n(ki,d+".position",f,"pos",s),n(Bi,d+".quaternion",f,"rot",s),n(ki,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function gx(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Oi;case"vector":case"vector2":case"vector3":case"vector4":return ki;case"color":return Ya;case"quaternion":return Bi;case"bool":case"boolean":return os;case"string":return as}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function xx(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=gx(i.type);if(i.times===void 0){let t=[],n=[];Bm(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var Ni={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Ul=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},km=new Ul,zi=class{constructor(e){this.manager=e!==void 0?e:km,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};zi.DEFAULT_MATERIAL_NAME="__DEFAULT";var es={},sf=class extends Error{constructor(e,t){super(e),this.response=t}},Ao=class extends zi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ni.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(es[e]!==void 0){es[e].push({onLoad:t,onProgress:n,onError:s});return}es[e]=[],es[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=es[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,x=0,g=new ReadableStream({start(m){v();function v(){u.read().then(({done:_,value:y})=>{if(_)m.close();else{x+=y.byteLength;let b=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:d});for(let w=0,E=h.length;w<E;w++){let R=h[w];R.onProgress&&R.onProgress(b)}m.enqueue(y),v()}},_=>{m.error(_)})}}});return new Response(g)}else throw new sf(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{Ni.add(`file:${e}`,c);let h=es[e];delete es[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=es[e];if(h===void 0)throw this.manager.itemError(e),c;delete es[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var uo=new WeakMap,Fl=class extends zi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ni.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=uo.get(o);u===void 0&&(u=[],uo.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=go("img");function l(){h(),t&&t(this);let u=uo.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}uo.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),Ni.remove(`image:${e}`);let f=uo.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(u)}uo.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ni.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Za=class extends zi{constructor(e){super(e)}load(e,t,n,s){let r=new rn,o=new Fl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},br=class extends Rt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ja=class extends br{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new He(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Xu=new $e,kp=new I,zp=new I,ja=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.mapType=jn,this.map=null,this.mapPass=null,this.matrix=new $e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ns,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;kp.setFromMatrixPosition(e.matrixWorld),t.position.copy(kp),zp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(zp),t.updateMatrixWorld(),Xu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xu,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Xu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},rf=class extends ja{constructor(){super(new Ot(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=cr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Sr=class extends br{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new rf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Vp=new $e,da=new I,qu=new I,of=class extends ja{constructor(){super(new Ot(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ge(4,2),this._viewportCount=6,this._viewports=[new gt(2,1,1,1),new gt(0,1,1,1),new gt(3,1,1,1),new gt(1,1,1,1),new gt(3,0,1,1),new gt(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),da.setFromMatrixPosition(e.matrixWorld),n.position.copy(da),qu.copy(n.position),qu.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(qu),n.updateMatrixWorld(),s.makeTranslation(-da.x,-da.y,-da.z),Vp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vp,n.coordinateSystem,n.reversedDepth)}},Si=class extends br{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new of}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Tr=class extends Ta{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},af=class extends ja{constructor(){super(new Tr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fs=class extends br{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.shadow=new af}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var cs=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},$a=class extends Ct{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Yu=new WeakMap,Qa=class extends zi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ni.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{if(Yu.has(o)===!0)s&&s(Yu.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ni.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Yu.set(l,c),Ni.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ni.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ol=class extends Ot{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Rf="\\[\\]\\.:\\/",yx=new RegExp("["+Rf+"]","g"),Cf="[^"+Rf+"]",_x="[^"+Rf.replace("\\.","")+"]",vx=/((?:WC+[\/:])*)/.source.replace("WC",Cf),Mx=/(WCOD+)?/.source.replace("WCOD",_x),bx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Cf),Sx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Cf),Tx=new RegExp("^"+vx+Mx+bx+Sx+"$"),wx=["material","materials","bones","map"],cf=class{constructor(e,t,n){let s=n||Ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ut=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(yx,"")}static parseTrackName(e){let t=Tx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);wx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ut.Composite=cf;Ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ut.prototype.GetterByBindingType=[Ut.prototype._getValue_direct,Ut.prototype._getValue_array,Ut.prototype._getValue_arrayElement,Ut.prototype._getValue_toArray];Ut.prototype.SetterByBindingTypeAndVersioning=[[Ut.prototype._setValue_direct,Ut.prototype._setValue_direct_setNeedsUpdate,Ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_array,Ut.prototype._setValue_array_setNeedsUpdate,Ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_arrayElement,Ut.prototype._setValue_arrayElement_setNeedsUpdate,Ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_fromArray,Ut.prototype._setValue_fromArray_setNeedsUpdate,Ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var mb=new Float32Array(1);function If(i,e,t,n){let s=Ax(n);switch(t){case yf:return i*e;case Po:return i*e/s.components*s.byteLength;case $l:return i*e/s.components*s.byteLength;case vf:return i*e*2/s.components*s.byteLength;case Ql:return i*e*2/s.components*s.byteLength;case _f:return i*e*3/s.components*s.byteLength;case $n:return i*e*4/s.components*s.byteLength;case eh:return i*e*4/s.components*s.byteLength;case tc:case nc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ic:case sc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case nh:case sh:return Math.max(i,16)*Math.max(e,8)/4;case th:case ih:return Math.max(i,8)*Math.max(e,8)/2;case rh:case oh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ah:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ch:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case lh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case hh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case uh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case fh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case dh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ph:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case mh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case gh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case xh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case yh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case _h:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case vh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Mh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case bh:case Sh:case Th:return Math.ceil(i/4)*Math.ceil(e/4)*16;case wh:case Ah:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Eh:case Rh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ax(i){switch(i){case jn:case pf:return{byteLength:1,components:1};case Ro:case mf:case Bs:return{byteLength:2,components:1};case Jl:case jl:return{byteLength:2,components:4};case Os:case Zl:case li:return{byteLength:4,components:1};case gf:case xf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function l0(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Rx(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],x=u[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let x=u[d];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Cx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ix=`#ifdef USE_ALPHAHASH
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
#endif`,Px=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Nx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ux=`#ifdef USE_AOMAP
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
#endif`,Fx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ox=`#ifdef USE_BATCHING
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
#endif`,Bx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hx=`#ifdef USE_IRIDESCENCE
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
#endif`,Gx=`#ifdef USE_BUMPMAP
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
#endif`,Wx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Zx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Jx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,jx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,$x=`#define PI 3.141592653589793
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
} // validated`,Qx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ey=`vec3 transformedNormal = objectNormal;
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
#endif`,ty=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ny=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,iy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ry="gl_FragColor = linearToOutputTexel( gl_FragColor );",oy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ay=`#ifdef USE_ENVMAP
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
#endif`,cy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ly=`#ifdef USE_ENVMAP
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
#endif`,hy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,uy=`#ifdef USE_ENVMAP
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
#endif`,fy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,py=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,my=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gy=`#ifdef USE_GRADIENTMAP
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
}`,xy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_y=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vy=`uniform bool receiveShadow;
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
#endif`,My=`#ifdef USE_ENVMAP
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
#endif`,by=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ty=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ay=`PhysicalMaterial material;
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
#endif`,Ey=`struct PhysicalMaterial {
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
}`,Ry=`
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
#endif`,Cy=`#if defined( RE_IndirectDiffuse )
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
#endif`,Iy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Py=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ly=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ny=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Uy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Oy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,By=`#if defined( USE_POINTS_UV )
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
#endif`,ky=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Gy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wy=`#ifdef USE_MORPHTARGETS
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
#endif`,Xy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ky=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,jy=`#ifdef USE_NORMALMAP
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
#endif`,$y=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,e_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,t_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,n_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,i_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,s_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,r_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,o_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,a_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,c_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,l_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,h_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,u_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,f_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,d_=`float getShadowMask() {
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
}`,p_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,m_=`#ifdef USE_SKINNING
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
#endif`,g_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,x_=`#ifdef USE_SKINNING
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
#endif`,y_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,__=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,v_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,M_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,b_=`#ifdef USE_TRANSMISSION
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
#endif`,S_=`#ifdef USE_TRANSMISSION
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
#endif`,T_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,R_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,C_=`uniform sampler2D t2D;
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
}`,I_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,L_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N_=`#include <common>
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
}`,U_=`#if DEPTH_PACKING == 3200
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
}`,F_=`#define DISTANCE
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
}`,O_=`#define DISTANCE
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
}`,B_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,k_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z_=`uniform float scale;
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
}`,V_=`uniform vec3 diffuse;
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
}`,H_=`#include <common>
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
}`,G_=`uniform vec3 diffuse;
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
}`,W_=`#define LAMBERT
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
}`,X_=`#define LAMBERT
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
}`,q_=`#define MATCAP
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
}`,Y_=`#define MATCAP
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
}`,K_=`#define NORMAL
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
}`,Z_=`#define NORMAL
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
}`,J_=`#define PHONG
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
}`,j_=`#define PHONG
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
}`,$_=`#define STANDARD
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
}`,Q_=`#define STANDARD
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
}`,ev=`#define TOON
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
}`,tv=`#define TOON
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
}`,nv=`uniform float size;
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
}`,iv=`uniform vec3 diffuse;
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
}`,sv=`#include <common>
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
}`,rv=`uniform vec3 color;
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
}`,ov=`uniform float rotation;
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
}`,av=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:Cx,alphahash_pars_fragment:Ix,alphamap_fragment:Px,alphamap_pars_fragment:Lx,alphatest_fragment:Dx,alphatest_pars_fragment:Nx,aomap_fragment:Ux,aomap_pars_fragment:Fx,batching_pars_vertex:Ox,batching_vertex:Bx,begin_vertex:kx,beginnormal_vertex:zx,bsdfs:Vx,iridescence_fragment:Hx,bumpmap_pars_fragment:Gx,clipping_planes_fragment:Wx,clipping_planes_pars_fragment:Xx,clipping_planes_pars_vertex:qx,clipping_planes_vertex:Yx,color_fragment:Kx,color_pars_fragment:Zx,color_pars_vertex:Jx,color_vertex:jx,common:$x,cube_uv_reflection_fragment:Qx,defaultnormal_vertex:ey,displacementmap_pars_vertex:ty,displacementmap_vertex:ny,emissivemap_fragment:iy,emissivemap_pars_fragment:sy,colorspace_fragment:ry,colorspace_pars_fragment:oy,envmap_fragment:ay,envmap_common_pars_fragment:cy,envmap_pars_fragment:ly,envmap_pars_vertex:hy,envmap_physical_pars_fragment:My,envmap_vertex:uy,fog_vertex:fy,fog_pars_vertex:dy,fog_fragment:py,fog_pars_fragment:my,gradientmap_pars_fragment:gy,lightmap_pars_fragment:xy,lights_lambert_fragment:yy,lights_lambert_pars_fragment:_y,lights_pars_begin:vy,lights_toon_fragment:by,lights_toon_pars_fragment:Sy,lights_phong_fragment:Ty,lights_phong_pars_fragment:wy,lights_physical_fragment:Ay,lights_physical_pars_fragment:Ey,lights_fragment_begin:Ry,lights_fragment_maps:Cy,lights_fragment_end:Iy,logdepthbuf_fragment:Py,logdepthbuf_pars_fragment:Ly,logdepthbuf_pars_vertex:Dy,logdepthbuf_vertex:Ny,map_fragment:Uy,map_pars_fragment:Fy,map_particle_fragment:Oy,map_particle_pars_fragment:By,metalnessmap_fragment:ky,metalnessmap_pars_fragment:zy,morphinstance_vertex:Vy,morphcolor_vertex:Hy,morphnormal_vertex:Gy,morphtarget_pars_vertex:Wy,morphtarget_vertex:Xy,normal_fragment_begin:qy,normal_fragment_maps:Yy,normal_pars_fragment:Ky,normal_pars_vertex:Zy,normal_vertex:Jy,normalmap_pars_fragment:jy,clearcoat_normal_fragment_begin:$y,clearcoat_normal_fragment_maps:Qy,clearcoat_pars_fragment:e_,iridescence_pars_fragment:t_,opaque_fragment:n_,packing:i_,premultiplied_alpha_fragment:s_,project_vertex:r_,dithering_fragment:o_,dithering_pars_fragment:a_,roughnessmap_fragment:c_,roughnessmap_pars_fragment:l_,shadowmap_pars_fragment:h_,shadowmap_pars_vertex:u_,shadowmap_vertex:f_,shadowmask_pars_fragment:d_,skinbase_vertex:p_,skinning_pars_vertex:m_,skinning_vertex:g_,skinnormal_vertex:x_,specularmap_fragment:y_,specularmap_pars_fragment:__,tonemapping_fragment:v_,tonemapping_pars_fragment:M_,transmission_fragment:b_,transmission_pars_fragment:S_,uv_pars_fragment:T_,uv_pars_vertex:w_,uv_vertex:A_,worldpos_vertex:E_,background_vert:R_,background_frag:C_,backgroundCube_vert:I_,backgroundCube_frag:P_,cube_vert:L_,cube_frag:D_,depth_vert:N_,depth_frag:U_,distanceRGBA_vert:F_,distanceRGBA_frag:O_,equirect_vert:B_,equirect_frag:k_,linedashed_vert:z_,linedashed_frag:V_,meshbasic_vert:H_,meshbasic_frag:G_,meshlambert_vert:W_,meshlambert_frag:X_,meshmatcap_vert:q_,meshmatcap_frag:Y_,meshnormal_vert:K_,meshnormal_frag:Z_,meshphong_vert:J_,meshphong_frag:j_,meshphysical_vert:$_,meshphysical_frag:Q_,meshtoon_vert:ev,meshtoon_frag:tv,points_vert:nv,points_frag:iv,shadow_vert:sv,shadow_frag:rv,sprite_vert:ov,sprite_frag:av},Pe={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},envMapRotation:{value:new ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},Hi={basic:{uniforms:Tn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:Tn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new He(0)}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:Tn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:Tn([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:Tn([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new He(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:Tn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:Tn([Pe.points,Pe.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:Tn([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:Tn([Pe.common,Pe.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:Tn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:Tn([Pe.sprite,Pe.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ht}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distanceRGBA:{uniforms:Tn([Pe.common,Pe.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distanceRGBA_vert,fragmentShader:dt.distanceRGBA_frag},shadow:{uniforms:Tn([Pe.lights,Pe.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};Hi.physical={uniforms:Tn([Hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};var Ph={r:0,b:0,g:0},Cr=new On,cv=new $e;function lv(i,e,t,n,s,r,o){let a=new He(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function p(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?t:e).get(y)),y}function x(_){let y=!1,b=p(_);b===null?m(a,l):b&&b.isColor&&(m(b,1),y=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(_,y){let b=p(y);b&&(b.isCubeTexture||b.mapping===ec)?(h===void 0&&(h=new ut(new ci(1,1,1),new yn({name:"BackgroundCubeMaterial",uniforms:Rr(Hi.backgroundCube.uniforms),vertexShader:Hi.backgroundCube.vertexShader,fragmentShader:Hi.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Cr.copy(y.backgroundRotation),Cr.x*=-1,Cr.y*=-1,Cr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Cr.y*=-1,Cr.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(cv.makeRotationFromEuler(Cr)),h.material.toneMapped=_t.getTransfer(b.colorSpace)!==Et,(u!==b||f!==b.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=b,f=b.version,d=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new ut(new bi(2,2),new yn({name:"BackgroundMaterial",uniforms:Rr(Hi.background.uniforms),vertexShader:Hi.background.vertexShader,fragmentShader:Hi.background.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=_t.getTransfer(b.colorSpace)!==Et,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||f!==b.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=b,f=b.version,d=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function m(_,y){_.getRGB(Ph,Af(i)),n.buffers.color.setClear(Ph.r,Ph.g,Ph.b,y,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),l=y,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,m(a,l)},render:x,addToRenderList:g,dispose:v}}function hv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(M,D,F,N,k){let z=!1,V=u(N,F,D);r!==V&&(r=V,c(r.object)),z=d(M,N,F,k),z&&p(M,N,F,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,y(M,D,F,N),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,D,F){let N=F.wireframe===!0,k=n[M.id];k===void 0&&(k={},n[M.id]=k);let z=k[D.id];z===void 0&&(z={},k[D.id]=z);let V=z[N];return V===void 0&&(V=f(l()),z[N]=V),V}function f(M){let D=[],F=[],N=[];for(let k=0;k<t;k++)D[k]=0,F[k]=0,N[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:F,attributeDivisors:N,object:M,attributes:{},index:null}}function d(M,D,F,N){let k=r.attributes,z=D.attributes,V=0,Y=F.getAttributes();for(let W in Y)if(Y[W].location>=0){let ae=k[W],te=z[W];if(te===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(te=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(te=M.instanceColor)),ae===void 0||ae.attribute!==te||te&&ae.data!==te.data)return!0;V++}return r.attributesNum!==V||r.index!==N}function p(M,D,F,N){let k={},z=D.attributes,V=0,Y=F.getAttributes();for(let W in Y)if(Y[W].location>=0){let ae=z[W];ae===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(ae=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(ae=M.instanceColor));let te={};te.attribute=ae,ae&&ae.data&&(te.data=ae.data),k[W]=te,V++}r.attributes=k,r.attributesNum=V,r.index=N}function x(){let M=r.newAttributes;for(let D=0,F=M.length;D<F;D++)M[D]=0}function g(M){m(M,0)}function m(M,D){let F=r.newAttributes,N=r.enabledAttributes,k=r.attributeDivisors;F[M]=1,N[M]===0&&(i.enableVertexAttribArray(M),N[M]=1),k[M]!==D&&(i.vertexAttribDivisor(M,D),k[M]=D)}function v(){let M=r.newAttributes,D=r.enabledAttributes;for(let F=0,N=D.length;F<N;F++)D[F]!==M[F]&&(i.disableVertexAttribArray(F),D[F]=0)}function _(M,D,F,N,k,z,V){V===!0?i.vertexAttribIPointer(M,D,F,k,z):i.vertexAttribPointer(M,D,F,N,k,z)}function y(M,D,F,N){x();let k=N.attributes,z=F.getAttributes(),V=D.defaultAttributeValues;for(let Y in z){let W=z[Y];if(W.location>=0){let ie=k[Y];if(ie===void 0&&(Y==="instanceMatrix"&&M.instanceMatrix&&(ie=M.instanceMatrix),Y==="instanceColor"&&M.instanceColor&&(ie=M.instanceColor)),ie!==void 0){let ae=ie.normalized,te=ie.itemSize,we=e.get(ie);if(we===void 0)continue;let qe=we.buffer,nt=we.type,it=we.bytesPerElement,Q=nt===i.INT||nt===i.UNSIGNED_INT||ie.gpuType===Zl;if(ie.isInterleavedBufferAttribute){let ee=ie.data,Ee=ee.stride,Re=ie.offset;if(ee.isInstancedInterleavedBuffer){for(let Te=0;Te<W.locationSize;Te++)m(W.location+Te,ee.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let Te=0;Te<W.locationSize;Te++)g(W.location+Te);i.bindBuffer(i.ARRAY_BUFFER,qe);for(let Te=0;Te<W.locationSize;Te++)_(W.location+Te,te/W.locationSize,nt,ae,Ee*it,(Re+te/W.locationSize*Te)*it,Q)}else{if(ie.isInstancedBufferAttribute){for(let ee=0;ee<W.locationSize;ee++)m(W.location+ee,ie.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let ee=0;ee<W.locationSize;ee++)g(W.location+ee);i.bindBuffer(i.ARRAY_BUFFER,qe);for(let ee=0;ee<W.locationSize;ee++)_(W.location+ee,te/W.locationSize,nt,ae,te*it,te/W.locationSize*ee*it,Q)}}else if(V!==void 0){let ae=V[Y];if(ae!==void 0)switch(ae.length){case 2:i.vertexAttrib2fv(W.location,ae);break;case 3:i.vertexAttrib3fv(W.location,ae);break;case 4:i.vertexAttrib4fv(W.location,ae);break;default:i.vertexAttrib1fv(W.location,ae)}}}}v()}function b(){R();for(let M in n){let D=n[M];for(let F in D){let N=D[F];for(let k in N)h(N[k].object),delete N[k];delete D[F]}delete n[M]}}function w(M){if(n[M.id]===void 0)return;let D=n[M.id];for(let F in D){let N=D[F];for(let k in N)h(N[k].object),delete N[k];delete D[F]}delete n[M.id]}function E(M){for(let D in n){let F=n[D];if(F[M.id]===void 0)continue;let N=F[M.id];for(let k in N)h(N[k].object),delete N[k];delete F[M.id]}}function R(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:S,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function uv(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];t.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)o(c[p],h[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let p=0;for(let x=0;x<u;x++)p+=h[x]*f[x];t.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function fv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==$n&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let R=E===Bs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==jn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==li&&!R)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=p>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:b,maxSamples:w}}function dv(i){let e=this,t=null,n=0,s=!1,r=!1,o=new oi,a=new ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let v=r?0:n,_=v*4,y=m.clippingState||null;l.value=y,y=h(p,f,_,d);for(let b=0;b!==_;++b)y[b]=t[b];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=d+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,y=d;_!==x;++_,y+=4)o.copy(u[_]).applyMatrix4(v,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function pv(i){let e=new WeakMap;function t(o,a){return a===ql?o.mapping=wr:a===Yl&&(o.mapping=Ar),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ql||a===Yl)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new vl(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Uo=4,zm=[.125,.215,.35,.446,.526,.582],Lr=20,Pf=new Tr,Vm=new He,Lf=null,Df=0,Nf=0,Uf=!1,Pr=(1+Math.sqrt(5))/2,No=1/Pr,Hm=[new I(-Pr,No,0),new I(Pr,No,0),new I(-No,0,Pr),new I(No,0,Pr),new I(0,Pr,-No),new I(0,Pr,No),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],mv=new I,Oo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=mv}=r;Lf=this._renderer.getRenderTarget(),Df=this._renderer.getActiveCubeFace(),Nf=this._renderer.getActiveMipmapLevel(),Uf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Lf,Df,Nf),this._renderer.xr.enabled=Uf,e.scissorTest=!1,Lh(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===wr||e.mapping===Ar?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Lf=this._renderer.getRenderTarget(),Df=this._renderer.getActiveCubeFace(),Nf=this._renderer.getActiveMipmapLevel(),Uf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:gn,minFilter:gn,generateMipmaps:!1,type:Bs,format:$n,colorSpace:xn,depthBuffer:!1},s=Gm(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gm(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=gv(r)),this._blurMaterial=xv(r,e,t)}return s}_compileMaterial(e){let t=new ut(this._lodPlanes[0],e);this._renderer.compile(t,Pf)}_sceneToCubeUV(e,t,n,s,r){let l=new Ot(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Vm),u.toneMapping=hs,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new Bt({name:"PMREM.Background",side:_n,depthWrite:!1,depthTest:!1}),g=new ut(new ci,x),m=!1,v=e.background;v?v.isColor&&(x.color.copy(v),e.background=null,m=!0):(x.color.copy(Vm),m=!0);for(let _=0;_<6;_++){let y=_%3;y===0?(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[_],r.y,r.z)):y===1?(l.up.set(0,0,c[_]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[_],r.z)):(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[_]));let b=this._cubeSize;Lh(s,y*b,_>2?b:0,b,b),u.setRenderTarget(s),m&&u.render(g,l),u.render(e,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===wr||e.mapping===Ar;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wm());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ut(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Lh(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Pf)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Hm[(s-r-1)%Hm.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ut(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Lr-1),x=r/p,g=isFinite(r)?1+Math.floor(h*x):Lr;g>Lr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Lr}`);let m=[],v=0;for(let E=0;E<Lr;++E){let R=E/x,S=Math.exp(-R*R/2);m.push(S),E===0?v+=S:E<g&&(v+=2*S)}for(let E=0;E<m.length;E++)m[E]=m[E]/v;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=p,f.mipInt.value=_-n;let y=this._sizeLods[s],b=3*y*(s>_-Uo?s-_+Uo:0),w=4*(this._cubeSize-y);Lh(t,b,w,3*y,2*y),l.setRenderTarget(t),l.render(u,Pf)}};function gv(i){let e=[],t=[],n=[],s=i,r=i-Uo+1+zm.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-Uo?l=zm[o-i+Uo-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,p=6,x=3,g=2,m=1,v=new Float32Array(x*p*d),_=new Float32Array(g*p*d),y=new Float32Array(m*p*d);for(let w=0;w<d;w++){let E=w%3*2/3-1,R=w>2?0:-1,S=[E,R,0,E+2/3,R,0,E+2/3,R+1,0,E,R,0,E+2/3,R+1,0,E,R+1,0];v.set(S,x*p*w),_.set(f,g*p*w);let M=[w,w,w,w,w,w];y.set(M,m*p*w)}let b=new Ct;b.setAttribute("position",new Tt(v,x)),b.setAttribute("uv",new Tt(_,g)),b.setAttribute("faceIndex",new Tt(y,m)),e.push(b),s>Uo&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Gm(i,e,t){let n=new Un(i,e,t);return n.texture.mapping=ec,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Lh(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function xv(i,e,t){let n=new Float32Array(Lr),s=new I(0,1,0);return new yn({name:"SphericalGaussianBlur",defines:{n:Lr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Xf(),fragmentShader:`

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
		`,blending:ls,depthTest:!1,depthWrite:!1})}function Wm(){return new yn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xf(),fragmentShader:`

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
		`,blending:ls,depthTest:!1,depthWrite:!1})}function Xm(){return new yn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ls,depthTest:!1,depthWrite:!1})}function Xf(){return`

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
	`}function yv(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===ql||l===Yl,h=l===wr||l===Ar;if(c||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Oo(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new Oo(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function _v(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&xo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function vv(i,e,t,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let p in f.attributes)e.remove(f.attributes[p]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,p=u.attributes.position,x=0;if(d!==null){let v=d.array;x=d.version;for(let _=0,y=v.length;_<y;_+=3){let b=v[_+0],w=v[_+1],E=v[_+2];f.push(b,w,w,E,E,b)}}else if(p!==void 0){let v=p.array;x=p.version;for(let _=0,y=v.length/3-1;_<y;_+=3){let b=_+0,w=_+1,E=_+2;f.push(b,w,w,E,E,b)}}else return;let g=new(wf(f)?Sa:hr)(f,1);g.version=x;let m=r.get(u);m&&e.remove(m),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Mv(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function c(f,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,f*o,p),t.update(d,n,p))}function h(f,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];t.update(g,n,1)}function u(f,d,p,x){if(p===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)c(f[m]/o,d[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,p);let m=0;for(let v=0;v<p;v++)m+=d[v]*x[v];t.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function bv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Sv(i,e,t){let n=new WeakMap,s=new gt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let S=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],_=0;d===!0&&(_=1),p===!0&&(_=2),x===!0&&(_=3);let y=a.attributes.position.count*_,b=1;y>e.maxTextureSize&&(b=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let w=new Float32Array(y*b*4*u),E=new Ma(w,y,b,u);E.type=li,E.needsUpdate=!0;let R=_*4;for(let M=0;M<u;M++){let D=g[M],F=m[M],N=v[M],k=y*b*4*M;for(let z=0;z<D.count;z++){let V=z*R;d===!0&&(s.fromBufferAttribute(D,z),w[k+V+0]=s.x,w[k+V+1]=s.y,w[k+V+2]=s.z,w[k+V+3]=0),p===!0&&(s.fromBufferAttribute(F,z),w[k+V+4]=s.x,w[k+V+5]=s.y,w[k+V+6]=s.z,w[k+V+7]=0),x===!0&&(s.fromBufferAttribute(N,z),w[k+V+8]=s.x,w[k+V+9]=s.y,w[k+V+10]=s.z,w[k+V+11]=N.itemSize===4?s.w:1)}}f={count:u,texture:E,size:new ge(y,b)},n.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Tv(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var h0=new rn,qm=new Pa(1,1),u0=new Ma,f0=new yl,d0=new wa,Ym=[],Km=[],Zm=new Float32Array(16),Jm=new Float32Array(9),jm=new Float32Array(4);function Bo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Ym[s];if(r===void 0&&(r=new Float32Array(s),Ym[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function an(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function cn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Uh(i,e){let t=Km[e];t===void 0&&(t=new Int32Array(e),Km[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function wv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Av(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2fv(this.addr,e),cn(t,e)}}function Ev(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(an(t,e))return;i.uniform3fv(this.addr,e),cn(t,e)}}function Rv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4fv(this.addr,e),cn(t,e)}}function Cv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),cn(t,e)}else{if(an(t,n))return;jm.set(n),i.uniformMatrix2fv(this.addr,!1,jm),cn(t,n)}}function Iv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),cn(t,e)}else{if(an(t,n))return;Jm.set(n),i.uniformMatrix3fv(this.addr,!1,Jm),cn(t,n)}}function Pv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),cn(t,e)}else{if(an(t,n))return;Zm.set(n),i.uniformMatrix4fv(this.addr,!1,Zm),cn(t,n)}}function Lv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Dv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2iv(this.addr,e),cn(t,e)}}function Nv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3iv(this.addr,e),cn(t,e)}}function Uv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4iv(this.addr,e),cn(t,e)}}function Fv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Ov(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2uiv(this.addr,e),cn(t,e)}}function Bv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3uiv(this.addr,e),cn(t,e)}}function kv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4uiv(this.addr,e),cn(t,e)}}function zv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(qm.compareFunction=bf,r=qm):r=h0,t.setTexture2D(e||r,s)}function Vv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||f0,s)}function Hv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||d0,s)}function Gv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||u0,s)}function Wv(i){switch(i){case 5126:return wv;case 35664:return Av;case 35665:return Ev;case 35666:return Rv;case 35674:return Cv;case 35675:return Iv;case 35676:return Pv;case 5124:case 35670:return Lv;case 35667:case 35671:return Dv;case 35668:case 35672:return Nv;case 35669:case 35673:return Uv;case 5125:return Fv;case 36294:return Ov;case 36295:return Bv;case 36296:return kv;case 35678:case 36198:case 36298:case 36306:case 35682:return zv;case 35679:case 36299:case 36307:return Vv;case 35680:case 36300:case 36308:case 36293:return Hv;case 36289:case 36303:case 36311:case 36292:return Gv}}function Xv(i,e){i.uniform1fv(this.addr,e)}function qv(i,e){let t=Bo(e,this.size,2);i.uniform2fv(this.addr,t)}function Yv(i,e){let t=Bo(e,this.size,3);i.uniform3fv(this.addr,t)}function Kv(i,e){let t=Bo(e,this.size,4);i.uniform4fv(this.addr,t)}function Zv(i,e){let t=Bo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Jv(i,e){let t=Bo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function jv(i,e){let t=Bo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function $v(i,e){i.uniform1iv(this.addr,e)}function Qv(i,e){i.uniform2iv(this.addr,e)}function eM(i,e){i.uniform3iv(this.addr,e)}function tM(i,e){i.uniform4iv(this.addr,e)}function nM(i,e){i.uniform1uiv(this.addr,e)}function iM(i,e){i.uniform2uiv(this.addr,e)}function sM(i,e){i.uniform3uiv(this.addr,e)}function rM(i,e){i.uniform4uiv(this.addr,e)}function oM(i,e,t){let n=this.cache,s=e.length,r=Uh(t,s);an(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||h0,r[o])}function aM(i,e,t){let n=this.cache,s=e.length,r=Uh(t,s);an(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||f0,r[o])}function cM(i,e,t){let n=this.cache,s=e.length,r=Uh(t,s);an(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||d0,r[o])}function lM(i,e,t){let n=this.cache,s=e.length,r=Uh(t,s);an(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||u0,r[o])}function hM(i){switch(i){case 5126:return Xv;case 35664:return qv;case 35665:return Yv;case 35666:return Kv;case 35674:return Zv;case 35675:return Jv;case 35676:return jv;case 5124:case 35670:return $v;case 35667:case 35671:return Qv;case 35668:case 35672:return eM;case 35669:case 35673:return tM;case 5125:return nM;case 36294:return iM;case 36295:return sM;case 36296:return rM;case 35678:case 36198:case 36298:case 36306:case 35682:return oM;case 35679:case 36299:case 36307:return aM;case 35680:case 36300:case 36308:case 36293:return cM;case 36289:case 36303:case 36311:case 36292:return lM}}var Of=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Wv(t.type)}},Bf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=hM(t.type)}},kf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Ff=/(\w+)(\])?(\[|\.)?/g;function $m(i,e){i.seq.push(e),i.map[e.id]=e}function uM(i,e,t){let n=i.name,s=n.length;for(Ff.lastIndex=0;;){let r=Ff.exec(n),o=Ff.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){$m(t,c===void 0?new Of(a,i,e):new Bf(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new kf(a),$m(t,u)),t=u}}}var Fo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);uM(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Qm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var fM=37297,dM=0;function pM(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var e0=new ht;function mM(i){_t._getMatrix(e0,_t.workingColorSpace,i);let e=`mat3( ${e0.elements.map(t=>t.toFixed(4))} )`;switch(_t.getTransfer(i)){case _a:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function t0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+pM(i.getShaderSource(e),a)}else return r}function gM(i,e){let t=mM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function xM(i,e){let t;switch(e){case um:t="Linear";break;case fm:t="Reinhard";break;case dm:t="Cineon";break;case pm:t="ACESFilmic";break;case gm:t="AgX";break;case xm:t="Neutral";break;case mm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Dh=new I;function yM(){_t.getLuminanceCoefficients(Dh);let i=Dh.x.toFixed(4),e=Dh.y.toFixed(4),t=Dh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _M(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ac).join(`
`)}function vM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function MM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ac(i){return i!==""}function n0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function i0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var bM=/^[ \t]*#include +<([\w\d./]+)>/gm;function zf(i){return i.replace(bM,TM)}var SM=new Map;function TM(i,e){let t=dt[e];if(t===void 0){let n=SM.get(e);if(n!==void 0)t=dt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return zf(t)}var wM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function s0(i){return i.replace(wM,AM)}function AM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function r0(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function EM(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===hf?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Wp?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Vi&&(e="SHADOWMAP_TYPE_VSM"),e}function RM(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case wr:case Ar:e="ENVMAP_TYPE_CUBE";break;case ec:e="ENVMAP_TYPE_CUBE_UV";break}return e}function CM(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ar:e="ENVMAP_MODE_REFRACTION";break}return e}function IM(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Xl:e="ENVMAP_BLENDING_MULTIPLY";break;case lm:e="ENVMAP_BLENDING_MIX";break;case hm:e="ENVMAP_BLENDING_ADD";break}return e}function PM(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function LM(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=EM(t),c=RM(t),h=CM(t),u=IM(t),f=PM(t),d=_M(t),p=vM(r),x=s.createProgram(),g,m,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ac).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ac).join(`
`),m.length>0&&(m+=`
`)):(g=[r0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ac).join(`
`),m=[r0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hs?"#define TONE_MAPPING":"",t.toneMapping!==hs?dt.tonemapping_pars_fragment:"",t.toneMapping!==hs?xM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,gM("linearToOutputTexel",t.outputColorSpace),yM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ac).join(`
`)),o=zf(o),o=n0(o,t),o=i0(o,t),a=zf(a),a=n0(a,t),a=i0(a,t),o=s0(o),a=s0(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===Sf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Sf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=v+g+o,y=v+m+a,b=Qm(s,s.VERTEX_SHADER,_),w=Qm(s,s.FRAGMENT_SHADER,y);s.attachShader(x,b),s.attachShader(x,w),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(D){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(x)||"",N=s.getShaderInfoLog(b)||"",k=s.getShaderInfoLog(w)||"",z=F.trim(),V=N.trim(),Y=k.trim(),W=!0,ie=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,b,w);else{let ae=t0(s,b,"vertex"),te=t0(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+z+`
`+ae+`
`+te)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(V===""||Y==="")&&(ie=!1);ie&&(D.diagnostics={runnable:W,programLog:z,vertexShader:{log:V,prefix:g},fragmentShader:{log:Y,prefix:m}})}s.deleteShader(b),s.deleteShader(w),R=new Fo(s,x),S=MM(s,x)}let R;this.getUniforms=function(){return R===void 0&&E(this),R};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,fM)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=dM++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=w,this}var DM=0,Vf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Hf(e),t.set(e,n)),n}},Hf=class{constructor(e){this.id=DM++,this.code=e,this.usedTimes=0}};function NM(i,e,t,n,s,r,o){let a=new ba,l=new Vf,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,M,D,F,N){let k=F.fog,z=N.geometry,V=S.isMeshStandardMaterial?F.environment:null,Y=(S.isMeshStandardMaterial?t:e).get(S.envMap||V),W=Y&&Y.mapping===ec?Y.image.height:null,ie=p[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let ae=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,te=ae!==void 0?ae.length:0,we=0;z.morphAttributes.position!==void 0&&(we=1),z.morphAttributes.normal!==void 0&&(we=2),z.morphAttributes.color!==void 0&&(we=3);let qe,nt,it,Q;if(ie){let Je=Hi[ie];qe=Je.vertexShader,nt=Je.fragmentShader}else qe=S.vertexShader,nt=S.fragmentShader,l.update(S),it=l.getVertexShaderID(S),Q=l.getFragmentShaderID(S);let ee=i.getRenderTarget(),Ee=i.state.buffers.depth.getReversed(),Re=N.isInstancedMesh===!0,Te=N.isBatchedMesh===!0,at=!!S.map,mt=!!S.matcap,O=!!Y,ce=!!S.aoMap,re=!!S.lightMap,se=!!S.bumpMap,G=!!S.normalMap,pe=!!S.displacementMap,ne=!!S.emissiveMap,_e=!!S.metalnessMap,ye=!!S.roughnessMap,xe=S.anisotropy>0,A=S.clearcoat>0,T=S.dispersion>0,H=S.iridescence>0,K=S.sheen>0,he=S.transmission>0,Z=xe&&!!S.anisotropyMap,Ie=A&&!!S.clearcoatMap,ue=A&&!!S.clearcoatNormalMap,De=A&&!!S.clearcoatRoughnessMap,Ue=H&&!!S.iridescenceMap,le=H&&!!S.iridescenceThicknessMap,Ae=K&&!!S.sheenColorMap,Xe=K&&!!S.sheenRoughnessMap,Le=!!S.specularMap,Se=!!S.specularColorMap,Ye=!!S.specularIntensityMap,B=he&&!!S.transmissionMap,de=he&&!!S.thicknessMap,Me=!!S.gradientMap,Oe=!!S.alphaMap,me=S.alphaTest>0,oe=!!S.alphaHash,Fe=!!S.extensions,rt=hs;S.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(rt=i.toneMapping);let et={shaderID:ie,shaderType:S.type,shaderName:S.name,vertexShader:qe,fragmentShader:nt,defines:S.defines,customVertexShaderID:it,customFragmentShaderID:Q,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:Te,batchingColor:Te&&N._colorsTexture!==null,instancing:Re,instancingColor:Re&&N.instanceColor!==null,instancingMorph:Re&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ee===null?i.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:xn,alphaToCoverage:!!S.alphaToCoverage,map:at,matcap:mt,envMap:O,envMapMode:O&&Y.mapping,envMapCubeUVHeight:W,aoMap:ce,lightMap:re,bumpMap:se,normalMap:G,displacementMap:f&&pe,emissiveMap:ne,normalMapObjectSpace:G&&S.normalMapType===bm,normalMapTangentSpace:G&&S.normalMapType===Ch,metalnessMap:_e,roughnessMap:ye,anisotropy:xe,anisotropyMap:Z,clearcoat:A,clearcoatMap:Ie,clearcoatNormalMap:ue,clearcoatRoughnessMap:De,dispersion:T,iridescence:H,iridescenceMap:Ue,iridescenceThicknessMap:le,sheen:K,sheenColorMap:Ae,sheenRoughnessMap:Xe,specularMap:Le,specularColorMap:Se,specularIntensityMap:Ye,transmission:he,transmissionMap:B,thicknessMap:de,gradientMap:Me,opaque:S.transparent===!1&&S.blending===sr&&S.alphaToCoverage===!1,alphaMap:Oe,alphaTest:me,alphaHash:oe,combine:S.combine,mapUv:at&&x(S.map.channel),aoMapUv:ce&&x(S.aoMap.channel),lightMapUv:re&&x(S.lightMap.channel),bumpMapUv:se&&x(S.bumpMap.channel),normalMapUv:G&&x(S.normalMap.channel),displacementMapUv:pe&&x(S.displacementMap.channel),emissiveMapUv:ne&&x(S.emissiveMap.channel),metalnessMapUv:_e&&x(S.metalnessMap.channel),roughnessMapUv:ye&&x(S.roughnessMap.channel),anisotropyMapUv:Z&&x(S.anisotropyMap.channel),clearcoatMapUv:Ie&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:ue&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:De&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ue&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:le&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Xe&&x(S.sheenRoughnessMap.channel),specularMapUv:Le&&x(S.specularMap.channel),specularColorMapUv:Se&&x(S.specularColorMap.channel),specularIntensityMapUv:Ye&&x(S.specularIntensityMap.channel),transmissionMapUv:B&&x(S.transmissionMap.channel),thicknessMapUv:de&&x(S.thicknessMap.channel),alphaMapUv:Oe&&x(S.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(G||xe),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!z.attributes.uv&&(at||Oe),fog:!!k,useFog:S.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Ee,skinning:N.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:we,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:rt,decodeVideoTexture:at&&S.map.isVideoTexture===!0&&_t.getTransfer(S.map.colorSpace)===Et,decodeVideoTextureEmissive:ne&&S.emissiveMap.isVideoTexture===!0&&_t.getTransfer(S.emissiveMap.colorSpace)===Et,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===on,flipSided:S.side===_n,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Fe&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&S.extensions.multiDraw===!0||Te)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return et.vertexUv1s=c.has(1),et.vertexUv2s=c.has(2),et.vertexUv3s=c.has(3),c.clear(),et}function m(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let D in S.defines)M.push(D),M.push(S.defines[D]);return S.isRawShaderMaterial===!1&&(v(M,S),_(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function v(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function _(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function y(S){let M=p[S.type],D;if(M){let F=Hi[M];D=Ih.clone(F.uniforms)}else D=S.uniforms;return D}function b(S,M){let D;for(let F=0,N=h.length;F<N;F++){let k=h[F];if(k.cacheKey===M){D=k,++D.usedTimes;break}}return D===void 0&&(D=new LM(i,M,S,r),h.push(D)),D}function w(S){if(--S.usedTimes===0){let M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function E(S){l.remove(S)}function R(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:y,acquireProgram:b,releaseProgram:w,releaseShaderCache:E,programs:h,dispose:R}}function UM(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function FM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function o0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function a0(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,d,p,x,g){let m=i[e];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:p,renderOrder:u.renderOrder,z:x,group:g},i[e]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=x,m.group=g),e++,m}function a(u,f,d,p,x,g){let m=o(u,f,d,p,x,g);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):t.push(m)}function l(u,f,d,p,x,g){let m=o(u,f,d,p,x,g);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):t.unshift(m)}function c(u,f){t.length>1&&t.sort(u||FM),n.length>1&&n.sort(f||o0),s.length>1&&s.sort(f||o0)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function OM(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new a0,i.set(n,[o])):s>=r.length?(o=new a0,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function BM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new He};break;case"SpotLight":t={position:new I,direction:new I,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function kM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var zM=0;function VM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function HM(i){let e=new BM,t=kM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);let s=new I,r=new $e,o=new $e;function a(c){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,p=0,x=0,g=0,m=0,v=0,_=0,y=0,b=0,w=0,E=0;c.sort(VM);for(let S=0,M=c.length;S<M;S++){let D=c[S],F=D.color,N=D.intensity,k=D.distance,z=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=F.r*N,u+=F.g*N,f+=F.b*N;else if(D.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(D.sh.coefficients[V],N);E++}else if(D.isDirectionalLight){let V=e.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let Y=D.shadow,W=t.get(D);W.shadowIntensity=Y.intensity,W.shadowBias=Y.bias,W.shadowNormalBias=Y.normalBias,W.shadowRadius=Y.radius,W.shadowMapSize=Y.mapSize,n.directionalShadow[d]=W,n.directionalShadowMap[d]=z,n.directionalShadowMatrix[d]=D.shadow.matrix,v++}n.directional[d]=V,d++}else if(D.isSpotLight){let V=e.get(D);V.position.setFromMatrixPosition(D.matrixWorld),V.color.copy(F).multiplyScalar(N),V.distance=k,V.coneCos=Math.cos(D.angle),V.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),V.decay=D.decay,n.spot[x]=V;let Y=D.shadow;if(D.map&&(n.spotLightMap[b]=D.map,b++,Y.updateMatrices(D),D.castShadow&&w++),n.spotLightMatrix[x]=Y.matrix,D.castShadow){let W=t.get(D);W.shadowIntensity=Y.intensity,W.shadowBias=Y.bias,W.shadowNormalBias=Y.normalBias,W.shadowRadius=Y.radius,W.shadowMapSize=Y.mapSize,n.spotShadow[x]=W,n.spotShadowMap[x]=z,y++}x++}else if(D.isRectAreaLight){let V=e.get(D);V.color.copy(F).multiplyScalar(N),V.halfWidth.set(D.width*.5,0,0),V.halfHeight.set(0,D.height*.5,0),n.rectArea[g]=V,g++}else if(D.isPointLight){let V=e.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),V.distance=D.distance,V.decay=D.decay,D.castShadow){let Y=D.shadow,W=t.get(D);W.shadowIntensity=Y.intensity,W.shadowBias=Y.bias,W.shadowNormalBias=Y.normalBias,W.shadowRadius=Y.radius,W.shadowMapSize=Y.mapSize,W.shadowCameraNear=Y.camera.near,W.shadowCameraFar=Y.camera.far,n.pointShadow[p]=W,n.pointShadowMap[p]=z,n.pointShadowMatrix[p]=D.shadow.matrix,_++}n.point[p]=V,p++}else if(D.isHemisphereLight){let V=e.get(D);V.skyColor.copy(D.color).multiplyScalar(N),V.groundColor.copy(D.groundColor).multiplyScalar(N),n.hemi[m]=V,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pe.LTC_FLOAT_1,n.rectAreaLTC2=Pe.LTC_FLOAT_2):(n.rectAreaLTC1=Pe.LTC_HALF_1,n.rectAreaLTC2=Pe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let R=n.hash;(R.directionalLength!==d||R.pointLength!==p||R.spotLength!==x||R.rectAreaLength!==g||R.hemiLength!==m||R.numDirectionalShadows!==v||R.numPointShadows!==_||R.numSpotShadows!==y||R.numSpotMaps!==b||R.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=y+b-w,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=E,R.directionalLength=d,R.pointLength=p,R.spotLength=x,R.rectAreaLength=g,R.hemiLength=m,R.numDirectionalShadows=v,R.numPointShadows=_,R.numSpotShadows=y,R.numSpotMaps=b,R.numLightProbes=E,n.version=zM++)}function l(c,h){let u=0,f=0,d=0,p=0,x=0,g=h.matrixWorldInverse;for(let m=0,v=c.length;m<v;m++){let _=c[m];if(_.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),u++}else if(_.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),d++}else if(_.isRectAreaLight){let y=n.rectArea[p];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),p++}else if(_.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:n}}function c0(i){let e=new HM(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function GM(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new c0(i),e.set(s,[a])):r>=o.length?(a=new c0(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var WM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,XM=`uniform sampler2D shadow_pass;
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
}`;function qM(i,e,t){let n=new Ns,s=new ge,r=new ge,o=new gt,a=new Cl({depthPacking:Mm}),l=new Il,c={},h=t.maxTextureSize,u={[fn]:_n,[_n]:fn,[on]:on},f=new yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:WM,fragmentShader:XM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Ct;p.setAttribute("position",new Tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ut(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hf;let m=this.type;this.render=function(w,E,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;let S=i.getRenderTarget(),M=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),F=i.state;F.setBlending(ls),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let N=m!==Vi&&this.type===Vi,k=m===Vi&&this.type!==Vi;for(let z=0,V=w.length;z<V;z++){let Y=w[z],W=Y.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let ie=W.getFrameExtents();if(s.multiply(ie),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ie.x),s.x=r.x*ie.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ie.y),s.y=r.y*ie.y,W.mapSize.y=r.y)),W.map===null||N===!0||k===!0){let te=this.type!==Vi?{minFilter:mn,magFilter:mn}:{};W.map!==null&&W.map.dispose(),W.map=new Un(s.x,s.y,te),W.map.texture.name=Y.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();let ae=W.getViewportCount();for(let te=0;te<ae;te++){let we=W.getViewport(te);o.set(r.x*we.x,r.y*we.y,r.x*we.z,r.y*we.w),F.viewport(o),W.updateMatrices(Y,te),n=W.getFrustum(),y(E,R,W.camera,Y,this.type)}W.isPointLightShadow!==!0&&this.type===Vi&&v(W,R),W.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(S,M,D)};function v(w,E){let R=e.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Un(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(E,null,R,f,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(E,null,R,d,x,null)}function _(w,E,R,S){let M=null,D=R.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(D!==void 0)M=D;else if(M=R.isPointLight===!0?l:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let F=M.uuid,N=E.uuid,k=c[F];k===void 0&&(k={},c[F]=k);let z=k[N];z===void 0&&(z=M.clone(),k[N]=z,E.addEventListener("dispose",b)),M=z}if(M.visible=E.visible,M.wireframe=E.wireframe,S===Vi?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:u[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let F=i.properties.get(M);F.light=R}return M}function y(w,E,R,S,M){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===Vi)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,w.matrixWorld);let N=e.update(w),k=w.material;if(Array.isArray(k)){let z=N.groups;for(let V=0,Y=z.length;V<Y;V++){let W=z[V],ie=k[W.materialIndex];if(ie&&ie.visible){let ae=_(w,ie,S,M);w.onBeforeShadow(i,w,E,R,N,ae,W),i.renderBufferDirect(R,null,N,ae,w,W),w.onAfterShadow(i,w,E,R,N,ae,W)}}}else if(k.visible){let z=_(w,k,S,M);w.onBeforeShadow(i,w,E,R,N,z,null),i.renderBufferDirect(R,null,N,z,w,null),w.onAfterShadow(i,w,E,R,N,z,null)}}let F=w.children;for(let N=0,k=F.length;N<k;N++)y(F[N],E,R,S,M)}function b(w){w.target.removeEventListener("dispose",b);for(let R in c){let S=c[R],M=w.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var YM={[Bl]:kl,[zl]:Gl,[Vl]:Wl,[rr]:Hl,[kl]:Bl,[Gl]:zl,[Wl]:Vl,[Hl]:rr};function KM(i,e){function t(){let B=!1,de=new gt,Me=null,Oe=new gt(0,0,0,0);return{setMask:function(me){Me!==me&&!B&&(i.colorMask(me,me,me,me),Me=me)},setLocked:function(me){B=me},setClear:function(me,oe,Fe,rt,et){et===!0&&(me*=rt,oe*=rt,Fe*=rt),de.set(me,oe,Fe,rt),Oe.equals(de)===!1&&(i.clearColor(me,oe,Fe,rt),Oe.copy(de))},reset:function(){B=!1,Me=null,Oe.set(-1,0,0,0)}}}function n(){let B=!1,de=!1,Me=null,Oe=null,me=null;return{setReversed:function(oe){if(de!==oe){let Fe=e.get("EXT_clip_control");oe?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),de=oe;let rt=me;me=null,this.setClear(rt)}},getReversed:function(){return de},setTest:function(oe){oe?ee(i.DEPTH_TEST):Ee(i.DEPTH_TEST)},setMask:function(oe){Me!==oe&&!B&&(i.depthMask(oe),Me=oe)},setFunc:function(oe){if(de&&(oe=YM[oe]),Oe!==oe){switch(oe){case Bl:i.depthFunc(i.NEVER);break;case kl:i.depthFunc(i.ALWAYS);break;case zl:i.depthFunc(i.LESS);break;case rr:i.depthFunc(i.LEQUAL);break;case Vl:i.depthFunc(i.EQUAL);break;case Hl:i.depthFunc(i.GEQUAL);break;case Gl:i.depthFunc(i.GREATER);break;case Wl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Oe=oe}},setLocked:function(oe){B=oe},setClear:function(oe){me!==oe&&(de&&(oe=1-oe),i.clearDepth(oe),me=oe)},reset:function(){B=!1,Me=null,Oe=null,me=null,de=!1}}}function s(){let B=!1,de=null,Me=null,Oe=null,me=null,oe=null,Fe=null,rt=null,et=null;return{setTest:function(Je){B||(Je?ee(i.STENCIL_TEST):Ee(i.STENCIL_TEST))},setMask:function(Je){de!==Je&&!B&&(i.stencilMask(Je),de=Je)},setFunc:function(Je,kt,Jt){(Me!==Je||Oe!==kt||me!==Jt)&&(i.stencilFunc(Je,kt,Jt),Me=Je,Oe=kt,me=Jt)},setOp:function(Je,kt,Jt){(oe!==Je||Fe!==kt||rt!==Jt)&&(i.stencilOp(Je,kt,Jt),oe=Je,Fe=kt,rt=Jt)},setLocked:function(Je){B=Je},setClear:function(Je){et!==Je&&(i.clearStencil(Je),et=Je)},reset:function(){B=!1,de=null,Me=null,Oe=null,me=null,oe=null,Fe=null,rt=null,et=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],p=null,x=!1,g=null,m=null,v=null,_=null,y=null,b=null,w=null,E=new He(0,0,0),R=0,S=!1,M=null,D=null,F=null,N=null,k=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,Y=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(W)[1]),V=Y>=1):W.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),V=Y>=2);let ie=null,ae={},te=i.getParameter(i.SCISSOR_BOX),we=i.getParameter(i.VIEWPORT),qe=new gt().fromArray(te),nt=new gt().fromArray(we);function it(B,de,Me,Oe){let me=new Uint8Array(4),oe=i.createTexture();i.bindTexture(B,oe),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Fe=0;Fe<Me;Fe++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(de,0,i.RGBA,1,1,Oe,0,i.RGBA,i.UNSIGNED_BYTE,me):i.texImage2D(de+Fe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,me);return oe}let Q={};Q[i.TEXTURE_2D]=it(i.TEXTURE_2D,i.TEXTURE_2D,1),Q[i.TEXTURE_CUBE_MAP]=it(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[i.TEXTURE_2D_ARRAY]=it(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Q[i.TEXTURE_3D]=it(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ee(i.DEPTH_TEST),o.setFunc(rr),se(!1),G(lf),ee(i.CULL_FACE),ce(ls);function ee(B){h[B]!==!0&&(i.enable(B),h[B]=!0)}function Ee(B){h[B]!==!1&&(i.disable(B),h[B]=!1)}function Re(B,de){return u[B]!==de?(i.bindFramebuffer(B,de),u[B]=de,B===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=de),B===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=de),!0):!1}function Te(B,de){let Me=d,Oe=!1;if(B){Me=f.get(de),Me===void 0&&(Me=[],f.set(de,Me));let me=B.textures;if(Me.length!==me.length||Me[0]!==i.COLOR_ATTACHMENT0){for(let oe=0,Fe=me.length;oe<Fe;oe++)Me[oe]=i.COLOR_ATTACHMENT0+oe;Me.length=me.length,Oe=!0}}else Me[0]!==i.BACK&&(Me[0]=i.BACK,Oe=!0);Oe&&i.drawBuffers(Me)}function at(B){return p!==B?(i.useProgram(B),p=B,!0):!1}let mt={[Ls]:i.FUNC_ADD,[qp]:i.FUNC_SUBTRACT,[Yp]:i.FUNC_REVERSE_SUBTRACT};mt[Kp]=i.MIN,mt[Zp]=i.MAX;let O={[Jp]:i.ZERO,[jp]:i.ONE,[$p]:i.SRC_COLOR,[dl]:i.SRC_ALPHA,[sm]:i.SRC_ALPHA_SATURATE,[nm]:i.DST_COLOR,[em]:i.DST_ALPHA,[Qp]:i.ONE_MINUS_SRC_COLOR,[pl]:i.ONE_MINUS_SRC_ALPHA,[im]:i.ONE_MINUS_DST_COLOR,[tm]:i.ONE_MINUS_DST_ALPHA,[rm]:i.CONSTANT_COLOR,[om]:i.ONE_MINUS_CONSTANT_COLOR,[am]:i.CONSTANT_ALPHA,[cm]:i.ONE_MINUS_CONSTANT_ALPHA};function ce(B,de,Me,Oe,me,oe,Fe,rt,et,Je){if(B===ls){x===!0&&(Ee(i.BLEND),x=!1);return}if(x===!1&&(ee(i.BLEND),x=!0),B!==Xp){if(B!==g||Je!==S){if((m!==Ls||y!==Ls)&&(i.blendEquation(i.FUNC_ADD),m=Ls,y=Ls),Je)switch(B){case sr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jn:i.blendFunc(i.ONE,i.ONE);break;case uf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ff:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case sr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case uf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ff:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}v=null,_=null,b=null,w=null,E.set(0,0,0),R=0,g=B,S=Je}return}me=me||de,oe=oe||Me,Fe=Fe||Oe,(de!==m||me!==y)&&(i.blendEquationSeparate(mt[de],mt[me]),m=de,y=me),(Me!==v||Oe!==_||oe!==b||Fe!==w)&&(i.blendFuncSeparate(O[Me],O[Oe],O[oe],O[Fe]),v=Me,_=Oe,b=oe,w=Fe),(rt.equals(E)===!1||et!==R)&&(i.blendColor(rt.r,rt.g,rt.b,et),E.copy(rt),R=et),g=B,S=!1}function re(B,de){B.side===on?Ee(i.CULL_FACE):ee(i.CULL_FACE);let Me=B.side===_n;de&&(Me=!Me),se(Me),B.blending===sr&&B.transparent===!1?ce(ls):ce(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let Oe=B.stencilWrite;a.setTest(Oe),Oe&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),ne(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?ee(i.SAMPLE_ALPHA_TO_COVERAGE):Ee(i.SAMPLE_ALPHA_TO_COVERAGE)}function se(B){M!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),M=B)}function G(B){B!==Hp?(ee(i.CULL_FACE),B!==D&&(B===lf?i.cullFace(i.BACK):B===Gp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ee(i.CULL_FACE),D=B}function pe(B){B!==F&&(V&&i.lineWidth(B),F=B)}function ne(B,de,Me){B?(ee(i.POLYGON_OFFSET_FILL),(N!==de||k!==Me)&&(i.polygonOffset(de,Me),N=de,k=Me)):Ee(i.POLYGON_OFFSET_FILL)}function _e(B){B?ee(i.SCISSOR_TEST):Ee(i.SCISSOR_TEST)}function ye(B){B===void 0&&(B=i.TEXTURE0+z-1),ie!==B&&(i.activeTexture(B),ie=B)}function xe(B,de,Me){Me===void 0&&(ie===null?Me=i.TEXTURE0+z-1:Me=ie);let Oe=ae[Me];Oe===void 0&&(Oe={type:void 0,texture:void 0},ae[Me]=Oe),(Oe.type!==B||Oe.texture!==de)&&(ie!==Me&&(i.activeTexture(Me),ie=Me),i.bindTexture(B,de||Q[B]),Oe.type=B,Oe.texture=de)}function A(){let B=ae[ie];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function T(){try{i.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function H(){try{i.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function K(){try{i.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function he(){try{i.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Z(){try{i.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ie(){try{i.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ue(){try{i.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function De(){try{i.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ue(){try{i.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function le(){try{i.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ae(B){qe.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),qe.copy(B))}function Xe(B){nt.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),nt.copy(B))}function Le(B,de){let Me=c.get(de);Me===void 0&&(Me=new WeakMap,c.set(de,Me));let Oe=Me.get(B);Oe===void 0&&(Oe=i.getUniformBlockIndex(de,B.name),Me.set(B,Oe))}function Se(B,de){let Oe=c.get(de).get(B);l.get(de)!==Oe&&(i.uniformBlockBinding(de,Oe,B.__bindingPointIndex),l.set(de,Oe))}function Ye(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ie=null,ae={},u={},f=new WeakMap,d=[],p=null,x=!1,g=null,m=null,v=null,_=null,y=null,b=null,w=null,E=new He(0,0,0),R=0,S=!1,M=null,D=null,F=null,N=null,k=null,qe.set(0,0,i.canvas.width,i.canvas.height),nt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ee,disable:Ee,bindFramebuffer:Re,drawBuffers:Te,useProgram:at,setBlending:ce,setMaterial:re,setFlipSided:se,setCullFace:G,setLineWidth:pe,setPolygonOffset:ne,setScissorTest:_e,activeTexture:ye,bindTexture:xe,unbindTexture:A,compressedTexImage2D:T,compressedTexImage3D:H,texImage2D:Ue,texImage3D:le,updateUBOMapping:Le,uniformBlockBinding:Se,texStorage2D:ue,texStorage3D:De,texSubImage2D:K,texSubImage3D:he,compressedTexSubImage2D:Z,compressedTexSubImage3D:Ie,scissor:Ae,viewport:Xe,reset:Ye}}function ZM(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ge,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(A,T){return d?new OffscreenCanvas(A,T):go("canvas")}function x(A,T,H){let K=1,he=xe(A);if((he.width>H||he.height>H)&&(K=H/Math.max(he.width,he.height)),K<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let Z=Math.floor(K*he.width),Ie=Math.floor(K*he.height);u===void 0&&(u=p(Z,Ie));let ue=T?p(Z,Ie):u;return ue.width=Z,ue.height=Ie,ue.getContext("2d").drawImage(A,0,0,Z,Ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+Z+"x"+Ie+")."),ue}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),A;return A}function g(A){return A.generateMipmaps}function m(A){i.generateMipmap(A)}function v(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(A,T,H,K,he=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Z=T;if(T===i.RED&&(H===i.FLOAT&&(Z=i.R32F),H===i.HALF_FLOAT&&(Z=i.R16F),H===i.UNSIGNED_BYTE&&(Z=i.R8)),T===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(Z=i.R8UI),H===i.UNSIGNED_SHORT&&(Z=i.R16UI),H===i.UNSIGNED_INT&&(Z=i.R32UI),H===i.BYTE&&(Z=i.R8I),H===i.SHORT&&(Z=i.R16I),H===i.INT&&(Z=i.R32I)),T===i.RG&&(H===i.FLOAT&&(Z=i.RG32F),H===i.HALF_FLOAT&&(Z=i.RG16F),H===i.UNSIGNED_BYTE&&(Z=i.RG8)),T===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(Z=i.RG8UI),H===i.UNSIGNED_SHORT&&(Z=i.RG16UI),H===i.UNSIGNED_INT&&(Z=i.RG32UI),H===i.BYTE&&(Z=i.RG8I),H===i.SHORT&&(Z=i.RG16I),H===i.INT&&(Z=i.RG32I)),T===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),H===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),H===i.UNSIGNED_INT&&(Z=i.RGB32UI),H===i.BYTE&&(Z=i.RGB8I),H===i.SHORT&&(Z=i.RGB16I),H===i.INT&&(Z=i.RGB32I)),T===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),H===i.UNSIGNED_INT&&(Z=i.RGBA32UI),H===i.BYTE&&(Z=i.RGBA8I),H===i.SHORT&&(Z=i.RGBA16I),H===i.INT&&(Z=i.RGBA32I)),T===i.RGB&&(H===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),T===i.RGBA){let Ie=he?_a:_t.getTransfer(K);H===i.FLOAT&&(Z=i.RGBA32F),H===i.HALF_FLOAT&&(Z=i.RGBA16F),H===i.UNSIGNED_BYTE&&(Z=Ie===Et?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function y(A,T){let H;return A?T===null||T===Os||T===Co?H=i.DEPTH24_STENCIL8:T===li?H=i.DEPTH32F_STENCIL8:T===Ro&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Os||T===Co?H=i.DEPTH_COMPONENT24:T===li?H=i.DEPTH_COMPONENT32F:T===Ro&&(H=i.DEPTH_COMPONENT16),H}function b(A,T){return g(A)===!0||A.isFramebufferTexture&&A.minFilter!==mn&&A.minFilter!==gn?Math.log2(Math.max(T.width,T.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?T.mipmaps.length:1}function w(A){let T=A.target;T.removeEventListener("dispose",w),R(T),T.isVideoTexture&&h.delete(T)}function E(A){let T=A.target;T.removeEventListener("dispose",E),M(T)}function R(A){let T=n.get(A);if(T.__webglInit===void 0)return;let H=A.source,K=f.get(H);if(K){let he=K[T.__cacheKey];he.usedTimes--,he.usedTimes===0&&S(A),Object.keys(K).length===0&&f.delete(H)}n.remove(A)}function S(A){let T=n.get(A);i.deleteTexture(T.__webglTexture);let H=A.source,K=f.get(H);delete K[T.__cacheKey],o.memory.textures--}function M(A){let T=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(T.__webglFramebuffer[K]))for(let he=0;he<T.__webglFramebuffer[K].length;he++)i.deleteFramebuffer(T.__webglFramebuffer[K][he]);else i.deleteFramebuffer(T.__webglFramebuffer[K]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[K])}else{if(Array.isArray(T.__webglFramebuffer))for(let K=0;K<T.__webglFramebuffer.length;K++)i.deleteFramebuffer(T.__webglFramebuffer[K]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let K=0;K<T.__webglColorRenderbuffer.length;K++)T.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[K]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let H=A.textures;for(let K=0,he=H.length;K<he;K++){let Z=n.get(H[K]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),o.memory.textures--),n.remove(H[K])}n.remove(A)}let D=0;function F(){D=0}function N(){let A=D;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),D+=1,A}function k(A){let T=[];return T.push(A.wrapS),T.push(A.wrapT),T.push(A.wrapR||0),T.push(A.magFilter),T.push(A.minFilter),T.push(A.anisotropy),T.push(A.internalFormat),T.push(A.format),T.push(A.type),T.push(A.generateMipmaps),T.push(A.premultiplyAlpha),T.push(A.flipY),T.push(A.unpackAlignment),T.push(A.colorSpace),T.join()}function z(A,T){let H=n.get(A);if(A.isVideoTexture&&_e(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&H.__version!==A.version){let K=A.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(H,A,T);return}}else A.isExternalTexture&&(H.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+T)}function V(A,T){let H=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){Q(H,A,T);return}t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+T)}function Y(A,T){let H=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){Q(H,A,T);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+T)}function W(A,T){let H=n.get(A);if(A.version>0&&H.__version!==A.version){ee(H,A,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+T)}let ie={[Ui]:i.REPEAT,[Di]:i.CLAMP_TO_EDGE,[po]:i.MIRRORED_REPEAT},ae={[mn]:i.NEAREST,[Kl]:i.NEAREST_MIPMAP_NEAREST,[Er]:i.NEAREST_MIPMAP_LINEAR,[gn]:i.LINEAR,[Eo]:i.LINEAR_MIPMAP_NEAREST,[Ti]:i.LINEAR_MIPMAP_LINEAR},te={[Sm]:i.NEVER,[Cm]:i.ALWAYS,[Tm]:i.LESS,[bf]:i.LEQUAL,[wm]:i.EQUAL,[Rm]:i.GEQUAL,[Am]:i.GREATER,[Em]:i.NOTEQUAL};function we(A,T){if(T.type===li&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===gn||T.magFilter===Eo||T.magFilter===Er||T.magFilter===Ti||T.minFilter===gn||T.minFilter===Eo||T.minFilter===Er||T.minFilter===Ti)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,ie[T.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,ie[T.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,ie[T.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,ae[T.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,ae[T.minFilter]),T.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,te[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===mn||T.minFilter!==Er&&T.minFilter!==Ti||T.type===li&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function qe(A,T){let H=!1;A.__webglInit===void 0&&(A.__webglInit=!0,T.addEventListener("dispose",w));let K=T.source,he=f.get(K);he===void 0&&(he={},f.set(K,he));let Z=k(T);if(Z!==A.__cacheKey){he[Z]===void 0&&(he[Z]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),he[Z].usedTimes++;let Ie=he[A.__cacheKey];Ie!==void 0&&(he[A.__cacheKey].usedTimes--,Ie.usedTimes===0&&S(T)),A.__cacheKey=Z,A.__webglTexture=he[Z].texture}return H}function nt(A,T,H){return Math.floor(Math.floor(A/H)/T)}function it(A,T,H,K){let Z=A.updateRanges;if(Z.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,H,K,T.data);else{Z.sort((le,Ae)=>le.start-Ae.start);let Ie=0;for(let le=1;le<Z.length;le++){let Ae=Z[Ie],Xe=Z[le],Le=Ae.start+Ae.count,Se=nt(Xe.start,T.width,4),Ye=nt(Ae.start,T.width,4);Xe.start<=Le+1&&Se===Ye&&nt(Xe.start+Xe.count-1,T.width,4)===Se?Ae.count=Math.max(Ae.count,Xe.start+Xe.count-Ae.start):(++Ie,Z[Ie]=Xe)}Z.length=Ie+1;let ue=i.getParameter(i.UNPACK_ROW_LENGTH),De=i.getParameter(i.UNPACK_SKIP_PIXELS),Ue=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let le=0,Ae=Z.length;le<Ae;le++){let Xe=Z[le],Le=Math.floor(Xe.start/4),Se=Math.ceil(Xe.count/4),Ye=Le%T.width,B=Math.floor(Le/T.width),de=Se,Me=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ye),i.pixelStorei(i.UNPACK_SKIP_ROWS,B),t.texSubImage2D(i.TEXTURE_2D,0,Ye,B,de,Me,H,K,T.data)}A.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ue),i.pixelStorei(i.UNPACK_SKIP_PIXELS,De),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ue)}}function Q(A,T,H){let K=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(K=i.TEXTURE_3D);let he=qe(A,T),Z=T.source;t.bindTexture(K,A.__webglTexture,i.TEXTURE0+H);let Ie=n.get(Z);if(Z.version!==Ie.__version||he===!0){t.activeTexture(i.TEXTURE0+H);let ue=_t.getPrimaries(_t.workingColorSpace),De=T.colorSpace===us?null:_t.getPrimaries(T.colorSpace),Ue=T.colorSpace===us||ue===De?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);let le=x(T.image,!1,s.maxTextureSize);le=ye(T,le);let Ae=r.convert(T.format,T.colorSpace),Xe=r.convert(T.type),Le=_(T.internalFormat,Ae,Xe,T.colorSpace,T.isVideoTexture);we(K,T);let Se,Ye=T.mipmaps,B=T.isVideoTexture!==!0,de=Ie.__version===void 0||he===!0,Me=Z.dataReady,Oe=b(T,le);if(T.isDepthTexture)Le=y(T.format===Io,T.type),de&&(B?t.texStorage2D(i.TEXTURE_2D,1,Le,le.width,le.height):t.texImage2D(i.TEXTURE_2D,0,Le,le.width,le.height,0,Ae,Xe,null));else if(T.isDataTexture)if(Ye.length>0){B&&de&&t.texStorage2D(i.TEXTURE_2D,Oe,Le,Ye[0].width,Ye[0].height);for(let me=0,oe=Ye.length;me<oe;me++)Se=Ye[me],B?Me&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,Se.width,Se.height,Ae,Xe,Se.data):t.texImage2D(i.TEXTURE_2D,me,Le,Se.width,Se.height,0,Ae,Xe,Se.data);T.generateMipmaps=!1}else B?(de&&t.texStorage2D(i.TEXTURE_2D,Oe,Le,le.width,le.height),Me&&it(T,le,Ae,Xe)):t.texImage2D(i.TEXTURE_2D,0,Le,le.width,le.height,0,Ae,Xe,le.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){B&&de&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Oe,Le,Ye[0].width,Ye[0].height,le.depth);for(let me=0,oe=Ye.length;me<oe;me++)if(Se=Ye[me],T.format!==$n)if(Ae!==null)if(B){if(Me)if(T.layerUpdates.size>0){let Fe=If(Se.width,Se.height,T.format,T.type);for(let rt of T.layerUpdates){let et=Se.data.subarray(rt*Fe/Se.data.BYTES_PER_ELEMENT,(rt+1)*Fe/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,rt,Se.width,Se.height,1,Ae,et)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,Se.width,Se.height,le.depth,Ae,Se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,me,Le,Se.width,Se.height,le.depth,0,Se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?Me&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,Se.width,Se.height,le.depth,Ae,Xe,Se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,me,Le,Se.width,Se.height,le.depth,0,Ae,Xe,Se.data)}else{B&&de&&t.texStorage2D(i.TEXTURE_2D,Oe,Le,Ye[0].width,Ye[0].height);for(let me=0,oe=Ye.length;me<oe;me++)Se=Ye[me],T.format!==$n?Ae!==null?B?Me&&t.compressedTexSubImage2D(i.TEXTURE_2D,me,0,0,Se.width,Se.height,Ae,Se.data):t.compressedTexImage2D(i.TEXTURE_2D,me,Le,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?Me&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,Se.width,Se.height,Ae,Xe,Se.data):t.texImage2D(i.TEXTURE_2D,me,Le,Se.width,Se.height,0,Ae,Xe,Se.data)}else if(T.isDataArrayTexture)if(B){if(de&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Oe,Le,le.width,le.height,le.depth),Me)if(T.layerUpdates.size>0){let me=If(le.width,le.height,T.format,T.type);for(let oe of T.layerUpdates){let Fe=le.data.subarray(oe*me/le.data.BYTES_PER_ELEMENT,(oe+1)*me/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,oe,le.width,le.height,1,Ae,Xe,Fe)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,Ae,Xe,le.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Le,le.width,le.height,le.depth,0,Ae,Xe,le.data);else if(T.isData3DTexture)B?(de&&t.texStorage3D(i.TEXTURE_3D,Oe,Le,le.width,le.height,le.depth),Me&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,Ae,Xe,le.data)):t.texImage3D(i.TEXTURE_3D,0,Le,le.width,le.height,le.depth,0,Ae,Xe,le.data);else if(T.isFramebufferTexture){if(de)if(B)t.texStorage2D(i.TEXTURE_2D,Oe,Le,le.width,le.height);else{let me=le.width,oe=le.height;for(let Fe=0;Fe<Oe;Fe++)t.texImage2D(i.TEXTURE_2D,Fe,Le,me,oe,0,Ae,Xe,null),me>>=1,oe>>=1}}else if(Ye.length>0){if(B&&de){let me=xe(Ye[0]);t.texStorage2D(i.TEXTURE_2D,Oe,Le,me.width,me.height)}for(let me=0,oe=Ye.length;me<oe;me++)Se=Ye[me],B?Me&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,Ae,Xe,Se):t.texImage2D(i.TEXTURE_2D,me,Le,Ae,Xe,Se);T.generateMipmaps=!1}else if(B){if(de){let me=xe(le);t.texStorage2D(i.TEXTURE_2D,Oe,Le,me.width,me.height)}Me&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ae,Xe,le)}else t.texImage2D(i.TEXTURE_2D,0,Le,Ae,Xe,le);g(T)&&m(K),Ie.__version=Z.version,T.onUpdate&&T.onUpdate(T)}A.__version=T.version}function ee(A,T,H){if(T.image.length!==6)return;let K=qe(A,T),he=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+H);let Z=n.get(he);if(he.version!==Z.__version||K===!0){t.activeTexture(i.TEXTURE0+H);let Ie=_t.getPrimaries(_t.workingColorSpace),ue=T.colorSpace===us?null:_t.getPrimaries(T.colorSpace),De=T.colorSpace===us||Ie===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let Ue=T.isCompressedTexture||T.image[0].isCompressedTexture,le=T.image[0]&&T.image[0].isDataTexture,Ae=[];for(let oe=0;oe<6;oe++)!Ue&&!le?Ae[oe]=x(T.image[oe],!0,s.maxCubemapSize):Ae[oe]=le?T.image[oe].image:T.image[oe],Ae[oe]=ye(T,Ae[oe]);let Xe=Ae[0],Le=r.convert(T.format,T.colorSpace),Se=r.convert(T.type),Ye=_(T.internalFormat,Le,Se,T.colorSpace),B=T.isVideoTexture!==!0,de=Z.__version===void 0||K===!0,Me=he.dataReady,Oe=b(T,Xe);we(i.TEXTURE_CUBE_MAP,T);let me;if(Ue){B&&de&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Oe,Ye,Xe.width,Xe.height);for(let oe=0;oe<6;oe++){me=Ae[oe].mipmaps;for(let Fe=0;Fe<me.length;Fe++){let rt=me[Fe];T.format!==$n?Le!==null?B?Me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Fe,0,0,rt.width,rt.height,Le,rt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Fe,Ye,rt.width,rt.height,0,rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Fe,0,0,rt.width,rt.height,Le,Se,rt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Fe,Ye,rt.width,rt.height,0,Le,Se,rt.data)}}}else{if(me=T.mipmaps,B&&de){me.length>0&&Oe++;let oe=xe(Ae[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Oe,Ye,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(le){B?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Ae[oe].width,Ae[oe].height,Le,Se,Ae[oe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,Ye,Ae[oe].width,Ae[oe].height,0,Le,Se,Ae[oe].data);for(let Fe=0;Fe<me.length;Fe++){let et=me[Fe].image[oe].image;B?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Fe+1,0,0,et.width,et.height,Le,Se,et.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Fe+1,Ye,et.width,et.height,0,Le,Se,et.data)}}else{B?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Le,Se,Ae[oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,Ye,Le,Se,Ae[oe]);for(let Fe=0;Fe<me.length;Fe++){let rt=me[Fe];B?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Fe+1,0,0,Le,Se,rt.image[oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Fe+1,Ye,Le,Se,rt.image[oe])}}}g(T)&&m(i.TEXTURE_CUBE_MAP),Z.__version=he.version,T.onUpdate&&T.onUpdate(T)}A.__version=T.version}function Ee(A,T,H,K,he,Z){let Ie=r.convert(H.format,H.colorSpace),ue=r.convert(H.type),De=_(H.internalFormat,Ie,ue,H.colorSpace),Ue=n.get(T),le=n.get(H);if(le.__renderTarget=T,!Ue.__hasExternalTextures){let Ae=Math.max(1,T.width>>Z),Xe=Math.max(1,T.height>>Z);he===i.TEXTURE_3D||he===i.TEXTURE_2D_ARRAY?t.texImage3D(he,Z,De,Ae,Xe,T.depth,0,Ie,ue,null):t.texImage2D(he,Z,De,Ae,Xe,0,Ie,ue,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),ne(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,he,le.__webglTexture,0,pe(T)):(he===i.TEXTURE_2D||he>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,he,le.__webglTexture,Z),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Re(A,T,H){if(i.bindRenderbuffer(i.RENDERBUFFER,A),T.depthBuffer){let K=T.depthTexture,he=K&&K.isDepthTexture?K.type:null,Z=y(T.stencilBuffer,he),Ie=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=pe(T);ne(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ue,Z,T.width,T.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,ue,Z,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Z,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ie,i.RENDERBUFFER,A)}else{let K=T.textures;for(let he=0;he<K.length;he++){let Z=K[he],Ie=r.convert(Z.format,Z.colorSpace),ue=r.convert(Z.type),De=_(Z.internalFormat,Ie,ue,Z.colorSpace),Ue=pe(T);H&&ne(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue,De,T.width,T.height):ne(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ue,De,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,De,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Te(A,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=n.get(T.depthTexture);K.__renderTarget=T,(!K.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),z(T.depthTexture,0);let he=K.__webglTexture,Z=pe(T);if(T.depthTexture.format===mo)ne(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,he,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,he,0);else if(T.depthTexture.format===Io)ne(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,he,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,he,0);else throw new Error("Unknown depthTexture format")}function at(A){let T=n.get(A),H=A.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==A.depthTexture){let K=A.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),K){let he=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,K.removeEventListener("dispose",he)};K.addEventListener("dispose",he),T.__depthDisposeCallback=he}T.__boundDepthTexture=K}if(A.depthTexture&&!T.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");let K=A.texture.mipmaps;K&&K.length>0?Te(T.__webglFramebuffer[0],A):Te(T.__webglFramebuffer,A)}else if(H){T.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[K]),T.__webglDepthbuffer[K]===void 0)T.__webglDepthbuffer[K]=i.createRenderbuffer(),Re(T.__webglDepthbuffer[K],A,!1);else{let he=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=T.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,Z)}}else{let K=A.texture.mipmaps;if(K&&K.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Re(T.__webglDepthbuffer,A,!1);else{let he=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,Z)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function mt(A,T,H){let K=n.get(A);T!==void 0&&Ee(K.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&at(A)}function O(A){let T=A.texture,H=n.get(A),K=n.get(T);A.addEventListener("dispose",E);let he=A.textures,Z=A.isWebGLCubeRenderTarget===!0,Ie=he.length>1;if(Ie||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=T.version,o.memory.textures++),Z){H.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(T.mipmaps&&T.mipmaps.length>0){H.__webglFramebuffer[ue]=[];for(let De=0;De<T.mipmaps.length;De++)H.__webglFramebuffer[ue][De]=i.createFramebuffer()}else H.__webglFramebuffer[ue]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){H.__webglFramebuffer=[];for(let ue=0;ue<T.mipmaps.length;ue++)H.__webglFramebuffer[ue]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(Ie)for(let ue=0,De=he.length;ue<De;ue++){let Ue=n.get(he[ue]);Ue.__webglTexture===void 0&&(Ue.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&ne(A)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ue=0;ue<he.length;ue++){let De=he[ue];H.__webglColorRenderbuffer[ue]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[ue]);let Ue=r.convert(De.format,De.colorSpace),le=r.convert(De.type),Ae=_(De.internalFormat,Ue,le,De.colorSpace,A.isXRRenderTarget===!0),Xe=pe(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Xe,Ae,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,H.__webglColorRenderbuffer[ue])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),Re(H.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),we(i.TEXTURE_CUBE_MAP,T);for(let ue=0;ue<6;ue++)if(T.mipmaps&&T.mipmaps.length>0)for(let De=0;De<T.mipmaps.length;De++)Ee(H.__webglFramebuffer[ue][De],A,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,De);else Ee(H.__webglFramebuffer[ue],A,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);g(T)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ie){for(let ue=0,De=he.length;ue<De;ue++){let Ue=he[ue],le=n.get(Ue),Ae=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Ae=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ae,le.__webglTexture),we(Ae,Ue),Ee(H.__webglFramebuffer,A,Ue,i.COLOR_ATTACHMENT0+ue,Ae,0),g(Ue)&&m(Ae)}t.unbindTexture()}else{let ue=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ue=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,K.__webglTexture),we(ue,T),T.mipmaps&&T.mipmaps.length>0)for(let De=0;De<T.mipmaps.length;De++)Ee(H.__webglFramebuffer[De],A,T,i.COLOR_ATTACHMENT0,ue,De);else Ee(H.__webglFramebuffer,A,T,i.COLOR_ATTACHMENT0,ue,0);g(T)&&m(ue),t.unbindTexture()}A.depthBuffer&&at(A)}function ce(A){let T=A.textures;for(let H=0,K=T.length;H<K;H++){let he=T[H];if(g(he)){let Z=v(A),Ie=n.get(he).__webglTexture;t.bindTexture(Z,Ie),m(Z),t.unbindTexture()}}}let re=[],se=[];function G(A){if(A.samples>0){if(ne(A)===!1){let T=A.textures,H=A.width,K=A.height,he=i.COLOR_BUFFER_BIT,Z=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=n.get(A),ue=T.length>1;if(ue)for(let Ue=0;Ue<T.length;Ue++)t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer);let De=A.texture.mipmaps;De&&De.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Ue=0;Ue<T.length;Ue++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(he|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(he|=i.STENCIL_BUFFER_BIT)),ue){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Ue]);let le=n.get(T[Ue]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,le,0)}i.blitFramebuffer(0,0,H,K,0,0,H,K,he,i.NEAREST),l===!0&&(re.length=0,se.length=0,re.push(i.COLOR_ATTACHMENT0+Ue),A.depthBuffer&&A.resolveDepthBuffer===!1&&(re.push(Z),se.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,se)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,re))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ue)for(let Ue=0;Ue<T.length;Ue++){t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Ue]);let le=n.get(T[Ue]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.TEXTURE_2D,le,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let T=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function pe(A){return Math.min(s.maxSamples,A.samples)}function ne(A){let T=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function _e(A){let T=o.render.frame;h.get(A)!==T&&(h.set(A,T),A.update())}function ye(A,T){let H=A.colorSpace,K=A.format,he=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||H!==xn&&H!==us&&(_t.getTransfer(H)===Et?(K!==$n||he!==jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),T}function xe(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=F,this.setTexture2D=z,this.setTexture2DArray=V,this.setTexture3D=Y,this.setTextureCube=W,this.rebindTextures=mt,this.setupRenderTarget=O,this.updateRenderTargetMipmap=ce,this.updateMultisampleRenderTarget=G,this.setupDepthRenderbuffer=at,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=ne}function JM(i,e){function t(n,s=us){let r,o=_t.getTransfer(s);if(n===jn)return i.UNSIGNED_BYTE;if(n===Jl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===jl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===gf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===xf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===pf)return i.BYTE;if(n===mf)return i.SHORT;if(n===Ro)return i.UNSIGNED_SHORT;if(n===Zl)return i.INT;if(n===Os)return i.UNSIGNED_INT;if(n===li)return i.FLOAT;if(n===Bs)return i.HALF_FLOAT;if(n===yf)return i.ALPHA;if(n===_f)return i.RGB;if(n===$n)return i.RGBA;if(n===mo)return i.DEPTH_COMPONENT;if(n===Io)return i.DEPTH_STENCIL;if(n===Po)return i.RED;if(n===$l)return i.RED_INTEGER;if(n===vf)return i.RG;if(n===Ql)return i.RG_INTEGER;if(n===eh)return i.RGBA_INTEGER;if(n===tc||n===nc||n===ic||n===sc)if(o===Et)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===tc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===nc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ic)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===sc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===tc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===nc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ic)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===sc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===th||n===nh||n===ih||n===sh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===th)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===nh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ih)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===sh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===rh||n===oh||n===ah)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===rh||n===oh)return o===Et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ah)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ch||n===lh||n===hh||n===uh||n===fh||n===dh||n===ph||n===mh||n===gh||n===xh||n===yh||n===_h||n===vh||n===Mh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ch)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===lh)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===hh)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===uh)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fh)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===dh)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ph)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===mh)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===gh)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xh)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===yh)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_h)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===vh)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Mh)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===bh||n===Sh||n===Th)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===bh)return o===Et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Sh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Th)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wh||n===Ah||n===Eh||n===Rh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===wh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ah)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Eh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Rh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Co?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var jM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$M=`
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

}`,Gf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new La(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new yn({vertexShader:jM,fragmentShader:$M,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ut(new bi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wf=class extends ns{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,x=typeof XRWebGLBinding<"u",g=new Gf,m={},v=t.getContextAttributes(),_=null,y=null,b=[],w=[],E=new ge,R=null,S=new Ot;S.viewport=new gt;let M=new Ot;M.viewport=new gt;let D=[S,M],F=new Ol,N=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ee=b[Q];return ee===void 0&&(ee=new _o,b[Q]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(Q){let ee=b[Q];return ee===void 0&&(ee=new _o,b[Q]=ee),ee.getGripSpace()},this.getHand=function(Q){let ee=b[Q];return ee===void 0&&(ee=new _o,b[Q]=ee),ee.getHandSpace()};function z(Q){let ee=w.indexOf(Q.inputSource);if(ee===-1)return;let Ee=b[ee];Ee!==void 0&&(Ee.update(Q.inputSource,Q.frame,c||o),Ee.dispatchEvent({type:Q.type,data:Q.inputSource}))}function V(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",Y);for(let Q=0;Q<b.length;Q++){let ee=w[Q];ee!==null&&(w[Q]=null,b[Q].disconnect(ee))}N=null,k=null,g.reset();for(let Q in m)delete m[Q];e.setRenderTarget(_),d=null,f=null,u=null,s=null,y=null,it.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",V),s.addEventListener("inputsourceschange",Y),v.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ee=null,Re=null,Te=null;v.depth&&(Te=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ee=v.stencil?Io:mo,Re=v.stencil?Co:Os);let at={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(at),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Un(f.textureWidth,f.textureHeight,{format:$n,type:jn,depthTexture:new Pa(f.textureWidth,f.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Ee={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Ee),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Un(d.framebufferWidth,d.framebufferHeight,{format:$n,type:jn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),it.setContext(s),it.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Y(Q){for(let ee=0;ee<Q.removed.length;ee++){let Ee=Q.removed[ee],Re=w.indexOf(Ee);Re>=0&&(w[Re]=null,b[Re].disconnect(Ee))}for(let ee=0;ee<Q.added.length;ee++){let Ee=Q.added[ee],Re=w.indexOf(Ee);if(Re===-1){for(let at=0;at<b.length;at++)if(at>=w.length){w.push(Ee),Re=at;break}else if(w[at]===null){w[at]=Ee,Re=at;break}if(Re===-1)break}let Te=b[Re];Te&&Te.connect(Ee)}}let W=new I,ie=new I;function ae(Q,ee,Ee){W.setFromMatrixPosition(ee.matrixWorld),ie.setFromMatrixPosition(Ee.matrixWorld);let Re=W.distanceTo(ie),Te=ee.projectionMatrix.elements,at=Ee.projectionMatrix.elements,mt=Te[14]/(Te[10]-1),O=Te[14]/(Te[10]+1),ce=(Te[9]+1)/Te[5],re=(Te[9]-1)/Te[5],se=(Te[8]-1)/Te[0],G=(at[8]+1)/at[0],pe=mt*se,ne=mt*G,_e=Re/(-se+G),ye=_e*-se;if(ee.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(ye),Q.translateZ(_e),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),Te[10]===-1)Q.projectionMatrix.copy(ee.projectionMatrix),Q.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{let xe=mt+_e,A=O+_e,T=pe-ye,H=ne+(Re-ye),K=ce*O/A*xe,he=re*O/A*xe;Q.projectionMatrix.makePerspective(T,H,K,he,xe,A),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function te(Q,ee){ee===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ee.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let ee=Q.near,Ee=Q.far;g.texture!==null&&(g.depthNear>0&&(ee=g.depthNear),g.depthFar>0&&(Ee=g.depthFar)),F.near=M.near=S.near=ee,F.far=M.far=S.far=Ee,(N!==F.near||k!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),N=F.near,k=F.far),F.layers.mask=Q.layers.mask|6,S.layers.mask=F.layers.mask&3,M.layers.mask=F.layers.mask&5;let Re=Q.parent,Te=F.cameras;te(F,Re);for(let at=0;at<Te.length;at++)te(Te[at],Re);Te.length===2?ae(F,S,M):F.projectionMatrix.copy(S.projectionMatrix),we(Q,F,Re)};function we(Q,ee,Ee){Ee===null?Q.matrix.copy(ee.matrixWorld):(Q.matrix.copy(Ee.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ee.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ee.projectionMatrix),Q.projectionMatrixInverse.copy(ee.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=cr*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Q){l=Q,f!==null&&(f.fixedFoveation=Q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(Q){return m[Q]};let qe=null;function nt(Q,ee){if(h=ee.getViewerPose(c||o),p=ee,h!==null){let Ee=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let Re=!1;Ee.length!==F.cameras.length&&(F.cameras.length=0,Re=!0);for(let O=0;O<Ee.length;O++){let ce=Ee[O],re=null;if(d!==null)re=d.getViewport(ce);else{let G=u.getViewSubImage(f,ce);re=G.viewport,O===0&&(e.setRenderTargetTextures(y,G.colorTexture,G.depthStencilTexture),e.setRenderTarget(y))}let se=D[O];se===void 0&&(se=new Ot,se.layers.enable(O),se.viewport=new gt,D[O]=se),se.matrix.fromArray(ce.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(ce.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(re.x,re.y,re.width,re.height),O===0&&(F.matrix.copy(se.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Re===!0&&F.cameras.push(se)}let Te=s.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let O=u.getDepthInformation(Ee[0]);O&&O.isValid&&O.texture&&g.init(O,s.renderState)}if(Te&&Te.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let O=0;O<Ee.length;O++){let ce=Ee[O].camera;if(ce){let re=m[ce];re||(re=new La,m[ce]=re);let se=u.getCameraImage(ce);re.sourceTexture=se}}}}for(let Ee=0;Ee<b.length;Ee++){let Re=w[Ee],Te=b[Ee];Re!==null&&Te!==void 0&&Te.update(Re,ee,c||o)}qe&&qe(Q,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),p=null}let it=new l0;it.setAnimationLoop(nt),this.setAnimationLoop=function(Q){qe=Q},this.dispose=function(){}}},Ir=new On,QM=new $e;function e2(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Af(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,v,_,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,v,_):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===_n&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===_n&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=e.get(m),_=v.envMap,y=v.envMapRotation;_&&(g.envMap.value=_,Ir.copy(y),Ir.x*=-1,Ir.y*=-1,Ir.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ir.y*=-1,Ir.z*=-1),g.envMapRotation.value.setFromMatrix4(QM.makeRotationFromEuler(Ir)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=_*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,v){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===_n&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let v=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function t2(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,_){let y=_.program;n.uniformBlockBinding(v,y)}function c(v,_){let y=s[v.id];y===void 0&&(p(v),y=h(v),s[v.id]=y,v.addEventListener("dispose",g));let b=_.program;n.updateUBOMapping(v,b);let w=e.render.frame;r[v.id]!==w&&(f(v),r[v.id]=w)}function h(v){let _=u();v.__bindingPointIndex=_;let y=i.createBuffer(),b=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,b,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,y),y}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let _=s[v.id],y=v.uniforms,b=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let w=0,E=y.length;w<E;w++){let R=Array.isArray(y[w])?y[w]:[y[w]];for(let S=0,M=R.length;S<M;S++){let D=R[S];if(d(D,w,S,b)===!0){let F=D.__offset,N=Array.isArray(D.value)?D.value:[D.value],k=0;for(let z=0;z<N.length;z++){let V=N[z],Y=x(V);typeof V=="number"||typeof V=="boolean"?(D.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,F+k,D.__data)):V.isMatrix3?(D.__data[0]=V.elements[0],D.__data[1]=V.elements[1],D.__data[2]=V.elements[2],D.__data[3]=0,D.__data[4]=V.elements[3],D.__data[5]=V.elements[4],D.__data[6]=V.elements[5],D.__data[7]=0,D.__data[8]=V.elements[6],D.__data[9]=V.elements[7],D.__data[10]=V.elements[8],D.__data[11]=0):(V.toArray(D.__data,k),k+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,_,y,b){let w=v.value,E=_+"_"+y;if(b[E]===void 0)return typeof w=="number"||typeof w=="boolean"?b[E]=w:b[E]=w.clone(),!0;{let R=b[E];if(typeof w=="number"||typeof w=="boolean"){if(R!==w)return b[E]=w,!0}else if(R.equals(w)===!1)return R.copy(w),!0}return!1}function p(v){let _=v.uniforms,y=0,b=16;for(let E=0,R=_.length;E<R;E++){let S=Array.isArray(_[E])?_[E]:[_[E]];for(let M=0,D=S.length;M<D;M++){let F=S[M],N=Array.isArray(F.value)?F.value:[F.value];for(let k=0,z=N.length;k<z;k++){let V=N[k],Y=x(V),W=y%b,ie=W%Y.boundary,ae=W+ie;y+=ie,ae!==0&&b-ae<Y.storage&&(y+=b-ae),F.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=y,y+=Y.storage}}}let w=y%b;return w>0&&(y+=b-w),v.__size=y,v.__cache={},this}function x(v){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function g(v){let _=v.target;_.removeEventListener("dispose",g);let y=o.indexOf(_.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var Nh=class{constructor(e={}){let{canvas:t=Im(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,v=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,b=!1;this._outputColorSpace=Vt;let w=0,E=0,R=null,S=-1,M=null,D=new gt,F=new gt,N=null,k=new He(0),z=0,V=t.width,Y=t.height,W=1,ie=null,ae=null,te=new gt(0,0,V,Y),we=new gt(0,0,V,Y),qe=!1,nt=new Ns,it=!1,Q=!1,ee=new $e,Ee=new I,Re=new gt,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function mt(){return R===null?W:1}let O=n;function ce(C,X){return t.getContext(C,X)}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Me,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",me,!1),O===null){let X="webgl2";if(O=ce(X,C),O===null)throw ce(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let re,se,G,pe,ne,_e,ye,xe,A,T,H,K,he,Z,Ie,ue,De,Ue,le,Ae,Xe,Le,Se,Ye;function B(){re=new _v(O),re.init(),Le=new JM(O,re),se=new fv(O,re,e,Le),G=new KM(O,re),se.reversedDepthBuffer&&f&&G.buffers.depth.setReversed(!0),pe=new bv(O),ne=new UM,_e=new ZM(O,re,G,ne,se,Le,pe),ye=new pv(y),xe=new yv(y),A=new Rx(O),Se=new hv(O,A),T=new vv(O,A,pe,Se),H=new Tv(O,T,A,pe),le=new Sv(O,se,_e),ue=new dv(ne),K=new NM(y,ye,xe,re,se,Se,ue),he=new e2(y,ne),Z=new OM,Ie=new GM(re),Ue=new lv(y,ye,xe,G,H,d,l),De=new qM(y,H,se),Ye=new t2(O,pe,se,G),Ae=new uv(O,re,pe),Xe=new Mv(O,re,pe),pe.programs=K.programs,y.capabilities=se,y.extensions=re,y.properties=ne,y.renderLists=Z,y.shadowMap=De,y.state=G,y.info=pe}B();let de=new Wf(y,O);this.xr=de,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let C=re.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=re.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(C){C!==void 0&&(W=C,this.setSize(V,Y,!1))},this.getSize=function(C){return C.set(V,Y)},this.setSize=function(C,X,J=!0){if(de.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=C,Y=X,t.width=Math.floor(C*W),t.height=Math.floor(X*W),J===!0&&(t.style.width=C+"px",t.style.height=X+"px"),this.setViewport(0,0,C,X)},this.getDrawingBufferSize=function(C){return C.set(V*W,Y*W).floor()},this.setDrawingBufferSize=function(C,X,J){V=C,Y=X,W=J,t.width=Math.floor(C*J),t.height=Math.floor(X*J),this.setViewport(0,0,C,X)},this.getCurrentViewport=function(C){return C.copy(D)},this.getViewport=function(C){return C.copy(te)},this.setViewport=function(C,X,J,j){C.isVector4?te.set(C.x,C.y,C.z,C.w):te.set(C,X,J,j),G.viewport(D.copy(te).multiplyScalar(W).round())},this.getScissor=function(C){return C.copy(we)},this.setScissor=function(C,X,J,j){C.isVector4?we.set(C.x,C.y,C.z,C.w):we.set(C,X,J,j),G.scissor(F.copy(we).multiplyScalar(W).round())},this.getScissorTest=function(){return qe},this.setScissorTest=function(C){G.setScissorTest(qe=C)},this.setOpaqueSort=function(C){ie=C},this.setTransparentSort=function(C){ae=C},this.getClearColor=function(C){return C.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor(...arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha(...arguments)},this.clear=function(C=!0,X=!0,J=!0){let j=0;if(C){let q=!1;if(R!==null){let ve=R.texture.format;q=ve===eh||ve===Ql||ve===$l}if(q){let ve=R.texture.type,Ne=ve===jn||ve===Os||ve===Ro||ve===Co||ve===Jl||ve===jl,We=Ue.getClearColor(),ke=Ue.getClearAlpha(),st=We.r,ot=We.g,Ze=We.b;Ne?(p[0]=st,p[1]=ot,p[2]=Ze,p[3]=ke,O.clearBufferuiv(O.COLOR,0,p)):(x[0]=st,x[1]=ot,x[2]=Ze,x[3]=ke,O.clearBufferiv(O.COLOR,0,x))}else j|=O.COLOR_BUFFER_BIT}X&&(j|=O.DEPTH_BUFFER_BIT),J&&(j|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Me,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",me,!1),Ue.dispose(),Z.dispose(),Ie.dispose(),ne.dispose(),ye.dispose(),xe.dispose(),H.dispose(),Se.dispose(),Ye.dispose(),K.dispose(),de.dispose(),de.removeEventListener("sessionstart",Jt),de.removeEventListener("sessionend",Ki),Hn.stop()};function Me(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Oe(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let C=pe.autoReset,X=De.enabled,J=De.autoUpdate,j=De.needsUpdate,q=De.type;B(),pe.autoReset=C,De.enabled=X,De.autoUpdate=J,De.needsUpdate=j,De.type=q}function me(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function oe(C){let X=C.target;X.removeEventListener("dispose",oe),Fe(X)}function Fe(C){rt(C),ne.remove(C)}function rt(C){let X=ne.get(C).programs;X!==void 0&&(X.forEach(function(J){K.releaseProgram(J)}),C.isShaderMaterial&&K.releaseShaderCache(C))}this.renderBufferDirect=function(C,X,J,j,q,ve){X===null&&(X=Te);let Ne=q.isMesh&&q.matrixWorld.determinant()<0,We=Zs(C,X,J,j,q);G.setMaterial(j,Ne);let ke=J.index,st=1;if(j.wireframe===!0){if(ke=T.getWireframeAttribute(J),ke===void 0)return;st=2}let ot=J.drawRange,Ze=J.attributes.position,yt=ot.start*st,It=(ot.start+ot.count)*st;ve!==null&&(yt=Math.max(yt,ve.start*st),It=Math.min(It,(ve.start+ve.count)*st)),ke!==null?(yt=Math.max(yt,0),It=Math.min(It,ke.count)):Ze!=null&&(yt=Math.max(yt,0),It=Math.min(It,Ze.count));let jt=It-yt;if(jt<0||jt===1/0)return;Se.setup(q,j,We,J,ke);let zt,Nt=Ae;if(ke!==null&&(zt=A.get(ke),Nt=Xe,Nt.setIndex(zt)),q.isMesh)j.wireframe===!0?(G.setLineWidth(j.wireframeLinewidth*mt()),Nt.setMode(O.LINES)):Nt.setMode(O.TRIANGLES);else if(q.isLine){let je=j.linewidth;je===void 0&&(je=1),G.setLineWidth(je*mt()),q.isLineSegments?Nt.setMode(O.LINES):q.isLineLoop?Nt.setMode(O.LINE_LOOP):Nt.setMode(O.LINE_STRIP)}else q.isPoints?Nt.setMode(O.POINTS):q.isSprite&&Nt.setMode(O.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)xo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Nt.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(re.get("WEBGL_multi_draw"))Nt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let je=q._multiDrawStarts,Xt=q._multiDrawCounts,St=q._multiDrawCount,Gn=ke?A.get(ke).bytesPerElement:1,Yr=ne.get(j).currentProgram.getUniforms();for(let Wn=0;Wn<St;Wn++)Yr.setValue(O,"_gl_DrawID",Wn),Nt.render(je[Wn]/Gn,Xt[Wn])}else if(q.isInstancedMesh)Nt.renderInstances(yt,jt,q.count);else if(J.isInstancedBufferGeometry){let je=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Xt=Math.min(J.instanceCount,je);Nt.renderInstances(yt,jt,Xt)}else Nt.render(yt,jt)};function et(C,X,J){C.transparent===!0&&C.side===on&&C.forceSinglePass===!1?(C.side=_n,C.needsUpdate=!0,qr(C,X,J),C.side=fn,C.needsUpdate=!0,qr(C,X,J),C.side=on):qr(C,X,J)}this.compile=function(C,X,J=null){J===null&&(J=C),m=Ie.get(J),m.init(X),_.push(m),J.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(m.pushLight(q),q.castShadow&&m.pushShadow(q))}),C!==J&&C.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(m.pushLight(q),q.castShadow&&m.pushShadow(q))}),m.setupLights();let j=new Set;return C.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let ve=q.material;if(ve)if(Array.isArray(ve))for(let Ne=0;Ne<ve.length;Ne++){let We=ve[Ne];et(We,J,q),j.add(We)}else et(ve,J,q),j.add(ve)}),m=_.pop(),j},this.compileAsync=function(C,X,J=null){let j=this.compile(C,X,J);return new Promise(q=>{function ve(){if(j.forEach(function(Ne){ne.get(Ne).currentProgram.isReady()&&j.delete(Ne)}),j.size===0){q(C);return}setTimeout(ve,10)}re.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let Je=null;function kt(C){Je&&Je(C)}function Jt(){Hn.stop()}function Ki(){Hn.start()}let Hn=new l0;Hn.setAnimationLoop(kt),typeof self<"u"&&Hn.setContext(self),this.setAnimationLoop=function(C){Je=C,de.setAnimationLoop(C),C===null?Hn.stop():Hn.start()},de.addEventListener("sessionstart",Jt),de.addEventListener("sessionend",Ki),this.render=function(C,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(de.cameraAutoUpdate===!0&&de.updateCamera(X),X=de.getCamera()),C.isScene===!0&&C.onBeforeRender(y,C,X,R),m=Ie.get(C,_.length),m.init(X),_.push(m),ee.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),nt.setFromProjectionMatrix(ee,Mi,X.reversedDepth),Q=this.localClippingEnabled,it=ue.init(this.clippingPlanes,Q),g=Z.get(C,v.length),g.init(),v.push(g),de.enabled===!0&&de.isPresenting===!0){let ve=y.xr.getDepthSensingMesh();ve!==null&&ws(ve,X,-1/0,y.sortObjects)}ws(C,X,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(ie,ae),at=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,at&&Ue.addToRenderList(g,C),this.info.render.frame++,it===!0&&ue.beginShadows();let J=m.state.shadowsArray;De.render(J,C,X),it===!0&&ue.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=g.opaque,q=g.transmissive;if(m.setupLights(),X.isArrayCamera){let ve=X.cameras;if(q.length>0)for(let Ne=0,We=ve.length;Ne<We;Ne++){let ke=ve[Ne];Dc(j,q,C,ke)}at&&Ue.render(C);for(let Ne=0,We=ve.length;Ne<We;Ne++){let ke=ve[Ne];Lc(g,C,ke,ke.viewport)}}else q.length>0&&Dc(j,q,C,X),at&&Ue.render(C),Lc(g,C,X);R!==null&&E===0&&(_e.updateMultisampleRenderTarget(R),_e.updateRenderTargetMipmap(R)),C.isScene===!0&&C.onAfterRender(y,C,X),Se.resetDefaultState(),S=-1,M=null,_.pop(),_.length>0?(m=_[_.length-1],it===!0&&ue.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function ws(C,X,J,j){if(C.visible===!1)return;if(C.layers.test(X.layers)){if(C.isGroup)J=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(X);else if(C.isLight)m.pushLight(C),C.castShadow&&m.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||nt.intersectsSprite(C)){j&&Re.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ee);let Ne=H.update(C),We=C.material;We.visible&&g.push(C,Ne,We,J,Re.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||nt.intersectsObject(C))){let Ne=H.update(C),We=C.material;if(j&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Re.copy(C.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),Re.copy(Ne.boundingSphere.center)),Re.applyMatrix4(C.matrixWorld).applyMatrix4(ee)),Array.isArray(We)){let ke=Ne.groups;for(let st=0,ot=ke.length;st<ot;st++){let Ze=ke[st],yt=We[Ze.materialIndex];yt&&yt.visible&&g.push(C,Ne,yt,J,Re.z,Ze)}}else We.visible&&g.push(C,Ne,We,J,Re.z,null)}}let ve=C.children;for(let Ne=0,We=ve.length;Ne<We;Ne++)ws(ve[Ne],X,J,j)}function Lc(C,X,J,j){let q=C.opaque,ve=C.transmissive,Ne=C.transparent;m.setupLightsView(J),it===!0&&ue.setGlobalState(y.clippingPlanes,J),j&&G.viewport(D.copy(j)),q.length>0&&Xr(q,X,J),ve.length>0&&Xr(ve,X,J),Ne.length>0&&Xr(Ne,X,J),G.buffers.depth.setTest(!0),G.buffers.depth.setMask(!0),G.buffers.color.setMask(!0),G.setPolygonOffset(!1)}function Dc(C,X,J,j){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[j.id]===void 0&&(m.state.transmissionRenderTarget[j.id]=new Un(1,1,{generateMipmaps:!0,type:re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float")?Bs:jn,minFilter:Ti,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:_t.workingColorSpace}));let ve=m.state.transmissionRenderTarget[j.id],Ne=j.viewport||D;ve.setSize(Ne.z*y.transmissionResolutionScale,Ne.w*y.transmissionResolutionScale);let We=y.getRenderTarget(),ke=y.getActiveCubeFace(),st=y.getActiveMipmapLevel();y.setRenderTarget(ve),y.getClearColor(k),z=y.getClearAlpha(),z<1&&y.setClearColor(16777215,.5),y.clear(),at&&Ue.render(J);let ot=y.toneMapping;y.toneMapping=hs;let Ze=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),m.setupLightsView(j),it===!0&&ue.setGlobalState(y.clippingPlanes,j),Xr(C,J,j),_e.updateMultisampleRenderTarget(ve),_e.updateRenderTargetMipmap(ve),re.has("WEBGL_multisampled_render_to_texture")===!1){let yt=!1;for(let It=0,jt=X.length;It<jt;It++){let zt=X[It],Nt=zt.object,je=zt.geometry,Xt=zt.material,St=zt.group;if(Xt.side===on&&Nt.layers.test(j.layers)){let Gn=Xt.side;Xt.side=_n,Xt.needsUpdate=!0,ea(Nt,J,j,je,Xt,St),Xt.side=Gn,Xt.needsUpdate=!0,yt=!0}}yt===!0&&(_e.updateMultisampleRenderTarget(ve),_e.updateRenderTargetMipmap(ve))}y.setRenderTarget(We,ke,st),y.setClearColor(k,z),Ze!==void 0&&(j.viewport=Ze),y.toneMapping=ot}function Xr(C,X,J){let j=X.isScene===!0?X.overrideMaterial:null;for(let q=0,ve=C.length;q<ve;q++){let Ne=C[q],We=Ne.object,ke=Ne.geometry,st=Ne.group,ot=Ne.material;ot.allowOverride===!0&&j!==null&&(ot=j),We.layers.test(J.layers)&&ea(We,X,J,ke,ot,st)}}function ea(C,X,J,j,q,ve){C.onBeforeRender(y,X,J,j,q,ve),C.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),q.onBeforeRender(y,X,J,j,C,ve),q.transparent===!0&&q.side===on&&q.forceSinglePass===!1?(q.side=_n,q.needsUpdate=!0,y.renderBufferDirect(J,X,j,q,C,ve),q.side=fn,q.needsUpdate=!0,y.renderBufferDirect(J,X,j,q,C,ve),q.side=on):y.renderBufferDirect(J,X,j,q,C,ve),C.onAfterRender(y,X,J,j,q,ve)}function qr(C,X,J){X.isScene!==!0&&(X=Te);let j=ne.get(C),q=m.state.lights,ve=m.state.shadowsArray,Ne=q.state.version,We=K.getParameters(C,q.state,ve,X,J),ke=K.getProgramCacheKey(We),st=j.programs;j.environment=C.isMeshStandardMaterial?X.environment:null,j.fog=X.fog,j.envMap=(C.isMeshStandardMaterial?xe:ye).get(C.envMap||j.environment),j.envMapRotation=j.environment!==null&&C.envMap===null?X.environmentRotation:C.envMapRotation,st===void 0&&(C.addEventListener("dispose",oe),st=new Map,j.programs=st);let ot=st.get(ke);if(ot!==void 0){if(j.currentProgram===ot&&j.lightsStateVersion===Ne)return Uc(C,We),ot}else We.uniforms=K.getUniforms(C),C.onBeforeCompile(We,y),ot=K.acquireProgram(We,ke),st.set(ke,ot),j.uniforms=We.uniforms;let Ze=j.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ze.clippingPlanes=ue.uniform),Uc(C,We),j.needsLights=ta(C),j.lightsStateVersion=Ne,j.needsLights&&(Ze.ambientLightColor.value=q.state.ambient,Ze.lightProbe.value=q.state.probe,Ze.directionalLights.value=q.state.directional,Ze.directionalLightShadows.value=q.state.directionalShadow,Ze.spotLights.value=q.state.spot,Ze.spotLightShadows.value=q.state.spotShadow,Ze.rectAreaLights.value=q.state.rectArea,Ze.ltc_1.value=q.state.rectAreaLTC1,Ze.ltc_2.value=q.state.rectAreaLTC2,Ze.pointLights.value=q.state.point,Ze.pointLightShadows.value=q.state.pointShadow,Ze.hemisphereLights.value=q.state.hemi,Ze.directionalShadowMap.value=q.state.directionalShadowMap,Ze.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ze.spotShadowMap.value=q.state.spotShadowMap,Ze.spotLightMatrix.value=q.state.spotLightMatrix,Ze.spotLightMap.value=q.state.spotLightMap,Ze.pointShadowMap.value=q.state.pointShadowMap,Ze.pointShadowMatrix.value=q.state.pointShadowMatrix),j.currentProgram=ot,j.uniformsList=null,ot}function Nc(C){if(C.uniformsList===null){let X=C.currentProgram.getUniforms();C.uniformsList=Fo.seqWithValue(X.seq,C.uniforms)}return C.uniformsList}function Uc(C,X){let J=ne.get(C);J.outputColorSpace=X.outputColorSpace,J.batching=X.batching,J.batchingColor=X.batchingColor,J.instancing=X.instancing,J.instancingColor=X.instancingColor,J.instancingMorph=X.instancingMorph,J.skinning=X.skinning,J.morphTargets=X.morphTargets,J.morphNormals=X.morphNormals,J.morphColors=X.morphColors,J.morphTargetsCount=X.morphTargetsCount,J.numClippingPlanes=X.numClippingPlanes,J.numIntersection=X.numClipIntersection,J.vertexAlphas=X.vertexAlphas,J.vertexTangents=X.vertexTangents,J.toneMapping=X.toneMapping}function Zs(C,X,J,j,q){X.isScene!==!0&&(X=Te),_e.resetTextureUnits();let ve=X.fog,Ne=j.isMeshStandardMaterial?X.environment:null,We=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:xn,ke=(j.isMeshStandardMaterial?xe:ye).get(j.envMap||Ne),st=j.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,ot=!!J.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Ze=!!J.morphAttributes.position,yt=!!J.morphAttributes.normal,It=!!J.morphAttributes.color,jt=hs;j.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(jt=y.toneMapping);let zt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Nt=zt!==void 0?zt.length:0,je=ne.get(j),Xt=m.state.lights;if(it===!0&&(Q===!0||C!==M)){let Pn=C===M&&j.id===S;ue.setState(j,C,Pn)}let St=!1;j.version===je.__version?(je.needsLights&&je.lightsStateVersion!==Xt.state.version||je.outputColorSpace!==We||q.isBatchedMesh&&je.batching===!1||!q.isBatchedMesh&&je.batching===!0||q.isBatchedMesh&&je.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&je.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&je.instancing===!1||!q.isInstancedMesh&&je.instancing===!0||q.isSkinnedMesh&&je.skinning===!1||!q.isSkinnedMesh&&je.skinning===!0||q.isInstancedMesh&&je.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&je.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&je.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&je.instancingMorph===!1&&q.morphTexture!==null||je.envMap!==ke||j.fog===!0&&je.fog!==ve||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==ue.numPlanes||je.numIntersection!==ue.numIntersection)||je.vertexAlphas!==st||je.vertexTangents!==ot||je.morphTargets!==Ze||je.morphNormals!==yt||je.morphColors!==It||je.toneMapping!==jt||je.morphTargetsCount!==Nt)&&(St=!0):(St=!0,je.__version=j.version);let Gn=je.currentProgram;St===!0&&(Gn=qr(j,X,q));let Yr=!1,Wn=!1,na=!1,qt=Gn.getUniforms(),ii=je.uniforms;if(G.useProgram(Gn.program)&&(Yr=!0,Wn=!0,na=!0),j.id!==S&&(S=j.id,Wn=!0),Yr||M!==C){G.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),qt.setValue(O,"projectionMatrix",C.projectionMatrix),qt.setValue(O,"viewMatrix",C.matrixWorldInverse);let Nn=qt.map.cameraPosition;Nn!==void 0&&Nn.setValue(O,Ee.setFromMatrixPosition(C.matrixWorld)),se.logarithmicDepthBuffer&&qt.setValue(O,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&qt.setValue(O,"isOrthographic",C.isOrthographicCamera===!0),M!==C&&(M=C,Wn=!0,na=!0)}if(q.isSkinnedMesh){qt.setOptional(O,q,"bindMatrix"),qt.setOptional(O,q,"bindMatrixInverse");let Pn=q.skeleton;Pn&&(Pn.boneTexture===null&&Pn.computeBoneTexture(),qt.setValue(O,"boneTexture",Pn.boneTexture,_e))}q.isBatchedMesh&&(qt.setOptional(O,q,"batchingTexture"),qt.setValue(O,"batchingTexture",q._matricesTexture,_e),qt.setOptional(O,q,"batchingIdTexture"),qt.setValue(O,"batchingIdTexture",q._indirectTexture,_e),qt.setOptional(O,q,"batchingColorTexture"),q._colorsTexture!==null&&qt.setValue(O,"batchingColorTexture",q._colorsTexture,_e));let si=J.morphAttributes;if((si.position!==void 0||si.normal!==void 0||si.color!==void 0)&&le.update(q,J,Gn),(Wn||je.receiveShadow!==q.receiveShadow)&&(je.receiveShadow=q.receiveShadow,qt.setValue(O,"receiveShadow",q.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(ii.envMap.value=ke,ii.flipEnvMap.value=ke.isCubeTexture&&ke.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&X.environment!==null&&(ii.envMapIntensity.value=X.environmentIntensity),Wn&&(qt.setValue(O,"toneMappingExposure",y.toneMappingExposure),je.needsLights&&Js(ii,na),ve&&j.fog===!0&&he.refreshFogUniforms(ii,ve),he.refreshMaterialUniforms(ii,j,W,Y,m.state.transmissionRenderTarget[C.id]),Fo.upload(O,Nc(je),ii,_e)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Fo.upload(O,Nc(je),ii,_e),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&qt.setValue(O,"center",q.center),qt.setValue(O,"modelViewMatrix",q.modelViewMatrix),qt.setValue(O,"normalMatrix",q.normalMatrix),qt.setValue(O,"modelMatrix",q.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let Pn=j.uniformsGroups;for(let Nn=0,gu=Pn.length;Nn<gu;Nn++){let js=Pn[Nn];Ye.update(js,Gn),Ye.bind(js,Gn)}}return Gn}function Js(C,X){C.ambientLightColor.needsUpdate=X,C.lightProbe.needsUpdate=X,C.directionalLights.needsUpdate=X,C.directionalLightShadows.needsUpdate=X,C.pointLights.needsUpdate=X,C.pointLightShadows.needsUpdate=X,C.spotLights.needsUpdate=X,C.spotLightShadows.needsUpdate=X,C.rectAreaLights.needsUpdate=X,C.hemisphereLights.needsUpdate=X}function ta(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(C,X,J){let j=ne.get(C);j.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),ne.get(C.texture).__webglTexture=X,ne.get(C.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:J,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,X){let J=ne.get(C);J.__webglFramebuffer=X,J.__useDefaultFramebuffer=X===void 0};let Qg=O.createFramebuffer();this.setRenderTarget=function(C,X=0,J=0){R=C,w=X,E=J;let j=!0,q=null,ve=!1,Ne=!1;if(C){let ke=ne.get(C);if(ke.__useDefaultFramebuffer!==void 0)G.bindFramebuffer(O.FRAMEBUFFER,null),j=!1;else if(ke.__webglFramebuffer===void 0)_e.setupRenderTarget(C);else if(ke.__hasExternalTextures)_e.rebindTextures(C,ne.get(C.texture).__webglTexture,ne.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Ze=C.depthTexture;if(ke.__boundDepthTexture!==Ze){if(Ze!==null&&ne.has(Ze)&&(C.width!==Ze.image.width||C.height!==Ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");_e.setupDepthRenderbuffer(C)}}let st=C.texture;(st.isData3DTexture||st.isDataArrayTexture||st.isCompressedArrayTexture)&&(Ne=!0);let ot=ne.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(ot[X])?q=ot[X][J]:q=ot[X],ve=!0):C.samples>0&&_e.useMultisampledRTT(C)===!1?q=ne.get(C).__webglMultisampledFramebuffer:Array.isArray(ot)?q=ot[J]:q=ot,D.copy(C.viewport),F.copy(C.scissor),N=C.scissorTest}else D.copy(te).multiplyScalar(W).floor(),F.copy(we).multiplyScalar(W).floor(),N=qe;if(J!==0&&(q=Qg),G.bindFramebuffer(O.FRAMEBUFFER,q)&&j&&G.drawBuffers(C,q),G.viewport(D),G.scissor(F),G.setScissorTest(N),ve){let ke=ne.get(C.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+X,ke.__webglTexture,J)}else if(Ne){let ke=X;for(let st=0;st<C.textures.length;st++){let ot=ne.get(C.textures[st]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+st,ot.__webglTexture,J,ke)}}else if(C!==null&&J!==0){let ke=ne.get(C.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ke.__webglTexture,J)}S=-1},this.readRenderTargetPixels=function(C,X,J,j,q,ve,Ne,We=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=ne.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ne!==void 0&&(ke=ke[Ne]),ke){G.bindFramebuffer(O.FRAMEBUFFER,ke);try{let st=C.textures[We],ot=st.format,Ze=st.type;if(!se.textureFormatReadable(ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!se.textureTypeReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=C.width-j&&J>=0&&J<=C.height-q&&(C.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+We),O.readPixels(X,J,j,q,Le.convert(ot),Le.convert(Ze),ve))}finally{let st=R!==null?ne.get(R).__webglFramebuffer:null;G.bindFramebuffer(O.FRAMEBUFFER,st)}}},this.readRenderTargetPixelsAsync=async function(C,X,J,j,q,ve,Ne,We=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=ne.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ne!==void 0&&(ke=ke[Ne]),ke)if(X>=0&&X<=C.width-j&&J>=0&&J<=C.height-q){G.bindFramebuffer(O.FRAMEBUFFER,ke);let st=C.textures[We],ot=st.format,Ze=st.type;if(!se.textureFormatReadable(ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!se.textureTypeReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let yt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,yt),O.bufferData(O.PIXEL_PACK_BUFFER,ve.byteLength,O.STREAM_READ),C.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+We),O.readPixels(X,J,j,q,Le.convert(ot),Le.convert(Ze),0);let It=R!==null?ne.get(R).__webglFramebuffer:null;G.bindFramebuffer(O.FRAMEBUFFER,It);let jt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Pm(O,jt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,yt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ve),O.deleteBuffer(yt),O.deleteSync(jt),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,X=null,J=0){let j=Math.pow(2,-J),q=Math.floor(C.image.width*j),ve=Math.floor(C.image.height*j),Ne=X!==null?X.x:0,We=X!==null?X.y:0;_e.setTexture2D(C,0),O.copyTexSubImage2D(O.TEXTURE_2D,J,0,0,Ne,We,q,ve),G.unbindTexture()};let e1=O.createFramebuffer(),t1=O.createFramebuffer();this.copyTextureToTexture=function(C,X,J=null,j=null,q=0,ve=null){ve===null&&(q!==0?(xo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ve=q,q=0):ve=0);let Ne,We,ke,st,ot,Ze,yt,It,jt,zt=C.isCompressedTexture?C.mipmaps[ve]:C.image;if(J!==null)Ne=J.max.x-J.min.x,We=J.max.y-J.min.y,ke=J.isBox3?J.max.z-J.min.z:1,st=J.min.x,ot=J.min.y,Ze=J.isBox3?J.min.z:0;else{let si=Math.pow(2,-q);Ne=Math.floor(zt.width*si),We=Math.floor(zt.height*si),C.isDataArrayTexture?ke=zt.depth:C.isData3DTexture?ke=Math.floor(zt.depth*si):ke=1,st=0,ot=0,Ze=0}j!==null?(yt=j.x,It=j.y,jt=j.z):(yt=0,It=0,jt=0);let Nt=Le.convert(X.format),je=Le.convert(X.type),Xt;X.isData3DTexture?(_e.setTexture3D(X,0),Xt=O.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(_e.setTexture2DArray(X,0),Xt=O.TEXTURE_2D_ARRAY):(_e.setTexture2D(X,0),Xt=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,X.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,X.unpackAlignment);let St=O.getParameter(O.UNPACK_ROW_LENGTH),Gn=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Yr=O.getParameter(O.UNPACK_SKIP_PIXELS),Wn=O.getParameter(O.UNPACK_SKIP_ROWS),na=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,zt.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,zt.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,st),O.pixelStorei(O.UNPACK_SKIP_ROWS,ot),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Ze);let qt=C.isDataArrayTexture||C.isData3DTexture,ii=X.isDataArrayTexture||X.isData3DTexture;if(C.isDepthTexture){let si=ne.get(C),Pn=ne.get(X),Nn=ne.get(si.__renderTarget),gu=ne.get(Pn.__renderTarget);G.bindFramebuffer(O.READ_FRAMEBUFFER,Nn.__webglFramebuffer),G.bindFramebuffer(O.DRAW_FRAMEBUFFER,gu.__webglFramebuffer);for(let js=0;js<ke;js++)qt&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ne.get(C).__webglTexture,q,Ze+js),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ne.get(X).__webglTexture,ve,jt+js)),O.blitFramebuffer(st,ot,Ne,We,yt,It,Ne,We,O.DEPTH_BUFFER_BIT,O.NEAREST);G.bindFramebuffer(O.READ_FRAMEBUFFER,null),G.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(q!==0||C.isRenderTargetTexture||ne.has(C)){let si=ne.get(C),Pn=ne.get(X);G.bindFramebuffer(O.READ_FRAMEBUFFER,e1),G.bindFramebuffer(O.DRAW_FRAMEBUFFER,t1);for(let Nn=0;Nn<ke;Nn++)qt?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,si.__webglTexture,q,Ze+Nn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,si.__webglTexture,q),ii?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Pn.__webglTexture,ve,jt+Nn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Pn.__webglTexture,ve),q!==0?O.blitFramebuffer(st,ot,Ne,We,yt,It,Ne,We,O.COLOR_BUFFER_BIT,O.NEAREST):ii?O.copyTexSubImage3D(Xt,ve,yt,It,jt+Nn,st,ot,Ne,We):O.copyTexSubImage2D(Xt,ve,yt,It,st,ot,Ne,We);G.bindFramebuffer(O.READ_FRAMEBUFFER,null),G.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else ii?C.isDataTexture||C.isData3DTexture?O.texSubImage3D(Xt,ve,yt,It,jt,Ne,We,ke,Nt,je,zt.data):X.isCompressedArrayTexture?O.compressedTexSubImage3D(Xt,ve,yt,It,jt,Ne,We,ke,Nt,zt.data):O.texSubImage3D(Xt,ve,yt,It,jt,Ne,We,ke,Nt,je,zt):C.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,ve,yt,It,Ne,We,Nt,je,zt.data):C.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,ve,yt,It,zt.width,zt.height,Nt,zt.data):O.texSubImage2D(O.TEXTURE_2D,ve,yt,It,Ne,We,Nt,je,zt);O.pixelStorei(O.UNPACK_ROW_LENGTH,St),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Gn),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Yr),O.pixelStorei(O.UNPACK_SKIP_ROWS,Wn),O.pixelStorei(O.UNPACK_SKIP_IMAGES,na),ve===0&&X.generateMipmaps&&O.generateMipmap(Xt),G.unbindTexture()},this.initRenderTarget=function(C){ne.get(C).__webglFramebuffer===void 0&&_e.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?_e.setTextureCube(C,0):C.isData3DTexture?_e.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?_e.setTexture2DArray(C,0):_e.setTexture2D(C,0),G.unbindTexture()},this.resetState=function(){w=0,E=0,R=null,G.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=_t._getDrawingBufferColorSpace(e),t.unpackColorSpace=_t._getUnpackColorSpace()}};var cc=class i extends ut{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Ot;let n=this,s=t.color!==void 0?new He(t.color):new He(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,l=t.shader||i.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,h=new oi,u=new I,f=new I,d=new I,p=new $e,x=new I(0,0,-1),g=new gt,m=new I,v=new I,_=new gt,y=new $e,b=this.camera,w=new Un(r,o,{samples:c,type:Bs}),E=new yn({name:l.name!==void 0?l.name:"unspecified",uniforms:Ih.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});E.uniforms.tDiffuse.value=w.texture,E.uniforms.color.value=s,E.uniforms.textureMatrix.value=y,this.material=E,this.onBeforeRender=function(R,S,M){if(f.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(M.matrixWorld),p.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(p),m.subVectors(f,d),m.dot(u)>0===!0&&this.forceUpdate===!1)return;m.reflect(u).negate(),m.add(f),p.extractRotation(M.matrixWorld),x.set(0,0,-1),x.applyMatrix4(p),x.add(d),v.subVectors(f,x),v.reflect(u).negate(),v.add(f),b.position.copy(m),b.up.set(0,1,0),b.up.applyMatrix4(p),b.up.reflect(u),b.lookAt(v),b.far=M.far,b.updateMatrixWorld(),b.projectionMatrix.copy(M.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(b.projectionMatrix),y.multiply(b.matrixWorldInverse),y.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,f),h.applyMatrix4(b.matrixWorldInverse),g.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let F=b.projectionMatrix;_.x=(Math.sign(g.x)+F.elements[8])/F.elements[0],_.y=(Math.sign(g.y)+F.elements[9])/F.elements[5],_.z=-1,_.w=(1+F.elements[10])/F.elements[14],g.multiplyScalar(2/g.dot(_)),F.elements[2]=g.x,F.elements[6]=g.y,F.elements[10]=g.z+1-a,F.elements[14]=g.w,n.visible=!1;let N=R.getRenderTarget(),k=R.xr.enabled,z=R.shadowMap.autoUpdate;R.xr.enabled=!1,R.shadowMap.autoUpdate=!1,R.setRenderTarget(w),R.state.buffers.depth.setMask(!0),R.autoClear===!1&&R.clear(),R.render(S,b),R.xr.enabled=k,R.shadowMap.autoUpdate=z,R.setRenderTarget(N);let V=M.viewport;V!==void 0&&R.state.viewport(V),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return w},this.dispose=function(){w.dispose(),n.material.dispose()}}};cc.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function m0(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Ct,c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=p0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let p=p0(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function p0(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Tt(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<t;p++){let x=h.getComponent(f,p);a.setComponent(f+u,p,x)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function qf(i,e){if(e===Mf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Lo||e===rc){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Lo)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Fh=class extends zi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Qf(t)}),this.register(function(t){return new ed(t)}),this.register(function(t){return new ld(t)}),this.register(function(t){return new hd(t)}),this.register(function(t){return new ud(t)}),this.register(function(t){return new nd(t)}),this.register(function(t){return new id(t)}),this.register(function(t){return new sd(t)}),this.register(function(t){return new rd(t)}),this.register(function(t){return new $f(t)}),this.register(function(t){return new od(t)}),this.register(function(t){return new td(t)}),this.register(function(t){return new cd(t)}),this.register(function(t){return new ad(t)}),this.register(function(t){return new Jf(t)}),this.register(function(t){return new fd(t)}),this.register(function(t){return new dd(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=cs.extractUrlBase(e);o=cs.resolveURL(c,this.path)}else o=cs.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Ao(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===v0){try{o[xt.KHR_BINARY_GLTF]=new pd(e)}catch(u){s&&s(u);return}r=JSON.parse(o[xt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Md(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case xt.KHR_MATERIALS_UNLIT:o[u]=new jf;break;case xt.KHR_DRACO_MESH_COMPRESSION:o[u]=new md(r,this.dracoLoader);break;case xt.KHR_TEXTURE_TRANSFORM:o[u]=new gd;break;case xt.KHR_MESH_QUANTIZATION:o[u]=new xd;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function n2(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var xt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Jf=class{constructor(e){this.parser=e,this.name=xt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new He(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],xn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Fs(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Si(h),c.distance=u;break;case"spot":c=new Sr(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Gi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},jf=class{constructor(){this.name=xt.KHR_MATERIALS_UNLIT}getMaterialType(){return Bt}extendParams(e,t,n){let s=[];e.color=new He(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],xn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Vt))}return Promise.all(s)}},$f=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Qf=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ge(a,a)}return Promise.all(r)}},ed=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},td=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},nd=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new He(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],xn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Vt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},id=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},sd=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new He().setRGB(a[0],a[1],a[2],xn),Promise.all(r)}},rd=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},od=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new He().setRGB(a[0],a[1],a[2],xn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Vt)),Promise.all(r)}},ad=class{constructor(e){this.parser=e,this.name=xt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},cd=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},ld=class{constructor(e){this.parser=e,this.name=xt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},hd=class{constructor(e){this.parser=e,this.name=xt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},ud=class{constructor(e){this.parser=e,this.name=xt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},fd=class{constructor(e){this.name=xt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},dd=class{constructor(e){this.name=xt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==hi.TRIANGLES&&c.mode!==hi.TRIANGLE_STRIP&&c.mode!==hi.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let p of u){let x=new $e,g=new I,m=new Ft,v=new I(1,1,1),_=new is(p.geometry,p.material,f);for(let y=0;y<f;y++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,y),l.SCALE&&v.fromBufferAttribute(l.SCALE,y),_.setMatrixAt(y,x.compose(g,m,v));for(let y in l)if(y==="_COLOR_0"){let b=l[y];_.instanceColor=new Fi(b.array,b.itemSize,b.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&p.geometry.setAttribute(y,l[y]);Rt.prototype.copy.call(_,p),this.parser.assignFinalMaterial(_),d.push(_)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},v0="glTF",lc=12,g0={JSON:1313821514,BIN:5130562},pd=class{constructor(e){this.name=xt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,lc),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==v0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-lc,r=new DataView(e,lc),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===g0.JSON){let c=new Uint8Array(e,lc+o,a);this.content=n.decode(c)}else if(l===g0.BIN){let c=lc+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},md=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=xt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=_d[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=_d[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=ko[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let p in d.attributes){let x=d.attributes[p],g=l[p];g!==void 0&&(x.normalized=g)}u(d)},a,c,xn,f)})})}},gd=class{constructor(){this.name=xt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},xd=class{constructor(){this.name=xt.KHR_MESH_QUANTIZATION}},Oh=class extends rs{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,p=e*c,x=p-c,g=-2*d+3*f,m=d-f,v=1-g,_=m-f+u;for(let y=0;y!==a;y++){let b=o[x+y+a],w=o[x+y+l]*h,E=o[p+y+a],R=o[p+y]*h;r[y]=v*b+_*w+g*E+m*R}return r}},i2=new Ft,yd=class extends Oh{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return i2.fromArray(r).normalize().toArray(r),r}},hi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ko={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},x0={9728:mn,9729:gn,9984:Kl,9985:Eo,9986:Er,9987:Ti},y0={33071:Di,33648:po,10497:Ui},Yf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},_d={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ks={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},s2={CUBICSPLINE:void 0,LINEAR:ar,STEP:or},Kf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function r2(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new $t({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:fn})),i.DefaultMaterial}function Dr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Gi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function o2(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function a2(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function c2(i){let e,t=i.extensions&&i.extensions[xt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Zf(t.attributes):e=i.indices+":"+Zf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Zf(i.targets[n]);return e}function Zf(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function vd(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function l2(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var h2=new $e,Md=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new n2,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new Za(this.options.manager):this.textureLoader=new Qa(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ao(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Dr(r,a,s),Gi(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[xt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(cs.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Yf[s.type],a=ko[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new Tt(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Yf[s.type],c=ko[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,x,g;if(d&&d!==u){let m=Math.floor(f/d),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,_=t.cache.get(v);_||(x=new c(a,m*d,s.count*d/h),_=new fr(x,d/h),t.cache.add(v,_)),g=new Ds(_,l,f%d/h,p)}else a===null?x=new c(s.count*l):x=new c(a,f,s.count*l),g=new Tt(x,l,p);if(s.sparse!==void 0){let m=Yf.SCALAR,v=ko[s.sparse.indices.componentType],_=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,b=new v(o[1],_,s.sparse.count*m),w=new c(o[2],y,s.sparse.count*l);a!==null&&(g=new Tt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let E=0,R=b.length;E<R;E++){let S=b[E];if(g.setX(S,w[E*l]),l>=2&&g.setY(S,w[E*l+1]),l>=3&&g.setZ(S,w[E*l+2]),l>=4&&g.setW(S,w[E*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=x0[f.magFilter]||gn,h.minFilter=x0[f.minFilter]||Ti,h.wrapS=y0[f.wrapS]||Ui,h.wrapT=y0[f.wrapT]||Ui,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==mn&&h.minFilter!==gn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let p=f;t.isImageBitmapLoader===!0&&(p=function(x){let g=new rn(x);g.needsUpdate=!0,f(g)}),t.load(cs.resolveURL(u,r.path),p,void 0,d)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),Gi(u,o),u.userData.mimeType=o.mimeType||l2(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[xt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[xt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[xt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Us,Sn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new bo,Sn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return $t}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[xt.KHR_MATERIALS_UNLIT]){let u=s[xt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new He(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],xn),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,Vt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=on);let h=r.alphaMode||Kf.OPAQUE;if(h===Kf.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Kf.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Bt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ge(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Bt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Bt){let u=r.emissiveFactor;a.emissive=new He().setRGB(u[0],u[1],u[2],xn)}return r.emissiveTexture!==void 0&&o!==Bt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Vt)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Gi(u,r),t.associations.set(u,{materials:e}),r.extensions&&Dr(s,u,r),u})}createUniqueName(e){let t=Ut.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[xt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return _0(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c2(c),u=s[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[xt.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=_0(new Ct,c,t),s[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?r2(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,p=h.length;d<p;d++){let x=h[d],g=o[d],m,v=c[d];if(g.mode===hi.TRIANGLES||g.mode===hi.TRIANGLE_STRIP||g.mode===hi.TRIANGLE_FAN||g.mode===void 0)m=r.isSkinnedMesh===!0?new dr(x,v):new ut(x,v),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),g.mode===hi.TRIANGLE_STRIP?m.geometry=qf(m.geometry,rc):g.mode===hi.TRIANGLE_FAN&&(m.geometry=qf(m.geometry,Lo));else if(g.mode===hi.LINES)m=new Ca(x,v);else if(g.mode===hi.LINE_STRIP)m=new mr(x,v);else if(g.mode===hi.LINE_LOOP)m=new Ia(x,v);else if(g.mode===hi.POINTS)m=new gr(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&a2(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Gi(m,r),g.extensions&&Dr(s,m,g),t.assignFinalMaterial(m),u.push(m)}for(let d=0,p=u.length;d<p;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&Dr(s,u[0],r),u[0];let f=new Yn;r.extensions&&Dr(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,p=u.length;d<p;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ot(Do.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Tr(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Gi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let f=new $e;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Ra(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],p=s.samplers[d.sampler],x=d.target,g=x.node,m=s.parameters!==void 0?s.parameters[p.input]:p.input,v=s.parameters!==void 0?s.parameters[p.output]:p.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",v)),c.push(p),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],p=u[2],x=u[3],g=u[4],m=[];for(let _=0,y=f.length;_<y;_++){let b=f[_],w=d[_],E=p[_],R=x[_],S=g[_];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();let M=n._createAnimationTracks(b,w,E,R,S);if(M)for(let D=0;D<M.length;D++)m.push(M[D])}let v=new Ka(r,void 0,m);return Gi(v,s),v})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,h2)});for(let d=0,p=u.length;d<p;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new Mo:c.length>1?h=new Yn:c.length===1?h=c[0]:h=new Rt,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Gi(h,r),r.extensions&&Dr(n,h,r),r.matrix!==void 0){let u=new $e;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Yn;n.name&&(r.name=s.createUniqueName(n.name)),Gi(r,n),n.extensions&&Dr(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof Sn||f instanceof rn)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];ks[r.path]===ks.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(ks[r.path]){case ks.weights:c=Oi;break;case ks.rotation:c=Bi;break;case ks.translation:case ks.scale:c=ki;break;default:switch(n.itemSize){case 1:c=Oi;break;case 2:case 3:default:c=ki;break}break}let h=s.interpolation!==void 0?s2[s.interpolation]:ar,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let p=new c(l[f]+"."+ks[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),o.push(p)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=vd(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Bi?yd:Oh;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function u2(i,e,t){let n=e.attributes,s=new Kn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new I(l[0],l[1],l[2]),new I(c[0],c[1],c[2])),a.normalized){let h=vd(ko[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new I,l=new I;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){let x=vd(ko[f.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Fn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function _0(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=_d[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return _t.workingColorSpace!==xn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${_t.workingColorSpace}" not supported.`),Gi(i,e),u2(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?o2(i,e.targets,t):i})}function M0(i){let e=new Map,t=new Map,n=i.clone();return b0(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function b0(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)b0(i.children[n],e.children[n],t)}var f2=[["L",-.075,.114,.193,-1.18,.23,.35],["R",.075,.111,.211,-1.18,-.23,-.27]];function S0(i){let e=new I,t=new I,n=new I,s=new I,r=new I,o=new I,a=i.Spine,l=new Ft,c=new Ft,h=new Ft,u=new Ft,f=f2.map(([p,x,g,m,v,_,y])=>{let b=i["Arm"+p],w=i["Sleeve"+p],E=i["Hand"+p],R=w.position.length(),S=E.position.length(),M=new I(x,g,m),D=new Ft().setFromEuler(new On(v,_,y,"YXZ"));return{arm:b,sleeve:w,hand:E,a:R,b:S,goal:M,palm:D}});function d(p,x,g,m,v,_,y){_.multiplyQuaternions(v,p.quaternion),r.copy(x).normalize().applyQuaternion(_),o.subVectors(m,g).normalize(),_.premultiply(u.setFromUnitVectors(r,o)),p.quaternion.slerp(h.copy(v).invert().multiply(_),y)}return p=>{if(p)for(let{arm:x,sleeve:g,hand:m,a:v,b:_,goal:y,palm:b}of f){e.copy(x.position).applyQuaternion(a.quaternion).add(a.position),n.subVectors(y,e);let w=Math.min(v+_,Math.max(.001,n.length()));n.normalize(),s.set(.59*Math.sign(y.x),-1,0),s.addScaledVector(n,-s.dot(n)).normalize();let E=(v*v+w*w-_*_)/(2*w);t.copy(e).addScaledVector(n,E).addScaledVector(s,Math.sqrt(Math.max(0,v*v-E*E))),d(x,g.position,e,t,a.quaternion,l,p),d(g,m.position,t,y,l,c,p),m.quaternion.slerp(h.copy(c).invert().multiply(b),p)}}}function T0(i){let e=i.geometry;if(e.hasAttribute("cuff"))return;let{skinIndex:t,position:n,surfaceKind:s}=e.attributes,r=new Uint8Array(n.count);if(i.name!=="Portrait"){let o=i.skeleton.bones.map(a=>/^(Sleeve|Hand)[LR]$/.test(a.name));for(let a=0;a<r.length;a++)!o[t.getX(a)]||s.getX(a)===1||n.getY(a)>.788&&(r[a]=1)}e.setAttribute("cuff",new Tt(r,1))}var w0=`
  if(cuff>0.5 && seated>0.0){
    float fold=seated*(1.-smoothstep(.802,.931,position.y));
    transformed.z-=fold*.047;
    transformed.x+=sign(position.x)*fold*.028;
    float x=abs(transformed.x);
    float inside=1.-smoothstep(.137,.17,x);
    float lap=.619-.17*(transformed.z-.188)+.009*(1.-smoothstep(.018,.06,x));
    float gap=transformed.y-lap;
    transformed.y+=inside*seated*(sqrt(gap*gap+.00009)-gap)*.5;
  }`;var{PI:Bh,sin:ds,cos:fs,sqrt:A0,abs:d2,min:R0,max:kh}=Math,zo=(i,e,t)=>{let n=R0(1,kh(0,(i-e)/(t-e)));return n*n*(3-2*n)},p2=new I(1,0,0),m2=(i,e)=>(i/(Bh*2)+(e>0?.5:0))%1,Vo=i=>1.49*i,hc=i=>.08*i+.225*ds(Bh*i),E0=i=>.41*ds(Vo(i))+.009*fs(Vo(i))-.362*ds(hc(i))-.024*fs(hc(i)),zh=i=>E0(1)-E0(i);function g2(i,e,t,n,s,r,o,a){let l=m2(t,e),c=.55-.092*s,h=kh(0,(l-c)/(1-c)),u=ds(Bh*h),f=l<=c?c-2*l:c*(2*zo(h,0,1)-1)-2*(1-c)*h*(1-h)*(1-2*h),d=r*n*f,p=zo(l,c-.165,c+.04)*(1-zo(h,.25,.92)),x=1-zo(l,0,.126)+zo(h,.7,1),g=n*a*((.25+.25*s)*p-.092*x),m=g>0?.149:-.044,v=n*(.064+.067*s)*u*u*(1.08+.38*fs(h*Bh)),_=d2(o)*n*r*c*.88;return i.set(e*(.071+_)+o*d,.126*fs(g)+m*ds(g)+v+.002*n,-.015+a*d+.126*ds(g)+m*(1-fs(g))),g}function C0(i){let e=i.Hips,t=["L","R"].map((h,u)=>{let f=i["Thigh"+h],d=i["Boot"+h],p=i["Foot"+h];return{thigh:f,shin:d,foot:p,side:u?1:-1,upper:d.position.clone().normalize(),lower:p.position.clone().normalize(),a:d.position.length(),b:p.position.length(),ankle:new I,hip:new I}}),n=new I,s=new I,r=new I,o=new I,a=new Ft,l=new Ft,c=new Ft;return(h,u,f,d,p,x,g)=>{let m=ds(h),v=fs(h),_=.127+.41*fs(Vo(g))-.009*ds(Vo(g))+.362*fs(hc(g))-.024*ds(hc(g));e.position.set(-.022*m*u,_-u*(.051+.019*fs(2*h)+.013*f),0),e.rotation.set(0,-v*u*x*.076,.029*m*u);for(let y of t){let{thigh:b,shin:w,foot:E,side:R,a:S,b:M,hip:D,ankle:F}=y;if(b.rotation.set(-Vo(g),0,R*(.016-.035*g)),w.rotation.set(Vo(g)+hc(g),0,R*.026*g),E.quaternion.identity(),g>0&&(E.quaternion.multiplyQuaternions(b.quaternion,w.quaternion).invert(),E.rotateY(R*.086*g)),u<1e-4)continue;y.roll=g2(F,R,h,u,f,d,p,x),D.copy(b.position).applyQuaternion(e.quaternion);let N=F.x-D.x-e.position.x,k=F.z-D.z,z=F.y-D.y+A0(kh(.1,(S+M-.001)**2-N*N-k*k));e.position.y=R0(e.position.y,z)}if(!(u<1e-4))for(let{thigh:y,shin:b,foot:w,side:E,a:R,b:S,hip:M,ankle:D,upper:F,lower:N,roll:k}of t){n.copy(D).sub(M).sub(e.position);let z=n.length();n.normalize(),s.set(E*.052+p*.2,0,1),s.addScaledVector(n,-s.dot(n)).normalize();let V=(R*R+z*z-S*S)/(2*z);r.copy(n).multiplyScalar(V).addScaledVector(s,A0(kh(0,R*R-V*V))),o.copy(n).multiplyScalar(z).sub(r),a.setFromUnitVectors(F,r.normalize()),l.setFromUnitVectors(N,o.normalize());let Y=zo(u,0,.34);y.quaternion.slerp(c.copy(e.quaternion).invert().multiply(a),Y),b.quaternion.slerp(c.copy(a).invert().multiply(l),Y),w.quaternion.slerp(c.setFromAxisAngle(p2,k).premultiply(l.invert()),Y)}}}var uc=i=>i*1.95-.131,I0=`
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
`,P0=`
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
`;var x2=`
  varying vec3 vBody;
  uniform float metal,coatHeight,rubber,variant,clock,wet,surface;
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
`,y2=`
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
`,_2=`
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
  #include <opaque_fragment>
`;function L0(i,e){Object.assign(i.uniforms,e),i.vertexShader=`attribute float cuff; uniform float seated; attribute float surfaceKind; varying vec4 vRest; varying vec3 vBody,vCastNormal; uniform float floorY;
`+i.vertexShader.replace("#include <skinnormal_vertex>",`#include <skinnormal_vertex>
`+I0).replace("#include <project_vertex>",w0+`
#include <project_vertex>
      vRest=vec4(position,surfaceKind);
      vBody=transformed;
      vBody.y=(modelMatrix*vec4(transformed,1.)).y-floorY;`),i.fragmentShader=x2+i.fragmentShader.replace("#include <common>",`#include <common>
`+P0).replace("#include <color_fragment>",y2).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
      roughnessFactor=mix(roughnessFactor,.39-.12*fresh-.09*bead,coat);
      roughnessFactor=mix(roughnessFactor,.153+.051*(1.-relief),steel);
      roughnessFactor=mix(roughnessFactor,.193+.027*relief-.08*wet,dip);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor=.97*steel;`).replace("#include <opaque_fragment>",_2)}var bd=i=>(i=Math.min(1,Math.max(0,i)),i*i*(3-2*i));function D0(i){return bd(i/.092)*(1-bd((i-.151)/.177))}function N0(i=Math.random){let e=0,t=1/0,n=!1,s=1,r=0;return(o,a,l)=>{(a<t||a-t>.6)&&(e=a+1.35+i()*1.55,n=!1),t=a;let c=(a-e)*s;c>.35&&(n=!n&&i()<.16,e=a+(n?.095+i()*.08:2.05+i()*4.1),s=n?1.21:.94+i()*.2,r=(i()-.5)*.018);let h=1-bd(l);return o.set(h*D0(c),h*D0(c-r))}}function U0(i,e,t){let n=i.attributes.position,s=new Tt(new Float32Array(n.count*4),4);for(let{rim:r,spans:o,lids:a}of e){let u=function(f,d,p){for(let x=f;x<f+d;x++){let g=Math.abs(n.getX(x)),m=n.getY(x),v=1;for(;v<r.length-1&&g>r[v][0];)v++;let _=r[v-1],y=r[v],b=Math.min(1,Math.max(0,(g-_[0])/Math.max(1e-6,y[0]-_[0]))),w=_[1]+b*(y[1]-_[1]),E=_[2]+b*(y[2]-_[2]),R=Math.min(1,Math.max(0,(g-l)/c)),S=r[0][1]-h*(1.78*R*(1-R)+.075*R);if(p==="iris"||p==="white"){p==="white"&&(t[3*x+2]=2);let F=65e-5;s.setXYZW(x,w-m+F,m-E+F,w-S+F+.001,S-E+F+5e-4);continue}let M=S+(m-w-.0023)*.56;p==="brow"?M=m-94e-5:p==="crease"?M=m-.0034*4*R*(1-R):p==="lower"?M=S+(m-E)*.75:p==="corner"?M=S+(m-(w+E)*.5)*.26:p==="wing"&&(M=S+(m-w-.003)*.45-9e-4);let D=M-m;s.setXYZW(x,D,-Math.min(.00165,Math.abs(D)*.056),0,0)}},l=r[0][0],c=r.at(-1)[0]-l,h=Math.max(...r.map(f=>f[1]-f[2]));for(let[f,d]of o)u(f,d,"iris");for(let f of a)u(...f)}i.setAttribute("lidData",s)}var F0=`
  vIris=irisLocal;
  float amount=position.x<0.?blink.x:blink.y;
  vLid=vec3(lidData.xy-amount*lidData.zw,amount);
  if(irisLocal.z<.5) transformed.yz+=amount*lidData.xy;
`,O0=`
  if(vIris.z>.5 && vLid.z>.001){
    if(vLid.z>.987 || min(vLid.x,vLid.y)<0.) discard;
    outgoingLight*=1.-.22*(1.-smoothstep(0.,.0045,vLid.x))*smoothstep(0.,.24,vLid.z);
  }
`;var v2=new Fh,ps=i=>Math.min(1,Math.max(0,i)),fc=(i,e,t)=>ps((i-e)/(t-e)),U=(i,e,t)=>{let n=fc(i,e,t);return n*n*(3-2*n)},Sd=i=>Uint8Array.from(atob(i),e=>e.charCodeAt(0)).buffer;async function Td(i){return(await v2.parseAsync(Sd(i),"")).scene}function B0(i=Math.random){let e=!1,t=2.5+i()*2.5,n=0,s=1.6;return r=>{n+=r,n>=t+s&&(n-=t+s,e=!e,t=e?2+i()*2.5:3+i()*4);let o=U(n,t,t+s);return e?1-o:o}}function M2(i){let e=i.geometry,t=i.userData.eyeMap;if(!e.hasAttribute("irisLocal")){let s=e.attributes.position,r=new Float32Array(s.count*3);for(let{center:o,radius:a,spans:l}of t)for(let[c,h]of l)for(let u=c;u<c+h;u++)r[3*u]=(s.getX(u)-o[0])/a[0],r[3*u+1]=(s.getY(u)-o[1])/a[1],r[3*u+2]=1;U0(e,t,r),e.setAttribute("irisLocal",new Tt(r,3))}let n=new I;for(let s of t)n.addScaledVector(new I().fromArray(s.center),.5);return n}var b2=`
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
    float neonAlpha=neonOpacity*imprint*(1.-dip);
    outgoingLight=mix(outgoingLight,pink,neonAlpha);
  }
  if(vIris.z>.5 && vIris.z<1.5 && coat>.001 && dip<.999){
    vec2 spot=vIris.xy-vec2(-.44,.38)-normal.xy*.073;
    vec2 glint=vIris.xy-vec2(.52,-.47);
    float reflection=exp(-dot(spot,spot)*84.)+.57*exp(-dot(glint,glint)*186.);
    outgoingLight+=vec3(.92,.865,1.)*reflection*coat*(1.-dip);
  }
`;function Vh(i,e=0){let t=M0(i),n={},s={seated:{value:0},metal:{value:0},coatHeight:{value:uc(0)},rubber:{value:0},floorY:{value:0},variant:{value:e},imprint:{value:0},clock:{value:0},wet:{value:0},surface:{value:-1},fresh:{value:0},blink:{value:new ge}},r=new $t({vertexColors:!0,side:on,roughness:.46,envMapIntensity:.46});r.onBeforeCompile=x=>L0(x,s);let o=r.clone(),a=r.clone();o.onBeforeCompile=x=>{r.onBeforeCompile(x),x.vertexShader=`attribute vec3 irisLocal; attribute vec4 lidData; uniform vec2 blink; varying vec3 vIris,vLid;
`+x.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+F0),x.fragmentShader=`uniform float imprint; varying vec3 vIris,vLid;
`+x.fragmentShader.replace("#include <opaque_fragment>",b2+O0+`
#include <opaque_fragment>`)},Object.assign(a,{onBeforeCompile:r.onBeforeCompile,transparent:!0,opacity:.41,depthWrite:!1}),t.traverse(x=>{if(n[x.name]=x,!!x.isMesh){if(x.material=x.name==="Silk"?a:x.name==="Portrait"?o:r,x.frustumCulled=!1,!x.geometry.hasAttribute("surfaceKind")){let g=new Uint8Array(x.geometry.attributes.position.count);for(let[m,v,_]of x.userData.regions)g.fill(_,m,m+v);x.geometry.setAttribute("surfaceKind",new Tt(g,1))}T0(x)}});let c=M2(n.Portrait).clone().sub(n.Head.getWorldPosition(new I)),h=C0(n),u=N0(),f=S0(n),d=n.Spine.position.y;function p(x,{phase:g=0,inhale:m=0,walk:v=0,jog:_=0,stepLength:y=.543,lateral:b=0,forward:w=1,sit:E=0,freeze:R=0,wind:S=0,gesture:M=0,look:D=0,pitch:F=0,metal:N=0,gloss:k=0,rubber:z=0,wet:V=0,surface:Y=-1,fresh:W=0}={}){let{sin:ie,cos:ae}=Math,te=1-R;s.metal.value=N,s.coatHeight.value=uc(k),s.rubber.value=z,s.floorY.value=t.position.y,s.clock.value=x,s.wet.value=V,s.surface.value=Y,s.fresh.value=W,u(s.blink.value,x,R),m&&s.blink.value.multiplyScalar(1-.61*m).addScalar(.61*m),n.Spine.position.y=d+.011*m,h(g,v,_,y,b,w,E),n.Skirt.rotation.set(-1.26*E-v*(.144+.036*ae(g*2-.62)),-.035*v*ie(g-.62),-.046*v*ie(g-.29)),n.Skirt.scale.y=1+.52*E;let we=v*(.054+.11*_)*w+.316*ie(Math.PI*E)+.038*E;n.Spine.rotation.set(-.038*E+.016*ie(x*2)*te+we-.032*m,-n.Hips.rotation.y*1.77,.012*ie(x)*te-.048*v*ie(g-.18)-b*.056*v),n.Head.rotation.set(F-.027+.033*ie(x*1.54)*te-we*.75-.063*m,D+.029*ie(x*.81)*te+n.Hips.rotation.y*.58,te*ie(x*.83)*.038+v*(.017*ie(g)+b*.044));for(let[nt,it]of[["L",-1],["R",1]]){let Q=-ae(g-.18)*it*v*w,ee=M===1&&it===1||M===2?1:0;n["Arm"+nt].rotation.set(Q*(.294+.111*_)-.29*E-.89*ee,.04*it,it*(.002+ee*.25+.018*te*ie(x*1.3)+.08*E+.058*v)+.078*b*v*ae(g)),n["Sleeve"+nt].rotation.set(-.07-E*.83-.93*ee-v*(.102+.26*_)+Q*.104,it*-.1,-it*(E*.42+.17*ee)),n["Hand"+nt].rotation.set(ee*.56-.08*ie(x*2)*te-.053*it*v*ae(g-.36),0,0),n["Train"+nt].rotation.set(.16*v+.026*ie(x*1.67)*te+.043*v*ae(g*2-.8),0,.048*v*ie(g-.88)),n["Hair"+nt].rotation.set(.023+v*.101*w+ie(2*g-.5)*v*.027,S*.22+.031*ie(x*1.6)*te,.026*ie(1.2*x)*te+S*(.45+.09*ie(x*6))+v*(.052*ie(g-.65)-b*.09))}let qe=U(E,.14,1);f(qe),s.seated.value=U(E,.74,1)}return{model:t,pose:p,joint:n,fx:s,eyeOffset:c}}var dc=new I;function ui(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;dc.copy(e),dc[n]=0,dc.normalize();let c=.5*o/(o+a),h=1-dc.angleTo(i)/l;return Math.sign(dc[t])===1?h*c:a/(o+a)+c+c*(1-h)}var Hh=class i extends ci{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new I,c=new I,h=new I(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=u.length/6,x=new I,g=.5/o;for(let m=0,v=0;m<u.length;m+=3,v+=2)switch(l.fromArray(u,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[m+0]=h.x*Math.sign(l.x)+c.x*r,u[m+1]=h.y*Math.sign(l.y)+c.y*r,u[m+2]=h.z*Math.sign(l.z)+c.z*r,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/p)){case 0:x.set(1,0,0),d[v+0]=ui(x,c,"z","y",r,n),d[v+1]=1-ui(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),d[v+0]=1-ui(x,c,"z","y",r,n),d[v+1]=1-ui(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),d[v+0]=1-ui(x,c,"x","z",r,e),d[v+1]=ui(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),d[v+0]=1-ui(x,c,"x","z",r,e),d[v+1]=1-ui(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),d[v+0]=1-ui(x,c,"x","y",r,e),d[v+1]=1-ui(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),d[v+0]=ui(x,c,"x","y",r,e),d[v+1]=1-ui(x,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Gh=class extends ur{constructor(){super();let e=new ci;e.deleteAttribute("uv");let t=new $t({side:_n}),n=new $t,s=new Si(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new ut(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new is(e,n,6),a=new Rt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new ut(e,Ho(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new ut(e,Ho(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new ut(e,Ho(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new ut(e,Ho(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let f=new ut(e,Ho(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new ut(e,Ho(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Ho(i){return new qa({color:0,emissive:16777215,emissiveIntensity:i})}var ze=1055014,ct=2701385,vt=3558757,ln=9019829,en=13227746,bt=13737577,wi=7403518,fi=16745391,Wo=527896,fe=Math.PI,Go=new Map,wd=new Map,pc=(i,e)=>(wd.has(i)||wd.set(i,e()),wd.get(i));function Pt(i,e=.37,t=.43){if(i?.isMaterial)return i;let n=[i,e,t].join();return Go.has(n)||Go.set(n,new $t({color:i,roughness:t,metalness:e})),Go.get(n)}var ei=i=>new Bt({color:i}),Ve=ei(wi),tt=ei(fi),vn=ei(15793407),hn=ei(16756848),di=ei(8454076);function ms(i,e=.19){return new $t({color:i,transparent:!0,opacity:e,roughness:.19,metalness:.25,depthWrite:!1,side:on})}function Qt(i,e,t=0,n=0,s=0,r=0){return i.add(e),e.position.set(t,n,s),e.rotation.y=r,e}var $=(...i)=>Qt(i[0],new Yn,...i.slice(1));function Nr(i,e,t,n,s,r,o=0){return Qt(i,new ut(e,Pt(t)),n,s,r,o)}function P(i,e,t,n,s,r,o,a,l=0,c=0){let h=Nr(i,l?pc([s,r,o,l].join(),()=>new Hh(s,r,o,1,l)):pc("unit",()=>new ci),a,e,t,n,c);return l||h.scale.set(s,r,o),h}function be(i,e,t,n,s,r,o,a=28){let l=Nr(i,pc("c"+a,()=>new Na(1,1,1,a)),o,e,t,n);return l.scale.set(s,r,s),l}function Qe(i,e,t,n,s,r,o,a=!1){let l=Nr(i,pc("r"+s+"/"+r,()=>new vr(s,r,8,64)),o,e,t,n);return a&&(l.rotation.x=-fe*.5),l}function Lt(i,e,t,n,s,r,o,a=0){let l=Nr(i,pc("sheet",()=>new bi(1,1)),o,e,t,n,a);return l.scale.set(s,r,1),l}function Kt(i,e,t,n,s,r=3,o=4){return Qt(i,new Si(s,r,o,1.65),e,t,n)}function dn(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new xr(n);return s.colorSpace=Vt,s.anisotropy=4,s}function wn(i,e=!1){return new Bt({map:i,transparent:e,depthWrite:!e,side:on})}function S2(i,e="",t="#c7ffff",n="#122738",s=62){let r=i+e+t+n+s;if(!Go.has(r)){let o=dn(768,176,(l,c,h)=>{n&&(l.fillStyle=n,l.fillRect(0,0,c,h)),l.fillStyle=t,l.textAlign="center",l.textBaseline="middle",l.font="bold "+s+'px "Microsoft YaHei",sans-serif',l.fillText(i,c/2,e?64:89,c-25),e&&(l.font="bold 29px Consolas, monospace",l.fillText(e,c/2,132,c-22))}),a=wn(o,!n);a.side=fn,Go.set(r,a)}return Go.get(r)}var Ht=(i,e,t,n,s,r,o="",a,l,c)=>Lt(i,e,t,n,s,s*176/768,S2(r,o,a,l,c)),Ad=dn(128,128,i=>{let e=i.createRadialGradient(64,64,0,64,64,64);for(let[t,n]of[[0,1],[.14,.76],[.39,.27],[.7,.07],[1,0]])e.addColorStop(t,"rgba(255,255,255,"+n+")");i.fillStyle=e,i.fillRect(0,0,128,128)});function Dt(i,e,t,n,s,r,o,a){let l=Qt(i,new Ea(new vo({map:Ad,color:s,transparent:!0,opacity:a,depthWrite:!1,blending:Jn})),e,t,n);return l.scale.set(r,o,1),l}function gs(i,e,t,n,s=1.35,r=.78){let o=Lt(i,e,t,n,s,r,new Bt({map:Ad,transparent:!0,color:459796,opacity:.88,depthWrite:!1}));return o.rotation.x=-fe/2,o}function k0(i,e,t=!0){let n=new Oo(i),s=new Gh;e.environment=n.fromScene(s,.045).texture,e.environmentIntensity=.8,n.dispose(),s.dispose(),e.add(new Ja(14806271,9867437,.88));let r=Qt(e,new Fs(16773606,1.52),-2.6,4.2,t?3.4:-3.4),o=Qt(e,new Fs(9166591,1.52),3,2,-4);return{key:r,rim:o}}function Mt(i){i.updateWorldMatrix(!0,!0);let e=i.matrixWorld.clone().invert(),t=new Map;i.traverse(n=>{if(!n.isMesh||n.material.transparent)return;let s=n.geometry.uuid+n.material.uuid;t.has(s)||t.set(s,[]),t.get(s).push(n)});for(let n of t.values()){if(n.length<3)continue;let s=n[0],r=new is(s.geometry,s.material,n.length);n.forEach((o,a)=>{r.setMatrixAt(a,new $e().multiplyMatrices(e,o.matrixWorld)),o.removeFromParent()}),i.add(r)}}var Ai=wn(dn(512,64,i=>{i.fillStyle="#19232c",i.fillRect(0,0,512,64),i.fillStyle="#e59c40",i.transform(1,0,-.7,1,0,0);for(let e=0;e<600;e+=64)i.fillRect(e,0,31,64)})),Ge=Pt(7832720,.8,.26);function Xo(i,e,t,n,s,r){P(i,0,-.135,n,e,.24,t,ze);for(let o=-e/2+s/2;o<e/2;o+=s)for(let a=-t/2+s/2;a<t/2;a+=s)P(i,o,-.048,a+n,s-.01,.096,s-.01,r)}function zn(i,e,t,n,s){let r=new Ct,o=new Float32Array(e*3);for(let a=0;a<o.length;a++)o[a]=(Math.random()-.5)*t[a%3];return r.setAttribute("position",new Tt(o,3)),Qt(i,new gr(r,new Us({map:Ad,color:n,size:s,transparent:!0,opacity:.65,depthWrite:!1,blending:Jn})))}var qo=[[26,"\u5165\u573A\u767B\u8BB0","\u63A5\u5F85\u5927\u5385","\u6B65\u884C\u81F3\u4EAE\u706F\u7684\u7A7A\u4F4D"],[46,"\u6C14\u4F53\u5F15\u5BFC","\u6D17\u8111\u5BA4","\u5165\u5EA7\u540E\u5148\u91CA\u653E\u9999\u6C1B\uFF0C\u518D\u5B8C\u6210\u76EE\u955C\u540C\u6B65"],[180,"\u6D78\u6CE1\u6E05\u6D17","\u51C0\u5316\u5355\u5143","\u7B49\u5F85\u6DB2\u4F53\u6392\u7A7A"],[265,"\u91D1\u5C5E\u9AA8\u9ABC","\u7B2C\u4E00\u8F6C\u53F0","\u89C2\u5BDF\u5173\u8282\u786C\u5316"],[378,"\u6811\u8102\u6D82\u5E03","\u7B2C\u4E8C\u8F6C\u53F0","\u89C2\u5BDF\u8868\u9762\u6D82\u5C42"],[484,"\u70ED\u98CE\u5B9A\u578B","\u5E72\u71E5\u8231","\u7B49\u5F85\u6811\u8102\u5B9A\u578B"],[548,"\u4E73\u80F6\u6D78\u6E0D","\u6D78\u900F\u69FD","\u89C2\u5BDF\u4E73\u80F6\u6E17\u900F"],[626,"\u54C1\u8D28\u68C0\u9A8C","\u5149\u6805\u68C0\u6D4B\u7AD9","\u7B49\u5F85\u626B\u63CF\u7ED3\u679C"],[691,"\u6FC0\u5149\u523B\u7801","\u7F16\u53F7\u5DE5\u4F4D","\u5728\u5DE6\u4E0A\u81C2\u523B\u5370\u5546\u54C1\u6761\u5F62\u7801"],[707,"\u88C5\u5907\u914D\u5907","\u8BD5\u88C5\u955C","\u9009\u62E9\u76EE\u955C\u3001\u9879\u5708\u3001\u8033\u9970\u548C\u5C3E\u9970"],[712,"\u5C01\u88C5\u8D34\u6807","\u5305\u88C5\u7AD9","\u67E5\u770B\u5305\u88C5\u8FC7\u7A0B"],[764,"\u51FA\u8D27\u901A\u9053","\u8F6C\u8FD0\u4ED3","\u542C\u5B8C\u6700\u540E\u7684\u7559\u8A00"],[902,"\u5C55\u5385\u56DE\u6536","\u661F\u6708\u5C55\u5385","\u67E5\u770B\u5C55\u5385\u91CC\u7684\u4EF7\u7B7E"]],An=[[45,"chair","\u5165\u5EA7\u5E76\u542F\u52A8","\u9760\u8FD1\u4E2D\u95F4\u4EAE\u706F\u7684\u5EA7\u6905"],[55,"breath","\u957F\u6309\uFF0C\u6DF1\u547C\u5438","\u9999\u6C1B\u5DF2\u91CA\u653E\uFF0C\u4FDD\u6301\u6309\u4F4F\u76F4\u5230\u5438\u6C14\u5B8C\u6210",2.6],[187,"wash","\u542F\u52A8\u6E05\u6D17\u73AF","\u6E05\u6D17\u73AF\u5DF2\u5C31\u7EEA"],[263,"send","\u8E0F\u4E0A\u8F93\u9001\u53F0","\u79FB\u9001\u81F3\u751F\u4EA7\u7EBF"],[326,"pose","\u56FA\u5B9A\u59FF\u52BF","\u5DE6\u53F3\u5207\u6362\u59FF\u52BF"],[427,"resin","\u957F\u6309\uFF0C\u55B7\u6D82\u6811\u8102","\u6309\u4F4F\u542F\u52A8\u55B7\u5934",1.9],[494,"fan","\u542F\u52A8\u70ED\u98CE","\u8C03\u8282\u98CE\u91CF\u81F3\u7EFF\u8272\u533A\u57DF"],[554,"dip","\u89E3\u9664\u6D78\u6E0D\u69FD\u9501\u5B9A","\u542F\u52A8\u5347\u964D\u673A"],[655,"test","\u5F00\u59CB\u626B\u63CF","\u6307\u9488\u8FDB\u5165\u7EA2\u6846\u65F6\u6309\u4E0B"],[700,"mark","\u957F\u6309\uFF0C\u6FC0\u5149\u523B\u7801","\u5DE6\u4E0A\u81C2\u5DF2\u5B9A\u4F4D \xB7 \u677E\u5F00\u6682\u505C",3.6],[707,"fitting","\u786E\u8BA4\u88C5\u5907","\u4ECE\u955C\u4E2D\u67E5\u770B\u4F69\u6234\u6548\u679C"],[727,"box","\u957F\u6309\uFF0C\u542F\u52A8\u5C01\u88C5","\u8231\u95E8\u5DF2\u5F00 \xB7 \u9001\u5165\u5916\u76D2",2],[906,"light","\u89E6\u78B0\u7EFF\u706F","\u65B9\u5411\u952E\u65CB\u8F6C\u548C\u8C03\u8282\u9AD8\u5EA6"],[920,"price","\u7533\u8BF7\u56DE\u6536","\u5C55\u5385\u9648\u5217\u4E2D"]],Ei=i=>qo.findLastIndex(([e])=>i>=e),mc=An.findIndex(i=>i[1]==="mark"),Ed=i=>i.gate>mc?1:i.gate===mc&&i.time===700?ps(i.hold/An[mc][4]):0,xc=i=>String(i).padStart(2,"0"),Rd=i=>i>=600&&i<623?623:i,gc=i=>i-Math.min(23,Math.max(0,i-600)),Yo=i=>xc(Math.floor(gc(i)/60))+":"+xc(Math.floor(gc(i)%60)),Xh=["\u81EA\u7136\u5782\u624B","\u5355\u624B\u81F4\u610F","\u53CC\u624B\u4E3E\u8D77"];function z0(i){let e=[[265,1],[315,-9],[362,-9],[416,-23],[450,-23],[495,-36],[534,-36],[555,-49],[589,-49],[651,-67],[691,-67],[698,-73],[710,-73],[723,-82],[751,-82],[770,-92]],t=e.findIndex(([a])=>a>i);if(t<1)return t===0?1:-92;let[n,s]=e[t-1],[r,o]=e[t];return s+(o-s)*U(gc(i),gc(n),gc(r))}var qh=i=>.541+1.73*U(i,327,351),Yh=i=>U(i,428,447),Wh=i=>.23+2.19*(U(i,560,567)-U(i,571,578));function V0(i){return{metal:U(i,327,351)*(1-U(i,377,386)),gloss:Yh(i),fresh:U(i,427,429)*(1-U(i,488,535)),rubber:ps((Wh(Math.min(i,567))-.541)/1.73)*(1-U(i,591,600)),wet:U(i,560,568)*(1-U(i,578,592)),surface:Wh(i)-.58,freeze:U(i,327,349),wind:.67*U(i,489,502)*(1-U(i,531,547)),sit:U(i,45,46.5)*(1-U(i,175,179))}}var yc=class{constructor(e=26){Object.assign(this,{time:e,gate:An.findIndex(([t])=>t>=e),x:0,z:2.48,phase:0,walk:0,jog:0,angle:Math.PI,vx:0,vz:0,dirX:0,dirZ:-1,stepLength:.55,pose:0,fan:30,hold:0,pulse:0,spin:0,lift:0,returning:!1,real:0,elapsed:0}),this.kit={collar:!1,flower:!0,ears:"",tail:""},this.gate<0&&(this.gate=An.length)}get waiting(){let e=An[this.gate];return e&&this.time>=e[0]?e:null}get near(){return this.z<.1&&Math.abs(this.x)<1.08}get cursor(){return .5-.5*Math.cos(this.pulse*1.96)}move(e,t,n,s,r=!1){if(n<=0)return;let o=Math.hypot(e,t),a=(s?2.64:1.46)/Math.max(1,o),l=1-Math.exp(-n*(o>.04?14:23));this.vx+=(e*a-this.vx)*l,this.vz+=(t*a-this.vz)*l,Math.hypot(this.vx,this.vz)<.025&&(this.vx=this.vz=0);let c=this.x+this.vx*n,h=this.z+this.vz*n,u=(d,p)=>Math.abs(d)<4.53&&p<4.65&&p>-1.07&&(p>.38||Math.abs(d)<1.09)&&!(d>3.16&&p>1.15&&p<3.72)&&!(d<-3.58&&p>1.55&&p<4.35);u(c,this.z)?this.x=c:this.vx=0,u(this.x,h)?this.z=h:this.vz=0;let f=Math.hypot(this.vx,this.vz);if(this.walk+=(U(f,.02,1.03)-this.walk)*(1-Math.exp(-n*17)),this.jog+=(U(f,1.5,2.62)-this.jog)*(1-Math.exp(-n*9)),f>.02){if(this.dirX=this.vx/f,this.dirZ=this.vz/f,!r){let x=Math.atan2(this.dirX,this.dirZ)-this.angle;this.angle+=Math.atan2(Math.sin(x),Math.cos(x))*(1-Math.exp(-n*15))}let d=r?Math.abs(this.dirX*Math.cos(this.angle)-this.dirZ*Math.sin(this.angle)):0,p=(.543+.157*this.jog)*(1-.37*d);this.stepLength+=(p-this.stepLength)*(1-Math.exp(-n*17)),this.phase+=Math.PI*f*n/this.stepLength}}advance(e,t){if(this.real+=e,this.elapsed+=e,this.waiting){this.pulse+=e;return}let n=Math.min(926,An[this.gate]?.[0]??926,this.time+e*t);this.time=this.time<600&&n>=600?n+23:Rd(n)}accept(){let e=An[this.gate];this.time=e[0]+.02,this.gate++,this.hold=0,this.pulse=0,e[1]==="price"&&(this.returning=!0)}cancel(){this.returning=!1,this.gate=An.length-1,this.time=920}adjust(e){switch(this.waiting?.[1]){case"pose":this.pose=(this.pose+e+3)%3;break;case"fan":this.fan=Math.max(0,Math.min(100,this.fan+e*5));break;case"light":this.spin=Math.max(-.58,Math.min(.58,this.spin+e*.18));break}}get readout(){let e=this.time,t=(n,s)=>Math.round(fc(e,n,s)*100)+"%";return e<46?"01  /  03":e<180?e<80?"\u96FE\u5316  "+t(46,76):e<166?this.imprint?"\u540C\u6B65\u5B8C\u6210":"\u5F15\u5BFC\u5B8C\u6210":e<176.8?"\u6B63\u5728\u6392\u6C14":"\u79FB\u9001\u81F3\u6E05\u6D17\u8231":e<265?e<235?"\u6E05\u6D17  "+t(188,235):e<252?"\u6B63\u5728\u6392\u6DB2":"\u79FB\u9001\u5C31\u7EEA":e<378?"\u786C\u5316\u7387  "+t(327,351):e<484?"\u6D82\u5E03\u7387  "+Math.round(Yh(e)*100)+"%":e<548?"\u5B9A\u578B\u7387  "+t(488,528):e<590?"\u6E17\u900F\u7387  "+t(555,585):e<626?"\u79FB\u9001\u8D28\u68C0":e<691?e<669?"\u68C0\u9A8C  "+t(655,669):"\u68C0\u9A8C\u5408\u683C":e>=707&&e<712?"\u88C5\u5907\u914D\u5907":e<707?e<698?"\u79FB\u9001\u5B9A\u4F4D":e<700?"\u5BF9\u51C6\u5DE6\u4E0A\u81C2":e===700?"\u523B\u7801  "+Math.floor(Ed(this)*100)+"%":"DLF\u20139574  \xB7  \u5DF2\u523B\u5370":e<764?"\u5C01\u88C5  "+t(728,743):e<912?"DLF\u20139574":this.returning?"\u5373\u5C06\u56DE\u6536":"\u9648\u5217\u4E2D"}};var xs="9574",T2=[52,289,97,352,49,304,112,37,292,100];function G0(){let i="";for(let e of[148,...Array.from(xs,t=>T2[+t]),148]){i&&(i+="0");for(let t=8;t>=0;t--)i+=(t%2?"0":"1").repeat(e&1<<t?2:1)}return i}function zs(i,e,t,n,s){let r=G0();for(let o=0;o<r.length;o++)if(r[o]==="1"){let a=Math.round(o*n/r.length),l=Math.round((o+1)*n/r.length);i.fillRect(e+a,t,l-a,s)}}var H0=G0(),Kh=Array.from(H0.matchAll(/1+/g),i=>{let e=s=>(50+Math.round(924*s/H0.length))/1024,t=e(i.index),n=e(i.index+i[0].length);return{left:t,right:n,u:(t+n)/2}});function W0(i){let e=i>=.806,t=Math.max(0,i-.035)/.771*Kh.length,n=Math.min(Kh.length-1,Math.floor(t)),{left:s,right:r,u:o}=Kh[n],a=n%2===0,l=Math.min(1,(t-n)/.886),c=.314+.624*(a?1-l:l),h=Math.max(0,Math.min(1,(i-.806)/.194)),u=Math.max(0,Math.min(1,(t-n-.886)/.114)),f=Kh[n+1]?.u??o;return{left:s,right:r,down:a,text:h,u:e?.213+.575*h:o+(f-o)*u,v:e?.168+.086*Math.sin(h*Math.PI*21):c,draw:e||i>=.035&&u===0}}function w2(i){let e=i.geometry,t=e.attributes,n=e.index.array,s=[],r=[],o=[],a=[],l=[],c=new Map;function h(f){if(c.has(f))return c.get(f);let d=t.position.getX(f),p=t.position.getY(f),x=t.position.getZ(f),g=Math.atan2(-d-.1145+.18*(p-1.23),x-.003),m=s.length/3;s.push(d,p,x);for(let v=0;v<4;v++)r.push(t.skinIndex.getComponent(f,v)),o.push(t.skinWeight.getComponent(f,v));return a.push(.5+(.995-g)/1.55,.5+(p-1.238)/.0235),c.set(f,m),m}for(let f=0;f<n.length;f+=3){let d=n[f],p=t.position.getY(d);if(t.surfaceKind.getX(d)!==1||t.position.getX(d)>-.083||p<1.18||p>1.276)continue;let x=h(d),g=h(n[f+1]),m=h(n[f+2]);Math.max(a[2*x],a[2*g],a[2*m])-Math.min(a[2*x],a[2*g],a[2*m])>1||[x,g,m].some(v=>Math.abs(a[2*v]-.5)<1.1&&Math.abs(a[2*v+1]-.5)<1.1)&&l.push(x,g,m)}let u=new Ct;return u.setAttribute("position",new ft(s,3)),u.setAttribute("skinIndex",new hr(r,4)),u.setAttribute("skinWeight",new ft(o,4)),u.setAttribute("uv",new ft(a,2)),u.setIndex(l),u}function Ur(i,e,t){let{index:n,attributes:{uv:s}}=i.geometry,r=new vi,o=new I(e,t,0),a=new I;for(let l=0;l<n.count;l+=3){let c=n.getX(l),h=n.getX(l+1),u=n.getX(l+2);if(r.a.set(s.getX(c),s.getY(c),0),r.b.set(s.getX(h),s.getY(h),0),r.c.set(s.getX(u),s.getY(u),0),!r.containsPoint(o))continue;r.getBarycoord(o,a);let f=new I;return d=>(i.getVertexPosition(c,d).multiplyScalar(a.x),d.addScaledVector(i.getVertexPosition(h,f),a.y),d.addScaledVector(i.getVertexPosition(u,f),a.z),i.localToWorld(d))}throw Error("Missing upper arm surface at "+e+","+t)}function X0(i,e){let t=new dr(w2(i),e);return t.name="DLF-"+xs,t.bind(i.skeleton,i.bindMatrix),t.frustumCulled=!1,t.layers.set(2),i.add(t),t}function A2(i){let e=U(i,727.72,732.8),t=U(i,733,737.28),n=U(i,737.27,738.32),s=U(i,739.32,739.87),r=U(i,739.79,742.62);return{opening:U(i,723.6,726.87)-U(i,735.19,737.77),cart:-4.59*(1-e),height:1.89*(1-t),face:.564+.247*(1-n),slide:.267*s,raise:1.89*r,lock:U(i,738.28,739.17)}}function q0(i,e){let t=$(i,0,0,-82,fe/2),n=$(t),s=[],r=[],o=[],a=[],l=-3.17,c=$(t),h=$(t);P(n,0,1.61,-5.45,2,3.22,.15,ze),P(n,0,2.83,-4.17,1.85,.24,2.54,ct),P(n,0,.29,-3.01,1.53,.236,4.85,ct);for(let u=0;u<18;u++){let f=-5.1+u*.198;be(n,0,.394,f,.058,1.34,u%3?Ge:vt,12).rotation.z=fe/2}for(let u of[-1,1]){P(n,u*1.64,1.5,l-.23,1.57,3,.36,ct,.05),P(n,u*1.64,1.515,l+.068,1.58,2.965,.16,ze,.047),P(n,u*1.598,1.49,l+.17,1.119,2.598,.101,vt,.045),P(n,u*.876,1.506,l+.136,.114,2.483,.248,Ge,.029),P(n,u*.83,1.506,l+.263,.022,2.327,.014,Ve);for(let p=0;p<8;p++)P(n,u*1.598,.669+p*.1,l+.223,.83,.041,.015,ct);Ht(n,u*1.598,2.22,l+.231,.878,"DLF    /    07","PACKAGING"),P(n,u*.911,1.459,-4.47,.19,2.6,1.89,ze);for(let p=0;p<4;p++)P(n,u*.802,1.548,-5.1+p*.42,.045,2.1,.037,vn);P(n,u*.71,.386,-3.352,.076,.108,3.94,bt),P(n,u*.71,.45,-3.352,.031,.011,3.94,Ve);let f=$(t,0,0,l);s.push({door:f,s:u}),P(f,0,1.518,0,.864,2.378,.098,vt,.018),P(f,0,1.54,.054,.694,2.072,.028,ct,.016),P(f,-u*.379,1.505,.071,.021,2.263,.019,hn);for(let p of[.51,2.51])Lt(f,0,p,.072,.685,.072,Ai);for(let p of[1.07,1.34,1.61,1.88])for(let x of[-1,1])P(f,x*.128,p,.071,.298,.05,.018,Ge).rotation.z=x*u*.46;Mt(f),a.push(P(t,u*.645,2.847,l+.244,.346,.058,.024,hn));let d=be(t,u*.412,0,0,.046,1,Ge);r.push(d),P(n,u*.411,4.561,.801,.186,.354,.626,vt,.036);for(let p of[.56,.25])be(n,p*u,4.435,.798,.063,.298,Ge);P(h,u*.414,2.447,.16,.136,.192,.199,ln,.031),P(h,u*.549,1.824,.15,.088,1.24,.086,Ge,.013),P(h,u*.549,1.81,.198,.025,1.074,.019,Ve);for(let p of[1.244,2.208]){P(h,u*.546,p,.133,.174,.184,.12,ze,.028);let x=$(h,u*.546,p,.111);be(x,0,0,-.034,.054,.096,bt).rotation.x=fe/2,be(x,0,0,-.074,.076,.025,ct).rotation.x=fe/2,Qe(x,0,0,-.086,.053,.006,Ve),Qe(x,0,0,.088,.048,.006,hn)}for(let p of[.293,1.165,1.784]){let x=$(e.pack,u*.587,p,.572);P(x,0,0,.039,.117,.096,.037,Ge,.01),P(x,0,0,.061,.084,.056,.013,bt,.005);let g=P(x,0,0,.07,.048,.012,.01,hn);o.push({clip:x,s:u,y:p,light:g})}}P(n,0,2.839,l+.042,1.897,.298,.34,vt,.05),Lt(n,0,2.751,l+.216,1.485,.068,Ai),P(n,0,4.758,.825,1.57,.145,.96,ct,.028),P(h,0,2.411,.164,1.308,.176,.208,ze,.032),Lt(h,0,2.412,.271,.581,.104,Ai),P(h,0,2.365,.082,.838,.052,.036,en),P(c,0,1.5,-.49,1.182,1.808,.091,ct,.046);for(let u of[-1,1])P(c,.489*u,1.5,-.55,.073,1.74,.06,Ge);return Mt(h),Mt(n),(u,f)=>{t.visible=u>692&&u<765;let d=A2(u);if(e.update(u),u<740&&(e.pack.rotation.y=fe/2),e.pack.position.set(d.cart,.49,u<733?-82:f),!!t.visible){for(let{s:p,door:x}of s)x.position.x=p*(.43+.9*d.opening);for(let p of a)p.material=d.opening>.98?di:hn;c.position.z=d.cart-4.59*U(u,732.82,735.96),e.lid.position.set(0,d.height,d.face-d.cart),h.position.set(0,d.height+d.raise,d.face+d.slide);for(let p of r){let x=h.position.y+2.446;p.scale.y=4.59-x,p.position.set(p.position.x,(x+4.59)/2,h.position.z+.16)}for(let{clip:p,s:x,y:g,light:m}of o){let v=U(d.lock,(1.8-g)*.31,.51+(1.8-g)*.31);p.position.x=x*(.562+.091*(1-v)),p.rotation.y=x*1.36*(1-v),m.material=v>.93?di:hn}}}}function Y0(i,e){let t=$(i),n=[],s=Kt(i,0,.264,-.412,wi,.49,2.28),r=$(e,0,1.73,5.137,fe);for(let l=-3;l<=3;l++)if(P(r,l*1.343,0,0,1.318,3.26,.058,l?ct:ze,.022),P(r,l*1.343,1.266,.043,.782,.025,.036,l?Ve:tt),l)for(let c=0;c<6;c++)P(r,l*1.343,-1.324+c*.069,.051,1,.029,.057,vt);for(let l of[-1,1]){let c=3.14*l,h=$(e,c,0,.132);P(h,0,1.313,0,1.479,1.98,.096,Ge,.046),P(h,0,1.313,.057,1.421,1.925,.043,ze,.033);for(let f of[.388,.42])Qe(h,0,1.536,.096,f,.006,f>.4?tt:Ge);for(let f=0;f<28;f++){let d=$(h,0,1.536,.096);d.rotation.z=f*fe/14,P(d,0,.481,0,.012,f%7?.042:.094,.007,f%7?Ge:tt)}Ht(h,0,1.536,.106,1.192,l<0?"01":"03","","#ffbdd4","#101926",159),Ht(h,0,.74,.107,1.084,"\u4F7F \u7528 \u4E2D","IN SESSION","#f4e0e6","#101926");for(let f=0;f<4;f++)P(h,.17*f-.252,.468,.099,.122,.021,.005,f?vt:tt);P(e,l*1.249,1.32,-1.852,.057,2.434,3.41,ze);for(let f=0;f<4;f++){let d=-.612-.82*f;P(e,l*1.214,1.421,d,.043,1.89,.781,vt,.013),P(e,l*1.181,1.432,d-.375,.012,1.76,.015,Ve)}for(let f=0;f<5;f++)P(e,l*1.263,.42+f*.048,-2.212,.16,.029,2.42,ln);let u=$(i,0,0,-.204);n.push(u),P(u,0,1.314,0,1.284,2.626,.107,ct,.037),P(u,0,1.314,-.055,1.225,2.513,.022,ze,.009),P(u,-l*.575,1.342,-.087,.022,2.389,.015,Ve);for(let f=0;f<5;f++)P(u,0,.338+f*.1,-.079,.82,.037,.018,vt);for(let f of[.273,2.344])P(u,0,f,-.088,1.02,.011,.012,bt);for(let f=0;f<2;f++){let d=$(e,.916*l,.735+f*1.303,-3.574);P(d,0,0,0,.201,.384,.093,Ge,.03);for(let p of[-1,0,1])be(d,0,p*.106,.062,.036,.065,ze,12).rotation.x=fe/2}}for(let l of[-1,1])P(t,l*.116,0,0,.311,.014,.081,vn,0,.54*l),P(e,l*.435,.013,-.166,.035,.008,2.88,tt),P(e,l*.713,.072,-1.75,.073,.13,.606,bt,.023);let o=Kt(i,.25,1.893,-2.23,fi,.6,2.49),a=zn(i,124,[1.27,1.53,.48],16751841,.48);a.position.set(0,1.15,-3);for(let l of n)Mt(l);return(l,c)=>{let h=U(l,46,49)*(1-U(l,174,178));n.forEach((u,f)=>{u.position.x=(2*f-1)*(.647+1.32*(1-h))}),t.visible=l<46,t.position.set(0,.032,1.636-c%1.4),s.intensity=l<46?.91+.39*Math.cos(c*4):.14,o.color.set(l>68?16148451:fi),o.intensity=(.79+.24*Math.cos(c*1.24))*(.61+h),a.visible=l>57&&l<83,a.material.opacity=.38*U(l,57,61)*(1-U(l,64,83)),a.position.z=-3.05+.9*U(l,57,66),a.rotation.z=.13*c}}function K0(i,e,t){for(let[u,f]of t){let d=f==="05"?tt:f==="03"?hn:Ve;for(let x of[-1,1]){let g=$(e,x*1.05,.462,u);P(g,x*.73,-.29,0,.201,.354,2.43,ze,.049);for(let m of[-1,1]){let v=$(g,x*.64,-.424,m*1.076);be(v,0,.159,0,.131,.318,ct),be(v,0,.255,0,.102,.203,Ge),be(v,0,.295,0,.11,.047,d)}for(let m=0;m<11;m++){let v=$(g,x*.097,0,0);v.rotation.y=m*fe/5.5,be(v,0,0,.116,.011,.013,bt,8)}}let p=$(e,0,3.986,u);for(let x=0;x<3;x++)Qe(p,0,x*.078,0,1.032+x*.054,.039,x===1?d:Ge,!0);be(p,0,.21,0,1.172,.126,ct,44);for(let x=0;x<12;x++){let g=$(p,0,0,0,x*fe/6);P(g,0,.23,1.16,.105,.455,.127,ln,.021),P(g,0,.003,1.16,.079,.037,.079,d)}}for(let u=0;u<19;u++){let f=$(e,-2.739,0,6-5*u);for(let d=0;d<2;d++){let p=2*d-1;for(let x=0;x<4;x++){P(f,.211*p,.02,.651*x,.381,.016,.532,ct);for(let g=0;g<6;g++)P(f,.211*p,.03,.651*x-.22+.087*g,.262,.014,.032,ze)}}if(u%3===0)for(let d=0;d<6;d++){let p=$(f,.98,0,-1.18+.181*d);be(p,0,.32,0,.037,.64,Ge,8),be(p,0,.51,0,.043,.12,hn,8)}}let n=[];for(let u of[-1,1]){let f=$(i,-.56,1.46,-9+u*1.16),d=$(f);n.push({rig:d,p:f,side:u}),be(f,0,.656,0,.066,1.441,Ge,12),be(f,0,.119,0,.125,.343,vt,12),Qe(f,0,.251,0,.123,.016,Ve,!0),P(d,.292,0,0,.615,.205,.218,en,.045),Lt(d,.287,.008,.111,.312,.083,Ai),be(d,.529,0,0,.141,.251,bt).rotation.x=fe/2,P(d,.573,0,-u*.172,.298,.164,.316,ze,.043),P(d,.565,0,-u*.342,.183,.061,.033,Ve),Dt(d,.565,0,-u*.37,wi,.39,.39,.71);let p=$(e,-.56,3.172,-9+u*1.16);be(p,0,.056,0,.144,1.681,vt,16),be(p,0,-.611,0,.162,.097,Ge),be(p,0,-.682,0,.148,.034,Ve)}let s=$(i,0,.477,-9);for(let u=0;u<36;u++){let f=$(s,0,0,0,u*fe/18);P(f,0,0,1.155,u%6?.078:.143,.018,.034,u%6?Ge:tt)}Mt(s);let r=$(i,0,0,-9);Qe(r,0,0,0,.715,.008,Ve,!0);for(let u=0;u<10;u++){let f=$(r,0,0,0,u*fe*.2);P(f,0,0,.715,.112,.04,.047,vt,.007),P(f,0,0,.689,.046,.012,.009,vn)}Mt(r),r.traverse(u=>{u.isMesh&&u.layers.set(1)});let o=$(i,0,1.41,-36),a=new Bt({color:16768940,transparent:!0,opacity:.32,depthWrite:!1,blending:Jn});for(let u=0;u<49;u++){let f=P(o,0,0,0,.068+.203*Math.random(),.005,.006,a);f.userData={dx:Math.random()*3.13,y:Math.random()*1.75-.875,z:Math.random()*1.6-.8}}let l=Kt(i,-.98,1.98,-36,16747305,0,3.6),c=Kt(i,.817,1,-67,16722249,0,2.2),h=zn(i,137,[1.088,.384,1.172],16751061,.042);return h.position.set(0,1,-9),(u,f,d)=>{let p=U(u,324,328)*(1-U(u,352,357)),x=qh(u);s.rotation.y=u*.51,r.visible=p>.03,r.position.y=x,r.rotation.y=f*1.63;for(let{p:m,rig:v,side:_}of n)m.position.y=3.08+(x-3.08)*p,v.rotation.y=_*(1-p)*1.48,v.rotation.z=.068*Math.sin(u*2.45)*p;h.visible=p>.72,h.material.opacity=.28,h.position.y=x,h.rotation.y=f*3;let g=U(u,494,498)*(1-U(u,529,537));if(l.intensity=g*(1.72+d.fan/37+.342*Math.sin(f*4)),o.visible=g>0,o.visible)for(let m of o.children){let{dx:v,y:_,z:y}=m.userData;m.position.set((f*(.95+d.fan/21)+v)%3.13-1.58,_+.068*Math.sin(f*5+v),y),m.rotation.z=.056*Math.cos(f*4+v)}c.position.y=1.45+.82*Math.sin(u*1.64),c.intensity=u>655&&u<670?1.5:u>=670&&u<686?.75:0,c.color.set(u<670?16722249:6684629)}}var Z0=[[-9,"01","\u9AA8 \u9ABC \u6210 \u5F62","METAL CASTING"],[-23,"02","\u6811 \u8102 \u6D82 \u5E03","RESIN FINISH"],[-36,"03","\u70ED \u98CE \u5B9A \u578B","WIND TUNNEL"],[-49,"04","\u4E73 \u80F6 \u6D78 \u6E0D","LATEX BATH"],[-67,"05","\u54C1 \u8D28 \u68C0 \u9A8C","OPTICAL CHECK"],[-73,"06","\u6FC0 \u5149 \u523B \u7801","LASER MARKING"],[-82,"07","\u5C01 \u88C5 \u8D34 \u6807","PACKAGING"]];function Fr(i,e,t,n,s,r,o,a,l=Ve){let c=$(i,t,n,s,r);P(c,0,0,-.093,o+.15,a+.16,.17,Ge,.045),P(c,0,0,-.043,o+.049,a+.052,.076,ze,.026);for(let h of[-1,1]){P(c,h*(o*.5+.05),0,.001,.014,a*.91,.011,l),P(c,0,h*(a*.5+.04),.002,o*.61,.009,.009,ln);for(let u of[-1,1])be(c,h*(o*.5+.021),u*(a*.5+.021),.014,.012,.021,bt,12).rotation.x=fe/2}return c.updateWorldMatrix(!0,!1),e.push({world:c.matrixWorld.clone(),width:o,height:a}),c}function E2(i,e,t){for(let n of[-1,1]){P(i,1.51*n,1.65,e,.52,3.3,1.12,en,.11),P(i,1.5*n,1.65,e+.57,.316,3,.045,ct,.036),P(i,1.42*n,1.63,e+.6,.039,2.9,.024,t),P(i,1.52*n,.55,e,.6,.5,1.2,vt,.03);for(let s=0;s<5;s++)P(i,1.58*n,2.21+s*.08,e+.61,.1,.028,.024,ln);P(i,1.25*n,2.94,e,.43,.86,1,en,.035).rotation.z=n*.82}P(i,0,3.14,e,3.4,.61,1.09,en,.12),P(i,0,2.96,e+.53,2.4,.15,.12,vt,.035),P(i,0,2.969,e+.601,1.85,.048,.012,t),Lt(i,0,3.26,e+.556,1.27,.086,Ai)}function J0(i,e,t,n){let s=$(i,e,t,n,e<0?fe*.5:-fe*.5);be(s,0,0,-.2,1.12,.43,ze,48).rotation.x=fe*.5;for(let[o,a,l]of[[1.1,.16,en],[.91,.04,Ge],[1.03,.027,Ve]])Qe(s,0,0,0,o,a,l);let r=$(s,0,0,.01);for(let o=0;o<10;o++){let a=$(r);a.rotation.z=o*fe*.2,P(a,.49,.04,0,.72,.21,.023,vt,.01).rotation.set(.31,0,.29)}for(let o=1;o<=6;o++)Qe(s,0,0,.122,o*.143,.008,Ge);return be(s,0,0,.07,.23,.23,ln).rotation.x=fe/2,r}function Cd(i){let e=$(i),t=$(e);P(e,0,1,-.421,1.27,2.08,.06,9127535,.028);let n=new $t({color:14256557,emissive:5842497,metalness:.42,roughness:.33});for(let c of[-1,1]){P(e,.598*c,1,.061,.087,2.08,1.012,n,.023);for(let h of[-.308,.363,.49])P(e,c*.552,1,h,.018,1.966,.012,h===.363?tt:bt);for(let h of[.27,1.16,1.787])P(e,.543*c,h,.455,.034,.072,.184,bt,.009),P(e,.525*c,h,.467,.011,.021,.099,vn);P(t,.545*c,1,0,.118,2.052,.057,n,.008),P(t,.492*c,1,-.03,.012,1.935,.007,tt),P(t,.561*c,1,-.03,.009,1.935,.006,bt),P(e,0,1+c*.995,.061,1.25,.09,1.016,n,.015),P(t,0,1+c*.927,0,.984,.073,.034,n);for(let h of[.101,1.899]){let u=P(t,c*.429,h,-.004,.028,.188,.059,bt);u.rotation.z=c*(h>1?1:-1)*fe/4}}Lt(t,0,1,0,1.058,1.931,ms(16758222,.086));let s=wn(dn(512,960,(c,h,u)=>{let f=c.createLinearGradient(0,0,h,u*.21);for(let[d,p]of[[0,0],[.19,0],[.194,.11],[.242,.048],[.244,0],[.25,.08],[.266,.04],[.27,0],[.72,0],[.724,.063],[.91,0]])f.addColorStop(d,"rgba(255,235,251,"+p+")");c.fillStyle=f,c.fillRect(0,0,h,u);for(let d of[0,1]){c.save(),c.translate(h*d,0),c.scale(1-d*2,1);let p=c.createLinearGradient(0,0,62,0);p.addColorStop(0,"#ff97c987"),p.addColorStop(1,"#ffd5e300"),c.fillStyle=p,c.fillRect(0,0,62,u),c.fillStyle="#ffddedba";for(let x=0;x<60;x++)c.fillRect(16,41+x*15,x%5?5:17,1.6);c.restore()}}),!0);Lt(t,0,1,-.002,.984,1.867,s);let r=$(t,.329,1.254,-.006,fe);Ht(r,0,.041,0,.216,"DLF   /   "+xs,"SEALED   \xB7   1:1","#ffdeee","#43293f",83);for(let c of[-1,1])P(r,c*.111,.041,0,.004,.054,.001,tt);let o=Ht(t,0,.24,.017,1.07,"DLF\u2013"+xs+"    /    \u51B7\u73DE","DOLLIFY   \u2022   GLOSS     1:1","#faf5ff","#321f39"),a=wn(dn(970,168,(c,h,u)=>{c.fillStyle="#fff4ed",c.fillRect(0,0,h,u),c.fillStyle="#150d1a",zs(c,100,12,770,144)}));a.side=fn;let l=Lt(t,0,.445,.017,.773,.134,a);return{pack:e,lid:t,update(c,h=!0){e.visible=h&&c>691&&c<768,t.position.z=.564,o.visible=l.visible=r.visible=c>739}}}function j0(i,e,t){let n=$(i),s=$(n),r=dn(256,256,N=>{N.fillStyle="#101725",N.fillRect(0,0,256,256);for(let k=0;k<256;k+=32)N.fillStyle="#304055",N.fillRect(0,k,256,3),N.fillStyle="#0b101c",N.fillRect(0,k+4,256,2),N.fillStyle="#6a7990",N.fillRect(5,k+9,7,12),N.fillRect(244,k+9,7,12)});r.wrapT=Ui,r.repeat.y=88,P(s,0,.19,-43,1.94,.38,110,ze),Lt(s,0,.399,-43,1.74,110,new $t({map:r,metalness:.27,roughness:.45})).rotation.x=-fe/2;for(let N of[-1,1])P(s,N*.94,.366,-43,.116,.094,110,2514341),P(s,N*.93,.415,-43,.023,.013,110,Ge);let o=[];for(let N=0;N<22;N++){let k=8-N*5,z=$(n,0,0,k);o.push(z),P(z,0,-.092,0,10,.17,5,ct),P(z,0,4.93,0,10,.17,5,ze),P(z,0,4.68,0,9.86,.22,.23,vt);for(let V of[-1,1]){for(let Y=-2;Y<=2;Y++)P(z,2.98*V,-.035,Y,3.95,.07,.987,Pt(N<12?4545392:7438999,.23,.55)),P(z,V*1.315,.006,Y,.035,.01,.976,bt),P(z,V*1.46,.011,Y,.096,.013,.24,V===1?hn:Ve);if(V===-1&&k===-82){for(let Y of[-1,1])P(z,-4.47,1.465,1.718*Y,.32,2.984,1.576,ct);P(z,-4.47,3.89,0,.32,1.9,5,ct),P(z,-3.68,3.11,0,1.48,.24,5,ct),P(z,-2.21,4.28,0,.3,.044,3.87,vn);continue}P(z,V*4.58,2.34,0,.19,4.9,5,ct),P(z,V*4.4,2.42,0,.26,4.44,4.955,vt,.048);for(let Y of[1.02,2.91,4.18])P(z,V*4.218,Y,0,.088,.17,5,ct),P(z,V*4.157,Y,0,.059,.034,5,Y===2.91?Ve:bt);P(z,V*4.05,2.28,2.45,.37,4.64,.26,ct),P(z,V*3.7,3.1,0,1.45,.22,5,ct);for(let Y of[3.48,3.88])be(z,V*3,Y,0,.026,5,bt,8).rotation.x=fe*.5;for(let Y of[-2.45,-1.22,0,1.21])P(z,V*3,3.536,Y,.055,.81,.07,bt),P(z,V*2.945,3.44,Y,.03,.21,.09,Ge);P(z,V*2.21,4.37,0,.43,.155,4.29,vt,.046),P(z,V*2.21,4.28,0,.3,.044,3.87,vn),P(z,V*1.235,4.328,0,.055,.034,5,N%4<2?Ve:tt);for(let Y=0;Y<3;Y++)be(z,V*(.19+Y*.34),4.445,0,.11,5,Y===2?bt:Ge,12).rotation.x=fe/2;P(z,V*1.079,.26,2.43,.16,.32,.66,vt,.03),P(z,V*1.165,.26,2.43,.018,.04,.46,hn);for(let Y=0;Y<8;Y++)P(z,V*4.14,.47+Y*.05,0,.112,.027,3.9,ze)}Dt(z,-1.98,4.23,0,11987455,4.2,1.27,.29),Mt(z)}for(let N of[-2,-16,-30,-42,-61,-76,-88])E2(s,N,N===-16||N===-76?tt:Ve);for(let[N,k,z,V]of Z0){let Y=k==="02"||k==="06"?tt:Ve;be(s,0,.2,N,1.68,.4,2246269,56),be(s,0,.416,N,1.57,.05,ct,56),Qe(s,0,.447,N,1.51,.014,Y,!0),Qe(s,0,.447,N,1.25,.016,Ge,!0);for(let te=0;te<48;te++){let we=$(s,0,.45,N,te*fe/24);P(we,0,0,1.37,.018,.009,te%4?.08:.175,te%4?ln:Y)}let W=$(s,-3.4,0,N,fe/2);if(N!==-82){P(W,0,1.5,0,4.35,2.98,.41,ze,.15);for(let te of[-1,1]){Ht(W,te*1.387,2.49,.219,.827,"DLF    /    "+k,V,"#adcbd9","#152133",75);for(let we=0;we<9;we++)P(W,te*1.425,.496+we*.184,.219,.738,.071,.057,vt);P(W,te*.903,1.51,.232,.022,2.363,.025,Y)}P(W,0,1.522,.178,1.674,2.497,.082,ct,.04);for(let te=0;te<4;te++)P(W,0,2.712-te*.063,.232,1.27,.016,.04,vt)}for(let te of[-1,1])P(W,te*1.988,1.41,.21,.043,2.39,.06,Y),P(s,te*1.848,1.74,N-1.54,.18,3.49,.23,Ge,.028),P(s,te*1.85,.915,N-1.41,.082,1.59,.056,Y);let ie=$(s,0,3.56,N-1.6);P(ie,0,0,0,4,.72,.22,ze,.047),Ht(ie,0,0,.117,2.75,k+"   /   "+z,V);for(let te of[-1,1])P(ie,te*1.704,.66,0,.066,1.28,.1,Ge);let ae=$(s,2.456,0,N,-fe/2);Fr(ae,e,0,1.642,0,0,2.044,2.426,Y);for(let te of[-1,1]){let we=te*1.649;P(ae,we,1.58,-.125,1.091,2.62,.193,ct,.04);for(let qe=0;qe<8;qe++)P(ae,we,.658+qe*.091,-.017,.873,.036,.024,vt);Ht(ae,we,2.51,-.01,1.013,"UNIT    /    "+k,"ONLINE   \xB7   "+V),Lt(ae,we,1.734,-.014,.76,.093,Ai),P(ae,we,1.496,-.014,.76,.013,.022,Y)}}let a=K0(n,s,Z0);Mt(s);let l=[J0(n,-1.93,1.47,-36),J0(n,1.91,1.47,-38.92)],c=$(n,0,-1.64,-49),h=ms(787993,.8);h.metalness=0,h.roughness=.123,be(c,0,0,0,1.27,1.72,h,64);let u=[];for(let N=0;N<5;N++)u.push(Qe(c,0,.862,0,.375+N*.2,.004,Pt(7236498,.27,.18),!0));Qe(c,0,.85,0,1.267,.056,Ge,!0);let f=$(n),d=ms(7440035,.022);for(let N of[-1,1]){P(f,N*1.3,1.49,-49,.08,2.18,2.27,d);for(let k=0;k<2;k++){let z=-48-k*2;be(f,N*1.31,1.48,z,.062,2.23,Ge),be(f,N*1.31,1.47,z+.07,.017,2.13,di)}}let p=$(n,0,1.52,-23);p.rotation.y=.73;for(let N of[-1,1]){be(p,N*1.23,1.241,0,.046,1.23,Ge),be(p,N*1.23,1.957,0,.083,1.347,ct),be(p,N*1.23,1.31,0,.094,.072,Ve),P(p,N*1.23,0,0,.13,1.67,.39,ln,.048);for(let k=-.6;k<=.61;k+=.3)be(p,N*1.13,k,0,.068,.21,bt,12).rotation.z=fe/2,be(p,N*1.02,k,0,.04,.044,Ve,12).rotation.z=fe/2}let x=zn(p,780,[1,1,1],16772840,.052),g=x.geometry.attributes.position,m=g.array.slice();g.setUsage(oc),x.frustumCulled=!1;function v(N,k){let z=U(N,426.9,428)*(1-U(N,446.5,447.4)),V=.58+uc(Yh(N));if(p.position.y=1.52+z*(Math.max(1.19,Math.min(1.71,V))-1.52),p.rotation.y=.93+.196*z*Math.sin(N*.94),x.visible=z>.001,!x.visible)return;x.material.opacity=.39*z;let Y=V-p.position.y;for(let W=0;W<g.count;W++){let ie=m[3*W],ae=(k*(1.82+ie*.48)+m[3*W+1]+1)%1,te=.3*Math.max(-2,Math.min(2,Math.round(Y/.3+(W*7%41/40-.5)*1.48))),we=.021+.295*ae,qe=te+(Y-te)*ae+.044*ae*(1-ae)+ie*we;g.setXYZ(W,(W%2?1:-1)*(.996-ae*.91),qe,m[3*W+2]*we)}g.needsUpdate=!0}let _=$(n),y=new Bt({color:16720964,transparent:!0,opacity:.81,blending:Jn});for(let N=0;N<13;N++)P(_,0,.59+N*.143,0,1.43,.009,.01,y);for(let N=-3;N<=3;N++)P(_,N*.23,1.44,0,.01,1.81,.01,y);Mt(_);let b=$(n);P(b,0,0,0,1.28,.007,1.28,new Bt({color:16732782,transparent:!0,opacity:.09,blending:Jn,depthWrite:!1})),P(b,.493,0,0,.012,.012,1.28,y),Dt(b,.493,0,0,16723542,1.48,.127,.48);let w=Cd(n),E=q0(n,w);for(let N of[b,_])N.traverse(k=>{k.isMesh&&k.layers.set(1)});let R=$(n);P(R,0,.062,0,.78,.12,.756,en,.022),P(R,0,.11,0,.805,.025,.764,Ge,.006);for(let N=0;N<4;N++)Ht($(R,0,0,0,N*fe/2),0,.052,.381,.389,"D L F   /   9 5 7 4","","#203340","#c6d5df",82);gs(R,0,.128,0,.78,.68);let S=Vh(t,2);n.add(S.model);let M=$(n);P(M,0,0,0,.754,.142,.754,en,.03);let D=[Kt(n,-1.8,2.85,0,6015743,5,5),Kt(n,1.9,2.37,0,fi,4,5)],F=zn(n,320,[4.2,3.39,12],wi,.064);return{root:n,turn(N){w.pack.rotation.y=N,R.rotation.y=N,_.rotation.y=N},update(N,k,z,V){a(N,k,z);let Y=V?-7.8:z0(N),W=V?-10.5:Y;for(let ae of o)ae.visible=Math.abs(ae.position.z-W)<(V?18:30);r.offset.y=-Y*.8,R.position.set(0,.455,Y);for(let[ae,te]of D.entries())te.position.z=Y+(V?ae?-1:.85:-1);D[0].color.set(N>553&&N<590?10268671:6015743),l.forEach(ae=>{ae.rotation.z=k*(z.fan*.139+.3)}),v(N,k),c.position.y=Wh(N)-.86,d.opacity=.016+.08*(U(N,560,567)-U(N,571,578));for(let[ae,te]of u.entries())te.scale.setScalar(.988+.027*Math.sin(k*2.68-ae*.97)),te.position.y=.863+.0021*Math.cos(k*2.68-ae*.97);_.visible=N>655.03&&N<670,_.position.set(.46+.118*Math.sin((N-655)*1.56),0,-67),b.visible=N>327&&N<352||_.visible,b.position.set(0,_.visible?.63+1.585*(.5+.5*Math.sin(N*1.64)):qh(N),Y),E(N,Y),S.model.visible=M.visible=!V&&(N<320||N>=380&&N<416||N>625&&N<651);let ie=N<320?2.7+U(N,294,320)*14:3+U(N,400,418)*8;return S.model.position.set(0,.56,Y-ie),S.model.rotation.y=fe,S.pose(k,{metal:N<320?1:0,freeze:1,gloss:1}),M.position.set(0,.485,Y-ie),F.position.set(0,1.38+.31*Math.sin(k*.5),Y-2),F.rotation.z=k*.06,Y}}}var R2=[["\u88C5\u5907",[["visor","\u6D17\u8111\u76EE\u955C \xB7 \u5E26\u53E3\u90E8\u88C5\u7F6E","M2 5q10-3 20 0v5q-1 4-6 3l-4-2-4 2q-5 1-6-3z M6 8h6m2 0h4 M3 12q1 5 6 6m6 0q5-1 6-6 M9 18a3 3 0 1 0 6 0a3 3 0 1 0-6 0"],["visor","\u6D17\u8111\u76EE\u955C \xB7 \u65E0\u53E3\u90E8\u88C5\u7F6E","M2 7q10-3 20 0v6q-1 5-6 3l-4-2-4 2q-5 2-6-3z M6 10h6m2 0h4","Open"],["collar","\u6807\u8BC6\u9879\u5708","M3 6q9 4 18 0v6q-9 4-18 0z M12 14v2 M9 18a3 3 0 1 0 6 0a3 3 0 1 0-6 0"]]],["\u5934\u9970",[["ears","\u62DF\u771F\u732B\u8033","M3 19 4 4l6 6h4l6-6 1 15 M7 14l-1-4 3 3m6 0 3-3-1 4","cat"],["ears","\u72AC\u8033","M8 8q4-3 8 0M9 6Q6 2 3 10t2 10q3-1 4-14zm6 0q3-4 6 4t-2 10q-3-1-4-14z","dog"],["ears","\u72D0\u8033","M4 19Q0 12 3 2l8 10h2l8-10q3 10-1 17M7 16l-2-6m12 6 2-6","fox"],["flower","\u7D2B\u6676\u5934\u82B1","M12 10Q6 3 12 1Q18 3 12 10 M14 11Q19 3 23 9Q22 15 14 11 M13 14Q23 15 18 22Q12 22 13 14 M11 14Q12 22 6 22Q1 15 11 14 M10 11Q2 15 1 9Q5 3 10 11 M10 12a2 2 0 1 0 4 0a2 2 0 1 0-4 0"]]],["\u5C3E\u9970",[["tail","\u732B\u5C3E\u5DF4","M4 18Q18 22 16 10Q14 1 20 3M4 21Q22 25 19 10L19 7Q22 7 20 3","cat"],["tail","\u72D7\u5C3E\u5DF4","M3 17q6 1 8-8t9-5q5 7-2 10-4 0-2-5Q12 23 3 20Z","dog"],["tail","\u72D0\u72F8\u5C3E\u5DF4","M3 20Q2 9 11 8Q19 7 21 2Q23 19 3 20ZM13 8l-2 4 4-1-1 4 4-1","fox"]]]],Zh=Math.PI/2,Ko=i=>Math.atan2(Math.sin(i),Math.cos(i));function $0(i,e,t,n){let s=Array.from(i("fitViews").children);new ResizeObserver(()=>{i("fitting").hidden||i("hud").style.setProperty("--kit-size",i("fitting").offsetHeight+"px")}).observe(i("fitting"));function o(d,p,x=0){d.kitAngle=Ko(p),d.kitFrame=x,d.kitClose=!!x}function a(d){let p=e(),x=+d.dataset.frame||0;p.waiting?.[1]==="fitting"&&(o(p,x===3?Math.PI+.46:x?0:Zh*Number(d.dataset.turn),x),t(),u(p))}for(let d of s)d.onclick=()=>{d.blur(),a(d)};let l=[],c=(d,[p,,,x])=>p==="visor"?!!d.keepVisor&&!!d.visorOpen==!!x:x?d.kit[p]===x:!!d.kit[p];function h(d){let p=e();if(p.waiting?.[1]!=="fitting")return;let[x,,,g]=d;x==="visor"?(p.keepVisor=!c(p,d),p.visorOpen=p.keepVisor&&g==="Open"):x==="detail"?o(p,p.kitAngle||0,p.kitClose?0:1):x==="reset"?(p.keepVisor=!1,p.visorOpen=!1,o(p,0),p.kit={collar:!1,flower:!1,ears:"",tail:""}):p.kit[x]=g?c(p,d)?"":g:!p.kit[x],x==="tail"?o(p,0):x==="collar"?o(p,0,2):(x==="ears"||x==="visor"||x==="flower")&&o(p,0,1),t(),u(p)}function u(d){for(let p of s){let x=d.kitFrame||(d.kitClose?1:0),g=x?+p.dataset.frame===x:Math.abs(Ko((d.kitAngle||0)-Zh*Number(p.dataset.turn)))<.09;p.setAttribute("aria-pressed",String(g))}i("detail").textContent=d.kitClose?"\u5168\u8EAB":"\u8FD1\u770B";for(let[p,x]of l)p.setAttribute("aria-pressed",String(c(d,x)))}for(let[d,p]of R2){let x=document.createElement("div");x.dataset.group=d;for(let g of p){let[m,v,_,y]=g,b=document.createElement("button");b.dataset.part=m+(y||"");let w=m==="visor"?y?"X":"1":String(l.length);b.dataset.shortcut=w,b.title=v+" ("+w+")",b.setAttribute("aria-label",v),b.setAttribute("aria-keyshortcuts",w);let E=m==="visor"?"\u6D17\u8111\u76EE\u955C<small>"+v.split(" \xB7 ")[1]+"</small>":v;b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+_+'"/></svg><span>'+E+"</span>",b.onclick=()=>{b.blur(),h(g)},l.push([b,g]),x.append(b)}i("kitOptions").append(x)}i("detail").onclick=()=>{i("detail").blur(),h(["detail"])},i("removeAll").onclick=()=>{i("removeAll").blur(),h(["reset"])};let f;return{draw(d){d&&(i("fitting").hidden||f!==e())&&u(f=e()),d||(f=null),i("fitting").hidden=i("fitViews").hidden=!d},spin(d){let p=e();p.waiting?.[1]==="fitting"&&(p.kitAngle=Ko((p.kitAngle||0)+d),n(),u(p))},key(d){let p=d==="KeyX"?"X":/^Digit([1-9])$/.exec(d)?.[1];if(["KeyA","KeyD","ArrowLeft","ArrowRight","KeyR"].includes(d)){let x=e(),g=d==="KeyA"||d==="ArrowLeft"?-1:1;o(x,d==="KeyR"?0:Zh*(Math.round((x.kitAngle||0)/Zh)+g),d==="KeyR"?0:x.kitFrame||0),t(),u(x)}else if(p)h(l.find(([x])=>x.dataset.shortcut===p)[1]);else if(d==="KeyQ")h(["detail"]);else if(d==="Digit0")h(["reset"]);else return!1;return!0}}}var Or=I,ys=Pt(15645300,.71,.23),Pd=Pt(2560814,.23,.37),C2=new $t({vertexColors:!0,roughness:.8,side:on}),eg=3547711,tg=16772319,I2=14842166,P2=10311994,_c=Pt(2695487,.64,.29),Id=Pt(9537461,.66,.23),Q0=Pt(8735382,.41,.3),Hs=(i,e,t)=>new He(i).lerp(new He(e),t),jh=i=>Math.pow(Math.max(0,Math.sin(i*fe)),.55),Ld=i=>new ss(i.map(e=>new Or(...e))),Vs=(i,e,t,n,s=!1)=>Qt(i,new ut(new Mr(new ss(e.map(r=>new Or(...r)),s),40,t,8,s),n));function vc(i,e,t,n,s,{cup:r=0,rings:o=24,sides:a=28}={}){let l=Ld(e),c=[],h=[],u=[],{tangents:f}=l.computeFrenetFrames(o,!1);for(let p=0;p<=o;p++){let x=p/o,g=l.getPointAt(x),m=f[p],v=new Or(m.y,-m.x,0).normalize(),_=new Or().crossVectors(v,m).normalize();for(let y=0;y<a;y++){let b=y*2*fe/a,w=Math.cos(b),E=Math.sin(b),R=r*Math.max(0,E)**5,S=g.clone().addScaledVector(v,t(x)*w).addScaledVector(_,n(x)*(E-R)),M=new He(s(x,b)).multiplyScalar(.84+.13*E+.06*Math.cos(3*b+x*.7));if(c.push(...S.toArray()),h.push(...M.toArray()),!p)continue;let D=(p-1)*a+y,F=(p-1)*a+(y+1)%a;u.push(D,D+a,F,F,D+a,F+a)}}let d=new Ct;return d.setAttribute("position",new ft(c,3)),d.setAttribute("color",new ft(h,3)),d.setIndex(u),d.computeVertexNormals(),Qt(i,new ut(d,C2))}function Zo(i,e,t,n,s,r){return vc(i,e,o=>t*jh(o)*(1.3-.83*o),o=>n*jh(o)*(1.2-.68*o),o=>Hs(s,r,o),{rings:11,sides:10})}function L2(i,e){let t=e?.21:.156,n=$(i,e?.08:.082,1.567,.008,-.19);n.rotation.z=e?-.255:-.219;let s=[[0,-.022,-.019],[.002,.045,.009],[.011,t*.61,.011],[.024,t*.88,-.001],[.031,t,-.015]],r=h=>(e?.063:.065)*Math.pow(1-h,.81)*(.75+.62*Math.sin(fe*h**.71)),o=e?I2:eg;vc(n,s,r,h=>r(h)*.67,(h,u)=>e&&h>.764+.032*Math.cos(5*u)?Hs(5383222,2365226,h):h>.92?e?2626345:2430761:Hs(e?9973544:2364975,e?16755279:6111591,.4+.28*Math.sin(u)+.22*h),{cup:.62,rings:34,sides:36});let l=[[0,.013,.022],[.004,.048,.032],[.013,t*.56,.031],[.026,t*.885,.005]],c=h=>.047*(1-h)**.92*(.87+.32*Math.sin(h*fe));vc(n,l,c,h=>c(h)*.324,(h,u)=>Hs(9452128,e?16765876:16759509,.35+.62*Math.pow(Math.cos(u),2)+.13*h),{cup:.73});for(let h of[-1,1])Zo(n,[[h*.034,.012,.015],[h*.046,.052,.037],[.007+h*.027,t*.58,.031],[.026,t*.888,.002]],.009,.008,o,e?16764050:9855367),Zo(n,[[h*.037,.048,.007],[h*.053,.021,.023],[h*.062,-.002,.013]],.014,.013,o,e?16768929:6046310);for(let h=-2;h<=2;h++){let u=h*.014;Zo(n,[[u*.6,-.008,.012],[u,.025,.041],[u*.82+.008,.044,.046],[u*1.17+.007,t*(.52-.105*Math.abs(h))+.006*(h%2),.037]],.021,.01,e?16759690:13209004,tg)}}function D2(i){vc(i,[[.065,1.583,-.011],[.112,1.608,.006],[.151,1.57,.033],[.157,1.494,.061],[.177,1.437,.045],[.167,1.406,.024]],n=>.049*jh(n)*(.88+.16*n+.18*Math.sin(n*fe*3)),n=>.032*jh(n),(n,s)=>n>.765+.035*Math.sin(4*s)?5056832:Hs(16100709,P2,.12+.94*n),{rings:36});for(let n=-1;n<=1;n++){let s=n*.023;Zo(i,[[.143+s,1.56,.04],[.156+s,1.519,.083],[.168+s,1.472,.077],[.176+s*.82,1.411+.014*Math.abs(n),.043]],.023,.012,n===0?14258520:11102275,5318459)}Zo(i,[[.144,1.494,.057],[.147,1.443,.06],[.151,1.423,.035]],.012,.01,15110241,16768690),Vs(i,[[.154,1.59,.058],[.14,1.575,.074],[.147,1.565,.073]],.002,ys),P(i,.139,1.574,.075,.009,.009,.004,ys,.001).rotation.z=fe/4}function Jh(i,e,t,n,s,r){let o=new To(e.map(([l,c])=>new ge(l,c))),a=new Wa(o,{depth:n,bevelThickness:r,bevelSize:r,bevelSegments:3});return Qt(i,new ut(a,s),0,0,t)}function N2(i,e){let t=$(i,.091,1.592,.016,-.19);t.rotation.z=-.16;let n=[[-.058,.019],[-.051,.044],[.014,.123],[.025,.129],[.033,.124],[.059,.045],[.059,.014],[.045,.004],[-.044,.005]],s=(o,a)=>n.map(([l,c])=>[l*o,.052+(c-.052)*o,a]);Jh(t,n,-.022,.036,_c,.004),Jh(t,s(.88),.016,.003,Id,.0017),Jh(t,s(.77),.021,.003,Pd,.001),Vs(t,s(.861,.024),.0038,tt,!0),Vs(t,s(.94,-.021),.002,Ve,!0),P(t,.002,.01,.001,.136,.026,.059,_c,.008),P(t,-.004,.009,.031,.076,.006,.002,Ve);for(let o of[-1,1])be(t,o*.052,.009,.032,.006,.006,Id,12).rotation.x=fe/2,P(t,o*.052,.009,.035,.006,.001,.001,Pd);for(let o=-3;o<=3;o++){let a=P(t,.007+o*.008,.044,.026,.004,.02,.003,o%2?tt:Ve);e.push({bar:a,j:o})}let r=$(i,.129,1.536,.017,1.05);be(r,0,0,0,.038,.03,_c,24).rotation.x=fe/2,Qe(r,0,0,.017,.031,.004,Id),Qe(r,0,0,.021,.021,.0025,tt),P(r,0,0,.022,.019,.019,.004,Ve,.001).rotation.z=fe/4,Vs(i,[[.124,1.54,.012],[.129,1.58,.026],[.109,1.608,.02]],.011,_c),Vs(i,[[.124,1.54,.023],[.129,1.58,.037],[.109,1.608,.031]],.0018,Ve)}function U2(i,e,t){let n=$(i);if(e==="neon"){let s=[[-.126,1.557,.019],[-.095,1.625,.004],[0,1.658,-.007],[.095,1.625,.004],[.126,1.557,.019]];Vs(n,s,.009,_c),Vs(n,s.map(([r,o,a])=>[r,o+.008,a]),.0025,Ve)}for(let s of[-1,1]){let r=$(n);r.scale.x=s,e==="neon"?N2(r,t):e==="dog"?D2(r):L2(r,e==="fox")}return n}function F2(i,e){let t=e==="fox",n=e==="cat",s=n?[[0,0,0],[-.029,-.078,-.104],[-.174,-.227,-.158],[-.372,-.25,-.167],[-.46,-.075,-.143],[-.412,.17,-.098],[-.338,.202,-.087],[-.3,.177,-.092]]:t?[[0,0,0],[-.07,-.127,-.107],[-.248,-.181,-.152],[-.386,-.093,-.171],[-.415,.118,-.14],[-.39,.285,-.08],[-.312,.393,-.04]]:[[0,0,0],[-.061,-.069,-.104],[-.226,-.093,-.153],[-.371,-.012,-.132],[-.392,.143,-.094],[-.294,.217,-.057],[-.227,.142,-.056],[-.28,.086,-.05]];s.unshift([0,.011,.098]);let r=c=>n?.024*(.92+.16*c)*Math.min(1,Math.sqrt((1-c)*26)):t?.026*(1-c)+.117*Math.sin(c*fe)**.93:.023*(1-c)+.057*Math.sin(c*fe)**.51,o=(c,h)=>c>(t?.715:n?.902:.846)+.026*Math.sin(h*5+3*c)?Hs(16764591,tg,.65+.32*Math.cos(4*h)):n?c>.58&&Math.cos(c*78)>.57?10449306:Hs(eg,6439784,c):Hs(t?11744805:6566711,t?16752955:14058575,.58+.28*Math.sin(h*3+c*8)+.1*Math.sin(h));if(vc(i,s,r,c=>r(c)*.89,o,{rings:78,sides:34}),n){let c=Ld(s);for(let h of[.795,.819]){let u=Qe(i,0,0,0,.025,.0028,ys);u.position.copy(c.getPointAt(h)),u.quaternion.setFromUnitVectors(new Or(0,0,1),c.getTangentAt(h))}return}let a=Ld(s),l=t?11:8;for(let c of t?[.24,.41,.552,.72]:[.23,.45,.64])for(let h=0;h<l;h++){let u=2*fe*(h/l+c*1.57),f=t?.046:.024,d=(g,m)=>{let v=a.getTangentAt(g),_=new Or(v.y,-v.x,0).normalize(),y=new Or().crossVectors(_,v).normalize();return a.getPointAt(g).addScaledVector(_,Math.cos(u)*(r(g)+m)).addScaledVector(y,Math.sin(u)*(.89*r(g)+m)).toArray()},p=Math.min(.998,c+(t?.214:.186)+.038*Math.sin(h*5.35)),x=c>.7||!t&&c>.6;Zo(i,[d(c,-f*.6),d(c+.075,-f*.25),d(p-.046,f*.15),d(p,f*.44)],f,f*.47,x?16768708:o(c,u),x?16776171:o(p-.05,u+.36))}}function O2(i){let e=$(i,0,1.331,.007),t=be(e,0,0,0,.054,.029,Pd,64);t.scale.z=.049;for(let o of[-.014,.014]){let a=Qe(e,0,o,0,.054,.00185,ys,!0);a.scale.y=.91}for(let o=-5;o<=5;o++){let a=o*.31;P(e,.054*Math.sin(a),0,.049*Math.cos(a),.006,.006,.003,o%2?ys:Q0,9e-4,a).rotation.z=fe/4}let n=$(e,0,0,.052);P(n,0,0,0,.024,.024,.007,ys,.002).rotation.z=fe/4,Qt(n,new ut(new _r(.014),Q0),0,0,.005);for(let o of[-1,1])Vs(e,[[o*.043,-.006,.032],[o*.041,-.022,.049],[o*.029,-.029,.059]],.00155,ys),Qe(e,o*.029,-.029,.06,.005,.0015,ys);let s=$(e,0,-.039,.062);s.rotation.x=-.116,Jh(s,[[-.04,.011],[-.036,.015],[.036,.015],[.04,.011],[.04,-.01],[0,-.019],[-.04,-.01]],-.004,.005,ys,.001);let r=dn(512,146,(o,a,l)=>{o.fillStyle="#271333",o.fillRect(0,0,a,l),o.strokeStyle="#cd93bd",o.lineWidth=4,o.strokeRect(6,6,a-12,l-12),o.fillStyle="#ffeab0",o.textAlign="center",o.font="bold 86px Consolas,monospace",o.fillText("DLF-9574",a/2,103)});return Lt(s,0,.001,.0023,.076,.022,wn(r)),Mt(e),{g:e,map:r}}function ng(i){let e=$(i.joint.Head,0,-1.352,-.01),t=$(i.joint.Spine,0,-1.026,0),n=$(i.joint.Hips,0,.05,-.112),s=$(n),r=[],o=O2(t),a=["cat","dog","fox","neon"].map(c=>[c,U2(e,c,r)]),l=["cat","dog","fox"].map(c=>{let h=$(s);return F2(h,c),[c,h]});for(let c of[e,t,n])c.traverse(h=>{h.isMesh&&h.layers.set(1)});return(c,h,u,f,d)=>{let p=!!c&&h>=707;if(i.joint.Lily.visible=!p||c.flower!==!1,e.visible=p&&!!c.ears,t.visible=p&&!!c.collar,n.visible=p&&!!c.tail,!p)return;o.map.repeat.x=d?1:-1,o.map.offset.x=d?0:1;let x=f||h>725&&h<911,g=U(h,726,731)*(1-U(h,908,911));for(let[m,v]of a)v.visible=c.ears===m;for(let[m,v]of l)v.visible=c.tail===m;for(let{bar:m,j:v}of r){let _=(.033+.004*v-.003*Math.abs(v))*(f?.8:.68+.31*Math.cos(5.7*u+.84*v));m.scale.y=_,m.position.y=.036+_/2}s.rotation.z=x?0:.048*Math.sin((c.tail==="dog"?3.4:1.75)*u),s.rotation.y=x?0:.088*Math.sin(1.57*u),s.scale.set(1-.062*g,1,1-.13*g)}}function Dd(i,e,t){let n=$(i,e,0,t,fe);be(n,0,.138,0,.23,.27,vt),Qe(n,0,.243,0,.22,.015,Ve,!0),P(n,0,.309,-.07,.75,.174,.512,en,.076),P(n,0,.383,0,.497,.088,.512,ct,.044),P(n,0,.376,.255,.42,.007,.003,Ge),P(n,0,.863,-.25,.67,1.06,.181,en,.067),P(n,0,.896,-.195,.539,.928,.16,ze,.071);for(let s of[-1,1])P(n,s*.338,.471,.025,.101,.465,.686,en,.044),P(n,s*.246,.417,.014,.072,.066,.421,ze,.031),P(n,s*.338,.704,.069,.091,.026,.522,Ge,.009),P(n,s*.278,.998,-.122,.011,.67,.019,Ve);gs(n,0,.008,0,1.95,1.47)}function ig(i,e){let t=$(i),n=$(t);Xo(n,10,12,-.24,1,Pt(3163484,.42,.25)),P(n,0,3.71,0,10,.18,12,ze);for(let l of[-1,1]){P(n,l*4.91,1.8,0,.256,3.59,12,vt);for(let c of[-5,-3,-1,1,3,5])P(n,l*4.738,1.793,c,.1,3.42,1.955,ct),P(n,l*4.66,1.534,c-1,.056,2.889,.026,l<0?tt:Ve);for(let c of[1,3,5])P(n,l*1.98,3.49,c,2.88,.19,.3,Ge,.04),P(n,l*1.98,3.38,c,2.63,.025,.21,vn);P(n,l*.73,.012,2.786,.026,.009,5.47,Ve),P(n,l*4.61,.14,0,.14,.263,11,Ge)}P(n,0,1.76,5.23,9.89,3.6,.113,vt),P(n,0,1.76,-5.336,9.89,3.6,.121,vt),P(n,0,3.2,.005,9.88,.8,.45,ze),Ht(n,0,3.21,.234,2.957,"\u4EBA \u5076 \u7F8E \u5BB9 \u5B9E \u9A8C \u5BA4","D O L L I F Y    /    B E A U T Y    L A B");for(let l=-1;l<=1;l++){let c=l*3.14,h=$(n,c,0,0);for(let u of[-1,1])P(h,u*1.417,1.42,-2.5,.196,2.91,5.33,ct),P(h,u*1.398,1.396,.168,.191,2.847,.15,Ge,.036),P(h,u*1.398,1.387,.252,.037,2.47,.029,l?tt:Ve);if(P(h,0,2.77,-2.46,3.01,.16,5.06,ze),P(h,0,2.675,-1.96,.17,.03,3.37,vn),P(h,0,1.38,-4.71,2.835,2.76,.18,ze),l||(Fr(h,e,0,1.248,-3.64,0,2.208,2.238),P(h,0,1.383,-4.18,2.66,2.76,.86,vt)),Dd(h,0,-1.681),P(h,0,2.461,.063,1.22,.289,.129,ze,.035),Ht(h,0,2.46,.135,1.086,"0"+(l+2)+"  /  "+(l?"\u4F7F\u7528\u4E2D":"\u7A7A   \u4F4D"),l?"OCCUPIED":"AVAILABLE",l?"#ff82ad":"#73fcff","#101626",57),l){let u=ms(2767699,.72);P(h,0,1.26,.007,2.596,2.54,.052,u);for(let f=-4;f<5;f++)P(h,.27*f,1.19,.045,.01,2.36,.017,vt)}else Qe(h,0,.015,-1.68,.708,.012,Ve,!0),P(h,.644,.599,-1.58,.157,1.166,.17,ct,.04),P(h,.644,1.144,-1.58,.277,.212,.23,ze,.029),be(h,.644,1.146,-1.452,.068,.035,tt).rotation.x=fe/2,Dt(h,.644,1.146,-1.406,fi,.76,.67,.65)}for(let l=0;l<3;l++)for(let c of[-1,1])P(n,.119*c,.014,.36+l*.477,.304,.014,.064,Ve,0,.54*c);let s=$(n,3.942,0,2.42,-fe/2);P(s,0,.469,0,2.23,.94,1.027,ct,.044),P(s,0,.957,0,2.36,.102,1.11,ln,.026),P(s,0,.868,.531,2.12,.025,.026,tt),P(s,0,1.343,0,.08,.71,.12,Ge),P(s,0,1.58,0,1.24,.74,.16,ze,.046),Ht(s,0,1.68,.083,1.068,"\u4ECA\u65E5\u5DF2\u6253\u5361","CHECKED IN  \u2022  2 PT"),Ht(s,0,1.421,.083,.94,"\u5019\u8865\u5165\u804C   /   0 of 6","#   STAFF   ID    019","#ffc3d9");let r=$(n,-4.635,1.738,2.75,fe/2);P(r,0,0,-.04,3.32,1.35,.08,ze,.033),Ht(r,0,0,.009,2.85,"DOLLIFY    /    02","BEAUTY LAB    \xB7    RECEPTION","#f3e6dd","#101926");for(let l of[-.57,.57])P(r,0,l,.006,3.14,.012,.012,tt);let o=Y0(t,n);Mt(n);let a=zn(t,370,[2.98,2.72,3.33],16755920,.386);return a.position.set(0,1.22,-2.718),Kt(t,1.03,2.17,-1.547,wi,3.75,4.28),Kt(t,-2.306,2.23,1.316,fi,4.87,4.47),{root:t,update(l,c){o(l,c),a.visible=l>57&&l<176,a.rotation.y=.11*c,a.material.opacity=.313*U(l,57,66)*(1-U(l,167,177))}}}function sg(i){let e=$(i),t=$(e);Xo(t,10,10,0,1,ct),P(t,0,3,0,10,.2,10,ze);for(let c=0;c<8;c++){let h=$(t,0,0,0,c*fe/4);P(h,0,1.5,-3.28,2.769,3.06,.217,Wo),P(h,0,1.587,-3.086,2.472,1.694,.269,vt,.069),P(h,0,1.593,-2.91,2.217,1.445,.108,ct,.024),Lt(h,0,2.283,-2.847,2.18,.078,Ai);for(let u of[-1,1])P(h,u*1.058,1.556,-2.843,.021,1.257,.021,Ve),be(h,u*1.19,1.47,-2.65,.076,3.027,Ge);for(let u=0;u<8;u++)P(h,0,1.043+u*.142,-2.795,1.906,.037,.066,ze);P(h,0,1.55,-2.69,.222,2.7,.19,vt),Ht(h,0,2.27,-2.61,1.42,c?"WASH    /    0"+c:"\u6E05 \u6D17 \u5DE5 \u5E8F","A.M.A.S.    DECONTAMINATION"),P(h,0,.63,-2.285,2.571,.08,.108,bt,.038),P(h,0,2.72,-2.77,1.426,.064,.123,vn),Dt(h,0,2.68,-2.67,wi,2.18,.78,.33),P(h,0,1.42,-1.246,1.006,2.963,.026,ms(2719381,.058)),be(h,.515,1.431,-1.236,.02,2.88,ln,10)}Mt(t);let n=$(e);for(let[c,h]of[[1,vt],[.932,Ve],[1.14,Ge]])Qe(n,0,0,0,c,c===1?.076:.02,h,!0);for(let c=0;c<16;c++)P($(n,0,0,0,c*fe/8),0,0,.887,.237,.059,.11,c%4?Ve:tt);let s=be(e,0,0,0,1.23,2.67,ms(2387603,.36),44),r=$(e);for(let c=0;c<5;c++)Qe(r,0,0,0,.19+.241*c,.004,ms(10087935,.42),!0);let o=Kt(e,.773,.22,-.52,5492735,2,2.79),a=zn(r,220,[1.71,.047,1.71],10089471,.073),l=zn(e,388,[1.78,2.65,1.78],wi,.057);return Kt(e,-.7,2.291,-.96,wi,3.194,3.28),Kt(e,.5,.413,1.5,fi,1.45,3.13),{root:e,update(c,h){let u=U(c,190,203)-U(c,234,252);s.position.y=-1.34+2.33*u+.015*Math.sin(3*h),l.visible=u>.04,r.visible=u>.02,r.position.y=s.position.y+1.344,r.scale.setScalar(.965+.048*Math.sin(h*3.5)),a.rotation.y=h*.42,o.position.y=n.position.y,o.intensity=1.37+u*2.4,l.position.y=s.position.y+h%2*.388,l.rotation.y=h*.22,n.rotation.y=h*.8,n.position.y=2.72-U(c,188,194)*(.41+1.832*(.5-.5*Math.cos(h*1.49)))*(1-U(c,235,253))}}}function rg(i){let e=$(i),t=$(e);Xo(t,8,12,0,2,Wo);for(let c of[-1,1]){P(t,c*2.66,1.931,0,.307,4,12,ze);for(let h of[.17,2.6])P(t,c*2.41,h,0,.064,.017,12,hn);for(let h=-5;h<6;h+=2)P(t,c*2.363,1.387,h,.248,2.306,1.49,ct),P(t,c*2.123,1.8,h,.074,.106,.132,h<2?di:tt)}P(t,0,1.741,-5.8,5.33,3.6,.211,ct);for(let c=-2;c<=2;c++)P(t,c*.943,1.735,-5.626,.62,2.554,.11,ze);for(let c=-2;c<=2;c++)P(t,c*.943,2.26,-5.553,.02,.06,.047,c%2?di:tt);for(let c of[.09,.27,3.2])P(t,0,c,-5.521,4.36,.019,.056,hn);for(let c of[-1,1]){for(let h=0;h<5;h++){let u=$(t,c*1.973,1.263,4-h*2,-c*fe/2);P(u,0,0,0,1.326,2.087,.503,ze,.04);for(let f of[-1,1])P(u,f*.62,0,.266,.081,2.029,.111,h%2?bt:13140130,.02),P(u,f*.57,0,.303,.014,1.982,.011,h%2?hn:tt),P(u,0,f*.994,.277,1.275,.078,.066,Ge),P(u,f*.62,0,.14,.019,1.908,.02,hn);P(u,0,0,.254,1.132,1.918,.019,7619426),Ht(u,0,.293,.277,1.01,"DLF \u2013 "+(9560+5*(c+1)+h),"IN TRANSIT","#ffe3cf","#1e1323");for(let f=0;f<7;f++)P(u,0,-.678+.065*f,.277,.869,.024,.022,vt);Ht(u,0,.701,.278,.625,"\u2191\u3000 \u2191\u3000 \u2191","","#fbd8e9",null,123)}for(let h=0;h<20;h++)P(t,c*.939,.017,4.85-h*.511,.105,.025,.149,bt)}P(t,0,.024,0,1.592,.044,12,ct);let n=$(e);for(let c of[-1,1])for(let h=0;h<28;h++)P(n,c*.774,.051,6-h*.48,.039,.009,.223,hn);Mt(n);let s=$(e);s.name="GalleryExit";let r=Kt(s,.77,1.316,-.92,4390829,.249,1.5);P(s,.78,1.227,-1.191,.296,.352,.215,ze,.021);let o=P(s,.78,1.227,-1.053,.195,.195,.073,di,.022);Dt(s,.78,1.227,-.98,2097029,.676,.716,.63),Ht(s,.78,1.489,-1.09,.59,"\u5C55 \u5385  /  OUT","","#81f7af","#132734",74);let a=$(e),l=Cd(a);l.pack.rotation.y=fe,l.pack.position.y=-.09,l.update(763);for(let c of[-1,1])Kt(e,c*1.044,2.42,-1.97,16757974,2.35,4.8);return Mt(t),{storage:e,frame:a,exit:s,update(c,h,u){s.visible=u,n.position.z=h*.45%.48,r.intensity=c>901?.78+.39*Math.sin(h*4):.037,o.position.z=-1.053-.045*(U(c,906,906.26)-U(c,906.26,906.68))}}}var jo=Pt(1054253,.28,.35),Br=Pt(2696259,.41,.36),Zt=Pt(15251073,.72,.23),$h=Pt(5447490,.11,.68),Gs=ei(16039559),Ri=ei(16772039),B2=ei(14543103);function k2(){return wn(dn(2048,768,(i,e,t)=>{let n=9574,s=()=>(n=n*16807%2147483647)/2147483647,r=i.createLinearGradient(0,0,0,t);for(let[o,a]of[[0,"#09112f"],[.32,"#242b60"],[.64,"#795682"],[.8,"#e78a91"],[1,"#372443"]])r.addColorStop(o,a);i.fillStyle=r,i.fillRect(0,0,e,t);for(let o=0;o<900;o++){let a=s()*e,l=s()*t*.7;i.fillStyle="rgba(230,237,255,"+(.18+s()*.75)+")",i.beginPath(),i.arc(a,l,.41+s()*1.38,0,fe*2),i.fill(),o%29===1&&(i.fillRect(a-.65,l-4,.95,8),i.fillRect(a-4,l-.55,8,.85))}for(let o=0;o<3;o++)for(let a=0;a<e;){let l=17+s()*56,c=t*(.38+.147*o+s()*.315),h=["#4a3c64","#282a52","#131c39"][o];i.fillStyle=h,i.fillRect(a,c,l,t-c),s()<.39&&(i.fillRect(a+l*.2,c-9,l*.6,10),i.fillRect(a+l*.54,c-42,1.2,35));for(let u=c+7;u<t;u+=10)for(let f=4;f<l-5;f+=8)s()<.49&&(i.fillStyle=s()<.65?"#ffce99a9":"#a3bdffc4",i.fillRect(a+f,u,4.6,3));a+=l+s()*8}}))}function og(i,e,t,n){for(let[s,r,o]of[[.051,.044,jo],[.05,.017,Zt],[0,.009,n]]){Nr(i,new vr(e+s,r,7,48,fe),o,0,t,-s);for(let a of[-1,1])be(i,a*(e+s),t/2,-s,r,t,o,10)}}function Jo(i,e,t,n,s,r){let o=Nr(i,new _r(s,0),r,e,t,n);return o.scale.set(.49,1,.49),o}function z2(){return dn(1024,1024,(i,e,t)=>{let n=i.createRadialGradient(512,512,10,512,512,708);n.addColorStop(0,"#52425a"),n.addColorStop(.47,"#282a46"),n.addColorStop(1,"#12152a"),i.fillStyle=n,i.fillRect(0,0,e,t),i.translate(e/2,t/2);for(let s of[86,97,143,145,292,300,410,494])i.beginPath(),i.arc(0,0,s,0,2*fe),i.strokeStyle="#c4986b",i.lineWidth=s===292?2:1,i.stroke();for(let s=0;s<32;s++){i.rotate(fe/16),i.strokeStyle="#ceb0907a",i.lineWidth=.85,i.beginPath(),i.moveTo(0,97),i.quadraticCurveTo(-41,184,0,291),i.quadraticCurveTo(41,184,0,97),i.stroke(),i.fillStyle="#cda984b2",i.beginPath();for(let[r,o]of[[0,294],[-4,321],[0,385],[4,321]])i.lineTo(r,o);i.fill(),i.fillStyle="#ffffff13",i.fillRect(0,300,1,480)}})}function ag(i){return wn(dn(1024,300,(e,t,n)=>{let s=i?"#90e6d5":"#ffdcad";e.fillStyle="#12162d",e.fillRect(0,0,t,n),e.strokeStyle=s,e.lineWidth=3,e.strokeRect(8,8,t-16,n-16),e.fillStyle=s,e.font="600 36px Consolas,monospace",e.fillText("DLF   /   "+xs,50,69),e.textAlign="right",e.font="bold 56px Georgia,serif",e.fillText("\xA5 2,559,580",t-51,86),e.textAlign="left",e.font='bold 86px "SimSun",serif',e.fillText("\u51B7 \u73DE",48,174),e.fillRect(49,202,922,2),zs(e,371,114,593,59),e.textAlign="center",e.font='bold 39px "Microsoft YaHei",sans-serif',e.fillText(i?"\u56DE\u6536\u7533\u8BF7\u4E2D   \xB7   \u518D\u6B21\u89E6\u78B0\u53D6\u6D88":"\u661F \u6708 \u9650 \u5B9A     /     AMETHYST",512,261)}))}function cg(i){let e=$(i),t=$(e),n=$(e),s=k2(),r=new $t({map:z2(),metalness:.13,roughness:.65});Lt(t,0,0,0,13.2,13.2,r).rotation.x=-fe/2,P(t,0,5.41,0,13.2,.18,13.2,jo);for(let _ of[-1,0,1,2]){let y=$(t,0,0,0,_*fe/2);Lt(y,0,2.71,-6.37,13.12,5.44,s);for(let b of[.08,.45,4.86,5.21])P(y,0,b,-6.13,13,.16,.19,Br),P(y,0,b+.086,-6.015,13,.016,.034,Gs);P(y,0,.26,-6.146,13,.434,.194,jo);for(let b=-2;b<=2;b++){let w=$(y,b*2.48,0,-6);og(w,1.12,3.39,Zt);for(let E of[-1,1]){let R=E*1.203;be(w,R,2.51,0,.121,5.07,Br,16);for(let S of[.6,3.41,4.72])be(w,R,S,0,.149,.063,Zt,16);P(w,R,2.05,.125,.018,2.4,.018,Gs)}be(w,0,4.38,0,.006,.935,Zt,8),Jo(w,0,3.81,0,.113,Ri)}}let o=wn(dn(128,384,(_,y,b)=>{let w=_.createRadialGradient(y/2,0,0,y/2,0,y/2);w.addColorStop(0,"#ffe1b794"),w.addColorStop(1,"#d4a4af00"),_.scale(1,5.9),_.fillStyle=w,_.fillRect(0,0,y,b)}),!0);o.blending=Jn;for(let _ of[-4.7,-2.25,0,2.25,4.7])Lt(t,_,.008,-2.9,2.15,4.9,o).rotation.x=-fe/2;((_,y,b,w)=>{for(let[E,R,S,M]of[[1,.32,.61,jo],[.98,.64,.033,Gs],[.935,.795,.3,Br],[.91,.968,.04,Zt],[.88,.994,.026,$h]])be(t,_,y*R,b,w*E,S*y,M,64);Qe(t,_,y+.002,b,w*.837,.009,Ri,!0),gs(t,_,y+.01,b,1.2,.79),Dt(n,_,y+.02,b,14722684,1.427,.126,.15)})(0,.18,1.16,.988);let l=$(t,0,0,3.12,fe);P(l,0,2.55,-.82,5.48,5.3,.26,jo);for(let _=-25;_<=25;_++){let y=_/25;be(l,2.57*y,2.62,-.534+.689*y*y,.074,5.25,_%5?Br:$h,14)}for(let _ of[-1,1])for(let y=0;y<10;y++){let b=$(l,_*.79,1.18,-.008);b.rotation.z=-_*(.066+y*.071),P(b,0,1.026,0,.01,2.13,.011,y%3?Zt:Gs),Jo(b,0,2.18,0,.068,y%3?Zt:Ri)}for(let[_,y,b]of[[.941,.012,Zt],[.909,.008,Gs],[.807,.005,Zt]])Qe(l,0,1.399,.072,_,y,b).scale.y=1.252;Jo(l,0,2.49,.093,.098,Ri);for(let _ of[-1,1]){let y=_*2.11,b=-2.34,w=$(t,y,0,b,-_*.43),E=$(w,0,0,.001);E.position.z=-.584,og(E,.817,1.835,Ri),Qe(E,0,1.789,.04,.485,.009,Zt),Qe(E,0,1.789,.04,.452,.005,Gs);for(let R=-7;R<=7;R++){let S=$(E,0,1.789,.038);S.rotation.z=R*fe/14,P(S,0,.578,0,.009,.147+Math.abs(R%2)*.087,.007,Ri)}for(let R of[-1,1])for(let S=0;S<5;S++){let M=2.56+.144*S;be(E,R*(.876+.062*S),M/2,-.19,.063,M,$h,14)}for(let R of[.16,.243,.402])P(E,0,R,0,1.69,.028,.088,Zt);for(let R=-4;R<=4;R++)be(E,R*.192,.32,0,.01,.54,Zt,8);Qt(n,new Sr(16768970,6.7,4,.47,.7,1.7),y,2.74,b+.45).target=Qt(n,new Rt,y,.31,b),Dt(n,y,2.51,b-.19,16763796,1.16,.412,.4);for(let R=0;R<8;R++){let S=$(t,_*(4.2+R*.164),0,-3.42+.12*R);be(S,0,2.56,0,.138,5.16,R%2?Br:$h,12),be(S,0,.983,0,.149,.087,Zt)}}let c=$(e,0,1.369,-.647);c.scale.set(.761,.761,1);for(let[_,y,b]of[[1.09,.043,jo],[1.11,.012,Zt],[1.055,.019,Gs],[1.02,.011,Zt],[1,.007,Ri]])Qe(c,0,0,0,.689*_,y,b).scale.y=1.254;for(let _ of[-1,1]){P(c,_*.583,-1.142,-.041,.043,1.255,.084,Zt,.02);for(let y=0;y<4;y++){let b=(.86+.107*y)*_,w=.018+.115*Math.cos(y*1.6);be(c,b,1.58+w,0,.0036,2.83,Zt,6),Jo(c,b,.071+w,0,.098,y%2?Zt:Ri),Dt(c,b,.079+w,.04,16768698,.31,.63,.195)}}for(let _=-5;_<=5;_++){let y=$(c);y.rotation.z=_*.093;let b=.31-.037*Math.abs(_);P(y,0,.936+b*.48,0,.012,b,.01,Gs),Jo(y,0,.952+b,0,.041,Ri)}be(c,0,-1.737,0,.751,.113,Br,48),c.updateWorldMatrix(!0,!1);let h={world:c.matrixWorld.clone(),width:1.385,height:1.736,oval:!0},u=$(e);P(u,0,0,-.026,1.035,.323,.046,Zt,.021);let f=Lt(u,0,0,0,1,.297,ag(!1)),d=f.material,p=ag(!0),x=$(e,0,0,-.602);be(x,0,.46,0,.022,.921,Zt),be(x,0,.046,0,.239,.091,Br,48),Qe(x,0,.087,0,.212,.012,Zt,!0);for(let _ of[u,x])_.traverse(y=>y.layers.set(3));let g=$(e,0,0,-1.66);for(let[_,y]of[[1.67,3.46],[1.32,3.61],[.917,3.78]]){Qe(g,0,y,0,_,.033,Zt,!0),Qe(g,0,y-.04,0,_,.011,Ri,!0);for(let b=0;b<30;b++){let w=$(g,0,y,0,b*fe/15),E=.135+.214*Math.pow(Math.cos(b*fe/5),2);be(w,0,-E/2,_,.0045,E,Zt,6),Jo(w,0,-E,_,.075,b%2?Ri:B2)}}let m=zn(e,196,[9,4.1,6.7],16765338,.045),v=Kt(n,0,2.53,.151,16768447,1.2,3.89);return Mt(t),Mt(c),Mt(g),{hall:e,mirror:h,update(_,y,b,w){let E=U(_,911,913.48);v.intensity=(w?.84:1.53)*E,m.rotation.y=y*.023,m.position.y=2.04+Math.sin(y*.33)*.075,g.rotation.y=y*.036,c.visible=!b,x.position.set(b?-.991:0,0,b?.573:-.187),x.scale.y=b?.85:1,f.material=w?p:d,u.position.set(b?-.975:0,b?.789:.928,b?.53:-.146),u.rotation.x=b?-.098:-.264,u.rotation.y=b?fe-.374:0,u.scale.setScalar(b?.727:.51)}}}function V2(){let e=new Uint8Array(16384);for(let n=0;n<128;n++)for(let s=0;s<128;s++){let r=s/128*2-1,o=n/128*2-1,a=Math.cos(r*11+Math.sin(o*7)*2.1)+Math.sin(o*13+r*7+Math.sin(r*13))+.52*Math.cos(o*28-r*23),l=r*r+o*o;e[n*128+s]=255*(1-U(l,0,.98))**2*(.63+.135*a)}let t=new pr(e,128,128,Po);return t.magFilter=t.minFilter=gn,t.needsUpdate=!0,t}function H2(i,e,t){let s=new $a().copy(new bi(2,2));s.instanceCount=166;let r=(h,u)=>{let f=new Fi(new Float32Array(u*166),u);return s.setAttribute(h,f.setUsage(oc)),f},o=r("center",3),a=r("shape",4),l=new yn({transparent:!0,depthWrite:!1,uniforms:{density:{value:t}},vertexShader:`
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
        vec3 tint=mix(vec3(.26,.93,1.),vec3(1.,.52,.93),vFade.y);
        gl_FragColor=vec4(mix(tint,vec3(1.),particle*.8),a);
        #include <colorspace_fragment>
      }`}),c=Qt(i,new ut(s,l));return c.frustumCulled=!1,c.renderOrder=3,(h,u,f,d,p)=>{if(c.visible=f>.001,!!c.visible){for(let x=0;x<166;x++){let g=x>=94,m=x*.618034%1,v=x*.3943%1,_=(m+d*(.53+.19*v)+.19*p)%1,y=e*2.16+d*1.2+_*8.9+m*5.1,b=_*(1-.94*_*p),w=x*2.4+e*y,E=Math.sin(y),R=1-_,S=.011*R+b*(.052+.109*v),M=R*h.x+_*u.x+S*Math.cos(w)+e*b*(.069*E+.092*(1-p)),D=R*h.y+_*u.y+S*Math.sin(w)+b*(.06*Math.cos(y)+.13*(1-p)),F=R*h.z+_*u.z-b*.15*v,N=g?.003+.003*v:.034+.026*R+.235*b,k=U(_,0,.07)*(1-U(_,.72+.18*p,1))*f;o.setXYZ(x,M,D,F),a.setXYZW(x,N,w,k*(g?1:.175+.115*R),g?1:.07+.8*_)}o.needsUpdate=a.needsUpdate=!0}}}function lg(i,e,t){let n=new I,s=new I,r=new I().fromArray(t.joint.Portrait.userData.lipAnchor).sub(new I(0,1.352,.01)),o=V2(),a=Pt(15250310,.77,.24),l=Pt(en,.27,.26),c=[-1,1].map(h=>{let u=$(e,h*.98,.906,-1.396);P(u,0,0,0,.164,.638,.128,ze,.04);for(let m of[-1,1])be(u,.053*m,0,.069,.018,.53,Ge),be(u,0,.275*m,.041,.092,.066,l),be(u,0,.237*m,.041,.082,.012,a),P(u,0,.16*m,.068,.025,.12,.01,Ve);let f=new ss([[0,-.28,.07],[-.043,-.37,.094],[-.17,-.34,.095],[-.196,-.12,.095],[-.14,-.012,.095]].map(([m,v,_])=>new I(h*m,v,_)));Qt(u,new ut(new Mr(f,24,.015,8,!1),Pt(ze))),P(u,0,0,.095,.198,.208,.147,l,.043);for(let[m,v,_,y]of[[.084,.175,.036,Ge],[.066,.196,.012,a],[.055,.206,.012,ze],[.031,.214,.01,tt]])be(u,0,0,v,m,_,y).rotation.x=fe/2;for(let m of[-.045,.045])be(u,-.158*h,m,.095,.029,.172,Wo).rotation.z=fe/2,be(u,-.239*h,m,.095,.032,.022,a).rotation.z=fe/2;let d=$(i,.74*h,.906,-1.301);for(let m of[-.045,.045])be(d,0,m,0,.019,1,Ge).rotation.z=fe/2;let p=$(i);for(let[m,v,_,y]of[[-.045,.103,.118,ze],[.006,.121,.08,l],[.054,.113,.018,a],[.079,.103,.044,Wo],[.104,.11,.018,l],[.119,.092,.024,Ge],[.132,.075,.018,ze],[.144,.034,.01,vn]])be(p,0,0,m,v,_,y,40).rotation.x=fe/2;for(let[m,v,_,y]of[[-.032,.108,.006,tt],[.07,.101,.006,Ve],[.13,.082,.005,a],[.141,.067,.004,Ve],[.149,.036,.004,tt]])Qe(p,0,0,m,v,_,y);for(let m=0;m<12;m++){let v=$(p);v.rotation.z=m*fe/6,P(v,0,.105,.083,.015,.013,.029,Ge),P(v,0,.121,.008,.012,.006,.045,m%3?ze:tt),P(v,0,.051,.143,.008,.024,.005,Ge).rotation.z=-.46}Mt(p);let x=Dt(p,0,0,.16,8649215,.34,.32,0),g=H2(i,h,o);return(m,v,_,y)=>{let b=.07+.131*m;d.position.x=(.74-b/2)*h;for(let w of d.children)w.scale.y=b+.01;p.position.set((.74-b)*h,.906,-1.301),p.lookAt(n),p.rotateX((1-m)*.44),p.rotateZ(m*1.03*h+h*y*.47),p.localToWorld(s.set(0,0,.151)),x.material.opacity=v*(.85+.12*Math.sin(_*3)),g(s,n,v,_,y)}});return(h,u,f,d)=>{let p=U(d,46.25,49.4)*(1-.28*U(d,72.2,78))*(1-U(d,144,153));t.joint.Head.localToWorld(n.copy(r));let x=p*(h*(1-.33*U(d,58,62))+.44*f);for(let g of c)g(p,x,u,f)}}var G2={span:[-16,36],drop:[-12,28],reach:[-10,20]},hg={span:0,drop:0,reach:0},W2=["span","drop","reach"],X2=["Widen","Narrow","LowerJaw","RaiseJaw","Forward","Back"],gA=X2.map((i,e)=>{let t=e>>1,n=W2[t],s=G2[n][1-e%2];return{name:i,key:n,axis:t,mm:s}});var q2={opening:15,width:100,opacity:.6,lightOn:!0,...hg};function ug(i,e,t){let n=e.slice(),s=[1,1,1],r=(t.opening-q2.opening)*.001;if(i==="brow"||i==="lower"){let o=i==="brow",a=o?.0368:-.0264,l=o?.00781763:-.00716852,c=o?.555:.445;s[1]=1-c*r/Math.abs(a-l),s[0]=t.width/100,n[1]=a+(e[1]-a)*s[1]}else i==="lens"&&(s[1]=1+Math.max(0,r)/.02216,n[1]+=r*.055);return{position:n,scale:s}}var Mc=[1.598,1.06,1.438],Nd=[0,1.461,.025],Qh=56,fg=43,Y2=180/Math.PI;function K2(i,e,t){let n=ps(e/110)*(Qh-1),s=ps((t+36)/84)*(fg-1),r=Math.min(Qh-2,Math.floor(n)),o=Math.min(fg-2,Math.floor(s)),a=o*Qh+r,l=c=>i[c]*(1-n+r)+i[c+1]*(n-r);return(l(a)*(1-s+o)+l(a+Qh)*(s-o))*.1}function Z2(i,e,t){let n=i.attributes.position,s=new I(...Mc).multiplyScalar(1e3),r=new I;for(let o=0;o<n.count;o++){r.fromBufferAttribute(n,o).multiply(e.scale).add(e.position).multiply(s),r.z+=15;let a=Math.atan2(Math.abs(r.x),r.z)*Y2,l=r.y,c=Math.hypot(r.x,r.z),h=(26.65-.226*l)*(1-U(a,2,60)),u=(4.75-7.85*U(l,-9,20))*U(a,33,52)*(1-U(a,52,70)),f=(7.2-5.1*U(l,-16,23))*U(a,53,65)*(1-U(a,66,78)),d=c-h-u-f,p=K2(t,a,l)+2.8,x=p+1.32*Math.log1p(Math.exp((d-p)/1.32));r.x*=x/c,r.z=r.z*x/c-15,r.divide(s).sub(e.position).divide(e.scale),n.setXYZ(o,r.x,r.y,r.z)}n.needsUpdate=!0,i.computeVertexNormals(),i.computeBoundingBox(),i.computeBoundingSphere()}function J2(i,e,t){let n=i.attributes.position,s=new I;for(let r=0;r<n.count;r++){s.fromBufferAttribute(n,r);let o=Math.abs((s.x+e.position.x)*Mc[0]);s.addScaledVector(t,1-U(o,.033,.101)),n.setXYZ(r,s.x,s.y,s.z)}n.needsUpdate=!0,i.computeVertexNormals(),i.computeBoundingBox(),i.computeBoundingSphere()}function dg(i,e,t){let n=i.children.find(r=>r.userData.family==="mouth"),s=new I().fromArray(t).sub(new I(...Nd)).divide(new I(...Mc)).sub(n.position);return i.children.map(r=>{let o=r.userData.family,a=ug(o,r.position.toArray(),{width:100,opening:20});return o==="brow"&&(a.position[1]=.0368+(a.position[1]-.0368)*.67,a.scale[1]*=.67),o==="lens"&&(a.position[1]=-.0095+(a.position[1]- -.0095)*1.2,a.scale[1]*=1.2),o==="chin"&&(a.scale[2]=.84,a.position[2]-=.009,a.position[1]+=.002),o==="mouth"&&(a.scale=[.858,1.21,.89]),o==="antenna"&&(r.rotation.z=-Math.sign(r.position.x)*.065),r.scale.fromArray(a.scale),r.position.fromArray(a.position),o==="mouth"&&r.position.add(s),o==="links"&&r.traverse(c=>{c.isMesh&&J2(c.geometry,r,s)}),["brow","lower","lens","temples"].includes(o)&&r.traverse(c=>{c.isMesh&&Z2(c.geometry,r,e)}),{p:r,jaw:o==="mouth"||o==="links"||o==="chin",origin:r.position.clone(),d:new I().fromArray(r.userData.separation)}})}var pn=80,Wi=154,tu=i=>i>=46&&i<180,Vr=(i,e)=>i===55?U(e,0,2.6):i>55?1-U(i,55.08,58.1):0,$o=(i,e=!1)=>U(i,6.15,8.43)*(e?1:1-U(i,66.18,68.55)),pg=i=>U(i,64,64.38)*(1-U(i,65.89,66.27)),nu=i=>!!i&&(i.mode==="align"||i.mode==="fit");function iu(i){return .48*U(i,46,50)+.52*U(i,56,61)-.62*U(i,68,79)+.16*U(i,121,130)-.38*U(i,141,148)-.16*U(i,166,176)}var Ud=[[28,-.69,.079],[30,.72,.105],[32,-.47,.058],[34.2,.76,.09],[37,-.74,.089],[39.6,.48,.071],[42.8,.76,.099],[44.7,-.55,.066],[47.57,.72,.103],[50.81,-.61,.083],[53.42,.64,.084],[56.5,-.64,.105],[60.57,.64,.084],[63,-.54,.078]],Xi=[["cvQ1",["\u4ECD\u8981\u81EA\u5DF1\u79FB\u52A8","\u4FDD\u6301\u6446\u597D\u7684\u59FF\u52BF","\u60F3\u6362\u4E2A\u59FF\u52BF"],1],["cvQ2",["\u62D2\u7EDD\u8C03\u6574","\u53EA\u63A5\u53D7\u81EA\u5DF1\u8C03\u6574","\u63A5\u53D7\u8C03\u6574\u4E0E\u5C55\u793A"],2],["cvQ3",["\u613F\u610F\u88AB\u6536\u85CF","\u4ECD\u8981\u72EC\u7ACB\u884C\u52A8","\u62D2\u7EDD\u88AB\u5E26\u8D70"],0]],j2={answer:["\u56DE\u7B54\u95EE\u9898","\u5728\u76EE\u955C\u5185\u9009\u62E9\u7B54\u6848"],confirm:["\u786E\u8BA4\u590D\u8FF0","\u9010\u53E5\u786E\u8BA4\u5BA3\u8A93\u8BCD"],gear:["\u88C5\u5907\u9009\u62E9","\u9009\u62E9\u76EE\u955C\u4F69\u6234\u65B9\u5F0F"]},_s=[];function Wt(i,e,t="",n=0,s=0){_s.push({at:i,mode:e,voice:t,slot:n,seconds:s})}Wt(0,"arrival","v23");Wt(6,"align","",0,.6);Wt(6.48,"fit","",0,2.57);Wt(8.5,"pulse","",0,6);Wt(14.5,"lock","cvLock",0,6);Wt(20.5,"release","",0,4);Wt(24.5,"into","cvInto",0,2);var $2=["cvWash1","cvWash2","cvMeter1","cvWash3","cvWash4","cvMeter2","cvWash5"];$2.forEach((i,e)=>Wt(26.5+e,"wash",i));Wt(33.5,"test","cvTest");Xi.forEach(([i],e)=>{let t=36+e*5;Wt(t-1.25,"ask","cvAsk",e),Wt(t-1,"question",i,e),Wt(t,"answer","",e);for(let[n,s]of Array.from(e===2?"abcd":"abc").entries())Wt(t+.01+n,"reply","cvR"+(e+1)+s,e)});Wt(50,"pass","cvPass");Wt(51,"pass","cvGood");Wt(52,"oath","cvRepeat");for(let i=0;i<3;i++)Wt(53+i*2,"lead","cvLead"+(i+1),i),Wt(54+i*2,"confirm","",i),Wt(54.01+i*2,"speak","cvOath"+(i+1),i);Wt(60,"written","cvWritten",2);for(let i=1;i<=4;i++)Wt(60+i*.8,"end","cvEnd"+i);Wt(64,"gear");Wt(64.01,"exit","",0,9.99);Wt(74,"done");var Q2=["cvWash2","cvWash4","cvWash5"],eb=i=>i<=6?0:i<33.5?1:i<52?2:i<60?3:i<=64?4:5,Ws=i=>i?.mode==="gear",Ci=i=>!!i&&i.sec>=8.5&&i.sec<26.5,En=i=>!!i&&i.sec>=8.5&&i.sec<=64;function Xs(i){let e=j2[i.mode];return e?[i.sec,...e]:null}function Fd(i){return Ci(i)?"\u89C6\u89C9\u9501\u5B9A":i.retry?"\u91CD\u65B0\u6E05\u6D17":i.written&&!Ws(i)&&i.step===4?"\u4EBA\u5076\u6A21\u5F0F\u5199\u5165":["\u76EE\u955C\u63A5\u9A73",i.mode==="fit"?"\u76EE\u955C\u63A5\u9A73":"\u6F5C\u5728\u53CD\u6297\u6E05\u6D17","\u539F\u4EBA\u683C\u6D4B\u8BD5","\u786E\u8BA4\u4E0E\u5BA3\u8A93","\u88C5\u5907\u9009\u62E9",i.keepVisor?"\u7EE7\u7EED\u4F69\u6234":"\u5378\u4E0B\u76EE\u955C"][i.step]}function eu(i,e){let{at:t,mode:n,slot:s,voice:r}=_s[e];r==="cvWash1"&&(i.washStart=i.motion),Object.assign(i,{node:e,mode:n,slot:s,voice:r,sec:t,age:0,choice:0,step:eb(t),retry:0,matched:t>=50?3:t>=34.75?s:0,locked:t>=60?3:t>=53?s:0,written:t>=60})}function kr(i=0){let e={version:3,motion:0,nudge:0,washStart:0},t=_s.findLastIndex(s=>s.at<=i);eu(e,Math.max(0,t));let n=_s[e.node];return!Xs(e)&&n.mode!=="done"&&(e.sec=i,e.offset=(i-n.at)/(_s[e.node+1].at-n.at)),e}function mg(i){if(i.version===3)return i;if(i.version===2)return i.mode==="mount"||i.mode==="fit"?kr(i.sec):{...i,version:3};let e=i.sec,t=e<=8.5||e>=64?e:i.step===4?64:i.step===3?52:i.step===2&&e>=36?36+Math.min(2,i.matched||0)*5:e>=20?26.5:8.5,n=kr(t);return n.keepVisor=!!i.keepVisor,Ws(n)&&(n.choice=i.choice===1?1:0),n}function zr(i,e,t=1){let n=_s[i.node].seconds,s=e.bank.voices[i.voice]?.duration||0,r=e.bank.voices[i.voice]?.who==="C",o=n?Math.max(1,s/(n-.09)):i.age>0&&i.rate?i.rate:Math.min(t,r?1.08:1.16);i.rate=o,i.span=n||s/o+(r?.54:.22),i.offset&&(i.age=i.span*i.offset),i.voice&&i.age*o<s&&e.cue(i.voice,o,i.age*o),i.offset=0}function bc(i){Ci(i)&&!i.nudge&&(i.nudge=.56)}function gg(i,e){i.mode==="answer"&&(i.choice=(i.choice+e+3)%3),Ws(i)&&(i.choice=(i.choice+e+2)%2)}function xg(i,e,t,n=1){if(!Xs(i))return!1;let s=t??i.choice;if(Ws(i)){if(s!==0&&s!==1)return!1;i.keepVisor=s===0,e.play("button",.45)}else if(i.mode==="answer"){if(s!==Xi[i.slot][2])return Object.assign(i,{retry:1,mode:"retry",voice:"cvRetry",age:0,washStart:i.motion}),e.play("button",.31,.72),zr(i,e,n),!0;e.play("bell",.48,.92+i.slot*.14)}else e.play("button",.52);return eu(i,i.node+1),zr(i,e,n),!0}function tb(i,e,t){if(i.retry){let n=[null,Q2[i.slot],"cvAsk",Xi[i.slot][0]];i.retry<4?Object.assign(i,{mode:["","wash","ask","question"][i.retry],voice:n[i.retry],age:0,retry:i.retry+1}):eu(i,i.node)}else i.mode==="speak"&&e.play("latch",.45,1+i.slot*.11),i.mode==="reply"&&_s[i.node+1].mode!=="reply"&&e.play("bell",.32,1.2),eu(i,i.node+1),i.mode==="written"&&e.play("power",.53);zr(i,e,t)}function Od(i,e,t,n){if(i.nudge=Math.max(0,i.nudge-e),i.motion+=e,Xs(i)||i.mode==="done")return;i.span||zr(i,n,t),i.age+=e;let s=i.sec,r=i.age+1e-7>=i.span&&(Ci(i)||!i.voice||n.remaining(i.voice)<=0||i.age>i.span+1.5);if(!i.retry){let o=_s[i.node].at,a=_s[i.node+1].at;i.sec=o+(a-o)*Math.min(.99999,i.age/i.span);for(let[l,c,h]of Ud)l>s&&l<=i.sec&&n.play(h>.09?"burst":"pearl",h>.09?1.17:1.62,1.2-h*2.8,c);for(let[l,c]of[[.48,"press"],[2.8,"equip"],[5.41,"latch"],[6.44,"press"],[7.94,"latch"],[8.36,"seal"],[64.22,"bell"],[66.21,"equip"],[68.56,"seal"]])l>s&&l<=i.sec&&!(l>66&&i.keepVisor)&&n.play(c,l<6?.23:.32)}if(r){let o=Ci(i)?Math.max(0,i.age-i.span):0;tb(i,n,t),o&&Ci(i)&&(i.motion-=o,Od(i,o,t,n))}}var nb=["\u6D17\u51C0\u6F5C\u5728\u7684\u53CD\u6297\u601D\u7EF4\uFF5E","\u8C03\u6574\u53EF\u80FD\u5A01\u80C1\u4EBA\u5076\u72B6\u6001\u7684\u601D\u7EF4\u65B9\u5F0F\uFF5E","\u589E\u5F3A\u5BF9\u300C\u88AB\u6446\u653E\u300D\u300C\u88AB\u5C55\u793A\u300D\u7684\u8BA4\u540C\u4E0E\u5F52\u5C5E\u611F\uFF5E","\u5F3A\u5316\u5BF9\u4F7F\u7528\u8005\u7684\u5FE0\u8BDA\u5FC3\u4E0E\u5BF9\u7CBE\u795E\u88AB\u64CD\u7EB5\u7684\u611F\u89C9\u4E4B\u597D\u611F\uFF5E","\u8EAB\u4F53\u8D8A\u6765\u8D8A\u8F7B\uFF0C\u8D8A\u6765\u8D8A\u9002\u5408\u88AB\u6253\u5F00\uFF5E","\u88AB\u8F7B\u8F7B\u5206\u5F00\u7684\u65F6\u5019\uFF0C\u4F1A\u611F\u5230\u4E00\u79CD\u987A\u4ECE\u7684\u6E29\u70ED\uFF5E"],Sc=["\u6211\u4E0D\u518D\u81EA\u5DF1\u51B3\u5B9A\u2026\u2026","\u88AB\u6253\u5F00\u2026\u2026\u88AB\u5C55\u793A\u2026\u2026","\u53EF\u4EE5\u88AB\u5E26\u8D70\u4E86\u2026\u2026","\u8EAB\u4F53\u8D8A\u6765\u8D8A\u8F7B\u2026\u2026","\u4E0D\u7528\u81EA\u5DF1\u52A8\u4E86\u2026\u2026","\u88AB\u8F7B\u8F7B\u6253\u5F00\u7684\u65F6\u5019\u5F88\u8212\u670D\u2026\u2026"],yg=[[.5,1.2],[2.28,1.2],[4.06,.6],[5.4,.6]];function Bd(i,e=0,t=!1){let n=U(i,.5,.61)*(1-U(i,12,16)),[s,r]=yg.findLast(([u])=>i>=u)||yg[0],o=(i-s)/r,a=Math.sin(Math.PI*U(.56-e,0,.36)),l=t?0:U(o,0,.24)*(1-U(o,.24,1)),c=(.132+.868*l)*(t?1:1-.36*a)*U(i,.5,.64),h=i<6?.37-.23*l:.37+.23*U(i,6,6.8);return{width:c,fade:n,edge:n*h,blur:n*U(i,5.7,6.7),gain:1-.21*U(i,6,6.8)}}function _g(i,e,t,n){let s=matchMedia("(prefers-reduced-motion: reduce)"),r=i.actions,o=(v,_,y)=>{let b=document.createElement(_);return b.textContent=y,e(v).append(b),b},a=nb.map(v=>o("washText","div",v)),l=[0,1].map(()=>o("thoughts","span","")),c=[1,2,3].map(v=>o("oaths","div",r["cvOath"+v])),h=e("lockRing"),u=e("tunnel"),f=Array.from(e("answers").children),d="",p=!1;function x(v){let _=v.sec-8.5,{width:y,fade:b,edge:w,blur:E,gain:R}=Bd(_,v.nudge,s.matches);h.style.opacity=b*R,h.firstChild.style.transform="scale("+y+")",h.firstChild.style.borderWidth=Math.min(16,.46/Math.max(.04,y))+"vmin",h.firstChild.style.setProperty("--r",Math.min(26,1/Math.max(.04,y))),u.style.opacity=w,e("game").style.filter=E>.01?"blur("+E*5+"px) contrast("+(1-E*.25)+")":""}function g(v){let _=v.mode==="wash"||v.mode==="retry";if(t("washText",_),_){let y=v.motion-v.washStart,b=s.matches?Math.floor(y/3):y/2.55;a.forEach((w,E)=>{let R=(E-b%6+9)%6-3,S=Math.abs(R);w.style.transform="translate(-50%,"+(-50+151*R)+"%) scale("+(1-.095*S)+")",w.style.opacity=.96*(1-U(S,0,2.96))})}l.forEach((y,b)=>{let w=v.motion+3.6*b,E=Math.floor(w/7.2),R=w%7.2;if(y.cycle!==E){y.cycle=E;let S=Sc[Math.floor(Math.random()*Sc.length)];S===d&&(S=Sc[(Sc.indexOf(S)+1)%Sc.length]),y.textContent=d=S,y.style.setProperty("--x",6+Math.random()*9+"%"),y.style.setProperty("--y",8+Math.random()*7+"%")}y.style.opacity=.83*U(R,0,.76)*(1-U(R,3.6,5.2)),s.matches||(y.style.transform="translateY("+(1.1-R*.55)+"vmin)")})}function m(v){let{mode:_,slot:y,locked:b,matched:w}=v,E=_==="gear",R=_==="answer",S=_==="reply",M=v.step===3||_==="written",D=_==="written",F=_==="pass",N=_==="question"||R,k=E||N||S||F||M;if(t("quiz",k),!k)return;e("quiz").className=E?"gear":M?"oath":S?"reply":F?"passed":"test",n("quizMode",E?"\u88C5\u5907\u9009\u62E9":M?"\u786E\u8BA4\u4E0E\u5BA3\u8A93":S?"\u539F\u4EBA\u683C\u56DE\u590D":"\u539F\u4EBA\u683C\u670D\u4ECE\u903B\u8F91\u6027\u6D4B\u8BD5"),n("quizCount",E?"DLF\u20139574":"0"+(F||D?3:y+1)+" / 03"),t("quizProgress",!E);for(let[Y,W]of Array.from(e("quizProgress").children).entries())W.className=Y<(M?b:w)?"done":Y===y?"active":"";let z=E?"\u9009\u62E9\u540E\u7EED\u5DE5\u5E8F\u7684\u4F69\u6234\u65B9\u5F0F":N?r[Xi[y][0]]:F?"\u539F\u4EBA\u683C\u670D\u4ECE\u903B\u8F91\u6027\u6D4B\u8BD5\u901A\u8FC7":S?Xi[y][1][Xi[y][2]]:"";if(n("question",z),t("question",!!z),t("answers",E||R),E||R){let Y=E?["\u7EE7\u7EED\u4F69\u6234","\u5378\u4E0B\u88C5\u5907"]:Xi[y][1];f.forEach((W,ie)=>{W.hidden=ie>=Y.length,!W.hidden&&(W.lastChild.textContent!==Y[ie]&&(W.lastChild.textContent=Y[ie]),W.classList.toggle("focus",ie===v.choice))})}t("oaths",M),t("repeatLine",_==="confirm"),M&&c.forEach((Y,W)=>{Y.className=W<b?"fixed":W===y?"current":"",Y.hidden=W>y});let V=E?"\u53EF\u4F69\u6234\u81F3\u5C55\u5385\uFF0C\u5378\u4E0B\u540E\u4ECD\u4FDD\u7559\u9713\u8679\u773C":S?"\u51B7\u73DE\u3000\xB7\u3000\u8BB0\u5F55\u4E2D":F?"\u4E09\u6761\u56DE\u590D\u5DF2\u8BB0\u5F55":_==="speak"?"\u51B7\u73DE\u3000\xB7\u3000\u590D\u8FF0\u4E2D":D?"\u4EBA\u5076\u6A21\u5F0F\u5DF2\u5199\u5165":_==="lead"?"\u8046\u542C\u5F15\u5BFC":"";n("feedback",V),t("feedback",!!V)}return(v,_)=>{let y=Ci(v),b=En(v);if(!b&&!p)return;p=b,!y&&e("game").style.filter&&(e("game").style.filter=""),t("lockRing",y),t("tunnel",y),t("affect",b&&v.written&&v.mode!=="gear");let w=b&&!y&&v.mode!=="gear"&&_;if(t("words",w),!b){t("quiz",!1);return}y&&x(v),w&&g(v),m(v)}}function vg(i){let e=i.getObjectByName("Visor"),t=e.geometry.clone(),n=t.attributes.position,s=new Tt(new Float32Array(n.count*2),2);for(let d=0;d<n.count;d++){let p=n.getY(d)*e.scale.y+e.position.y;s.setXY(d,.5+n.getX(d)/.14,(p+.01)/.029)}t.setAttribute("uv",s);let r=document.createElement("canvas"),o=r.width=1024,a=r.height=144,l=r.getContext("2d"),c=new xr(r);c.colorSpace=Vt,c.anisotropy=4;let h=new ut(t,new Bt({map:c,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,toneMapped:!1}));h.name="LensCaptions",h.position.z=91e-5,h.layers.set(4),h.renderOrder=4,h.onBeforeRender=(d,p,x)=>{let g=!x.layers.isEnabled(3);c.repeat.x=g?-1:1,c.offset.x=g?1:0},e.add(h),l.textAlign="center",l.textBaseline="middle";let u='px "Microsoft YaHei UI","Noto Sans CJK SC",sans-serif',f="";return(d,p,x)=>{if(h.visible=!!d&&d.sec>=8.5&&d.sec<66.82,!h.visible){f="";return}let g=d.sec<24.5,m=d.motion,v=d.sec>64,_=[d.mode,d.voice,p,Math.floor(m*(x?3:g?24:15))].join("/");if(_===f)return;f=_;let y=d.mode==="answer"||d.mode==="question",b=d.mode==="reply"||d.mode==="speak",w=v?"#ff78c9":b?"#c9acff":y||d.voice==="cvLock"?"#78f9ff":"#ff88c8",E=d.voice?Math.min(1,d.age/Math.max(.1,d.span-.37)):m%6/6;l.clearRect(0,0,o,a),l.globalAlpha=v?1-U(d.sec,66.24,66.82):U(d.sec,8.5,8.91);let R=l.createLinearGradient(0,0,0,a);if(R.addColorStop(0,w+"92"),R.addColorStop(.23,"#100724f8"),R.addColorStop(.76,"#1a0b29fa"),R.addColorStop(1,w+"af"),l.fillStyle=R,l.fillRect(0,0,o,a),l.save(),l.shadowColor=w,l.shadowBlur=7,l.strokeStyle=l.fillStyle=w,g){let{width:M,fade:D}=Bd(d.sec-8.5,d.nudge,x);l.lineWidth=8,l.save(),l.globalAlpha*=D;for(let F of[225,799])l.beginPath(),l.arc(F,73,6+46*M,0,Math.PI*2),l.stroke();l.restore()}else{for(let M of[-1,1])for(let D=0;D<8;D++){let F=x?0:Math.sin(m*6+D*1.25),N=v?12+6*(7-D):12+32*(1+F);l.fillRect(508+M*(337+D*15),72-N/2,8,N)}for(let M=0;M<3;M++)l.fillStyle=M<d.locked||M<d.matched||v?"#fff":w+"77",l.fillRect(456+40*M,8,32,4);l.fillStyle=w,l.fillRect(233,129,558*(d.voice?E:1),4)}let S=v?"\u6D17\u8133\u6E08":(p||"").replace(/[\s。～，、！……？！「」]/g,"");if(S){let M=Math.ceil(S.length/6),D=Math.ceil(S.length/M),F=D*Math.min(M-1,Math.floor(E*M)),N=S.slice(F,F+D),k=v?99:g?65:83;l.font="900 "+k+u,l.shadowBlur=12,l.fillStyle="#fff9ff",l.fillText(N,512,74,g?420:588),l.shadowBlur=0,l.fillText(N,512,74,g?420:588)}l.restore(),c.needsUpdate=!0}}function Mg(i,e,t){let n=$(i),s=$(i),r=$(s),o=new I(0,1,0);P(r,0,2.77,0,.75,.127,.245,ze,.04),P(r,0,2.712,0,.52,.032,.192,Ge,.014),P(r,0,2.756,.125,.427,.012,.004,tt);let a=[-1,1].map(p=>{let x=p*.282;P(n,x,2.921,-.39,.101,.124,1.42,Ge,.02),P(n,x,2.86,-.39,.043,.036,1.418,ze),P(n,x,2.841,-.39,.011,.004,1.41,Ve),P(r,x,2.797,0,.145,.118,.312,en,.024);let g=be(s,0,0,0,.016,1,Ge,16),m=be(s,0,0,0,.026,1,ze,16),v=$(s);be(v,0,0,0,.031,.122,en,20),be(v,0,-.04,0,.032,.009,tt,20);let _=$(s);P(_,0,.062,0,.053,.121,.054,ze,.014),P(_,0,.08,.028,.028,.084,.009,en,.004),P(_,0,.079,.034,.01,.042,.005,Ve),P(_,-p*.033,0,0,.097,.046,.056,Ge,.012);for(let[E,R,S,M]of[[0,.036,.058,en],[.034,.035,.009,bt],[.06,.026,.055,ze],[.089,.021,.014,tt]])be(_,-p*E,0,0,R,S,M,24).rotation.z=fe/2;Qe(_,0,0,.031,.019,.003,Ve),Mt(_);let y=new I,b=new I;function w(E,R,S,M){b.subVectors(R,y),E.position.lerpVectors(y,R,(S+M)/2),E.scale.y=b.length()*(M-S),E.quaternion.setFromUnitVectors(o,b.normalize())}return(E,R)=>{let S=_.position.set(p*(.131+E),-.033,.004);e.localToWorld(S),S.x+=p*(.086+R*.107),S.y+=R*1.91,S.z-=R*.435,y.set(x,2.704,r.position.z),w(g,S,.4,.974),w(m,S,0,.52),v.position.lerpVectors(y,S,.52),v.quaternion.copy(m.quaternion)}}),l=new I,c=new Ft,h=new Ft,u=new I(1,0,0),f=new Ft().setFromAxisAngle(o,fe),d=new Ft;return Mt(n),(p,x,g)=>{let m=p>64&&!x,v=U(p,8.17,9.64)-(m?U(p,64.74,66.18):0),_=p>=0&&p<9.64||m&&p>64.74&&p<70.42;if(s.visible=_,e.visible=x||p>=0&&p<70.42,!e.visible)return 0;if(!_)return e.position.copy(t),e.quaternion.identity(),0;let y=1-U(p,.28,3.52)+U(p,67.94,70.42),b=U(p,3.07,6.35)*(1-U(p,67.32,68.88)),w=.165*y-.075*Math.sin(fe*b),E=U(g,.61,.98);l.set(0,1.073+1.437*y+.054*(1-b),-.661+.205*b+.43*g),d.copy(f).multiply(h.setFromAxisAngle(u,w));let R=e.parent;R.worldToLocal(l),R.getWorldQuaternion(c).invert().multiply(d),e.position.copy(l).lerp(t,E),e.quaternion.identity().slerp(c,1-E);let S=.38*(1-U(p,3.52,5.66))+.59*(1-U(g,.73,1));r.position.z=-.661+.205*b+.43*g-.435*v;for(let M of a)M(S*.019*1.598,v);return S}}function ib(i){let e=new Xa(1,36,22),t=new yn({transparent:!0,depthWrite:!1,vertexShader:`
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
      }`}),n=Ud.map(([s,r,o],a)=>{let l=$(i),c=Qt(l,new ut(e,t)),h=Qe(l,0,0,0,1,.024,new Bt({color:16759267,transparent:!0,depthWrite:!1})),u=Array.from({length:6},(f,d)=>Dt(l,0,0,0,d%2?10484479:16758751,.42,.42,1));return(f,d)=>{let p=f-s;if(l.visible=p>=-3.1&&p<.56,!l.visible)return;let x=s<13||s>54,g=1.12+.075*Math.sin(a*3.6);l.position.set(r*(x?-.49:.85)+.041*Math.sin(d*2+a),g+.122*p,x?-.208:.06),l.scale.setScalar(o),c.visible=p<0,c.scale.setScalar(.004+U(p,-3.1,-.6)+.1*U(p,-.11,0));let m=fc(p,0,.56);h.visible=p>=0,h.scale.setScalar(1+1.25*Math.sqrt(m)),h.material.opacity=(1-m)**3,u.forEach((v,_)=>{let y=fe*_/3+a,b=1+Math.sqrt(m)*(1.08+_%3*.6);v.visible=p>=0,v.material.opacity=(1-m)**2,v.position.set(Math.cos(y)*b,Math.sin(y)*b-m*m*.4,Math.sin(2*y)*.4)})}});return(s,r)=>n.forEach(o=>o(s.sec,r))}function sb(){let i=dn(1024,1024,(e,t,n)=>{e.translate(t/2,n/2);let s=e.createRadialGradient(0,0,21,0,0,491);s.addColorStop(0,"#fae3fb"),s.addColorStop(.4,"#ff79c4"),s.addColorStop(.79,"#aa4daf"),s.addColorStop(1,"#38193d00"),e.strokeStyle=s;for(let r=0;r<3;r++){e.rotate(fe*2/3),e.lineWidth=23,e.beginPath();for(let o=0;o<460;o++){let a=o*.024;e.lineTo(Math.cos(a)*(42+o),Math.sin(a)*(42+o))}e.stroke()}});return wn(i,!0)}function bg(i,e,t,n){let s=$(i),r=$(s),o=Pt(5846864,.55,.32),a=Pt(3349047,.37,.29),l=$(t.joint.Head);l.name="CyberVisor",l.add(e);let c=t.joint.Portrait,h=dg(e,c.userData.contour,c.userData.lipAnchor),u=new Map,f=new I().fromArray(Nd).sub(new I(0,1.352,.01));e.traverse(M=>{M.isMesh&&(M.layers.set(4),M.material.name==="Visor"&&(M.material.opacity=.53,M.material.depthWrite=!1),M.material.emissive?.getHex()&&u.set(M.material,M.material.emissiveIntensity))});let d=vg(e);l.visible=!1,l.scale.fromArray(Mc);let p=Mg(s,l,f);Dd(r,0,0),Fr(r,n,0,1.259,-1.526,0,2.351,2.309,tt);let x=$(r,0,1.32,2.853,fe);P(x,0,0,-.245,6.72,3.97,.354,a);let g=[[],[],[]];for(let M of[-1,1]){let D=$(r,1.573*M,0,.62,-M*.44);P(D,0,1.442,0,.473,3.1,.451,o,.054),P(D,0,1.537,-.235,.292,2.716,.068,ze,.034);for(let F=0;F<23;F++)P(D,0,.433+.098*F,-.274,.193,.017,.011,F%3===0?tt:Ge);for(let F of[.161,2.774])P(D,0,F,0,.54,.125,.54,bt,.039);for(let F=0;F<7;F++){let N=-1.72+F*.77;P(r,2.33*M,1.586,N,.256,3.222,.749,a,.08),P(r,2.149*M,1.56,N,.069,2.519,.023,F%2?tt:Ve)}P(r,1.8*M,1.21,-1.675,1.26,2.671,.23,o);for(let F=0;F<3;F++)Qe(r,.681*M,1.033+F*.164,.307,.063,.004,tt),be(r,.681*M,1.033+F*.164,.315,.052,.038,o,20).rotation.x=fe/2,g[2-F].push(Dt(s,.681*M,1.033+F*.164,.263,16730552,.421,.427,.3))}P(r,0,3.085,.5,6,.2,6,ze),Xo(r,6,6,.62,1,Pt(3939637,.62,.29));for(let M of[.637,.832,1.145,1.225])Qe(r,0,.015,0,M,.011,M<.86?tt:bt,!0);for(let M of[.747,1.239,1.306,1.374])Qe(x,0,0,0,M,.016,M>1.25?bt:tt),Qe(r,0,2.932,0,M,.046,M>1.25?Ge:tt,!0);let m=Lt(x,0,0,.042,2.58,2.58,sb()),v=$(x);for(let M=0;M<72;M++){let D=$(v);D.rotation.z=fe*M/36,P(D,0,1.318,.087,.017,M%6?.054:.184,.02,M%6?tt:vn)}let _=lg(s,r,t);Mt(r);let y=ib(s),b=zn(s,245,[3.02,2.684,2.83],16749793,.053);b.position.set(0,1.53,.216);let w=Kt(s,-.742,1.616,.27,12280319,2.92,3.7),E=new He(12280319),R=Kt(s,.662,1.315,-.324,16737180,1.07,2.627),S=Dt(s,0,1.075,-.265,16727517,.42,.19,.2);return(M,D,F,N,k,z,V,Y,W=!1)=>{if(d(M,Y,z),s.visible=tu(N),!s.visible&&!V){l.visible=!1,c.morphTargetInfluences[0]=0;return}let ie=iu(N),ae=N<pn,te=M?.sec??(ae?-1:74),we=$o(te,V),qe=.5+.5*Math.sin(D*2.2);c.morphTargetInfluences[0]=U(we,.62,.97);let nt=U(te,8,10)*(1-(V?.48:1)*U(te,64,65.5)),it=p(te,V,we);for(let{p:Q,origin:ee,d:Ee,jaw:Re}of h){Re&&(Q.visible=!W);let at=["pivots","temples","antenna"].includes(Q.userData.family)?it:Re?.72*(1-U(we,.43,.96)):.32*(1-U(te,3.26,5.41));Q.position.copy(ee).addScaledVector(Ee,at)}for(let[Q,ee]of u)Q.emissiveIntensity=ee*(.29+nt*(.89+.52*qe));s.visible&&(_(ie,z?0:D,k,N),y(M||{sec:ae?-10:78},D),g.forEach((Q,ee)=>Q.forEach(Ee=>{Ee.material.opacity=nt*(M?.locked>ee?.98:M?.matched>ee?.66:M?.slot===ee?.35:.09),Ee.material.color.set(M?.locked>ee?16734396:M?.matched>ee?9698047:16730552)})),w.intensity=2+nt*2.475+ie*.48,w.color.set(7859711).lerp(E,U(N,55,80)),R.intensity=.81+nt*.72*qe+k*.83,b.rotation.y=.1*D,m.rotation.z=z?0:D*.241,m.material.opacity=.04+.31*U(N,52,80)+.59*nt,v.rotation.z=z?0:-D*.091,S.visible=F,S.material.opacity=nt*(.09+.08*qe))}}var Hr=(i,e,t)=>i+(e-i)*t,Sg=(i,e,t)=>i+Math.atan2(Math.sin(e-i),Math.cos(e-i))*t,ru=-1.681,su=3.98;function Tg(i,e){let{x:t,z:n,angle:s,time:r,phase:o,walk:a}=i,{headYaw:l,headPitch:c,yaw:h,pitch:u,zoom:f,focus:d}=e;return{x:t,z:n,angle:s,time:r,phase:o,walk:a,headYaw:l,headPitch:c,yaw:h,pitch:u,zoom:f,focus:d,sec:0,side:t>.28?1:-1}}function Tc(i){let e=i.sec,t=i.side,n=t>0?.978:-.812,s=Hr(i.x,n,U(e,0,.79))*(1-U(e,1.36,2.37)),r=Math.min(-1.035,i.z),o=U(e,2.32,3.21),a=U(e,3.21,su),l=Hr(i.z,r,U(e,0,.87))-(r-ru+.443)*U(e,.68,1.78)+(.443-zh(o))*U(e,2.03,2.32),c=Sg(i.angle,Math.PI,U(e,0,.73)),h=Math.sin(Math.PI*o),u=Hr(i.walk,.83,U(e,0,.28))*(1-U(e,1.94,2.35));return{x:s,z:l,sit:o,walk:u,join:a,angle:c,lean:h,side:t}}function kd(i,e,t){let n=i.boarding;n.sec=Math.min(su,n.sec+t);let s=n.sec,{x:r,z:o,walk:a,angle:l,sit:c,lean:h}=Tc(n),u=U(s,0,.78),f=U(s,1.58,3.21),d=r-i.x,p=o-i.z,x=Math.hypot(d,p);x>1e-4&&(i.dirX=d/x,i.dirZ=p/x,i.phase+=Math.PI*x/.495),Object.assign(i,{x:r,z:o,angle:l,walk:a,jog:0,stepLength:.495,real:i.real+t,time:Hr(n.time,45.99,s/su)});let g=Math.atan2(r,3.64+o)*U(s,0,.8),m=Hr(n.headPitch,-.13*h,u),v=e.third?Sg(n.yaw,Math.PI+.68+.167*Math.cos(i.real*.34),U(s,.64,3.21)):Hr(n.headYaw,g,u);return Object.assign(e,{yaw:v,headYaw:e.third?0:v,headPitch:m,pitch:e.third?n.pitch*(1-f):m,zoom:Hr(n.zoom,1,f),focus:n.focus*(1-u),inspect:0}),s>=su}var Qo=Math.PI/180,qs=(i,e,t)=>Math.max(e,Math.min(t,i)),Ys=75*Qo;function wg(i,e,t,n){if(i.centering=!1,i.third){e>=46?i.spin-=t:i.yaw-=t,i.pitch=qs(i.pitch-n,-1.27,1.07);return}let s=1-i.focus*.76;i.yaw=qs(i.yaw-t*s,-Ys,Ys),i.pitch=qs(i.pitch-n*s,-76*Qo,61*Qo)}function Ag(i,e){if(i.third)return;let t=1-Math.exp(-e*(i.centering?5.2:32));i.headYaw=qs(i.headYaw+(i.yaw-i.headYaw)*t,-Ys,Ys),i.headPitch+=(i.pitch-i.headPitch)*t,i.centering&&Math.abs(i.headYaw)+Math.abs(i.headPitch)<.001&&(i.centering=!1),i.focus+=(i.inspect-i.focus)*(1-Math.exp(-e*7.5))}var ou=(i,e)=>e.third?e.yaw:i.angle-Math.PI+e.headYaw;function Eg(i,e,t,n,s,r){let o=ou(i,e),a=Math.cos(o),l=Math.sin(o);if(!e.third&&!e.centering&&(Math.hypot(t,n)>.04||i.walk>.15)){let c=qs(e.headYaw*(1-Math.exp(-s*13)),-s*5.6,s*5.6);i.angle+=c,e.headYaw-=c,e.yaw=qs(e.yaw-c,-Ys,Ys)}i.move(t*a+n*l,n*a-t*l,s,r,!e.third)}function Rg(i,e,t,n,s,r,o,a){let{time:l,real:c,chamber:h}=t,u=!!h||l>=46&&l<180,f=l<46,d=a?0:Math.sin(c*1.63),p=f&&!a?t.walk:0,x=a?0:Vr(l,t.hold),g=u?U(l,56,80)*(1-U(l,158,175)):0,m=h?U(h.sec,6,8)*(1-U(h.sec,65.87,67.6)):0,v=h?U(h.sec,68.23,70.07):0,_=t.imprint&&!h&&l>=154?1-U(l,154.4,159.5):0,y=Math.hypot(n.headYaw,n.headPitch),b=1-U(y,.024,.275),w=a?0:Math.max(v,_)*b,E=u?1:o,R=n.focus*E,S=Math.max(R*b,w),M=s-Math.PI+qs(n.headYaw,-Ys,Ys),D=u&&!a?Math.sin(Math.PI*U(l,46,47.64)):0,F=.018*D,N=h&&!a?U(h.sec,.53,1.99)-U(h.sec,2.04,4.08):0,k=h?U(h.sec,2.16,4.8)*(1-U(h.sec,7.41,8.42)):0,z=h&&!a?Math.sin(U(h.sec,7.73,8.48)*Math.PI):0,V=h&&!a?U(h.sec,7.19,8.47)*(1-U(h.sec,20.5,24)):0,Y=a?0:U(l,173,177.6)-U(l,180.52,185.1),W=(U(l,730.7,733.41)-U(l,734.4,738.8))*b,ie=qs(n.headPitch+(.385*N+.109*k+.026*z+.107*V+.157*W-.042*Y)*b+(r-F)*(1-S)+(.0028*d+.002*p*Math.sin(t.phase*2))*(1-S),-78*Qo,58*Qo);if(i.position.copy(e.eyeOffset),e.joint.Head.localToWorld(i.position),f&&t.walk>.001){i.position.y+=t.walk*(.051+.013*t.jog+.019*Math.cos(2*t.phase))-.005*p*Math.cos(2*t.phase);let Q=t.walk*.029*Math.sin(t.phase);i.position.x+=Math.cos(s)*Q,i.position.z-=Math.sin(s)*Q}i.position.y+=.0018*d+.012*x-.01*D;let ae=.016+.024*U(-ie,.42,1.22),te=p*.007*Math.sin(t.phase);i.position.x+=Math.cos(M)*te-Math.sin(M)*ae,i.position.z-=Math.sin(M)*te+Math.cos(M)*ae,i.rotation.set(ie,M,p*.004*Math.sin(t.phase)+.018*N-.014*z-.012*Y,"YXZ");let we=u?47-5*g-10*m:l>=911?53:l>=767?66:66-22*o;f&&t.boarding&&(we-=19*U(t.boarding.sec,1.78,3.21)),we+=8*N+8*k-3.5*z+Y*10;let qe=U(l,724,732.7)*(1-U(l,909,911));we+=(Math.min(92,Math.max(65,Math.atan(1.42/i.aspect)*2/Qo))-we)*qe,we+=7*W,we+=Math.min(12,Math.max(0,(1-i.aspect)*21)),we-=x*3.6;let nt=h?.keepVisor||t.keepVisor?13.4:u?6.65:4.65,it=Math.max(w,R*b);we+=(nt-we)*it,we*=1-.56*n.focus*(1-E*b),i.fov=we,i.near=.012}function Cg(i,e,t){let n=dn(1024,512,(ye,xe,A)=>{ye.fillStyle="#180f22",zs(ye,50,36,xe-100,312),ye.font="bold 112px Consolas,monospace",ye.textAlign="center",ye.fillText("DLF \xB7 "+xs,xe/2,470)}),s=wn(n,!0),r={value:0},o={value:new gt},a={value:0},l={value:new I};s.side=fn,s.polygonOffset=!0,s.polygonOffsetFactor=-1,s.polygonOffsetUnits=-1,s.onBeforeCompile=ye=>{Object.assign(ye.uniforms,{stripe:o,typeX:a,heat:l,showcase:r}),ye.fragmentShader=`uniform float showcase; uniform vec4 stripe; uniform vec3 heat; uniform float typeX;
`+ye.fragmentShader.replace("#include <map_fragment>",`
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
    `)};let c=X0(t.joint.Costume,s),h=Array.from({length:49},(ye,xe)=>Array.from({length:5},(A,T)=>Ur(c,xe/48,T/4))),u=Ur(c,.5,.49),f=Ur(c,.37,.5),d=Ur(c,.63,.5),p=Ur(c,.5,.88),x=Ur(c,.5,.12),g=$(i),m=$(g),v=ei(16726093),_=ei(12253945),y=$(m,1.52,0,-73);P(y,0,1.22,0,.335,2.44,.43,ze,.047),P(y,-.176,1.56,0,.058,1.61,.29,ln,.025);for(let ye of[-1,1])P(y,-.179,1.56,.178*ye,.019,1.56,.016,Ve);P(y,-.16,2.03,0,.45,.32,.42,ct,.054);for(let ye=0;ye<6;ye++)P(y,-.11,1.74-ye*.072,-.222,.071,.027,.009,ye<2?Ve:ln);Mt(m);let b=$(g);P(b,0,0,-.086,.115,.11,.171,ct,.018);for(let[ye,xe,A,T]of[[-.16,.072,.049,ze],[-.047,.066,.036,ln],[-.025,.043,.028,bt],[-.009,.035,.016,ze],[-.001,.022,.006,v]])be(b,0,0,ye,xe,A,T,28).rotation.x=fe/2;Qe(b,0,0,.003,.028,.002,_);for(let ye of[-1,1])P(b,ye*.058,0,-.085,.007,.018,.09,v);let w=be(g,0,0,0,.047,1,Pt(8556964,.73,.25)),E=be(g,0,0,0,.081,1,ct),R=28e-5,S=79e-5,M=be(g,0,0,0,R,1,ei(16733284),10),D=be(g,0,0,0,S,1,new Bt({color:16717113,transparent:!0,opacity:.46,depthWrite:!1}),10),F=Dt(g,0,0,0,16720185,.016,.012,.9),N=Dt(g,0,0,0,16777180,.0042,.0042,1),k=Dt(g,0,0,0,16743236,.021,.0014,.86),z=Dt(b,0,0,.008,16718650,.085,.078,.82),V=Qt(g,new Si(16720194,0,.082,1.4)),Y=new I(0,1,0),W=new I;function ie(ye,xe,A){W.subVectors(A,xe),ye.position.lerpVectors(xe,A,.5),ye.scale.y=W.length(),ye.quaternion.setFromUnitVectors(Y,W.normalize())}let ae=new Ot(18,2,.007,.28);ae.layers.set(2);for(let ye of[M,D,F,N,k,V,b])ye.traverse(xe=>xe.layers.enable(2));let te=$(g);P(te,0,0,-.042,1.74,1.077,.078,ze,.04),P(te,0,0,-.011,1.677,1.017,.031,ct,.021);let we=Lt(te,0,.024,.009,1.59,.795,594721),qe=P(te,-.738,-.443,.012,.047,.022,.012,Ve),nt=Ht(te,0,-.437,.018,.574,"DLF  /  9574   \xB7   LASER","","#afecff",null,66),it=Ht(te,0,-.437,.018,.574,"DLF  /  9574   \xB7   PASS","","#99ffe1",null,65);for(let ye of[-1,1])P(te,ye*.753,1.57,-.084,.05,2.31,.066,ln),P(te,ye*.839,0,.01,.012,.638,.009,Ve);Mt(te);let Q=$(te,0,.024,.019),ee=$(Q);for(let ye of[-1,1])for(let xe of[-1,1])P(ee,.432*ye,.267*xe,0,.065,.005,.001,_),P(ee,.463*ye,.238*xe,0,.004,.061,.001,_);P(Q,0,-.371,0,1.47,.01,.001,ct);let Ee=P(Q,0,-.371,.002,1,.01,.001,Ve),Re=P(Q,0,0,0,.006,.492,.001,di);Dt(Re,0,0,.001,6225870,9,1.1,.46);let Te=new I(1.33,2.03,-73),at=new I,mt=new I,O=new I,ce=new I,re=new I,se=new I,G=new I,pe=new I,ne=new I,_e=null;return function(xe,A,T){let H=xe.time,K=A?Ed(xe):1;if(r.value=A?0:1,c.visible=K>.035,K===1&&(a.value=1),g.visible=A&&H>=682&&H<729,!g.visible){l.value.z=0;return}let he=U(H,695,698.8)*(1-U(H,703.25,705.23)),Z=he>.001,Ie=W0(K),ue=xe.laserOn&&xe.waiting?.[1]==="mark";o.value.set(Ie.left,Ie.right,Ie.v,Ie.down?1:-1),a.value=K===1?1:Ie.text>0?Ie.u:0,l.value.set(Ie.u,Ie.v,ue?.97:0),t.model.updateMatrixWorld(!0),u(at),O.subVectors(d(G),f(pe)).normalize(),ce.subVectors(p(G),x(pe)).normalize(),mt.crossVectors(O,ce).normalize(),ce.crossVectors(mt,O).normalize();let De=Ie.u*48,Ue=Ie.v*4,le=Math.floor(De),Ae=Math.floor(Ue);re.lerpVectors(h[le][Ae](G),h[le+1][Ae](pe),De-le),ne.lerpVectors(h[le][Ae+1](G),h[le+1][Ae+1](pe),De-le),re.lerp(ne,Ue-Ae).addScaledVector(mt,6e-4);let Xe=U(K,0,.052)*(1-U(H,700,700.56));b.position.copy(at).addScaledVector(mt,.327-.083*Xe).addScaledVector(O,-.122+.052*(Ie.u-.5)).addScaledVector(ce,.048+.02*(Ie.v-.5)),b.position.lerp(se.set(1.077,2.03,-73),1-he*(1-U(H,700.32,702.13))),b.lookAt(Z?re:G.set(0,2.03,-73)),se.set(0,0,-.177),b.localToWorld(se),ie(w,Te,se),ie(E,Te,G.lerpVectors(Te,se,.42)),M.visible=D.visible=F.visible=N.visible=k.visible=ue;let Le=Ie.draw?1:.22;if(V.intensity=ue?.0035*Le:0,z.material.opacity=ue?.72+.2*Le:.22,ue&&(ie(M,b.position,re),ie(D,b.position,re),M.scale.x=M.scale.z=R*(T?5.7:1),D.scale.x=D.scale.z=S*(T?5.2:1),F.scale.setScalar(T?.058:.014),N.scale.setScalar(T?.012:.0042),F.position.copy(re),N.position.copy(re),k.position.copy(re),V.position.copy(re).addScaledVector(mt,.008),F.material.opacity=(.84+.15*Math.sin(xe.real*41))*Le,k.material.opacity=N.material.opacity=Le,M.material.color.set(Ie.draw?16735328:9121851),D.material.opacity=.39*Le),te.visible=Z&&!T,!te.visible)return;let Se=U(H,703.25,705.23);if(te.position.set(1.79*Se,1.886+2.15*(1-U(H,695,698.8))+.218*Se,-74.56+.499*Se),te.rotation.set(-.072,-Se*1.33,0),qe.material=K>=1?di:ue?v:Ve,Ee.material=qe.material,Ee.scale.x=1.47*K,Ee.position.x=.735*(K-1),ee.scale.setScalar(1.24-.24*he+.045*Math.sin(K*fe)),Re.visible=H>700.04&&H<701.27,Re.position.x=.441-.882*U(H,700.04,701.27),nt.visible=K<1,it.visible=!nt.visible,!_e){let B=navigator.maxTouchPoints?640:960;_e=new Un(B,B/2,{samples:navigator.maxTouchPoints?0:2}),we.material=wn(_e.texture),we.material.side=fn}ae.position.copy(at).addScaledVector(mt,.124-.008*Math.sin(K*fe)).addScaledVector(ce,.004),ae.up.copy(ce),ae.lookAt(at);let Ye=e.getRenderTarget();e.setRenderTarget(_e),e.render(i,ae),e.setRenderTarget(Ye)}}function wc(i,e){let t=e[0].world.clone().invert(),n=[],s=m0(e.map(({world:u,width:f,height:d,oval:p})=>{let x=p?new Da(1,96).scale(f/2,d/2,1):new bi(f,d);return x.computeBoundingBox(),n.push(x.boundingBox.clone().applyMatrix4(u)),x.applyMatrix4(new $e().multiplyMatrices(t,u))})),r=navigator.maxTouchPoints>0,o=new cc(s,{color:12238273,clipBias:.001,textureWidth:r?1024:1664,textureHeight:r?800:1080,multisample:r?0:2});o.getRenderTarget().texture.type=jn,o.matrixAutoUpdate=!1,o.matrix.copy(e[0].world);let a=o.onBeforeRender,l=new Ot;o.onBeforeRender=function(u,f,d){if(!d.view?.offsetX)return a.call(this,u,f,d);l.matrixWorld.copy(d.matrixWorld),l.far=d.far,l.projectionMatrix.copy(d.projectionMatrix),l.projectionMatrix.elements[8]*=-1,a.call(this,u,f,l)},o.camera.layers.enable(1),o.camera.layers.enable(2),o.camera.layers.enable(4),o.layers.set(3),i.add(o);let c=new Ns,h=new $e;return(u,f,d=0,p=0)=>{if(!f){o.visible=!1;return}(o.matrix.elements[14]!==e[0].world.elements[14]+d||o.matrix.elements[13]!==e[0].world.elements[13]+p)&&(o.matrix.elements[14]=e[0].world.elements[14]+d,o.matrix.elements[13]=e[0].world.elements[13]+p,o.matrixWorldNeedsUpdate=!0),c.setFromProjectionMatrix(h.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse)),o.visible=d!==0||p!==0||n.some(x=>c.intersectsBox(x))}}async function Ig(i,e,t){let n=new Nh({canvas:i,antialias:!0,powerPreference:"high-performance",alpha:!1});n.outputColorSpace=Vt;let s=new ur,r=new Ot(55,1,.024,48),o=k0(n,s);s.background=new He(1188142),s.fog=new Aa(1056305,.051);let a=await Td(e),l=Vh(a);s.add(l.model);let c=[],h=[],u=ig(s,c),f=sg(s),d=j0(s,h,a),p=Cg(s,n,l),x=ng(l),g=[],m=$(s);Fr(m,g,0,1.68,-74.5,0,2.65,2.41);let v=wc(s,g),_=$(s,0,.578,-73),y=$(s,0,0,-74.51);be(_,0,-.074,0,.526,.142,ze,64),Qe(_,0,.001,0,.495,.008,Ve,!0),Qe(_,0,-.007,0,.522,.012,Ge,!0);for(let G=0;G<48;G++){let pe=$(_,0,0,0,G*fe/24);P(pe,0,.001,.456,.009,.003,G%6?.022:.049,G%6?Ge:tt)}Mt(_);for(let G of[-1,1])P(y,G*1.441,2.556,0,.084,4.17,.1,ze,.016),P(y,G*1.441,2.65,.054,.018,3.82,.018,Ve),P(m,G*1.442,1.672,-74.51,.124,1.355,.17,Ge,.018),P(m,G*1.442,1.672,-74.419,.029,.576,.019,tt);let b=P(m,0,1.72,-74.472,2.636,.008,.006,Ve),w={turn:0,height:.88,angle:-.19,field:41,dist:2.56,orbitFov:47,offset:0},E=new I,R=new Ot,S,M=wc(s,c),D=wc(s,h),F=[],N=bg(s,await Td(t),l,F),k=wc(s,F);r.layers.enable(3),l.joint.Portrait.layers.set(1),l.joint.Lily.layers.set(1),l.joint.Costume.layers.set(2),l.joint.Silk.layers.set(2);let{storage:z,frame:V,exit:Y,update:W}=rg(s),ie=cg(s),ae=wc(s,[ie.mirror]),te=gs(s,0,.023,0),we=["L","R"].map(G=>({ankle:l.joint["Foot"+G],mesh:gs(s,0,.018,0,.33,.466)})),qe=$(s),nt=Qe(qe,0,0,0,.562,.007,Ve),it=Dt(qe,.26,.307,.11,fi,1.64,1.21,.35);Dt(qe,-.35,.12,.01,61149,1.8,1.52,.42);let Q=Kt(qe,.23,.087,1.91,16763346,1.72,3.5),ee=new I,Ee=matchMedia("(prefers-reduced-motion: reduce)"),Re=0,Te=0,at=0,mt;function O(){let G=i.clientWidth||innerWidth,pe=i.clientHeight||innerHeight,ne=Math.min(devicePixelRatio,1.6,Math.sqrt((navigator.maxTouchPoints?105e4:23e5)/(G*pe)));G===Re&&pe===Te&&at===ne||(Re=G,Te=pe,at=ne,n.setPixelRatio(ne),n.setSize(Re,Te,!1),r.aspect=Re/Te,r.updateProjectionMatrix())}let ce=s.background;function re(G,pe,ne,_e){O();let ye=pe==="playing"&&G.boarding?Tc(G.boarding):null;if(!ne.third&&G.chamber&&pe==="playing"){let A=G.chamber.sec,T=1-U(A,3.9,5.96)*(1-U(A,69.76,71.61));ne={...ne,headYaw:ne.headYaw*T,headPitch:ne.headPitch*T,focus:ne.focus*T}}if(!ye?.join){se(G,pe,ne,_e,ye);return}let xe=Math.round(Te*(1-ye.join));n.setScissorTest(!0);try{xe>0&&(n.setScissor(0,0,Re,xe),se(G,pe,ne,_e,ye)),n.setScissor(0,xe,Re,Te-xe),se({...G,time:46},pe,ne,_e,ye)}finally{n.setScissorTest(!1),n.setScissor(0,0,Re,Te)}}function se(G,pe,ne,_e,ye){let xe=pe==="menu"||pe==="select",A=xe?310:G.time,T=G.real,H=Ei(A),K=!xe&&G.chamber,he=!xe&&G.waiting?.[1]==="fitting";he&&!ne.third&&(ne={...ne,third:!1,headPitch:0,headYaw:0,focus:0}),r.view?.enabled&&r.clearViewOffset();let Z=U(A,703.25,707)*(1-U(A,707.12,709.92)),Ie=U(A,704.18,706.45)*(1-U(A,707.6,710));m.visible=Ie>0&&!ne.third,y.visible=Ie>0,m.position.y=3.51*(1-Ie),b.visible=A>=706.1&&A<707,b.position.y=2.84-2.32*U(A,706.1,707),_.visible=Z>0,_.position.y=.578-.41*(1-Z);let ue=!xe&&A<46,De=ue,Ue=xe||A>=265&&A<767,le=!xe&&tu(A),Ae=!xe&&!!(K?.keepVisor||G.keepVisor),Xe=A>=767&&A<911,Le=A>=911;u.root.visible=De,f.root.visible=H===2,d.root.visible=Ue,ie.hall.visible=Le,z.visible=Xe,qe.visible=xe;let Se=0,Ye=0,B=0,de=fe;Ue&&(B=d.update(A,T,G,xe),Ye=.58),De&&(u.update(A,T),B=ue?G.z:-1.68,Se=ue?G.x:0,de=ue?G.angle:fe),H===2&&f.update(A,T),Xe&&W(A,T,!ne.third),Xe&&(de=fe-.51*U(A,899,902)-Math.max(-.58,Math.min(.58,G.spin)),Ye=.13+G.lift,V.rotation.y=de-fe,V.position.y=Ye,V.visible=!0),Le&&(de=fe,B=1.16,Ye=.18,ie.update(A,T,ne.third,G.returning));let Me=ne.third,Oe=!xe&&!Me,me=ue?-.164:le?-.113:-.056,oe=0;if(ye&&(me=-.164+.051*ye.sit),Ue&&!xe){let et=[[311,320,358,374],[411,420,447,457],[482,489,542,547],[547,554,588,593],[641,652,688,697],[715,724,750,758]];for(let[Je,kt,Jt,Ki]of et)oe-=(U(A,Je,kt)-U(A,Jt,Ki))*fe*.5;de=fe+oe,d.turn(de),me-=.072*Math.abs(Math.sin(oe))}Xe&&(me-=.18*U(A,899,903)),Le&&(me=-.148-.067*U(A,915,919));let Fe=V0(A);ye&&(Fe.sit=ye.sit),le&&(Fe.sit=1-U(A,175.24,178.44),B=-zh(Fe.sit)),xe?(mt??=B0(),l.fx.imprint.value=mt(_e),Ye=.729,de=.37+Math.sin(T*.33)*.053,Object.assign(Fe,{look:-.39,pitch:.022,wind:.15+.068*Math.sin(T),gesture:0})):(mt=null,l.fx.imprint.value=K?U(K.sec,66.19,66.74):G.neon?1:0,Object.assign(Fe,{look:Oe?ne.headYaw*.75*(1-Fe.freeze):0,pitch:-(Oe?ne.headPitch*.61:ne.pitch*.24)*(1-Fe.freeze),gesture:A>=315?G.pose:0,phase:G.phase,walk:ue?G.walk:0,jog:G.jog,stepLength:G.stepLength,lateral:G.dirX*Math.cos(de)-G.dirZ*Math.sin(de),forward:G.dirX*Math.sin(de)+G.dirZ*Math.cos(de)})),l.model.position.set(Se,Ye,B),l.model.rotation.y=de,Fe.inhale=Vr(A,G.hold),l.pose(T,Fe),xe&&(l.joint.ArmL.rotation.y+=.39,l.joint.ArmL.rotation.x-=.086),x(G.kit,A,T,Ee.matches,ne.third),N(K,T,ne.third,A,Fe.inhale,Ee.matches,Ae,G.reflectedLine,A>=707&&G.visorOpen),r.layers.disable(1),r.layers.enable(2),r.layers.disable(4),Oe||r.layers.enable(1),(!Oe||K&&$o(K.sec,Ae)<.86)&&r.layers.enable(4),te.visible=ue||H===2,te.position.set(Se,.02,B),te.material.opacity=ue?.54:.88;for(let{ankle:et,mesh:Je}of we)Je.visible=ue||le,Je.visible&&(ee.set(0,0,.051),et.localToWorld(ee),Je.position.set(ee.x,.019,ee.z),Je.rotation.set(-fe*.5,de,0,"YXZ"),Je.material.opacity=.91-.73*U(ee.y,.132,.234));ce.set(Le?4404281:Xe?131333:1253167),s.fog.color.set(xe?1385272:Le?2628930:Xe?131332:1320764),s.fog.density=xe?.107:Xe?.152:De?.055:Le?.026:.044;let rt=Xe?.315+.12*U(A,890,902):H===2?.49:xe?.79:Le?.31+.43*U(A,911,913):1;if(s.environmentIntensity=rt*.84,s.children[0].intensity=.83*rt,o.key.intensity=1.5*rt,o.rim.intensity=(xe?2.5:1.24)*rt,r.near=.024,xe){let et=r.aspect<.88,Je=et?2.18:1.79;qe.position.set(.013,Ye+1.255,B-.34),nt.rotation.y=.11,it.material.opacity=.34+.06*Math.cos(T),r.position.set(.13+Math.sin(T*.26)*.027,Ye+1.298,B+Je);let kt=et?-.062:Math.max(-.69,-.225*r.aspect);r.lookAt(kt,Ye+(et?.997:1.202),B),r.fov=et?39:34}else if(Me){let et=le?U(A,78,87)-U(A,148,158):0,Je=U(A,695,699)*(1-U(A,705,710)),kt=ye?.sit||0,Jt=(le?1.85-.683*et:ue?2.84-.99*kt:Le?2.94:Xe?2.84:H===2?2.14:2.666+.66*U(A,724,732)-1.13*Je)*ne.zoom,Ki=ue?ne.yaw:fe+ne.spin-.53*Je-(.78-.408*U(A,731,735))*(U(A,720,727)-U(A,745,751))+oe*(Ue?H===5?1.39:.8:0)+(le?.19+.49*(1-U(A,86,92))+.167*Math.cos(T*.34):0),Hn=Math.min(1.36,Math.max(-.52,(ue?.181+.005*kt:Le?.117:.186)-ne.pitch));if(ee.set(Se,Ye+(le?.863+.149*et+.18*U(A,175,179):H===2?.873:ue?1.021-.158*kt:.946),B),ee.x+=.214*Je,ee.y+=.216*Je+.505*(U(A,728,732)-U(A,734,738)),r.position.set(Se+Math.sin(Ki)*Jt*Math.cos(Hn),ee.y+Math.sin(Hn)*Jt,B+Math.cos(Ki)*Jt*Math.cos(Hn)),De&&(r.position.z=Math.min(4.95,Math.max(-3.449,r.position.z)),r.position.x=Math.max(-4.43,Math.min(4.43,r.position.x))),Ue&&(r.position.x=Math.min(2.18,r.position.x),H===5&&Math.abs(r.position.z+38.92)<1.44&&(r.position.x=Math.min(1.494,r.position.x))),De&&r.position.z<.32&&(Math.abs(Se)>1.17?r.position.z=.32:r.position.x=Math.max(-1.19,Math.min(1.19,r.position.x))),H===2&&r.position.clampLength(0,2.62),ye)r.position.z=Math.max((ue?ru:0)-1.405,r.position.z),r.position.x=Do.clamp(r.position.x,-1.132,1.132);else if(le){r.position.z=Math.max(-1.405,r.position.z);let ws=1.132+2*U(A,46,48);r.position.x=Do.clamp(r.position.x,-ws,ws)}r.position.y=Math.max(.25,Math.min(De?2.59:4.264,r.position.y)),r.lookAt(ee),r.fov=le?47-11*et:ue?57-10*kt:47+10*U(A,724,734)*(1-U(A,754,764)),De&&ye&&(r.fov+=19*U(G.boarding.sec,1.47,2.11)*(1-U(G.boarding.sec,2.28,3.21)))}else{let et=Ue&&H!==7?Math.abs(Math.sin(oe)):0;if(Rg(r,l,G,ne,de,me,et,Ee.matches),K&&!Ee.matches){let Je=U(K.sec,9,14.5)*(1-U(K.sec,20.5,24.5));r.fov-=Je*5.5}if(K&&K.sec>=24.5){let Je=U(K.sec,24.5,27.1)*(1-U(K.sec,65.79,67.37)),kt=36+K.slot*5,Jt=K.mode==="reply"?U(K.sec,kt,kt+.48)*(1-U(K.sec,kt+2.86,kt+3.74)):K.mode==="end"?U(K.sec,60.8,61.6)*(1-U(K.sec,62.45,63.8)):0;r.fov+=(14.3-3.3*Jt-r.fov)*Je,r.rotation.x+=(-.051+.013*Jt-r.rotation.x)*Je}}if(Me&&!xe&&En(K)&&(r.fov=r.aspect<1?58:48,r.setViewOffset(Re,Te,Re<Te?0:-Re*.19,Re<Te?Te*.225:0,Re,Te)),Me&&!xe&&r.aspect<.85&&(r.fov+=11),Z){let et=Re<Te,Je=G.kitFrame||(G.kitClose?1:0),kt=[[.9,et?-.223:-.204,et?80:44,2.71,48,0],[1.456,-.006,et?32:17.1,1.07,39,0],[1.316,-.047,et?17:9.7,.85,30,0],[.96,-.164,et?43:23,1.87,39,.147]][Je],Jt=Ee.matches||G!==S?1:1-Math.exp(-_e*9.2),[Ki,Hn,ws,Lc,Dc,Xr]=kt;for(let[Zs,Js]of Object.entries({height:Ki,angle:Hn,field:ws,dist:Lc,orbitFov:Dc,offset:Xr}))w[Zs]+=(Js-w[Zs])*Jt;w.turn+=Ko((G.kitAngle||0)-w.turn)*Jt,S=G;let ea=Ko(w.turn)*Z;l.model.rotation.y+=ea,_.rotation.y=ea;let qr=et?0:Re*.181,Nc=et?Te*.22:0;if(Me){let Zs=fe+ne.spin*(1-Z),Js=.046-ne.pitch,ta=w.dist*ne.zoom;ee.set(Se,Ye+w.height,B),E.set(Se+Math.sin(Zs)*ta*Math.cos(Js),ee.y+Math.sin(Js)*ta,B+Math.cos(Zs)*ta*Math.cos(Js)),R.position.copy(E),R.lookAt(ee),r.position.lerp(E,Z),r.quaternion.slerp(R.quaternion,Z),r.fov+=(w.orbitFov*(et?1.74:1)-r.fov)*Z}else r.rotation.x+=(w.angle-r.rotation.x)*Z,r.rotation.y*=1-Z,r.fov+=(w.field-r.fov)*Z,he&&r.layers.disable(2);let Uc=w.offset/(2*Math.tan(r.fov*fe/360)*(Me?w.dist:3.09));r.setViewOffset(Re,Te,(qr+(Me?1:-1)*Te*Uc)*Z,Nc*Z,Re,Te)}else S=null;r.updateProjectionMatrix(),r.updateMatrixWorld(),M(r,De,ye?.sit*(3.64+ru-1.526)||0),k(r,le),v(r,m.visible,0,m.position.y),D(r,Ue&&!xe),ae(r,Le&&Oe),p(G,!xe,Me),n.render(s,r)}return{draw:re,renderer:n,cam:r,hero:l,exit:Y}}var au={step:[.89,1.34],step2:[1.94,2.44],button:[4.41,5.18],latch:[6.862,7.53],press:[8,11.2],laser:[12,15.54],mist:[16,18.4],water:[20,23.96],fan:[24.11,26.91],pack:[28,30.9],seal:[30.81,31.99],equip:[0,2.36],bell:[3,5.94],power:[6,8.99],pearl:[16.02,16.82],burst:[18.04,19.47]};function Ks(i,e,t,n=0,s=.71){let r=i.createBiquadFilter();return r.type=e,r.frequency.value=t,r.Q.value=s,r.gain.value=n,r}function zd(i,e,t,n,s,r){let o=i.createDynamicsCompressor();for(let[a,l]of Object.entries({threshold:e,knee:t,ratio:n,attack:s,release:r}))o[a].value=l;return o}var cu=class{constructor(e,t){this.bank=e,this.pref=t,this.speech=new Audio,this.raw=new Audio,this.raw.src="data:audio/mpeg;base64,"+e.original,this.transients=new Set,this.epoch=0,this.line="",this.origOn=!1}start(){if(!this.ctx){let e=this.ctx=new AudioContext,t=zd(e,-5,5,8,.003,.14),n=e.createGain(),s=e.createWaveShaper();n.gain.value=.39,s.curve=Float32Array.from({length:4097},(f,d)=>{let p=d/1024-2,x=Math.abs(p);return x<=.64?p:Math.sign(p)*(.64+.19*Math.tanh((x-.64)/.19))}),s.oversample="2x",t.connect(n).connect(s).connect(e.destination),this.voice=e.createGain(),this.voice.connect(t),this.dialog=e.createGain();let r=e.createGain();r.gain.value=1.19,this.dialog.connect(Ks(e,"highpass",78)).connect(Ks(e,"peaking",285,-1.25,.9)).connect(Ks(e,"peaking",2650,1.55,.76)).connect(zd(e,-15,9,2,.008,.15)).connect(r).connect(this.voice);let o=this.reflections=e.createGain();o.gain.value=0;let a=e.createConvolver(),l=e.createBuffer(2,Math.floor(e.sampleRate*1.36),e.sampleRate),c=9574;for(let f=0;f<2;f++){let d=l.getChannelData(f);for(let p=0;p<d.length;p++){c=Math.imul(1664525,c)+1013904223|0;let x=p/e.sampleRate-.032;d[p]=x>0?c/2147483648*Math.exp(-4.6*x)*Math.min(1,95*x):0}}a.buffer=l;let h=e.createGain();h.gain.value=.29;let u=this.dialog.connect(o).connect(Ks(e,"highpass",255)).connect(Ks(e,"lowpass",5900));u.connect(a).connect(h).connect(this.voice);for(let[f,d,p]of[[.152,.21,-.55],[.291,.148,.63],[.48,.078,-.29]]){let x=e.createDelay(),g=e.createGain(),m=e.createStereoPanner();x.delayTime.value=f,g.gain.value=d,m.pan.value=p,u.connect(x).connect(g).connect(m).connect(this.voice)}e.createMediaElementSource&&(this.foreground=e.createMediaElementSource(this.speech),this.foreground.connect(this.dialog),this.archive=e.createMediaElementSource(this.raw),this.archive.connect(Ks(e,"highpass",56)).connect(zd(e,-14,8,1.8,.012,.2)).connect(this.voice)),this.mix=e.createGain(),this.duck=e.createGain(),this.mix.connect(this.duck).connect(t),this.air=e.createGain(),this.air.gain.value=0,this.wind=Ks(e,"lowpass",1600),this.air.connect(Ks(e,"highpass",190)).connect(this.wind).connect(this.mix),this.room=e.createStereoPanner(),this.room.connect(this.mix),this.motor=e.createGain(),this.motor.gain.value=0,this.motor.connect(this.room),this.pool=e.createGain(),this.pool.gain.value=0,this.pool.connect(this.mix),this.ready=Promise.all(["foley","belt","gear","bath"].map(async f=>{this[f]=await e.decodeAudioData(Sd(this.bank[f]))})).then(()=>{let f=e.createBufferSource();f.buffer=this.belt,f.loop=!0,f.loopStart=.5,f.loopEnd=17.5,f.connect(this.motor),f.start();let d=e.createBufferSource();d.buffer=this.bath,d.loop=!0,d.loopStart=.88,d.loopEnd=15.55,d.connect(this.pool),d.start(0,.88)})}this.ctx.resume(),this.level()}level(){let{mute:e,voiceVolume:t,effectVolume:n}=this.pref;this.raw.volume=this.speech.volume=this.foreground?1:e?0:t*.01,this.ctx&&(this.voice.gain.setTargetAtTime(e?0:t*.01,this.ctx.currentTime,.012),this.mix.gain.setTargetAtTime(e?0:n*.01,this.ctx.currentTime,.012),this.ducking=null)}balance(){let e=!this.pref.mute&&this.pref.voiceVolume>0&&(!this.speech.paused||!this.raw.paused);e!==this.ducking&&(this.ducking=e,this.duck.gain.setTargetAtTime(e?.53:1,this.ctx.currentTime,e?.052:.32))}face(e){if(!this.room)return;let t=.62*Math.sin(e);Math.abs(t-(this.lastPan||0))<.004||(this.lastPan=t,this.room.pan.setTargetAtTime(t,this.ctx.currentTime,.067))}stop(){this.origOn=!1,this.speech.pause(),this.raw.pause(),this.ctx&&this.ctx.suspend()}reset(){this.marking(!1),this.inhaling=null,this.origOn=!1,this.raw.pause(),this.speech.pause(),this.line="",this.epoch++;for(let e of this.transients)e.stop();this.transients.clear(),this.pool&&(this.pool.gain.cancelScheduledValues(this.ctx.currentTime),this.pool.gain.setValueAtTime(0,this.ctx.currentTime))}mixCue(e){let t=this.ctx.currentTime,n=/^cv(R[123]|Oath)/.test(e);this.reflections.gain.setValueAtTime(n?1:0,t),this.dialog.gain.setValueAtTime((this.bank.voices[e].gain||1)*(n?.93:1),t)}cue(e,t=1,n=0){let s=this.bank.voices[e];!s||!this.ctx||this.pref.mute||(this.origOn&&(this.raw.pause(),this.origOn=!1),this.speech.pause(),this.mixCue(e),this.speech.src="data:audio/"+s.mime+";base64,"+s.data,n>0&&(this.speech.currentTime=n),this.speech.playbackRate=Math.min(2,Math.max(1,t)),this.speech.preservesPitch=!0,this.speech.play().catch(()=>{}),this.line=String(e))}remaining(e){return!e||this.pref.mute||this.line!==e||this.speech.paused||this.speech.ended?0:Math.max(.01,((this.speech.duration||this.bank.voices[e].duration)-this.speech.currentTime)/this.speech.playbackRate)}resumeLine(){this.line&&!this.speech.ended&&this.speech.play().catch(()=>{})}source(e,t,n,s,r,o,a){let l=this.ctx,c=l.createBufferSource(),h=l.createGain(),u=l.createStereoPanner();return c.buffer=this[e],u.pan.setValueAtTime(t,r),u.pan.linearRampToValueAtTime(n,r+s),c.connect(h).connect(u).connect(a),h.gain.setValueAtTime(0,r),h.gain.linearRampToValueAtTime(o,r+.009),h.gain.setValueAtTime(o,r+s*.78),h.gain.linearRampToValueAtTime(0,r+s),this.transients.add(c),c.onended=()=>{this.transients.delete(c),c.disconnect(),h.disconnect(),u.disconnect()},c}afterDecode(e){let t=this.epoch;this.ready.then(()=>{t===this.epoch&&e()})}inhale(e){if(!this.foley||this.pref.mute)return;let t=this.ctx.currentTime;if(!this.inhaling&&e>.003){let n=this.inhaling=this.ctx.createBufferSource();n.buffer=this.foley,n.loop=!0,n.loopStart=au.mist[0]+.15,n.loopEnd=au.mist[1]-.21,n.connect(this.air),n.start(t,n.loopStart),this.transients.add(n),n.onended=()=>{this.transients.delete(n),n.disconnect()}}this.inhaling&&(this.inhaling.playbackRate.setTargetAtTime(.68+.32*e,t,.055),this.wind.frequency.setTargetAtTime(1300+2450*e,t,.08),this.air.gain.setTargetAtTime(.46*Math.sqrt(e)*(1-e**6),t,.045),e<=.003&&(this.inhaling.stop(t+.21),this.inhaling=null))}marking(e,t=0){if(!e||this.pref.mute){this.laser&&(this.laser.stop(),this.laser=null);return}if(this.laser){let a=t<.035?.78:t<.806?1.07+.068*Math.sin(t*245):1.28;this.laser.playbackRate.setTargetAtTime(a,this.ctx.currentTime,.021);return}if(!this.foley)return;let[n,s]=au.laser,r=this.ctx.currentTime,o=this.source("foley",-.29,-.19,4,r,.42,this.room);o.loop=!0,o.loopStart=n,o.loopEnd=s,o.start(r,n),this.laser=o}play(e,t=.57,n=1,s=0){let r=au[e];if(!this.ctx||!r||this.pref.mute)return;let o=["equip","bell","power"].includes(e)?"gear":["pearl","burst"].includes(e)?"bath":"foley";if(!this[o])return this.afterDecode(()=>this.play(e,t,n,s));let a=o==="foley"&&!["button","step","step2"].includes(e),l=this.ctx.currentTime,c=this.source(o,s,s,(r[1]-r[0])/n,l,t,a?this.room:this.mix);c.playbackRate.value=n,c.start(l,r[0],r[1]-r[0])}sync(e,t,n,s=0){if(!this.ctx)return;let r=this.pref.track==="original",o=r&&!n&&!this.pref.mute&&this.speech.paused,a=Math.max(0,Math.min(1,(s-7)/4,(69-s)/5));this.pool.gain.setTargetAtTime(a*30,this.ctx.currentTime,.17),this.motor.gain.setTargetAtTime((e<180?.045:e>764?.094:.28)*(o?.36:1)*(1-a),this.ctx.currentTime,.16),o?(Math.abs(this.raw.currentTime-e+26)>.4&&(this.raw.currentTime=e-26),this.raw.playbackRate!==t&&(this.raw.playbackRate=t),this.origOn||(this.origOn=!0,this.raw.play().catch(()=>{}))):this.origOn&&(this.origOn=!1,this.raw.pause()),this.balance()}};function Pg(i,e,t,n){let s={...Object.fromEntries(e.script),...e.actions},r=i.querySelector("#line"),o=i.querySelector("#reply"),a=matchMedia("(prefers-reduced-motion: reduce)");function l(c,h){if(c.textContent!==h){if(c===r&&h){let u=h.match(/[^，。？！]+[，。？！]*/gu)||[h];c.replaceChildren(...u.map(f=>{let d=document.createElement("i");return d.textContent=f,d}))}else c.textContent=h;!h||a.matches||(c.getAnimations().forEach(u=>u.cancel()),c.animate([{opacity:.38},{opacity:1}],{duration:125,easing:"ease-out"}))}}return(c,h,u="")=>{if(!n.captions){i.hidden=!0;return}let f=e.voices[c],d=s[c]||"";if(f&&d){let g=t.line===c&&!t.pref.mute,m=g&&t.speech.currentTime>0?t.speech.currentTime:h,v=g&&t.remaining(c)>0,_=Math.max(2.65,Math.min(8,d.length*.246),f.duration+.28);if(m<-.13||!v&&h>_)d="";else if(f.cut){let[y,b]=f.cut;d=m<b?d.slice(0,y):d.slice(y)}}let p=s[u]||"";i.hidden=!d&&!p,i.dataset.size!==n.captionSize&&(i.dataset.size=n.captionSize);let x=f?.who==="C"?"doll":f?.who==="A"?"system":"guide";r.dataset.voice!==x&&(r.dataset.voice=x),l(r,d),l(o,p)}}var rb=[[180,3.25,3.68,"airlock"],[265,1.84,2.04,"gate"],[767,2.9,2.8,"case"],[911,2.32,2.1,"gate"]];function ob(i){for(let[e,t,n,s]of rb){if(i<e-t||i>e+n)continue;let r=U(i,e-t,e-.12)*(1-U(i,e+.12,e+n));return{kind:s,amount:r}}}function Lg(i,e){let t=matchMedia("(prefers-reduced-motion: reduce)"),n=document.createElement("div");n.id="transfer",n.innerHTML='<div class="bulkhead"></div><div class="bulkhead"></div><i></i>',i.after(n),n.hidden=!0;function s(o){e.getAnimations().forEach(c=>c.cancel()),e.hidden=!1;let a=t.matches?[{opacity:1},{opacity:0}]:[{opacity:1,transform:"scaleY(1)"},{opacity:1,offset:.09},{opacity:0,transform:"scaleY(1.6)"}],l=e.animate(a,{duration:t.matches?125:o,easing:"cubic-bezier(.31,.02,.26,.99)"});l.onfinish=()=>{e.hidden=!0}}function r(o){let a=ob(o);if(!a){n.hidden=!0;return}if(n.className!==a.kind&&(n.className=a.kind),n.hidden=!1,a.kind==="airlock"){let l=t.matches?1:U(o,176.86,179.57)-U(o,180.43,183.09),c=U(o,179.51,180.51);n.style.opacity=t.matches?a.amount:1,n.style.setProperty("--travel",(l-1)*103+"%"),n.style.setProperty("--light","rgb("+(252-144*c)+","+(126+104*c)+","+(193+61*c)+")"),n.style.setProperty("--steam",.55*(U(o,179.96,180.72)-U(o,181.19,183.65)));return}n.style.opacity=a.kind==="gate"&&!t.matches?U(a.amount,0,.42):a.amount,n.style.setProperty("--panel",t.matches?"0%":(a.amount-1)*101+"%")}return{open:s,draw:r}}var ab={chair:6,breath:5,wash:5,send:5,pose:9,resin:5,fan:9,dip:5,test:8,mark:5,box:5,light:9,price:18,answer:9,oath:6,gear:12,fitting:30},cb=["","","answer","oath","gear"];function Vd(i){if(i.boarding||i.returning||i.time>=926)return"";if(i.time<46)return i.near?"chair":"";if(i.chamber)return Xs(i.chamber)?cb[i.chamber.step]:"";let e=i.waiting?.[1];return e==="price"&&i.cancelled?"":e||""}var lu=class{constructor(){this.reset()}reset(){this.key="",this.left=this.total=0,this.active=!1}update(e,t){return e?(e!==this.key&&(this.key=e,this.active=!1,this.left=this.total=ab[e]),this.left=Math.max(0,this.left-t),this.active=this.left===0):(this.reset(),!1)}correct(e){let t=e.chamber;switch(this.key){case"answer":return Xi[t.matched][2];case"gear":return t.choice;case"fan":(e.fan<60||e.fan>75)&&(e.fan=65);break}}};function Dg(i,e,t){let n=i.querySelector("#voiceToggle"),s=i.querySelector("#voiceList"),r=n.querySelector("span"),o=n.querySelector("small"),a=Object.keys(e.bank.actions).filter(x=>/^doll\d+$/.test(x)).sort(),l=String(a.length).padStart(2,"0");o.textContent=l;let c=()=>a.includes(e.line)&&!e.speech.paused&&!e.speech.ended?e.line:"";function h(x){s.hidden=!x,n.setAttribute("aria-expanded",String(x))}function u(x){if(e.pref.mute||!Number(e.pref.voiceVolume)){t("\u8BF7\u5148\u5F00\u542F\u914D\u97F3\u97F3\u91CF",2.5),r.textContent="\u914D\u97F3\u5DF2\u9759\u97F3";return}x===c()?(e.speech.pause(),e.line=""):(e.cue(x),i.clientWidth>i.parentElement.clientWidth*.55&&h(!1))}let f=a.map((x,g)=>{let m=document.createElement("button");m.type="button",m.dataset.line=x;let v=e.bank.actions[x];return m.innerHTML='<small></small><span></span><i aria-hidden="true"></i>',m.firstChild.textContent=String(g+1).padStart(2,"0"),m.children[1].textContent=v,m.setAttribute("aria-pressed","false"),m.onclick=()=>u(x),s.append(m),m});n.onclick=()=>h(s.hidden);let d="";function p(x){let g=x.time>=911&&x.time<926&&!x.returning;if(i.hidden=!g,!g){s.hidden||h(!1);return}let m=c();!e.pref.mute&&Number(e.pref.voiceVolume)&&r.textContent!=="\u4EBA\u5076\u8BED\u97F3"&&(r.textContent="\u4EBA\u5076\u8BED\u97F3"),m!==d&&(f.forEach((v,_)=>v.setAttribute("aria-pressed",String(a[_]===m))),o.textContent=m?String(a.indexOf(m)+1).padStart(2,"0")+" / "+l:l,i.classList.toggle("speaking",!!m),d=m),m&&i.style.setProperty("--progress",Math.min(100,100*e.speech.currentTime/e.bank.voices[m].duration)+"%")}return{update:p,current:c,get open(){return!i.hidden&&!s.hidden},get busy(){return this.open||!!c()},close(){h(!1)},key(x){if(!this.open)return!1;if(x==="Escape")return h(!1),n.focus(),!0;let g=a[Number(x.match(/^Digit([1-5])$/)?.[1])-1];return g?(u(g),!0):!1}}}function Ng(i,e){let t=i.closest(".panel"),n=null;function s(o){if(!e()||o.touches.length!==1)return;o.preventDefault();let a=o.touches[0];n={x:a.clientX,y:a.clientY,id:a.identifier,top:t.scrollTop,axis:"",initial:i.value}}function r(o){if(!n)return;let a=Array.from(o.changedTouches).find(h=>h.identifier===n.id);if(!a||!e())return;o.preventDefault();let l=a.clientY-n.y,c=n.x-a.clientX;if(!n.axis&&Math.hypot(l,c)>5&&(n.axis=Math.abs(l)>Math.abs(c)?"adjust":"scroll"),n.axis==="scroll")t.scrollTop=n.top-c;else if(n.axis==="adjust"||o.type==="touchend"){let h=i.getBoundingClientRect(),u=Math.max(0,Math.min(1,(a.clientY-h.top-8)/Math.max(1,h.height-16))),f=i.value;i.value=Number(i.min)+(Number(i.max)-Number(i.min))*u,i.value!==f&&i.dispatchEvent(new Event("input",{bubbles:!0}))}o.type==="touchend"&&(i.value!==n.initial&&i.dispatchEvent(new Event("change",{bubbles:!0})),n=null)}i.addEventListener("touchstart",s,{passive:!1}),i.addEventListener("touchmove",r,{passive:!1}),i.addEventListener("touchend",r,{passive:!1}),i.addEventListener("touchcancel",()=>{n=null})}var Ce=i=>document.getElementById(i),lt=(i,e)=>{Ce(i).hidden=!e},Vn=(i,e)=>{Ce(i).textContent!==e&&(Ce(i).textContent=e)},Ts=window.ASSETS,Ec=Ts.script,Rc=i=>{try{return JSON.parse(localStorage.getItem("dlf-v3-"+i))}catch{return null}},du=(i,e)=>{try{localStorage.setItem("dlf-v3-"+i,JSON.stringify(e))}catch{}},pu=!document.querySelector('meta[name="doll-line-version"]'),Gt={track:"tts",captions:!0,autoplay:!0,showSkip:pu,captionSize:"normal",voiceVolume:85,effectVolume:66,sensitivity:50,mute:!1,...Rc("options")},Ke=new cu(Ts,Gt),vs=Pg(Ce("subtitle"),Ts,Ke,Gt),Gg=Lg(Ce("effect"),Ce("shutter")),tn=new lu,Ac=$0(Ce,()=>L,()=>{tn.reset(),Ke.play("latch",.43),nn()},()=>tn.reset()),$d=_g(Ts,Ce,lt,Vn),Ss=Dg(Ce("dollVoices"),Ke,In),Ug=i=>xc(i<46?1:i<pn?2:Ei(i)+2),Yi=matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>0,Gr=!1,Xd=!1;function Hd(){let i=innerHeight>innerWidth;Gr=i&&Xd;let e=Gr?innerHeight:innerWidth,t=Gr?innerWidth:innerHeight;document.body.classList.toggle("rotated",Gr),document.body.classList.toggle("wide",e>t&&(t<550||Yi&&t<820)),document.body.classList.toggle("touch",Yi),lt("rotate",i&&(Yi||innerWidth<760)),Ce("rotate").title=Gr?"\u5207\u56DE\u7AD6\u5C4F":"\u5207\u6362\u6A2A\u5C4F",Ce("rotate").setAttribute("aria-label",Ce("rotate").title),mu()}function Fg(i,e){return Gr?[e,-i]:[i,e]}var L=new yc,Rn,wt="loading",Cn=1,qd=performance.now(),Yd="menu",Wg="",Dn=!1,ni=0,Ii="",Pi=-1,Kd=0,Zd=0,mi=0,Be={third:!1,yaw:0,pitch:0,zoom:1,spin:0,rotating:!1,headYaw:0,headPitch:0,inspect:0,focus:0},ti=new Set,pi={x:0,y:0,pointer:null},Gd=[1,1.5,2,3],lb=[[46.25,"press"],[48.2,"mist"],[51,"mist"],[57,"mist"],[61,"mist"],[69,"mist"],[72.25,"press"],[77.9,"latch"],[167,"press"],[173.7,"seal"],[177.4,"press"],[179.4,"latch"],[180.7,"mist"],[183.4,"latch"],[189,"water"],[202,"water"],[234,"water"],[258,"press"],[295,"latch"],[316,"seal"],[328,"laser"],[339,"laser"],[351,"latch"],[377,"mist"],[417,"seal"],[428,"mist"],[436,"mist"],[449,"button"],[495,"fan"],[512,"fan"],[527,"button"],[555,"press"],[561,"water"],[566,"water"],[574,"water"],[591,"seal"],[621,"press"],[636,"button"],[656,"laser"],[662,"laser"],[668,"button"],[703.38,"seal"],[704.42,"press"],[706.64,"latch"],[707.64,"seal"],[723.6,"press"],[726.8,"latch"],[728,"seal"],[732.7,"latch"],[733,"press"],[736.6,"mist"],[738.1,"latch"],[739,"pack"],[740,"seal"],[742,"latch"],[751,"press"],[762,"latch"],[768,"button"],[797,"latch"],[819,"press"],[899,"button"],[911,"seal"]];function In(i,e=2.5){ni=L.real+e,Vn("hint",i)}function Cc(){let i=L.chamber;return L.boarding||Ci(i)||nu(i)?!1:pu||(i?En(i)||!!i.keepVisor:!!L.keepVisor)}function Li(i=!1){i=i&&Cc(),Object.assign(Be,{third:i,yaw:0,pitch:0,spin:0,zoom:1,rotating:!1,headYaw:0,headPitch:0,focus:0,centering:!1}),Ic(0),lt("focus",!i),Ce("camera").setAttribute("aria-pressed",String(i)),Ce("camera").style.color=i?"#ff9db9":"",Ce("camera").title=i?"\u5207\u6362\u5230\u7B2C\u4E00\u4EBA\u79F0 (V)":"\u7B2C\u4E09\u4EBA\u79F0\u9884\u89C8 (V)",Ce("camera").setAttribute("aria-label",Ce("camera").title)}function Ic(i){Be.inspect=ps(i),Ce("focus").setAttribute("aria-pressed",String(Be.inspect>0)),Ce("focus").title=(Be.inspect?"\u6062\u590D\u89C6\u91CE (Q)":"\u8FD1\u770B (Q)")+" \xB7 \u957F\u6309\u56DE\u6B63",Ce("focus").setAttribute("aria-label",Be.inspect?"\u6062\u590D\u89C6\u91CE":"\u8FD1\u770B")}function Og(){!Be.third&&wt==="playing"&&Ic(Be.inspect?0:1)}function bs(){Be.yaw=0,Be.pitch=0,Ic(0),Be.centering=!0}function uu(i=640){Gg.open(i)}function Bg(){if(!Cc())return;let i=ou(L,Be);Li(!Be.third),Be.third&&L.time<46&&(Be.yaw=i),In(Be.third?"\u7B2C\u4E09\u4EBA\u79F0 \xB7 \u62D6\u52A8\u73AF\u7ED5\u89D2\u8272":"\u7B2C\u4E00\u4EBA\u79F0 \xB7 \u62D6\u52A8\u8F6C\u5934\uFF0C\u70B9\u653E\u5927\u955C\u8FD1\u770B")}function nn(){let{time:i,gate:e,x:t,z:n,angle:s,pose:r,fan:o,lift:a,spin:l,returning:c}=L;du("save",{time:i,gate:e,x:t,z:n,angle:s,pose:r,fan:o,lift:a,spin:l,returning:c,cancelled:!!L.cancelled,chamber:L.chamber,imprint:L.imprint,neon:L.neon,third:Be.third,cameraVersion:3,lineVersion:5,kit:L.kit,kitClose:!!L.kitClose,kitFrame:L.kitFrame||0,kitAngle:L.kitAngle||0,keepVisor:!!L.keepVisor,visorOpen:!!(L.keepVisor&&L.visorOpen),boarding:L.boarding,phase:L.phase,real:L.boarding?L.real:void 0,markHold:L.waiting?.[1]==="mark"?L.hold:0})}function mu(){ti.clear(),Dn=!1,Be.rotating=!1,L.laserOn=!1,pi.x=pi.y=0,pi.pointer=null,L.waiting?.[1]!=="mark"&&(L.hold=0),Ke.marking(!1),Ce("stick").firstChild.style.transform=""}function Pc(i){mu(),wt=i,document.body.dataset.mode=i,lt("modal",i==="modal"),lt("glassTag",!1),i!=="playing"?(Ke.stop(),i==="menu"&&fb()):(Ke.start(),qd=performance.now())}function fu(){Ke.reset(),Pc("menu"),Li(),$d(null);let i=Rc("save");lt("resume",!!i),i&&(Ce("resume").lastChild.textContent=i.chamber?"\u6D17\u8111\u5BA4":Yo(i.time)),Ce("close").hidden=!1}function Ms(i,e=wt){Yd=e,Wg=i;for(let t of document.querySelectorAll(".panel>section"))t.hidden=t.id!==i;if(Ce("close").hidden=i==="ending",i==="chapters"){let t=e==="pause"?L:Rc("save"),n=t?Ug(t.time):"";for(let s of Ce("list").querySelectorAll("button"))s.dataset.number===n?s.setAttribute("aria-current","step"):s.removeAttribute("aria-current")}if(i==="ending"){Vn("returnPose",Xh[L.pose]);let t=Ce("returnCode").getContext("2d");t.clearRect(0,0,308,54),t.fillStyle="#c7f7fa",zs(t,0,0,308,54)}i==="pauseMenu"&&(nn(),Vn("pausedAt",Ug(L.time)+"  /  "+(L.chamber?Fd(L.chamber):L.time>=Wi&&L.time<180?"\u955C\u4E2D\u82CF\u9192":qo[Ei(L.time)][1])+"\u3000\xB7\u3000"+Yo(L.time))),Pc("modal"),document.querySelector(".panel").scrollTop=0}function Wd(){Wg==="ending"||Yd==="menu"?fu():Yd==="pause"?Ms("pauseMenu","playing"):(Pc("playing"),Ke.resumeLine())}function Wr(i,e=null){tn.reset(),Ss.close(),i=Rd(i),L=new yc(i),e&&Object.assign(L,e,{time:i,gate:L.gate}),L.kit={flower:!0,...L.kit},L.neon??=!!L.imprint&&i>=Wi&&i<265,L.chamber?(L.chamber=mg(L.chamber),i=L.time=pn+L.chamber.sec,L.gate=2):i>=46&&i<Wi&&e?.imprint&&e.cameraVersion<3?(L.time=i=Wi,L.gate=2):i>=pn&&i<Wi&&(L.chamber=kr(i-pn)),Ke.reset(),Cn=1,Vn("speed","1\xD7"),Li(e?.cameraVersion>=2&&(pu||e.lineVersion>=5)&&!!e.third),Ii="",Pi=-1,Kd=0,mi=0,Zd=0,Pc("playing"),L.waiting?.[1]==="mark"&&(L.hold=Math.min(An[mc][4],Math.max(0,e?.markHold||0))),uu(),Ce("action").hidden=!0,lt("subtitle",!1),i<46?In(Yi?"\u6447\u6746\u79FB\u52A8 \xB7 \u62D6\u52A8\u8F6C\u5411":"WASD \u79FB\u52A8\u3000\xB7\u3000\u62D6\u52A8\u73AF\u987E\u3000\xB7\u3000\u9760\u8FD1\u7A7A\u4F4D\u6309 E",5):ni=0,L.chamber?(zr(L.chamber,Ke),Jg(),Qd()):L.boarding?kd(L,Be,0):i<46?Ke.cue("chair"):jd(i-.05,i),nn()}function Jd(i=0,e=!1){Wr(pn+i,{chamber:kr(i),third:e,cameraVersion:3})}function Xg(i=0){Ke.reset(),Pi=-1,mi=0,ni=0,L.time=pn+i,L.chamber=kr(i),L.hold=0,Dn=!1,zr(L.chamber,Ke),Be.third||bs(),nn()}function qg(i=!1){L.imprint=L.chamber.written,L.neon=!!L.imprint,L.keepVisor=!!L.chamber.keepVisor,L.chamber=null,L.hold=0,Dn=!1,ni=0,L.time=Wi,Ii="",Pi=-1,mi=0,Ke.reset(),i&&(Li(Be.third),uu(530)),nn()}function hu(i){tn.reset(),L.chamber?gg(L.chamber,i):L.adjust(i)}function qi(i,e){if(wt!=="playing"||L.boarding)return;if(tn.reset(),L.chamber){let s=L.chamber;if(!Xs(s))return;xg(s,Ke,i,Cn)&&(L.time=pn+s.sec,ni=0,L.hold=0,Dn=!1,s.mode==="exit"&&bs(),s.step===5&&(L.keepVisor=s.keepVisor,Cc()||Li()),Kg(s),Qd()),nn();return}if(L.returning){L.cancel(),L.cancelled=!0,L.pulse=0,Ii="price",Ke.play("latch"),Ke.cue("cancel"),In("\u5DF2\u53D6\u6D88\u56DE\u6536"),nn();return}if(L.time<46&&!L.near){In("\u5F80\u524D\u8D70\uFF0C\u8FDB\u5165\u4E2D\u95F4\u4EAE\u706F\u7684 02 \u53F7\u9694\u95F4");return}let t=L.time<46?An[0]:L.waiting;if(!t){In(Gt.showSkip?"\u8BBE\u5907\u8FD0\u884C\u4E2D\u3000\xB7\u3000G \u524D\u5F80\u4E0B\u4E2A\u64CD\u4F5C":"\u8BBE\u5907\u8FD0\u884C\u4E2D",1.5);return}let n=t[1];if(t[4]&&L.hold<t[4]){e!=null&&(Dn=e);return}if(n==="test"&&Math.abs(L.cursor-.5)>.14){Ke.play("button",.46,.67),In("\u6307\u9488\u672A\u5BF9\u51C6\uFF0C\u8FDB\u5165\u7EA2\u6846\u65F6\u91CD\u8BD5",1.25);return}if(n==="fan"&&(L.fan<60||L.fan>75)){In("\u5C06\u98CE\u91CF\u8C03\u5230 60% \u81F3 75%",2.1);return}hb()}function hb(){tn.reset(),Dn=!1;let i=An[L.gate][1];if(i==="chair"){mu(),L.boarding=Tg(L,Be),Ke.reset(),Ke.play("button",.52),ni=0,Ic(0),nn();return}L.accept(),Ii="",Ke.reset(),mi=0,Pi=-1,Ke.play({wash:"water",resin:"mist",fan:"fan",test:"laser",price:"button",box:"pack",light:"latch"}[i]||"latch",.5),i==="price"?(Ke.cue("return"),ni=0):i==="pose"?In("\u5DF2\u56FA\u5B9A\u3000\xB7\u3000"+Xh[L.pose]):i==="light"?(Li(Be.third),In("\u6B63\u5728\u79FB\u9001\u81F3\u5C55\u5385")):i==="fitting"?(L.kitAngle=0,L.kitFrame=0,L.kitClose=!1,ni=0):i==="resin"?In("\u6811\u8102\u55B7\u6D82\u4E2D"):i==="mark"?(L.laserOn=!1,Ke.cue("marked",Math.min(1.4,Cn)),mi=707,In("DLF\u20139574\u3000\u523B\u5370\u5B8C\u6210",2.3)):ni=0,nn()}function kg(){if(wt!=="playing"||L.boarding||!Gt.showSkip)return;if(L.chamber?.step===4){if(Ws(L.chamber))return;L.chamber=kr(64),Ke.reset(),tn.reset(),L.time=pn+64,nn();return}if(L.chamber){qg(!0);return}if(L.returning){L.time=926;return}if(L.time<46){In("\u5148\u8D70\u5230 02 \u53F7\u5EA7\u6905\u524D\u5165\u5EA7");return}if(L.waiting){In("\u8BF7\u5148\u5B8C\u6210\u5F53\u524D\u64CD\u4F5C");return}if(L.time<pn&&L.gate===2){Xg(),uu(410);return}let i=An[L.gate];i&&(L.time<265&&i[0]>=265&&(L.neon=!1),Ke.reset(),Pi=-1,mi=0,Ii="",L.time=i[0],L.pulse=0,Li(Be.third),ni=0,uu(420),nn())}function zg(){Cn=Gd[(Gd.indexOf(Cn)+1)%Gd.length],Vn("speed",Cn+"\xD7"),In("\u6D41\u7A0B\u901F\u5EA6\u3000"+Cn+"\xD7")}function Vg(){Gt.mute=!Gt.mute,du("options",Gt),Ke.level(),Yg(),!Gt.mute&&wt==="playing"&&Ke.start()}function Yg(){Ce("audio").firstChild.firstChild.setAttribute("href",Gt.mute?"#soundOff":"#soundOn"),Ce("audio").title=Gt.mute?"\u6253\u5F00\u58F0\u97F3 (M)":"\u9759\u97F3 (M)"}function jd(i,e){let t=Ec.findLastIndex(r=>r[0]<=e),n=Ec[t];if(n&&n[0]>i){let r=String(n[0]),o=Ts.voices[r],a=An[L.gate]?.[0]??927;Pi=t;let l=Ec[t+1]?.[0]??926;if((Gt.track==="tts"||r==="679")&&o){let c=Math.max(.1,Math.min(l,a)-n[0]-.09),h=Math.min(Cn===1?1.06:1.25,Math.max(1,o.duration/c)*Math.pow(Cn,.54));Ke.cue(r,h),mi=Math.min(l,a)}}let s=lb.find(r=>r[0]>i&&r[0]<=e);s&&Ke.play(s[1],.49),e>=174.3&&i<174.3&&L.imprint&&(Ke.cue("v13",Math.min(1.45,Cn)),Pi=-1,mi=179)}function Hg(i){if(!Gt.autoplay||Dn||L.time>=911&&Ss.busy)return tn.reset(),!1;if(Be.rotating&&L.waiting?.[4]&&!tn.active||!tn.update(Vd(L),i))return!1;if(L.waiting?.[4])return!0;if(tn.key==="test"&&Math.abs(L.cursor-.5)>.14)return!1;let t=tn.correct(L);return qi(t),!1}function Qd(){let i=Ce("countdown"),e=wt==="playing"&&En(L.chamber);if(i.hidden=!(Gt.autoplay&&tn.key&&wt==="playing"&&Vd(L)===tn.key),i.hidden)return;let t=e?Ce("visorPanel"):tn.key==="fitting"?Ce("fitDone"):Ce("action");i.parentNode!==t&&t.append(i);let n=Math.ceil(tn.left),s=e?Ws(L.chamber)?"\u9009\u62E9":L.chamber.mode==="confirm"?"\u590D\u8FF0":"\u7B54\u9898":"\u6267\u884C",r=tn.active?"\u81EA\u52A8\u6267\u884C\u4E2D":tn.key==="fitting"?n+" \u79D2":n+" \u79D2\u540E\u81EA\u52A8"+s;r!==i.lastChild.textContent&&(i.lastChild.textContent=r),i.style.setProperty("--left",tn.left/tn.total*360+"deg")}function ub(i,e){if(L.boarding){let h=L.boarding.sec,u=Math.floor(L.phase/Math.PI),f=kd(L,Be,i);u!==Math.floor(L.phase/Math.PI)&&L.walk>.2&&Ke.play(u%2?"step":"step2",.32),h<2.92&&L.boarding.sec>=2.92&&Ke.play("latch",.49),h<3.2&&L.boarding.sec>=3.2&&Ke.play("seal",.33),f&&(L.boarding=null,L.time=46,L.gate=1,L.pulse=0,L.x=L.z=0,L.angle=Math.PI,Ii="",Pi=-1,mi=0,Li(Be.third),jd(45.95,46),Ke.sync(46,Cn,!1),nn());return}if(Ag(Be,i),Ke.face(Be.third||L.chamber?0:L.time<46?ou(L,Be):Be.headYaw),L.chamber){let h=L.chamber,u=h.node,f=h.retry;if(Od(h,Ci(h)||nu(h)||h.mode==="exit"?e:i,Cn,Ke),u!==h.node&&h.mode==="align"&&bs(),L.time=pn+h.sec,h.sec>=74){qg();return}(u!==h.node||f!==h.retry)&&nn(),Hg(e),L.real+=i,Ke.sync(L.time,1,!0,h.sec);return}let t=L.time,n=Number(ti.has("KeyD")||ti.has("ArrowRight"))-Number(ti.has("KeyA")||ti.has("ArrowLeft"))+pi.x,s=Number(ti.has("KeyS")||ti.has("ArrowDown"))-Number(ti.has("KeyW")||ti.has("ArrowUp"))+pi.y;if(t<46){Eg(L,Be,n,s,i,ti.has("ShiftLeft")||ti.has("ShiftRight"));let h=Math.floor(L.phase/Math.PI);if(h!==Kd){let u=h%2;L.walk>.18&&Ke.play(u?"step":"step2",(.37+.14*L.jog)*L.walk,1+.04*L.jog+Math.random()*.052,u?-.12:.12),Kd=h}}else t>=902&&t<911&&(L.spin=Math.max(-.58,Math.min(.58,L.spin+n*i*1.1)),L.lift=Math.max(-.13,Math.min(.3,L.lift-s*i*.25)));let r=(Gt.track==="tts"||Ke.line==="marked"||Ke.line==="679")&&!Gt.mute&&!Ke.speech.paused&&!Ke.speech.ended,o=mi&&t+i*Cn>=mi&&t<mi&&r,a=t>=703.25&&t<710.05;if(L.advance(i,o?0:a?Math.min(Cn,1.35):Cn),t<265&&L.time>=265&&(L.neon=!1),t<pn&&L.time>=pn){Xg();return}if(Ei(t)!==Ei(L.time)&&(Ei(L.time)===Ei(707)?bs():Be.third||L.time<267||L.time>=902?Li(Be.third):bs(),nn()),Math.floor(t/5)!==Math.floor(L.time/5)&&nn(),L.time>=926){du("save",null),Ms("ending","menu");return}jd(t,L.time);let l=L.waiting;l&&l[1]!==Ii&&(Ii=l[1],Ss.current()||Ke.cue(Ii),nn(),Ii==="fitting"&&bs(),!Be.third&&["pose","test","light","price"].includes(Ii)&&bs());let c=Hg(e);if(!(wt!=="playing"||L.boarding)){if(l?.[4]){let h=l[1]==="mark",u=L.hold,f=!!Dn||c;L.hold=f?L.hold+i:h?L.hold:Math.max(0,L.hold-i*2),h&&(L.laserOn=f,Ke.marking(f,L.hold/l[4]),Math.floor(2*L.hold)!==Math.floor(2*u)&&nn()),L.hold>=l[4]&&qi()}if(t>=55&&t<55.1&&Ke.inhale(L.time===55?Vr(55,L.hold):0),Ke.sync(L.time,Cn,!!L.waiting||L.returning||L.time>=678.8&&L.time<691||L.time>700&&L.time<707),(t>=191&&t<236||t>=495&&t<531||t>=429&&t<443||t>=560&&t<579||t>=769&&t<797)&&Zd<L.real){let h=t<250||t>=560&&t<590?"water":t<460?"mist":t<550?"fan":"button";Ke.play(h,h==="button"?.085:.207,t>490&&t<550?.67+L.fan/133:.91),Zd=L.real+(h==="water"?3.91:h==="button"?1.61:2.43)}}}function fb(){Ce("effect").style.background="",lt("words",!1),lt("breathing",!1),lt("glassTag",!1)}function Kg(i){let e=Xs(i),t=En(i),n=Ci(i);Zg(L.time),Ce("hud").setAttribute("aria-label",Fd(i)),Ce("time").firstChild.textContent=Yo(L.time),Ce("time").lastChild.textContent="CV\u3000/\u3000"+Math.round(i.sec/74*100)+"%",lt("time",!t),lt("speed",!n),lt("reticle",!1),lt("stick",!1),lt("action",!!e&&!t),lt("picker",!1),lt("meter",!1),lt("skip",Gt.showSkip&&!n&&!Ws(i)),Ce("skip").firstChild.textContent="\u8DF3\u8FC7\u76EE\u955C",lt("hint",!t&&L.real<ni),Ce("hud").className="playing chamber"+(e&&!t?" busy":"")+(t?" linked":"")+(n?" locking":"");let s=$o(i.sec,i.keepVisor),r=Ce("visorSeal"),o=i.sec,a=pg(o);lt("visorComplete",!Be.third&&a>0),a&&(Ce("visorComplete").style.opacity=a);let l=!i.keepVisor&&o>66.13&&o<68;if(r.hidden=Be.third||!l&&(o<6.36||o>25),!r.hidden){let h=l?U(o,66.13,66.59)-U(o,66.76,67.64):U(o,7.41,7.91)-U(o,8.16,8.81);r.style.setProperty("--closing",-100+(l?0:24*U(o,6.36,7.68))+h*(l?102:78)+"%"),r.style.setProperty("--rim",l?1-U(o,66.13,67.1):U(o,6.76,7.93)*(1-U(o,21,25))),r.style.opacity=l?1-U(o,67.38,68):1-U(o,21,25)}Ce("hud").classList.toggle("external",Be.third),lt("optics",!Be.third&&s>.68||Be.third&&t&&!!e),Ce("optics").style.opacity=U(s,.68,.9),$d(i,Gt.captions&&!Be.third),e&&!t&&(Vn("instruction",e[2]),Vn("useText",e[1]),Ce("use").style.setProperty("--amount","0%")),vs(i.mode==="question"||i.mode==="speak"?"":i.voice,i.age);let c=i.mode==="confirm"||i.mode==="speak";L.reflectedLine=Gt.captions?c?Ts.actions["cvOath"+(i.slot+1)]:i.mode==="question"||i.mode==="answer"?Ts.actions["cvQ"+(i.slot+1)]:i.voice?Ce("line").textContent:"":"",Ce("optics").dataset.phase=i.mode,Ce("subtitle").style.setProperty("--spoken",Math.min(1,i.age/Math.max(.01,i.span)))}function Zg(i){let e=i<180?iu(i):0,t=U(i,118,124)*(1-U(i,140,145)),n=U(i,194,206)*(1-U(i,228,250)),s=(u,f,d,p)=>U(i,u,f)*(1-U(i,d,p)),r=Math.max(U(i,924.8,926),s(788,817,883,899)*.31),o=Math.max(e*.118,t*.16,n*.16),a=(Be.third?0:1)*s(562,567,571,576),l=s(326,331,351,354)*.14+s(493,501,528,534)*.17+s(655,658,667,671)*.13,c=i<470?"84,175,255":i<548?"249,156,55":"255,55,102";Ce("effect").style.background="linear-gradient(rgba(0,0,5,"+r+"),rgba(0,0,5,"+r+")),radial-gradient(ellipse at center,rgba(104,21,131,"+o+"),rgba(160,25,123,"+Math.min(.77,o*1.8)+")),radial-gradient(ellipse,transparent 43%,rgba("+c+","+l+")),linear-gradient(0deg,rgba(6,9,17,"+a*.86+"),rgba(13,29,47,"+a*.31+"))",Gg.draw(i);let h=Vr(i,L.hold);lt("breathing",h>0),h&&(Ce("breathing").style.opacity=h*(Be.third?.4:1),Ce("breathing").style.setProperty("--breath",h)),lt("glassTag",i>750&&i<901&&!Be.third&&Be.focus>.25),Ce("glassTag").style.opacity=.83*Be.focus}function Jg(){Ss.update(L);let i=L.waiting?.[1]==="fitting";Ac.draw(i);let e=L.boarding?Tc(L.boarding).join:0;lt("seatScan",e>0&&e<1),e&&(Ce("seatScan").style.top=e*100+"%"),Be.third&&!Cc()&&Li(),lt("camera",Cc()),lt("neonEyes",!L.chamber&&L.time>=Wi);let t=Ce("neonEyes");if(t.getAttribute("aria-pressed")!==String(L.neon)&&(t.setAttribute("aria-pressed",String(L.neon)),t.title=L.neon?"\u5173\u95ED\u9713\u8679\u773C":"\u5F00\u542F\u9713\u8679\u773C"),lt("focus",!i&&!Be.third&&!L.boarding&&!En(L.chamber)&&!nu(L.chamber)),L.chamber){Kg(L.chamber);return}lt("visorSeal",!1),lt("visorComplete",!1),$d(null),lt("time",!0),lt("speed",!0),lt("optics",!!L.keepVisor&&!Be.third),L.keepVisor&&(Ce("optics").style.opacity=i?.23:.4),Ce("skip").firstChild.textContent="\u4E0B\u4E2A\u64CD\u4F5C";let n=L.time,s=Ei(n),r=qo[s],o=n<46?L.near&&!L.boarding?An[0]:null:L.returning?An.at(-1):L.waiting,a=n>=Wi&&n<180;if(Ce("hud").setAttribute("aria-label",a?n>=166?"\u6392\u6C14\u79FB\u9001":L.imprint?"\u955C\u4E2D\u82CF\u9192":"\u5F15\u5BFC\u7ED3\u675F":s===1&&n<55?"\u91CA\u653E\u6C14\u4F53":r[1]),Ce("time").firstChild.textContent=Yo(n),Ce("time").lastChild.textContent=L.readout,lt("stick",Yi&&!L.boarding&&(n<46||n>=902&&n<911)),lt("action",!!o&&!i),lt("time",!i),lt("skip",Gt.showSkip&&n>=46&&!L.waiting&&!L.returning),lt("reticle",!Be.third&&!o&&Be.inspect===0&&n<46&&!L.boarding),L.boarding?(Ce("hud").setAttribute("aria-label",L.boarding.sec<2.88?"\u6B63\u5728\u5165\u5EA7":"\u542F\u52A8\u8BBE\u5907"),Ce("time").lastChild.textContent="02  /  \u5DF2\u8FDE\u63A5"):L.real>ni&&n<46&&!L.near&&Vn("hint","\u8D70\u5411\u4E2D\u95F4\u7684 02 \u53F7\u7A7A\u4F4D"),lt("hint",!L.boarding&&(L.real<ni||n<46&&!L.near)),Ce("hud").className="playing"+(i?" fitting":o?" busy":"")+(n>=911?" showroom":""),o){let l=o[1],c=l==="pose"||l==="fan",h=l==="test"||l==="fan";Vn("instruction",L.returning?"\u5373\u5C06\u56DE\u6536\u3000\xB7\u3000"+Math.ceil(926-n)+" \u79D2":l==="chair"?"02\u3000/\u3000\u7A7A\u4F4D":Yi&&l==="light"?"\u6447\u6746\u8C03\u8282\u65B9\u5411\u4E0E\u9AD8\u5EA6":Yi&&l==="pose"?"\u7528 \u2212 / \uFF0B \u5207\u6362\u59FF\u52BF":o[2]===o[3]?"":o[3]),Vn("useText",L.returning?"\u53D6\u6D88\u56DE\u6536":o[2]),Ce("use").style.setProperty("--amount",(o[4]?L.hold/o[4]:L.returning?(n-920)/6:0)*100+"%"),lt("picker",c),lt("meter",h),(c||h)&&Ce("hud").classList.add("adjust"),c&&Vn("value",l==="pose"?Xh[L.pose]:L.fan+" %"),h&&(Ce("meter").className=l==="test"?"scan":"",Ce("meter").lastChild.style.left=100*(l==="test"?L.cursor:L.fan/100)+"%")}Ss.current()?vs(Ss.current(),Ke.speech.currentTime):L.returning?vs("return",n-920):o&&o[1]!=="chair"?vs(o[1]==="price"&&Ke.line==="cancel"?"cancel":o[1],L.pulse):n>700&&n<707?vs(Ke.line==="marked"?"marked":"",n-700):n<46?vs(L.boarding?"":"chair",L.real):n>=174.3&&n<180&&L.imprint?vs("v13",n-174.3):Pi>=0?vs(String(Ec[Pi][0]),n-Ec[Pi][0]):vs("",0),Zg(n)}function jg(i,e){wt==="playing"?(ub(i,e),wt==="playing"&&Jg()):wt==="menu"&&(L.real+=i),Qd()}function $g(i){let e=document.hidden?0:Math.max(0,Math.min(.5,(i-qd)*.001)),t=Math.min(.12,e);qd=i,jg(t,e),(wt==="menu"||wt==="playing")&&Rn.draw(L,wt,Be,t),requestAnimationFrame($g)}function db(){let i=(c,h)=>Ce(c).onclick=()=>{document.activeElement.blur(),h()};Hd(),addEventListener("resize",Hd),i("rotate",()=>{Xd=!Xd,Hd()}),i("neonEyes",()=>{wt!=="playing"||L.chamber||L.time<Wi||(L.neon=!L.neon,Ke.play("button",.32,L.neon?1.19:.93),In(L.neon?"\u9713\u8679\u773C\u5DF2\u5F00\u542F":"\u9713\u8679\u773C\u5DF2\u5173\u95ED",1.24),nn())}),lt("full",document.fullscreenEnabled),i("start",()=>Wr(26)),i("again",()=>Wr(26)),i("resume",()=>{let c=Rc("save");c&&Wr(c.time,c)}),i("pick",()=>Ms("chapters","menu")),i("prefs",()=>Ms("options","menu")),i("close",Wd),i("goOn",Wd),i("pauseButton",()=>Ms("pauseMenu"));let e=(c,h)=>Wr(c===707?704.04:c,{imprint:c>=180&&!!(h?.imprint||h?.chamber?.written),neon:c>=265&&h?.time>=265&&!(c<691&&h.time>=691)?h.neon:void 0,keepVisor:c>=180&&!!h?.keepVisor,visorOpen:c>=707&&!!h?.visorOpen,...c>=707&&h?.kit?{kit:{...h.kit}}:{},pose:c>326?h?.pose??0:0,cameraVersion:3});i("home",fu),i("finish",fu),i("gallery",()=>e(912,L)),i("settings",()=>Ms("options","pause")),i("selectFromPause",()=>Ms("chapters","pause")),i("replay",()=>L.time>=pn&&L.time<180?Jd():e(qo[Ei(L.time)][0],L));let t=null;Ce("focus").onpointerdown=c=>{t=c.timeStamp},Ce("focus").oncontextmenu=c=>c.preventDefault(),Ce("focus").onpointercancel=()=>{t=null},Ce("focus").onpointerup=c=>{t!==null&&c.timeStamp-t>=430&&(bs(),t=null)},Ce("focus").onclick=c=>{Ce("focus").blur(),(!c.detail||t!==null)&&Og(),t=null},i("camera",Bg),i("speed",zg),i("skip",kg),i("audio",Vg),i("full",()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>{})});let n=qo.slice();n.splice(2,0,[pn,"\u76EE\u955C\u540C\u6B65"]);for(let[c,[h,u]]of n.entries()){let f=document.createElement("button"),d=xc(c+1);f.dataset.number=d,f.innerHTML="<i>"+d+"</i><b>"+u+"</b><time>"+Yo(h)+'</time><svg aria-hidden="true"><use href="#arrow"/></svg>',f.onclick=()=>{f.blur(),h===pn?Jd():e(h,Rc("save"))},Ce("list").children[c<4?0:c<9?1:2].append(f)}lt("skipHelp",Gt.showSkip);for(let c of["track","voiceVolume","effectVolume","captions","autoplay","showSkip","captionSize","sensitivity"]){let h=Ce(c),u=h.type==="checkbox"?"checked":"value";h[u]=Gt[c],h.type==="range"&&Ng(h,()=>Gr),h.oninput=()=>{Gt[c]=h.type==="range"?Number(h.value):h[u],Ke.level(),du("options",Gt),c==="track"&&Ke.reset(),c==="autoplay"&&tn.reset(),c==="showSkip"&&lt("skipHelp",Gt.showSkip)}}Yg(),i("less",()=>hu(-1)),i("more",()=>hu(1)),i("fitDone",()=>qi()),i("repeatLine",()=>qi());for(let[c,h]of Array.from(Ce("answers").children).entries())h.onclick=()=>{h.blur(),qi(c)};let s=Ce("use"),r=c=>{Dn==="pointer"+c.pointerId&&(Dn=!1)};s.onpointerdown=c=>{c.button!==0||Dn||(c.preventDefault(),s.setPointerCapture(c.pointerId),qi(void 0,"pointer"+c.pointerId))},s.onpointermove=c=>{if(Dn!=="pointer"+c.pointerId)return;let h=s.getBoundingClientRect();(c.clientX<h.left-9||c.clientX>h.right+9||c.clientY<h.top-9||c.clientY>h.bottom+9)&&r(c)},s.onlostpointercapture=s.onpointerup=s.onpointercancel=r,s.onclick=c=>{c.detail===0&&!L.waiting?.[4]&&qi()},window.addEventListener("keydown",c=>{let h=c.code;if(!(c.altKey||c.ctrlKey||c.metaKey)){if(wt==="playing"){if(!c.repeat&&Ss.key(h)){c.preventDefault();return}if(c.target.closest?.("#dollVoices")&&["Space","Enter"].includes(h))return}if(h==="Escape"&&!c.repeat){wt==="playing"?Ms("pauseMenu"):wt==="modal"&&Wd();return}if(wt!=="modal"){if(h==="KeyM"&&!c.repeat&&Vg(),wt==="menu"&&h==="Enter"){c.preventDefault(),Wr(26);return}wt==="playing"&&(["KeyE","Space","Enter","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(h)&&c.preventDefault(),!(L.boarding||c.repeat)&&(ti.add(h),!(L.waiting?.[1]==="fitting"&&Ac.key(h))&&(/^(Key[WASDQR]|Arrow)/.test(h)&&bc(L.chamber),["KeyE","Enter","Space"].includes(h)&&!Dn&&qi(void 0,h),h==="KeyV"&&Bg(),h==="KeyQ"&&!En(L.chamber)&&Og(),h==="KeyG"&&kg(),h==="KeyF"&&zg(),h==="KeyR"&&!En(L.chamber)&&(Be.third?Li(!0):bs()),["KeyA","ArrowLeft"].includes(h)&&hu(-1),["KeyD","ArrowRight"].includes(h)&&hu(1),En(L.chamber)&&["Digit1","Digit2","Digit3"].includes(h)&&qi(Number(h.slice(-1))-1))))}}}),window.addEventListener("keyup",c=>{ti.delete(c.code),Dn===c.code&&(Dn=!1)}),window.addEventListener("blur",mu),document.addEventListener("visibilitychange",()=>{document.hidden&&wt==="playing"&&Ms("pauseMenu")}),window.addEventListener("pagehide",()=>{wt==="playing"&&nn()});let o=Ce("game"),a=null;o.onpointerdown=c=>{if(!(wt!=="playing"||L.boarding||a||c.button!==0)){if(!Be.third&&En(L.chamber)){bc(L.chamber);return}if(Ss.open){Ss.close();return}o.setPointerCapture(c.pointerId),a=[c.clientX,c.clientY,0,c.pointerId,!!L.waiting?.[4]]}},o.onpointermove=c=>{if(wt!=="playing"||!a||a[3]!==c.pointerId)return;if(!Be.third&&En(L.chamber)){a=null,bc(L.chamber);return}let[h,u]=Fg(c.clientX-a[0],c.clientY-a[1]),f=Gt.sensitivity*(Yi?16e-5:106e-6),d=a[2]+Math.abs(h)+Math.abs(u);Be.rotating=d>=6,a=[c.clientX,c.clientY,d,c.pointerId,a[4]],L.waiting?.[1]==="fitting"?(Ac.spin(h*(Yi?.014:.009)*(Be.third?1:-1)),Be.third&&(Be.pitch=Math.max(-.58,Math.min(.45,Be.pitch+u*f)))):wg(Be,L.time,h*f,u*f)},o.onpointerup=c=>{!a||a[3]!==c.pointerId||(Be.rotating=!1,a&&wt==="playing"&&L.waiting?.[1]==="fitting"&&(a[2]<6?Ac.key("KeyQ"):nn()),a[2]<6&&!a[4]&&!L.waiting?.[4]&&wt==="playing"&&!En(L.chamber)&&L.waiting?.[1]!=="fitting"&&(!Yi||L.time>=46)&&qi(),a=null)},o.onlostpointercapture=o.onpointercancel=c=>{a?.[3]===c.pointerId&&(a=null,Be.rotating=!1)},o.onwheel=c=>{if(wt==="playing"){if(!Be.third&&En(L.chamber)){bc(L.chamber);return}if(L.waiting?.[1]==="fitting"&&!Be.third){c.deltaY<0!=!!L.kitClose&&Ac.key("KeyQ");return}Be.third?Be.zoom=Math.max(.53,Math.min(1.21,Be.zoom+c.deltaY*.001)):Ic(Be.inspect-c.deltaY*.0025)}};let l=Ce("stick");l.onpointerdown=c=>{pi.pointer=c.pointerId,l.setPointerCapture(c.pointerId),l.onpointermove(c)},l.onpointermove=c=>{if(c.pointerId!==pi.pointer)return;let h=l.getBoundingClientRect(),[u,f]=Fg(c.clientX-h.left-h.width/2,c.clientY-h.top-h.height/2),d=Math.max(32,Math.hypot(u,f));pi.x=u/d,pi.y=f/d,l.firstChild.style.transform="translate("+u/d*27+"px,"+f/d*27+"px)"},l.onpointerup=l.onpointercancel=()=>{pi.x=pi.y=0,pi.pointer=null,l.firstChild.style.transform=""},o.addEventListener("webglcontextlost",c=>{c.preventDefault(),wt==="playing"&&nn(),Pc("loading"),Vn("loadText","\u56FE\u5F62\u4E0A\u4E0B\u6587\u5DF2\u6682\u505C\uFF0C\u6B63\u5728\u6062\u590D")}),o.addEventListener("webglcontextrestored",()=>location.reload())}async function pb(){db(),Rn=await Ig(Ce("game"),Ts.model,Ts.visor),fu(),location.hash==="#lab-check"&&(window.lab={start:Wr,visit:Jd,run:()=>L,view:Be,mode:()=>wt,stats:()=>Rn.renderer.info.render,step:pu?jg:void 0,camera:()=>({fov:Rn.cam.fov,yaw:Rn.cam.rotation.y,heading:Rn.hero.model.rotation.y-Math.PI,offset:Rn.cam.rotation.y-Rn.hero.model.rotation.y+Math.PI,eyes:Rn.hero.fx.imprint.value,blink:Rn.hero.fx.blink.value.toArray(),visor:Rn.hero.joint.Head.getObjectByName("CyberVisor").visible,flower:Rn.hero.joint.Lily.visible,exit:Rn.exit.visible&&Rn.exit.parent.visible,jaw:["MouthSphere","CheekLink_L","CheekLink_R","ChinRail"].map(i=>Rn.hero.joint.Head.getObjectByName(i).visible),wrists:["HandL","HandR"].map(i=>{let{model:e,joint:t}=Rn.hero;return e.worldToLocal(t[i].getWorldPosition(e.position.clone())).toArray()})})}),requestAnimationFrame($g)}pb().catch(i=>{Vn("loadText","\u573A\u666F\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u542F\u7528\u6D4F\u89C8\u5668\u786C\u4EF6\u52A0\u901F\u3002 "+i.message),console.error(i)});})();

}
