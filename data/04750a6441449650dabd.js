function launchDollLine(){
(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Jm=0,sd=1,$m=2;var rd=1,Qm=2,os=3,xn=0,Rn=1,rn=2,Ps=0,Ar=1,Cn=2,od=3,ad=4,e0=5,er=100,t0=101,n0=102,i0=103,s0=104,r0=200,o0=201,a0=202,c0=203,Gl=204,Wl=205,l0=206,h0=207,u0=208,f0=209,d0=210,p0=211,m0=212,g0=213,x0=214,ph=0,mh=1,gh=2,Er=3,xh=4,yh=5,vh=6,_h=7,Mh=0,y0=1,v0=2,Ls=0,_0=1,M0=2,b0=3,S0=4,w0=5,T0=6,A0=7,Wf="attached",E0="detached",cd=300,Yr=301,Kr=302,bh=303,Sh=304,Pc=306,es=1e3,$i=1001,Bo=1002,wn=1003,wh=1004;var Zr=1005;var Tn=1006,Jo=1007;var ki=1008;var hi=1009,ld=1010,hd=1011,$o=1012,Th=1013,rr=1014,wi=1015,or=1016,Ah=1017,Eh=1018,Qo=1020,ud=35902,fd=35899,dd=1021,pd=1022,ui=1023,ko=1026,ea=1027,ta=1028,Rh=1029,md=1030,Ch=1031;var Ih=1033,Lc=33776,Dc=33777,Nc=33778,Uc=33779,Ph=35840,Lh=35841,Dh=35842,Nh=35843,Uh=36196,Fh=37492,Oh=37496,Bh=37808,kh=37809,zh=37810,Vh=37811,Hh=37812,Gh=37813,Wh=37814,Xh=37815,qh=37816,Yh=37817,Kh=37818,Zh=37819,jh=37820,Jh=37821,$h=36492,Qh=36494,eu=36495,tu=36283,nu=36284,iu=36285,su=36286;var Rr=2300,Cr=2301,Hl=2302,Xf=2400,qf=2401,Yf=2402,R0=2500;var gd=0,Fc=1,na=2,C0=3200,I0=3201;var ru=0,P0=1,Ds="",Xt="srgb",An="srgb-linear",Za="linear",Nt="srgb";var wr=7680;var Kf=519,L0=512,D0=513,N0=514,xd=515,U0=516,F0=517,O0=518,B0=519,Xl=35044,Oc=35048;var yd="300 es",Oi=2e3,ja=2001;var ws=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],lm=1234567,Xa=Math.PI/180,Ir=180/Math.PI;function bi(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Nn[n&255]+Nn[n>>8&255]+Nn[n>>16&255]+Nn[n>>24&255]+"-"+Nn[e&255]+Nn[e>>8&255]+"-"+Nn[e>>16&15|64]+Nn[e>>24&255]+"-"+Nn[t&63|128]+Nn[t>>8&255]+"-"+Nn[t>>16&255]+Nn[t>>24&255]+Nn[i&255]+Nn[i>>8&255]+Nn[i>>16&255]+Nn[i>>24&255]).toLowerCase()}function yt(n,e,t){return Math.max(e,Math.min(t,n))}function vd(n,e){return(n%e+e)%e}function zx(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Vx(n,e,t){return n!==e?(t-n)/(e-n):0}function qa(n,e,t){return(1-t)*n+t*e}function Hx(n,e,t,i){return qa(n,e,1-Math.exp(-t*i))}function Gx(n,e=1){return e-Math.abs(vd(n,e*2)-e)}function Wx(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Xx(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function qx(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Yx(n,e){return n+Math.random()*(e-n)}function Kx(n){return n*(.5-Math.random())}function Zx(n){n!==void 0&&(lm=n);let e=lm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function jx(n){return n*Xa}function Jx(n){return n*Ir}function $x(n){return(n&n-1)===0&&n!==0}function Qx(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function ey(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function ty(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),h=o((e+i)/2),u=r((e-i)/2),f=o((e-i)/2),d=r((i-e)/2),p=o((i-e)/2);switch(s){case"XYX":n.set(a*h,l*u,l*f,a*c);break;case"YZY":n.set(l*f,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*f,a*h,a*c);break;case"XZX":n.set(a*h,l*p,l*d,a*c);break;case"YXY":n.set(l*d,a*h,l*p,a*c);break;case"ZYZ":n.set(l*p,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ui(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Dt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ia={DEG2RAD:Xa,RAD2DEG:Ir,generateUUID:bi,clamp:yt,euclideanModulo:vd,mapLinear:zx,inverseLerp:Vx,lerp:qa,damp:Hx,pingpong:Gx,smoothstep:Wx,smootherstep:Xx,randInt:qx,randFloat:Yx,randFloatSpread:Kx,seededRandom:Zx,degToRad:jx,radToDeg:Jx,isPowerOfTwo:$x,ceilPowerOfTwo:Qx,floorPowerOfTwo:ey,setQuaternionFromProperEuler:ty,normalize:Dt,denormalize:Ui},ve=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(yt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(yt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ct=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=p,e[t+3]=x;return}if(u!==x||l!==f||c!==d||h!==p){let g=1-a,m=l*f+c*d+h*p+u*x,_=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){let S=Math.sqrt(v),w=Math.atan2(S,m*_);g=Math.sin(g*w)/S,a=Math.sin(a*w)/S}let y=a*_;if(l=l*g+f*y,c=c*g+d*y,h=h*g+p*y,u=u*g+x*y,g===1-a){let S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+h*u+l*d-c*f,e[t+1]=l*p+h*f+c*u-a*d,e[t+2]=c*p+h*d+a*f-l*u,e[t+3]=h*p-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),f=l(i/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(yt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(yt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return df.copy(this).projectOnVector(e),this.sub(df)}reflect(e){return this.sub(df.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(yt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},df=new D,hm=new Ct,mt=class n{constructor(e,t,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],p=i[8],x=s[0],g=s[3],m=s[6],_=s[1],v=s[4],y=s[7],S=s[2],w=s[5],E=s[8];return r[0]=o*x+a*_+l*S,r[3]=o*g+a*v+l*w,r[6]=o*m+a*y+l*E,r[1]=c*x+h*_+u*S,r[4]=c*g+h*v+u*w,r[7]=c*m+h*y+u*E,r[2]=f*x+d*_+p*S,r[5]=f*g+d*v+p*w,r[8]=f*m+d*y+p*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,p=t*u+i*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=u*x,e[1]=(s*c-h*i)*x,e[2]=(a*i-s*o)*x,e[3]=f*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(pf.makeScale(e,t)),this}rotate(e){return this.premultiply(pf.makeRotation(-e)),this}translate(e,t){return this.premultiply(pf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},pf=new mt;function _d(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function zo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function k0(){let n=zo("canvas");return n.style.display="block",n}var um={};function Vo(n){n in um||(um[n]=!0,console.warn(n))}function z0(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var fm=new mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dm=new mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ny(){let n={enabled:!0,workingColorSpace:An,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Nt&&(s.r=Ss(s.r),s.g=Ss(s.g),s.b=Ss(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Nt&&(s.r=Oo(s.r),s.g=Oo(s.g),s.b=Oo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ds?Za:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Vo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Vo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[An]:{primaries:e,whitePoint:i,transfer:Za,toXYZ:fm,fromXYZ:dm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Xt},outputColorSpaceConfig:{drawingBufferColorSpace:Xt}},[Xt]:{primaries:e,whitePoint:i,transfer:Nt,toXYZ:fm,fromXYZ:dm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Xt}}}),n}var St=ny();function Ss(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Oo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var vo,ql=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{vo===void 0&&(vo=zo("canvas")),vo.width=e.width,vo.height=e.height;let s=vo.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=vo}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=zo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ss(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ss(t[i]/255)*255):t[i]=Ss(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},iy=0,Ho=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:iy++}),this.uuid=bi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(mf(s[o].image)):r.push(mf(s[o]))}else r=mf(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function mf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ql.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var sy=0,gf=new D,hn=class n extends ws{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=$i,s=$i,r=Tn,o=ki,a=ui,l=hi,c=n.DEFAULT_ANISOTROPY,h=Ds){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sy++}),this.uuid=bi(),this.name="",this.source=new Ho(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new mt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(gf).x}get height(){return this.source.getSize(gf).y}get depth(){return this.source.getSize(gf).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==cd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case es:e.x=e.x-Math.floor(e.x);break;case $i:e.x=e.x<0?0:1;break;case Bo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case es:e.y=e.y-Math.floor(e.y);break;case $i:e.y=e.y<0?0:1;break;case Bo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=cd;hn.DEFAULT_ANISOTROPY=1;var lt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,y=(d+1)/2,S=(m+1)/2,w=(h+f)/4,E=(u+x)/4,T=(p+g)/4;return v>y&&v>S?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=w/i,r=E/i):y>S?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=w/s,r=T/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=E/r,s=T/r),this.set(i,s,r,t),this}let _=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(u-x)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this.w=yt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this.w=yt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(yt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Yl=class extends ws{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new hn(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:Tn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ho(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yn=class extends Yl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ja=class extends hn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Kl=class extends hn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ai=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Li.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Li.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Li.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Li):Li.fromBufferAttribute(r,o),Li.applyMatrix4(e.matrixWorld),this.expandByPoint(Li);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),fl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),fl.copy(i.boundingBox)),fl.applyMatrix4(e.matrixWorld),this.union(fl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Li),Li.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Da),dl.subVectors(this.max,Da),_o.subVectors(e.a,Da),Mo.subVectors(e.b,Da),bo.subVectors(e.c,Da),Ks.subVectors(Mo,_o),Zs.subVectors(bo,Mo),_r.subVectors(_o,bo);let t=[0,-Ks.z,Ks.y,0,-Zs.z,Zs.y,0,-_r.z,_r.y,Ks.z,0,-Ks.x,Zs.z,0,-Zs.x,_r.z,0,-_r.x,-Ks.y,Ks.x,0,-Zs.y,Zs.x,0,-_r.y,_r.x,0];return!xf(t,_o,Mo,bo,dl)||(t=[1,0,0,0,1,0,0,0,1],!xf(t,_o,Mo,bo,dl))?!1:(pl.crossVectors(Ks,Zs),t=[pl.x,pl.y,pl.z],xf(t,_o,Mo,bo,dl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Li).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Li).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(xs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},xs=[new D,new D,new D,new D,new D,new D,new D,new D],Li=new D,fl=new ai,_o=new D,Mo=new D,bo=new D,Ks=new D,Zs=new D,_r=new D,Da=new D,dl=new D,pl=new D,Mr=new D;function xf(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Mr.fromArray(n,r);let a=s.x*Math.abs(Mr.x)+s.y*Math.abs(Mr.y)+s.z*Math.abs(Mr.z),l=e.dot(Mr),c=t.dot(Mr),h=i.dot(Mr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var ry=new ai,Na=new D,yf=new D,Fn=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):ry.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Na.subVectors(e,this.center);let t=Na.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Na,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Na.copy(e.center).add(yf)),this.expandByPoint(Na.copy(e.center).sub(yf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ys=new D,vf=new D,ml=new D,js=new D,_f=new D,gl=new D,Mf=new D,Pr=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ys)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ys.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ys.copy(this.origin).addScaledVector(this.direction,t),ys.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){vf.copy(e).add(t).multiplyScalar(.5),ml.copy(t).sub(e).normalize(),js.copy(this.origin).sub(vf);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ml),a=js.dot(this.direction),l=-js.dot(ml),c=js.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*l-a,f=o*a-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(vf).addScaledVector(ml,f),d}intersectSphere(e,t){ys.subVectors(e.center,this.origin);let i=ys.dot(this.direction),s=ys.dot(ys)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ys)!==null}intersectTriangle(e,t,i,s,r){_f.subVectors(t,e),gl.subVectors(i,e),Mf.crossVectors(_f,gl);let o=this.direction.dot(Mf),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;js.subVectors(this.origin,e);let l=a*this.direction.dot(gl.crossVectors(js,gl));if(l<0)return null;let c=a*this.direction.dot(_f.cross(js));if(c<0||l+c>o)return null;let h=-a*js.dot(Mf);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},at=class n{constructor(e,t,i,s,r,o,a,l,c,h,u,f,d,p,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,u,f,d,p,x,g)}set(e,t,i,s,r,o,a,l,c,h,u,f,d,p,x,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/So.setFromMatrixColumn(e,0).length(),r=1/So.setFromMatrixColumn(e,1).length(),o=1/So.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,p=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+p*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,p=c*h,x=c*u;t[0]=f+x*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-p,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,p=c*h,x=c*u;t[0]=f-x*a,t[4]=-o*u,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,p=a*h,x=a*u;t[0]=l*h,t[4]=p*c-d,t[8]=f*c+x,t[1]=l*u,t[5]=x*c+f,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,p=a*l,x=a*c;t[0]=l*h,t[4]=x-f*u,t[8]=p*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+p,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*l,d=o*c,p=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-p,t[2]=p*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(oy,e,ay)}lookAt(e,t,i){let s=this.elements;return si.subVectors(e,t),si.lengthSq()===0&&(si.z=1),si.normalize(),Js.crossVectors(i,si),Js.lengthSq()===0&&(Math.abs(i.z)===1?si.x+=1e-4:si.z+=1e-4,si.normalize(),Js.crossVectors(i,si)),Js.normalize(),xl.crossVectors(si,Js),s[0]=Js.x,s[4]=xl.x,s[8]=si.x,s[1]=Js.y,s[5]=xl.y,s[9]=si.y,s[2]=Js.z,s[6]=xl.z,s[10]=si.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],p=i[2],x=i[6],g=i[10],m=i[14],_=i[3],v=i[7],y=i[11],S=i[15],w=s[0],E=s[4],T=s[8],b=s[12],M=s[1],C=s[5],N=s[9],k=s[13],V=s[2],G=s[6],U=s[10],W=s[14],B=s[3],J=s[7],q=s[11],ee=s[15];return r[0]=o*w+a*M+l*V+c*B,r[4]=o*E+a*C+l*G+c*J,r[8]=o*T+a*N+l*U+c*q,r[12]=o*b+a*k+l*W+c*ee,r[1]=h*w+u*M+f*V+d*B,r[5]=h*E+u*C+f*G+d*J,r[9]=h*T+u*N+f*U+d*q,r[13]=h*b+u*k+f*W+d*ee,r[2]=p*w+x*M+g*V+m*B,r[6]=p*E+x*C+g*G+m*J,r[10]=p*T+x*N+g*U+m*q,r[14]=p*b+x*k+g*W+m*ee,r[3]=_*w+v*M+y*V+S*B,r[7]=_*E+v*C+y*G+S*J,r[11]=_*T+v*N+y*U+S*q,r[15]=_*b+v*k+y*W+S*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],p=e[3],x=e[7],g=e[11],m=e[15];return p*(+r*l*u-s*c*u-r*a*f+i*c*f+s*a*d-i*l*d)+x*(+t*l*d-t*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+g*(+t*c*u-t*a*d-r*o*u+i*o*d+r*a*h-i*c*h)+m*(-s*a*h-t*l*u+t*a*f+s*o*u-i*o*f+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],p=e[12],x=e[13],g=e[14],m=e[15],_=u*g*c-x*f*c+x*l*d-a*g*d-u*l*m+a*f*m,v=p*f*c-h*g*c-p*l*d+o*g*d+h*l*m-o*f*m,y=h*x*c-p*u*c+p*a*d-o*x*d-h*a*m+o*u*m,S=p*u*l-h*x*l-p*a*f+o*x*f+h*a*g-o*u*g,w=t*_+i*v+s*y+r*S;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/w;return e[0]=_*E,e[1]=(x*f*r-u*g*r-x*s*d+i*g*d+u*s*m-i*f*m)*E,e[2]=(a*g*r-x*l*r+x*s*c-i*g*c-a*s*m+i*l*m)*E,e[3]=(u*l*r-a*f*r-u*s*c+i*f*c+a*s*d-i*l*d)*E,e[4]=v*E,e[5]=(h*g*r-p*f*r+p*s*d-t*g*d-h*s*m+t*f*m)*E,e[6]=(p*l*r-o*g*r-p*s*c+t*g*c+o*s*m-t*l*m)*E,e[7]=(o*f*r-h*l*r+h*s*c-t*f*c-o*s*d+t*l*d)*E,e[8]=y*E,e[9]=(p*u*r-h*x*r-p*i*d+t*x*d+h*i*m-t*u*m)*E,e[10]=(o*x*r-p*a*r+p*i*c-t*x*c-o*i*m+t*a*m)*E,e[11]=(h*a*r-o*u*r-h*i*c+t*u*c+o*i*d-t*a*d)*E,e[12]=S*E,e[13]=(h*x*s-p*u*s+p*i*f-t*x*f-h*i*g+t*u*g)*E,e[14]=(p*a*s-o*x*s-p*i*l+t*x*l+o*i*g-t*a*g)*E,e[15]=(o*u*s-h*a*s+h*i*l-t*u*l-o*i*f+t*a*f)*E,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,p=r*u,x=o*h,g=o*u,m=a*u,_=l*c,v=l*h,y=l*u,S=i.x,w=i.y,E=i.z;return s[0]=(1-(x+m))*S,s[1]=(d+y)*S,s[2]=(p-v)*S,s[3]=0,s[4]=(d-y)*w,s[5]=(1-(f+m))*w,s[6]=(g+_)*w,s[7]=0,s[8]=(p+v)*E,s[9]=(g-_)*E,s[10]=(1-(f+x))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=So.set(s[0],s[1],s[2]).length(),o=So.set(s[4],s[5],s[6]).length(),a=So.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Di.copy(this);let c=1/r,h=1/o,u=1/a;return Di.elements[0]*=c,Di.elements[1]*=c,Di.elements[2]*=c,Di.elements[4]*=h,Di.elements[5]*=h,Di.elements[6]*=h,Di.elements[8]*=u,Di.elements[9]*=u,Di.elements[10]*=u,t.setFromRotationMatrix(Di),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Oi,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(i-s),f=(t+e)/(t-e),d=(i+s)/(i-s),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===Oi)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===ja)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Oi,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-s),f=-(t+e)/(t-e),d=-(i+s)/(i-s),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===Oi)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===ja)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},So=new D,Di=new at,oy=new D(0,0,0),ay=new D(1,1,1),Js=new D,xl=new D,si=new D,pm=new at,mm=new Ct,Kn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(yt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-yt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return pm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pm,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return mm.setFromEuler(this),this.setFromQuaternion(mm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Kn.DEFAULT_ORDER="XYZ";var $a=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},cy=0,gm=new D,wo=new Ct,vs=new at,yl=new D,Ua=new D,ly=new D,hy=new Ct,xm=new D(1,0,0),ym=new D(0,1,0),vm=new D(0,0,1),_m={type:"added"},uy={type:"removed"},To={type:"childadded",child:null},bf={type:"childremoved",child:null},Ut=class n extends ws{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cy++}),this.uuid=bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new D,t=new Kn,i=new Ct,s=new D(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new at},normalMatrix:{value:new mt}}),this.matrix=new at,this.matrixWorld=new at,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $a,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wo.setFromAxisAngle(e,t),this.quaternion.multiply(wo),this}rotateOnWorldAxis(e,t){return wo.setFromAxisAngle(e,t),this.quaternion.premultiply(wo),this}rotateX(e){return this.rotateOnAxis(xm,e)}rotateY(e){return this.rotateOnAxis(ym,e)}rotateZ(e){return this.rotateOnAxis(vm,e)}translateOnAxis(e,t){return gm.copy(e).applyQuaternion(this.quaternion),this.position.add(gm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xm,e)}translateY(e){return this.translateOnAxis(ym,e)}translateZ(e){return this.translateOnAxis(vm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vs.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?yl.copy(e):yl.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ua.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vs.lookAt(Ua,yl,this.up):vs.lookAt(yl,Ua,this.up),this.quaternion.setFromRotationMatrix(vs),s&&(vs.extractRotation(s.matrixWorld),wo.setFromRotationMatrix(vs),this.quaternion.premultiply(wo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_m),To.child=e,this.dispatchEvent(To),To.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(uy),bf.child=e,this.dispatchEvent(bf),bf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vs.multiply(e.parent.matrixWorld)),e.applyMatrix4(vs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_m),To.child=e,this.dispatchEvent(To),To.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ua,e,ly),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ua,hy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Ut.DEFAULT_UP=new D(0,1,0);Ut.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ni=new D,_s=new D,Sf=new D,Ms=new D,Ao=new D,Eo=new D,Mm=new D,wf=new D,Tf=new D,Af=new D,Ef=new lt,Rf=new lt,Cf=new lt,Fi=class n{constructor(e=new D,t=new D,i=new D){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Ni.subVectors(e,t),s.cross(Ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Ni.subVectors(s,t),_s.subVectors(i,t),Sf.subVectors(e,t);let o=Ni.dot(Ni),a=Ni.dot(_s),l=Ni.dot(Sf),c=_s.dot(_s),h=_s.dot(Sf),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ms)===null?!1:Ms.x>=0&&Ms.y>=0&&Ms.x+Ms.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Ms)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ms.x),l.addScaledVector(o,Ms.y),l.addScaledVector(a,Ms.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Ef.setScalar(0),Rf.setScalar(0),Cf.setScalar(0),Ef.fromBufferAttribute(e,t),Rf.fromBufferAttribute(e,i),Cf.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Ef,r.x),o.addScaledVector(Rf,r.y),o.addScaledVector(Cf,r.z),o}static isFrontFacing(e,t,i,s){return Ni.subVectors(i,t),_s.subVectors(e,t),Ni.cross(_s).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ni.subVectors(this.c,this.b),_s.subVectors(this.a,this.b),Ni.cross(_s).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Ao.subVectors(s,i),Eo.subVectors(r,i),wf.subVectors(e,i);let l=Ao.dot(wf),c=Eo.dot(wf);if(l<=0&&c<=0)return t.copy(i);Tf.subVectors(e,s);let h=Ao.dot(Tf),u=Eo.dot(Tf);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(i).addScaledVector(Ao,o);Af.subVectors(e,r);let d=Ao.dot(Af),p=Eo.dot(Af);if(p>=0&&d<=p)return t.copy(r);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(i).addScaledVector(Eo,a);let g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return Mm.subVectors(r,s),a=(u-h)/(u-h+(d-p)),t.copy(s).addScaledVector(Mm,a);let m=1/(g+x+f);return o=x*m,a=f*m,t.copy(i).addScaledVector(Ao,o).addScaledVector(Eo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},V0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$s={h:0,s:0,l:0},vl={h:0,s:0,l:0};function If(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var He=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,St.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=St.workingColorSpace){return this.r=e,this.g=t,this.b=i,St.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=St.workingColorSpace){if(e=vd(e,1),t=yt(t,0,1),i=yt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=If(o,r,e+1/3),this.g=If(o,r,e),this.b=If(o,r,e-1/3)}return St.colorSpaceToWorking(this,s),this}setStyle(e,t=Xt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xt){let i=V0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ss(e.r),this.g=Ss(e.g),this.b=Ss(e.b),this}copyLinearToSRGB(e){return this.r=Oo(e.r),this.g=Oo(e.g),this.b=Oo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xt){return St.workingToColorSpace(Un.copy(this),e),Math.round(yt(Un.r*255,0,255))*65536+Math.round(yt(Un.g*255,0,255))*256+Math.round(yt(Un.b*255,0,255))}getHexString(e=Xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=St.workingColorSpace){St.workingToColorSpace(Un.copy(this),t);let i=Un.r,s=Un.g,r=Un.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=St.workingColorSpace){return St.workingToColorSpace(Un.copy(this),t),e.r=Un.r,e.g=Un.g,e.b=Un.b,e}getStyle(e=Xt){St.workingToColorSpace(Un.copy(this),e);let t=Un.r,i=Un.g,s=Un.b;return e!==Xt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL($s),this.setHSL($s.h+e,$s.s+t,$s.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL($s),e.getHSL(vl);let i=qa($s.h,vl.h,t),s=qa($s.s,vl.s,t),r=qa($s.l,vl.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Un=new He;He.NAMES=V0;var fy=0,On=class extends ws{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fy++}),this.uuid=bi(),this.name="",this.type="Material",this.blending=Ar,this.side=xn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gl,this.blendDst=Wl,this.blendEquation=er,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=Er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wr,this.stencilZFail=wr,this.stencilZPass=wr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ar&&(i.blending=this.blending),this.side!==xn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Gl&&(i.blendSrc=this.blendSrc),this.blendDst!==Wl&&(i.blendDst=this.blendDst),this.blendEquation!==er&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Er&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Kf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==wr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==wr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==wr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Lt=class extends On{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=Mh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var cn=new D,_l=new ve,dy=0,Tt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:dy++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Xl,this.updateRanges=[],this.gpuType=wi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)_l.fromBufferAttribute(this,t),_l.applyMatrix3(e),this.setXY(t,_l.x,_l.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix3(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix4(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.applyNormalMatrix(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.transformDirection(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ui(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Dt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ui(t,this.array)),t}setX(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ui(t,this.array)),t}setY(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ui(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ui(t,this.array)),t}setW(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),i=Dt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),i=Dt(i,this.array),s=Dt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),i=Dt(i,this.array),s=Dt(s,this.array),r=Dt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Xl&&(e.usage=this.usage),e}};var Lr=class extends Tt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Qa=class extends Tt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ht=class extends Tt{constructor(e,t,i){super(new Float32Array(e),t,i)}},py=0,_i=new at,Pf=new Ut,Ro=new D,ri=new ai,Fa=new ai,gn=new D,It=class n extends ws{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:py++}),this.uuid=bi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(_d(e)?Qa:Lr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new mt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return _i.makeRotationFromQuaternion(e),this.applyMatrix4(_i),this}rotateX(e){return _i.makeRotationX(e),this.applyMatrix4(_i),this}rotateY(e){return _i.makeRotationY(e),this.applyMatrix4(_i),this}rotateZ(e){return _i.makeRotationZ(e),this.applyMatrix4(_i),this}translate(e,t,i){return _i.makeTranslation(e,t,i),this.applyMatrix4(_i),this}scale(e,t,i){return _i.makeScale(e,t,i),this.applyMatrix4(_i),this}lookAt(e){return Pf.lookAt(e),Pf.updateMatrix(),this.applyMatrix4(Pf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ro).negate(),this.translate(Ro.x,Ro.y,Ro.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ht(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];ri.setFromBufferAttribute(r),this.morphTargetsRelative?(gn.addVectors(this.boundingBox.min,ri.min),this.boundingBox.expandByPoint(gn),gn.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(gn)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let i=this.boundingSphere.center;if(ri.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Fa.setFromBufferAttribute(a),this.morphTargetsRelative?(gn.addVectors(ri.min,Fa.min),ri.expandByPoint(gn),gn.addVectors(ri.max,Fa.max),ri.expandByPoint(gn)):(ri.expandByPoint(Fa.min),ri.expandByPoint(Fa.max))}ri.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)gn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(gn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)gn.fromBufferAttribute(a,c),l&&(Ro.fromBufferAttribute(e,c),gn.add(Ro)),s=Math.max(s,i.distanceToSquared(gn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Tt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let T=0;T<i.count;T++)a[T]=new D,l[T]=new D;let c=new D,h=new D,u=new D,f=new ve,d=new ve,p=new ve,x=new D,g=new D;function m(T,b,M){c.fromBufferAttribute(i,T),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,M),f.fromBufferAttribute(r,T),d.fromBufferAttribute(r,b),p.fromBufferAttribute(r,M),h.sub(c),u.sub(c),d.sub(f),p.sub(f);let C=1/(d.x*p.y-p.x*d.y);isFinite(C)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(C),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(C),a[T].add(x),a[b].add(x),a[M].add(x),l[T].add(g),l[b].add(g),l[M].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let T=0,b=_.length;T<b;++T){let M=_[T],C=M.start,N=M.count;for(let k=C,V=C+N;k<V;k+=3)m(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let v=new D,y=new D,S=new D,w=new D;function E(T){S.fromBufferAttribute(s,T),w.copy(S);let b=a[T];v.copy(b),v.sub(S.multiplyScalar(S.dot(b))).normalize(),y.crossVectors(w,b);let C=y.dot(l[T])<0?-1:1;o.setXYZW(T,v.x,v.y,v.z,C)}for(let T=0,b=_.length;T<b;++T){let M=_[T],C=M.start,N=M.count;for(let k=C,V=C+N;k<V;k+=3)E(e.getX(k+0)),E(e.getX(k+1)),E(e.getX(k+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Tt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,u=new D;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)gn.fromBufferAttribute(e,t),gn.normalize(),e.setXYZ(t,gn.x,gn.y,gn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let m=0;m<h;m++)f[p++]=c[d++]}return new Tt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},bm=new at,br=new Pr,Ml=new Fn,Sm=new D,bl=new D,Sl=new D,wl=new D,Lf=new D,Tl=new D,wm=new D,Al=new D,ft=class extends Ut{constructor(e=new It,t=new Lt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Tl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Lf.fromBufferAttribute(u,e),o?Tl.addScaledVector(Lf,h):Tl.addScaledVector(Lf.sub(t),h))}t.add(Tl)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ml.copy(i.boundingSphere),Ml.applyMatrix4(r),br.copy(e.ray).recast(e.near),!(Ml.containsPoint(br.origin)===!1&&(br.intersectSphere(Ml,Sm)===null||br.origin.distanceToSquared(Sm)>(e.far-e.near)**2))&&(bm.copy(r).invert(),br.copy(e.ray).applyMatrix4(bm),!(i.boundingBox!==null&&br.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,br)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=o[g.materialIndex],_=Math.max(g.start,d.start),v=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let y=_,S=v;y<S;y+=3){let w=a.getX(y),E=a.getX(y+1),T=a.getX(y+2);s=El(this,m,e,i,c,h,u,w,E,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let _=a.getX(g),v=a.getX(g+1),y=a.getX(g+2);s=El(this,o,e,i,c,h,u,_,v,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=o[g.materialIndex],_=Math.max(g.start,d.start),v=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let y=_,S=v;y<S;y+=3){let w=y,E=y+1,T=y+2;s=El(this,m,e,i,c,h,u,w,E,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let _=g,v=g+1,y=g+2;s=El(this,o,e,i,c,h,u,_,v,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function my(n,e,t,i,s,r,o,a){let l;if(e.side===Rn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===xn,a),l===null)return null;Al.copy(a),Al.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Al);return c<t.near||c>t.far?null:{distance:c,point:Al.clone(),object:n}}function El(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,bl),n.getVertexPosition(l,Sl),n.getVertexPosition(c,wl);let h=my(n,e,t,i,bl,Sl,wl,wm);if(h){let u=new D;Fi.getBarycoord(wm,bl,Sl,wl,u),s&&(h.uv=Fi.getInterpolatedAttribute(s,a,l,c,u,new ve)),r&&(h.uv1=Fi.getInterpolatedAttribute(r,a,l,c,u,new ve)),o&&(h.normal=Fi.getInterpolatedAttribute(o,a,l,c,u,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new D,materialIndex:0};Fi.getNormal(bl,Sl,wl,f.normal),h.face=f,h.barycoord=u}return h}var Si=class n extends It{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,i,t,e,o,r,0),p("z","y","x",1,-1,i,t,-e,o,r,1),p("x","z","y",1,1,e,i,t,s,o,2),p("x","z","y",1,-1,e,i,-t,s,o,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ht(c,3)),this.setAttribute("normal",new ht(h,3)),this.setAttribute("uv",new ht(u,2));function p(x,g,m,_,v,y,S,w,E,T,b){let M=y/E,C=S/T,N=y/2,k=S/2,V=w/2,G=E+1,U=T+1,W=0,B=0,J=new D;for(let q=0;q<U;q++){let ee=q*C-k;for(let Ee=0;Ee<G;Ee++){let Me=Ee*M-N;J[x]=Me*_,J[g]=ee*v,J[m]=V,c.push(J.x,J.y,J.z),J[x]=0,J[g]=0,J[m]=w>0?1:-1,h.push(J.x,J.y,J.z),u.push(Ee/E),u.push(1-q/T),W+=1}}for(let q=0;q<T;q++)for(let ee=0;ee<E;ee++){let Ee=f+ee+G*q,Me=f+ee+G*(q+1),xe=f+(ee+1)+G*(q+1),Ce=f+(ee+1)+G*q;l.push(Ee,Me,Ce),l.push(Me,xe,Ce),B+=6}a.addGroup(d,B,b),d+=B,f+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function jr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Bn(n){let e={};for(let t=0;t<n.length;t++){let i=jr(n[t]);for(let s in i)e[s]=i[s]}return e}function gy(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Md(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:St.workingColorSpace}var ou={clone:jr,merge:Bn},xy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,En=class extends On{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xy,this.fragmentShader=yy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=jr(e.uniforms),this.uniformsGroups=gy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},ec=class extends Ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new at,this.projectionMatrix=new at,this.projectionMatrixInverse=new at,this.coordinateSystem=Oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Qs=new D,Tm=new ve,Am=new ve,Vt=class extends ec{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ir*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Xa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ir*2*Math.atan(Math.tan(Xa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Qs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Qs.x,Qs.y).multiplyScalar(-e/Qs.z),Qs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Qs.x,Qs.y).multiplyScalar(-e/Qs.z)}getViewSize(e,t){return this.getViewBounds(e,Tm,Am),t.subVectors(Am,Tm)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Xa*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Co=-90,Io=1,Zl=class extends Ut{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Vt(Co,Io,e,t);s.layers=this.layers,this.add(s);let r=new Vt(Co,Io,e,t);r.layers=this.layers,this.add(r);let o=new Vt(Co,Io,e,t);o.layers=this.layers,this.add(o);let a=new Vt(Co,Io,e,t);a.layers=this.layers,this.add(a);let l=new Vt(Co,Io,e,t);l.layers=this.layers,this.add(l);let c=new Vt(Co,Io,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Oi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ja)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},tc=class extends hn{constructor(e=[],t=Yr,i,s,r,o,a,l,c,h){super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},jl=class extends Yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new tc(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Si(5,5,5),r=new En({name:"CubemapFromEquirect",uniforms:jr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Rn,blending:Ps});r.uniforms.tEquirect.value=t;let o=new ft(s,r),a=t.minFilter;return t.minFilter===ki&&(t.minFilter=Tn),new Zl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},oi=class extends Ut{constructor(){super(),this.isGroup=!0,this.type="Group"}},vy={type:"move"},Go=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new oi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new oi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new oi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,i),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(vy)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new oi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},nc=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new He(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Dr=class extends Ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kn,this.environmentIntensity=1,this.environmentRotation=new Kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Nr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Xl,this.updateRanges=[],this.version=0,this.uuid=bi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Vn=new D,tr=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Vn.fromBufferAttribute(this,t),Vn.applyMatrix4(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Vn.fromBufferAttribute(this,t),Vn.applyNormalMatrix(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Vn.fromBufferAttribute(this,t),Vn.transformDirection(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Ui(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Dt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Dt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ui(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ui(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ui(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ui(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Dt(t,this.array),i=Dt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Dt(t,this.array),i=Dt(i,this.array),s=Dt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Dt(t,this.array),i=Dt(i,this.array),s=Dt(s,this.array),r=Dt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Tt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Wo=class extends On{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Po,Oa=new D,Lo=new D,Do=new D,No=new ve,Ba=new ve,H0=new at,Rl=new D,ka=new D,Cl=new D,Em=new ve,Df=new ve,Rm=new ve,ic=class extends Ut{constructor(e=new Wo){if(super(),this.isSprite=!0,this.type="Sprite",Po===void 0){Po=new It;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Nr(t,5);Po.setIndex([0,1,2,0,2,3]),Po.setAttribute("position",new tr(i,3,0,!1)),Po.setAttribute("uv",new tr(i,2,3,!1))}this.geometry=Po,this.material=e,this.center=new ve(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Lo.setFromMatrixScale(this.matrixWorld),H0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Do.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Lo.multiplyScalar(-Do.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Il(Rl.set(-.5,-.5,0),Do,o,Lo,s,r),Il(ka.set(.5,-.5,0),Do,o,Lo,s,r),Il(Cl.set(.5,.5,0),Do,o,Lo,s,r),Em.set(0,0),Df.set(1,0),Rm.set(1,1);let a=e.ray.intersectTriangle(Rl,ka,Cl,!1,Oa);if(a===null&&(Il(ka.set(-.5,.5,0),Do,o,Lo,s,r),Df.set(0,1),a=e.ray.intersectTriangle(Rl,Cl,ka,!1,Oa),a===null))return;let l=e.ray.origin.distanceTo(Oa);l<e.near||l>e.far||t.push({distance:l,point:Oa.clone(),uv:Fi.getInterpolation(Oa,Rl,ka,Cl,Em,Df,Rm,new ve),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Il(n,e,t,i,s,r){No.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Ba.x=r*No.x-s*No.y,Ba.y=s*No.x+r*No.y):Ba.copy(No),n.copy(e),n.x+=Ba.x,n.y+=Ba.y,n.applyMatrix4(H0)}var Cm=new D,Im=new lt,Pm=new lt,_y=new D,Lm=new at,Pl=new D,Nf=new Fn,Dm=new at,Uf=new Pr,Ur=class extends ft{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Wf,this.bindMatrix=new at,this.bindMatrixInverse=new at,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ai),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Pl),this.boundingBox.expandByPoint(Pl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Fn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Pl),this.boundingSphere.expandByPoint(Pl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Nf.copy(this.boundingSphere),Nf.applyMatrix4(s),e.ray.intersectsSphere(Nf)!==!1&&(Dm.copy(s).invert(),Uf.copy(e.ray).applyMatrix4(Dm),!(this.boundingBox!==null&&Uf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Uf)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new lt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Wf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===E0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;Im.fromBufferAttribute(s.attributes.skinIndex,e),Pm.fromBufferAttribute(s.attributes.skinWeight,e),Cm.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Pm.getComponent(r);if(o!==0){let a=Im.getComponent(r);Lm.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(_y.copy(Cm).applyMatrix4(Lm),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Xo=class extends Ut{constructor(){super(),this.isBone=!0,this.type="Bone"}},Fr=class extends hn{constructor(e=null,t=1,i=1,s,r,o,a,l,c=wn,h=wn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Nm=new at,My=new at,sc=class n{constructor(e=[],t=[]){this.uuid=bi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new at)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new at;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:My;Nm.multiplyMatrices(a,t[r]),Nm.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Fr(t,e,e,ui,wi);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Xo),this.bones.push(o),this.boneInverses.push(new at().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}},ts=class extends Tt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Uo=new at,Um=new at,Ll=[],Fm=new ai,by=new at,za=new ft,Va=new Fn,Ts=class extends ft{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ts(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,by)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ai),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Uo),Fm.copy(e.boundingBox).applyMatrix4(Uo),this.boundingBox.union(Fm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Uo),Va.copy(e.boundingSphere).applyMatrix4(Uo),this.boundingSphere.union(Va)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(za.geometry=this.geometry,za.material=this.material,za.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Va.copy(this.boundingSphere),Va.applyMatrix4(i),e.ray.intersectsSphere(Va)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Uo),Um.multiplyMatrices(i,Uo),za.matrixWorld=Um,za.raycast(e,Ll);for(let o=0,a=Ll.length;o<a;o++){let l=Ll[o];l.instanceId=r,l.object=this,t.push(l)}Ll.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ts(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Fr(new Float32Array(s*this.count),s,this.count,ta,wi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ff=new D,Sy=new D,wy=new mt,Mi=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Ff.subVectors(i,t).cross(Sy.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Ff),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||wy.getNormalMatrix(e),s=this.coplanarPoint(Ff).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Sr=new Fn,Ty=new ve(.5,.5),Dl=new D,nr=class{constructor(e=new Mi,t=new Mi,i=new Mi,s=new Mi,r=new Mi,o=new Mi){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Oi,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],x=r[9],g=r[10],m=r[11],_=r[12],v=r[13],y=r[14],S=r[15];if(s[0].setComponents(c-o,d-h,m-p,S-_).normalize(),s[1].setComponents(c+o,d+h,m+p,S+_).normalize(),s[2].setComponents(c+a,d+u,m+x,S+v).normalize(),s[3].setComponents(c-a,d-u,m-x,S-v).normalize(),i)s[4].setComponents(l,f,g,y).normalize(),s[5].setComponents(c-l,d-f,m-g,S-y).normalize();else if(s[4].setComponents(c-l,d-f,m-g,S-y).normalize(),t===Oi)s[5].setComponents(c+l,d+f,m+g,S+y).normalize();else if(t===ja)s[5].setComponents(l,f,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Sr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Sr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Sr)}intersectsSprite(e){Sr.center.set(0,0,0);let t=Ty.distanceTo(e.center);return Sr.radius=.7071067811865476+t,Sr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Sr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Dl.x=s.normal.x>0?e.max.x:e.min.x,Dl.y=s.normal.y>0?e.max.y:e.min.y,Dl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Dl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var qo=class extends On{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new He(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Jl=new D,$l=new D,Om=new at,Ha=new Pr,Nl=new Fn,Of=new D,Bm=new D,Or=class extends Ut{constructor(e=new It,t=new qo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Jl.fromBufferAttribute(t,s-1),$l.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Jl.distanceTo($l);e.setAttribute("lineDistance",new ht(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Nl.copy(i.boundingSphere),Nl.applyMatrix4(s),Nl.radius+=r,e.ray.intersectsSphere(Nl)===!1)return;Om.copy(s).invert(),Ha.copy(e.ray).applyMatrix4(Om);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=d,g=p-1;x<g;x+=c){let m=h.getX(x),_=h.getX(x+1),v=Ul(this,e,Ha,l,m,_,x);v&&t.push(v)}if(this.isLineLoop){let x=h.getX(p-1),g=h.getX(d),m=Ul(this,e,Ha,l,x,g,p-1);m&&t.push(m)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let x=d,g=p-1;x<g;x+=c){let m=Ul(this,e,Ha,l,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){let x=Ul(this,e,Ha,l,p-1,d,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ul(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(Jl.fromBufferAttribute(a,s),$l.fromBufferAttribute(a,r),t.distanceSqToSegment(Jl,$l,Of,Bm)>i)return;Of.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Of);if(!(c<e.near||c>e.far))return{distance:c,point:Bm.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var km=new D,zm=new D,rc=class extends Or{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)km.fromBufferAttribute(t,s),zm.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+km.distanceTo(zm);e.setAttribute("lineDistance",new ht(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},oc=class extends Or{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ir=class extends On{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Vm=new at,Zf=new Pr,Fl=new Fn,Ol=new D,Br=class extends Ut{constructor(e=new It,t=new ir){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Fl.copy(i.boundingSphere),Fl.applyMatrix4(s),Fl.radius+=r,e.ray.intersectsSphere(Fl)===!1)return;Vm.copy(s).invert(),Zf.copy(e.ray).applyMatrix4(Vm);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=f,x=d;p<x;p++){let g=c.getX(p);Ol.fromBufferAttribute(u,g),Hm(Ol,g,l,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,x=d;p<x;p++)Ol.fromBufferAttribute(u,p),Hm(Ol,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Hm(n,e,t,i,s,r,o){let a=Zf.distanceSqToPoint(n);if(a<t){let l=new D;Zf.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var kr=class extends hn{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ac=class extends hn{constructor(e,t,i=rr,s,r,o,a=wn,l=wn,c,h=ko,u=1){if(h!==ko&&h!==ea)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ho(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},cc=class extends hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var lc=class n extends It{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new D,h=new ve;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=i+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ht(o,3)),this.setAttribute("normal",new ht(a,3)),this.setAttribute("uv",new ht(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},hc=class n extends It{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,x=[],g=i/2,m=0;_(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new ht(u,3)),this.setAttribute("normal",new ht(f,3)),this.setAttribute("uv",new ht(d,2));function _(){let y=new D,S=new D,w=0,E=(t-e)/i;for(let T=0;T<=r;T++){let b=[],M=T/r,C=M*(t-e)+e;for(let N=0;N<=s;N++){let k=N/s,V=k*l+a,G=Math.sin(V),U=Math.cos(V);S.x=C*G,S.y=-M*i+g,S.z=C*U,u.push(S.x,S.y,S.z),y.set(G,E,U).normalize(),f.push(y.x,y.y,y.z),d.push(k,1-M),b.push(p++)}x.push(b)}for(let T=0;T<s;T++)for(let b=0;b<r;b++){let M=x[b][T],C=x[b+1][T],N=x[b+1][T+1],k=x[b][T+1];(e>0||b!==0)&&(h.push(M,C,k),w+=3),(t>0||b!==r-1)&&(h.push(C,N,k),w+=3)}c.addGroup(m,w,0),m+=w}function v(y){let S=p,w=new ve,E=new D,T=0,b=y===!0?e:t,M=y===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,g*M,0),f.push(0,M,0),d.push(.5,.5),p++;let C=p;for(let N=0;N<=s;N++){let V=N/s*l+a,G=Math.cos(V),U=Math.sin(V);E.x=b*U,E.y=g*M,E.z=b*G,u.push(E.x,E.y,E.z),f.push(0,M,0),w.x=G*.5+.5,w.y=U*.5*M+.5,d.push(w.x,w.y),p++}for(let N=0;N<s;N++){let k=S+N,V=C+N;y===!0?h.push(V,V+1,k):h.push(V+1,V,k),T+=3}c.addGroup(m,T,y===!0?1:2),m+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ql=class n extends It{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new ht(r,3)),this.setAttribute("normal",new ht(r.slice(),3)),this.setAttribute("uv",new ht(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let v=new D,y=new D,S=new D;for(let w=0;w<t.length;w+=3)d(t[w+0],v),d(t[w+1],y),d(t[w+2],S),l(v,y,S,_)}function l(_,v,y,S){let w=S+1,E=[];for(let T=0;T<=w;T++){E[T]=[];let b=_.clone().lerp(y,T/w),M=v.clone().lerp(y,T/w),C=w-T;for(let N=0;N<=C;N++)N===0&&T===w?E[T][N]=b:E[T][N]=b.clone().lerp(M,N/C)}for(let T=0;T<w;T++)for(let b=0;b<2*(w-T)-1;b++){let M=Math.floor(b/2);b%2===0?(f(E[T][M+1]),f(E[T+1][M]),f(E[T][M])):(f(E[T][M+1]),f(E[T+1][M+1]),f(E[T+1][M]))}}function c(_){let v=new D;for(let y=0;y<r.length;y+=3)v.x=r[y+0],v.y=r[y+1],v.z=r[y+2],v.normalize().multiplyScalar(_),r[y+0]=v.x,r[y+1]=v.y,r[y+2]=v.z}function h(){let _=new D;for(let v=0;v<r.length;v+=3){_.x=r[v+0],_.y=r[v+1],_.z=r[v+2];let y=g(_)/2/Math.PI+.5,S=m(_)/Math.PI+.5;o.push(y,1-S)}p(),u()}function u(){for(let _=0;_<o.length;_+=6){let v=o[_+0],y=o[_+2],S=o[_+4],w=Math.max(v,y,S),E=Math.min(v,y,S);w>.9&&E<.1&&(v<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),S<.2&&(o[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,v){let y=_*3;v.x=e[y+0],v.y=e[y+1],v.z=e[y+2]}function p(){let _=new D,v=new D,y=new D,S=new D,w=new ve,E=new ve,T=new ve;for(let b=0,M=0;b<r.length;b+=9,M+=6){_.set(r[b+0],r[b+1],r[b+2]),v.set(r[b+3],r[b+4],r[b+5]),y.set(r[b+6],r[b+7],r[b+8]),w.set(o[M+0],o[M+1]),E.set(o[M+2],o[M+3]),T.set(o[M+4],o[M+5]),S.copy(_).add(v).add(y).divideScalar(3);let C=g(S);x(w,M+0,_,C),x(E,M+2,v,C),x(T,M+4,y,C)}}function x(_,v,y,S){S<0&&_.x===1&&(o[v]=_.x-1),y.x===0&&y.z===0&&(o[v]=S/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var ci=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ve:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new D,s=[],r=[],o=[],a=new D,l=new at;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(yt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(yt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Yo=class extends ci{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ve){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},eh=class extends Yo{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function bd(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var Bl=new D,Bf=new bd,kf=new bd,zf=new bd,As=class extends ci{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new D){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Bl.subVectors(s[0],s[1]).add(s[0]),c=Bl);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Bl.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Bl),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),Bf.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,x,g),kf.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,x,g),zf.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(Bf.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),kf.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),zf.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(Bf.calc(l),kf.calc(l),zf.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Gm(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function Ay(n,e){let t=1-n;return t*t*e}function Ey(n,e){return 2*(1-n)*n*e}function Ry(n,e){return n*n*e}function Ya(n,e,t,i){return Ay(n,e)+Ey(n,t)+Ry(n,i)}function Cy(n,e){let t=1-n;return t*t*t*e}function Iy(n,e){let t=1-n;return 3*t*t*n*e}function Py(n,e){return 3*(1-n)*n*n*e}function Ly(n,e){return n*n*n*e}function Ka(n,e,t,i,s){return Cy(n,e)+Iy(n,t)+Py(n,i)+Ly(n,s)}var uc=class extends ci{constructor(e=new ve,t=new ve,i=new ve,s=new ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ve){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ka(e,s.x,r.x,o.x,a.x),Ka(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},th=class extends ci{constructor(e=new D,t=new D,i=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new D){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ka(e,s.x,r.x,o.x,a.x),Ka(e,s.y,r.y,o.y,a.y),Ka(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fc=class extends ci{constructor(e=new ve,t=new ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ve){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nh=class extends ci{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dc=class extends ci{constructor(e=new ve,t=new ve,i=new ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ve){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Ya(e,s.x,r.x,o.x),Ya(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pc=class extends ci{constructor(e=new D,t=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new D){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Ya(e,s.x,r.x,o.x),Ya(e,s.y,r.y,o.y),Ya(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mc=class extends ci{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ve){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Gm(a,l.x,c.x,h.x,u.x),Gm(a,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ve().fromArray(s))}return this}},ih=Object.freeze({__proto__:null,ArcCurve:eh,CatmullRomCurve3:As,CubicBezierCurve:uc,CubicBezierCurve3:th,EllipseCurve:Yo,LineCurve:fc,LineCurve3:nh,QuadraticBezierCurve:dc,QuadraticBezierCurve3:pc,SplineCurve:mc}),sh=class extends ci{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ih[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new ih[s.type]().fromJSON(s))}return this}},gc=class extends sh{constructor(e){super(),this.type="Path",this.currentPoint=new ve,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new fc(this.currentPoint.clone(),new ve(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new dc(this.currentPoint.clone(),new ve(e,t),new ve(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new uc(this.currentPoint.clone(),new ve(e,t),new ve(i,s),new ve(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new mc(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,o,a,l),this}absellipse(e,t,i,s,r,o,a,l){let c=new Yo(e,t,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ko=class extends gc{constructor(e){super(e),this.uuid=bi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new gc().fromJSON(s))}return this}};function Dy(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=G0(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=By(n,e,r,t)),n.length>80*t){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=t;f<s;f+=t){let d=n[f],p=n[f+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return xc(r,o,t,a,l,c,0),o}function G0(n,e,t,i,s){let r;if(s===Zy(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=Wm(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=Wm(o/i|0,n[o],n[o+1],r);return r&&Zo(r,r.next)&&(vc(r),r=r.next),r}function zr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Zo(t,t.next)||$t(t.prev,t,t.next)===0)){if(vc(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function xc(n,e,t,i,s,r,o){if(!n)return;!o&&r&&Gy(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Uy(n,i,s,r):Ny(n)){e.push(l.i,n.i,c.i),vc(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Fy(zr(n),e),xc(n,e,t,i,s,r,2)):o===2&&Oy(n,e,t,i,s,r):xc(zr(n),e,t,i,s,r,1);break}}}function Ny(n){let e=n.prev,t=n,i=n.next;if($t(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,l=t.y,c=i.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),p=i.next;for(;p!==e;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Wa(s,a,r,l,o,c,p.x,p.y)&&$t(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Uy(n,e,t,i){let s=n.prev,r=n,o=n.next;if($t(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),p=Math.min(h,u,f),x=Math.max(a,l,c),g=Math.max(h,u,f),m=jf(d,p,e,t,i),_=jf(x,g,e,t,i),v=n.prevZ,y=n.nextZ;for(;v&&v.z>=m&&y&&y.z<=_;){if(v.x>=d&&v.x<=x&&v.y>=p&&v.y<=g&&v!==s&&v!==o&&Wa(a,h,l,u,c,f,v.x,v.y)&&$t(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=d&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&Wa(a,h,l,u,c,f,y.x,y.y)&&$t(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=m;){if(v.x>=d&&v.x<=x&&v.y>=p&&v.y<=g&&v!==s&&v!==o&&Wa(a,h,l,u,c,f,v.x,v.y)&&$t(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=d&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&Wa(a,h,l,u,c,f,y.x,y.y)&&$t(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Fy(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Zo(i,s)&&X0(i,t,t.next,s)&&yc(i,s)&&yc(s,i)&&(e.push(i.i,t.i,s.i),vc(t),vc(t.next),t=n=s),t=t.next}while(t!==n);return zr(t)}function Oy(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&qy(o,a)){let l=q0(o,a);o=zr(o,o.next),l=zr(l,l.next),xc(o,e,t,i,s,r,0),xc(l,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function By(n,e,t,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,l=r<o-1?e[r+1]*i:n.length,c=G0(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Xy(c))}s.sort(ky);for(let r=0;r<s.length;r++)t=zy(s[r],t);return t}function ky(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function zy(n,e){let t=Vy(n,e);if(!t)return e;let i=q0(t,n);return zr(i,i.next),zr(t,t.next)}function Vy(n,e){let t=e,i=n.x,s=n.y,r=-1/0,o;if(Zo(n,t))return t;do{if(Zo(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&W0(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let u=Math.abs(s-t.y)/(i-t.x);yc(t,n)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&Hy(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function Hy(n,e){return $t(n.prev,n,e.prev)<0&&$t(e.next,n,n.next)<0}function Gy(n,e,t,i){let s=n;do s.z===0&&(s.z=jf(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Wy(s)}function Wy(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function jf(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Xy(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function W0(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function Wa(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&W0(n,e,t,i,s,r,o,a)}function qy(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Yy(n,e)&&(yc(n,e)&&yc(e,n)&&Ky(n,e)&&($t(n.prev,n,e.prev)||$t(n,e.prev,e))||Zo(n,e)&&$t(n.prev,n,n.next)>0&&$t(e.prev,e,e.next)>0)}function $t(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Zo(n,e){return n.x===e.x&&n.y===e.y}function X0(n,e,t,i){let s=zl($t(n,e,t)),r=zl($t(n,e,i)),o=zl($t(t,i,n)),a=zl($t(t,i,e));return!!(s!==r&&o!==a||s===0&&kl(n,t,e)||r===0&&kl(n,i,e)||o===0&&kl(t,n,i)||a===0&&kl(t,e,i))}function kl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function zl(n){return n>0?1:n<0?-1:0}function Yy(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&X0(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function yc(n,e){return $t(n.prev,n,n.next)<0?$t(n,e,n.next)>=0&&$t(n,n.prev,e)>=0:$t(n,e,n.prev)<0||$t(n,n.next,e)<0}function Ky(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function q0(n,e){let t=Jf(n.i,n.x,n.y),i=Jf(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Wm(n,e,t,i){let s=Jf(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function vc(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Jf(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Zy(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var $f=class{static triangulate(e,t,i=2){return Dy(e,t,i)}},Tr=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Xm(e),qm(i,e);let o=e.length;t.forEach(Xm);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,qm(i,t[l]);let a=$f.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Xm(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function qm(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var _c=class n extends It{constructor(e=new Ko([new ve(.5,.5),new ve(-.5,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new ht(s,3)),this.setAttribute("uv",new ht(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:jy,v,y=!1,S,w,E,T;m&&(v=m.getSpacedPoints(h),y=!0,f=!1,S=m.computeFrenetFrames(h,!1),w=new D,E=new D,T=new D),f||(g=0,d=0,p=0,x=0);let b=a.extractPoints(c),M=b.shape,C=b.holes;if(!Tr.isClockWise(M)){M=M.reverse();for(let ie=0,he=C.length;ie<he;ie++){let re=C[ie];Tr.isClockWise(re)&&(C[ie]=re.reverse())}}function k(ie){let re=10000000000000001e-36,ae=ie[0];for(let be=1;be<=ie.length;be++){let Se=be%ie.length,Ie=ie[Se],rt=Ie.x-ae.x,tt=Ie.y-ae.y,F=rt*rt+tt*tt,A=Math.max(Math.abs(Ie.x),Math.abs(Ie.y),Math.abs(ae.x),Math.abs(ae.y)),K=re*A*A;if(F<=K){ie.splice(Se,1),be--;continue}ae=Ie}}k(M),C.forEach(k);let V=C.length,G=M;for(let ie=0;ie<V;ie++){let he=C[ie];M=M.concat(he)}function U(ie,he,re){return he||console.error("THREE.ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(he,re)}let W=M.length;function B(ie,he,re){let ae,be,Se,Ie=ie.x-he.x,rt=ie.y-he.y,tt=re.x-ie.x,F=re.y-ie.y,A=Ie*Ie+rt*rt,K=Ie*F-rt*tt;if(Math.abs(K)>Number.EPSILON){let te=Math.sqrt(A),pe=Math.sqrt(tt*tt+F*F),H=he.x-rt/te,Oe=he.y+Ie/te,se=re.x-F/pe,Le=re.y+tt/pe,Ue=((se-H)*F-(Le-Oe)*tt)/(Ie*F-rt*tt);ae=H+Ie*Ue-ie.x,be=Oe+rt*Ue-ie.y;let me=ae*ae+be*be;if(me<=2)return new ve(ae,be);Se=Math.sqrt(me/2)}else{let te=!1;Ie>Number.EPSILON?tt>Number.EPSILON&&(te=!0):Ie<-Number.EPSILON?tt<-Number.EPSILON&&(te=!0):Math.sign(rt)===Math.sign(F)&&(te=!0),te?(ae=-rt,be=Ie,Se=Math.sqrt(A)):(ae=Ie,be=rt,Se=Math.sqrt(A/2))}return new ve(ae/Se,be/Se)}let J=[];for(let ie=0,he=G.length,re=he-1,ae=ie+1;ie<he;ie++,re++,ae++)re===he&&(re=0),ae===he&&(ae=0),J[ie]=B(G[ie],G[re],G[ae]);let q=[],ee,Ee=J.concat();for(let ie=0,he=V;ie<he;ie++){let re=C[ie];ee=[];for(let ae=0,be=re.length,Se=be-1,Ie=ae+1;ae<be;ae++,Se++,Ie++)Se===be&&(Se=0),Ie===be&&(Ie=0),ee[ae]=B(re[ae],re[Se],re[Ie]);q.push(ee),Ee=Ee.concat(ee)}let Me;if(g===0)Me=Tr.triangulateShape(G,C);else{let ie=[],he=[];for(let re=0;re<g;re++){let ae=re/g,be=d*Math.cos(ae*Math.PI/2),Se=p*Math.sin(ae*Math.PI/2)+x;for(let Ie=0,rt=G.length;Ie<rt;Ie++){let tt=U(G[Ie],J[Ie],Se);de(tt.x,tt.y,-be),ae===0&&ie.push(tt)}for(let Ie=0,rt=V;Ie<rt;Ie++){let tt=C[Ie];ee=q[Ie];let F=[];for(let A=0,K=tt.length;A<K;A++){let te=U(tt[A],ee[A],Se);de(te.x,te.y,-be),ae===0&&F.push(te)}ae===0&&he.push(F)}}Me=Tr.triangulateShape(ie,he)}let xe=Me.length,Ce=p+x;for(let ie=0;ie<W;ie++){let he=f?U(M[ie],Ee[ie],Ce):M[ie];y?(E.copy(S.normals[0]).multiplyScalar(he.x),w.copy(S.binormals[0]).multiplyScalar(he.y),T.copy(v[0]).add(E).add(w),de(T.x,T.y,T.z)):de(he.x,he.y,0)}for(let ie=1;ie<=h;ie++)for(let he=0;he<W;he++){let re=f?U(M[he],Ee[he],Ce):M[he];y?(E.copy(S.normals[ie]).multiplyScalar(re.x),w.copy(S.binormals[ie]).multiplyScalar(re.y),T.copy(v[ie]).add(E).add(w),de(T.x,T.y,T.z)):de(re.x,re.y,u/h*ie)}for(let ie=g-1;ie>=0;ie--){let he=ie/g,re=d*Math.cos(he*Math.PI/2),ae=p*Math.sin(he*Math.PI/2)+x;for(let be=0,Se=G.length;be<Se;be++){let Ie=U(G[be],J[be],ae);de(Ie.x,Ie.y,u+re)}for(let be=0,Se=C.length;be<Se;be++){let Ie=C[be];ee=q[be];for(let rt=0,tt=Ie.length;rt<tt;rt++){let F=U(Ie[rt],ee[rt],ae);y?de(F.x,F.y+v[h-1].y,v[h-1].x+re):de(F.x,F.y,u+re)}}}$(),j();function $(){let ie=s.length/3;if(f){let he=0,re=W*he;for(let ae=0;ae<xe;ae++){let be=Me[ae];ye(be[2]+re,be[1]+re,be[0]+re)}he=h+g*2,re=W*he;for(let ae=0;ae<xe;ae++){let be=Me[ae];ye(be[0]+re,be[1]+re,be[2]+re)}}else{for(let he=0;he<xe;he++){let re=Me[he];ye(re[2],re[1],re[0])}for(let he=0;he<xe;he++){let re=Me[he];ye(re[0]+W*h,re[1]+W*h,re[2]+W*h)}}i.addGroup(ie,s.length/3-ie,0)}function j(){let ie=s.length/3,he=0;le(G,he),he+=G.length;for(let re=0,ae=C.length;re<ae;re++){let be=C[re];le(be,he),he+=be.length}i.addGroup(ie,s.length/3-ie,1)}function le(ie,he){let re=ie.length;for(;--re>=0;){let ae=re,be=re-1;be<0&&(be=ie.length-1);for(let Se=0,Ie=h+g*2;Se<Ie;Se++){let rt=W*Se,tt=W*(Se+1),F=he+ae+rt,A=he+be+rt,K=he+be+tt,te=he+ae+tt;ce(F,A,K,te)}}}function de(ie,he,re){l.push(ie),l.push(he),l.push(re)}function ye(ie,he,re){Ne(ie),Ne(he),Ne(re);let ae=s.length/3,be=_.generateTopUV(i,s,ae-3,ae-2,ae-1);O(be[0]),O(be[1]),O(be[2])}function ce(ie,he,re,ae){Ne(ie),Ne(he),Ne(ae),Ne(he),Ne(re),Ne(ae);let be=s.length/3,Se=_.generateSideWallUV(i,s,be-6,be-3,be-2,be-1);O(Se[0]),O(Se[1]),O(Se[3]),O(Se[1]),O(Se[2]),O(Se[3])}function Ne(ie){s.push(l[ie*3+0]),s.push(l[ie*3+1]),s.push(l[ie*3+2])}function O(ie){r.push(ie.x),r.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Jy(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ih[s.type]().fromJSON(s)),new n(i,e.options)}},jy={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new ve(r,o),new ve(a,l),new ve(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],u=e[i*3+2],f=e[s*3],d=e[s*3+1],p=e[s*3+2],x=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ve(o,1-l),new ve(c,1-u),new ve(f,1-p),new ve(x,1-m)]:[new ve(a,1-l),new ve(h,1-u),new ve(d,1-p),new ve(g,1-m)]}};function Jy(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Vr=class n extends Ql{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},li=class n extends It{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,d=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let _=m*f-o;for(let v=0;v<c;v++){let y=v*u-r;p.push(y,-_,0),x.push(0,0,1),g.push(v/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<a;_++){let v=_+c*m,y=_+c*(m+1),S=_+1+c*(m+1),w=_+1+c*m;d.push(v,y,w),d.push(y,S,w)}this.setIndex(d),this.setAttribute("position",new ht(p,3)),this.setAttribute("normal",new ht(x,3)),this.setAttribute("uv",new ht(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Mc=class n extends It{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,f=(t-e)/s,d=new D,p=new ve;for(let x=0;x<=s;x++){for(let g=0;g<=i;g++){let m=r+g/i*o;d.x=u*Math.cos(m),d.y=u*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,h.push(p.x,p.y)}u+=f}for(let x=0;x<s;x++){let g=x*(i+1);for(let m=0;m<i;m++){let _=m+g,v=_,y=_+i+1,S=_+i+2,w=_+1;a.push(v,y,w),a.push(y,S,w)}}this.setIndex(a),this.setAttribute("position",new ht(l,3)),this.setAttribute("normal",new ht(c,3)),this.setAttribute("uv",new ht(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var bc=class n extends It{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new D,f=new D,d=[],p=[],x=[],g=[];for(let m=0;m<=i;m++){let _=[],v=m/i,y=0;m===0&&o===0?y=.5/t:m===i&&l===Math.PI&&(y=-.5/t);for(let S=0;S<=t;S++){let w=S/t;u.x=-e*Math.cos(s+w*r)*Math.sin(o+v*a),u.y=e*Math.cos(o+v*a),u.z=e*Math.sin(s+w*r)*Math.sin(o+v*a),p.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(w+y,1-v),_.push(c++)}h.push(_)}for(let m=0;m<i;m++)for(let _=0;_<t;_++){let v=h[m][_+1],y=h[m][_],S=h[m+1][_],w=h[m+1][_+1];(m!==0||o>0)&&d.push(v,y,w),(m!==i-1||l<Math.PI)&&d.push(y,S,w)}this.setIndex(d),this.setAttribute("position",new ht(p,3)),this.setAttribute("normal",new ht(x,3)),this.setAttribute("uv",new ht(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Hr=class n extends It{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new D,u=new D,f=new D;for(let d=0;d<=i;d++)for(let p=0;p<=s;p++){let x=p/s*r,g=d/i*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(x),u.y=(e+t*Math.cos(g))*Math.sin(x),u.z=t*Math.sin(g),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(p/s),c.push(d/i)}for(let d=1;d<=i;d++)for(let p=1;p<=s;p++){let x=(s+1)*d+p-1,g=(s+1)*(d-1)+p-1,m=(s+1)*(d-1)+p,_=(s+1)*d+p;o.push(x,g,_),o.push(g,m,_)}this.setIndex(o),this.setAttribute("position",new ht(a,3)),this.setAttribute("normal",new ht(l,3)),this.setAttribute("uv",new ht(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Gr=class n extends It{constructor(e=new pc(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new D,l=new D,c=new ve,h=new D,u=[],f=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new ht(u,3)),this.setAttribute("normal",new ht(f,3)),this.setAttribute("uv",new ht(d,2));function x(){for(let v=0;v<t;v++)g(v);g(r===!1?t:0),_(),m()}function g(v){h=e.getPointAt(v/t,h);let y=o.normals[v],S=o.binormals[v];for(let w=0;w<=s;w++){let E=w/s*Math.PI*2,T=Math.sin(E),b=-Math.cos(E);l.x=b*y.x+T*S.x,l.y=b*y.y+T*S.y,l.z=b*y.z+T*S.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let v=1;v<=t;v++)for(let y=1;y<=s;y++){let S=(s+1)*(v-1)+(y-1),w=(s+1)*v+(y-1),E=(s+1)*v+y,T=(s+1)*(v-1)+y;p.push(S,w,T),p.push(w,E,T)}}function _(){for(let v=0;v<=t;v++)for(let y=0;y<=s;y++)c.x=v/t,c.y=y/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new ih[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var nn=class extends On{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ru,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Zn=class extends nn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ve(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return yt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new He(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new He(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new He(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Sc=class extends On{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ru,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=Mh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},rh=class extends On{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=C0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},oh=class extends On{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Vl(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function $y(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Qy(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function Ym(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,o=0;o!==i;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=n[a+l]}return s}function Y0(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let o=r[i];if(o!==void 0)if(Array.isArray(o))do o=r[i],o!==void 0&&(e.push(r.time),t.push(...o)),r=n[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[i],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do o=r[i],o!==void 0&&(e.push(r.time),t.push(o)),r=n[s++];while(r!==void 0)}var Es=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ah=class extends Es{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xf,endingEnd:Xf}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case qf:r=e,a=2*t-i;break;case Yf:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case qf:o=e,l=2*i-t;break;case Yf:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-t)/(s-t),x=p*p,g=x*p,m=-f*g+2*f*x-f*p,_=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*p+1,v=(-1-d)*g+(1.5+d)*x+.5*p,y=d*g-d*x;for(let S=0;S!==a;++S)r[S]=m*o[h+S]+_*o[c+S]+v*o[l+S]+y*o[u+S];return r}},ch=class extends Es{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},lh=class extends Es{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},jn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Vl(t,this.TimeBufferType),this.values=Vl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Vl(e.times,Array),values:Vl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new lh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ch(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ah(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Rr:t=this.InterpolantFactoryMethodDiscrete;break;case Cr:t=this.InterpolantFactoryMethodLinear;break;case Hl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Rr;case this.InterpolantFactoryMethodLinear:return Cr;case this.InterpolantFactoryMethodSmooth:return Hl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&$y(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Hl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*i,f=u-i,d=u+i;for(let p=0;p!==i;++p){let x=t[u+p];if(x!==t[f+p]||x!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};jn.prototype.ValueTypeName="";jn.prototype.TimeBufferType=Float32Array;jn.prototype.ValueBufferType=Float32Array;jn.prototype.DefaultInterpolation=Cr;var Rs=class extends jn{constructor(e,t,i){super(e,t,i)}};Rs.prototype.ValueTypeName="bool";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=Rr;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var wc=class extends jn{constructor(e,t,i,s){super(e,t,i,s)}};wc.prototype.ValueTypeName="color";var ns=class extends jn{constructor(e,t,i,s){super(e,t,i,s)}};ns.prototype.ValueTypeName="number";var hh=class extends Es{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Ct.slerpFlat(r,0,o,c-a,o,c,l);return r}},is=class extends jn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new hh(this.times,this.values,this.getValueSize(),e)}};is.prototype.ValueTypeName="quaternion";is.prototype.InterpolantFactoryMethodSmooth=void 0;var Cs=class extends jn{constructor(e,t,i){super(e,t,i)}};Cs.prototype.ValueTypeName="string";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=Rr;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends jn{constructor(e,t,i,s){super(e,t,i,s)}};ss.prototype.ValueTypeName="vector";var Tc=class{constructor(e="",t=-1,i=[],s=R0){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=bi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push(tv(i[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=i.length;r!==o;++r)t.push(jn.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=Qy(l);l=Ym(l,1,h),c=Ym(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new ns(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,i));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(u,f,d,p,x){if(d.length!==0){let g=[],m=[];Y0(d,g,m,p),g.length!==0&&x.push(new u(f,g,m))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},p;for(p=0;p<f.length;p++)if(f[p].morphTargets)for(let x=0;x<f[p].morphTargets.length;x++)d[f[p].morphTargets[x]]=-1;for(let x in d){let g=[],m=[];for(let _=0;_!==f[p].morphTargets.length;++_){let v=f[p];g.push(v.time),m.push(v.morphTarget===x?1:0)}s.push(new ns(".morphTargetInfluence["+x+"]",g,m))}l=d.length*o}else{let d=".bones["+t[u].name+"]";i(ss,d+".position",f,"pos",s),i(is,d+".quaternion",f,"rot",s),i(ss,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function ev(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ns;case"vector":case"vector2":case"vector3":case"vector4":return ss;case"color":return wc;case"quaternion":return is;case"bool":case"boolean":return Rs;case"string":return Cs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function tv(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=ev(n.type);if(n.times===void 0){let t=[],i=[];Y0(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}var Qi={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},uh=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},K0=new uh,rs=class{constructor(e){this.manager=e!==void 0?e:K0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};rs.DEFAULT_MATERIAL_NAME="__DEFAULT";var bs={},Qf=class extends Error{constructor(e,t){super(e),this.response=t}},jo=class extends rs{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Qi.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(bs[e]!==void 0){bs[e].push({onLoad:t,onProgress:i,onError:s});return}bs[e]=[],bs[e].push({onLoad:t,onProgress:i,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=bs[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,x=0,g=new ReadableStream({start(m){_();function _(){u.read().then(({done:v,value:y})=>{if(v)m.close();else{x+=y.byteLength;let S=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:d});for(let w=0,E=h.length;w<E;w++){let T=h[w];T.onProgress&&T.onProgress(S)}m.enqueue(y),_()}},v=>{m.error(v)})}}});return new Response(g)}else throw new Qf(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{Qi.add(`file:${e}`,c);let h=bs[e];delete bs[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=bs[e];if(h===void 0)throw this.manager.itemError(e),c;delete bs[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Fo=new WeakMap,fh=class extends rs{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Qi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Fo.get(o);u===void 0&&(u=[],Fo.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=zo("img");function l(){h(),t&&t(this);let u=Fo.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Fo.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),Qi.remove(`image:${e}`);let f=Fo.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(u)}Fo.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Qi.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Ac=class extends rs{constructor(e){super(e)}load(e,t,i,s){let r=new hn,o=new fh(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},Wr=class extends Ut{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ec=class extends Wr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.groundColor=new He(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Vf=new at,Km=new D,Zm=new D,Rc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.mapType=hi,this.map=null,this.mapPass=null,this.matrix=new at,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new nr,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Km.setFromMatrixPosition(e.matrixWorld),t.position.copy(Km),Zm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Zm),t.updateMatrixWorld(),Vf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vf,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Vf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ed=class extends Rc{constructor(){super(new Vt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=Ir*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Xr=class extends Wr{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.target=new Ut,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new ed}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},jm=new at,Ga=new D,Hf=new D,td=class extends Rc{constructor(){super(new Vt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ve(4,2),this._viewportCount=6,this._viewports=[new lt(2,1,1,1),new lt(0,1,1,1),new lt(3,1,1,1),new lt(1,1,1,1),new lt(3,0,1,1),new lt(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Ga.setFromMatrixPosition(e.matrixWorld),i.position.copy(Ga),Hf.copy(i.position),Hf.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Hf),i.updateMatrixWorld(),s.makeTranslation(-Ga.x,-Ga.y,-Ga.z),jm.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jm,i.coordinateSystem,i.reversedDepth)}},Bi=class extends Wr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new td}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},qr=class extends ec{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},nd=class extends Rc{constructor(){super(new qr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},sr=class extends Wr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.target=new Ut,this.shadow=new nd}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Is=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Cc=class extends It{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Gf=new WeakMap,Ic=class extends rs{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Qi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{if(Gf.has(o)===!0)s&&s(Gf.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Qi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Gf.set(l,c),Qi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Qi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var dh=class extends Vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Sd="\\[\\]\\.:\\/",nv=new RegExp("["+Sd+"]","g"),wd="[^"+Sd+"]",iv="[^"+Sd.replace("\\.","")+"]",sv=/((?:WC+[\/:])*)/.source.replace("WC",wd),rv=/(WCOD+)?/.source.replace("WCOD",iv),ov=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wd),av=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wd),cv=new RegExp("^"+sv+rv+ov+av+"$"),lv=["material","materials","bones","map"],id=class{constructor(e,t,i){let s=i||kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},kt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(nv,"")}static parseTrackName(e){let t=cv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);lv.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};kt.Composite=id;kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};kt.prototype.GetterByBindingType=[kt.prototype._getValue_direct,kt.prototype._getValue_array,kt.prototype._getValue_arrayElement,kt.prototype._getValue_toArray];kt.prototype.SetterByBindingTypeAndVersioning=[[kt.prototype._setValue_direct,kt.prototype._setValue_direct_setNeedsUpdate,kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_array,kt.prototype._setValue_array_setNeedsUpdate,kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_arrayElement,kt.prototype._setValue_arrayElement_setNeedsUpdate,kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_fromArray,kt.prototype._setValue_fromArray_setNeedsUpdate,kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var yw=new Float32Array(1);function Td(n,e,t,i){let s=hv(i);switch(t){case dd:return n*e;case ta:return n*e/s.components*s.byteLength;case Rh:return n*e/s.components*s.byteLength;case md:return n*e*2/s.components*s.byteLength;case Ch:return n*e*2/s.components*s.byteLength;case pd:return n*e*3/s.components*s.byteLength;case ui:return n*e*4/s.components*s.byteLength;case Ih:return n*e*4/s.components*s.byteLength;case Lc:case Dc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Nc:case Uc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Lh:case Nh:return Math.max(n,16)*Math.max(e,8)/4;case Ph:case Dh:return Math.max(n,8)*Math.max(e,8)/2;case Uh:case Fh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Oh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Bh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case kh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case zh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Vh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Hh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Gh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Wh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Xh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case qh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Yh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Kh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Zh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case jh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Jh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case $h:case Qh:case eu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case tu:case nu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case iu:case su:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function hv(n){switch(n){case hi:case ld:return{byteLength:1,components:1};case $o:case hd:case or:return{byteLength:2,components:1};case Ah:case Eh:return{byteLength:2,components:4};case rr:case Th:case wi:return{byteLength:4,components:1};case ud:case fd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function yg(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function fv(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],x=u[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let x=u[d];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var dv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pv=`#ifdef USE_ALPHAHASH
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
#endif`,mv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vv=`#ifdef USE_AOMAP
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
#endif`,_v=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mv=`#ifdef USE_BATCHING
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
#endif`,bv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Av=`#ifdef USE_IRIDESCENCE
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
#endif`,Ev=`#ifdef USE_BUMPMAP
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
#endif`,Rv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Iv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Dv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Nv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Uv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Fv=`#define PI 3.141592653589793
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
} // validated`,Ov=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Bv=`vec3 transformedNormal = objectNormal;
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
#endif`,kv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xv=`#ifdef USE_ENVMAP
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
#endif`,qv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Yv=`#ifdef USE_ENVMAP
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
#endif`,Kv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zv=`#ifdef USE_ENVMAP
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
#endif`,jv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$v=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,e_=`#ifdef USE_GRADIENTMAP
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
}`,t_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,n_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,i_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,s_=`uniform bool receiveShadow;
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
#endif`,r_=`#ifdef USE_ENVMAP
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
#endif`,o_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,a_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,c_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,l_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,h_=`PhysicalMaterial material;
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
#endif`,u_=`struct PhysicalMaterial {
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
}`,f_=`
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
#endif`,d_=`#if defined( RE_IndirectDiffuse )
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
#endif`,p_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,m_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,g_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,v_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,__=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,M_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,b_=`#if defined( USE_POINTS_UV )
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
#endif`,S_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,w_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,T_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,A_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,E_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R_=`#ifdef USE_MORPHTARGETS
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
#endif`,C_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,P_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,L_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,U_=`#ifdef USE_NORMALMAP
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
#endif`,F_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,O_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,B_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,k_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,z_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,V_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,H_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,G_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,W_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,X_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,q_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Y_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,K_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,j_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,J_=`float getShadowMask() {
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
}`,$_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Q_=`#ifdef USE_SKINNING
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
#endif`,e2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,t2=`#ifdef USE_SKINNING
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
#endif`,n2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,i2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,s2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,r2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,o2=`#ifdef USE_TRANSMISSION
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
#endif`,a2=`#ifdef USE_TRANSMISSION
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
#endif`,c2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,f2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,d2=`uniform sampler2D t2D;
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
}`,p2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,g2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y2=`#include <common>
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
}`,v2=`#if DEPTH_PACKING == 3200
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
}`,_2=`#define DISTANCE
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
}`,M2=`#define DISTANCE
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
}`,b2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,S2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w2=`uniform float scale;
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
}`,T2=`uniform vec3 diffuse;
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
}`,A2=`#include <common>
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
}`,E2=`uniform vec3 diffuse;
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
}`,R2=`#define LAMBERT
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
}`,C2=`#define LAMBERT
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
}`,I2=`#define MATCAP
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
}`,P2=`#define MATCAP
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
}`,L2=`#define NORMAL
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
}`,D2=`#define NORMAL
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
}`,N2=`#define PHONG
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
}`,U2=`#define PHONG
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
}`,F2=`#define STANDARD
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
}`,O2=`#define STANDARD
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
}`,B2=`#define TOON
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
}`,k2=`#define TOON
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
}`,z2=`uniform float size;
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
}`,V2=`uniform vec3 diffuse;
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
}`,H2=`#include <common>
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
}`,G2=`uniform vec3 color;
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
}`,W2=`uniform float rotation;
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
}`,X2=`uniform vec3 diffuse;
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
}`,xt={alphahash_fragment:dv,alphahash_pars_fragment:pv,alphamap_fragment:mv,alphamap_pars_fragment:gv,alphatest_fragment:xv,alphatest_pars_fragment:yv,aomap_fragment:vv,aomap_pars_fragment:_v,batching_pars_vertex:Mv,batching_vertex:bv,begin_vertex:Sv,beginnormal_vertex:wv,bsdfs:Tv,iridescence_fragment:Av,bumpmap_pars_fragment:Ev,clipping_planes_fragment:Rv,clipping_planes_pars_fragment:Cv,clipping_planes_pars_vertex:Iv,clipping_planes_vertex:Pv,color_fragment:Lv,color_pars_fragment:Dv,color_pars_vertex:Nv,color_vertex:Uv,common:Fv,cube_uv_reflection_fragment:Ov,defaultnormal_vertex:Bv,displacementmap_pars_vertex:kv,displacementmap_vertex:zv,emissivemap_fragment:Vv,emissivemap_pars_fragment:Hv,colorspace_fragment:Gv,colorspace_pars_fragment:Wv,envmap_fragment:Xv,envmap_common_pars_fragment:qv,envmap_pars_fragment:Yv,envmap_pars_vertex:Kv,envmap_physical_pars_fragment:r_,envmap_vertex:Zv,fog_vertex:jv,fog_pars_vertex:Jv,fog_fragment:$v,fog_pars_fragment:Qv,gradientmap_pars_fragment:e_,lightmap_pars_fragment:t_,lights_lambert_fragment:n_,lights_lambert_pars_fragment:i_,lights_pars_begin:s_,lights_toon_fragment:o_,lights_toon_pars_fragment:a_,lights_phong_fragment:c_,lights_phong_pars_fragment:l_,lights_physical_fragment:h_,lights_physical_pars_fragment:u_,lights_fragment_begin:f_,lights_fragment_maps:d_,lights_fragment_end:p_,logdepthbuf_fragment:m_,logdepthbuf_pars_fragment:g_,logdepthbuf_pars_vertex:x_,logdepthbuf_vertex:y_,map_fragment:v_,map_pars_fragment:__,map_particle_fragment:M_,map_particle_pars_fragment:b_,metalnessmap_fragment:S_,metalnessmap_pars_fragment:w_,morphinstance_vertex:T_,morphcolor_vertex:A_,morphnormal_vertex:E_,morphtarget_pars_vertex:R_,morphtarget_vertex:C_,normal_fragment_begin:I_,normal_fragment_maps:P_,normal_pars_fragment:L_,normal_pars_vertex:D_,normal_vertex:N_,normalmap_pars_fragment:U_,clearcoat_normal_fragment_begin:F_,clearcoat_normal_fragment_maps:O_,clearcoat_pars_fragment:B_,iridescence_pars_fragment:k_,opaque_fragment:z_,packing:V_,premultiplied_alpha_fragment:H_,project_vertex:G_,dithering_fragment:W_,dithering_pars_fragment:X_,roughnessmap_fragment:q_,roughnessmap_pars_fragment:Y_,shadowmap_pars_fragment:K_,shadowmap_pars_vertex:Z_,shadowmap_vertex:j_,shadowmask_pars_fragment:J_,skinbase_vertex:$_,skinning_pars_vertex:Q_,skinning_vertex:e2,skinnormal_vertex:t2,specularmap_fragment:n2,specularmap_pars_fragment:i2,tonemapping_fragment:s2,tonemapping_pars_fragment:r2,transmission_fragment:o2,transmission_pars_fragment:a2,uv_pars_fragment:c2,uv_pars_vertex:l2,uv_vertex:h2,worldpos_vertex:u2,background_vert:f2,background_frag:d2,backgroundCube_vert:p2,backgroundCube_frag:m2,cube_vert:g2,cube_frag:x2,depth_vert:y2,depth_frag:v2,distanceRGBA_vert:_2,distanceRGBA_frag:M2,equirect_vert:b2,equirect_frag:S2,linedashed_vert:w2,linedashed_frag:T2,meshbasic_vert:A2,meshbasic_frag:E2,meshlambert_vert:R2,meshlambert_frag:C2,meshmatcap_vert:I2,meshmatcap_frag:P2,meshnormal_vert:L2,meshnormal_frag:D2,meshphong_vert:N2,meshphong_frag:U2,meshphysical_vert:F2,meshphysical_frag:O2,meshtoon_vert:B2,meshtoon_frag:k2,points_vert:z2,points_frag:V2,shadow_vert:H2,shadow_frag:G2,sprite_vert:W2,sprite_frag:X2},ke={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new mt}},envmap:{envMap:{value:null},envMapRotation:{value:new mt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new mt},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0},uvTransform:{value:new mt}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}}},as={basic:{uniforms:Bn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:xt.meshbasic_vert,fragmentShader:xt.meshbasic_frag},lambert:{uniforms:Bn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new He(0)}}]),vertexShader:xt.meshlambert_vert,fragmentShader:xt.meshlambert_frag},phong:{uniforms:Bn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30}}]),vertexShader:xt.meshphong_vert,fragmentShader:xt.meshphong_frag},standard:{uniforms:Bn([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag},toon:{uniforms:Bn([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new He(0)}}]),vertexShader:xt.meshtoon_vert,fragmentShader:xt.meshtoon_frag},matcap:{uniforms:Bn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:xt.meshmatcap_vert,fragmentShader:xt.meshmatcap_frag},points:{uniforms:Bn([ke.points,ke.fog]),vertexShader:xt.points_vert,fragmentShader:xt.points_frag},dashed:{uniforms:Bn([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xt.linedashed_vert,fragmentShader:xt.linedashed_frag},depth:{uniforms:Bn([ke.common,ke.displacementmap]),vertexShader:xt.depth_vert,fragmentShader:xt.depth_frag},normal:{uniforms:Bn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:xt.meshnormal_vert,fragmentShader:xt.meshnormal_frag},sprite:{uniforms:Bn([ke.sprite,ke.fog]),vertexShader:xt.sprite_vert,fragmentShader:xt.sprite_frag},background:{uniforms:{uvTransform:{value:new mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xt.background_vert,fragmentShader:xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new mt}},vertexShader:xt.backgroundCube_vert,fragmentShader:xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xt.cube_vert,fragmentShader:xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xt.equirect_vert,fragmentShader:xt.equirect_frag},distanceRGBA:{uniforms:Bn([ke.common,ke.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xt.distanceRGBA_vert,fragmentShader:xt.distanceRGBA_frag},shadow:{uniforms:Bn([ke.lights,ke.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:xt.shadow_vert,fragmentShader:xt.shadow_frag}};as.physical={uniforms:Bn([as.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new mt},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new mt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new mt},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new mt},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new mt},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new mt},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new mt}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag};var au={r:0,b:0,g:0},Jr=new Kn,q2=new at;function Y2(n,e,t,i,s,r,o){let a=new He(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function p(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?t:e).get(y)),y}function x(v){let y=!1,S=p(v);S===null?m(a,l):S&&S.isColor&&(m(S,1),y=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(v,y){let S=p(y);S&&(S.isCubeTexture||S.mapping===Pc)?(h===void 0&&(h=new ft(new Si(1,1,1),new En({name:"BackgroundCubeMaterial",uniforms:jr(as.backgroundCube.uniforms),vertexShader:as.backgroundCube.vertexShader,fragmentShader:as.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Jr.copy(y.backgroundRotation),Jr.x*=-1,Jr.y*=-1,Jr.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Jr.y*=-1,Jr.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(q2.makeRotationFromEuler(Jr)),h.material.toneMapped=St.getTransfer(S.colorSpace)!==Nt,(u!==S||f!==S.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=S,f=S.version,d=n.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new ft(new li(2,2),new En({name:"BackgroundMaterial",uniforms:jr(as.background.uniforms),vertexShader:as.background.vertexShader,fragmentShader:as.background.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=St.getTransfer(S.colorSpace)!==Nt,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||f!==S.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=S,f=S.version,d=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function m(v,y){v.getRGB(au,Md(n)),i.buffers.color.setClear(au.r,au.g,au.b,y,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),l=y,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,m(a,l)},render:x,addToRenderList:g,dispose:_}}function K2(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(M,C,N,k,V){let G=!1,U=u(k,N,C);r!==U&&(r=U,c(r.object)),G=d(M,k,N,V),G&&p(M,k,N,V),V!==null&&e.update(V,n.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,y(M,C,N,k),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function u(M,C,N){let k=N.wireframe===!0,V=i[M.id];V===void 0&&(V={},i[M.id]=V);let G=V[C.id];G===void 0&&(G={},V[C.id]=G);let U=G[k];return U===void 0&&(U=f(l()),G[k]=U),U}function f(M){let C=[],N=[],k=[];for(let V=0;V<t;V++)C[V]=0,N[V]=0,k[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:N,attributeDivisors:k,object:M,attributes:{},index:null}}function d(M,C,N,k){let V=r.attributes,G=C.attributes,U=0,W=N.getAttributes();for(let B in W)if(W[B].location>=0){let q=V[B],ee=G[B];if(ee===void 0&&(B==="instanceMatrix"&&M.instanceMatrix&&(ee=M.instanceMatrix),B==="instanceColor"&&M.instanceColor&&(ee=M.instanceColor)),q===void 0||q.attribute!==ee||ee&&q.data!==ee.data)return!0;U++}return r.attributesNum!==U||r.index!==k}function p(M,C,N,k){let V={},G=C.attributes,U=0,W=N.getAttributes();for(let B in W)if(W[B].location>=0){let q=G[B];q===void 0&&(B==="instanceMatrix"&&M.instanceMatrix&&(q=M.instanceMatrix),B==="instanceColor"&&M.instanceColor&&(q=M.instanceColor));let ee={};ee.attribute=q,q&&q.data&&(ee.data=q.data),V[B]=ee,U++}r.attributes=V,r.attributesNum=U,r.index=k}function x(){let M=r.newAttributes;for(let C=0,N=M.length;C<N;C++)M[C]=0}function g(M){m(M,0)}function m(M,C){let N=r.newAttributes,k=r.enabledAttributes,V=r.attributeDivisors;N[M]=1,k[M]===0&&(n.enableVertexAttribArray(M),k[M]=1),V[M]!==C&&(n.vertexAttribDivisor(M,C),V[M]=C)}function _(){let M=r.newAttributes,C=r.enabledAttributes;for(let N=0,k=C.length;N<k;N++)C[N]!==M[N]&&(n.disableVertexAttribArray(N),C[N]=0)}function v(M,C,N,k,V,G,U){U===!0?n.vertexAttribIPointer(M,C,N,V,G):n.vertexAttribPointer(M,C,N,k,V,G)}function y(M,C,N,k){x();let V=k.attributes,G=N.getAttributes(),U=C.defaultAttributeValues;for(let W in G){let B=G[W];if(B.location>=0){let J=V[W];if(J===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(J=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(J=M.instanceColor)),J!==void 0){let q=J.normalized,ee=J.itemSize,Ee=e.get(J);if(Ee===void 0)continue;let Me=Ee.buffer,xe=Ee.type,Ce=Ee.bytesPerElement,$=xe===n.INT||xe===n.UNSIGNED_INT||J.gpuType===Th;if(J.isInterleavedBufferAttribute){let j=J.data,le=j.stride,de=J.offset;if(j.isInstancedInterleavedBuffer){for(let ye=0;ye<B.locationSize;ye++)m(B.location+ye,j.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ye=0;ye<B.locationSize;ye++)g(B.location+ye);n.bindBuffer(n.ARRAY_BUFFER,Me);for(let ye=0;ye<B.locationSize;ye++)v(B.location+ye,ee/B.locationSize,xe,q,le*Ce,(de+ee/B.locationSize*ye)*Ce,$)}else{if(J.isInstancedBufferAttribute){for(let j=0;j<B.locationSize;j++)m(B.location+j,J.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let j=0;j<B.locationSize;j++)g(B.location+j);n.bindBuffer(n.ARRAY_BUFFER,Me);for(let j=0;j<B.locationSize;j++)v(B.location+j,ee/B.locationSize,xe,q,ee*Ce,ee/B.locationSize*j*Ce,$)}}else if(U!==void 0){let q=U[W];if(q!==void 0)switch(q.length){case 2:n.vertexAttrib2fv(B.location,q);break;case 3:n.vertexAttrib3fv(B.location,q);break;case 4:n.vertexAttrib4fv(B.location,q);break;default:n.vertexAttrib1fv(B.location,q)}}}}_()}function S(){T();for(let M in i){let C=i[M];for(let N in C){let k=C[N];for(let V in k)h(k[V].object),delete k[V];delete C[N]}delete i[M]}}function w(M){if(i[M.id]===void 0)return;let C=i[M.id];for(let N in C){let k=C[N];for(let V in k)h(k[V].object),delete k[V];delete C[N]}delete i[M.id]}function E(M){for(let C in i){let N=i[C];if(N[M.id]===void 0)continue;let k=N[M.id];for(let V in k)h(k[V].object),delete k[V];delete N[M.id]}}function T(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:b,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function Z2(n,e,t){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),t.update(h,i,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];t.update(d,i,1)}function l(c,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)o(c[p],h[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let p=0;for(let x=0;x<u;x++)p+=h[x]*f[x];t.update(p,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function j2(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==ui&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let T=E===or&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==hi&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==wi&&!T)}function l(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=p>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:S,maxSamples:w}}function J2(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Mi,a=new mt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=n.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let _=r?0:i,v=_*4,y=m.clippingState||null;l.value=y,y=h(p,f,v,d);for(let S=0;S!==v;++S)y[S]=t[S];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,d,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=d+x*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let v=0,y=d;v!==x;++v,y+=4)o.copy(u[v]).applyMatrix4(_,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function $2(n){let e=new WeakMap;function t(o,a){return a===bh?o.mapping=Yr:a===Sh&&(o.mapping=Kr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===bh||a===Sh)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new jl(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var ra=4,Z0=[.125,.215,.35,.446,.526,.582],eo=20,Ad=new qr,j0=new He,Ed=null,Rd=0,Cd=0,Id=!1,Qr=(1+Math.sqrt(5))/2,sa=1/Qr,J0=[new D(-Qr,sa,0),new D(Qr,sa,0),new D(-sa,0,Qr),new D(sa,0,Qr),new D(0,Qr,-sa),new D(0,Qr,sa),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Q2=new D,aa=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=Q2}=r;Ed=this._renderer.getRenderTarget(),Rd=this._renderer.getActiveCubeFace(),Cd=this._renderer.getActiveMipmapLevel(),Id=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=eg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Q0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ed,Rd,Cd),this._renderer.xr.enabled=Id,e.scissorTest=!1,cu(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Yr||e.mapping===Kr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ed=this._renderer.getRenderTarget(),Rd=this._renderer.getActiveCubeFace(),Cd=this._renderer.getActiveMipmapLevel(),Id=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Tn,minFilter:Tn,generateMipmaps:!1,type:or,format:ui,colorSpace:An,depthBuffer:!1},s=$0(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$0(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=eM(r)),this._blurMaterial=tM(r,e,t)}return s}_compileMaterial(e){let t=new ft(this._lodPlanes[0],e);this._renderer.compile(t,Ad)}_sceneToCubeUV(e,t,i,s,r){let l=new Vt(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(j0),u.toneMapping=Ls,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new Lt({name:"PMREM.Background",side:Rn,depthWrite:!1,depthTest:!1}),g=new ft(new Si,x),m=!1,_=e.background;_?_.isColor&&(x.color.copy(_),e.background=null,m=!0):(x.color.copy(j0),m=!0);for(let v=0;v<6;v++){let y=v%3;y===0?(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[v],r.y,r.z)):y===1?(l.up.set(0,0,c[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[v],r.z)):(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[v]));let S=this._cubeSize;cu(s,y*S,v>2?S:0,S,S),u.setRenderTarget(s),m&&u.render(g,l),u.render(e,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=_}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Yr||e.mapping===Kr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=eg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Q0());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ft(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;cu(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Ad)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=J0[(s-r-1)%J0.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ft(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*eo-1),x=r/p,g=isFinite(r)?1+Math.floor(h*x):eo;g>eo&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${eo}`);let m=[],_=0;for(let E=0;E<eo;++E){let T=E/x,b=Math.exp(-T*T/2);m.push(b),E===0?_+=b:E<g&&(_+=2*b)}for(let E=0;E<m.length;E++)m[E]=m[E]/_;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=p,f.mipInt.value=v-i;let y=this._sizeLods[s],S=3*y*(s>v-ra?s-v+ra:0),w=4*(this._cubeSize-y);cu(t,S,w,3*y,2*y),l.setRenderTarget(t),l.render(u,Ad)}};function eM(n){let e=[],t=[],i=[],s=n,r=n-ra+1+Z0.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-ra?l=Z0[o-n+ra-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,p=6,x=3,g=2,m=1,_=new Float32Array(x*p*d),v=new Float32Array(g*p*d),y=new Float32Array(m*p*d);for(let w=0;w<d;w++){let E=w%3*2/3-1,T=w>2?0:-1,b=[E,T,0,E+2/3,T,0,E+2/3,T+1,0,E,T,0,E+2/3,T+1,0,E,T+1,0];_.set(b,x*p*w),v.set(f,g*p*w);let M=[w,w,w,w,w,w];y.set(M,m*p*w)}let S=new It;S.setAttribute("position",new Tt(_,x)),S.setAttribute("uv",new Tt(v,g)),S.setAttribute("faceIndex",new Tt(y,m)),e.push(S),s>ra&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function $0(n,e,t){let i=new Yn(n,e,t);return i.texture.mapping=Pc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function cu(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function tM(n,e,t){let i=new Float32Array(eo),s=new D(0,1,0);return new En({name:"SphericalGaussianBlur",defines:{n:eo,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:zd(),fragmentShader:`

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
		`,blending:Ps,depthTest:!1,depthWrite:!1})}function Q0(){return new En({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zd(),fragmentShader:`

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
		`,blending:Ps,depthTest:!1,depthWrite:!1})}function eg(){return new En({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ps,depthTest:!1,depthWrite:!1})}function zd(){return`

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
	`}function nM(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===bh||l===Sh,h=l===Yr||l===Kr;if(c||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new aa(n)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new aa(n)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function iM(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Vo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function sM(n,e,t,i){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let p in f.attributes)e.remove(f.attributes[p]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)e.update(f[d],n.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,p=u.attributes.position,x=0;if(d!==null){let _=d.array;x=d.version;for(let v=0,y=_.length;v<y;v+=3){let S=_[v+0],w=_[v+1],E=_[v+2];f.push(S,w,w,E,E,S)}}else if(p!==void 0){let _=p.array;x=p.version;for(let v=0,y=_.length/3-1;v<y;v+=3){let S=v+0,w=v+1,E=v+2;f.push(S,w,w,E,E,S)}}else return;let g=new(_d(f)?Qa:Lr)(f,1);g.version=x;let m=r.get(u);m&&e.remove(m),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function rM(n,e,t){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*o),t.update(d,i,1)}function c(f,d,p){p!==0&&(n.drawElementsInstanced(i,d,r,f*o,p),t.update(d,i,p))}function h(f,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];t.update(g,i,1)}function u(f,d,p,x){if(p===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)c(f[m]/o,d[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,x,0,p);let m=0;for(let _=0;_<p;_++)m+=d[_]*x[_];t.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function oM(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function aM(n,e,t){let i=new WeakMap,s=new lt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let b=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],v=0;d===!0&&(v=1),p===!0&&(v=2),x===!0&&(v=3);let y=a.attributes.position.count*v,S=1;y>e.maxTextureSize&&(S=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let w=new Float32Array(y*S*4*u),E=new Ja(w,y,S,u);E.type=wi,E.needsUpdate=!0;let T=v*4;for(let M=0;M<u;M++){let C=g[M],N=m[M],k=_[M],V=y*S*4*M;for(let G=0;G<C.count;G++){let U=G*T;d===!0&&(s.fromBufferAttribute(C,G),w[V+U+0]=s.x,w[V+U+1]=s.y,w[V+U+2]=s.z,w[V+U+3]=0),p===!0&&(s.fromBufferAttribute(N,G),w[V+U+4]=s.x,w[V+U+5]=s.y,w[V+U+6]=s.z,w[V+U+7]=0),x===!0&&(s.fromBufferAttribute(k,G),w[V+U+8]=s.x,w[V+U+9]=s.y,w[V+U+10]=s.z,w[V+U+11]=k.itemSize===4?s.w:1)}}f={count:u,texture:E,size:new ve(y,S)},i.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function cM(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var vg=new hn,tg=new ac(1,1),_g=new Ja,Mg=new Kl,bg=new tc,ng=[],ig=[],sg=new Float32Array(16),rg=new Float32Array(9),og=new Float32Array(4);function ca(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=ng[s];if(r===void 0&&(r=new Float32Array(s),ng[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function un(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function fn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function uu(n,e){let t=ig[e];t===void 0&&(t=new Int32Array(e),ig[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function lM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function hM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;n.uniform2fv(this.addr,e),fn(t,e)}}function uM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(un(t,e))return;n.uniform3fv(this.addr,e),fn(t,e)}}function fM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;n.uniform4fv(this.addr,e),fn(t,e)}}function dM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(un(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),fn(t,e)}else{if(un(t,i))return;og.set(i),n.uniformMatrix2fv(this.addr,!1,og),fn(t,i)}}function pM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(un(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),fn(t,e)}else{if(un(t,i))return;rg.set(i),n.uniformMatrix3fv(this.addr,!1,rg),fn(t,i)}}function mM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(un(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),fn(t,e)}else{if(un(t,i))return;sg.set(i),n.uniformMatrix4fv(this.addr,!1,sg),fn(t,i)}}function gM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function xM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;n.uniform2iv(this.addr,e),fn(t,e)}}function yM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;n.uniform3iv(this.addr,e),fn(t,e)}}function vM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;n.uniform4iv(this.addr,e),fn(t,e)}}function _M(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function MM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;n.uniform2uiv(this.addr,e),fn(t,e)}}function bM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;n.uniform3uiv(this.addr,e),fn(t,e)}}function SM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;n.uniform4uiv(this.addr,e),fn(t,e)}}function wM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(tg.compareFunction=xd,r=tg):r=vg,t.setTexture2D(e||r,s)}function TM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Mg,s)}function AM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||bg,s)}function EM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||_g,s)}function RM(n){switch(n){case 5126:return lM;case 35664:return hM;case 35665:return uM;case 35666:return fM;case 35674:return dM;case 35675:return pM;case 35676:return mM;case 5124:case 35670:return gM;case 35667:case 35671:return xM;case 35668:case 35672:return yM;case 35669:case 35673:return vM;case 5125:return _M;case 36294:return MM;case 36295:return bM;case 36296:return SM;case 35678:case 36198:case 36298:case 36306:case 35682:return wM;case 35679:case 36299:case 36307:return TM;case 35680:case 36300:case 36308:case 36293:return AM;case 36289:case 36303:case 36311:case 36292:return EM}}function CM(n,e){n.uniform1fv(this.addr,e)}function IM(n,e){let t=ca(e,this.size,2);n.uniform2fv(this.addr,t)}function PM(n,e){let t=ca(e,this.size,3);n.uniform3fv(this.addr,t)}function LM(n,e){let t=ca(e,this.size,4);n.uniform4fv(this.addr,t)}function DM(n,e){let t=ca(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function NM(n,e){let t=ca(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function UM(n,e){let t=ca(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function FM(n,e){n.uniform1iv(this.addr,e)}function OM(n,e){n.uniform2iv(this.addr,e)}function BM(n,e){n.uniform3iv(this.addr,e)}function kM(n,e){n.uniform4iv(this.addr,e)}function zM(n,e){n.uniform1uiv(this.addr,e)}function VM(n,e){n.uniform2uiv(this.addr,e)}function HM(n,e){n.uniform3uiv(this.addr,e)}function GM(n,e){n.uniform4uiv(this.addr,e)}function WM(n,e,t){let i=this.cache,s=e.length,r=uu(t,s);un(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||vg,r[o])}function XM(n,e,t){let i=this.cache,s=e.length,r=uu(t,s);un(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Mg,r[o])}function qM(n,e,t){let i=this.cache,s=e.length,r=uu(t,s);un(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||bg,r[o])}function YM(n,e,t){let i=this.cache,s=e.length,r=uu(t,s);un(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||_g,r[o])}function KM(n){switch(n){case 5126:return CM;case 35664:return IM;case 35665:return PM;case 35666:return LM;case 35674:return DM;case 35675:return NM;case 35676:return UM;case 5124:case 35670:return FM;case 35667:case 35671:return OM;case 35668:case 35672:return BM;case 35669:case 35673:return kM;case 5125:return zM;case 36294:return VM;case 36295:return HM;case 36296:return GM;case 35678:case 36198:case 36298:case 36306:case 35682:return WM;case 35679:case 36299:case 36307:return XM;case 35680:case 36300:case 36308:case 36293:return qM;case 36289:case 36303:case 36311:case 36292:return YM}}var Ld=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=RM(t.type)}},Dd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=KM(t.type)}},Nd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Pd=/(\w+)(\])?(\[|\.)?/g;function ag(n,e){n.seq.push(e),n.map[e.id]=e}function ZM(n,e,t){let i=n.name,s=i.length;for(Pd.lastIndex=0;;){let r=Pd.exec(i),o=Pd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){ag(t,c===void 0?new Ld(a,n,e):new Dd(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new Nd(a),ag(t,u)),t=u}}}var oa=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);ZM(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function cg(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var jM=37297,JM=0;function $M(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var lg=new mt;function QM(n){St._getMatrix(lg,St.workingColorSpace,n);let e=`mat3( ${lg.elements.map(t=>t.toFixed(4))} )`;switch(St.getTransfer(n)){case Za:return[e,"LinearTransferOETF"];case Nt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function hg(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+$M(n.getShaderSource(e),a)}else return r}function eb(n,e){let t=QM(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function tb(n,e){let t;switch(e){case _0:t="Linear";break;case M0:t="Reinhard";break;case b0:t="Cineon";break;case S0:t="ACESFilmic";break;case T0:t="AgX";break;case A0:t="Neutral";break;case w0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var lu=new D;function nb(){St.getLuminanceCoefficients(lu);let n=lu.x.toFixed(4),e=lu.y.toFixed(4),t=lu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ib(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bc).join(`
`)}function sb(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function rb(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Bc(n){return n!==""}function ug(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function fg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ob=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ud(n){return n.replace(ob,cb)}var ab=new Map;function cb(n,e){let t=xt[e];if(t===void 0){let i=ab.get(e);if(i!==void 0)t=xt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Ud(t)}var lb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dg(n){return n.replace(lb,hb)}function hb(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function pg(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function ub(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===rd?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Qm?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===os&&(e="SHADOWMAP_TYPE_VSM"),e}function fb(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Yr:case Kr:e="ENVMAP_TYPE_CUBE";break;case Pc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function db(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Kr:e="ENVMAP_MODE_REFRACTION";break}return e}function pb(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Mh:e="ENVMAP_BLENDING_MULTIPLY";break;case y0:e="ENVMAP_BLENDING_MIX";break;case v0:e="ENVMAP_BLENDING_ADD";break}return e}function mb(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function gb(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=ub(t),c=fb(t),h=db(t),u=pb(t),f=mb(t),d=ib(t),p=sb(r),x=s.createProgram(),g,m,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Bc).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Bc).join(`
`),m.length>0&&(m+=`
`)):(g=[pg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bc).join(`
`),m=[pg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ls?"#define TONE_MAPPING":"",t.toneMapping!==Ls?xt.tonemapping_pars_fragment:"",t.toneMapping!==Ls?tb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",xt.colorspace_pars_fragment,eb("linearToOutputTexel",t.outputColorSpace),nb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Bc).join(`
`)),o=Ud(o),o=ug(o,t),o=fg(o,t),a=Ud(a),a=ug(a,t),a=fg(a,t),o=dg(o),a=dg(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===yd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===yd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=_+g+o,y=_+m+a,S=cg(s,s.VERTEX_SHADER,v),w=cg(s,s.FRAGMENT_SHADER,y);s.attachShader(x,S),s.attachShader(x,w),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(C){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(x)||"",k=s.getShaderInfoLog(S)||"",V=s.getShaderInfoLog(w)||"",G=N.trim(),U=k.trim(),W=V.trim(),B=!0,J=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,S,w);else{let q=hg(s,S,"vertex"),ee=hg(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+G+`
`+q+`
`+ee)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(U===""||W==="")&&(J=!1);J&&(C.diagnostics={runnable:B,programLog:G,vertexShader:{log:U,prefix:g},fragmentShader:{log:W,prefix:m}})}s.deleteShader(S),s.deleteShader(w),T=new oa(s,x),b=rb(s,x)}let T;this.getUniforms=function(){return T===void 0&&E(this),T};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,jM)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=JM++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=w,this}var xb=0,Fd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Od(e),t.set(e,i)),i}},Od=class{constructor(e){this.id=xb++,this.code=e,this.usedTimes=0}};function yb(n,e,t,i,s,r,o){let a=new $a,l=new Fd,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,M,C,N,k){let V=N.fog,G=k.geometry,U=b.isMeshStandardMaterial?N.environment:null,W=(b.isMeshStandardMaterial?t:e).get(b.envMap||U),B=W&&W.mapping===Pc?W.image.height:null,J=p[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let q=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ee=q!==void 0?q.length:0,Ee=0;G.morphAttributes.position!==void 0&&(Ee=1),G.morphAttributes.normal!==void 0&&(Ee=2),G.morphAttributes.color!==void 0&&(Ee=3);let Me,xe,Ce,$;if(J){let gt=as[J];Me=gt.vertexShader,xe=gt.fragmentShader}else Me=b.vertexShader,xe=b.fragmentShader,l.update(b),Ce=l.getVertexShaderID(b),$=l.getFragmentShaderID(b);let j=n.getRenderTarget(),le=n.state.buffers.depth.getReversed(),de=k.isInstancedMesh===!0,ye=k.isBatchedMesh===!0,ce=!!b.map,Ne=!!b.matcap,O=!!W,ie=!!b.aoMap,he=!!b.lightMap,re=!!b.bumpMap,ae=!!b.normalMap,be=!!b.displacementMap,Se=!!b.emissiveMap,Ie=!!b.metalnessMap,rt=!!b.roughnessMap,tt=b.anisotropy>0,F=b.clearcoat>0,A=b.dispersion>0,K=b.iridescence>0,te=b.sheen>0,pe=b.transmission>0,H=tt&&!!b.anisotropyMap,Oe=F&&!!b.clearcoatMap,se=F&&!!b.clearcoatNormalMap,Le=F&&!!b.clearcoatRoughnessMap,Ue=K&&!!b.iridescenceMap,me=K&&!!b.iridescenceThicknessMap,Fe=te&&!!b.sheenColorMap,Pe=te&&!!b.sheenRoughnessMap,ue=!!b.specularMap,Re=!!b.specularColorMap,je=!!b.specularIntensityMap,z=pe&&!!b.transmissionMap,we=pe&&!!b.thicknessMap,De=!!b.gradientMap,Ye=!!b.alphaMap,ge=b.alphaTest>0,fe=!!b.alphaHash,Ve=!!b.extensions,nt=Ls;b.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(nt=n.toneMapping);let wt={shaderID:J,shaderType:b.type,shaderName:b.name,vertexShader:Me,fragmentShader:xe,defines:b.defines,customVertexShaderID:Ce,customFragmentShaderID:$,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:ye,batchingColor:ye&&k._colorsTexture!==null,instancing:de,instancingColor:de&&k.instanceColor!==null,instancingMorph:de&&k.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:j===null?n.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:An,alphaToCoverage:!!b.alphaToCoverage,map:ce,matcap:Ne,envMap:O,envMapMode:O&&W.mapping,envMapCubeUVHeight:B,aoMap:ie,lightMap:he,bumpMap:re,normalMap:ae,displacementMap:f&&be,emissiveMap:Se,normalMapObjectSpace:ae&&b.normalMapType===P0,normalMapTangentSpace:ae&&b.normalMapType===ru,metalnessMap:Ie,roughnessMap:rt,anisotropy:tt,anisotropyMap:H,clearcoat:F,clearcoatMap:Oe,clearcoatNormalMap:se,clearcoatRoughnessMap:Le,dispersion:A,iridescence:K,iridescenceMap:Ue,iridescenceThicknessMap:me,sheen:te,sheenColorMap:Fe,sheenRoughnessMap:Pe,specularMap:ue,specularColorMap:Re,specularIntensityMap:je,transmission:pe,transmissionMap:z,thicknessMap:we,gradientMap:De,opaque:b.transparent===!1&&b.blending===Ar&&b.alphaToCoverage===!1,alphaMap:Ye,alphaTest:ge,alphaHash:fe,combine:b.combine,mapUv:ce&&x(b.map.channel),aoMapUv:ie&&x(b.aoMap.channel),lightMapUv:he&&x(b.lightMap.channel),bumpMapUv:re&&x(b.bumpMap.channel),normalMapUv:ae&&x(b.normalMap.channel),displacementMapUv:be&&x(b.displacementMap.channel),emissiveMapUv:Se&&x(b.emissiveMap.channel),metalnessMapUv:Ie&&x(b.metalnessMap.channel),roughnessMapUv:rt&&x(b.roughnessMap.channel),anisotropyMapUv:H&&x(b.anisotropyMap.channel),clearcoatMapUv:Oe&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:se&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Le&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ue&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:me&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Fe&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Pe&&x(b.sheenRoughnessMap.channel),specularMapUv:ue&&x(b.specularMap.channel),specularColorMapUv:Re&&x(b.specularColorMap.channel),specularIntensityMapUv:je&&x(b.specularIntensityMap.channel),transmissionMapUv:z&&x(b.transmissionMap.channel),thicknessMapUv:we&&x(b.thicknessMap.channel),alphaMapUv:Ye&&x(b.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(ae||tt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!G.attributes.uv&&(ce||Ye),fog:!!V,useFog:b.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:le,skinning:k.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:Ee,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:nt,decodeVideoTexture:ce&&b.map.isVideoTexture===!0&&St.getTransfer(b.map.colorSpace)===Nt,decodeVideoTextureEmissive:Se&&b.emissiveMap.isVideoTexture===!0&&St.getTransfer(b.emissiveMap.colorSpace)===Nt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===rn,flipSided:b.side===Rn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ve&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&b.extensions.multiDraw===!0||ye)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return wt.vertexUv1s=c.has(1),wt.vertexUv2s=c.has(2),wt.vertexUv3s=c.has(3),c.clear(),wt}function m(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let C in b.defines)M.push(C),M.push(b.defines[C]);return b.isRawShaderMaterial===!1&&(_(M,b),v(M,b),M.push(n.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function _(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function v(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){let M=p[b.type],C;if(M){let N=as[M];C=ou.clone(N.uniforms)}else C=b.uniforms;return C}function S(b,M){let C;for(let N=0,k=h.length;N<k;N++){let V=h[N];if(V.cacheKey===M){C=V,++C.usedTimes;break}}return C===void 0&&(C=new gb(n,M,b,r),h.push(C)),C}function w(b){if(--b.usedTimes===0){let M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function E(b){l.remove(b)}function T(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:y,acquireProgram:S,releaseProgram:w,releaseShaderCache:E,programs:h,dispose:T}}function vb(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function _b(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function mg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function gg(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,f,d,p,x,g){let m=n[e];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:p,renderOrder:u.renderOrder,z:x,group:g},n[e]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=x,m.group=g),e++,m}function a(u,f,d,p,x,g){let m=o(u,f,d,p,x,g);d.transmission>0?i.push(m):d.transparent===!0?s.push(m):t.push(m)}function l(u,f,d,p,x,g){let m=o(u,f,d,p,x,g);d.transmission>0?i.unshift(m):d.transparent===!0?s.unshift(m):t.unshift(m)}function c(u,f){t.length>1&&t.sort(u||_b),i.length>1&&i.sort(f||mg),s.length>1&&s.sort(f||mg)}function h(){for(let u=e,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Mb(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new gg,n.set(i,[o])):s>=r.length?(o=new gg,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function bb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new He};break;case"SpotLight":t={position:new D,direction:new D,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new D,halfWidth:new D,halfHeight:new D};break}return n[e.id]=t,t}}}function Sb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var wb=0;function Tb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Ab(n){let e=new bb,t=Sb(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new D);let s=new D,r=new at,o=new at;function a(c){let h=0,u=0,f=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let d=0,p=0,x=0,g=0,m=0,_=0,v=0,y=0,S=0,w=0,E=0;c.sort(Tb);for(let b=0,M=c.length;b<M;b++){let C=c[b],N=C.color,k=C.intensity,V=C.distance,G=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=N.r*k,u+=N.g*k,f+=N.b*k;else if(C.isLightProbe){for(let U=0;U<9;U++)i.probe[U].addScaledVector(C.sh.coefficients[U],k);E++}else if(C.isDirectionalLight){let U=e.get(C);if(U.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let W=C.shadow,B=t.get(C);B.shadowIntensity=W.intensity,B.shadowBias=W.bias,B.shadowNormalBias=W.normalBias,B.shadowRadius=W.radius,B.shadowMapSize=W.mapSize,i.directionalShadow[d]=B,i.directionalShadowMap[d]=G,i.directionalShadowMatrix[d]=C.shadow.matrix,_++}i.directional[d]=U,d++}else if(C.isSpotLight){let U=e.get(C);U.position.setFromMatrixPosition(C.matrixWorld),U.color.copy(N).multiplyScalar(k),U.distance=V,U.coneCos=Math.cos(C.angle),U.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),U.decay=C.decay,i.spot[x]=U;let W=C.shadow;if(C.map&&(i.spotLightMap[S]=C.map,S++,W.updateMatrices(C),C.castShadow&&w++),i.spotLightMatrix[x]=W.matrix,C.castShadow){let B=t.get(C);B.shadowIntensity=W.intensity,B.shadowBias=W.bias,B.shadowNormalBias=W.normalBias,B.shadowRadius=W.radius,B.shadowMapSize=W.mapSize,i.spotShadow[x]=B,i.spotShadowMap[x]=G,y++}x++}else if(C.isRectAreaLight){let U=e.get(C);U.color.copy(N).multiplyScalar(k),U.halfWidth.set(C.width*.5,0,0),U.halfHeight.set(0,C.height*.5,0),i.rectArea[g]=U,g++}else if(C.isPointLight){let U=e.get(C);if(U.color.copy(C.color).multiplyScalar(C.intensity),U.distance=C.distance,U.decay=C.decay,C.castShadow){let W=C.shadow,B=t.get(C);B.shadowIntensity=W.intensity,B.shadowBias=W.bias,B.shadowNormalBias=W.normalBias,B.shadowRadius=W.radius,B.shadowMapSize=W.mapSize,B.shadowCameraNear=W.camera.near,B.shadowCameraFar=W.camera.far,i.pointShadow[p]=B,i.pointShadowMap[p]=G,i.pointShadowMatrix[p]=C.shadow.matrix,v++}i.point[p]=U,p++}else if(C.isHemisphereLight){let U=e.get(C);U.skyColor.copy(C.color).multiplyScalar(k),U.groundColor.copy(C.groundColor).multiplyScalar(k),i.hemi[m]=U,m++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ke.LTC_FLOAT_1,i.rectAreaLTC2=ke.LTC_FLOAT_2):(i.rectAreaLTC1=ke.LTC_HALF_1,i.rectAreaLTC2=ke.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let T=i.hash;(T.directionalLength!==d||T.pointLength!==p||T.spotLength!==x||T.rectAreaLength!==g||T.hemiLength!==m||T.numDirectionalShadows!==_||T.numPointShadows!==v||T.numSpotShadows!==y||T.numSpotMaps!==S||T.numLightProbes!==E)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=g,i.point.length=p,i.hemi.length=m,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=y+S-w,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=E,T.directionalLength=d,T.pointLength=p,T.spotLength=x,T.rectAreaLength=g,T.hemiLength=m,T.numDirectionalShadows=_,T.numPointShadows=v,T.numSpotShadows=y,T.numSpotMaps=S,T.numLightProbes=E,i.version=wb++)}function l(c,h){let u=0,f=0,d=0,p=0,x=0,g=h.matrixWorldInverse;for(let m=0,_=c.length;m<_;m++){let v=c[m];if(v.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),u++}else if(v.isSpotLight){let y=i.spot[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),d++}else if(v.isRectAreaLight){let y=i.rectArea[p];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),p++}else if(v.isPointLight){let y=i.point[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),f++}else if(v.isHemisphereLight){let y=i.hemi[x];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:i}}function xg(n){let e=new Ab(n),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Eb(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new xg(n),e.set(s,[a])):r>=o.length?(a=new xg(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Rb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Cb=`uniform sampler2D shadow_pass;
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
}`;function Ib(n,e,t){let i=new nr,s=new ve,r=new ve,o=new lt,a=new rh({depthPacking:I0}),l=new oh,c={},h=t.maxTextureSize,u={[xn]:Rn,[Rn]:xn,[rn]:rn},f=new En({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:Rb,fragmentShader:Cb}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new It;p.setAttribute("position",new Tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ft(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rd;let m=this.type;this.render=function(w,E,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;let b=n.getRenderTarget(),M=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),N=n.state;N.setBlending(Ps),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let k=m!==os&&this.type===os,V=m===os&&this.type!==os;for(let G=0,U=w.length;G<U;G++){let W=w[G],B=W.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let J=B.getFrameExtents();if(s.multiply(J),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,B.mapSize.y=r.y)),B.map===null||k===!0||V===!0){let ee=this.type!==os?{minFilter:wn,magFilter:wn}:{};B.map!==null&&B.map.dispose(),B.map=new Yn(s.x,s.y,ee),B.map.texture.name=W.name+".shadowMap",B.camera.updateProjectionMatrix()}n.setRenderTarget(B.map),n.clear();let q=B.getViewportCount();for(let ee=0;ee<q;ee++){let Ee=B.getViewport(ee);o.set(r.x*Ee.x,r.y*Ee.y,r.x*Ee.z,r.y*Ee.w),N.viewport(o),B.updateMatrices(W,ee),i=B.getFrustum(),y(E,T,B.camera,W,this.type)}B.isPointLightShadow!==!0&&this.type===os&&_(B,T),B.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(b,M,C)};function _(w,E){let T=e.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Yn(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(E,null,T,f,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(E,null,T,d,x,null)}function v(w,E,T,b){let M=null,C=T.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)M=C;else if(M=T.isPointLight===!0?l:a,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let N=M.uuid,k=E.uuid,V=c[N];V===void 0&&(V={},c[N]=V);let G=V[k];G===void 0&&(G=M.clone(),V[k]=G,E.addEventListener("dispose",S)),M=G}if(M.visible=E.visible,M.wireframe=E.wireframe,b===os?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:u[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,T.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let N=n.properties.get(M);N.light=T}return M}function y(w,E,T,b,M){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===os)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,w.matrixWorld);let k=e.update(w),V=w.material;if(Array.isArray(V)){let G=k.groups;for(let U=0,W=G.length;U<W;U++){let B=G[U],J=V[B.materialIndex];if(J&&J.visible){let q=v(w,J,b,M);w.onBeforeShadow(n,w,E,T,k,q,B),n.renderBufferDirect(T,null,k,q,w,B),w.onAfterShadow(n,w,E,T,k,q,B)}}}else if(V.visible){let G=v(w,V,b,M);w.onBeforeShadow(n,w,E,T,k,G,null),n.renderBufferDirect(T,null,k,G,w,null),w.onAfterShadow(n,w,E,T,k,G,null)}}let N=w.children;for(let k=0,V=N.length;k<V;k++)y(N[k],E,T,b,M)}function S(w){w.target.removeEventListener("dispose",S);for(let T in c){let b=c[T],M=w.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var Pb={[ph]:mh,[gh]:vh,[xh]:_h,[Er]:yh,[mh]:ph,[vh]:gh,[_h]:xh,[yh]:Er};function Lb(n,e){function t(){let z=!1,we=new lt,De=null,Ye=new lt(0,0,0,0);return{setMask:function(ge){De!==ge&&!z&&(n.colorMask(ge,ge,ge,ge),De=ge)},setLocked:function(ge){z=ge},setClear:function(ge,fe,Ve,nt,wt){wt===!0&&(ge*=nt,fe*=nt,Ve*=nt),we.set(ge,fe,Ve,nt),Ye.equals(we)===!1&&(n.clearColor(ge,fe,Ve,nt),Ye.copy(we))},reset:function(){z=!1,De=null,Ye.set(-1,0,0,0)}}}function i(){let z=!1,we=!1,De=null,Ye=null,ge=null;return{setReversed:function(fe){if(we!==fe){let Ve=e.get("EXT_clip_control");fe?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT),we=fe;let nt=ge;ge=null,this.setClear(nt)}},getReversed:function(){return we},setTest:function(fe){fe?j(n.DEPTH_TEST):le(n.DEPTH_TEST)},setMask:function(fe){De!==fe&&!z&&(n.depthMask(fe),De=fe)},setFunc:function(fe){if(we&&(fe=Pb[fe]),Ye!==fe){switch(fe){case ph:n.depthFunc(n.NEVER);break;case mh:n.depthFunc(n.ALWAYS);break;case gh:n.depthFunc(n.LESS);break;case Er:n.depthFunc(n.LEQUAL);break;case xh:n.depthFunc(n.EQUAL);break;case yh:n.depthFunc(n.GEQUAL);break;case vh:n.depthFunc(n.GREATER);break;case _h:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ye=fe}},setLocked:function(fe){z=fe},setClear:function(fe){ge!==fe&&(we&&(fe=1-fe),n.clearDepth(fe),ge=fe)},reset:function(){z=!1,De=null,Ye=null,ge=null,we=!1}}}function s(){let z=!1,we=null,De=null,Ye=null,ge=null,fe=null,Ve=null,nt=null,wt=null;return{setTest:function(gt){z||(gt?j(n.STENCIL_TEST):le(n.STENCIL_TEST))},setMask:function(gt){we!==gt&&!z&&(n.stencilMask(gt),we=gt)},setFunc:function(gt,xi,an){(De!==gt||Ye!==xi||ge!==an)&&(n.stencilFunc(gt,xi,an),De=gt,Ye=xi,ge=an)},setOp:function(gt,xi,an){(fe!==gt||Ve!==xi||nt!==an)&&(n.stencilOp(gt,xi,an),fe=gt,Ve=xi,nt=an)},setLocked:function(gt){z=gt},setClear:function(gt){wt!==gt&&(n.clearStencil(gt),wt=gt)},reset:function(){z=!1,we=null,De=null,Ye=null,ge=null,fe=null,Ve=null,nt=null,wt=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],p=null,x=!1,g=null,m=null,_=null,v=null,y=null,S=null,w=null,E=new He(0,0,0),T=0,b=!1,M=null,C=null,N=null,k=null,V=null,G=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,W=0,B=n.getParameter(n.VERSION);B.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(B)[1]),U=W>=1):B.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),U=W>=2);let J=null,q={},ee=n.getParameter(n.SCISSOR_BOX),Ee=n.getParameter(n.VIEWPORT),Me=new lt().fromArray(ee),xe=new lt().fromArray(Ee);function Ce(z,we,De,Ye){let ge=new Uint8Array(4),fe=n.createTexture();n.bindTexture(z,fe),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ve=0;Ve<De;Ve++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(we,0,n.RGBA,1,1,Ye,0,n.RGBA,n.UNSIGNED_BYTE,ge):n.texImage2D(we+Ve,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ge);return fe}let $={};$[n.TEXTURE_2D]=Ce(n.TEXTURE_2D,n.TEXTURE_2D,1),$[n.TEXTURE_CUBE_MAP]=Ce(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[n.TEXTURE_2D_ARRAY]=Ce(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),$[n.TEXTURE_3D]=Ce(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(n.DEPTH_TEST),o.setFunc(Er),re(!1),ae(sd),j(n.CULL_FACE),ie(Ps);function j(z){h[z]!==!0&&(n.enable(z),h[z]=!0)}function le(z){h[z]!==!1&&(n.disable(z),h[z]=!1)}function de(z,we){return u[z]!==we?(n.bindFramebuffer(z,we),u[z]=we,z===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=we),z===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=we),!0):!1}function ye(z,we){let De=d,Ye=!1;if(z){De=f.get(we),De===void 0&&(De=[],f.set(we,De));let ge=z.textures;if(De.length!==ge.length||De[0]!==n.COLOR_ATTACHMENT0){for(let fe=0,Ve=ge.length;fe<Ve;fe++)De[fe]=n.COLOR_ATTACHMENT0+fe;De.length=ge.length,Ye=!0}}else De[0]!==n.BACK&&(De[0]=n.BACK,Ye=!0);Ye&&n.drawBuffers(De)}function ce(z){return p!==z?(n.useProgram(z),p=z,!0):!1}let Ne={[er]:n.FUNC_ADD,[t0]:n.FUNC_SUBTRACT,[n0]:n.FUNC_REVERSE_SUBTRACT};Ne[i0]=n.MIN,Ne[s0]=n.MAX;let O={[r0]:n.ZERO,[o0]:n.ONE,[a0]:n.SRC_COLOR,[Gl]:n.SRC_ALPHA,[d0]:n.SRC_ALPHA_SATURATE,[u0]:n.DST_COLOR,[l0]:n.DST_ALPHA,[c0]:n.ONE_MINUS_SRC_COLOR,[Wl]:n.ONE_MINUS_SRC_ALPHA,[f0]:n.ONE_MINUS_DST_COLOR,[h0]:n.ONE_MINUS_DST_ALPHA,[p0]:n.CONSTANT_COLOR,[m0]:n.ONE_MINUS_CONSTANT_COLOR,[g0]:n.CONSTANT_ALPHA,[x0]:n.ONE_MINUS_CONSTANT_ALPHA};function ie(z,we,De,Ye,ge,fe,Ve,nt,wt,gt){if(z===Ps){x===!0&&(le(n.BLEND),x=!1);return}if(x===!1&&(j(n.BLEND),x=!0),z!==e0){if(z!==g||gt!==b){if((m!==er||y!==er)&&(n.blendEquation(n.FUNC_ADD),m=er,y=er),gt)switch(z){case Ar:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Cn:n.blendFunc(n.ONE,n.ONE);break;case od:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ad:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Ar:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Cn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case od:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ad:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}_=null,v=null,S=null,w=null,E.set(0,0,0),T=0,g=z,b=gt}return}ge=ge||we,fe=fe||De,Ve=Ve||Ye,(we!==m||ge!==y)&&(n.blendEquationSeparate(Ne[we],Ne[ge]),m=we,y=ge),(De!==_||Ye!==v||fe!==S||Ve!==w)&&(n.blendFuncSeparate(O[De],O[Ye],O[fe],O[Ve]),_=De,v=Ye,S=fe,w=Ve),(nt.equals(E)===!1||wt!==T)&&(n.blendColor(nt.r,nt.g,nt.b,wt),E.copy(nt),T=wt),g=z,b=!1}function he(z,we){z.side===rn?le(n.CULL_FACE):j(n.CULL_FACE);let De=z.side===Rn;we&&(De=!De),re(De),z.blending===Ar&&z.transparent===!1?ie(Ps):ie(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let Ye=z.stencilWrite;a.setTest(Ye),Ye&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Se(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?j(n.SAMPLE_ALPHA_TO_COVERAGE):le(n.SAMPLE_ALPHA_TO_COVERAGE)}function re(z){M!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),M=z)}function ae(z){z!==Jm?(j(n.CULL_FACE),z!==C&&(z===sd?n.cullFace(n.BACK):z===$m?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):le(n.CULL_FACE),C=z}function be(z){z!==N&&(U&&n.lineWidth(z),N=z)}function Se(z,we,De){z?(j(n.POLYGON_OFFSET_FILL),(k!==we||V!==De)&&(n.polygonOffset(we,De),k=we,V=De)):le(n.POLYGON_OFFSET_FILL)}function Ie(z){z?j(n.SCISSOR_TEST):le(n.SCISSOR_TEST)}function rt(z){z===void 0&&(z=n.TEXTURE0+G-1),J!==z&&(n.activeTexture(z),J=z)}function tt(z,we,De){De===void 0&&(J===null?De=n.TEXTURE0+G-1:De=J);let Ye=q[De];Ye===void 0&&(Ye={type:void 0,texture:void 0},q[De]=Ye),(Ye.type!==z||Ye.texture!==we)&&(J!==De&&(n.activeTexture(De),J=De),n.bindTexture(z,we||$[z]),Ye.type=z,Ye.texture=we)}function F(){let z=q[J];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function A(){try{n.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function K(){try{n.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function te(){try{n.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function pe(){try{n.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function H(){try{n.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Oe(){try{n.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function se(){try{n.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Le(){try{n.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ue(){try{n.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function me(){try{n.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Fe(z){Me.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),Me.copy(z))}function Pe(z){xe.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),xe.copy(z))}function ue(z,we){let De=c.get(we);De===void 0&&(De=new WeakMap,c.set(we,De));let Ye=De.get(z);Ye===void 0&&(Ye=n.getUniformBlockIndex(we,z.name),De.set(z,Ye))}function Re(z,we){let Ye=c.get(we).get(z);l.get(we)!==Ye&&(n.uniformBlockBinding(we,Ye,z.__bindingPointIndex),l.set(we,Ye))}function je(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},J=null,q={},u={},f=new WeakMap,d=[],p=null,x=!1,g=null,m=null,_=null,v=null,y=null,S=null,w=null,E=new He(0,0,0),T=0,b=!1,M=null,C=null,N=null,k=null,V=null,Me.set(0,0,n.canvas.width,n.canvas.height),xe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:j,disable:le,bindFramebuffer:de,drawBuffers:ye,useProgram:ce,setBlending:ie,setMaterial:he,setFlipSided:re,setCullFace:ae,setLineWidth:be,setPolygonOffset:Se,setScissorTest:Ie,activeTexture:rt,bindTexture:tt,unbindTexture:F,compressedTexImage2D:A,compressedTexImage3D:K,texImage2D:Ue,texImage3D:me,updateUBOMapping:ue,uniformBlockBinding:Re,texStorage2D:se,texStorage3D:Le,texSubImage2D:te,texSubImage3D:pe,compressedTexSubImage2D:H,compressedTexSubImage3D:Oe,scissor:Fe,viewport:Pe,reset:je}}function Db(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ve,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(F,A){return d?new OffscreenCanvas(F,A):zo("canvas")}function x(F,A,K){let te=1,pe=tt(F);if((pe.width>K||pe.height>K)&&(te=K/Math.max(pe.width,pe.height)),te<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let H=Math.floor(te*pe.width),Oe=Math.floor(te*pe.height);u===void 0&&(u=p(H,Oe));let se=A?p(H,Oe):u;return se.width=H,se.height=Oe,se.getContext("2d").drawImage(F,0,0,H,Oe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+H+"x"+Oe+")."),se}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),F;return F}function g(F){return F.generateMipmaps}function m(F){n.generateMipmap(F)}function _(F){return F.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?n.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(F,A,K,te,pe=!1){if(F!==null){if(n[F]!==void 0)return n[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let H=A;if(A===n.RED&&(K===n.FLOAT&&(H=n.R32F),K===n.HALF_FLOAT&&(H=n.R16F),K===n.UNSIGNED_BYTE&&(H=n.R8)),A===n.RED_INTEGER&&(K===n.UNSIGNED_BYTE&&(H=n.R8UI),K===n.UNSIGNED_SHORT&&(H=n.R16UI),K===n.UNSIGNED_INT&&(H=n.R32UI),K===n.BYTE&&(H=n.R8I),K===n.SHORT&&(H=n.R16I),K===n.INT&&(H=n.R32I)),A===n.RG&&(K===n.FLOAT&&(H=n.RG32F),K===n.HALF_FLOAT&&(H=n.RG16F),K===n.UNSIGNED_BYTE&&(H=n.RG8)),A===n.RG_INTEGER&&(K===n.UNSIGNED_BYTE&&(H=n.RG8UI),K===n.UNSIGNED_SHORT&&(H=n.RG16UI),K===n.UNSIGNED_INT&&(H=n.RG32UI),K===n.BYTE&&(H=n.RG8I),K===n.SHORT&&(H=n.RG16I),K===n.INT&&(H=n.RG32I)),A===n.RGB_INTEGER&&(K===n.UNSIGNED_BYTE&&(H=n.RGB8UI),K===n.UNSIGNED_SHORT&&(H=n.RGB16UI),K===n.UNSIGNED_INT&&(H=n.RGB32UI),K===n.BYTE&&(H=n.RGB8I),K===n.SHORT&&(H=n.RGB16I),K===n.INT&&(H=n.RGB32I)),A===n.RGBA_INTEGER&&(K===n.UNSIGNED_BYTE&&(H=n.RGBA8UI),K===n.UNSIGNED_SHORT&&(H=n.RGBA16UI),K===n.UNSIGNED_INT&&(H=n.RGBA32UI),K===n.BYTE&&(H=n.RGBA8I),K===n.SHORT&&(H=n.RGBA16I),K===n.INT&&(H=n.RGBA32I)),A===n.RGB&&(K===n.UNSIGNED_INT_5_9_9_9_REV&&(H=n.RGB9_E5),K===n.UNSIGNED_INT_10F_11F_11F_REV&&(H=n.R11F_G11F_B10F)),A===n.RGBA){let Oe=pe?Za:St.getTransfer(te);K===n.FLOAT&&(H=n.RGBA32F),K===n.HALF_FLOAT&&(H=n.RGBA16F),K===n.UNSIGNED_BYTE&&(H=Oe===Nt?n.SRGB8_ALPHA8:n.RGBA8),K===n.UNSIGNED_SHORT_4_4_4_4&&(H=n.RGBA4),K===n.UNSIGNED_SHORT_5_5_5_1&&(H=n.RGB5_A1)}return(H===n.R16F||H===n.R32F||H===n.RG16F||H===n.RG32F||H===n.RGBA16F||H===n.RGBA32F)&&e.get("EXT_color_buffer_float"),H}function y(F,A){let K;return F?A===null||A===rr||A===Qo?K=n.DEPTH24_STENCIL8:A===wi?K=n.DEPTH32F_STENCIL8:A===$o&&(K=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===rr||A===Qo?K=n.DEPTH_COMPONENT24:A===wi?K=n.DEPTH_COMPONENT32F:A===$o&&(K=n.DEPTH_COMPONENT16),K}function S(F,A){return g(F)===!0||F.isFramebufferTexture&&F.minFilter!==wn&&F.minFilter!==Tn?Math.log2(Math.max(A.width,A.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?A.mipmaps.length:1}function w(F){let A=F.target;A.removeEventListener("dispose",w),T(A),A.isVideoTexture&&h.delete(A)}function E(F){let A=F.target;A.removeEventListener("dispose",E),M(A)}function T(F){let A=i.get(F);if(A.__webglInit===void 0)return;let K=F.source,te=f.get(K);if(te){let pe=te[A.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&b(F),Object.keys(te).length===0&&f.delete(K)}i.remove(F)}function b(F){let A=i.get(F);n.deleteTexture(A.__webglTexture);let K=F.source,te=f.get(K);delete te[A.__cacheKey],o.memory.textures--}function M(F){let A=i.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),i.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(A.__webglFramebuffer[te]))for(let pe=0;pe<A.__webglFramebuffer[te].length;pe++)n.deleteFramebuffer(A.__webglFramebuffer[te][pe]);else n.deleteFramebuffer(A.__webglFramebuffer[te]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[te])}else{if(Array.isArray(A.__webglFramebuffer))for(let te=0;te<A.__webglFramebuffer.length;te++)n.deleteFramebuffer(A.__webglFramebuffer[te]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let te=0;te<A.__webglColorRenderbuffer.length;te++)A.__webglColorRenderbuffer[te]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[te]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let K=F.textures;for(let te=0,pe=K.length;te<pe;te++){let H=i.get(K[te]);H.__webglTexture&&(n.deleteTexture(H.__webglTexture),o.memory.textures--),i.remove(K[te])}i.remove(F)}let C=0;function N(){C=0}function k(){let F=C;return F>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+s.maxTextures),C+=1,F}function V(F){let A=[];return A.push(F.wrapS),A.push(F.wrapT),A.push(F.wrapR||0),A.push(F.magFilter),A.push(F.minFilter),A.push(F.anisotropy),A.push(F.internalFormat),A.push(F.format),A.push(F.type),A.push(F.generateMipmaps),A.push(F.premultiplyAlpha),A.push(F.flipY),A.push(F.unpackAlignment),A.push(F.colorSpace),A.join()}function G(F,A){let K=i.get(F);if(F.isVideoTexture&&Ie(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&K.__version!==F.version){let te=F.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(K,F,A);return}}else F.isExternalTexture&&(K.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,K.__webglTexture,n.TEXTURE0+A)}function U(F,A){let K=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&K.__version!==F.version){$(K,F,A);return}t.bindTexture(n.TEXTURE_2D_ARRAY,K.__webglTexture,n.TEXTURE0+A)}function W(F,A){let K=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&K.__version!==F.version){$(K,F,A);return}t.bindTexture(n.TEXTURE_3D,K.__webglTexture,n.TEXTURE0+A)}function B(F,A){let K=i.get(F);if(F.version>0&&K.__version!==F.version){j(K,F,A);return}t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture,n.TEXTURE0+A)}let J={[es]:n.REPEAT,[$i]:n.CLAMP_TO_EDGE,[Bo]:n.MIRRORED_REPEAT},q={[wn]:n.NEAREST,[wh]:n.NEAREST_MIPMAP_NEAREST,[Zr]:n.NEAREST_MIPMAP_LINEAR,[Tn]:n.LINEAR,[Jo]:n.LINEAR_MIPMAP_NEAREST,[ki]:n.LINEAR_MIPMAP_LINEAR},ee={[L0]:n.NEVER,[B0]:n.ALWAYS,[D0]:n.LESS,[xd]:n.LEQUAL,[N0]:n.EQUAL,[O0]:n.GEQUAL,[U0]:n.GREATER,[F0]:n.NOTEQUAL};function Ee(F,A){if(A.type===wi&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Tn||A.magFilter===Jo||A.magFilter===Zr||A.magFilter===ki||A.minFilter===Tn||A.minFilter===Jo||A.minFilter===Zr||A.minFilter===ki)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(F,n.TEXTURE_WRAP_S,J[A.wrapS]),n.texParameteri(F,n.TEXTURE_WRAP_T,J[A.wrapT]),(F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY)&&n.texParameteri(F,n.TEXTURE_WRAP_R,J[A.wrapR]),n.texParameteri(F,n.TEXTURE_MAG_FILTER,q[A.magFilter]),n.texParameteri(F,n.TEXTURE_MIN_FILTER,q[A.minFilter]),A.compareFunction&&(n.texParameteri(F,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(F,n.TEXTURE_COMPARE_FUNC,ee[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===wn||A.minFilter!==Zr&&A.minFilter!==ki||A.type===wi&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");n.texParameterf(F,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function Me(F,A){let K=!1;F.__webglInit===void 0&&(F.__webglInit=!0,A.addEventListener("dispose",w));let te=A.source,pe=f.get(te);pe===void 0&&(pe={},f.set(te,pe));let H=V(A);if(H!==F.__cacheKey){pe[H]===void 0&&(pe[H]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,K=!0),pe[H].usedTimes++;let Oe=pe[F.__cacheKey];Oe!==void 0&&(pe[F.__cacheKey].usedTimes--,Oe.usedTimes===0&&b(A)),F.__cacheKey=H,F.__webglTexture=pe[H].texture}return K}function xe(F,A,K){return Math.floor(Math.floor(F/K)/A)}function Ce(F,A,K,te){let H=F.updateRanges;if(H.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,K,te,A.data);else{H.sort((me,Fe)=>me.start-Fe.start);let Oe=0;for(let me=1;me<H.length;me++){let Fe=H[Oe],Pe=H[me],ue=Fe.start+Fe.count,Re=xe(Pe.start,A.width,4),je=xe(Fe.start,A.width,4);Pe.start<=ue+1&&Re===je&&xe(Pe.start+Pe.count-1,A.width,4)===Re?Fe.count=Math.max(Fe.count,Pe.start+Pe.count-Fe.start):(++Oe,H[Oe]=Pe)}H.length=Oe+1;let se=n.getParameter(n.UNPACK_ROW_LENGTH),Le=n.getParameter(n.UNPACK_SKIP_PIXELS),Ue=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let me=0,Fe=H.length;me<Fe;me++){let Pe=H[me],ue=Math.floor(Pe.start/4),Re=Math.ceil(Pe.count/4),je=ue%A.width,z=Math.floor(ue/A.width),we=Re,De=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,je),n.pixelStorei(n.UNPACK_SKIP_ROWS,z),t.texSubImage2D(n.TEXTURE_2D,0,je,z,we,De,K,te,A.data)}F.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,se),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Le),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ue)}}function $(F,A,K){let te=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(te=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(te=n.TEXTURE_3D);let pe=Me(F,A),H=A.source;t.bindTexture(te,F.__webglTexture,n.TEXTURE0+K);let Oe=i.get(H);if(H.version!==Oe.__version||pe===!0){t.activeTexture(n.TEXTURE0+K);let se=St.getPrimaries(St.workingColorSpace),Le=A.colorSpace===Ds?null:St.getPrimaries(A.colorSpace),Ue=A.colorSpace===Ds||se===Le?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);let me=x(A.image,!1,s.maxTextureSize);me=rt(A,me);let Fe=r.convert(A.format,A.colorSpace),Pe=r.convert(A.type),ue=v(A.internalFormat,Fe,Pe,A.colorSpace,A.isVideoTexture);Ee(te,A);let Re,je=A.mipmaps,z=A.isVideoTexture!==!0,we=Oe.__version===void 0||pe===!0,De=H.dataReady,Ye=S(A,me);if(A.isDepthTexture)ue=y(A.format===ea,A.type),we&&(z?t.texStorage2D(n.TEXTURE_2D,1,ue,me.width,me.height):t.texImage2D(n.TEXTURE_2D,0,ue,me.width,me.height,0,Fe,Pe,null));else if(A.isDataTexture)if(je.length>0){z&&we&&t.texStorage2D(n.TEXTURE_2D,Ye,ue,je[0].width,je[0].height);for(let ge=0,fe=je.length;ge<fe;ge++)Re=je[ge],z?De&&t.texSubImage2D(n.TEXTURE_2D,ge,0,0,Re.width,Re.height,Fe,Pe,Re.data):t.texImage2D(n.TEXTURE_2D,ge,ue,Re.width,Re.height,0,Fe,Pe,Re.data);A.generateMipmaps=!1}else z?(we&&t.texStorage2D(n.TEXTURE_2D,Ye,ue,me.width,me.height),De&&Ce(A,me,Fe,Pe)):t.texImage2D(n.TEXTURE_2D,0,ue,me.width,me.height,0,Fe,Pe,me.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){z&&we&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ye,ue,je[0].width,je[0].height,me.depth);for(let ge=0,fe=je.length;ge<fe;ge++)if(Re=je[ge],A.format!==ui)if(Fe!==null)if(z){if(De)if(A.layerUpdates.size>0){let Ve=Td(Re.width,Re.height,A.format,A.type);for(let nt of A.layerUpdates){let wt=Re.data.subarray(nt*Ve/Re.data.BYTES_PER_ELEMENT,(nt+1)*Ve/Re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ge,0,0,nt,Re.width,Re.height,1,Fe,wt)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ge,0,0,0,Re.width,Re.height,me.depth,Fe,Re.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ge,ue,Re.width,Re.height,me.depth,0,Re.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?De&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ge,0,0,0,Re.width,Re.height,me.depth,Fe,Pe,Re.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ge,ue,Re.width,Re.height,me.depth,0,Fe,Pe,Re.data)}else{z&&we&&t.texStorage2D(n.TEXTURE_2D,Ye,ue,je[0].width,je[0].height);for(let ge=0,fe=je.length;ge<fe;ge++)Re=je[ge],A.format!==ui?Fe!==null?z?De&&t.compressedTexSubImage2D(n.TEXTURE_2D,ge,0,0,Re.width,Re.height,Fe,Re.data):t.compressedTexImage2D(n.TEXTURE_2D,ge,ue,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?De&&t.texSubImage2D(n.TEXTURE_2D,ge,0,0,Re.width,Re.height,Fe,Pe,Re.data):t.texImage2D(n.TEXTURE_2D,ge,ue,Re.width,Re.height,0,Fe,Pe,Re.data)}else if(A.isDataArrayTexture)if(z){if(we&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ye,ue,me.width,me.height,me.depth),De)if(A.layerUpdates.size>0){let ge=Td(me.width,me.height,A.format,A.type);for(let fe of A.layerUpdates){let Ve=me.data.subarray(fe*ge/me.data.BYTES_PER_ELEMENT,(fe+1)*ge/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,fe,me.width,me.height,1,Fe,Pe,Ve)}A.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,Fe,Pe,me.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ue,me.width,me.height,me.depth,0,Fe,Pe,me.data);else if(A.isData3DTexture)z?(we&&t.texStorage3D(n.TEXTURE_3D,Ye,ue,me.width,me.height,me.depth),De&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,Fe,Pe,me.data)):t.texImage3D(n.TEXTURE_3D,0,ue,me.width,me.height,me.depth,0,Fe,Pe,me.data);else if(A.isFramebufferTexture){if(we)if(z)t.texStorage2D(n.TEXTURE_2D,Ye,ue,me.width,me.height);else{let ge=me.width,fe=me.height;for(let Ve=0;Ve<Ye;Ve++)t.texImage2D(n.TEXTURE_2D,Ve,ue,ge,fe,0,Fe,Pe,null),ge>>=1,fe>>=1}}else if(je.length>0){if(z&&we){let ge=tt(je[0]);t.texStorage2D(n.TEXTURE_2D,Ye,ue,ge.width,ge.height)}for(let ge=0,fe=je.length;ge<fe;ge++)Re=je[ge],z?De&&t.texSubImage2D(n.TEXTURE_2D,ge,0,0,Fe,Pe,Re):t.texImage2D(n.TEXTURE_2D,ge,ue,Fe,Pe,Re);A.generateMipmaps=!1}else if(z){if(we){let ge=tt(me);t.texStorage2D(n.TEXTURE_2D,Ye,ue,ge.width,ge.height)}De&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Fe,Pe,me)}else t.texImage2D(n.TEXTURE_2D,0,ue,Fe,Pe,me);g(A)&&m(te),Oe.__version=H.version,A.onUpdate&&A.onUpdate(A)}F.__version=A.version}function j(F,A,K){if(A.image.length!==6)return;let te=Me(F,A),pe=A.source;t.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+K);let H=i.get(pe);if(pe.version!==H.__version||te===!0){t.activeTexture(n.TEXTURE0+K);let Oe=St.getPrimaries(St.workingColorSpace),se=A.colorSpace===Ds?null:St.getPrimaries(A.colorSpace),Le=A.colorSpace===Ds||Oe===se?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let Ue=A.isCompressedTexture||A.image[0].isCompressedTexture,me=A.image[0]&&A.image[0].isDataTexture,Fe=[];for(let fe=0;fe<6;fe++)!Ue&&!me?Fe[fe]=x(A.image[fe],!0,s.maxCubemapSize):Fe[fe]=me?A.image[fe].image:A.image[fe],Fe[fe]=rt(A,Fe[fe]);let Pe=Fe[0],ue=r.convert(A.format,A.colorSpace),Re=r.convert(A.type),je=v(A.internalFormat,ue,Re,A.colorSpace),z=A.isVideoTexture!==!0,we=H.__version===void 0||te===!0,De=pe.dataReady,Ye=S(A,Pe);Ee(n.TEXTURE_CUBE_MAP,A);let ge;if(Ue){z&&we&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ye,je,Pe.width,Pe.height);for(let fe=0;fe<6;fe++){ge=Fe[fe].mipmaps;for(let Ve=0;Ve<ge.length;Ve++){let nt=ge[Ve];A.format!==ui?ue!==null?z?De&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ve,0,0,nt.width,nt.height,ue,nt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ve,je,nt.width,nt.height,0,nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?De&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ve,0,0,nt.width,nt.height,ue,Re,nt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ve,je,nt.width,nt.height,0,ue,Re,nt.data)}}}else{if(ge=A.mipmaps,z&&we){ge.length>0&&Ye++;let fe=tt(Fe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ye,je,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(me){z?De&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,Fe[fe].width,Fe[fe].height,ue,Re,Fe[fe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,je,Fe[fe].width,Fe[fe].height,0,ue,Re,Fe[fe].data);for(let Ve=0;Ve<ge.length;Ve++){let wt=ge[Ve].image[fe].image;z?De&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ve+1,0,0,wt.width,wt.height,ue,Re,wt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ve+1,je,wt.width,wt.height,0,ue,Re,wt.data)}}else{z?De&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,ue,Re,Fe[fe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,je,ue,Re,Fe[fe]);for(let Ve=0;Ve<ge.length;Ve++){let nt=ge[Ve];z?De&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ve+1,0,0,ue,Re,nt.image[fe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ve+1,je,ue,Re,nt.image[fe])}}}g(A)&&m(n.TEXTURE_CUBE_MAP),H.__version=pe.version,A.onUpdate&&A.onUpdate(A)}F.__version=A.version}function le(F,A,K,te,pe,H){let Oe=r.convert(K.format,K.colorSpace),se=r.convert(K.type),Le=v(K.internalFormat,Oe,se,K.colorSpace),Ue=i.get(A),me=i.get(K);if(me.__renderTarget=A,!Ue.__hasExternalTextures){let Fe=Math.max(1,A.width>>H),Pe=Math.max(1,A.height>>H);pe===n.TEXTURE_3D||pe===n.TEXTURE_2D_ARRAY?t.texImage3D(pe,H,Le,Fe,Pe,A.depth,0,Oe,se,null):t.texImage2D(pe,H,Le,Fe,Pe,0,Oe,se,null)}t.bindFramebuffer(n.FRAMEBUFFER,F),Se(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,te,pe,me.__webglTexture,0,be(A)):(pe===n.TEXTURE_2D||pe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,te,pe,me.__webglTexture,H),t.bindFramebuffer(n.FRAMEBUFFER,null)}function de(F,A,K){if(n.bindRenderbuffer(n.RENDERBUFFER,F),A.depthBuffer){let te=A.depthTexture,pe=te&&te.isDepthTexture?te.type:null,H=y(A.stencilBuffer,pe),Oe=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=be(A);Se(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,se,H,A.width,A.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,se,H,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,H,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Oe,n.RENDERBUFFER,F)}else{let te=A.textures;for(let pe=0;pe<te.length;pe++){let H=te[pe],Oe=r.convert(H.format,H.colorSpace),se=r.convert(H.type),Le=v(H.internalFormat,Oe,se,H.colorSpace),Ue=be(A);K&&Se(A)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ue,Le,A.width,A.height):Se(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ue,Le,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Le,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ye(F,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,F),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let te=i.get(A.depthTexture);te.__renderTarget=A,(!te.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),G(A.depthTexture,0);let pe=te.__webglTexture,H=be(A);if(A.depthTexture.format===ko)Se(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,pe,0,H):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,pe,0);else if(A.depthTexture.format===ea)Se(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,pe,0,H):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,pe,0);else throw new Error("Unknown depthTexture format")}function ce(F){let A=i.get(F),K=F.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==F.depthTexture){let te=F.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),te){let pe=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,te.removeEventListener("dispose",pe)};te.addEventListener("dispose",pe),A.__depthDisposeCallback=pe}A.__boundDepthTexture=te}if(F.depthTexture&&!A.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");let te=F.texture.mipmaps;te&&te.length>0?ye(A.__webglFramebuffer[0],F):ye(A.__webglFramebuffer,F)}else if(K){A.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[te]),A.__webglDepthbuffer[te]===void 0)A.__webglDepthbuffer[te]=n.createRenderbuffer(),de(A.__webglDepthbuffer[te],F,!1);else{let pe=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,H=A.__webglDepthbuffer[te];n.bindRenderbuffer(n.RENDERBUFFER,H),n.framebufferRenderbuffer(n.FRAMEBUFFER,pe,n.RENDERBUFFER,H)}}else{let te=F.texture.mipmaps;if(te&&te.length>0?t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),de(A.__webglDepthbuffer,F,!1);else{let pe=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,H=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,H),n.framebufferRenderbuffer(n.FRAMEBUFFER,pe,n.RENDERBUFFER,H)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ne(F,A,K){let te=i.get(F);A!==void 0&&le(te.__webglFramebuffer,F,F.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),K!==void 0&&ce(F)}function O(F){let A=F.texture,K=i.get(F),te=i.get(A);F.addEventListener("dispose",E);let pe=F.textures,H=F.isWebGLCubeRenderTarget===!0,Oe=pe.length>1;if(Oe||(te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture()),te.__version=A.version,o.memory.textures++),H){K.__webglFramebuffer=[];for(let se=0;se<6;se++)if(A.mipmaps&&A.mipmaps.length>0){K.__webglFramebuffer[se]=[];for(let Le=0;Le<A.mipmaps.length;Le++)K.__webglFramebuffer[se][Le]=n.createFramebuffer()}else K.__webglFramebuffer[se]=n.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){K.__webglFramebuffer=[];for(let se=0;se<A.mipmaps.length;se++)K.__webglFramebuffer[se]=n.createFramebuffer()}else K.__webglFramebuffer=n.createFramebuffer();if(Oe)for(let se=0,Le=pe.length;se<Le;se++){let Ue=i.get(pe[se]);Ue.__webglTexture===void 0&&(Ue.__webglTexture=n.createTexture(),o.memory.textures++)}if(F.samples>0&&Se(F)===!1){K.__webglMultisampledFramebuffer=n.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let se=0;se<pe.length;se++){let Le=pe[se];K.__webglColorRenderbuffer[se]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,K.__webglColorRenderbuffer[se]);let Ue=r.convert(Le.format,Le.colorSpace),me=r.convert(Le.type),Fe=v(Le.internalFormat,Ue,me,Le.colorSpace,F.isXRRenderTarget===!0),Pe=be(F);n.renderbufferStorageMultisample(n.RENDERBUFFER,Pe,Fe,F.width,F.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.RENDERBUFFER,K.__webglColorRenderbuffer[se])}n.bindRenderbuffer(n.RENDERBUFFER,null),F.depthBuffer&&(K.__webglDepthRenderbuffer=n.createRenderbuffer(),de(K.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(H){t.bindTexture(n.TEXTURE_CUBE_MAP,te.__webglTexture),Ee(n.TEXTURE_CUBE_MAP,A);for(let se=0;se<6;se++)if(A.mipmaps&&A.mipmaps.length>0)for(let Le=0;Le<A.mipmaps.length;Le++)le(K.__webglFramebuffer[se][Le],F,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Le);else le(K.__webglFramebuffer[se],F,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);g(A)&&m(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Oe){for(let se=0,Le=pe.length;se<Le;se++){let Ue=pe[se],me=i.get(Ue),Fe=n.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(Fe=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Fe,me.__webglTexture),Ee(Fe,Ue),le(K.__webglFramebuffer,F,Ue,n.COLOR_ATTACHMENT0+se,Fe,0),g(Ue)&&m(Fe)}t.unbindTexture()}else{let se=n.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(se=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(se,te.__webglTexture),Ee(se,A),A.mipmaps&&A.mipmaps.length>0)for(let Le=0;Le<A.mipmaps.length;Le++)le(K.__webglFramebuffer[Le],F,A,n.COLOR_ATTACHMENT0,se,Le);else le(K.__webglFramebuffer,F,A,n.COLOR_ATTACHMENT0,se,0);g(A)&&m(se),t.unbindTexture()}F.depthBuffer&&ce(F)}function ie(F){let A=F.textures;for(let K=0,te=A.length;K<te;K++){let pe=A[K];if(g(pe)){let H=_(F),Oe=i.get(pe).__webglTexture;t.bindTexture(H,Oe),m(H),t.unbindTexture()}}}let he=[],re=[];function ae(F){if(F.samples>0){if(Se(F)===!1){let A=F.textures,K=F.width,te=F.height,pe=n.COLOR_BUFFER_BIT,H=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Oe=i.get(F),se=A.length>1;if(se)for(let Ue=0;Ue<A.length;Ue++)t.bindFramebuffer(n.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Oe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer);let Le=F.texture.mipmaps;Le&&Le.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let Ue=0;Ue<A.length;Ue++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(pe|=n.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(pe|=n.STENCIL_BUFFER_BIT)),se){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Oe.__webglColorRenderbuffer[Ue]);let me=i.get(A[Ue]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,me,0)}n.blitFramebuffer(0,0,K,te,0,0,K,te,pe,n.NEAREST),l===!0&&(he.length=0,re.length=0,he.push(n.COLOR_ATTACHMENT0+Ue),F.depthBuffer&&F.resolveDepthBuffer===!1&&(he.push(H),re.push(H),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,re)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,he))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),se)for(let Ue=0;Ue<A.length;Ue++){t.bindFramebuffer(n.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.RENDERBUFFER,Oe.__webglColorRenderbuffer[Ue]);let me=i.get(A[Ue]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Oe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.TEXTURE_2D,me,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&l){let A=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function be(F){return Math.min(s.maxSamples,F.samples)}function Se(F){let A=i.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ie(F){let A=o.render.frame;h.get(F)!==A&&(h.set(F,A),F.update())}function rt(F,A){let K=F.colorSpace,te=F.format,pe=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||K!==An&&K!==Ds&&(St.getTransfer(K)===Nt?(te!==ui||pe!==hi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),A}function tt(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=N,this.setTexture2D=G,this.setTexture2DArray=U,this.setTexture3D=W,this.setTextureCube=B,this.rebindTextures=Ne,this.setupRenderTarget=O,this.updateRenderTargetMipmap=ie,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=ce,this.setupFrameBufferTexture=le,this.useMultisampledRTT=Se}function Nb(n,e){function t(i,s=Ds){let r,o=St.getTransfer(s);if(i===hi)return n.UNSIGNED_BYTE;if(i===Ah)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Eh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ud)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===fd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ld)return n.BYTE;if(i===hd)return n.SHORT;if(i===$o)return n.UNSIGNED_SHORT;if(i===Th)return n.INT;if(i===rr)return n.UNSIGNED_INT;if(i===wi)return n.FLOAT;if(i===or)return n.HALF_FLOAT;if(i===dd)return n.ALPHA;if(i===pd)return n.RGB;if(i===ui)return n.RGBA;if(i===ko)return n.DEPTH_COMPONENT;if(i===ea)return n.DEPTH_STENCIL;if(i===ta)return n.RED;if(i===Rh)return n.RED_INTEGER;if(i===md)return n.RG;if(i===Ch)return n.RG_INTEGER;if(i===Ih)return n.RGBA_INTEGER;if(i===Lc||i===Dc||i===Nc||i===Uc)if(o===Nt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Lc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Dc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Nc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Uc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Lc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Dc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Nc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Uc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ph||i===Lh||i===Dh||i===Nh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ph)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Lh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Dh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Nh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Uh||i===Fh||i===Oh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Uh||i===Fh)return o===Nt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Oh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Bh||i===kh||i===zh||i===Vh||i===Hh||i===Gh||i===Wh||i===Xh||i===qh||i===Yh||i===Kh||i===Zh||i===jh||i===Jh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Bh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===kh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===zh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Vh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Hh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Gh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Wh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Xh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===qh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Yh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Kh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Zh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===jh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Jh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===$h||i===Qh||i===eu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===$h)return o===Nt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Qh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===eu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===tu||i===nu||i===iu||i===su)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===tu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===nu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===iu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===su)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Qo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Ub=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Fb=`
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

}`,Bd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new cc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new En({vertexShader:Ub,fragmentShader:Fb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ft(new li(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},kd=class extends ws{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,x=typeof XRWebGLBinding<"u",g=new Bd,m={},_=t.getContextAttributes(),v=null,y=null,S=[],w=[],E=new ve,T=null,b=new Vt;b.viewport=new lt;let M=new Vt;M.viewport=new lt;let C=[b,M],N=new dh,k=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let j=S[$];return j===void 0&&(j=new Go,S[$]=j),j.getTargetRaySpace()},this.getControllerGrip=function($){let j=S[$];return j===void 0&&(j=new Go,S[$]=j),j.getGripSpace()},this.getHand=function($){let j=S[$];return j===void 0&&(j=new Go,S[$]=j),j.getHandSpace()};function G($){let j=w.indexOf($.inputSource);if(j===-1)return;let le=S[j];le!==void 0&&(le.update($.inputSource,$.frame,c||o),le.dispatchEvent({type:$.type,data:$.inputSource}))}function U(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",W);for(let $=0;$<S.length;$++){let j=w[$];j!==null&&(w[$]=null,S[$].disconnect(j))}k=null,V=null,g.reset();for(let $ in m)delete m[$];e.setRenderTarget(v),d=null,f=null,u=null,s=null,y=null,Ce.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",U),s.addEventListener("inputsourceschange",W),_.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,de=null,ye=null;_.depth&&(ye=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=_.stencil?ea:ko,de=_.stencil?Qo:rr);let ce={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(ce),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Yn(f.textureWidth,f.textureHeight,{format:ui,type:hi,depthTexture:new ac(f.textureWidth,f.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let le={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,le),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Yn(d.framebufferWidth,d.framebufferHeight,{format:ui,type:hi,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ce.setContext(s),Ce.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function W($){for(let j=0;j<$.removed.length;j++){let le=$.removed[j],de=w.indexOf(le);de>=0&&(w[de]=null,S[de].disconnect(le))}for(let j=0;j<$.added.length;j++){let le=$.added[j],de=w.indexOf(le);if(de===-1){for(let ce=0;ce<S.length;ce++)if(ce>=w.length){w.push(le),de=ce;break}else if(w[ce]===null){w[ce]=le,de=ce;break}if(de===-1)break}let ye=S[de];ye&&ye.connect(le)}}let B=new D,J=new D;function q($,j,le){B.setFromMatrixPosition(j.matrixWorld),J.setFromMatrixPosition(le.matrixWorld);let de=B.distanceTo(J),ye=j.projectionMatrix.elements,ce=le.projectionMatrix.elements,Ne=ye[14]/(ye[10]-1),O=ye[14]/(ye[10]+1),ie=(ye[9]+1)/ye[5],he=(ye[9]-1)/ye[5],re=(ye[8]-1)/ye[0],ae=(ce[8]+1)/ce[0],be=Ne*re,Se=Ne*ae,Ie=de/(-re+ae),rt=Ie*-re;if(j.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(rt),$.translateZ(Ie),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),ye[10]===-1)$.projectionMatrix.copy(j.projectionMatrix),$.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let tt=Ne+Ie,F=O+Ie,A=be-rt,K=Se+(de-rt),te=ie*O/F*tt,pe=he*O/F*tt;$.projectionMatrix.makePerspective(A,K,te,pe,tt,F),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function ee($,j){j===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(j.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let j=$.near,le=$.far;g.texture!==null&&(g.depthNear>0&&(j=g.depthNear),g.depthFar>0&&(le=g.depthFar)),N.near=M.near=b.near=j,N.far=M.far=b.far=le,(k!==N.near||V!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),k=N.near,V=N.far),N.layers.mask=$.layers.mask|6,b.layers.mask=N.layers.mask&3,M.layers.mask=N.layers.mask&5;let de=$.parent,ye=N.cameras;ee(N,de);for(let ce=0;ce<ye.length;ce++)ee(ye[ce],de);ye.length===2?q(N,b,M):N.projectionMatrix.copy(b.projectionMatrix),Ee($,N,de)};function Ee($,j,le){le===null?$.matrix.copy(j.matrixWorld):($.matrix.copy(le.matrixWorld),$.matrix.invert(),$.matrix.multiply(j.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(j.projectionMatrix),$.projectionMatrixInverse.copy(j.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Ir*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function($){return m[$]};let Me=null;function xe($,j){if(h=j.getViewerPose(c||o),p=j,h!==null){let le=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let de=!1;le.length!==N.cameras.length&&(N.cameras.length=0,de=!0);for(let O=0;O<le.length;O++){let ie=le[O],he=null;if(d!==null)he=d.getViewport(ie);else{let ae=u.getViewSubImage(f,ie);he=ae.viewport,O===0&&(e.setRenderTargetTextures(y,ae.colorTexture,ae.depthStencilTexture),e.setRenderTarget(y))}let re=C[O];re===void 0&&(re=new Vt,re.layers.enable(O),re.viewport=new lt,C[O]=re),re.matrix.fromArray(ie.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(ie.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(he.x,he.y,he.width,he.height),O===0&&(N.matrix.copy(re.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),de===!0&&N.cameras.push(re)}let ye=s.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let O=u.getDepthInformation(le[0]);O&&O.isValid&&O.texture&&g.init(O,s.renderState)}if(ye&&ye.includes("camera-access")&&x){e.state.unbindTexture(),u=i.getBinding();for(let O=0;O<le.length;O++){let ie=le[O].camera;if(ie){let he=m[ie];he||(he=new cc,m[ie]=he);let re=u.getCameraImage(ie);he.sourceTexture=re}}}}for(let le=0;le<S.length;le++){let de=w[le],ye=S[le];de!==null&&ye!==void 0&&ye.update(de,j,c||o)}Me&&Me($,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),p=null}let Ce=new yg;Ce.setAnimationLoop(xe),this.setAnimationLoop=function($){Me=$},this.dispose=function(){}}},$r=new Kn,Ob=new at;function Bb(n,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Md(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,_,v,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,_,v):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Rn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Rn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=e.get(m),v=_.envMap,y=_.envMapRotation;v&&(g.envMap.value=v,$r.copy(y),$r.x*=-1,$r.y*=-1,$r.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&($r.y*=-1,$r.z*=-1),g.envMapRotation.value.setFromMatrix4(Ob.makeRotationFromEuler($r)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,_,v){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=v*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,_){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Rn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let _=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function kb(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,v){let y=v.program;i.uniformBlockBinding(_,y)}function c(_,v){let y=s[_.id];y===void 0&&(p(_),y=h(_),s[_.id]=y,_.addEventListener("dispose",g));let S=v.program;i.updateUBOMapping(_,S);let w=e.render.frame;r[_.id]!==w&&(f(_),r[_.id]=w)}function h(_){let v=u();_.__bindingPointIndex=v;let y=n.createBuffer(),S=_.__size,w=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,S,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,y),y}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let v=s[_.id],y=_.uniforms,S=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let w=0,E=y.length;w<E;w++){let T=Array.isArray(y[w])?y[w]:[y[w]];for(let b=0,M=T.length;b<M;b++){let C=T[b];if(d(C,w,b,S)===!0){let N=C.__offset,k=Array.isArray(C.value)?C.value:[C.value],V=0;for(let G=0;G<k.length;G++){let U=k[G],W=x(U);typeof U=="number"||typeof U=="boolean"?(C.__data[0]=U,n.bufferSubData(n.UNIFORM_BUFFER,N+V,C.__data)):U.isMatrix3?(C.__data[0]=U.elements[0],C.__data[1]=U.elements[1],C.__data[2]=U.elements[2],C.__data[3]=0,C.__data[4]=U.elements[3],C.__data[5]=U.elements[4],C.__data[6]=U.elements[5],C.__data[7]=0,C.__data[8]=U.elements[6],C.__data[9]=U.elements[7],C.__data[10]=U.elements[8],C.__data[11]=0):(U.toArray(C.__data,V),V+=W.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(_,v,y,S){let w=_.value,E=v+"_"+y;if(S[E]===void 0)return typeof w=="number"||typeof w=="boolean"?S[E]=w:S[E]=w.clone(),!0;{let T=S[E];if(typeof w=="number"||typeof w=="boolean"){if(T!==w)return S[E]=w,!0}else if(T.equals(w)===!1)return T.copy(w),!0}return!1}function p(_){let v=_.uniforms,y=0,S=16;for(let E=0,T=v.length;E<T;E++){let b=Array.isArray(v[E])?v[E]:[v[E]];for(let M=0,C=b.length;M<C;M++){let N=b[M],k=Array.isArray(N.value)?N.value:[N.value];for(let V=0,G=k.length;V<G;V++){let U=k[V],W=x(U),B=y%S,J=B%W.boundary,q=B+J;y+=J,q!==0&&S-q<W.storage&&(y+=S-q),N.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=y,y+=W.storage}}}let w=y%S;return w>0&&(y+=S-w),_.__size=y,_.__cache={},this}function x(_){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),v}function g(_){let v=_.target;v.removeEventListener("dispose",g);let y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(let _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var hu=class{constructor(e={}){let{canvas:t=k0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,_=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ls,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,S=!1;this._outputColorSpace=Xt;let w=0,E=0,T=null,b=-1,M=null,C=new lt,N=new lt,k=null,V=new He(0),G=0,U=t.width,W=t.height,B=1,J=null,q=null,ee=new lt(0,0,U,W),Ee=new lt(0,0,U,W),Me=!1,xe=new nr,Ce=!1,$=!1,j=new at,le=new D,de=new lt,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ce=!1;function Ne(){return T===null?B:1}let O=i;function ie(P,X){return t.getContext(P,X)}try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",De,!1),t.addEventListener("webglcontextrestored",Ye,!1),t.addEventListener("webglcontextcreationerror",ge,!1),O===null){let X="webgl2";if(O=ie(X,P),O===null)throw ie(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let he,re,ae,be,Se,Ie,rt,tt,F,A,K,te,pe,H,Oe,se,Le,Ue,me,Fe,Pe,ue,Re,je;function z(){he=new iM(O),he.init(),ue=new Nb(O,he),re=new j2(O,he,e,ue),ae=new Lb(O,he),re.reversedDepthBuffer&&f&&ae.buffers.depth.setReversed(!0),be=new oM(O),Se=new vb,Ie=new Db(O,he,ae,Se,re,ue,be),rt=new $2(y),tt=new nM(y),F=new fv(O),Re=new K2(O,F),A=new sM(O,F,be,Re),K=new cM(O,A,F,be),me=new aM(O,re,Ie),se=new J2(Se),te=new yb(y,rt,tt,he,re,Re,se),pe=new Bb(y,Se),H=new Mb,Oe=new Eb(he),Ue=new Y2(y,rt,tt,ae,K,d,l),Le=new Ib(y,K,re),je=new kb(O,be,re,ae),Fe=new Z2(O,he,be),Pe=new rM(O,he,be),be.programs=te.programs,y.capabilities=re,y.extensions=he,y.properties=Se,y.renderLists=H,y.shadowMap=Le,y.state=ae,y.info=be}z();let we=new kd(y,O);this.xr=we,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let P=he.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=he.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(P){P!==void 0&&(B=P,this.setSize(U,W,!1))},this.getSize=function(P){return P.set(U,W)},this.setSize=function(P,X,Q=!0){if(we.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=P,W=X,t.width=Math.floor(P*B),t.height=Math.floor(X*B),Q===!0&&(t.style.width=P+"px",t.style.height=X+"px"),this.setViewport(0,0,P,X)},this.getDrawingBufferSize=function(P){return P.set(U*B,W*B).floor()},this.setDrawingBufferSize=function(P,X,Q){U=P,W=X,B=Q,t.width=Math.floor(P*Q),t.height=Math.floor(X*Q),this.setViewport(0,0,P,X)},this.getCurrentViewport=function(P){return P.copy(C)},this.getViewport=function(P){return P.copy(ee)},this.setViewport=function(P,X,Q,ne){P.isVector4?ee.set(P.x,P.y,P.z,P.w):ee.set(P,X,Q,ne),ae.viewport(C.copy(ee).multiplyScalar(B).round())},this.getScissor=function(P){return P.copy(Ee)},this.setScissor=function(P,X,Q,ne){P.isVector4?Ee.set(P.x,P.y,P.z,P.w):Ee.set(P,X,Q,ne),ae.scissor(N.copy(Ee).multiplyScalar(B).round())},this.getScissorTest=function(){return Me},this.setScissorTest=function(P){ae.setScissorTest(Me=P)},this.setOpaqueSort=function(P){J=P},this.setTransparentSort=function(P){q=P},this.getClearColor=function(P){return P.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor(...arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha(...arguments)},this.clear=function(P=!0,X=!0,Q=!0){let ne=0;if(P){let Y=!1;if(T!==null){let Te=T.texture.format;Y=Te===Ih||Te===Ch||Te===Rh}if(Y){let Te=T.texture.type,ze=Te===hi||Te===rr||Te===$o||Te===Qo||Te===Ah||Te===Eh,Ze=Ue.getClearColor(),qe=Ue.getClearAlpha(),Qe=Ze.r,et=Ze.g,Je=Ze.b;ze?(p[0]=Qe,p[1]=et,p[2]=Je,p[3]=qe,O.clearBufferuiv(O.COLOR,0,p)):(x[0]=Qe,x[1]=et,x[2]=Je,x[3]=qe,O.clearBufferiv(O.COLOR,0,x))}else ne|=O.COLOR_BUFFER_BIT}X&&(ne|=O.DEPTH_BUFFER_BIT),Q&&(ne|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),Ue.dispose(),H.dispose(),Oe.dispose(),Se.dispose(),rt.dispose(),tt.dispose(),K.dispose(),Re.dispose(),je.dispose(),te.dispose(),we.dispose(),we.removeEventListener("sessionstart",an),we.removeEventListener("sessionend",ti),_n.stop()};function De(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Ye(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let P=be.autoReset,X=Le.enabled,Q=Le.autoUpdate,ne=Le.needsUpdate,Y=Le.type;z(),be.autoReset=P,Le.enabled=X,Le.autoUpdate=Q,Le.needsUpdate=ne,Le.type=Y}function ge(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function fe(P){let X=P.target;X.removeEventListener("dispose",fe),Ve(X)}function Ve(P){nt(P),Se.remove(P)}function nt(P){let X=Se.get(P).programs;X!==void 0&&(X.forEach(function(Q){te.releaseProgram(Q)}),P.isShaderMaterial&&te.releaseShaderCache(P))}this.renderBufferDirect=function(P,X,Q,ne,Y,Te){X===null&&(X=ye);let ze=Y.isMesh&&Y.matrixWorld.determinant()<0,Ze=go(P,X,Q,ne,Y);ae.setMaterial(ne,ze);let qe=Q.index,Qe=1;if(ne.wireframe===!0){if(qe=A.getWireframeAttribute(Q),qe===void 0)return;Qe=2}let et=Q.drawRange,Je=Q.attributes.position,bt=et.start*Qe,Ft=(et.start+et.count)*Qe;Te!==null&&(bt=Math.max(bt,Te.start*Qe),Ft=Math.min(Ft,(Te.start+Te.count)*Qe)),qe!==null?(bt=Math.max(bt,0),Ft=Math.min(Ft,qe.count)):Je!=null&&(bt=Math.max(bt,0),Ft=Math.min(Ft,Je.count));let tn=Ft-bt;if(tn<0||tn===1/0)return;Re.setup(Y,ne,Ze,Q,qe);let Wt,Bt=Fe;if(qe!==null&&(Wt=F.get(qe),Bt=Pe,Bt.setIndex(Wt)),Y.isMesh)ne.wireframe===!0?(ae.setLineWidth(ne.wireframeLinewidth*Ne()),Bt.setMode(O.LINES)):Bt.setMode(O.TRIANGLES);else if(Y.isLine){let ot=ne.linewidth;ot===void 0&&(ot=1),ae.setLineWidth(ot*Ne()),Y.isLineSegments?Bt.setMode(O.LINES):Y.isLineLoop?Bt.setMode(O.LINE_LOOP):Bt.setMode(O.LINE_STRIP)}else Y.isPoints?Bt.setMode(O.POINTS):Y.isSprite&&Bt.setMode(O.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)Vo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Bt.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(he.get("WEBGL_multi_draw"))Bt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let ot=Y._multiDrawStarts,jt=Y._multiDrawCounts,Et=Y._multiDrawCount,ni=qe?F.get(qe).bytesPerElement:1,yo=Se.get(ne).currentProgram.getUniforms();for(let ii=0;ii<Et;ii++)yo.setValue(O,"_gl_DrawID",ii),Bt.render(ot[ii]/ni,jt[ii])}else if(Y.isInstancedMesh)Bt.renderInstances(bt,tn,Y.count);else if(Q.isInstancedBufferGeometry){let ot=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,jt=Math.min(Q.instanceCount,ot);Bt.renderInstances(bt,tn,jt)}else Bt.render(bt,tn)};function wt(P,X,Q){P.transparent===!0&&P.side===rn&&P.forceSinglePass===!1?(P.side=Rn,P.needsUpdate=!0,Ji(P,X,Q),P.side=xn,P.needsUpdate=!0,Ji(P,X,Q),P.side=rn):Ji(P,X,Q)}this.compile=function(P,X,Q=null){Q===null&&(Q=P),m=Oe.get(Q),m.init(X),v.push(m),Q.traverseVisible(function(Y){Y.isLight&&Y.layers.test(X.layers)&&(m.pushLight(Y),Y.castShadow&&m.pushShadow(Y))}),P!==Q&&P.traverseVisible(function(Y){Y.isLight&&Y.layers.test(X.layers)&&(m.pushLight(Y),Y.castShadow&&m.pushShadow(Y))}),m.setupLights();let ne=new Set;return P.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Te=Y.material;if(Te)if(Array.isArray(Te))for(let ze=0;ze<Te.length;ze++){let Ze=Te[ze];wt(Ze,Q,Y),ne.add(Ze)}else wt(Te,Q,Y),ne.add(Te)}),m=v.pop(),ne},this.compileAsync=function(P,X,Q=null){let ne=this.compile(P,X,Q);return new Promise(Y=>{function Te(){if(ne.forEach(function(ze){Se.get(ze).currentProgram.isReady()&&ne.delete(ze)}),ne.size===0){Y(P);return}setTimeout(Te,10)}he.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let gt=null;function xi(P){gt&&gt(P)}function an(){_n.stop()}function ti(){_n.start()}let _n=new yg;_n.setAnimationLoop(xi),typeof self<"u"&&_n.setContext(self),this.setAnimationLoop=function(P){gt=P,we.setAnimationLoop(P),P===null?_n.stop():_n.start()},we.addEventListener("sessionstart",an),we.addEventListener("sessionend",ti),this.render=function(P,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),we.enabled===!0&&we.isPresenting===!0&&(we.cameraAutoUpdate===!0&&we.updateCamera(X),X=we.getCamera()),P.isScene===!0&&P.onBeforeRender(y,P,X,T),m=Oe.get(P,v.length),m.init(X),v.push(m),j.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),xe.setFromProjectionMatrix(j,Oi,X.reversedDepth),$=this.localClippingEnabled,Ce=se.init(this.clippingPlanes,$),g=H.get(P,_.length),g.init(),_.push(g),we.enabled===!0&&we.isPresenting===!0){let Te=y.xr.getDepthSensingMesh();Te!==null&&Ln(Te,X,-1/0,y.sortObjects)}Ln(P,X,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(J,q),ce=we.enabled===!1||we.isPresenting===!1||we.hasDepthSensing()===!1,ce&&Ue.addToRenderList(g,P),this.info.render.frame++,Ce===!0&&se.beginShadows();let Q=m.state.shadowsArray;Le.render(Q,P,X),Ce===!0&&se.endShadows(),this.info.autoReset===!0&&this.info.reset();let ne=g.opaque,Y=g.transmissive;if(m.setupLights(),X.isArrayCamera){let Te=X.cameras;if(Y.length>0)for(let ze=0,Ze=Te.length;ze<Ze;ze++){let qe=Te[ze];bn(ne,Y,P,qe)}ce&&Ue.render(P);for(let ze=0,Ze=Te.length;ze<Ze;ze++){let qe=Te[ze];Mn(g,P,qe,qe.viewport)}}else Y.length>0&&bn(ne,Y,P,X),ce&&Ue.render(P),Mn(g,P,X);T!==null&&E===0&&(Ie.updateMultisampleRenderTarget(T),Ie.updateRenderTargetMipmap(T)),P.isScene===!0&&P.onAfterRender(y,P,X),Re.resetDefaultState(),b=-1,M=null,v.pop(),v.length>0?(m=v[v.length-1],Ce===!0&&se.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function Ln(P,X,Q,ne){if(P.visible===!1)return;if(P.layers.test(X.layers)){if(P.isGroup)Q=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(X);else if(P.isLight)m.pushLight(P),P.castShadow&&m.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||xe.intersectsSprite(P)){ne&&de.setFromMatrixPosition(P.matrixWorld).applyMatrix4(j);let ze=K.update(P),Ze=P.material;Ze.visible&&g.push(P,ze,Ze,Q,de.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||xe.intersectsObject(P))){let ze=K.update(P),Ze=P.material;if(ne&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),de.copy(P.boundingSphere.center)):(ze.boundingSphere===null&&ze.computeBoundingSphere(),de.copy(ze.boundingSphere.center)),de.applyMatrix4(P.matrixWorld).applyMatrix4(j)),Array.isArray(Ze)){let qe=ze.groups;for(let Qe=0,et=qe.length;Qe<et;Qe++){let Je=qe[Qe],bt=Ze[Je.materialIndex];bt&&bt.visible&&g.push(P,ze,bt,Q,de.z,Je)}}else Ze.visible&&g.push(P,ze,Ze,Q,de.z,null)}}let Te=P.children;for(let ze=0,Ze=Te.length;ze<Ze;ze++)Ln(Te[ze],X,Q,ne)}function Mn(P,X,Q,ne){let Y=P.opaque,Te=P.transmissive,ze=P.transparent;m.setupLightsView(Q),Ce===!0&&se.setGlobalState(y.clippingPlanes,Q),ne&&ae.viewport(C.copy(ne)),Y.length>0&&Dn(Y,X,Q),Te.length>0&&Dn(Te,X,Q),ze.length>0&&Dn(ze,X,Q),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function bn(P,X,Q,ne){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[ne.id]===void 0&&(m.state.transmissionRenderTarget[ne.id]=new Yn(1,1,{generateMipmaps:!0,type:he.has("EXT_color_buffer_half_float")||he.has("EXT_color_buffer_float")?or:hi,minFilter:ki,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:St.workingColorSpace}));let Te=m.state.transmissionRenderTarget[ne.id],ze=ne.viewport||C;Te.setSize(ze.z*y.transmissionResolutionScale,ze.w*y.transmissionResolutionScale);let Ze=y.getRenderTarget(),qe=y.getActiveCubeFace(),Qe=y.getActiveMipmapLevel();y.setRenderTarget(Te),y.getClearColor(V),G=y.getClearAlpha(),G<1&&y.setClearColor(16777215,.5),y.clear(),ce&&Ue.render(Q);let et=y.toneMapping;y.toneMapping=Ls;let Je=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),m.setupLightsView(ne),Ce===!0&&se.setGlobalState(y.clippingPlanes,ne),Dn(P,Q,ne),Ie.updateMultisampleRenderTarget(Te),Ie.updateRenderTargetMipmap(Te),he.has("WEBGL_multisampled_render_to_texture")===!1){let bt=!1;for(let Ft=0,tn=X.length;Ft<tn;Ft++){let Wt=X[Ft],Bt=Wt.object,ot=Wt.geometry,jt=Wt.material,Et=Wt.group;if(jt.side===rn&&Bt.layers.test(ne.layers)){let ni=jt.side;jt.side=Rn,jt.needsUpdate=!0,qs(Bt,Q,ne,ot,jt,Et),jt.side=ni,jt.needsUpdate=!0,bt=!0}}bt===!0&&(Ie.updateMultisampleRenderTarget(Te),Ie.updateRenderTargetMipmap(Te))}y.setRenderTarget(Ze,qe,Qe),y.setClearColor(V,G),Je!==void 0&&(ne.viewport=Je),y.toneMapping=et}function Dn(P,X,Q){let ne=X.isScene===!0?X.overrideMaterial:null;for(let Y=0,Te=P.length;Y<Te;Y++){let ze=P[Y],Ze=ze.object,qe=ze.geometry,Qe=ze.group,et=ze.material;et.allowOverride===!0&&ne!==null&&(et=ne),Ze.layers.test(Q.layers)&&qs(Ze,X,Q,qe,et,Qe)}}function qs(P,X,Q,ne,Y,Te){P.onBeforeRender(y,X,Q,ne,Y,Te),P.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),Y.onBeforeRender(y,X,Q,ne,P,Te),Y.transparent===!0&&Y.side===rn&&Y.forceSinglePass===!1?(Y.side=Rn,Y.needsUpdate=!0,y.renderBufferDirect(Q,X,ne,Y,P,Te),Y.side=xn,Y.needsUpdate=!0,y.renderBufferDirect(Q,X,ne,Y,P,Te),Y.side=rn):y.renderBufferDirect(Q,X,ne,Y,P,Te),P.onAfterRender(y,X,Q,ne,Y,Te)}function Ji(P,X,Q){X.isScene!==!0&&(X=ye);let ne=Se.get(P),Y=m.state.lights,Te=m.state.shadowsArray,ze=Y.state.version,Ze=te.getParameters(P,Y.state,Te,X,Q),qe=te.getProgramCacheKey(Ze),Qe=ne.programs;ne.environment=P.isMeshStandardMaterial?X.environment:null,ne.fog=X.fog,ne.envMap=(P.isMeshStandardMaterial?tt:rt).get(P.envMap||ne.environment),ne.envMapRotation=ne.environment!==null&&P.envMap===null?X.environmentRotation:P.envMapRotation,Qe===void 0&&(P.addEventListener("dispose",fe),Qe=new Map,ne.programs=Qe);let et=Qe.get(qe);if(et!==void 0){if(ne.currentProgram===et&&ne.lightsStateVersion===ze)return Wn(P,Ze),et}else Ze.uniforms=te.getUniforms(P),P.onBeforeCompile(Ze,y),et=te.acquireProgram(Ze,qe),Qe.set(qe,et),ne.uniforms=Ze.uniforms;let Je=ne.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Je.clippingPlanes=se.uniform),Wn(P,Ze),ne.needsLights=Gt(P),ne.lightsStateVersion=ze,ne.needsLights&&(Je.ambientLightColor.value=Y.state.ambient,Je.lightProbe.value=Y.state.probe,Je.directionalLights.value=Y.state.directional,Je.directionalLightShadows.value=Y.state.directionalShadow,Je.spotLights.value=Y.state.spot,Je.spotLightShadows.value=Y.state.spotShadow,Je.rectAreaLights.value=Y.state.rectArea,Je.ltc_1.value=Y.state.rectAreaLTC1,Je.ltc_2.value=Y.state.rectAreaLTC2,Je.pointLights.value=Y.state.point,Je.pointLightShadows.value=Y.state.pointShadow,Je.hemisphereLights.value=Y.state.hemi,Je.directionalShadowMap.value=Y.state.directionalShadowMap,Je.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Je.spotShadowMap.value=Y.state.spotShadowMap,Je.spotLightMatrix.value=Y.state.spotLightMatrix,Je.spotLightMap.value=Y.state.spotLightMap,Je.pointShadowMap.value=Y.state.pointShadowMap,Je.pointShadowMatrix.value=Y.state.pointShadowMatrix),ne.currentProgram=et,ne.uniformsList=null,et}function Ys(P){if(P.uniformsList===null){let X=P.currentProgram.getUniforms();P.uniformsList=oa.seqWithValue(X.seq,P.uniforms)}return P.uniformsList}function Wn(P,X){let Q=Se.get(P);Q.outputColorSpace=X.outputColorSpace,Q.batching=X.batching,Q.batchingColor=X.batchingColor,Q.instancing=X.instancing,Q.instancingColor=X.instancingColor,Q.instancingMorph=X.instancingMorph,Q.skinning=X.skinning,Q.morphTargets=X.morphTargets,Q.morphNormals=X.morphNormals,Q.morphColors=X.morphColors,Q.morphTargetsCount=X.morphTargetsCount,Q.numClippingPlanes=X.numClippingPlanes,Q.numIntersection=X.numClipIntersection,Q.vertexAlphas=X.vertexAlphas,Q.vertexTangents=X.vertexTangents,Q.toneMapping=X.toneMapping}function go(P,X,Q,ne,Y){X.isScene!==!0&&(X=ye),Ie.resetTextureUnits();let Te=X.fog,ze=ne.isMeshStandardMaterial?X.environment:null,Ze=T===null?y.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:An,qe=(ne.isMeshStandardMaterial?tt:rt).get(ne.envMap||ze),Qe=ne.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,et=!!Q.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),Je=!!Q.morphAttributes.position,bt=!!Q.morphAttributes.normal,Ft=!!Q.morphAttributes.color,tn=Ls;ne.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(tn=y.toneMapping);let Wt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Bt=Wt!==void 0?Wt.length:0,ot=Se.get(ne),jt=m.state.lights;if(Ce===!0&&($===!0||P!==M)){let zn=P===M&&ne.id===b;se.setState(ne,P,zn)}let Et=!1;ne.version===ot.__version?(ot.needsLights&&ot.lightsStateVersion!==jt.state.version||ot.outputColorSpace!==Ze||Y.isBatchedMesh&&ot.batching===!1||!Y.isBatchedMesh&&ot.batching===!0||Y.isBatchedMesh&&ot.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&ot.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&ot.instancing===!1||!Y.isInstancedMesh&&ot.instancing===!0||Y.isSkinnedMesh&&ot.skinning===!1||!Y.isSkinnedMesh&&ot.skinning===!0||Y.isInstancedMesh&&ot.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&ot.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&ot.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&ot.instancingMorph===!1&&Y.morphTexture!==null||ot.envMap!==qe||ne.fog===!0&&ot.fog!==Te||ot.numClippingPlanes!==void 0&&(ot.numClippingPlanes!==se.numPlanes||ot.numIntersection!==se.numIntersection)||ot.vertexAlphas!==Qe||ot.vertexTangents!==et||ot.morphTargets!==Je||ot.morphNormals!==bt||ot.morphColors!==Ft||ot.toneMapping!==tn||ot.morphTargetsCount!==Bt)&&(Et=!0):(Et=!0,ot.__version=ne.version);let ni=ot.currentProgram;Et===!0&&(ni=Ji(ne,X,Y));let yo=!1,ii=!1,La=!1,Jt=ni.getUniforms(),yi=ot.uniforms;if(ae.useProgram(ni.program)&&(yo=!0,ii=!0,La=!0),ne.id!==b&&(b=ne.id,ii=!0),yo||M!==P){ae.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Jt.setValue(O,"projectionMatrix",P.projectionMatrix),Jt.setValue(O,"viewMatrix",P.matrixWorldInverse);let qn=Jt.map.cameraPosition;qn!==void 0&&qn.setValue(O,le.setFromMatrixPosition(P.matrixWorld)),re.logarithmicDepthBuffer&&Jt.setValue(O,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&Jt.setValue(O,"isOrthographic",P.isOrthographicCamera===!0),M!==P&&(M=P,ii=!0,La=!0)}if(Y.isSkinnedMesh){Jt.setOptional(O,Y,"bindMatrix"),Jt.setOptional(O,Y,"bindMatrixInverse");let zn=Y.skeleton;zn&&(zn.boneTexture===null&&zn.computeBoneTexture(),Jt.setValue(O,"boneTexture",zn.boneTexture,Ie))}Y.isBatchedMesh&&(Jt.setOptional(O,Y,"batchingTexture"),Jt.setValue(O,"batchingTexture",Y._matricesTexture,Ie),Jt.setOptional(O,Y,"batchingIdTexture"),Jt.setValue(O,"batchingIdTexture",Y._indirectTexture,Ie),Jt.setOptional(O,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Jt.setValue(O,"batchingColorTexture",Y._colorsTexture,Ie));let vi=Q.morphAttributes;if((vi.position!==void 0||vi.normal!==void 0||vi.color!==void 0)&&me.update(Y,Q,ni),(ii||ot.receiveShadow!==Y.receiveShadow)&&(ot.receiveShadow=Y.receiveShadow,Jt.setValue(O,"receiveShadow",Y.receiveShadow)),ne.isMeshGouraudMaterial&&ne.envMap!==null&&(yi.envMap.value=qe,yi.flipEnvMap.value=qe.isCubeTexture&&qe.isRenderTargetTexture===!1?-1:1),ne.isMeshStandardMaterial&&ne.envMap===null&&X.environment!==null&&(yi.envMapIntensity.value=X.environmentIntensity),ii&&(Jt.setValue(O,"toneMappingExposure",y.toneMappingExposure),ot.needsLights&&dt(yi,La),Te&&ne.fog===!0&&pe.refreshFogUniforms(yi,Te),pe.refreshMaterialUniforms(yi,ne,B,W,m.state.transmissionRenderTarget[P.id]),oa.upload(O,Ys(ot),yi,Ie)),ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(oa.upload(O,Ys(ot),yi,Ie),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&Jt.setValue(O,"center",Y.center),Jt.setValue(O,"modelViewMatrix",Y.modelViewMatrix),Jt.setValue(O,"normalMatrix",Y.normalMatrix),Jt.setValue(O,"modelMatrix",Y.matrixWorld),ne.isShaderMaterial||ne.isRawShaderMaterial){let zn=ne.uniformsGroups;for(let qn=0,ff=zn.length;qn<ff;qn++){let vr=zn[qn];je.update(vr,ni),je.bind(vr,ni)}}return ni}function dt(P,X){P.ambientLightColor.needsUpdate=X,P.lightProbe.needsUpdate=X,P.directionalLights.needsUpdate=X,P.directionalLightShadows.needsUpdate=X,P.pointLights.needsUpdate=X,P.pointLightShadows.needsUpdate=X,P.spotLights.needsUpdate=X,P.spotLightShadows.needsUpdate=X,P.rectAreaLights.needsUpdate=X,P.hemisphereLights.needsUpdate=X}function Gt(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(P,X,Q){let ne=Se.get(P);ne.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1&&(ne.__useRenderToTexture=!1),Se.get(P.texture).__webglTexture=X,Se.get(P.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:Q,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,X){let Q=Se.get(P);Q.__webglFramebuffer=X,Q.__useDefaultFramebuffer=X===void 0};let Sn=O.createFramebuffer();this.setRenderTarget=function(P,X=0,Q=0){T=P,w=X,E=Q;let ne=!0,Y=null,Te=!1,ze=!1;if(P){let qe=Se.get(P);if(qe.__useDefaultFramebuffer!==void 0)ae.bindFramebuffer(O.FRAMEBUFFER,null),ne=!1;else if(qe.__webglFramebuffer===void 0)Ie.setupRenderTarget(P);else if(qe.__hasExternalTextures)Ie.rebindTextures(P,Se.get(P.texture).__webglTexture,Se.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Je=P.depthTexture;if(qe.__boundDepthTexture!==Je){if(Je!==null&&Se.has(Je)&&(P.width!==Je.image.width||P.height!==Je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ie.setupDepthRenderbuffer(P)}}let Qe=P.texture;(Qe.isData3DTexture||Qe.isDataArrayTexture||Qe.isCompressedArrayTexture)&&(ze=!0);let et=Se.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(et[X])?Y=et[X][Q]:Y=et[X],Te=!0):P.samples>0&&Ie.useMultisampledRTT(P)===!1?Y=Se.get(P).__webglMultisampledFramebuffer:Array.isArray(et)?Y=et[Q]:Y=et,C.copy(P.viewport),N.copy(P.scissor),k=P.scissorTest}else C.copy(ee).multiplyScalar(B).floor(),N.copy(Ee).multiplyScalar(B).floor(),k=Me;if(Q!==0&&(Y=Sn),ae.bindFramebuffer(O.FRAMEBUFFER,Y)&&ne&&ae.drawBuffers(P,Y),ae.viewport(C),ae.scissor(N),ae.setScissorTest(k),Te){let qe=Se.get(P.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+X,qe.__webglTexture,Q)}else if(ze){let qe=X;for(let Qe=0;Qe<P.textures.length;Qe++){let et=Se.get(P.textures[Qe]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Qe,et.__webglTexture,Q,qe)}}else if(P!==null&&Q!==0){let qe=Se.get(P.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,qe.__webglTexture,Q)}b=-1},this.readRenderTargetPixels=function(P,X,Q,ne,Y,Te,ze,Ze=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qe=Se.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&ze!==void 0&&(qe=qe[ze]),qe){ae.bindFramebuffer(O.FRAMEBUFFER,qe);try{let Qe=P.textures[Ze],et=Qe.format,Je=Qe.type;if(!re.textureFormatReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!re.textureTypeReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=P.width-ne&&Q>=0&&Q<=P.height-Y&&(P.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ze),O.readPixels(X,Q,ne,Y,ue.convert(et),ue.convert(Je),Te))}finally{let Qe=T!==null?Se.get(T).__webglFramebuffer:null;ae.bindFramebuffer(O.FRAMEBUFFER,Qe)}}},this.readRenderTargetPixelsAsync=async function(P,X,Q,ne,Y,Te,ze,Ze=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qe=Se.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&ze!==void 0&&(qe=qe[ze]),qe)if(X>=0&&X<=P.width-ne&&Q>=0&&Q<=P.height-Y){ae.bindFramebuffer(O.FRAMEBUFFER,qe);let Qe=P.textures[Ze],et=Qe.format,Je=Qe.type;if(!re.textureFormatReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!re.textureTypeReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let bt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,bt),O.bufferData(O.PIXEL_PACK_BUFFER,Te.byteLength,O.STREAM_READ),P.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ze),O.readPixels(X,Q,ne,Y,ue.convert(et),ue.convert(Je),0);let Ft=T!==null?Se.get(T).__webglFramebuffer:null;ae.bindFramebuffer(O.FRAMEBUFFER,Ft);let tn=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await z0(O,tn,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,bt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Te),O.deleteBuffer(bt),O.deleteSync(tn),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,X=null,Q=0){let ne=Math.pow(2,-Q),Y=Math.floor(P.image.width*ne),Te=Math.floor(P.image.height*ne),ze=X!==null?X.x:0,Ze=X!==null?X.y:0;Ie.setTexture2D(P,0),O.copyTexSubImage2D(O.TEXTURE_2D,Q,0,0,ze,Ze,Y,Te),ae.unbindTexture()};let Xn=O.createFramebuffer(),xo=O.createFramebuffer();this.copyTextureToTexture=function(P,X,Q=null,ne=null,Y=0,Te=null){Te===null&&(Y!==0?(Vo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Te=Y,Y=0):Te=0);let ze,Ze,qe,Qe,et,Je,bt,Ft,tn,Wt=P.isCompressedTexture?P.mipmaps[Te]:P.image;if(Q!==null)ze=Q.max.x-Q.min.x,Ze=Q.max.y-Q.min.y,qe=Q.isBox3?Q.max.z-Q.min.z:1,Qe=Q.min.x,et=Q.min.y,Je=Q.isBox3?Q.min.z:0;else{let vi=Math.pow(2,-Y);ze=Math.floor(Wt.width*vi),Ze=Math.floor(Wt.height*vi),P.isDataArrayTexture?qe=Wt.depth:P.isData3DTexture?qe=Math.floor(Wt.depth*vi):qe=1,Qe=0,et=0,Je=0}ne!==null?(bt=ne.x,Ft=ne.y,tn=ne.z):(bt=0,Ft=0,tn=0);let Bt=ue.convert(X.format),ot=ue.convert(X.type),jt;X.isData3DTexture?(Ie.setTexture3D(X,0),jt=O.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(Ie.setTexture2DArray(X,0),jt=O.TEXTURE_2D_ARRAY):(Ie.setTexture2D(X,0),jt=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,X.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,X.unpackAlignment);let Et=O.getParameter(O.UNPACK_ROW_LENGTH),ni=O.getParameter(O.UNPACK_IMAGE_HEIGHT),yo=O.getParameter(O.UNPACK_SKIP_PIXELS),ii=O.getParameter(O.UNPACK_SKIP_ROWS),La=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,Wt.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Wt.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Qe),O.pixelStorei(O.UNPACK_SKIP_ROWS,et),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Je);let Jt=P.isDataArrayTexture||P.isData3DTexture,yi=X.isDataArrayTexture||X.isData3DTexture;if(P.isDepthTexture){let vi=Se.get(P),zn=Se.get(X),qn=Se.get(vi.__renderTarget),ff=Se.get(zn.__renderTarget);ae.bindFramebuffer(O.READ_FRAMEBUFFER,qn.__webglFramebuffer),ae.bindFramebuffer(O.DRAW_FRAMEBUFFER,ff.__webglFramebuffer);for(let vr=0;vr<qe;vr++)Jt&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Se.get(P).__webglTexture,Y,Je+vr),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Se.get(X).__webglTexture,Te,tn+vr)),O.blitFramebuffer(Qe,et,ze,Ze,bt,Ft,ze,Ze,O.DEPTH_BUFFER_BIT,O.NEAREST);ae.bindFramebuffer(O.READ_FRAMEBUFFER,null),ae.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(Y!==0||P.isRenderTargetTexture||Se.has(P)){let vi=Se.get(P),zn=Se.get(X);ae.bindFramebuffer(O.READ_FRAMEBUFFER,Xn),ae.bindFramebuffer(O.DRAW_FRAMEBUFFER,xo);for(let qn=0;qn<qe;qn++)Jt?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,vi.__webglTexture,Y,Je+qn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,vi.__webglTexture,Y),yi?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,zn.__webglTexture,Te,tn+qn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,zn.__webglTexture,Te),Y!==0?O.blitFramebuffer(Qe,et,ze,Ze,bt,Ft,ze,Ze,O.COLOR_BUFFER_BIT,O.NEAREST):yi?O.copyTexSubImage3D(jt,Te,bt,Ft,tn+qn,Qe,et,ze,Ze):O.copyTexSubImage2D(jt,Te,bt,Ft,Qe,et,ze,Ze);ae.bindFramebuffer(O.READ_FRAMEBUFFER,null),ae.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else yi?P.isDataTexture||P.isData3DTexture?O.texSubImage3D(jt,Te,bt,Ft,tn,ze,Ze,qe,Bt,ot,Wt.data):X.isCompressedArrayTexture?O.compressedTexSubImage3D(jt,Te,bt,Ft,tn,ze,Ze,qe,Bt,Wt.data):O.texSubImage3D(jt,Te,bt,Ft,tn,ze,Ze,qe,Bt,ot,Wt):P.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Te,bt,Ft,ze,Ze,Bt,ot,Wt.data):P.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Te,bt,Ft,Wt.width,Wt.height,Bt,Wt.data):O.texSubImage2D(O.TEXTURE_2D,Te,bt,Ft,ze,Ze,Bt,ot,Wt);O.pixelStorei(O.UNPACK_ROW_LENGTH,Et),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ni),O.pixelStorei(O.UNPACK_SKIP_PIXELS,yo),O.pixelStorei(O.UNPACK_SKIP_ROWS,ii),O.pixelStorei(O.UNPACK_SKIP_IMAGES,La),Te===0&&X.generateMipmaps&&O.generateMipmap(jt),ae.unbindTexture()},this.initRenderTarget=function(P){Se.get(P).__webglFramebuffer===void 0&&Ie.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Ie.setTextureCube(P,0):P.isData3DTexture?Ie.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Ie.setTexture2DArray(P,0):Ie.setTexture2D(P,0),ae.unbindTexture()},this.resetState=function(){w=0,E=0,T=null,ae.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=St._getDrawingBufferColorSpace(e),t.unpackColorSpace=St._getUnpackColorSpace()}};var kc=class n extends ft{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Vt;let i=this,s=t.color!==void 0?new He(t.color):new He(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,l=t.shader||n.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,h=new Mi,u=new D,f=new D,d=new D,p=new at,x=new D(0,0,-1),g=new lt,m=new D,_=new D,v=new lt,y=new at,S=this.camera,w=new Yn(r,o,{samples:c,type:or}),E=new En({name:l.name!==void 0?l.name:"unspecified",uniforms:ou.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});E.uniforms.tDiffuse.value=w.texture,E.uniforms.color.value=s,E.uniforms.textureMatrix.value=y,this.material=E,this.onBeforeRender=function(T,b,M){if(f.setFromMatrixPosition(i.matrixWorld),d.setFromMatrixPosition(M.matrixWorld),p.extractRotation(i.matrixWorld),u.set(0,0,1),u.applyMatrix4(p),m.subVectors(f,d),m.dot(u)>0===!0&&this.forceUpdate===!1)return;m.reflect(u).negate(),m.add(f),p.extractRotation(M.matrixWorld),x.set(0,0,-1),x.applyMatrix4(p),x.add(d),_.subVectors(f,x),_.reflect(u).negate(),_.add(f),S.position.copy(m),S.up.set(0,1,0),S.up.applyMatrix4(p),S.up.reflect(u),S.lookAt(_),S.far=M.far,S.updateMatrixWorld(),S.projectionMatrix.copy(M.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(S.projectionMatrix),y.multiply(S.matrixWorldInverse),y.multiply(i.matrixWorld),h.setFromNormalAndCoplanarPoint(u,f),h.applyMatrix4(S.matrixWorldInverse),g.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let N=S.projectionMatrix;v.x=(Math.sign(g.x)+N.elements[8])/N.elements[0],v.y=(Math.sign(g.y)+N.elements[9])/N.elements[5],v.z=-1,v.w=(1+N.elements[10])/N.elements[14],g.multiplyScalar(2/g.dot(v)),N.elements[2]=g.x,N.elements[6]=g.y,N.elements[10]=g.z+1-a,N.elements[14]=g.w,i.visible=!1;let k=T.getRenderTarget(),V=T.xr.enabled,G=T.shadowMap.autoUpdate;T.xr.enabled=!1,T.shadowMap.autoUpdate=!1,T.setRenderTarget(w),T.state.buffers.depth.setMask(!0),T.autoClear===!1&&T.clear(),T.render(b,S),T.xr.enabled=V,T.shadowMap.autoUpdate=G,T.setRenderTarget(k);let U=M.viewport;U!==void 0&&T.state.viewport(U),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return w},this.dispose=function(){w.dispose(),i.material.dispose()}}};kc.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function wg(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new It,c=0;for(let h=0;h<n.length;++h){let u=n[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(t){let h=0,u=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=n[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Sg(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let p=Sg(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function Sg(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Tt(o,t,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<t;p++){let x=h.getComponent(f,p);a.setComponent(f+u,p,x)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function Vd(n,e){if(e===gd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===na||e===Fc){let t=n.getIndex();if(t===null){let o=[],a=n.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);n.setIndex(o),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,s=[];if(e===na)for(let o=1;o<=i;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<i;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=n.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}var fu=class extends rs{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Kd(t)}),this.register(function(t){return new Zd(t)}),this.register(function(t){return new sp(t)}),this.register(function(t){return new rp(t)}),this.register(function(t){return new op(t)}),this.register(function(t){return new Jd(t)}),this.register(function(t){return new $d(t)}),this.register(function(t){return new Qd(t)}),this.register(function(t){return new ep(t)}),this.register(function(t){return new Yd(t)}),this.register(function(t){return new tp(t)}),this.register(function(t){return new jd(t)}),this.register(function(t){return new ip(t)}),this.register(function(t){return new np(t)}),this.register(function(t){return new Xd(t)}),this.register(function(t){return new ap(t)}),this.register(function(t){return new cp(t)})}load(e,t,i,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Is.extractUrlBase(e);o=Is.resolveURL(c,this.path)}else o=Is.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new jo(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},i,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Cg){try{o[_t.KHR_BINARY_GLTF]=new lp(e)}catch(u){s&&s(u);return}r=JSON.parse(o[_t.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new gp(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case _t.KHR_MATERIALS_UNLIT:o[u]=new qd;break;case _t.KHR_DRACO_MESH_COMPRESSION:o[u]=new hp(r,this.dracoLoader);break;case _t.KHR_TEXTURE_TRANSFORM:o[u]=new up;break;case _t.KHR_MESH_QUANTIZATION:o[u]=new fp;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}};function zb(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}var _t={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Xd=class{constructor(e){this.parser=e,this.name=_t.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new He(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],An);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new sr(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Bi(h),c.distance=u;break;case"spot":c=new Xr(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),cs(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return i._getNodeRef(t.cache,a,l)})}},qd=class{constructor(){this.name=_t.KHR_MATERIALS_UNLIT}getMaterialType(){return Lt}extendParams(e,t,i){let s=[];e.color=new He(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],An),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,Xt))}return Promise.all(s)}},Yd=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Kd=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Zn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(i.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ve(a,a)}return Promise.all(r)}},Zd=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_DISPERSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Zn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},jd=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Zn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Jd=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_SHEEN}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Zn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new He(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],An)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(i.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Xt)),o.sheenRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},$d=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Zn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(i.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Qd=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_VOLUME}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Zn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(i.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new He().setRGB(a[0],a[1],a[2],An),Promise.all(r)}},ep=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_IOR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Zn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},tp=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_SPECULAR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Zn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(i.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new He().setRGB(a[0],a[1],a[2],An),o.specularColorTexture!==void 0&&r.push(i.assignTexture(t,"specularColorMap",o.specularColorTexture,Xt)),Promise.all(r)}},np=class{constructor(e){this.parser=e,this.name=_t.EXT_MATERIALS_BUMP}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Zn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(i.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},ip=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Zn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(i.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},sp=class{constructor(e){this.parser=e,this.name=_t.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},rp=class{constructor(e){this.parser=e,this.name=_t.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return i.loadTextureImage(e,o.source,l)}},op=class{constructor(e){this.parser=e,this.name=_t.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return i.loadTextureImage(e,o.source,l)}},ap=class{constructor(e){this.name=_t.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},cp=class{constructor(e){this.name=_t.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let c of s.primitives)if(c.mode!==Ti.TRIANGLES&&c.mode!==Ti.TRIANGLE_STRIP&&c.mode!==Ti.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=i.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let p of u){let x=new at,g=new D,m=new Ct,_=new D(1,1,1),v=new Ts(p.geometry,p.material,f);for(let y=0;y<f;y++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,y),l.SCALE&&_.fromBufferAttribute(l.SCALE,y),v.setMatrixAt(y,x.compose(g,m,_));for(let y in l)if(y==="_COLOR_0"){let S=l[y];v.instanceColor=new ts(S.array,S.itemSize,S.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&p.geometry.setAttribute(y,l[y]);Ut.prototype.copy.call(v,p),this.parser.assignFinalMaterial(v),d.push(v)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},Cg="glTF",zc=12,Tg={JSON:1313821514,BIN:5130562},lp=class{constructor(e){this.name=_t.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,zc),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Cg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-zc,r=new DataView(e,zc),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Tg.JSON){let c=new Uint8Array(e,zc+o,a);this.content=i.decode(c)}else if(l===Tg.BIN){let c=zc+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},hp=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=_t.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=pp[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=pp[h]||h.toLowerCase();if(o[h]!==void 0){let f=i.accessors[e.attributes[h]],d=la[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let p in d.attributes){let x=d.attributes[p],g=l[p];g!==void 0&&(x.normalized=g)}u(d)},a,c,An,f)})})}},up=class{constructor(){this.name=_t.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},fp=class{constructor(){this.name=_t.KHR_MESH_QUANTIZATION}},du=class extends Es{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=i[r+o];return t}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,u=(i-t)/h,f=u*u,d=f*u,p=e*c,x=p-c,g=-2*d+3*f,m=d-f,_=1-g,v=m-f+u;for(let y=0;y!==a;y++){let S=o[x+y+a],w=o[x+y+l]*h,E=o[p+y+a],T=o[p+y]*h;r[y]=_*S+v*w+g*E+m*T}return r}},Vb=new Ct,dp=class extends du{interpolate_(e,t,i,s){let r=super.interpolate_(e,t,i,s);return Vb.fromArray(r).normalize().toArray(r),r}},Ti={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},la={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Ag={9728:wn,9729:Tn,9984:wh,9985:Jo,9986:Zr,9987:ki},Eg={33071:$i,33648:Bo,10497:es},Hd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},pp={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ar={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Hb={CUBICSPLINE:void 0,LINEAR:Cr,STEP:Rr},Gd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Gb(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new nn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:xn})),n.DefaultMaterial}function to(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function cs(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Wb(n,e,t){let i=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(i=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(i){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):n.attributes.position;o.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):n.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):n.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return i&&(n.morphAttributes.position=h),s&&(n.morphAttributes.normal=u),r&&(n.morphAttributes.color=f),n.morphTargetsRelative=!0,n})}function Xb(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function qb(n){let e,t=n.extensions&&n.extensions[_t.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Wd(t.attributes):e=n.indices+":"+Wd(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+Wd(n.targets[i]);return e}function Wd(n){let e="",t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function mp(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Yb(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Kb=new at,gp=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new zb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=i&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&o<98?this.textureLoader=new Ac(this.options.manager):this.textureLoader=new Ic(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new jo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:i,userData:{}};return to(r,a,s),cs(a,s),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return i.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[_t.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){i.load(Is.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Hd[s.type],a=la[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new Tt(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Hd[s.type],c=la[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=s.byteOffset||0,d=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,x,g;if(d&&d!==u){let m=Math.floor(f/d),_="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,v=t.cache.get(_);v||(x=new c(a,m*d,s.count*d/h),v=new Nr(x,d/h),t.cache.add(_,v)),g=new tr(v,l,f%d/h,p)}else a===null?x=new c(s.count*l):x=new c(a,f,s.count*l),g=new Tt(x,l,p);if(s.sparse!==void 0){let m=Hd.SCALAR,_=la[s.sparse.indices.componentType],v=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,S=new _(o[1],v,s.sparse.count*m),w=new c(o[2],y,s.sparse.count*l);a!==null&&(g=new Tt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let E=0,T=S.length;E<T;E++){let b=S[E];if(g.setX(b,w[E*l]),l>=2&&g.setY(b,w[E*l+1]),l>=3&&g.setZ(b,w[E*l+2]),l>=4&&g.setW(b,w[E*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=i.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,i){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,i).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=Ag[f.magFilter]||Tn,h.minFilter=Ag[f.minFilter]||ki,h.wrapS=Eg[f.wrapS]||es,h.wrapT=Eg[f.wrapT]||es,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==wn&&h.minFilter!==Tn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=i.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let p=f;t.isImageBitmapLoader===!0&&(p=function(x){let g=new hn(x);g.needsUpdate=!0,f(g)}),t.load(Is.resolveURL(u,r.path),p,void 0,d)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),cs(u,o),u.userData.mimeType=o.mimeType||Yb(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,i,s){let r=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),r.extensions[_t.KHR_TEXTURE_TRANSFORM]){let a=i.extensions!==void 0?i.extensions[_t.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[_t.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new ir,On.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(a,l)),i=l}else if(e.isLine){let a="LineBasicMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new qo,On.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(a,l)),i=l}if(s||r||o){let a="ClonedMaterial:"+i.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=i.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return nn}loadMaterial(e){let t=this,i=this.json,s=this.extensions,r=i.materials[e],o,a={},l=r.extensions||{},c=[];if(l[_t.KHR_MATERIALS_UNLIT]){let u=s[_t.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new He(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],An),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,Xt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=rn);let h=r.alphaMode||Gd.OPAQUE;if(h===Gd.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Gd.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Lt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ve(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Lt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Lt){let u=r.emissiveFactor;a.emissive=new He().setRGB(u[0],u[1],u[2],An)}return r.emissiveTexture!==void 0&&o!==Lt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Xt)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),cs(u,r),t.associations.set(u,{materials:e}),r.extensions&&to(s,u,r),u})}createUniqueName(e){let t=kt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function r(a){return i[_t.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Rg(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=qb(c),u=s[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[_t.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Rg(new It,c,t),s[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,i=this.json,s=this.extensions,r=i.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?Gb(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,p=h.length;d<p;d++){let x=h[d],g=o[d],m,_=c[d];if(g.mode===Ti.TRIANGLES||g.mode===Ti.TRIANGLE_STRIP||g.mode===Ti.TRIANGLE_FAN||g.mode===void 0)m=r.isSkinnedMesh===!0?new Ur(x,_):new ft(x,_),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),g.mode===Ti.TRIANGLE_STRIP?m.geometry=Vd(m.geometry,Fc):g.mode===Ti.TRIANGLE_FAN&&(m.geometry=Vd(m.geometry,na));else if(g.mode===Ti.LINES)m=new rc(x,_);else if(g.mode===Ti.LINE_STRIP)m=new Or(x,_);else if(g.mode===Ti.LINE_LOOP)m=new oc(x,_);else if(g.mode===Ti.POINTS)m=new Br(x,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&Xb(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),cs(m,r),g.extensions&&to(s,m,g),t.assignFinalMaterial(m),u.push(m)}for(let d=0,p=u.length;d<p;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&to(s,u[0],r),u[0];let f=new oi;r.extensions&&to(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,p=u.length;d<p;d++)f.add(u[d]);return f})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Vt(ia.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new qr(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),cs(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let f=new at;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new sc(a,l)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],p=s.samplers[d.sampler],x=d.target,g=x.node,m=s.parameters!==void 0?s.parameters[p.input]:p.input,_=s.parameters!==void 0?s.parameters[p.output]:p.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",_)),c.push(p),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],p=u[2],x=u[3],g=u[4],m=[];for(let v=0,y=f.length;v<y;v++){let S=f[v],w=d[v],E=p[v],T=x[v],b=g[v];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let M=i._createAnimationTracks(S,w,E,T,b);if(M)for(let C=0;C<M.length;C++)m.push(M[C])}let _=new Tc(r,void 0,m);return cs(_,s),_})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){let o=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(i.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,Kb)});for(let d=0,p=u.length;d<p;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new Xo:c.length>1?h=new oi:c.length===1?h=c[0]:h=new Ut,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),cs(h,r),r.extensions&&to(i,h,r),r.matrix!==void 0){let u=new at;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,r=new oi;i.name&&(r.name=s.createUniqueName(i.name)),cs(r,i),i.extensions&&to(t,r,i);let o=i.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof On||f instanceof hn)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,i,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];ar[r.path]===ar.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(ar[r.path]){case ar.weights:c=ns;break;case ar.rotation:c=is;break;case ar.translation:case ar.scale:c=ss;break;default:switch(i.itemSize){case 1:c=ns;break;case 2:case 3:default:c=ss;break}break}let h=s.interpolation!==void 0?Hb[s.interpolation]:Cr,u=this._getArrayFromAccessor(i);for(let f=0,d=l.length;f<d;f++){let p=new c(l[f]+"."+ar[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),o.push(p)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=mp(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let s=this instanceof is?dp:du;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Zb(n,e,t){let i=e.attributes,s=new ai;if(i.POSITION!==void 0){let a=t.json.accessors[i.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new D(l[0],l[1],l[2]),new D(c[0],c[1],c[2])),a.normalized){let h=mp(la[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new D,l=new D;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){let x=mp(la[f.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}n.boundingBox=s;let o=new Fn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=o}function Rg(n,e,t){let i=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){n.setAttribute(a,l)})}for(let o in i){let a=pp[o]||o.toLowerCase();a in n.attributes||s.push(r(i[o],a))}if(e.indices!==void 0&&!n.index){let o=t.getDependency("accessor",e.indices).then(function(a){n.setIndex(a)});s.push(o)}return St.workingColorSpace!==An&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${St.workingColorSpace}" not supported.`),cs(n,e),Zb(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Wb(n,e.targets,t):n})}function Ig(n){let e=new Map,t=new Map,i=n.clone();return Pg(n,i,function(s,r){e.set(r,s),t.set(s,r)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),i}function Pg(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)Pg(n.children[i],e.children[i],t)}var jb=(n,e,t,i,s,r,o,a,l=0)=>[n*e,t,i,n*s,r,o,n*a,n*l],Lg=(...n)=>[-1,1].map(e=>jb(e,...n)),xp=[["\u81EA\u7136\u5782\u624B"],["\u5355\u624B\u81F4\u610F"],["\u53CC\u624B\u4E3E\u8D77"],["\u88D9\u524D\u53E0\u624B",[[-.023,.932,.193,.89,-.39,.2,-.8,.35],[.036,.976,.204,-.93,-.37,.07,.84,-.27]],.044,-.035],["\u4FA7\u9996\u8046\u542C",[null,[.169,1.356,.111,.06,.98,-.19,.55,.11]],.03,-.128],["\u53CC\u624B\u6367\u5FC3",Lg(.105,1.188,.198,-.93,.33,.04,.89,.11),.051,.03],["\u793C\u5BBE\u9080\u7EA6",[[-.055,1.056,.161,.92,.28,.05,-1.07,.12],[.362,1.106,.232,.74,.22,.64,1.16,1.27]],.087,.043],["\u53CC\u81C2\u8F7B\u5C55",Lg(.383,.997,.115,.77,-.59,.16,.29,-.12),-.044,.043]],Ns=xp.map(([n])=>n);function Dg(n){let[,e,t=0,i=0]=xp[n]||xp[0];return e?{targets:e.map((r,o)=>{if(!r)return;let[a,l,c,h,u,f,d,p]=r,x=new D(h,u,f).normalize();return{goal:new D(a,l-.899,c),pole:d,aim:x,twist:p,fingers:new D(o?.025:-.025,-.094,.028).normalize()}}),nod:t,tilt:i}:void 0}function Ng(n){let e=["Head","ArmL","ArmR","SleeveL","SleeveR","HandL","HandR"].map(s=>({bone:n[s],start:new Ct,last:new Ct})),t,i=0;return(s,r)=>{if(t!==s&&t!=null){i=0;for(let a of e)a.start.copy(a.last)}r==null||t==null?i=1:i=Math.min(1,i+r/.46);let o=i*i*(3-2*i);for(let{bone:a,last:l,start:c}of e)i<1&&a.quaternion.slerp(c,1-o),l.copy(a.quaternion);t=s}}var Jb=[["L",-.075,.114,.193,-1.18,.23,.35],["R",.075,.111,.211,-1.18,-.23,-.27]];function Ug(n){let e=new D,t=new D,i=new D,s=new D,r=new D,o=new D,a=n.Spine,l=new Ct,c=new Ct,h=new Ct,u=new Ct,f=Jb.map(([g,m,_,v,y,S,w])=>{let E=n["Arm"+g],T=n["Sleeve"+g],b=n["Hand"+g],M=T.position.length(),C=b.position.length(),N=new D(m,_,v),k=new Ct().setFromEuler(new Kn(y,S,w,"YXZ"));return{arm:E,sleeve:T,hand:b,a:M,b:C,goal:N,palm:k}});function d(g,m,_,v,y,S,w){S.multiplyQuaternions(y,g.quaternion),r.copy(m).normalize().applyQuaternion(S),o.subVectors(v,_).normalize(),S.premultiply(u.setFromUnitVectors(r,o)),g.quaternion.slerp(h.copy(y).invert().multiply(S),w)}let p=Ns.map((g,m)=>Dg(m)),x=new Ct;return(g,m)=>{let _=p[m];if(!(!g&&!_)){_&&(g=1,n.Head.rotation.x+=_.nod,n.Head.rotation.z+=_.tilt);for(let v=0;v<f.length;v++){let{arm:y,sleeve:S,hand:w,a:E,b:T}=f[v],b=_?_.targets[v]:f[v];if(!b)continue;let{goal:M}=b;e.copy(y.position).applyQuaternion(a.quaternion).add(a.position),i.subVectors(M,e);let C=Math.min(E+T,Math.max(.001,i.length()));i.normalize(),s.set(b.pole??.59*Math.sign(M.x),-1,0),s.addScaledVector(i,-s.dot(i)).normalize();let N=(E*E+C*C-T*T)/(2*C);t.copy(e).addScaledVector(i,N).addScaledVector(s,Math.sqrt(Math.max(0,E*E-N*N))),d(y,S.position,e,t,a.quaternion,l,g),d(S,w.position,t,M,l,c,g),_&&(r.copy(b.fingers).applyQuaternion(c),u.setFromUnitVectors(r,b.aim).multiply(c),u.premultiply(x.setFromAxisAngle(b.aim,b.twist))),w.quaternion.slerp(h.copy(c).invert().multiply(_?u:b.palm),g)}}}}function Fg(n){let e=n.geometry;if(e.hasAttribute("cuff"))return;let{skinIndex:t,position:i,surfaceKind:s}=e.attributes,r=new Uint8Array(i.count);if(n.name!=="Portrait"){let o=n.skeleton.bones.map(a=>/^(Sleeve|Hand)[LR]$/.test(a.name));for(let a=0;a<r.length;a++)!o[t.getX(a)]||s.getX(a)===1||i.getY(a)>.788&&(r[a]=1)}e.setAttribute("cuff",new Tt(r,1))}var Og=`
  if(cuff>0.5 && seated>0.0){
    float fold=seated*(1.-smoothstep(.802,.931,position.y));
    transformed.z-=fold*.047;
    transformed.x+=sign(position.x)*fold*.028;
    float x=abs(transformed.x);
    float inside=1.-smoothstep(.137,.17,x);
    float lap=.619-.17*(transformed.z-.188)+.009*(1.-smoothstep(.018,.06,x));
    float gap=transformed.y-lap;
    transformed.y+=inside*seated*(sqrt(gap*gap+.00009)-gap)*.5;
  }`;var{PI:pu,sin:Fs,cos:Us,sqrt:Bg,abs:$b,min:zg,max:mu}=Math,ha=(n,e,t)=>{let i=zg(1,mu(0,(n-e)/(t-e)));return i*i*(3-2*i)},Qb=new D(1,0,0),eS=(n,e)=>(n/(pu*2)+(e>0?.5:0))%1,ua=n=>1.49*n,Vc=n=>.08*n+.225*Fs(pu*n),kg=n=>.41*Fs(ua(n))+.009*Us(ua(n))-.362*Fs(Vc(n))-.024*Us(Vc(n)),gu=n=>kg(1)-kg(n);function tS(n,e,t,i,s,r,o,a){let l=eS(t,e),c=.55-.092*s,h=mu(0,(l-c)/(1-c)),u=Fs(pu*h),f=l<=c?c-2*l:c*(2*ha(h,0,1)-1)-2*(1-c)*h*(1-h)*(1-2*h),d=r*i*f,p=ha(l,c-.165,c+.04)*(1-ha(h,.25,.92)),x=1-ha(l,0,.126)+ha(h,.7,1),g=i*a*((.25+.25*s)*p-.092*x),m=g>0?.149:-.044,_=i*(.064+.067*s)*u*u*(1.08+.38*Us(h*pu)),v=$b(o)*i*r*c*.88;return n.set(e*(.071+v)+o*d,.126*Us(g)+m*Fs(g)+_+.002*i,-.015+a*d+.126*Fs(g)+m*(1-Us(g))),g}function Vg(n){let e=n.Hips,t=["L","R"].map((h,u)=>{let f=n["Thigh"+h],d=n["Boot"+h],p=n["Foot"+h];return{thigh:f,shin:d,foot:p,side:u?1:-1,upper:d.position.clone().normalize(),lower:p.position.clone().normalize(),a:d.position.length(),b:p.position.length(),ankle:new D,hip:new D}}),i=new D,s=new D,r=new D,o=new D,a=new Ct,l=new Ct,c=new Ct;return(h,u,f,d,p,x,g)=>{let m=Fs(h),_=Us(h),v=.127+.41*Us(ua(g))-.009*Fs(ua(g))+.362*Us(Vc(g))-.024*Fs(Vc(g));e.position.set(-.022*m*u,v-u*(.051+.019*Us(2*h)+.013*f),0),e.rotation.set(0,-_*u*x*.076,.029*m*u);for(let y of t){let{thigh:S,shin:w,foot:E,side:T,a:b,b:M,hip:C,ankle:N}=y;if(S.rotation.set(-ua(g),0,T*(.016-.035*g)),w.rotation.set(ua(g)+Vc(g),0,T*.026*g),E.quaternion.identity(),g>0&&(E.quaternion.multiplyQuaternions(S.quaternion,w.quaternion).invert(),E.rotateY(T*.086*g)),u<1e-4)continue;y.roll=tS(N,T,h,u,f,d,p,x),C.copy(S.position).applyQuaternion(e.quaternion);let k=N.x-C.x-e.position.x,V=N.z-C.z,G=N.y-C.y+Bg(mu(.1,(b+M-.001)**2-k*k-V*V));e.position.y=zg(e.position.y,G)}if(!(u<1e-4))for(let{thigh:y,shin:S,foot:w,side:E,a:T,b,hip:M,ankle:C,upper:N,lower:k,roll:V}of t){i.copy(C).sub(M).sub(e.position);let G=i.length();i.normalize(),s.set(E*.052+p*.2,0,1),s.addScaledVector(i,-s.dot(i)).normalize();let U=(T*T+G*G-b*b)/(2*G);r.copy(i).multiplyScalar(U).addScaledVector(s,Bg(mu(0,T*T-U*U))),o.copy(i).multiplyScalar(G).sub(r),a.setFromUnitVectors(N,r.normalize()),l.setFromUnitVectors(k,o.normalize());let W=ha(u,0,.34);y.quaternion.slerp(c.copy(e.quaternion).invert().multiply(a),W),S.quaternion.slerp(c.copy(a).invert().multiply(l),W),w.quaternion.slerp(c.setFromAxisAngle(Qb,V).premultiply(l.invert()),W)}}}var Hc=n=>n*1.95-.131,Hg=`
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
`,Gg=`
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
`;var nS=`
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
`,iS=`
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
`,sS=`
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
`;function Wg(n,e){Object.assign(n.uniforms,e),n.vertexShader=`attribute float cuff; uniform float seated; attribute float surfaceKind; varying vec4 vRest; varying vec3 vBody,vCastNormal; uniform float floorY;
`+n.vertexShader.replace("#include <skinnormal_vertex>",`#include <skinnormal_vertex>
`+Hg).replace("#include <project_vertex>",Og+`
#include <project_vertex>
      vRest=vec4(position,surfaceKind);
      vBody=transformed;
      vBody.y=(modelMatrix*vec4(transformed,1.)).y-floorY;`),n.fragmentShader=nS+n.fragmentShader.replace("#include <common>",`#include <common>
`+Gg).replace("#include <color_fragment>",iS).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
      roughnessFactor=mix(roughnessFactor,.39-.12*fresh-.09*bead,coat);
      roughnessFactor=mix(roughnessFactor,.153+.051*(1.-relief),steel);
      roughnessFactor=mix(roughnessFactor,.193+.027*relief-.08*wet,dip);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor=.97*steel;`).replace("#include <opaque_fragment>",sS)}var yp=n=>(n=Math.min(1,Math.max(0,n)),n*n*(3-2*n));function Xg(n){return yp(n/.092)*(1-yp((n-.151)/.177))}function qg(n=Math.random){let e=0,t=1/0,i=!1,s=1,r=0;return(o,a,l)=>{(a<t||a-t>.6)&&(e=a+1.35+n()*1.55,i=!1),t=a;let c=(a-e)*s;c>.35&&(i=!i&&n()<.16,e=a+(i?.095+n()*.08:2.05+n()*4.1),s=i?1.21:.94+n()*.2,r=(n()-.5)*.018);let h=1-yp(l);return o.set(h*Xg(c),h*Xg(c-r))}}function Yg(n,e,t){let i=n.attributes.position,s=new Tt(new Float32Array(i.count*4),4),r=new Tt(new Float32Array(i.count*2),2);for(let{rim:o,spans:a,lids:l}of e){let f=function(d,p,x){for(let g=d;g<d+p;g++){let m=Math.abs(i.getX(g)),_=i.getY(g),v=1;for(;v<o.length-1&&m>o[v][0];)v++;let y=o[v-1],S=o[v],w=Math.min(1,Math.max(0,(m-y[0])/Math.max(1e-6,S[0]-y[0]))),E=y[1]+w*(S[1]-y[1]),T=y[2]+w*(S[2]-y[2]),b=Math.min(1,Math.max(0,(m-c)/h)),M=o[0][1]-u*(1.78*b*(1-b)+.075*b);if(x==="iris"||x==="white"){x==="white"&&(t[3*g+2]=2);let k=65e-5;s.setXYZW(g,E-_+k,_-T+k,E-M+k+.001,M-T+k+5e-4);continue}let C=M+(_-E-.0023)*.56;x==="brow"?C=_-94e-5:x==="crease"?C=_-.0034*4*b*(1-b):x==="lower"?C=M+(_-T)*.75:x==="corner"?C=M+(_-(E+T)*.5)*.26:x==="wing"&&(C=M+(_-E-.003)*.45-9e-4);let N=C-_;x==="brow"?r.setXY(g,1,b*2-1):x!=="crease"&&r.setXY(g,-1,b*(1-b)*4),s.setXYZW(g,N,-Math.min(.00165,Math.abs(N)*.056),0,0)}},c=o[0][0],h=o.at(-1)[0]-c,u=Math.max(...o.map(d=>d[1]-d[2]));for(let[d,p]of a)f(d,p,"iris");for(let d of l)f(...d)}n.setAttribute("lidData",s),n.setAttribute("features",r)}var Kg=`
  vIris=irisLocal;
  float amount=position.x<0.?blink.x:blink.y;
  vLid=vec3(lidData.xy-amount*lidData.zw,amount);
  if(irisLocal.z<.5) transformed.yz+=amount*lidData.xy;
`,Zg=`
  if(vIris.z>.5 && vLid.z>.001){
    if(vLid.z>.987 || min(vLid.x,vLid.y)<0.) discard;
    outgoingLight*=1.-.22*(1.-smoothstep(0.,.0045,vLid.x))*smoothstep(0.,.24,vLid.z);
  }
`;var vp=[["\u81EA\u7136\u795E\u60C5",[0,0,0,0],[0,0,0,0],[0,0],0],["\u6E29\u67D4\u5FAE\u7B11",[.015,0,.0046,.26],[0,.002,.001,0],[.15,.15],0],["\u4FCF\u76AE\u7728\u773C",[.016,-.0012,.0058,.37],[0,.003,.001,.0055],[1,.03],0],["\u5F2F\u7738\u751C\u7B11",[.017,0,.006,.58],[0,.003,.002,.019],[1,1],0],["\u542B\u7F9E\u5782\u7738",[.009,0,.0018,.76],[-.003,.002,-.005,0],[.41,.41],-.002],["\u4FA7\u76EE\u6D45\u7B11",[.014,.0019,.003,.16],[5e-4,.003,.001,0],[.04,.16],.0044],["\u8BA4\u771F\u51DD\u89C6",[.013,0,-.002,.04],[-.001,-.004,.006,0],[.22,.22],0],["\u5B89\u9759\u5408\u773C",[.011,0,.001,.12],[0,0,-.001,.0015],[1,1],0]],fa=vp.map(n=>n[0]),Gc=n=>(n=Math.max(0,Math.min(1,n)),n*n*n*(n*(n*6-15)+10));function jg(n){let e=new lt(0,0,0,0),t=new lt(0,0,0,0),i=[0,0];n.mouth={value:e},n.expression={value:t},n.lipOrigin={value:new D},n.glance={value:0};let s=-1,r=1,o=0,a=new lt,l=new lt,c=[0,0],h=new lt,u=new lt;return(f,d)=>{let[,p,x,g,m]=vp[f]||vp[0];f!==s&&(r=s<0?1:0,s=f,a.copy(e),l.copy(t),o=n.glance.value,c[0]=i[0],c[1]=i[1],h.fromArray(p),u.fromArray(x)),r=d==null?1:Math.min(1,r+d),n.glance.value=o+(m-o)*Gc(r/.315),t.lerpVectors(l,u,Gc(r/.405)),e.lerpVectors(a,h,Gc((r-.046)/.46)),e.w=a.w+(h.w-a.w)*Gc(r/.58);let _=n.blink.value;for(let v=0;v<2;v++){let y=g[v]>c[v],S=Gc((r-.016*v)/(y?.295:.42));i[v]=c[v]+S*(g[v]-c[v]),_.setComponent(v,1-(1-_.getComponent(v))*(1-i[v]))}}}var _p=`uniform vec3 lipOrigin; uniform vec4 expression,mouth; uniform float glance;
`,Jg=`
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
`,$g=`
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
`;var rS=new fu,ls=n=>Math.min(1,Math.max(0,n)),da=(n,e,t)=>ls((n-e)/(t-e)),I=(n,e,t)=>{let i=da(n,e,t);return i*i*(3-2*i)},Wc=n=>Uint8Array.from(atob(n),e=>e.charCodeAt(0)).buffer;async function Mp(n){return(await rS.parseAsync(Wc(n),"")).scene}function Qg(n=Math.random){let e=!1,t=2.5+n()*2.5,i=0,s=1.6;return r=>{i+=r,i>=t+s&&(i-=t+s,e=!e,t=e?2+n()*2.5:3+n()*4);let o=I(i,t,t+s);return e?1-o:o}}function oS(n){let e=n.geometry,t=n.userData.eyeMap;if(!e.hasAttribute("irisLocal")){let s=e.attributes.position,r=new Float32Array(s.count*3);for(let{center:o,radius:a,spans:l}of t)for(let[c,h]of l)for(let u=c;u<c+h;u++)r[3*u]=(s.getX(u)-o[0])/a[0],r[3*u+1]=(s.getY(u)-o[1])/a[1],r[3*u+2]=1;Yg(e,t,r),e.setAttribute("irisLocal",new Tt(r,3))}let i=new D;for(let s of t)i.addScaledVector(new D().fromArray(s.center),.5);return i}var aS=`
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
`;function xu(n,e=0){let t=Ig(n),i={},s={seated:{value:0},metal:{value:0},coatHeight:{value:Hc(0)},rubber:{value:0},floorY:{value:0},variant:{value:e},imprint:{value:0},clock:{value:0},wet:{value:0},surface:{value:-1},fresh:{value:0},blink:{value:new ve},probe:{value:new D}},r=jg(s),o=new nn({vertexColors:!0,side:rn,roughness:.46,envMapIntensity:.46});o.onBeforeCompile=g=>Wg(g,s);let a=o.clone(),l=o.clone();a.onBeforeCompile=g=>{o.onBeforeCompile(g),g.vertexShader=_p+`attribute vec2 features; attribute vec3 irisLocal; attribute vec4 lidData; uniform vec2 blink; varying vec3 vIris,vLid;
`+g.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+Kg+Jg),g.fragmentShader=_p+`uniform float imprint; varying vec3 vIris,vLid;
`+g.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+$g).replace("#include <opaque_fragment>",aS+Zg+`
#include <opaque_fragment>`)},Object.assign(l,{onBeforeCompile:o.onBeforeCompile,transparent:!0,opacity:.41,depthWrite:!1}),t.traverse(g=>{if(i[g.name]=g,!!g.isMesh){if(g.material=g.name==="Silk"?l:g.name==="Portrait"?a:o,g.frustumCulled=!1,!g.geometry.hasAttribute("surfaceKind")){let m=new Uint8Array(g.geometry.attributes.position.count);for(let[_,v,y]of g.userData.regions)m.fill(y,_,_+v);g.geometry.setAttribute("surfaceKind",new Tt(m,1))}Fg(g)}});let c=oS(i.Portrait);s.lipOrigin.value.fromArray(i.Portrait.userData.lipAnchor);let h=c.clone().sub(i.Head.getWorldPosition(new D)),u=Vg(i),f=qg(),d=Ug(i),p=i.Spine.position.y;function x(g,{phase:m=0,inhale:_=0,walk:v=0,jog:y=0,stepLength:S=.543,lateral:w=0,forward:E=1,sit:T=0,freeze:b=0,wind:M=0,gesture:C=0,look:N=0,pitch:k=0,metal:V=0,gloss:G=0,rubber:U=0,wet:W=0,surface:B=-1,fresh:J=0,inspection:q=null}={}){q?s.probe.value.set(q.height-t.position.y,q.energy,q.pass):s.probe.value.y=0;let{sin:ee,cos:Ee}=Math,Me=1-b;s.metal.value=V,s.coatHeight.value=Hc(G),s.rubber.value=U,s.floorY.value=t.position.y,s.clock.value=g,s.wet.value=W,s.surface.value=B,s.fresh.value=J,f(s.blink.value,g,b),_&&s.blink.value.multiplyScalar(1-.61*_).addScalar(.61*_),i.Spine.position.y=p+.011*_,u(m,v,y,S,w,E,T),i.Skirt.rotation.set(-1.26*T-v*(.144+.036*Ee(m*2-.62)),-.035*v*ee(m-.62),-.046*v*ee(m-.29)),i.Skirt.scale.y=1+.52*T;let xe=v*(.054+.11*y)*E+.316*ee(Math.PI*T)+.038*T;i.Spine.rotation.set(-.038*T+.016*ee(g*2)*Me+xe-.032*_,-i.Hips.rotation.y*1.77,.012*ee(g)*Me-.048*v*ee(m-.18)-w*.056*v),i.Head.rotation.set(k-.027+.033*ee(g*1.54)*Me-xe*.75-.063*_,N+.029*ee(g*.81)*Me+i.Hips.rotation.y*.58,Me*ee(g*.83)*.038+v*(.017*ee(m)+w*.044));for(let[$,j]of[["L",-1],["R",1]]){let le=-Ee(m-.18)*j*v*E,de=C===1&&j===1||C===2?1:0;i["Arm"+$].rotation.set(le*(.294+.111*y)-.29*T-.89*de,.04*j,j*(.002+de*.25+.018*Me*ee(g*1.3)+.08*T+.058*v)+.078*w*v*Ee(m)),i["Sleeve"+$].rotation.set(-.07-T*.83-.93*de-v*(.102+.26*y)+le*.104,j*-.1,-j*(T*.42+.17*de)),i["Hand"+$].rotation.set(de*.56-.08*ee(g*2)*Me-.053*j*v*Ee(m-.36),0,0),i["Train"+$].rotation.set(.16*v+.026*ee(g*1.67)*Me+.043*v*Ee(m*2-.8),0,.048*v*ee(m-.88)),i["Hair"+$].rotation.set(.023+v*.101*E+ee(2*m-.5)*v*.027,M*.22+.031*ee(g*1.6)*Me,.026*ee(1.2*g)*Me+M*(.45+.09*ee(g*6))+v*(.052*ee(m-.65)-w*.09))}let Ce=I(T,.14,1);d(Ce,C),s.seated.value=I(T,.74,1)}return{model:t,pose:x,joint:i,fx:s,eyeOffset:h,expression:r}}var Xc=new D;function Ai(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Xc.copy(e),Xc[i]=0,Xc.normalize();let c=.5*o/(o+a),h=1-Xc.angleTo(n)/l;return Math.sign(Xc[t])===1?h*c:a/(o+a)+c+c*(1-h)}var yu=class n extends Si{constructor(e=1,t=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new D,c=new D,h=new D(e,t,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=u.length/6,x=new D,g=.5/o;for(let m=0,_=0;m<u.length;m+=3,_+=2)switch(l.fromArray(u,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[m+0]=h.x*Math.sign(l.x)+c.x*r,u[m+1]=h.y*Math.sign(l.y)+c.y*r,u[m+2]=h.z*Math.sign(l.z)+c.z*r,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/p)){case 0:x.set(1,0,0),d[_+0]=Ai(x,c,"z","y",r,i),d[_+1]=1-Ai(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),d[_+0]=1-Ai(x,c,"z","y",r,i),d[_+1]=1-Ai(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),d[_+0]=1-Ai(x,c,"x","z",r,e),d[_+1]=Ai(x,c,"z","x",r,i);break;case 3:x.set(0,-1,0),d[_+0]=1-Ai(x,c,"x","z",r,e),d[_+1]=1-Ai(x,c,"z","x",r,i);break;case 4:x.set(0,0,1),d[_+0]=1-Ai(x,c,"x","y",r,e),d[_+1]=1-Ai(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),d[_+0]=Ai(x,c,"x","y",r,e),d[_+1]=1-Ai(x,c,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var vu=class extends Dr{constructor(){super();let e=new Si;e.deleteAttribute("uv");let t=new nn({side:Rn}),i=new nn,s=new Bi(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new ft(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Ts(e,i,6),a=new Ut;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new ft(e,pa(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new ft(e,pa(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new ft(e,pa(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new ft(e,pa(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let f=new ft(e,pa(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new ft(e,pa(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function pa(n){return new Sc({color:0,emissive:16777215,emissiveIntensity:n})}var Ge=1055014,ct=2701385,Mt=3558757,dn=9019829,Yt=13227746,vt=13737577,zi=7403518,Ei=16745391,cr=527896,oe=Math.PI,ma=new Map,bp=new Map,qc=(n,e)=>(bp.has(n)||bp.set(n,e()),bp.get(n));function Pt(n,e=.37,t=.43){if(n?.isMaterial)return n;let i=[n,e,t].join();return ma.has(i)||ma.set(i,new nn({color:n,roughness:t,metalness:e})),ma.get(i)}var pn=n=>new Lt({color:n}),Ke=pn(zi),it=pn(Ei),In=pn(15793407),on=pn(16756848),fi=pn(8454076);function Os(n,e=.19){return new nn({color:n,transparent:!0,opacity:e,roughness:.19,metalness:.25,depthWrite:!1,side:rn})}function qt(n,e,t=0,i=0,s=0,r=0){return n.add(e),e.position.set(t,i,s),e.rotation.y=r,e}var Z=(...n)=>qt(n[0],new oi,...n.slice(1));function Bs(n,e,t,i,s,r,o=0){return qt(n,new ft(e,Pt(t)),i,s,r,o)}function L(n,e,t,i,s,r,o,a,l=0,c=0){let h=Bs(n,l?qc([s,r,o,l].join(),()=>new yu(s,r,o,1,l)):qc("unit",()=>new Si),a,e,t,i,c);return l||h.scale.set(s,r,o),h}function Ae(n,e,t,i,s,r,o,a=28){let l=Bs(n,qc("c"+a,()=>new hc(1,1,1,a)),o,e,t,i);return l.scale.set(s,r,s),l}function $e(n,e,t,i,s,r,o,a=!1){let l=Bs(n,qc("r"+s+"/"+r,()=>new Hr(s,r,8,64)),o,e,t,i);return a&&(l.rotation.x=-oe*.5),l}function Ot(n,e,t,i,s,r,o,a=0){let l=Bs(n,qc("sheet",()=>new li(1,1)),o,e,t,i,a);return l.scale.set(s,r,1),l}function Qt(n,e,t,i,s,r=3,o=4){return qt(n,new Bi(s,r,o,1.65),e,t,i)}function ln(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let s=new kr(i);return s.colorSpace=Xt,s.anisotropy=4,s}function yn(n,e=!1){return new Lt({map:n,transparent:e,depthWrite:!e,side:rn})}function cS(n,e="",t="#c7ffff",i="#122738",s=62){let r=n+e+t+i+s;if(!ma.has(r)){let o=ln(768,176,(l,c,h)=>{i&&(l.fillStyle=i,l.fillRect(0,0,c,h)),l.fillStyle=t,l.textAlign="center",l.textBaseline="middle",l.font="bold "+s+'px "Microsoft YaHei",sans-serif',l.fillText(n,c/2,e?64:89,c-25),e&&(l.font="bold 29px Consolas, monospace",l.fillText(e,c/2,132,c-22))}),a=yn(o,!i);a.side=xn,ma.set(r,a)}return ma.get(r)}var Ht=(n,e,t,i,s,r,o="",a,l,c)=>Ot(n,e,t,i,s,s*176/768,cS(r,o,a,l,c)),Sp=ln(128,128,n=>{let e=n.createRadialGradient(64,64,0,64,64,64);for(let[t,i]of[[0,1],[.14,.76],[.39,.27],[.7,.07],[1,0]])e.addColorStop(t,"rgba(255,255,255,"+i+")");n.fillStyle=e,n.fillRect(0,0,128,128)});function Rt(n,e,t,i,s,r,o,a){let l=qt(n,new ic(new Wo({map:Sp,color:s,transparent:!0,opacity:a,depthWrite:!1,blending:Cn})),e,t,i);return l.scale.set(r,o,1),l}function hs(n,e,t,i,s=1.35,r=.78){let o=Ot(n,e,t,i,s,r,new Lt({map:Sp,transparent:!0,color:459796,opacity:.88,depthWrite:!1}));return o.rotation.x=-oe/2,o}function e1(n,e,t=!0){let i=new aa(n),s=new vu;e.environment=i.fromScene(s,.045).texture,e.environmentIntensity=.8,i.dispose(),s.dispose(),e.add(new Ec(14806271,9867437,.88));let r=qt(e,new sr(16773606,1.52),-2.6,4.2,t?3.4:-3.4),o=qt(e,new sr(9166591,1.52),3,2,-4);return{key:r,rim:o}}function pt(n){n.updateWorldMatrix(!0,!0);let e=n.matrixWorld.clone().invert(),t=new Map;n.traverse(i=>{if(!i.isMesh||i.material.transparent)return;let s=i.geometry.uuid+i.material.uuid;t.has(s)||t.set(s,[]),t.get(s).push(i)});for(let i of t.values()){if(i.length<3)continue;let s=i[0],r=new Ts(s.geometry,s.material,i.length);i.forEach((o,a)=>{r.setMatrixAt(a,new at().multiplyMatrices(e,o.matrixWorld)),o.removeFromParent()}),n.add(r)}}var Vi=yn(ln(512,64,n=>{n.fillStyle="#19232c",n.fillRect(0,0,512,64),n.fillStyle="#e59c40",n.transform(1,0,-.7,1,0,0);for(let e=0;e<600;e+=64)n.fillRect(e,0,31,64)})),Xe=Pt(7832720,.8,.26);function ga(n,e,t,i,s,r){L(n,0,-.135,i,e,.24,t,Ge);for(let o=-e/2+s/2;o<e/2;o+=s)for(let a=-t/2+s/2;a<t/2;a+=s)L(n,o,-.048,a+i,s-.01,.096,s-.01,r)}function Jn(n,e,t,i,s){let r=new It,o=new Float32Array(e*3);for(let a=0;a<o.length;a++)o[a]=(Math.random()-.5)*t[a%3];return r.setAttribute("position",new Tt(o,3)),qt(n,new Br(r,new ir({map:Sp,color:i,size:s,transparent:!0,opacity:.65,depthWrite:!1,blending:Cn})))}var sn=80,kn=154,lr=1.5,Mu=n=>n>=46&&n<180,so=(n,e)=>n===55?I(e,0,lr):n>55?1-I(n,55.08,58.1):0,xa=(n,e=!1)=>I(n,6.15,8.43)*(e?1:1-I(n,66.18,68.55)),bu=n=>I(n,64,64.38)*(1-I(n,65.89,66.27)),ya=66.82,wp=n=>!!n&&n.sec>=26.5&&n.sec<=64;function Yc(n){return n?.step===3?"oathDistance":n?.step===2&&n.mode!=="retry"&&n.mode!=="wash"?"testDistance":"distance"}var Kc={distance:.1,testDistance:.25,oathDistance:.5};function Zc(n){let e=Yc(n);return n?.[e]??Kc[e]}var Su=n=>!!n&&(n.mode==="align"||n.mode==="fit");function wu(n){return .48*I(n,46,50)+.52*I(n,56,61)-.62*I(n,68,79)+.16*I(n,121,130)-.38*I(n,141,148)-.16*I(n,166,176)}var Tp=[[28,-.69,.079],[30,.72,.105],[32,-.47,.058],[34.2,.76,.09],[37,-.74,.089],[39.6,.48,.071],[42.8,.76,.099],[44.7,-.55,.066],[47.57,.72,.103],[50.81,-.61,.083],[53.42,.64,.084],[56.5,-.64,.105],[60.57,.64,.084],[63,-.54,.078]],$n=[["cvQ1",["\u4ECD\u8981\u81EA\u5DF1\u79FB\u52A8","\u4FDD\u6301\u6446\u597D\u7684\u59FF\u52BF","\u60F3\u6362\u4E2A\u59FF\u52BF"],1],["cvQ2",["\u62D2\u7EDD\u8C03\u6574","\u53EA\u63A5\u53D7\u81EA\u5DF1\u8C03\u6574","\u63A5\u53D7\u8C03\u6574\u4E0E\u5C55\u793A"],2],["cvQ3",["\u613F\u610F\u88AB\u6536\u85CF","\u4ECD\u8981\u72EC\u7ACB\u884C\u52A8","\u62D2\u7EDD\u88AB\u5E26\u8D70"],0]];function us(n){let e=$n[n.slot][2];return n.mistakes>=2?[e]:[0,1,2].filter(t=>t===e||!(n.rejectedMask&1<<t))}var lS={answer:["\u56DE\u7B54\u95EE\u9898","\u5728\u76EE\u955C\u5185\u9009\u62E9\u7B54\u6848"],confirm:["\u786E\u8BA4\u590D\u8FF0","\u9010\u53E5\u786E\u8BA4\u5BA3\u8A93\u8BCD"],gear:["\u88C5\u5907\u9009\u62E9","\u9009\u62E9\u76EE\u955C\u4F69\u6234\u65B9\u5F0F"]},Hi=[];function Kt(n,e,t="",i=0,s=0){Hi.push({at:n,mode:e,voice:t,slot:i,seconds:s})}Kt(0,"arrival","v23");Kt(6,"align","",0,.6);Kt(6.48,"fit","",0,2.57);Kt(8.5,"pulse","",0,6);Kt(14.5,"lock","cvLock",0,6);Kt(20.5,"release","",0,4);Kt(24.5,"into","cvInto",0,2);var t1=["cvWash1","cvWash2","cvMeter1","cvWash3","cvWash4","cvMeter2","cvWash5"];t1.forEach((n,e)=>Kt(26.5+e,"wash",n));Kt(33.5,"test","cvTest");$n.forEach(([n],e)=>{let t=36+e*5;Kt(t-1.25,"ask","cvAsk",e),Kt(t-1,"question",n,e),Kt(t,"answer","",e);for(let[i,s]of Array.from(e===2?"abcd":"abc").entries())Kt(t+.01+i,"reply","cvR"+(e+1)+s,e)});Kt(50,"pass","cvPass");Kt(51,"pass","cvGood");Kt(52,"oath","cvRepeat");for(let n=0;n<3;n++)Kt(53+n*2,"lead","cvLead"+(n+1),n),Kt(54+n*2,"confirm","",n),Kt(54.01+n*2,"speak","cvOath"+(n+1),n);Kt(60,"written","cvWritten",2);var hS=Hi.length;Kt(60.4,"implant","cvChip",2,6.4);var Ap=n=>n?.mode==="implant"?Math.min(1,Math.max(0,(n.sec-60.4)/.4)):0;for(let n=1;n<=4;n++)Kt(60+n*.8,"end","cvEnd"+n);Kt(64,"gear");Kt(64.01,"exit","",0,9.99);Kt(74,"done");function Ep(n){let e=["cvWash3","cvWash4","cvWash5"][n.slot],t=n.errors===1?["cvMeter1",e,"cvMeter2"]:n.errors===2?["cvWash1","cvMeter1",e,"cvMeter2",e==="cvWash5"?"cvWash3":"cvWash5"]:t1;return[["reject","cvR"+(n.slot+1)+"x"+n.wrong],["regret","cvRegret"+(n.slot+1)],["retry","cvRetry"],...t.map(i=>["wash",i]),["ask","cvAsk"],["question",$n[n.slot][0]]]}function Rp(n){if(n.mode!=="answer"||n.age<5||n.age>22)return;let e=n.age>=15.5;if(!(!e&&n.age>=12))return{id:"cvHint"+(n.slot+1)+(e?"b":"a"),age:n.age-(e?15.5:5)}}function Tu(n){return n.mode!=="wash"||!n.span?0:(n.retry?Ep(n)[n.retry]?.[0]==="ask":Hi[n.node+1].mode==="test")?1-I(n.span-n.age,0,Math.min(n.span*.62,1.42)):0}function n1(n,e){let t=Rp(n);t&&t.age<e.bank.voices[t.id].duration&&e.cue(t.id,1,t.age)}var uS=n=>n<=6?0:n<33.5?1:n<52?2:n<60?3:n<=64?4:5,Wi=n=>n?.mode==="gear",Gi=n=>!!n&&n.sec>=8.5&&n.sec<26.5,di=n=>!!n&&n.sec>=8.5&&n.sec<=64;function ks(n){let e=lS[n.mode];return e?[n.sec,...e]:null}function Cp(n){return n.mode==="implant"?"\u8111\u5185\u63A7\u5236\u82AF\u7247\u690D\u5165":Gi(n)?"\u89C6\u89C9\u9501\u5B9A":n.mode==="reject"?"\u539F\u4EBA\u683C\u56DE\u590D":n.mode==="regret"?"\u56DE\u590D\u5224\u5B9A":n.retry?"\u5F3A\u5316\u6E05\u6D17":n.written&&!Wi(n)&&n.step===4?"\u4EBA\u5076\u6A21\u5F0F\u5199\u5165":["\u76EE\u955C\u63A5\u9A73",n.mode==="fit"?"\u76EE\u955C\u63A5\u9A73":"\u6F5C\u5728\u53CD\u6297\u6E05\u6D17","\u539F\u4EBA\u683C\u6D4B\u8BD5","\u786E\u8BA4\u4E0E\u5BA3\u8A93","\u88C5\u5907\u9009\u62E9",n.keepVisor?"\u7EE7\u7EED\u4F69\u6234":"\u5378\u4E0B\u76EE\u955C"][n.step]}function _u(n,e){let{at:t,mode:i,slot:s,voice:r}=Hi[e];r==="cvWash1"&&(n.washStart=n.driftStart=n.motion),Object.assign(n,{node:e,mode:i,slot:s,voice:r,sec:t,age:0,choice:0,step:uS(t),retry:0,matched:t>=50?3:t>=34.75?s:0,locked:t>=60?3:t>=53?s:0,written:t>=60}),i==="answer"&&(n.choice=us(n)[0])}function no(n=0){let e={version:4,motion:0,nudge:0,washStart:0,mistakes:0,driftStart:0,...Kc},t=Hi.findLastIndex(s=>s.at<=n);_u(e,Math.max(0,t));let i=Hi[e.node];return!ks(e)&&i.mode!=="done"&&(e.sec=n,e.offset=(n-i.at)/(Hi[e.node+1].at-i.at)),e}function i1(n){for(let[s,r]of Object.entries(Kc))n[s]=Number.isFinite(n[s])?Math.max(0,Math.min(1,n[s])):r;if(n.driftStart??=n.washStart||0,n.retry&&!n.errors&&(n={...n,errors:1,retry:[0,3,5,7,8][n.retry]}),n.mistakes??=n.errors||0,n.errors&&Number.isInteger(n.wrong)&&(n.rejectedMask??=1<<n.wrong),n.mode==="answer"&&!us(n).includes(n.choice)&&(n.choice=us(n)[0]),n.version===4)return n;if(n.version===3||n.version===2){if(n.mode==="mount"||n.mode==="fit")return no(n.sec);let s=n.node>=hS?n.node+1:n.node,r=n.mode==="written"?60+(n.sec-60)*.5:n.sec;return{...n,version:4,node:s,sec:r}}let e=n.sec,t=e<=8.5||e>=64?e:n.step===4?64:n.step===3?52:n.step===2&&e>=36?36+Math.min(2,n.matched||0)*5:e>=20?26.5:8.5,i=no(t);return i.keepVisor=!!n.keepVisor,Wi(i)&&(i.choice=n.choice===1?1:0),i}function io(n,e,t=1){if(n.mode==="answer"){n1(n,e);return}let i=Hi[n.node].seconds,s=e.bank.voices[n.voice]?.duration||0,r=e.bank.voices[n.voice]?.who==="C",o=i?Math.max(1,s/(i-.09)):n.age>0&&n.rate?n.rate:Math.min(t,r?1.08:1.16);n.rate=o,n.span=i||s/o+(r?.54:.22),n.offset&&(n.age=n.span*n.offset),n.voice&&n.age*o<s&&e.cue(n.voice,o,n.age*o),n.offset=0}function jc(n){Gi(n)&&!n.nudge&&(n.nudge=.56)}function s1(n,e){if(n.mode==="answer"){let t=us(n);n.choice=t[(t.indexOf(n.choice)+e+t.length)%t.length]}Wi(n)&&(n.choice=(n.choice+e+2)%2)}function r1(n,e,t,i=1){if(!ks(n))return!1;let s=t??n.choice;if(Wi(n)){if(s!==0&&s!==1)return!1;n.keepVisor=s===0,e.play("button",.45)}else if(n.mode==="answer"){if(!us(n).includes(s))return!1;if(s!==$n[n.slot][2]){n.mistakes=(n.mistakes||0)+1,n.errors=n.mistakes,n.mistakes===1&&(n.firstMiss=[n.slot,s]),n.wrong=s,n.rejectedMask=(n.rejectedMask||0)|1<<s;let[r,o]=Ep(n)[0];return Object.assign(n,{retry:1,mode:r,voice:o,age:0}),e.play("button",.31,.72),io(n,e,i),!0}n.errors=0,n.rejectedMask=0,delete n.wrong,e.play("bell",.48,.92+n.slot*.14)}else e.play("button",.52);return _u(n,n.node+1),io(n,e,i),!0}function Ip(n,e,t){if(n.retry){let i=Ep(n)[n.retry];if(i){let[s,r]=i;Object.assign(n,{mode:s,voice:r,age:0,retry:n.retry+1}),s==="retry"?(n.washStart=n.motion,e.play("sweep",.37,.86+n.errors*.08)):s==="wash"&&(e.play("probe",.14+.04*n.errors,.82+.07*n.retry,n.retry%2?.56:-.56),n.errors===2&&n.retry===7&&e.play("stars",.32,.85))}else _u(n,n.node)}else n.mode==="speak"&&e.play("latch",.45,1+n.slot*.11),n.mode==="reply"&&Hi[n.node+1].mode!=="reply"&&e.play("bell",.32,1.2),_u(n,n.node+1),n.mode==="written"&&e.play("power",.53),n.mode==="implant"&&e.play("equip",.32,.86);io(n,e,t)}function Pp(n,e,t,i){if(n.nudge=Math.max(0,n.nudge-e),n.motion+=e,n.retry&&(n.mode==="retry"||n.mode==="wash")&&(n.extraTurn=(n.extraTurn||0)+e*(.2+.09*n.errors)),n.mode==="answer"){let o=n.age;n.age+=e,(o<5&&n.age>=5||o<15.5&&n.age>=15.5)&&n1(n,i);return}if(ks(n)||n.mode==="done")return;n.span||io(n,i,t),n.age+=e;let s=n.sec;if(n.errors===2&&(n.mode==="retry"||n.mode==="wash")){let o=n.mode==="retry"?[[.17,"magnet",.24,.87,-.82],[.29,"magnet",.24,1.1,.82]]:n.retry===8?[[.19,"sweep",.25,.86],[.45,"latch",.28,1.08],[.48,"bell",.26,1.21]]:[];for(let[a,l,c,h,u]of o)n.age-e<a*n.span&&n.age>=a*n.span&&i.play(l,c,h,u)}let r=n.age+1e-7>=n.span&&(Gi(n)||!n.voice||i.remaining(n.voice)<=0||n.age>n.span+1.5);if(!n.retry){let o=Hi[n.node].at,a=Hi[n.node+1].at;if(n.sec=o+(a-o)*Math.min(.99999,n.age/n.span),n.mode==="implant")for(let[l,c,h]of[[60.48,"press",1.17],[60.567,"latch",1.08],[60.637,"power",1.25],[60.703,"bell",1.14]])l>s&&l<=n.sec&&i.play(c,.38,h);for(let[l,c,h]of Tp)l>s&&l<=n.sec&&i.play(h>.09?"burst":"pearl",h>.09?1.17:1.62,1.2-h*2.8,c);for(let[l,c,h=.32,u=1,f=0]of[[.48,"press",.23],[2.8,"lower",.47,.88,-.13],[5.41,"stop",.42],[6.44,"press",.25],[7.88,"magnet",.48,1,-.54],[8.05,"magnet",.46,.95,.54],[8.36,"seal"],[9,"sweep",.19,1.26,-.42],[10.2,"probe",.23,.82,-.65],[11.98,"probe",.22,.96,.65],[13.16,"probe",.18,1.06,-.36],[14.5,"magnet",.24,1.17],[17.24,"stars",.22,.86,.35],[20.52,"sweep",.21,.89,.38],[64.22,"bell"],[66.21,"equip"],[68.56,"stop",.41]])l>s&&l<=n.sec&&!(l>66&&n.keepVisor)&&i.play(c,h,u,f)}if(r){let o=Gi(n)?Math.max(0,n.age-n.span):0;Ip(n,i,t),o&&Gi(n)&&(n.motion-=o,Pp(n,o,t,i))}}var _a=[[26,"\u5165\u573A\u767B\u8BB0","\u63A5\u5F85\u5927\u5385","\u6B65\u884C\u81F3\u4EAE\u706F\u7684\u7A7A\u4F4D"],[46,"\u6C14\u4F53\u5F15\u5BFC","\u6D17\u8111\u5BA4","\u5165\u5EA7\u540E\u5148\u91CA\u653E\u9999\u6C1B\uFF0C\u518D\u5B8C\u6210\u76EE\u955C\u540C\u6B65"],[180,"\u6D78\u6CE1\u6E05\u6D17","\u51C0\u5316\u5355\u5143","\u7B49\u5F85\u6DB2\u4F53\u6392\u7A7A"],[265,"\u91D1\u5C5E\u9AA8\u9ABC","\u7B2C\u4E00\u8F6C\u53F0","\u89C2\u5BDF\u5173\u8282\u786C\u5316"],[378,"\u6811\u8102\u6D82\u5E03","\u7B2C\u4E8C\u8F6C\u53F0","\u89C2\u5BDF\u8868\u9762\u6D82\u5C42"],[484,"\u70ED\u98CE\u5B9A\u578B","\u5E72\u71E5\u8231","\u7B49\u5F85\u6811\u8102\u5B9A\u578B"],[548,"\u4E73\u80F6\u6D78\u6E0D","\u6D78\u900F\u69FD","\u89C2\u5BDF\u4E73\u80F6\u6E17\u900F"],[626,"\u54C1\u8D28\u68C0\u9A8C","\u5149\u6805\u68C0\u6D4B\u7AD9","\u7B49\u5F85\u626B\u63CF\u7ED3\u679C"],[691,"\u6FC0\u5149\u523B\u7801","\u7F16\u53F7\u5DE5\u4F4D","\u5728\u5DE6\u4E0A\u81C2\u523B\u5370\u5546\u54C1\u6761\u5F62\u7801"],[707,"\u88C5\u5907\u914D\u5907","\u8BD5\u88C5\u955C","\u9009\u62E9\u76EE\u955C\u3001\u9879\u5708\u3001\u8033\u9970\u548C\u5C3E\u9970"],[712,"\u5C01\u88C5\u8D34\u6807","\u5305\u88C5\u7AD9","\u67E5\u770B\u5305\u88C5\u8FC7\u7A0B"],[764,"\u51FA\u8D27\u901A\u9053","\u8F6C\u8FD0\u4ED3","\u542C\u5B8C\u6700\u540E\u7684\u7559\u8A00"],[902,"\u5C55\u5385\u56DE\u6536","\u661F\u6708\u5C55\u5385","\u67E5\u770B\u5C55\u5385\u91CC\u7684\u4EF7\u7B7E"]],vn=[[45,"chair","\u5165\u5EA7\u5E76\u542F\u52A8","\u9760\u8FD1\u4E2D\u95F4\u4EAE\u706F\u7684\u5EA7\u6905"],[55,"breath","\u957F\u6309\uFF0C\u6DF1\u547C\u5438","\u9999\u6C1B\u5DF2\u91CA\u653E\uFF0C\u4FDD\u6301\u6309\u4F4F\u76F4\u5230\u5438\u6C14\u5B8C\u6210",lr],[187,"wash","\u542F\u52A8\u6E05\u6D17\u73AF","\u6E05\u6D17\u73AF\u5DF2\u5C31\u7EEA"],[263,"send","\u8E0F\u4E0A\u8F93\u9001\u53F0","\u79FB\u9001\u81F3\u751F\u4EA7\u7EBF"],[326,"pose","\u56FA\u5B9A\u9020\u578B","\u5DE6\u53F3\u6362\u59FF\u52BF\uFF0C\u4E0A\u4E0B\u6362\u8868\u60C5"],[427,"resin","\u957F\u6309\uFF0C\u55B7\u6D82\u6811\u8102","\u6309\u4F4F\u542F\u52A8\u55B7\u5934",lr],[554,"dip","\u89E3\u9664\u6D78\u6E0D\u69FD\u9501\u5B9A","\u542F\u52A8\u5347\u964D\u673A"],[700,"mark","\u957F\u6309\uFF0C\u6FC0\u5149\u523B\u7801","\u5DE6\u4E0A\u81C2\u5DF2\u5B9A\u4F4D \xB7 \u677E\u5F00\u6682\u505C",lr],[707,"fitting","\u786E\u8BA4\u88C5\u5907","\u4ECE\u955C\u4E2D\u67E5\u770B\u4F69\u6234\u6548\u679C"],[906,"light","\u89E6\u78B0\u7EFF\u706F","\u65B9\u5411\u952E\u65CB\u8F6C\u548C\u8C03\u8282\u9AD8\u5EA6"],[920,"price","\u7533\u8BF7\u56DE\u6536","\u5C55\u5385\u9648\u5217\u4E2D"]],Xi=n=>_a.findLastIndex(([e])=>n>=e),va=vn.findIndex(n=>n[1]==="mark"),Ru=n=>n.gate>va?1:n.gate===va&&n.time===700?ls(n.hold/vn[va][4]):0,Jc=n=>String(n).padStart(2,"0"),Cu=n=>n>=600&&n<623?623:n,hr=n=>n-Math.min(23,Math.max(0,n-600)),Qc=n=>Jc(Math.floor(hr(n)/60))+":"+Jc(Math.floor(hr(n)%60)),fS=[[311,320,358,374],[411,420,447,457],[482,489,542,547],[547,554,588,593],[641,652,688,697],[715,724,750,758]];function Iu(n){let e=0;for(let[t,i,s,r]of fS)e-=(I(n,t,i)-I(n,s,r))*Math.PI*.5;return e}var Au=[[265,286],[278,315],[282,327],[293,351],[296,362],[326,416],[375,423],[379,427],[391,447],[394,450],[422,495],[448,531],[454,534],[481,555],[487,567],[502,579],[513,589],[558,647],[575,655],[586,670],[600,681],[638,691],[644,698],[649,699.94],[654,700],[655,703],[657,710],[665,723],[675,746],[685,768]];function Pu(n){if(n<=265)return Au[0][1];let e=Au.findIndex(([o])=>o>n);if(e<1)return 768;let[t,i]=Au[e-1],[s,r]=Au[e];return i+(r-i)*da(hr(n),hr(t),hr(s))}function Lp(n){let e=[[265,1],[315,-9],[362,-9],[416,-23],[450,-23],[495,-36],[534,-36],[555,-49],[589,-49],[651,-67],[691,-67],[698,-73],[710,-73],[723,-82],[751,-82],[770,-92]],t=e.findIndex(([a])=>a>n);if(t<1)return t===0?1:-92;let[i,s]=e[t-1],[r,o]=e[t];return s+(o-s)*I(hr(n),hr(i),hr(r))}var Lu=n=>.541+1.73*I(n,327,351);function el(n){if(n<=655||n>=670.4)return null;let e=I(n,655,656.32)*(1-I(n,668.8,670.4)),t=I(n,656.24,660.83),i=I(n,661.79,666.38),s=I(n,660.79,661.84),r=I(n,666.56,667.13),o=.654+1.612*t-.21*I(n,660.79,661.43)-1.402*i,a=I(n,655.92,656.42)*(1-I(n,666.4,666.92));return{lift:e,height:o,energy:a,pass:s,ok:r}}var Du=n=>I(n,428,447),Eu=n=>.23+2.19*(I(n,560,567)-I(n,571,578));function Nu(n){return{inspection:el(n),metal:I(n,327,351)*(1-I(n,377,386)),gloss:Du(n),fresh:I(n,427,429)*(1-I(n,488,535)),rubber:ls((Eu(Math.min(n,567))-.541)/1.73)*(1-I(n,591,600)),wet:I(n,560,568)*(1-I(n,578,592)),surface:Eu(n)-.58,freeze:I(n,327,349),wind:.67*I(n,489,502)*(1-I(n,531,547)),sit:I(n,45,46.5)*(1-I(n,175,179))}}var $c=class{constructor(e=26){Object.assign(this,{time:e,gate:vn.findIndex(([t])=>t>=e),x:0,z:2.48,phase:0,walk:0,jog:0,angle:Math.PI,vx:0,vz:0,dirX:0,dirZ:-1,stepLength:.55,pose:0,fan:65,hold:0,pulse:0,spin:0,lift:0,returning:!1,real:0,elapsed:0}),this.kit={collar:!1,flower:!0,ears:"",tail:""},this.expression=0,this.chip=e>=kn,this.chipMark=!0,this.gate<0&&(this.gate=vn.length)}get waiting(){let e=vn[this.gate];return e&&this.time>=e[0]?e:null}get near(){return this.z<.1&&this.z>-1.09&&Math.abs(this.x)<.76}move(e,t,i,s,r=!1){if(i<=0)return;let o=Math.hypot(e,t),a=(s?2.64:1.46)/Math.max(1,o),l=1-Math.exp(-i*(o>.04?14:23));this.vx+=(e*a-this.vx)*l,this.vz+=(t*a-this.vz)*l,Math.hypot(this.vx,this.vz)<.025&&(this.vx=this.vz=0);let c=this.x+this.vx*i,h=this.z+this.vz*i,u=(d,p)=>Math.abs(d)<4.53&&p<4.65&&p>-3.15&&(p>.38||Math.abs(d)<(p<-.56?.98:1.09))&&!(Math.abs(d)<.663&&p<-1.07&&p>-2.27)&&!(d>3.16&&p>1.15&&p<3.72)&&!(d<-3.58&&p>1.55&&p<4.35);u(c,this.z)?this.x=c:this.vx=0,u(this.x,h)?this.z=h:this.vz=0;let f=Math.hypot(this.vx,this.vz);if(this.walk+=(I(f,.02,1.03)-this.walk)*(1-Math.exp(-i*17)),this.jog+=(I(f,1.5,2.62)-this.jog)*(1-Math.exp(-i*9)),f>.02){if(this.dirX=this.vx/f,this.dirZ=this.vz/f,!r){let x=Math.atan2(this.dirX,this.dirZ)-this.angle;this.angle+=Math.atan2(Math.sin(x),Math.cos(x))*(1-Math.exp(-i*15))}let d=r?Math.abs(this.dirX*Math.cos(this.angle)-this.dirZ*Math.sin(this.angle)):0,p=(.543+.157*this.jog)*(1-.37*d);this.stepLength+=(p-this.stepLength)*(1-Math.exp(-i*17)),this.phase+=Math.PI*f*i/this.stepLength}}advance(e,t){if(this.real+=e,this.elapsed+=e,this.waiting){this.pulse+=e;return}let i=Math.min(926,vn[this.gate]?.[0]??926,this.time+e*t);this.time=this.time<600&&i>=600?i+23:Cu(i)}accept(){let e=vn[this.gate];this.time=e[0]+.02,this.gate++,this.hold=0,this.pulse=0,e[1]==="price"&&(this.returning=!0)}cancel(){this.returning=!1,this.gate=vn.length-1,this.time=920}adjust(e){switch(this.waiting?.[1]){case"pose":this.pose=(this.pose+e+Ns.length)%Ns.length;break;case"light":this.spin=Math.max(-.58,Math.min(.58,this.spin+e*.18));break}}get readout(){let e=this.time,t=(i,s)=>Math.round(da(e,i,s)*100)+"%";return e<46?"01  /  03":e<180?e<80?"\u96FE\u5316  "+t(46,76):e<166?this.imprint?"\u540C\u6B65\u5B8C\u6210":"\u5F15\u5BFC\u5B8C\u6210":e<176.8?"\u6B63\u5728\u6392\u6C14":"\u79FB\u9001\u81F3\u6E05\u6D17\u8231":e<265?e<235?"\u6E05\u6D17  "+t(188,235):e<252?"\u6B63\u5728\u6392\u6DB2":"\u79FB\u9001\u5C31\u7EEA":e<378?"\u786C\u5316\u7387  "+t(327,351):e<484?"\u6D82\u5E03\u7387  "+Math.round(Du(e)*100)+"%":e<548?"\u5B9A\u578B\u7387  "+t(488,528):e<590?"\u6E17\u900F\u7387  "+t(555,585):e<626?"\u79FB\u9001\u8D28\u68C0":e<691?e<655?"\u7B49\u5F85\u626B\u63CF":e<661?"\u8868\u9762\u626B\u63CF  "+t(655,661):e<667?"\u5C3A\u5BF8\u6838\u9A8C  "+t(661,667):"\u68C0\u9A8C\u5408\u683C":e>=707&&e<712?"\u88C5\u5907\u914D\u5907":e<707?e<698?"\u79FB\u9001\u5B9A\u4F4D":e<700?"\u5BF9\u51C6\u5DE6\u4E0A\u81C2":e===700?"\u523B\u7801  "+Math.floor(Ru(this)*100)+"%":"DLF\u20139574  \xB7  \u5DF2\u523B\u5370":e<764?"\u5C01\u88C5  "+t(728,743):e<912?"DLF\u20139574":this.returning?"\u5373\u5C06\u56DE\u6536":"\u9648\u5217\u4E2D"}};var fs="9574",ro="9573",dS=[52,289,97,352,49,304,112,37,292,100];function Dp(n=fs){let e="";for(let t of[148,...Array.from(n,i=>dS[+i]),148]){e&&(e+="0");for(let i=8;i>=0;i--)e+=(i%2?"0":"1").repeat(t&1<<i?2:1)}return e}function zs(n,e,t,i,s,r=fs){let o=Dp(r);for(let a=0;a<o.length;a++)if(o[a]==="1"){let l=Math.round(a*i/o.length),c=Math.round((a+1)*i/o.length);n.fillRect(e+l,t,c-l,s)}}var pS=Dp(),o1=n=>Array.from(n.matchAll(/1+/g),e=>{let t=r=>(50+Math.round(924*r/n.length))/1024,i=t(e.index),s=t(e.index+e[0].length);return{left:i,right:s,u:(i+s)/2}}),Uu=o1(pS),mS=o1(Dp(ro));function a1(n,e=!1){let t=e?mS:Uu,i=n>=.806,s=Math.max(0,n-.035)/.771*t.length,r=Math.min(t.length-1,Math.floor(s)),{left:o,right:a,u:l}=t[r],c=r%2===0,h=Math.min(1,(s-r)/.886),u=.314+.624*(c?1-h:h),f=Math.max(0,Math.min(1,(n-.806)/.194)),d=Math.max(0,Math.min(1,(s-r-.886)/.114)),p=t[r+1]?.u??l;return{left:o,right:a,down:c,text:f,u:i?.213+.575*f:l+(p-l)*d,v:i?.168+.086*Math.sin(f*Math.PI*21):u,draw:i||n>=.035&&d===0}}function gS(n){let e=n.geometry,t=e.attributes,i=e.index.array,s=[],r=[],o=[],a=[],l=[],c=new Map;function h(f){if(c.has(f))return c.get(f);let d=t.position.getX(f),p=t.position.getY(f),x=t.position.getZ(f),g=Math.atan2(-d-.1145+.18*(p-1.23),x-.003),m=s.length/3;s.push(d,p,x);for(let _=0;_<4;_++)r.push(t.skinIndex.getComponent(f,_)),o.push(t.skinWeight.getComponent(f,_));return a.push(.5+(.995-g)/1.55,.5+(p-1.238)/.0235),c.set(f,m),m}for(let f=0;f<i.length;f+=3){let d=i[f],p=t.position.getY(d);if(t.surfaceKind.getX(d)!==1||t.position.getX(d)>-.083||p<1.18||p>1.276)continue;let x=h(d),g=h(i[f+1]),m=h(i[f+2]);Math.max(a[2*x],a[2*g],a[2*m])-Math.min(a[2*x],a[2*g],a[2*m])>1||[x,g,m].some(_=>Math.abs(a[2*_]-.5)<1.1&&Math.abs(a[2*_+1]-.5)<1.1)&&l.push(x,g,m)}let u=new It;return u.setAttribute("position",new ht(s,3)),u.setAttribute("skinIndex",new Lr(r,4)),u.setAttribute("skinWeight",new ht(o,4)),u.setAttribute("uv",new ht(a,2)),u.setIndex(l),u}function oo(n,e,t){let{index:i,attributes:{uv:s}}=n.geometry,r=new Fi,o=new D(e,t,0),a=new D;for(let l=0;l<i.count;l+=3){let c=i.getX(l),h=i.getX(l+1),u=i.getX(l+2);if(r.a.set(s.getX(c),s.getY(c),0),r.b.set(s.getX(h),s.getY(h),0),r.c.set(s.getX(u),s.getY(u),0),!r.containsPoint(o))continue;r.getBarycoord(o,a);let f=new D;return d=>(n.getVertexPosition(c,d).multiplyScalar(a.x),d.addScaledVector(n.getVertexPosition(h,f),a.y),d.addScaledVector(n.getVertexPosition(u,f),a.z),n.localToWorld(d))}throw Error("Missing upper arm surface at "+e+","+t)}function c1(n,e,t=fs){let i=new Ur(gS(n),e);return i.name="DLF-"+t,i.bind(n.skeleton,n.bindMatrix),i.frustumCulled=!1,i.layers.set(2),n.add(i),i}function xS(n){let e=I(n,727.72,732.8),t=I(n,733,737.28),i=I(n,737.27,738.32),s=I(n,739.32,739.87),r=I(n,739.79,742.62);return{opening:I(n,723.6,726.87)-I(n,735.19,737.77),cart:-4.59*(1-e),height:1.89*(1-t),face:.564+.247*(1-i),slide:.267*s,raise:1.89*r,lock:I(n,738.28,739.17)}}function l1(n,e){let t=Z(n,0,0,-82,oe/2),i=Z(t),s=[],r=[],o=[],a=[],l=-3.17,c=Z(t),h=Z(t);L(i,0,1.61,-5.45,2,3.22,.15,Ge),L(i,0,2.83,-4.17,1.85,.24,2.54,ct),L(i,0,.29,-3.01,1.53,.236,4.85,ct);for(let u=0;u<18;u++){let f=-5.1+u*.198;Ae(i,0,.394,f,.058,1.34,u%3?Xe:Mt,12).rotation.z=oe/2}for(let u of[-1,1]){L(i,u*1.64,1.5,l-.23,1.57,3,.36,ct,.05),L(i,u*1.64,1.515,l+.068,1.58,2.965,.16,Ge,.047),L(i,u*1.598,1.49,l+.17,1.119,2.598,.101,Mt,.045),L(i,u*.876,1.506,l+.136,.114,2.483,.248,Xe,.029),L(i,u*.83,1.506,l+.263,.022,2.327,.014,Ke);for(let p=0;p<8;p++)L(i,u*1.598,.669+p*.1,l+.223,.83,.041,.015,ct);Ht(i,u*1.598,2.22,l+.231,.878,"DLF    /    07","PACKAGING"),L(i,u*.911,1.459,-4.47,.19,2.6,1.89,Ge);for(let p=0;p<4;p++)L(i,u*.802,1.548,-5.1+p*.42,.045,2.1,.037,In);L(i,u*.71,.386,-3.352,.076,.108,3.94,vt),L(i,u*.71,.45,-3.352,.031,.011,3.94,Ke);let f=Z(t,0,0,l);s.push({door:f,s:u}),L(f,0,1.518,0,.864,2.378,.098,Mt,.018),L(f,0,1.54,.054,.694,2.072,.028,ct,.016),L(f,-u*.379,1.505,.071,.021,2.263,.019,on);for(let p of[.51,2.51])Ot(f,0,p,.072,.685,.072,Vi);for(let p of[1.07,1.34,1.61,1.88])for(let x of[-1,1])L(f,x*.128,p,.071,.298,.05,.018,Xe).rotation.z=x*u*.46;pt(f),a.push(L(t,u*.645,2.847,l+.244,.346,.058,.024,on));let d=Ae(t,u*.412,0,0,.046,1,Xe);r.push(d),L(i,u*.411,4.561,.801,.186,.354,.626,Mt,.036);for(let p of[.56,.25])Ae(i,p*u,4.435,.798,.063,.298,Xe);L(h,u*.414,2.447,.16,.136,.192,.199,dn,.031),L(h,u*.549,1.824,.15,.088,1.24,.086,Xe,.013),L(h,u*.549,1.81,.198,.025,1.074,.019,Ke);for(let p of[1.244,2.208]){L(h,u*.546,p,.133,.174,.184,.12,Ge,.028);let x=Z(h,u*.546,p,.111);Ae(x,0,0,-.034,.054,.096,vt).rotation.x=oe/2,Ae(x,0,0,-.074,.076,.025,ct).rotation.x=oe/2,$e(x,0,0,-.086,.053,.006,Ke),$e(x,0,0,.088,.048,.006,on)}for(let p of[.293,1.165,1.784]){let x=Z(e.pack,u*.587,p,.572);L(x,0,0,.039,.117,.096,.037,Xe,.01),L(x,0,0,.061,.084,.056,.013,vt,.005);let g=L(x,0,0,.07,.048,.012,.01,on);o.push({clip:x,s:u,y:p,light:g})}}L(i,0,2.839,l+.042,1.897,.298,.34,Mt,.05),Ot(i,0,2.751,l+.216,1.485,.068,Vi),L(i,0,4.758,.825,1.57,.145,.96,ct,.028),L(h,0,2.411,.164,1.308,.176,.208,Ge,.032),Ot(h,0,2.412,.271,.581,.104,Vi),L(h,0,2.365,.082,.838,.052,.036,Yt),L(c,0,1.5,-.49,1.182,1.808,.091,ct,.046);for(let u of[-1,1])L(c,.489*u,1.5,-.55,.073,1.74,.06,Xe);return pt(h),pt(i),(u,f)=>{t.visible=u>692&&u<765;let d=xS(u);if(e.update(u),u<740&&(e.pack.rotation.y=oe/2),e.pack.position.set(d.cart,.49,u<733?-82:f),!!t.visible){for(let{s:p,door:x}of s)x.position.x=p*(.43+.9*d.opening);for(let p of a)p.material=d.opening>.98?fi:on;c.position.z=d.cart-4.59*I(u,732.82,735.96),e.lid.position.set(0,d.height,d.face-d.cart),h.position.set(0,d.height+d.raise,d.face+d.slide);for(let p of r){let x=h.position.y+2.446;p.scale.y=4.59-x,p.position.set(p.position.x,(x+4.59)/2,h.position.z+.16)}for(let{clip:p,s:x,y:g,light:m}of o){let _=I(d.lock,(1.8-g)*.31,.51+(1.8-g)*.31);p.position.x=x*(.562+.091*(1-_)),p.rotation.y=x*1.36*(1-_),m.material=_>.93?fi:on}}}}function h1(n,e,t){let i=Z(n),s=[],r=Qt(n,0,.264,-.412,zi,.49,2.28),o=Z(e,0,1.73,5.137,oe);for(let c=-3;c<=3;c++)if(L(o,c*1.343,0,0,1.318,3.26,.058,c?ct:Ge,.022),L(o,c*1.343,1.266,.043,.782,.025,.036,c?Ke:it),c)for(let h=0;h<6;h++)L(o,c*1.343,-1.324+h*.069,.051,1,.029,.057,Mt);for(let c of[-1,1]){let h=3.14*c,u=Z(e,h,0,.132);L(u,0,1.313,0,1.479,1.98,.096,Xe,.046),L(u,0,1.313,.057,1.421,1.925,.043,Ge,.033);for(let d of[.388,.42])$e(u,0,1.536,.096,d,.006,d>.4?it:Xe);for(let d=0;d<28;d++){let p=Z(u,0,1.536,.096);p.rotation.z=d*oe/14,L(p,0,.481,0,.012,d%7?.042:.094,.007,d%7?Xe:it)}Ht(u,0,1.536,.106,1.192,c<0?"01":"03","","#ffbdd4","#101926",159),Ht(u,0,.74,.107,1.084,"\u4F7F \u7528 \u4E2D","IN SESSION","#f4e0e6","#101926");for(let d=0;d<4;d++)L(u,.17*d-.252,.468,.099,.122,.021,.005,d?Mt:it);L(e,c*1.249,1.32,-1.852,.057,2.434,3.41,Ge);for(let d=0;d<4;d++){let p=-.612-.82*d;L(e,c*1.214,1.421,p,.043,1.89,.781,Mt,.013),L(e,c*1.181,1.432,p-.375,.012,1.76,.015,Ke)}for(let d=0;d<5;d++)L(e,c*1.263,.42+d*.048,-2.212,.16,.029,2.42,dn);let f=Z(n,0,0,-.204);s.push(f),L(f,0,1.314,0,1.284,2.626,.107,ct,.037),L(f,0,1.314,-.055,1.225,2.513,.022,Ge,.009),L(f,-c*.575,1.342,-.087,.022,2.389,.015,Ke);for(let d=0;d<5;d++)L(f,0,.338+d*.1,-.079,.82,.037,.018,Mt);for(let d of[.273,2.344])L(f,0,d,-.088,1.02,.011,.012,vt);for(let d=0;d<2;d++){let p=Z(t,.916*c,.735+d*1.303,-3.574);L(p,0,0,0,.201,.384,.093,Xe,.03);for(let x of[-1,0,1])Ae(p,0,x*.106,.062,.036,.065,Ge,12).rotation.x=oe/2}}for(let c of[-1,1])L(i,c*.116,0,0,.311,.014,.081,In,0,.54*c),L(e,c*.435,.013,-.166,.035,.008,2.88,it),L(e,c*.713,.008,-1.75,.039,.014,.606,vt);let a=Qt(n,.25,1.893,-2.23,Ei,.6,2.49),l=Jn(n,124,[1.27,1.53,.48],16751841,.48);l.position.set(0,1.15,-3);for(let c of s)pt(c);return(c,h,u)=>{let f=u?I(u.sec,1.14,2.51):I(c,46,49)*(1-I(c,174,178));s.forEach((d,p)=>{d.position.x=(2*p-1)*(.647+1.32*(1-f))}),i.visible=c<46&&!u,i.position.set(0,.032,1.636-h%1.4),r.intensity=c<46?.91+.39*Math.cos(h*4):.14,a.color.set(c>68?16148451:Ei),a.intensity=(.79+.24*Math.cos(h*1.24))*(.61+f),l.visible=c>57&&c<83,l.material.opacity=.38*I(c,57,61)*(1-I(c,64,83)),l.position.z=-3.05+.9*I(c,57,66),l.rotation.z=.13*h}}function u1(n,e,t){for(let[d,p]of t){let x=p==="05"?it:p==="03"?on:Ke;for(let m of[-1,1]){let _=Z(e,m*1.05,.462,d);L(_,m*.73,-.29,0,.201,.354,2.43,Ge,.049);for(let v of[-1,1]){let y=Z(_,m*.64,-.424,v*1.076);Ae(y,0,.159,0,.131,.318,ct),Ae(y,0,.255,0,.102,.203,Xe),Ae(y,0,.295,0,.11,.047,x)}for(let v=0;v<11;v++){let y=Z(_,m*.097,0,0);y.rotation.y=v*oe/5.5,Ae(y,0,0,.116,.011,.013,vt,8)}}let g=Z(e,0,3.986,d);for(let m=0;m<3;m++)$e(g,0,m*.078,0,1.032+m*.054,.039,m===1?x:Xe,!0);Ae(g,0,.21,0,1.172,.126,ct,44);for(let m=0;m<12;m++){let _=Z(g,0,0,0,m*oe/6);L(_,0,.23,1.16,.105,.455,.127,dn,.021),L(_,0,.003,1.16,.079,.037,.079,x)}}for(let d=0;d<19;d++){let p=Z(e,-2.739,0,6-5*d);for(let x=0;x<2;x++){let g=2*x-1;for(let m=0;m<4;m++){L(p,.211*g,.02,.651*m,.381,.016,.532,ct);for(let _=0;_<6;_++)L(p,.211*g,.03,.651*m-.22+.087*_,.262,.014,.032,Ge)}}if(d%3===0)for(let x=0;x<6;x++){let g=Z(p,.98,0,-1.18+.181*x);Ae(g,0,.32,0,.037,.64,Xe,8),Ae(g,0,.51,0,.043,.12,on,8)}}let i=[];for(let d of[-1,1]){let p=Z(n,-.56,1.46,-9+d*1.16),x=Z(p);i.push({rig:x,p,side:d}),Ae(p,0,.656,0,.066,1.441,Xe,12),Ae(p,0,.119,0,.125,.343,Mt,12),$e(p,0,.251,0,.123,.016,Ke,!0),L(x,.292,0,0,.615,.205,.218,Yt,.045),Ot(x,.287,.008,.111,.312,.083,Vi),Ae(x,.529,0,0,.141,.251,vt).rotation.x=oe/2,L(x,.573,0,-d*.172,.298,.164,.316,Ge,.043),L(x,.565,0,-d*.342,.183,.061,.033,Ke),Rt(x,.565,0,-d*.37,zi,.39,.39,.71);let g=Z(e,-.56,3.172,-9+d*1.16);Ae(g,0,.056,0,.144,1.681,Mt,16),Ae(g,0,-.611,0,.162,.097,Xe),Ae(g,0,-.682,0,.148,.034,Ke)}let s=Z(n,0,.477,-9);for(let d=0;d<36;d++){let p=Z(s,0,0,0,d*oe/18);L(p,0,0,1.155,d%6?.078:.143,.018,.034,d%6?Xe:it)}pt(s);let r=Z(n,0,0,-9);$e(r,0,0,0,.715,.008,Ke,!0);for(let d=0;d<10;d++){let p=Z(r,0,0,0,d*oe*.2);L(p,0,0,.715,.112,.04,.047,Mt,.007),L(p,0,0,.689,.046,.012,.009,In)}pt(r),r.traverse(d=>{d.isMesh&&d.layers.set(1)});let o=Z(n,0,1.41,-36),a=new Lt({color:16768940,transparent:!0,opacity:.32,depthWrite:!1,blending:Cn});for(let d=0;d<49;d++){let p=L(o,0,0,0,.068+.203*Math.random(),.005,.006,a);p.userData={dx:Math.random()*3.13,y:Math.random()*1.75-.875,z:Math.random()*1.6-.8}}let l=Qt(n,-.98,1.98,-36,16747305,0,3.6),c=Qt(n,.65,1,-67,16726125,0,1.64),h=new He(6548223),u=new He(6619066),f=Jn(n,137,[1.088,.384,1.172],16751061,.042);return f.position.set(0,1,-9),(d,p,x,g=d,m=d)=>{let _=I(d,324,328)*(1-I(d,352,357)),v=Lu(d);s.rotation.y=d*.51,r.visible=_>.03,r.visible&&r.traverse(E=>{E.isMesh&&E.layers.set(d===x.time?1:0)}),r.position.y=v,r.rotation.y=p*1.63;for(let{p:E,rig:T,side:b}of i)E.position.y=3.08+(v-3.08)*_,T.rotation.y=b*(1-_)*1.48,T.rotation.z=.068*Math.sin(d*2.45)*_;f.visible=_>.72,f.material.opacity=.28,f.position.y=v,f.rotation.y=p*3;let y=I(g,494,498)*(1-I(g,529,537));if(l.intensity=y*(1.72+x.fan/37+.342*Math.sin(p*4)),o.visible=y>0,o.visible)for(let E of o.children){let{dx:T,y:b,z:M}=E.userData;E.position.set((p*(.95+x.fan/21)+T)%3.13-1.58,b+.068*Math.sin(p*5+T),M),E.rotation.z=.056*Math.cos(p*4+T)}let S=el(m),w=I(m,666.56,667.13)*(1-I(m,679,685));c.position.y=(S?.height??.654)+w*.52,c.intensity=(S?.energy??0)*.85+w*.46,c.color.set(16726125).lerp(h,S?.pass??0).lerp(u,w)}}var yS=new He(16726125),vS=new He(6548223),f1=new He(6619066),_S=new He(3763849);function d1(n){let e=Z(n,0,0,-67,oe/2),t=pn(16777215),i=pn(3763849),s=new Lt({transparent:!0,depthWrite:!1,side:rn,blending:Cn}),r=Z(e),o=(p,x,g,m,_,v)=>Bs(p,new Mc(x,x+g,40,1,m,_),v,0,0,0).rotation.x=-oe/2,a=[-1,1].map(p=>{let x=Z(r,p*.93,.463,.29);Ae(x,0,0,0,.189,.046,Ge,12),$e(x,0,.025,0,.157,.011,i,!0),Ae(x,0,.031,0,.125,.024,Xe,12);let g=Z(e,p*.93,.509,.29),m=Z(g);L(m,0,.96,0,.097,1.92,.096,ct,.015);for(let S of[-1,1])Ae(m,0,.952,.053*S,.014,1.904,Xe,12),L(m,-p*.049,.96,.023*S,.006,1.91,.009,i);for(let S=0;S<37;S++)L(m,0,.066+S*.05,.05,S%5?.031:.067,.005,.009,S%5?Yt:vt);L(m,0,1.903,0,.131,.108,.156,Xe,.02),L(m,0,1.942,0,.134,.014,.159,i),pt(m);let _=Z(g);L(_,0,0,0,.156,.176,.194,Ge,.02),L(_,-p*.073,0,0,.099,.133,.173,Xe,.014);for(let S of[-1,1])L(_,0,S*.084,0,.166,.022,.193,Yt,.007),L(_,0,0,S*.097,.076,.028,.007,t);for(let[S,w,E,T]of[[.13,.068,.059,cr],[.16,.058,.021,vt],[.18,.052,.021,t],[.197,.039,.022,Ge],[.212,.031,.015,t]])Ae(_,-p*S,0,0,w,E,T,20).rotation.z=oe/2;pt(_);let v=Rt(_,-p*.235,0,0,16777215,.394,.25,.68),y=Z(_,-p*.218,0,0);for(let S of[-1,1]){let w=L(y,-p*.174,0,-.116+S*.084,.42,.006,.006,s);w.rotation.y=p*(-.59+S*.38)}return{tower:g,mast:m,head:_,point:v,ray:y}});pt(r);let l=Z(e),c=Z(l),h=Z(l);for(let p=0;p<4;p++){o(c,.532,.009,p*oe/2+.093,1.382,s),o(h,.595,.017,p*oe/2+.2,.46,s);for(let x=0;x<6;x++){let g=p*oe/2+x*.115+.17;L(h,.577*Math.cos(g),0,-.577*Math.sin(g),x?.024:.058,.006,.009,s,0,g)}}let u=Z(e,0,.462,0),f=Z(u);for(let p=0;p<8;p++)o(u,.992,.014,p*oe/4,.697,i),o(f,.998,.024,p*oe/4,.618,t);let d;return(p,x)=>{let g=el(p);if(e.visible=p>622&&p<697,!e.visible)return;if(d!==x){d=x;for(let T of[l,...a.map(b=>b.ray)])T.traverse(b=>b.layers.set(x?1:0))}let{height:m=.654,lift:_=0,energy:v=0,pass:y=0,ok:S=0}=g||{},w=I(_,0,.93),E=I(p,666.56,667.13)*(1-I(p,683,688));t.color.copy(yS).lerp(vS,y).lerp(f1,S),i.color.copy(_S).lerp(t.color,_*.85).lerp(f1,E),s.color.copy(t.color),s.opacity=.83*v;for(let{tower:T,mast:b,head:M,point:C,ray:N}of a)T.visible=w>.001,b.scale.y=w,M.position.y=m-.509,M.scale.setScalar(I(_,.17,.64)),C.material.color.copy(t.color),C.material.opacity=.16+.63*v+.38*S,N.visible=v>.01;if(l.visible=v>.001,l.position.y=m,c.rotation.y=(p-655)*.57,h.rotation.y=-(p-655)*1.18,f.visible=p>666.57&&p<669.34,f.visible){let T=I(p,666.57,669.34);f.scale.setScalar(.598+.625*T),f.scale.y=1,f.position.y=.003,f.rotation.y=T*1.31}}}var p1=[[-9,"01","\u9AA8 \u9ABC \u6210 \u5F62","METAL CASTING"],[-23,"02","\u6811 \u8102 \u6D82 \u5E03","RESIN FINISH"],[-36,"03","\u70ED \u98CE \u5B9A \u578B","WIND TUNNEL"],[-49,"04","\u4E73 \u80F6 \u6D78 \u6E0D","LATEX BATH"],[-67,"05","\u54C1 \u8D28 \u68C0 \u9A8C","OPTICAL CHECK"],[-73,"06","\u6FC0 \u5149 \u523B \u7801","LASER MARKING"],[-82,"07","\u5C01 \u88C5 \u8D34 \u6807","PACKAGING"]];function ao(n,e,t,i,s,r,o,a,l=Ke){let c=Z(n,t,i,s,r);L(c,0,0,-.093,o+.15,a+.16,.17,Xe,.045),L(c,0,0,-.043,o+.049,a+.052,.076,Ge,.026);for(let h of[-1,1]){L(c,h*(o*.5+.05),0,.001,.014,a*.91,.011,l),L(c,0,h*(a*.5+.04),.002,o*.61,.009,.009,dn);for(let u of[-1,1])Ae(c,h*(o*.5+.021),u*(a*.5+.021),.014,.012,.021,vt,12).rotation.x=oe/2}return c.updateWorldMatrix(!0,!1),e.push({world:c.matrixWorld.clone(),width:o,height:a}),c}function MS(n,e,t){for(let i of[-1,1]){L(n,1.51*i,1.65,e,.52,3.3,1.12,Yt,.11),L(n,1.5*i,1.65,e+.57,.316,3,.045,ct,.036),L(n,1.42*i,1.63,e+.6,.039,2.9,.024,t),L(n,1.52*i,.55,e,.6,.5,1.2,Mt,.03);for(let s=0;s<5;s++)L(n,1.58*i,2.21+s*.08,e+.61,.1,.028,.024,dn);L(n,1.25*i,2.94,e,.43,.86,1,Yt,.035).rotation.z=i*.82}L(n,0,3.14,e,3.4,.61,1.09,Yt,.12),L(n,0,2.96,e+.53,2.4,.15,.12,Mt,.035),L(n,0,2.969,e+.601,1.85,.048,.012,t),Ot(n,0,3.26,e+.556,1.27,.086,Vi)}function m1(n,e,t,i){let s=Z(n,e,t,i,e<0?oe*.5:-oe*.5);Ae(s,0,0,-.2,1.12,.43,Ge,48).rotation.x=oe*.5;for(let[o,a,l]of[[1.1,.16,Yt],[.91,.04,Xe],[1.03,.027,Ke]])$e(s,0,0,0,o,a,l);let r=Z(s,0,0,.01);for(let o=0;o<10;o++){let a=Z(r);a.rotation.z=o*oe*.2,L(a,.49,.04,0,.72,.21,.023,Mt,.01).rotation.set(.31,0,.29)}for(let o=1;o<=6;o++)$e(s,0,0,.122,o*.143,.008,Xe);return Ae(s,0,0,.07,.23,.23,dn).rotation.x=oe/2,r}function Np(n,e=!1){let t=Z(n),i=Z(t);L(t,0,1,-.421,1.27,2.08,.06,9127535,.028);let s=new nn({color:14256557,emissive:5842497,metalness:.42,roughness:.33});for(let c of[-1,1]){L(t,.598*c,1,.061,.087,2.08,1.012,s,.023);for(let h of[-.308,.363,.49])L(t,c*.552,1,h,.018,1.966,.012,h===.363?it:vt);for(let h of[.27,1.16,1.787])L(t,.543*c,h,.455,.034,.072,.184,vt,.009),L(t,.525*c,h,.467,.011,.021,.099,In);L(i,.545*c,1,0,.118,2.052,.057,s,.008),L(i,.492*c,1,-.03,.012,1.935,.007,it),L(i,.561*c,1,-.03,.009,1.935,.006,vt),L(t,0,1+c*.995,.061,1.25,.09,1.016,s,.015),L(i,0,1+c*.927,0,.984,.073,.034,s);for(let h of[.101,1.899]){let u=L(i,c*.429,h,-.004,.028,.188,.059,vt);u.rotation.z=c*(h>1?1:-1)*oe/4}}Ot(i,0,1,0,1.058,1.931,Os(16758222,.086));let r=yn(ln(512,960,(c,h,u)=>{let f=c.createLinearGradient(0,0,h,u*.21);for(let[d,p]of[[0,0],[.19,0],[.194,.11],[.242,.048],[.244,0],[.25,.08],[.266,.04],[.27,0],[.72,0],[.724,.063],[.91,0]])f.addColorStop(d,"rgba(255,235,251,"+p+")");c.fillStyle=f,c.fillRect(0,0,h,u);for(let d of[0,1]){c.save(),c.translate(h*d,0),c.scale(1-d*2,1);let p=c.createLinearGradient(0,0,62,0);p.addColorStop(0,"#ff97c987"),p.addColorStop(1,"#ffd5e300"),c.fillStyle=p,c.fillRect(0,0,62,u),c.fillStyle="#ffddedba";for(let x=0;x<60;x++)c.fillRect(16,41+x*15,x%5?5:17,1.6);c.restore()}}),!0);Ot(i,0,1,-.002,.984,1.867,r);function o(c){let h=Z(i),u=Z(h,.329,1.254,-.006,oe);function f(p){let x=p.clone(!1);x.rotation.y+=oe,p.parent.add(x)}f(Ht(u,0,.041,0,.216,"DLF   /   "+c,"SEALED   \xB7   1:1","#ffdeee","#43293f",83));for(let p of[-1,1])L(u,p*.111,.041,0,.004,.054,.001,it);f(Ht(h,0,.24,.017,1.07,"DLF\u2013"+c+(c===fs?"    /    \u51B7\u73DE":""),"DOLLIFY   \u2022   GLOSS     1:1","#faf5ff","#321f39"));let d=yn(ln(970,168,(p,x,g)=>{p.fillStyle="#fff4ed",p.fillRect(0,0,x,g),p.fillStyle="#150d1a",zs(p,100,12,770,144,c)}));return d.side=xn,f(Ot(h,0,.445,.017,.773,.134,d)),h}let a=o(fs),l=e&&o(ro);return{pack:t,lid:i,update(c,h=!0){t.visible=h&&c>691&&c<768,i.position.z=.564,a.visible=c>739&&!this.leading,l&&(l.visible=c>739&&this.leading)}}}function g1(n,e,t){let i=Z(n),s=Z(i),r=ln(256,256,U=>{U.fillStyle="#101725",U.fillRect(0,0,256,256);for(let W=0;W<256;W+=32)U.fillStyle="#304055",U.fillRect(0,W,256,3),U.fillStyle="#0b101c",U.fillRect(0,W+4,256,2),U.fillStyle="#6a7990",U.fillRect(5,W+9,7,12),U.fillRect(244,W+9,7,12)});r.wrapT=es,r.repeat.y=88,L(s,0,.19,-43,1.94,.38,110,Ge),Ot(s,0,.399,-43,1.74,110,new nn({map:r,metalness:.27,roughness:.45})).rotation.x=-oe/2;for(let U of[-1,1])L(s,U*.94,.366,-43,.116,.094,110,2514341),L(s,U*.93,.415,-43,.023,.013,110,Xe);let o=[];for(let U=0;U<22;U++){let W=8-U*5,B=Z(i,0,0,W);o.push(B),L(B,0,-.092,0,10,.17,5,ct),L(B,0,4.93,0,10,.17,5,Ge),L(B,0,4.68,0,9.86,.22,.23,Mt);for(let J of[-1,1]){for(let q=-2;q<=2;q++)L(B,2.98*J,-.035,q,3.95,.07,.987,Pt(U<12?4545392:7438999,.23,.55)),L(B,J*1.315,.006,q,.035,.01,.976,vt),L(B,J*1.46,.011,q,.096,.013,.24,J===1?on:Ke);if(J===-1&&W===-82){for(let q of[-1,1])L(B,-4.47,1.465,1.718*q,.32,2.984,1.576,ct);L(B,-4.47,3.89,0,.32,1.9,5,ct),L(B,-3.68,3.11,0,1.48,.24,5,ct),L(B,-2.21,4.28,0,.3,.044,3.87,In);continue}L(B,J*4.58,2.34,0,.19,4.9,5,ct),L(B,J*4.4,2.42,0,.26,4.44,4.955,Mt,.048);for(let q of[1.02,2.91,4.18])L(B,J*4.218,q,0,.088,.17,5,ct),L(B,J*4.157,q,0,.059,.034,5,q===2.91?Ke:vt);L(B,J*4.05,2.28,2.45,.37,4.64,.26,ct),L(B,J*3.7,3.1,0,1.45,.22,5,ct);for(let q of[3.48,3.88])Ae(B,J*3,q,0,.026,5,vt,8).rotation.x=oe*.5;for(let q of[-2.45,-1.22,0,1.21])L(B,J*3,3.536,q,.055,.81,.07,vt),L(B,J*2.945,3.44,q,.03,.21,.09,Xe);L(B,J*2.21,4.37,0,.43,.155,4.29,Mt,.046),L(B,J*2.21,4.28,0,.3,.044,3.87,In),L(B,J*1.235,4.328,0,.055,.034,5,U%4<2?Ke:it);for(let q=0;q<3;q++)Ae(B,J*(.19+q*.34),4.445,0,.11,5,q===2?vt:Xe,12).rotation.x=oe/2;L(B,J*1.079,.26,2.43,.16,.32,.66,Mt,.03),L(B,J*1.165,.26,2.43,.018,.04,.46,on);for(let q=0;q<8;q++)L(B,J*4.14,.47+q*.05,0,.112,.027,3.9,Ge)}Rt(B,-1.98,4.23,0,11987455,4.2,1.27,.29),pt(B)}for(let U of[-2,-16,-30,-42,-61,-76,-88])MS(s,U,U===-16||U===-76?it:Ke);for(let[U,W,B,J]of p1){let q=W==="02"||W==="06"?it:Ke;Ae(s,0,.2,U,1.68,.4,2246269,56),Ae(s,0,.416,U,1.57,.05,ct,56),$e(s,0,.447,U,1.51,.014,q,!0),$e(s,0,.447,U,1.25,.016,Xe,!0);for(let xe=0;xe<48;xe++){let Ce=Z(s,0,.45,U,xe*oe/24);L(Ce,0,0,1.37,.018,.009,xe%4?.08:.175,xe%4?dn:q)}let ee=Z(s,-3.4,0,U,oe/2);if(U!==-82){L(ee,0,1.5,0,4.35,2.98,.41,Ge,.15);for(let xe of[-1,1]){Ht(ee,xe*1.387,2.49,.219,.827,"DLF    /    "+W,J,"#adcbd9","#152133",75);for(let Ce=0;Ce<9;Ce++)L(ee,xe*1.425,.496+Ce*.184,.219,.738,.071,.057,Mt);L(ee,xe*.903,1.51,.232,.022,2.363,.025,q)}L(ee,0,1.522,.178,1.674,2.497,.082,ct,.04);for(let xe=0;xe<4;xe++)L(ee,0,2.712-xe*.063,.232,1.27,.016,.04,Mt)}for(let xe of[-1,1])L(ee,xe*1.988,1.41,.21,.043,2.39,.06,q),L(s,xe*1.848,1.74,U-1.54,.18,3.49,.23,Xe,.028),L(s,xe*1.85,.915,U-1.41,.082,1.59,.056,q);let Ee=Z(s,0,3.56,U-1.6);L(Ee,0,0,0,4,.72,.22,Ge,.047),Ht(Ee,0,0,.117,2.75,W+"   /   "+B,J);for(let xe of[-1,1])L(Ee,xe*1.704,.66,0,.066,1.28,.1,Xe);let Me=Z(s,2.456,0,U,-oe/2);ao(Me,e,0,1.642,0,0,2.044,2.426,q);for(let xe of[-1,1]){let Ce=xe*1.649;L(Me,Ce,1.58,-.125,1.091,2.62,.193,ct,.04);for(let $=0;$<8;$++)L(Me,Ce,.658+$*.091,-.017,.873,.036,.024,Mt);Ht(Me,Ce,2.51,-.01,1.013,"UNIT    /    "+W,"ONLINE   \xB7   "+J),Ot(Me,Ce,1.734,-.014,.76,.093,Vi),L(Me,Ce,1.496,-.014,.76,.013,.022,q)}}let a=u1(i,s,p1);pt(s);let l=[m1(i,-1.93,1.47,-36),m1(i,1.91,1.47,-38.92)],c=Z(i,0,-1.64,-49),h=Os(787993,.8);h.metalness=0,h.roughness=.123,Ae(c,0,0,0,1.27,1.72,h,64);let u=[];for(let U=0;U<5;U++)u.push($e(c,0,.862,0,.375+U*.2,.004,Pt(7236498,.27,.18),!0));$e(c,0,.85,0,1.267,.056,Xe,!0);let f=Z(i),d=Os(7440035,.022);for(let U of[-1,1]){L(f,U*1.3,1.49,-49,.08,2.18,2.27,d);for(let W=0;W<2;W++){let B=-48-W*2;Ae(f,U*1.31,1.48,B,.062,2.23,Xe),Ae(f,U*1.31,1.47,B+.07,.017,2.13,fi)}}let p=Z(i,0,1.52,-23);p.rotation.y=.73;for(let U of[-1,1]){Ae(p,U*1.23,1.241,0,.046,1.23,Xe),Ae(p,U*1.23,1.957,0,.083,1.347,ct),Ae(p,U*1.23,1.31,0,.094,.072,Ke),L(p,U*1.23,0,0,.13,1.67,.39,dn,.048);for(let W=-.6;W<=.61;W+=.3)Ae(p,U*1.13,W,0,.068,.21,vt,12).rotation.z=oe/2,Ae(p,U*1.02,W,0,.04,.044,Ke,12).rotation.z=oe/2}let x=Jn(p,780,[1,1,1],16772840,.052),g=x.geometry.attributes.position,m=g.array.slice();g.setUsage(Oc),x.frustumCulled=!1;function _(U,W){let B=I(U,426.9,428)*(1-I(U,446.5,447.4)),J=.58+Hc(Du(U));if(p.position.y=1.52+B*(Math.max(1.19,Math.min(1.71,J))-1.52),p.rotation.y=.93+.196*B*Math.sin(U*.94),x.visible=B>.001,!x.visible)return;x.material.opacity=.39*B;let q=J-p.position.y;for(let ee=0;ee<g.count;ee++){let Ee=m[3*ee],Me=(W*(1.82+Ee*.48)+m[3*ee+1]+1)%1,xe=.3*Math.max(-2,Math.min(2,Math.round(q/.3+(ee*7%41/40-.5)*1.48))),Ce=.021+.295*Me,$=xe+(q-xe)*Me+.044*Me*(1-Me)+Ee*Ce;g.setXYZ(ee,(ee%2?1:-1)*(.996-Me*.91),$,m[3*ee+2]*Ce)}g.needsUpdate=!0}let v=d1(i),y=new Lt({color:16720964,transparent:!0,opacity:.81,blending:Cn}),S=Z(i);L(S,0,0,0,1.28,.007,1.28,new Lt({color:16732782,transparent:!0,opacity:.09,blending:Cn,depthWrite:!1})),L(S,.493,0,0,.012,.012,1.28,y),Rt(S,.493,0,0,16723542,1.48,.127,.48);let w=Np(i,!0),E=l1(i,w),T=[];S.traverse(U=>{(U.isMesh||U.isSprite)&&T.push(U)});let b=Z(i);L(b,0,.062,0,.78,.12,.756,Yt,.022),L(b,0,.11,0,.805,.025,.764,Xe,.006);for(let U=0;U<4;U++)Ht(Z(b,0,0,0,U*oe/2),0,.052,.381,.389,"D L F   /   9 5 7 4","","#203340","#c6d5df",82);hs(b,0,.128,0,.78,.68);let M=xu(t,2);i.add(M.model),M.model.name="DLF-"+ro,M.model.traverse(U=>{U.isSkinnedMesh&&(U.frustumCulled=!0,U.boundingSphere=new Fn(new D(0,.85,0),1.1))});let C=Z(i),N=[];L(C,0,.058,0,.8,.118,.77,Yt,.025),L(C,0,.033,0,.823,.057,.792,Ge,.013),L(C,0,.11,0,.78,.026,.748,ct,.01),hs(C,0,.128,0,.73,.64);for(let U=0;U<4;U++){let W=Z(C,0,0,0,U*oe/2);Ht(W,0,.064,.415,.365,"DLF   /   "+ro,"","#ffe3a4","#182033",81);for(let B of[-1,1])N.push(L(W,.283*B,.049,.414,.114,.016,.015,on)),L(W,.37*B,.077,.398,.021,.056,.031,vt)}let k=[-1,1].map(U=>{let W=Z(i,1.36*U,0,-88.6);L(W,0,1.56,0,2.76,3.11,.18,ct,.03),L(W,-U*1.31,1.46,.096,.033,2.79,.022,Ke);for(let B=0;B<11;B++)L(W,0,.15+B*.274,.096,2.5,.018,.01,Mt);return pt(W),W}),V=[Qt(i,-1.8,2.85,0,6015743,5,5),Qt(i,1.9,2.37,0,Ei,4,5)],G=Jn(i,320,[4.2,3.39,12],zi,.064);return{root:i,lead:M,turn(U){w.leading||(w.pack.rotation.y=U),b.rotation.y=U},update(U,W,B,J){let q=J?768:Pu(U),ee=Lp(q),Ee=q>=324&&q<357?q:U,Me=q>=426&&q<448?q:U,xe=q>=494&&q<537?q:U,Ce=q>=555&&q<592?q:U,$=q>=622&&q<697?q:U;v($,$===U),a(Ee,W,B,xe,$);let j=J?-7.8:Lp(U),le=J?-10.5:j;for(let ce of o)ce.visible=Math.abs(ce.position.z-le)<(J?18:30);r.offset.y=-j*.8,b.position.set(0,.455,j);for(let[ce,Ne]of V.entries())Ne.position.z=j+(J?ce?-1:.85:-1);V[0].color.set(U>553&&U<590?10268671:6015743),l.forEach(ce=>{ce.rotation.z=W*(B.fan*.139+.3)}),_(Me,W),c.position.y=Eu(Ce)-.86,d.opacity=.016+.08*(I(Ce,560,567)-I(Ce,571,578));for(let[ce,Ne]of u.entries())Ne.scale.setScalar(.988+.027*Math.sin(W*2.68-ce*.97)),Ne.position.y=.863+.0021*Math.cos(W*2.68-ce*.97);if(S.visible=Ee>327&&Ee<352,S.position.set(0,Lu(Ee),-9),S.visible)for(let ce of T)ce.layers.set(Ee===U?1:0);if(M.model.visible=C.visible=!J&&q<768,M.model.visible){let ce=Nu(q),Ne=oe+Iu(q);M.model.position.set(0,.58,ee),M.model.rotation.y=Ne,M.pose(W,{...ce,gesture:3}),M.expression(1,null),C.position.set(0,.455,ee),C.rotation.y=Ne;for(let O of N)O.material=q>=670?fi:Math.abs(Math.sin(Ne))>.9?Ke:on}w.leading=q>691&&q<768;let de=w.leading?q:U;w.leading&&(w.pack.rotation.y=M.model.rotation.y),E(de,w.leading?ee:j);let ye=I(de,748,754)*(1-I(de,763,767));for(let ce=0;ce<2;ce++)k[ce].position.x=(ce?1:-1)*(1.36+ye*1.54);return G.position.set(0,1.38+.31*Math.sin(W*.5),j-2),G.rotation.z=W*.06,j}}}var x1=[["\u88C5\u5907",[["visor","\u6D17\u8111\u76EE\u955C \xB7 \u5E26\u53E3\u90E8\u88C5\u7F6E","M2 5q10-3 20 0v5q-1 4-6 3l-4-2-4 2q-5 1-6-3z M6 8h6m2 0h4 M3 12q1 5 6 6m6 0q5-1 6-6 M9 18a3 3 0 1 0 6 0a3 3 0 1 0-6 0"],["visor","\u6D17\u8111\u76EE\u955C \xB7 \u65E0\u53E3\u90E8\u88C5\u7F6E","M2 7q10-3 20 0v6q-1 5-6 3l-4-2-4 2q-5 2-6-3z M6 10h6m2 0h4","Open"],["collar","\u6807\u8BC6\u9879\u5708","M3 6q9 4 18 0v6q-9 4-18 0z M12 14v2 M9 18a3 3 0 1 0 6 0a3 3 0 1 0-6 0"]]],["\u5934\u9970",[["ears","\u62DF\u771F\u732B\u8033","M3 19 4 4l6 6h4l6-6 1 15 M7 14l-1-4 3 3m6 0 3-3-1 4","cat"],["ears","\u72AC\u8033","M8 8q4-3 8 0M9 6Q6 2 3 10t2 10q3-1 4-14zm6 0q3-4 6 4t-2 10q-3-1-4-14z","dog"],["ears","\u72D0\u8033","M4 19Q0 12 3 2l8 10h2l8-10q3 10-1 17M7 16l-2-6m12 6 2-6","fox"],["flower","\u7D2B\u6676\u5934\u82B1","M12 10Q6 3 12 1Q18 3 12 10 M14 11Q19 3 23 9Q22 15 14 11 M13 14Q23 15 18 22Q12 22 13 14 M11 14Q12 22 6 22Q1 15 11 14 M10 11Q2 15 1 9Q5 3 10 11 M10 12a2 2 0 1 0 4 0a2 2 0 1 0-4 0"]]],["\u5C3E\u9970",[["tail","\u732B\u5C3E\u5DF4","M4 18Q18 22 16 10Q14 1 20 3M4 21Q22 25 19 10L19 7Q22 7 20 3","cat"],["tail","\u72D7\u5C3E\u5DF4","M3 17q6 1 8-8t9-5q5 7-2 10-4 0-2-5Q12 23 3 20Z","dog"],["tail","\u72D0\u72F8\u5C3E\u5DF4","M3 20Q2 9 11 8Q19 7 21 2Q23 19 3 20ZM13 8l-2 4 4-1-1 4 4-1","fox"]]]],fE=[...x1.flatMap(([,n])=>n.map(e=>e[1])),"\u6458\u4E0B\u76EE\u955C","\u5378\u4E0B\u9879\u5708","\u53D6\u4E0B\u5934\u9970","\u53D6\u4E0B\u5C3E\u9970","\u5168\u90E8\u5378\u4E0B"],bS={visor:11,collar:12,ears:13,flower:13,tail:14,reset:15},Fu=Math.PI/2,co=n=>Math.atan2(Math.sin(n),Math.cos(n));function y1(n,e,t){let i=Array.from(n("fitViews").children);new ResizeObserver(()=>{n("fitting").hidden||n("hud").style.setProperty("--kit-size",n("fitting").offsetHeight+"px")}).observe(n("fitting"));function r(f,d,p=0){f.kitAngle=co(d),f.kitFrame=p,f.kitClose=!!p}function o(f){let d=e(),p=+f.dataset.frame||0;d.waiting?.[1]==="fitting"&&(r(d,p===3?Math.PI+.46:p?0:Fu*Number(f.dataset.turn),p),t(),h(d))}for(let f of i)f.onclick=()=>{f.blur(),o(f)};let a=[],l=(f,[d,,,p])=>d==="visor"?!!f.keepVisor&&!!f.visorOpen==!!p:p?f.kit[d]===p:!!f.kit[d];function c(f){let d=e();if(d.waiting?.[1]!=="fitting")return;let[p,,,x]=f;p==="visor"?(d.keepVisor=!l(d,f),d.visorOpen=d.keepVisor&&x==="Open"):p==="detail"?r(d,d.kitAngle||0,d.kitClose?0:1):p==="reset"?(d.keepVisor=!1,d.visorOpen=!1,r(d,0),d.kit={collar:!1,flower:!1,ears:"",tail:""}):(d.kit[p]=x?l(d,f)?"":x:!d.kit[p],p==="ears"&&d.kit.ears&&(d.kit.flower=!1),p==="flower"&&d.kit.flower&&(d.kit.ears="")),p==="tail"?r(d,0):p==="collar"?r(d,0,2):(p==="ears"||p==="visor"||p==="flower")&&r(d,0,1);let g=l(d,f)?1+a.findIndex(([,m])=>f===m):bS[p];t(g?"kit"+String(g).padStart(2,"0"):null),h(d)}function h(f){for(let d of i){let p=f.kitFrame||(f.kitClose?1:0),x=p?+d.dataset.frame===p:Math.abs(co((f.kitAngle||0)-Fu*Number(d.dataset.turn)))<.09;d.setAttribute("aria-pressed",String(x))}n("detail").textContent=f.kitClose?"\u5168\u8EAB":"\u8FD1\u770B";for(let[d,p]of a)d.setAttribute("aria-pressed",String(l(f,p)))}for(let[f,d]of x1){let p=document.createElement("div");p.dataset.group=f;for(let x of d){let[g,m,_,v]=x,y=document.createElement("button");y.dataset.part=g+(v||"");let S=g==="visor"?v?"X":"1":String(a.length);y.dataset.shortcut=S,y.title=m+" ("+S+")",y.setAttribute("aria-label",m),y.setAttribute("aria-keyshortcuts",S);let w=g==="visor"?"\u6D17\u8111\u76EE\u955C<small>"+m.split(" \xB7 ")[1]+"</small>":m;y.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+_+'"/></svg><span>'+w+"</span>",y.onclick=()=>{y.blur(),c(x)},a.push([y,x]),p.append(y)}n("kitOptions").append(p)}n("detail").onclick=()=>{n("detail").blur(),c(["detail"])},n("removeAll").onclick=()=>{n("removeAll").blur(),c(["reset"])};let u;return{draw(f){f&&(n("fitting").hidden||u!==e())&&h(u=e()),f||(u=null),n("fitting").hidden=n("fitViews").hidden=!f},spin(f){let d=e();d.waiting?.[1]==="fitting"&&(d.kitAngle=co((d.kitAngle||0)+f),h(d))},key(f){let d=f==="KeyX"?"X":/^Digit([1-9])$/.exec(f)?.[1];if(["KeyA","KeyD","ArrowLeft","ArrowRight","KeyR"].includes(f)){let p=e(),x=f==="KeyA"||f==="ArrowLeft"?-1:1;r(p,f==="KeyR"?0:Fu*(Math.round((p.kitAngle||0)/Fu)+x),f==="KeyR"?0:p.kitFrame||0),t(),h(p)}else if(d)c(a.find(([p])=>p.dataset.shortcut===d)[1]);else if(f==="KeyQ")c(["detail"]);else if(f==="Digit0")c(["reset"]);else return!1;return!0}}}var Hs=D,Vs=Pt(15645300,.71,.23),Fp=Pt(2560814,.23,.37),_1=new nn({vertexColors:!0,roughness:.8,side:rn}),M1=3547711,b1=16772319,SS=14842166,wS=10311994,tl=Pt(2695487,.64,.29),Up=Pt(9537461,.66,.23),v1=Pt(8735382,.41,.3),ds=(n,e,t)=>new He(n).lerp(new He(e),t),Bu=n=>Math.pow(Math.max(0,Math.sin(n*oe)),.55),ku=n=>new As(n.map(e=>new Hs(...e))),ur=(n,e,t,i,s=!1)=>qt(n,new ft(new Gr(new As(e.map(r=>new Hs(...r)),s),40,t,8,s),i));function nl(n,e,t,i,s,{cup:r=0,rings:o=24,sides:a=28}={}){let l=ku(e),c=[],h=[],u=[],{tangents:f}=l.computeFrenetFrames(o,!1);for(let p=0;p<=o;p++){let x=p/o,g=l.getPointAt(x),m=f[p],_=new Hs(m.y,-m.x,0).normalize(),v=new Hs().crossVectors(_,m).normalize();for(let y=0;y<a;y++){let S=y*2*oe/a,w=Math.cos(S),E=Math.sin(S),T=r*Math.max(0,E)**5,b=g.clone().addScaledVector(_,t(x)*w).addScaledVector(v,i(x)*(E-T)),M=new He(s(x,S)).multiplyScalar(.84+.13*E+.06*Math.cos(3*S+x*.7));if(c.push(...b.toArray()),h.push(...M.toArray()),!p)continue;let C=(p-1)*a+y,N=(p-1)*a+(y+1)%a;u.push(C,C+a,N,N,C+a,N+a)}}let d=new It;return d.setAttribute("position",new ht(c,3)),d.setAttribute("color",new ht(h,3)),d.setIndex(u),d.computeVertexNormals(),qt(n,new ft(d,_1))}function Ma(n,e,t,i,s,r){return nl(n,e,o=>t*Bu(o)*(1.3-.83*o),o=>i*Bu(o)*(1.2-.68*o),o=>ds(s,r,o),{rings:11,sides:10})}function TS(n,e){let t=e?.21:.156,i=Z(n,e?.08:.082,1.567,.008,-.19);i.rotation.z=e?-.255:-.219;let s=[[0,-.022,-.019],[.002,.045,.009],[.011,t*.61,.011],[.024,t*.88,-.001],[.031,t,-.015]],r=h=>(e?.063:.065)*Math.pow(1-h,.81)*(.75+.62*Math.sin(oe*h**.71)),o=e?SS:M1;nl(i,s,r,h=>r(h)*.67,(h,u)=>e&&h>.764+.032*Math.cos(5*u)?ds(5383222,2365226,h):h>.92?e?2626345:2430761:ds(e?9973544:2364975,e?16755279:6111591,.4+.28*Math.sin(u)+.22*h),{cup:.62,rings:34,sides:36});let l=[[0,.013,.022],[.004,.048,.032],[.013,t*.56,.031],[.026,t*.885,.005]],c=h=>.047*(1-h)**.92*(.87+.32*Math.sin(h*oe));nl(i,l,c,h=>c(h)*.324,(h,u)=>ds(9452128,e?16765876:16759509,.35+.62*Math.pow(Math.cos(u),2)+.13*h),{cup:.73});for(let h of[-1,1])Ma(i,[[h*.034,.012,.015],[h*.046,.052,.037],[.007+h*.027,t*.58,.031],[.026,t*.888,.002]],.009,.008,o,e?16764050:9855367),Ma(i,[[h*.037,.048,.007],[h*.053,.021,.023],[h*.062,-.002,.013]],.014,.013,o,e?16768929:6046310);for(let h=-2;h<=2;h++){let u=h*.014;Ma(i,[[u*.6,-.008,.012],[u,.025,.041],[u*.82+.008,.044,.046],[u*1.17+.007,t*(.52-.105*Math.abs(h))+.006*(h%2),.037]],.021,.01,e?16759690:13209004,b1)}}function AS(n){nl(n,[[.065,1.583,-.011],[.112,1.608,.006],[.151,1.57,.033],[.157,1.494,.061],[.177,1.437,.045],[.167,1.406,.024]],i=>.049*Bu(i)*(.88+.16*i+.18*Math.sin(i*oe*3)),i=>.032*Bu(i),(i,s)=>i>.765+.035*Math.sin(4*s)?5056832:ds(16100709,wS,.12+.94*i),{rings:36});for(let i=-1;i<=1;i++){let s=i*.023;Ma(n,[[.143+s,1.56,.04],[.156+s,1.519,.083],[.168+s,1.472,.077],[.176+s*.82,1.411+.014*Math.abs(i),.043]],.023,.012,i===0?14258520:11102275,5318459)}Ma(n,[[.144,1.494,.057],[.147,1.443,.06],[.151,1.423,.035]],.012,.01,15110241,16768690),ur(n,[[.154,1.59,.058],[.14,1.575,.074],[.147,1.565,.073]],.002,Vs),L(n,.139,1.574,.075,.009,.009,.004,Vs,.001).rotation.z=oe/4}function Ou(n,e,t,i,s,r){let o=new Ko(e.map(([l,c])=>new ve(l,c))),a=new _c(o,{depth:i,bevelThickness:r,bevelSize:r,bevelSegments:3});return qt(n,new ft(a,s),0,0,t)}function ES(n,e){let t=Z(n,.091,1.592,.016,-.19);t.rotation.z=-.16;let i=[[-.058,.019],[-.051,.044],[.014,.123],[.025,.129],[.033,.124],[.059,.045],[.059,.014],[.045,.004],[-.044,.005]],s=(o,a)=>i.map(([l,c])=>[l*o,.052+(c-.052)*o,a]);Ou(t,i,-.022,.036,tl,.004),Ou(t,s(.88),.016,.003,Up,.0017),Ou(t,s(.77),.021,.003,Fp,.001),ur(t,s(.861,.024),.0038,it,!0),ur(t,s(.94,-.021),.002,Ke,!0),L(t,.002,.01,.001,.136,.026,.059,tl,.008),L(t,-.004,.009,.031,.076,.006,.002,Ke);for(let o of[-1,1])Ae(t,o*.052,.009,.032,.006,.006,Up,12).rotation.x=oe/2,L(t,o*.052,.009,.035,.006,.001,.001,Fp);for(let o=-3;o<=3;o++){let a=L(t,.007+o*.008,.044,.026,.004,.02,.003,o%2?it:Ke);e.push({bar:a,j:o})}let r=Z(n,.129,1.536,.017,1.05);Ae(r,0,0,0,.038,.03,tl,24).rotation.x=oe/2,$e(r,0,0,.017,.031,.004,Up),$e(r,0,0,.021,.021,.0025,it),L(r,0,0,.022,.019,.019,.004,Ke,.001).rotation.z=oe/4,ur(n,[[.124,1.54,.012],[.129,1.58,.026],[.109,1.608,.02]],.011,tl),ur(n,[[.124,1.54,.023],[.129,1.58,.037],[.109,1.608,.031]],.0018,Ke)}function RS(n,e,t){let i=Z(n);if(e==="neon"){let s=[[-.126,1.557,.019],[-.095,1.625,.004],[0,1.658,-.007],[.095,1.625,.004],[.126,1.557,.019]];ur(i,s,.009,tl),ur(i,s.map(([r,o,a])=>[r,o+.008,a]),.0025,Ke)}for(let s of[-1,1]){let r=Z(i);r.scale.x=s,e==="neon"?ES(r,t):e==="dog"?AS(r):TS(r,e==="fox")}return i}function CS(n){let e=ku([[0,.012,.099],[0,0,0],[-.055,-.109,-.067],[-.184,-.165,-.136],[-.312,-.142,-.151],[-.385,-.053,-.15],[-.407,.104,-.131],[-.413,.249,-.11],[-.383,.358,-.086],[-.304,.452,-.058]]),t=[],i=[],s=[],r=[],o=u=>(.033*(1-u)+.133*Math.sin(oe*u**1.2)**.83)*(.45+.55*I(u,0,.3));function a(u){let f=e.getTangentAt(u),d=new Hs(f.y,-f.x,0).normalize();return{p:e.getPointAt(u),side:d,normal:new Hs().crossVectors(d,f).normalize()}}function l(u,f,d){let p=.686+.037*Math.sin(f*6+.5)+.025*Math.cos(11*f),x=ds(9516074,16478515,I(u,.05,.53));x.lerp(new He(16757844),.19+.45*Math.max(0,Math.cos(f+.4)));let g=ds(16764081,16775656,I(u,p-.07,.95));return x.lerp(g,I(u,p-.012,p+.012)).multiplyScalar(d)}function c(u,f,d){let p=t.length/3;for(let x=0;x<=u;x++){let{t:g,p:m,x:_,z:v,w:y,h:S,paint:w}=d(x/u);for(let E=0;E<f;E++){let T=2*oe*E/f,b=Math.cos(T),M=Math.sin(T),C=m.clone().addScaledVector(_,y*b).addScaledVector(v,S*M);t.push(C.x,C.y,C.z);let N=w(T,b);i.push(N.r,N.g,N.b);let k=I(g,.18,1);if(r.push(.051*k*k,.016*k,-.025*k),!x)continue;let V=p+(x-1)*f+E,G=p+(x-1)*f+(E+1)%f;s.push(V,V+f,G,G,V+f,G+f)}}}c(86,48,u=>{let{p:f,side:d,normal:p}=a(u),x=o(u);return{t:u,p:f,x:d,z:p,w:x,h:x*.8,paint:g=>l(u,g,.85+.065*Math.cos(8*g+4*u)+.036*Math.sin(15*g-u*6))}});for(let[u,f,d,p]of[[.17,7,.235,.03],[.304,9,.215,.043],[.438,10,.226,.041],[.566,11,.176,.038],[.703,9,.204,.035],[.824,7,.147,.023]])for(let x=0;x<f;x++){let g=2*oe*x/f+u*7.13,m=x*4.21+13.2*u,_=u+.018*Math.sin(m),v=Math.min(.994,_+d+.022*Math.cos(m)),y=(u>.8?.014:.021)+.008*Math.sin(m+.4);c(13,10,S=>{let w=_+(v-_)*S,{p:E,side:T,normal:b}=a(w),M=g-.255*S+.09*Math.sin(oe*S+m),C=Math.cos(M),N=Math.sin(M),k=T.clone().multiplyScalar(C).addScaledVector(b,N),V=b.clone().multiplyScalar(C).addScaledVector(T,-N),G=p*Math.sin(oe*S)**.77*(1.34-.81*S);E.addScaledVector(T,C*o(w)).addScaledVector(b,N*o(w)*.8),E.addScaledVector(k,-.023*(1-S)**2+y*S**3);let U=u<.67?Math.min(w,.574+S*.023):Math.max(w,.779);return{t:w,p:E,x:k,z:V,w:G*.49,h:G,paint:(W,B)=>l(U,M,.79+.14*B+.23*S+.041*Math.sin(m))}})}let h=new It;return h.setAttribute("position",new ht(t,3)),h.setAttribute("color",new ht(i,3)),h.setIndex(s),h.computeVertexNormals(),h.morphTargetsRelative=!0,h.morphAttributes.position=[new ht(r,3)],qt(n,new ft(h,_1))}function IS(n,e){let t=e==="cat",i=t?[[0,0,0],[-.029,-.078,-.104],[-.174,-.227,-.158],[-.372,-.25,-.167],[-.46,-.075,-.143],[-.412,.17,-.098],[-.338,.202,-.087],[-.3,.177,-.092]]:[[0,0,0],[-.061,-.069,-.104],[-.226,-.093,-.153],[-.371,-.012,-.132],[-.392,.143,-.094],[-.294,.217,-.057],[-.227,.142,-.056],[-.28,.086,-.05]];i.unshift([0,.011,.098]);let s=l=>t?.024*(.92+.16*l)*Math.min(1,Math.sqrt((1-l)*26)):.023*(1-l)+.057*Math.sin(l*oe)**.51,r=(l,c)=>l>(t?.902:.846)+.026*Math.sin(c*5+3*l)?ds(16764591,b1,.65+.32*Math.cos(4*c)):t?l>.58&&Math.cos(l*78)>.57?10449306:ds(M1,6439784,l):ds(6566711,14058575,.58+.28*Math.sin(c*3+l*8)+.1*Math.sin(c));if(nl(n,i,s,l=>s(l)*.89,r,{rings:78,sides:34}),t){let l=ku(i);for(let c of[.795,.819]){let h=$e(n,0,0,0,.025,.0028,Vs);h.position.copy(l.getPointAt(c)),h.quaternion.setFromUnitVectors(new Hs(0,0,1),l.getTangentAt(c))}return}let o=ku(i),a=8;for(let l of[.23,.45,.64])for(let c=0;c<a;c++){let h=2*oe*(c/a+l*1.57),u=.024,f=(x,g)=>{let m=o.getTangentAt(x),_=new Hs(m.y,-m.x,0).normalize(),v=new Hs().crossVectors(_,m).normalize();return o.getPointAt(x).addScaledVector(_,Math.cos(h)*(s(x)+g)).addScaledVector(v,Math.sin(h)*(.89*s(x)+g)).toArray()},d=Math.min(.998,l+.186+.038*Math.sin(c*5.35)),p=l>.6;Ma(n,[f(l,-u*.6),f(l+.075,-u*.25),f(d-.046,u*.15),f(d,u*.44)],u,u*.47,p?16768708:r(l,h),p?16776171:r(d-.05,h+.36))}}function PS(n){let e=Z(n,0,1.331,.007),t=Ae(e,0,0,0,.054,.029,Fp,64);t.scale.z=.049;for(let o of[-.014,.014]){let a=$e(e,0,o,0,.054,.00185,Vs,!0);a.scale.y=.91}for(let o=-5;o<=5;o++){let a=o*.31;L(e,.054*Math.sin(a),0,.049*Math.cos(a),.006,.006,.003,o%2?Vs:v1,9e-4,a).rotation.z=oe/4}let i=Z(e,0,0,.052);L(i,0,0,0,.024,.024,.007,Vs,.002).rotation.z=oe/4,qt(i,new ft(new Vr(.014),v1),0,0,.005);for(let o of[-1,1])ur(e,[[o*.043,-.006,.032],[o*.041,-.022,.049],[o*.029,-.029,.059]],.00155,Vs),$e(e,o*.029,-.029,.06,.005,.0015,Vs);let s=Z(e,0,-.039,.062);s.rotation.x=-.116,Ou(s,[[-.04,.011],[-.036,.015],[.036,.015],[.04,.011],[.04,-.01],[0,-.019],[-.04,-.01]],-.004,.005,Vs,.001);let r=ln(512,146,(o,a,l)=>{o.fillStyle="#271333",o.fillRect(0,0,a,l),o.strokeStyle="#cd93bd",o.lineWidth=4,o.strokeRect(6,6,a-12,l-12),o.fillStyle="#ffeab0",o.textAlign="center",o.font="bold 86px Consolas,monospace",o.fillText("DLF-9574",a/2,103)});return Ot(s,0,.001,.0023,.076,.022,yn(r)),pt(e),{g:e,map:r}}function S1(n){let e=Z(n.joint.Head,0,-1.352,-.01),t=Z(n.joint.Spine,0,-1.026,0),i=Z(n.joint.Hips,0,.05,-.112),s=Z(i),r=[],o=PS(t),a=["cat","dog","fox","neon"].map(h=>[h,RS(e,h,r)]),l=CS(s),c=["cat","dog"].map(h=>{let u=Z(s);return IS(u,h),[h,u]});for(let h of[e,t,i])h.traverse(u=>{u.isMesh&&u.layers.set(1)});return(h,u,f,d,p)=>{let x=!!h&&u>=707;if(n.joint.Lily.visible=!x||h.flower!==!1,e.visible=x&&!!h.ears,t.visible=x&&!!h.collar,i.visible=x&&!!h.tail,!x)return;o.map.repeat.x=p?1:-1,o.map.offset.x=p?0:1;let g=d||u>725&&u<911,m=I(u,726,731)*(1-I(u,908,911));for(let[_,v]of a)v.visible=h.ears===_;for(let[_,v]of c)v.visible=h.tail===_;l.visible=h.tail==="fox",l.morphTargetInfluences[0]=g?.18:.46+.39*Math.sin(1.75*f-.92)+.12*Math.sin(3.5*f);for(let{bar:_,j:v}of r){let y=(.033+.004*v-.003*Math.abs(v))*(d?.8:.68+.31*Math.cos(5.7*f+.84*v));_.scale.y=y,_.position.y=.036+y/2}s.rotation.z=g?0:.048*Math.sin((h.tail==="dog"?3.4:1.75)*f),s.rotation.y=g?0:.088*Math.sin(1.57*f),s.scale.set(1-(l.visible?.102:.062)*m,1,1-.13*m)}}var lo=(n,e,t)=>n+(e-n)*t,w1=(n,e,t)=>n+Math.atan2(Math.sin(e-n),Math.cos(e-n))*t,ps=-1.681,zu=5.65,Vu=2.62,il=4.72,Hu=3.64+ps-1.526;function T1(n,e){let{x:t,z:i,angle:s,time:r,phase:o,walk:a}=n,{headYaw:l,headPitch:c,yaw:h,pitch:u,zoom:f,focus:d}=e;return{x:t,z:i,angle:s,time:r,phase:o,walk:a,headYaw:l,headPitch:c,yaw:h,pitch:u,zoom:f,focus:d,sec:0,front:!0}}function sl(n){let e=n.sec,t=I(e,0,1.07),i=I(e,.68,1.58),s=I(e,1.61,2.48),r=I(e,Vu,il),o=I(e,il+.06,zu),a=n.x*(1-t),l=lo(lo(n.z,ps+.675,t),ps+gu(s),i),h=w1(n.angle,0,i)+Math.PI*r,u=lo(n.walk,Math.min(.82,Math.hypot(n.x,n.z-ps-.675)*1.2),I(e,0,.25))*(1-I(e,.79,1.12))+.38*Math.sin(Math.PI*i);return{sec:e,x:a,z:l,sit:s,walk:u,join:o,angle:h,swivel:r,lean:Math.sin(Math.PI*s)}}function Op(n,e,t){let i=n.boarding;i.sec=Math.min(zu,i.sec+t);let s=i.sec,{x:r,z:o,walk:a,angle:l,swivel:c,lean:h}=sl(i),u=I(s,0,.78),f=I(s,.8,2.46),d=r-n.x,p=o-n.z,x=Math.hypot(d,p);x>1e-4&&(n.dirX=d/x,n.dirZ=p/x,n.phase+=Math.PI*x/.495),Object.assign(n,{x:r,z:o,angle:l,walk:a,jog:0,stepLength:.495,real:n.real+t,time:lo(i.time,45.99,s/zu)});let g=lo(i.headPitch,-.19*h-.052*Math.sin(Math.PI*c),u),m=.68+.167*Math.cos(n.real*.34),_=e.third?w1(i.yaw,m,f)+Math.PI*c:lo(i.headYaw,0,u);return Object.assign(e,{yaw:_,headYaw:e.third?0:_,headPitch:g,pitch:e.third?i.pitch*(1-f):g,zoom:lo(i.zoom,1,f),focus:i.focus*(1-u),inspect:0}),s>=zu}function Gu(n,e,t){let i=Z(n,e,0,t,oe);Ae(i,0,.138,0,.23,.27,Mt),$e(i,0,.243,0,.22,.015,Ke,!0),L(i,0,.309,-.07,.75,.174,.512,Yt,.076),L(i,0,.383,0,.497,.088,.512,ct,.044),L(i,0,.376,.255,.42,.007,.003,Xe),L(i,0,.863,-.25,.67,1.06,.181,Yt,.067),L(i,0,.896,-.195,.539,.928,.16,Ge,.071);for(let s of[-1,1])L(i,s*.338,.471,.025,.101,.465,.686,Yt,.044),L(i,s*.246,.417,.014,.072,.066,.421,Ge,.031),L(i,s*.338,.704,.069,.091,.026,.522,Xe,.009),L(i,s*.278,.998,-.122,.011,.67,.019,Ke);return hs(i,0,.008,0,1.95,1.47),L(i,.338,.728,.281,.104,.033,.114,Ge,.014),Ae(i,.338,.75,.281,.037,.012,it),$e(i,.338,.748,.281,.043,.003,vt,!0),Rt(i,.338,.759,.281,Ei,.174,.134,.41),i}function A1(n,e){let t=Z(n),i=Z(t),s=Gu(t,0,ps),r=Z(t);s.rotation.y=0,pt(s),ga(i,10,12,-.24,1,Pt(3163484,.42,.25)),L(i,0,3.71,0,10,.18,12,Ge);for(let h of[-1,1]){L(i,h*4.91,1.8,0,.256,3.59,12,Mt);for(let u of[-5,-3,-1,1,3,5])L(i,h*4.738,1.793,u,.1,3.42,1.955,ct),L(i,h*4.66,1.534,u-1,.056,2.889,.026,h<0?it:Ke);for(let u of[1,3,5])L(i,h*1.98,3.49,u,2.88,.19,.3,Xe,.04),L(i,h*1.98,3.38,u,2.63,.025,.21,In);L(i,h*.73,.012,2.786,.026,.009,5.47,Ke),L(i,h*4.61,.14,0,.14,.263,11,Xe)}L(i,0,1.76,5.23,9.89,3.6,.113,Mt),L(i,0,1.76,-5.336,9.89,3.6,.121,Mt),L(i,0,3.2,.005,9.88,.8,.45,Ge),Ht(i,0,3.21,.234,2.957,"\u4EBA \u5076 \u7F8E \u5BB9 \u5B9E \u9A8C \u5BA4","D O L L I F Y    /    B E A U T Y    L A B");for(let h=-1;h<=1;h++){let u=h*3.14,f=Z(i,u,0,0);for(let d of[-1,1])L(f,d*1.417,1.42,-2.5,.196,2.91,5.33,ct),L(f,d*1.398,1.396,.168,.191,2.847,.15,Xe,.036),L(f,d*1.398,1.387,.252,.037,2.47,.029,h?it:Ke);if(L(f,0,2.77,-2.46,3.01,.16,5.06,Ge),L(f,0,2.675,-1.96,.17,.03,3.37,In),L(f,0,1.38,-4.71,2.835,2.76,.18,Ge),h||(ao(r,e,0,1.248,-3.64,0,2.208,2.238),L(f,0,1.383,-4.18,2.66,2.76,.86,Mt)),h&&Gu(f,0,ps),L(f,0,2.461,.063,1.22,.289,.129,Ge,.035),Ht(f,0,2.46,.135,1.086,"0"+(h+2)+"  /  "+(h?"\u4F7F\u7528\u4E2D":"\u7A7A   \u4F4D"),h?"OCCUPIED":"AVAILABLE",h?"#ff82ad":"#73fcff","#101626",57),h){let d=Os(2767699,.72);L(f,0,1.26,.007,2.596,2.54,.052,d);for(let p=-4;p<5;p++)L(f,.27*p,1.19,.045,.01,2.36,.017,Mt)}else{$e(f,0,.015,-1.68,.708,.012,Ke,!0);for(let d=0;d<24;d++){let p=Z(f,0,0,ps,d*oe/12);L(p,0,.016,.667,.018,.007,d%3?.039:.067,d%3?Xe:it)}}}for(let h=0;h<3;h++)for(let u of[-1,1])L(i,.119*u,.014,.36+h*.477,.304,.014,.064,Ke,0,.54*u);let o=Z(i,3.942,0,2.42,-oe/2);L(o,0,.469,0,2.23,.94,1.027,ct,.044),L(o,0,.957,0,2.36,.102,1.11,dn,.026),L(o,0,.868,.531,2.12,.025,.026,it),L(o,0,1.343,0,.08,.71,.12,Xe),L(o,0,1.58,0,1.24,.74,.16,Ge,.046),Ht(o,0,1.68,.083,1.068,"\u4ECA\u65E5\u5DF2\u6253\u5361","CHECKED IN  \u2022  2 PT"),Ht(o,0,1.421,.083,.94,"\u5019\u8865\u5165\u804C   /   0 of 6","#   STAFF   ID    019","#ffc3d9");let a=Z(i,-4.635,1.738,2.75,oe/2);L(a,0,0,-.04,3.32,1.35,.08,Ge,.033),Ht(a,0,0,.009,2.85,"DOLLIFY    /    02","BEAUTY LAB    \xB7    RECEPTION","#f3e6dd","#101926");for(let h of[-.57,.57])L(a,0,h,.006,3.14,.012,.012,it);let l=h1(t,i,r);pt(r),pt(i);let c=Jn(t,370,[2.98,2.72,3.33],16755920,.386);return c.position.set(0,1.22,-2.718),Qt(t,1.03,2.17,-1.547,zi,3.75,4.28),Qt(t,-2.306,2.23,1.316,Ei,4.87,4.47),{root:t,turntable:s,update(h,u,f){s.rotation.y=oe*(f?.swivel||0),r.position.z=Hu*(f?.sit||0),l(h,u,f),c.visible=h>57&&h<176,c.rotation.y=.11*u,c.material.opacity=.313*I(h,57,66)*(1-I(h,167,177))}}}function E1(n){let e=Z(n),t=Z(e);ga(t,10,10,0,1,ct),L(t,0,3,0,10,.2,10,Ge);for(let c=0;c<8;c++){let h=Z(t,0,0,0,c*oe/4);L(h,0,1.5,-3.28,2.769,3.06,.217,cr),L(h,0,1.587,-3.086,2.472,1.694,.269,Mt,.069),L(h,0,1.593,-2.91,2.217,1.445,.108,ct,.024),Ot(h,0,2.283,-2.847,2.18,.078,Vi);for(let u of[-1,1])L(h,u*1.058,1.556,-2.843,.021,1.257,.021,Ke),Ae(h,u*1.19,1.47,-2.65,.076,3.027,Xe);for(let u=0;u<8;u++)L(h,0,1.043+u*.142,-2.795,1.906,.037,.066,Ge);L(h,0,1.55,-2.69,.222,2.7,.19,Mt),Ht(h,0,2.27,-2.61,1.42,c?"WASH    /    0"+c:"\u6E05 \u6D17 \u5DE5 \u5E8F","A.M.A.S.    DECONTAMINATION"),L(h,0,.63,-2.285,2.571,.08,.108,vt,.038),L(h,0,2.72,-2.77,1.426,.064,.123,In),Rt(h,0,2.68,-2.67,zi,2.18,.78,.33),L(h,0,1.42,-1.246,1.006,2.963,.026,Os(2719381,.058)),Ae(h,.515,1.431,-1.236,.02,2.88,dn,10)}pt(t);let i=Z(e);for(let[c,h]of[[1,Mt],[.932,Ke],[1.14,Xe]])$e(i,0,0,0,c,c===1?.076:.02,h,!0);for(let c=0;c<16;c++)L(Z(i,0,0,0,c*oe/8),0,0,.887,.237,.059,.11,c%4?Ke:it);let s=Ae(e,0,0,0,1.23,2.67,Os(2387603,.36),44),r=Z(e);for(let c=0;c<5;c++)$e(r,0,0,0,.19+.241*c,.004,Os(10087935,.42),!0);let o=Qt(e,.773,.22,-.52,5492735,2,2.79),a=Jn(r,220,[1.71,.047,1.71],10089471,.073),l=Jn(e,388,[1.78,2.65,1.78],zi,.057);return Qt(e,-.7,2.291,-.96,zi,3.194,3.28),Qt(e,.5,.413,1.5,Ei,1.45,3.13),{root:e,update(c,h){let u=I(c,190,203)-I(c,234,252);s.position.y=-1.34+2.33*u+.015*Math.sin(3*h),l.visible=u>.04,r.visible=u>.02,r.position.y=s.position.y+1.344,r.scale.setScalar(.965+.048*Math.sin(h*3.5)),a.rotation.y=h*.42,o.position.y=i.position.y,o.intensity=1.37+u*2.4,l.position.y=s.position.y+h%2*.388,l.rotation.y=h*.22,i.rotation.y=h*.8,i.position.y=2.72-I(c,188,194)*(.41+1.832*(.5-.5*Math.cos(h*1.49)))*(1-I(c,235,253))}}}function R1(n){let e=Z(n),t=Z(e);ga(t,8,12,0,2,cr);for(let c of[-1,1]){L(t,c*2.66,1.931,0,.307,4,12,Ge);for(let h of[.17,2.6])L(t,c*2.41,h,0,.064,.017,12,on);for(let h=-5;h<6;h+=2)L(t,c*2.363,1.387,h,.248,2.306,1.49,ct),L(t,c*2.123,1.8,h,.074,.106,.132,h<2?fi:it)}L(t,0,1.741,-5.8,5.33,3.6,.211,ct);for(let c=-2;c<=2;c++)L(t,c*.943,1.735,-5.626,.62,2.554,.11,Ge);for(let c=-2;c<=2;c++)L(t,c*.943,2.26,-5.553,.02,.06,.047,c%2?fi:it);for(let c of[.09,.27,3.2])L(t,0,c,-5.521,4.36,.019,.056,on);for(let c of[-1,1]){for(let h=0;h<5;h++){let u=Z(t,c*1.973,1.263,4-h*2,-c*oe/2);L(u,0,0,0,1.326,2.087,.503,Ge,.04);for(let f of[-1,1])L(u,f*.62,0,.266,.081,2.029,.111,h%2?vt:13140130,.02),L(u,f*.57,0,.303,.014,1.982,.011,h%2?on:it),L(u,0,f*.994,.277,1.275,.078,.066,Xe),L(u,f*.62,0,.14,.019,1.908,.02,on);L(u,0,0,.254,1.132,1.918,.019,7619426),Ht(u,0,.293,.277,1.01,"DLF \u2013 "+(9560+5*(c+1)+h),"IN TRANSIT","#ffe3cf","#1e1323");for(let f=0;f<7;f++)L(u,0,-.678+.065*f,.277,.869,.024,.022,Mt);Ht(u,0,.701,.278,.625,"\u2191\u3000 \u2191\u3000 \u2191","","#fbd8e9",null,123)}for(let h=0;h<20;h++)L(t,c*.939,.017,4.85-h*.511,.105,.025,.149,vt)}L(t,0,.024,0,1.592,.044,12,ct);let i=Z(e);for(let c of[-1,1])for(let h=0;h<28;h++)L(i,c*.774,.051,6-h*.48,.039,.009,.223,on);pt(i);let s=Z(e);s.name="GalleryExit";let r=Qt(s,.77,1.316,-.92,4390829,.249,1.5);L(s,.78,1.227,-1.191,.296,.352,.215,Ge,.021);let o=L(s,.78,1.227,-1.053,.195,.195,.073,fi,.022);Rt(s,.78,1.227,-.98,2097029,.676,.716,.63),Ht(s,.78,1.489,-1.09,.59,"\u5C55 \u5385  /  OUT","","#81f7af","#132734",74);let a=Z(e),l=Np(a);l.pack.rotation.y=oe,l.pack.position.y=-.09,l.update(763);for(let c of[-1,1])Qt(e,c*1.044,2.42,-1.97,16757974,2.35,4.8);return pt(t),{storage:e,frame:a,exit:s,update(c,h,u){s.visible=u,i.position.z=h*.45%.48,r.intensity=c>901?.78+.39*Math.sin(h*4):.037,o.position.z=-1.053-.045*(I(c,906,906.26)-I(c,906.26,906.68))}}}var Sa=Pt(1054253,.28,.35),ho=Pt(2696259,.41,.36),en=Pt(15251073,.72,.23),Wu=Pt(5447490,.11,.68),fr=pn(16039559),qi=pn(16772039),LS=pn(14543103);function DS(){return yn(ln(2048,768,(n,e,t)=>{let i=9574,s=()=>(i=i*16807%2147483647)/2147483647,r=n.createLinearGradient(0,0,0,t);for(let[o,a]of[[0,"#09112f"],[.32,"#242b60"],[.64,"#795682"],[.8,"#e78a91"],[1,"#372443"]])r.addColorStop(o,a);n.fillStyle=r,n.fillRect(0,0,e,t);for(let o=0;o<900;o++){let a=s()*e,l=s()*t*.7;n.fillStyle="rgba(230,237,255,"+(.18+s()*.75)+")",n.beginPath(),n.arc(a,l,.41+s()*1.38,0,oe*2),n.fill(),o%29===1&&(n.fillRect(a-.65,l-4,.95,8),n.fillRect(a-4,l-.55,8,.85))}for(let o=0;o<3;o++)for(let a=0;a<e;){let l=17+s()*56,c=t*(.38+.147*o+s()*.315),h=["#4a3c64","#282a52","#131c39"][o];n.fillStyle=h,n.fillRect(a,c,l,t-c),s()<.39&&(n.fillRect(a+l*.2,c-9,l*.6,10),n.fillRect(a+l*.54,c-42,1.2,35));for(let u=c+7;u<t;u+=10)for(let f=4;f<l-5;f+=8)s()<.49&&(n.fillStyle=s()<.65?"#ffce99a9":"#a3bdffc4",n.fillRect(a+f,u,4.6,3));a+=l+s()*8}}))}function C1(n,e,t,i){for(let[s,r,o]of[[.051,.044,Sa],[.05,.017,en],[0,.009,i]]){Bs(n,new Hr(e+s,r,7,48,oe),o,0,t,-s);for(let a of[-1,1])Ae(n,a*(e+s),t/2,-s,r,t,o,10)}}function ba(n,e,t,i,s,r){let o=Bs(n,new Vr(s,0),r,e,t,i);return o.scale.set(.49,1,.49),o}function NS(){return ln(1024,1024,(n,e,t)=>{let i=n.createRadialGradient(512,512,10,512,512,708);i.addColorStop(0,"#52425a"),i.addColorStop(.47,"#282a46"),i.addColorStop(1,"#12152a"),n.fillStyle=i,n.fillRect(0,0,e,t),n.translate(e/2,t/2);for(let s of[86,97,143,145,292,300,410,494])n.beginPath(),n.arc(0,0,s,0,2*oe),n.strokeStyle="#c4986b",n.lineWidth=s===292?2:1,n.stroke();for(let s=0;s<32;s++){n.rotate(oe/16),n.strokeStyle="#ceb0907a",n.lineWidth=.85,n.beginPath(),n.moveTo(0,97),n.quadraticCurveTo(-41,184,0,291),n.quadraticCurveTo(41,184,0,97),n.stroke(),n.fillStyle="#cda984b2",n.beginPath();for(let[r,o]of[[0,294],[-4,321],[0,385],[4,321]])n.lineTo(r,o);n.fill(),n.fillStyle="#ffffff13",n.fillRect(0,300,1,480)}})}function I1(n){return yn(ln(1024,300,(e,t,i)=>{let s=n?"#90e6d5":"#ffdcad";e.fillStyle="#12162d",e.fillRect(0,0,t,i),e.strokeStyle=s,e.lineWidth=3,e.strokeRect(8,8,t-16,i-16),e.fillStyle=s,e.font="600 36px Consolas,monospace",e.fillText("DLF   /   "+fs,50,69),e.textAlign="right",e.font="bold 56px Georgia,serif",e.fillText("\xA5 2,559,580",t-51,86),e.textAlign="left",e.font='bold 86px "SimSun",serif',e.fillText("\u51B7 \u73DE",48,174),e.fillRect(49,202,922,2),zs(e,371,114,593,59),e.textAlign="center",e.font='bold 39px "Microsoft YaHei",sans-serif',e.fillText(n?"\u56DE\u6536\u7533\u8BF7\u4E2D   \xB7   \u518D\u6B21\u89E6\u78B0\u53D6\u6D88":"\u661F \u6708 \u9650 \u5B9A     /     AMETHYST",512,261)}))}function P1(n){let e=Z(n),t=Z(e),i=Z(e),s=DS(),r=new nn({map:NS(),metalness:.13,roughness:.65});Ot(t,0,0,0,13.2,13.2,r).rotation.x=-oe/2,L(t,0,5.41,0,13.2,.18,13.2,Sa);for(let v of[-1,0,1,2]){let y=Z(t,0,0,0,v*oe/2);Ot(y,0,2.71,-6.37,13.12,5.44,s);for(let S of[.08,.45,4.86,5.21])L(y,0,S,-6.13,13,.16,.19,ho),L(y,0,S+.086,-6.015,13,.016,.034,fr);L(y,0,.26,-6.146,13,.434,.194,Sa);for(let S=-2;S<=2;S++){let w=Z(y,S*2.48,0,-6);C1(w,1.12,3.39,en);for(let E of[-1,1]){let T=E*1.203;Ae(w,T,2.51,0,.121,5.07,ho,16);for(let b of[.6,3.41,4.72])Ae(w,T,b,0,.149,.063,en,16);L(w,T,2.05,.125,.018,2.4,.018,fr)}Ae(w,0,4.38,0,.006,.935,en,8),ba(w,0,3.81,0,.113,qi)}}let o=yn(ln(128,384,(v,y,S)=>{let w=v.createRadialGradient(y/2,0,0,y/2,0,y/2);w.addColorStop(0,"#ffe1b794"),w.addColorStop(1,"#d4a4af00"),v.scale(1,5.9),v.fillStyle=w,v.fillRect(0,0,y,S)}),!0);o.blending=Cn;for(let v of[-4.7,-2.25,0,2.25,4.7])Ot(t,v,.008,-2.9,2.15,4.9,o).rotation.x=-oe/2;((v,y,S,w)=>{for(let[E,T,b,M]of[[1,.32,.61,Sa],[.98,.64,.033,fr],[.935,.795,.3,ho],[.91,.968,.04,en],[.88,.994,.026,Wu]])Ae(t,v,y*T,S,w*E,b*y,M,64);$e(t,v,y+.002,S,w*.837,.009,qi,!0),hs(t,v,y+.01,S,1.2,.79),Rt(i,v,y+.02,S,14722684,1.427,.126,.15)})(0,.18,1.16,.988);let l=Z(t,0,0,3.12,oe);L(l,0,2.55,-.82,5.48,5.3,.26,Sa);for(let v=-25;v<=25;v++){let y=v/25;Ae(l,2.57*y,2.62,-.534+.689*y*y,.074,5.25,v%5?ho:Wu,14)}for(let v of[-1,1])for(let y=0;y<10;y++){let S=Z(l,v*.79,1.18,-.008);S.rotation.z=-v*(.066+y*.071),L(S,0,1.026,0,.01,2.13,.011,y%3?en:fr),ba(S,0,2.18,0,.068,y%3?en:qi)}for(let[v,y,S]of[[.941,.012,en],[.909,.008,fr],[.807,.005,en]])$e(l,0,1.399,.072,v,y,S).scale.y=1.252;ba(l,0,2.49,.093,.098,qi);for(let v of[-1,1]){let y=v*2.11,S=-2.34,w=Z(t,y,0,S,-v*.43),E=Z(w,0,0,.001);E.position.z=-.584,C1(E,.817,1.835,qi),$e(E,0,1.789,.04,.485,.009,en),$e(E,0,1.789,.04,.452,.005,fr);for(let T=-7;T<=7;T++){let b=Z(E,0,1.789,.038);b.rotation.z=T*oe/14,L(b,0,.578,0,.009,.147+Math.abs(T%2)*.087,.007,qi)}for(let T of[-1,1])for(let b=0;b<5;b++){let M=2.56+.144*b;Ae(E,T*(.876+.062*b),M/2,-.19,.063,M,Wu,14)}for(let T of[.16,.243,.402])L(E,0,T,0,1.69,.028,.088,en);for(let T=-4;T<=4;T++)Ae(E,T*.192,.32,0,.01,.54,en,8);qt(i,new Xr(16768970,6.7,4,.47,.7,1.7),y,2.74,S+.45).target=qt(i,new Ut,y,.31,S),Rt(i,y,2.51,S-.19,16763796,1.16,.412,.4);for(let T=0;T<8;T++){let b=Z(t,v*(4.2+T*.164),0,-3.42+.12*T);Ae(b,0,2.56,0,.138,5.16,T%2?ho:Wu,12),Ae(b,0,.983,0,.149,.087,en)}}let c=Z(e,0,1.369,-.647);c.scale.set(.761,.761,1);for(let[v,y,S]of[[1.09,.043,Sa],[1.11,.012,en],[1.055,.019,fr],[1.02,.011,en],[1,.007,qi]])$e(c,0,0,0,.689*v,y,S).scale.y=1.254;for(let v of[-1,1]){L(c,v*.583,-1.142,-.041,.043,1.255,.084,en,.02);for(let y=0;y<4;y++){let S=(.86+.107*y)*v,w=.018+.115*Math.cos(y*1.6);Ae(c,S,1.58+w,0,.0036,2.83,en,6),ba(c,S,.071+w,0,.098,y%2?en:qi),Rt(c,S,.079+w,.04,16768698,.31,.63,.195)}}for(let v=-5;v<=5;v++){let y=Z(c);y.rotation.z=v*.093;let S=.31-.037*Math.abs(v);L(y,0,.936+S*.48,0,.012,S,.01,fr),ba(y,0,.952+S,0,.041,qi)}Ae(c,0,-1.737,0,.751,.113,ho,48),c.updateWorldMatrix(!0,!1);let h={world:c.matrixWorld.clone(),width:1.385,height:1.736,oval:!0},u=Z(e);L(u,0,0,-.026,1.035,.323,.046,en,.021);let f=Ot(u,0,0,0,1,.297,I1(!1)),d=f.material,p=I1(!0),x=Z(e,0,0,-.602);Ae(x,0,.46,0,.022,.921,en),Ae(x,0,.046,0,.239,.091,ho,48),$e(x,0,.087,0,.212,.012,en,!0);for(let v of[u,x])v.traverse(y=>y.layers.set(3));let g=Z(e,0,0,-1.66);for(let[v,y]of[[1.67,3.46],[1.32,3.61],[.917,3.78]]){$e(g,0,y,0,v,.033,en,!0),$e(g,0,y-.04,0,v,.011,qi,!0);for(let S=0;S<30;S++){let w=Z(g,0,y,0,S*oe/15),E=.135+.214*Math.pow(Math.cos(S*oe/5),2);Ae(w,0,-E/2,v,.0045,E,en,6),ba(w,0,-E,v,.075,S%2?qi:LS)}}let m=Jn(e,196,[9,4.1,6.7],16765338,.045),_=Qt(i,0,2.53,.151,16768447,1.2,3.89);return pt(t),pt(c),pt(g),{hall:e,mirror:h,update(v,y,S,w,E,T){let b=I(v,911,913.48),M=T?0:I(E,.08,1.57);_.intensity=(w?.84:1.53)*b*(1-I(E,1.7,3.76)),m.rotation.y=y*.023,m.position.y=2.04+Math.sin(y*.33)*.075,g.rotation.y=y*.036,c.visible=!S,x.position.set(S?-.991:0,-1.26*M,S?.573:-.187),x.scale.y=S?.85:1,f.material=w?p:d,u.position.set(S?-.975:0,(S?.789:.928)-1.26*M,S?.53:-.146),u.rotation.x=S?-.098:-.264,u.rotation.y=S?oe-.374:0,u.scale.setScalar(S?.727:.51)}}}function US(){let e=new Uint8Array(16384);for(let i=0;i<128;i++)for(let s=0;s<128;s++){let r=s/128*2-1,o=i/128*2-1,a=Math.cos(r*11+Math.sin(o*7)*2.1)+Math.sin(o*13+r*7+Math.sin(r*13))+.52*Math.cos(o*28-r*23),l=r*r+o*o;e[i*128+s]=255*(1-I(l,0,.98))**2*(.63+.135*a)}let t=new Fr(e,128,128,ta);return t.magFilter=t.minFilter=Tn,t.needsUpdate=!0,t}function FS(n,e,t){let s=new Cc().copy(new li(2,2));s.instanceCount=166;let r=(h,u)=>{let f=new ts(new Float32Array(u*166),u);return s.setAttribute(h,f.setUsage(Oc)),f},o=r("center",3),a=r("shape",4),l=new En({transparent:!0,depthWrite:!1,uniforms:{density:{value:t}},vertexShader:`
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
      }`}),c=qt(n,new ft(s,l));return c.frustumCulled=!1,c.renderOrder=3,(h,u,f,d,p)=>{if(c.visible=f>.001,!!c.visible){for(let x=0;x<166;x++){let g=x>=94,m=x*.618034%1,_=x*.3943%1,v=(m+d*(.53+.19*_)+.19*p)%1,y=e*2.16+d*1.2+v*8.9+m*5.1,S=v*(1-.94*v*p),w=x*2.4+e*y,E=Math.sin(y),T=1-v,b=.011*T+S*(.052+.109*_),M=T*h.x+v*u.x+b*Math.cos(w)+e*S*(.069*E+.092*(1-p)),C=T*h.y+v*u.y+b*Math.sin(w)+S*(.06*Math.cos(y)+.13*(1-p)),N=T*h.z+v*u.z-S*.15*_,k=g?.003+.003*_:.034+.026*T+.235*S,V=I(v,0,.07)*(1-I(v,.72+.18*p,1))*f;o.setXYZ(x,M,C,N),a.setXYZW(x,k,w,V*(g?1:.21+.115*T),g?1:.07+.8*v)}o.needsUpdate=a.needsUpdate=!0}}}function L1(n,e,t){let i=new D,s=new D,r=new D().fromArray(t.joint.Portrait.userData.lipAnchor).sub(new D(0,1.352,.01)),o=US(),a=Pt(15250310,.77,.24),l=Pt(Yt,.27,.26),c=[-1,1].map(h=>{let u=Z(e,h*.98,.906,-1.396);L(u,0,0,0,.164,.638,.128,Ge,.04);for(let m of[-1,1])Ae(u,.053*m,0,.069,.018,.53,Xe),Ae(u,0,.275*m,.041,.092,.066,l),Ae(u,0,.237*m,.041,.082,.012,a),L(u,0,.16*m,.068,.025,.12,.01,Ke);let f=new As([[0,-.28,.07],[-.043,-.37,.094],[-.17,-.34,.095],[-.196,-.12,.095],[-.14,-.012,.095]].map(([m,_,v])=>new D(h*m,_,v)));qt(u,new ft(new Gr(f,24,.015,8,!1),Pt(Ge))),L(u,0,0,.095,.198,.208,.147,l,.043);for(let[m,_,v,y]of[[.084,.175,.036,Xe],[.066,.196,.012,a],[.055,.206,.012,Ge],[.031,.214,.01,it]])Ae(u,0,0,_,m,v,y).rotation.x=oe/2;for(let m of[-.045,.045])Ae(u,-.158*h,m,.095,.029,.172,cr).rotation.z=oe/2,Ae(u,-.239*h,m,.095,.032,.022,a).rotation.z=oe/2;let d=Z(n,.74*h,.906,-1.301);for(let m of[-.045,.045])Ae(d,0,m,0,.019,1,Xe).rotation.z=oe/2;let p=Z(n);for(let[m,_,v,y]of[[-.045,.103,.118,Ge],[.006,.121,.08,l],[.054,.113,.018,a],[.079,.103,.044,cr],[.104,.11,.018,l],[.119,.092,.024,Xe],[.132,.075,.018,Ge],[.144,.034,.01,In]])Ae(p,0,0,m,_,v,y,40).rotation.x=oe/2;for(let[m,_,v,y]of[[-.032,.108,.006,it],[.07,.101,.006,Ke],[.13,.082,.005,a],[.141,.067,.004,it],[.149,.036,.004,it]])$e(p,0,0,m,_,v,y);for(let m=0;m<12;m++){let _=Z(p);_.rotation.z=m*oe/6,L(_,0,.105,.083,.015,.013,.029,Xe),L(_,0,.121,.008,.012,.006,.045,m%3?Ge:it),L(_,0,.051,.143,.008,.024,.005,Xe).rotation.z=-.46}pt(p);let x=Rt(p,0,0,.16,16732831,.34,.32,0),g=FS(n,h,o);return(m,_,v,y)=>{let S=.07+.131*m;d.position.x=(.74-S/2)*h;for(let w of d.children)w.scale.y=S+.01;p.position.set((.74-S)*h,.906,-1.301),p.lookAt(i),p.rotateX((1-m)*.44),p.rotateZ(m*1.03*h+h*y*.47),p.localToWorld(s.set(0,0,.151)),x.material.opacity=_*(.85+.12*Math.sin(v*3)),g(s,i,_,v,y)}});return(h,u,f,d)=>{let p=I(d,46.25,49.4)*(1-.28*I(d,72.2,78))*(1-I(d,144,153));t.joint.Head.localToWorld(i.copy(r));let x=p*(h*(1-.33*I(d,58,62))+.44*f);for(let g of c)g(p,x,u,f)}}var OS={span:[-16,36],drop:[-12,28],reach:[-10,20]},D1={span:0,drop:0,reach:0},BS=["span","drop","reach"],kS=["Widen","Narrow","LowerJaw","RaiseJaw","Forward","Back"],BE=kS.map((n,e)=>{let t=e>>1,i=BS[t],s=OS[i][1-e%2];return{name:n,key:i,axis:t,mm:s}});var zS={opening:15,width:100,opacity:.6,lightOn:!0,...D1};function N1(n,e,t){let i=e.slice(),s=[1,1,1],r=(t.opening-zS.opening)*.001;if(n==="brow"||n==="lower"){let o=n==="brow",a=o?.0368:-.0264,l=o?.00781763:-.00716852,c=o?.555:.445;s[1]=1-c*r/Math.abs(a-l),s[0]=t.width/100,i[1]=a+(e[1]-a)*s[1]}else n==="lens"&&(s[1]=1+Math.max(0,r)/.02216,i[1]+=r*.055);return{position:i,scale:s}}var rl=[1.598,1.06,1.438],Bp=[0,1.461,.025],Xu=56,U1=43,VS=180/Math.PI;function HS(n,e,t){let i=ls(e/110)*(Xu-1),s=ls((t+36)/84)*(U1-1),r=Math.min(Xu-2,Math.floor(i)),o=Math.min(U1-2,Math.floor(s)),a=o*Xu+r,l=c=>n[c]*(1-i+r)+n[c+1]*(i-r);return(l(a)*(1-s+o)+l(a+Xu)*(s-o))*.1}function GS(n,e,t){let i=n.attributes.position,s=new D(...rl).multiplyScalar(1e3),r=new D;for(let o=0;o<i.count;o++){r.fromBufferAttribute(i,o).multiply(e.scale).add(e.position).multiply(s),e.userData.family==="lens"&&r.y>0&&(r.y*=1.219-.465*I(Math.abs(r.x),80,112)),r.z+=15;let a=Math.atan2(Math.abs(r.x),r.z)*VS,l=r.y,c=Math.hypot(r.x,r.z),h=(26.65-.226*l)*(1-I(a,2,60)),u=(4.75-7.85*I(l,-9,20))*I(a,33,52)*(1-I(a,52,70)),f=(7.2-5.1*I(l,-16,23))*I(a,53,65)*(1-I(a,66,78)),d=c-h-u-f,p=HS(t,a,l)+2.8,x=p+1.32*Math.log1p(Math.exp((d-p)/1.32));r.x*=x/c,r.z=r.z*x/c-15,r.divide(s).sub(e.position).divide(e.scale),i.setXYZ(o,r.x,r.y,r.z)}i.needsUpdate=!0,n.computeVertexNormals(),n.computeBoundingBox(),n.computeBoundingSphere()}function WS(n,e,t){let i=n.attributes.position,s=new D;for(let r=0;r<i.count;r++){s.fromBufferAttribute(i,r);let o=Math.abs((s.x+e.position.x)*rl[0]);s.addScaledVector(t,1-I(o,.033,.101)),i.setXYZ(r,s.x,s.y,s.z)}i.needsUpdate=!0,n.computeVertexNormals(),n.computeBoundingBox(),n.computeBoundingSphere()}function F1(n,e,t){let i=n.children.find(r=>r.userData.family==="mouth"),s=new D().fromArray(t).sub(new D(...Bp)).divide(new D(...rl)).sub(i.position);return n.children.map(r=>{let o=r.userData.family,a=N1(o,r.position.toArray(),{width:100,opening:20});return o==="brow"&&(a.position[1]=.0368+(a.position[1]-.0368)*.67,a.scale[1]*=.67),o==="lens"&&(a.position[1]=-.0095+(a.position[1]- -.0095)*1.2,a.scale[1]*=1.2),o==="chin"&&(a.scale[2]=.84,a.position[2]-=.009,a.position[1]+=.002),o==="mouth"&&(a.scale=[.858,1.21,.89]),o==="antenna"&&(r.rotation.z=-Math.sign(r.position.x)*.065),r.scale.fromArray(a.scale),r.position.fromArray(a.position),o==="mouth"&&r.position.add(s),o==="links"&&r.traverse(c=>{c.isMesh&&WS(c.geometry,r,s)}),["brow","lower","lens","temples"].includes(o)&&r.traverse(c=>{c.isMesh&&GS(c.geometry,r,e)}),{p:r,jaw:o==="mouth"||o==="links"||o==="chin"}})}function O1(n){let e=n.getObjectByName("Visor"),t=e.geometry.clone(),i=t.attributes.position,s=new Tt(new Float32Array(i.count*2),2);for(let p=0;p<i.count;p++){let x=i.getY(p)*e.scale.y+e.position.y;s.setXY(p,.5+i.getX(p)/.14,(x+.01)/.029)}t.setAttribute("uv",s);let r=document.createElement("canvas"),o=r.width=1024,a=r.height=144,l=r.getContext("2d"),c=new kr(r);c.colorSpace=Xt,c.anisotropy=4;let h=new ft(t,new Lt({map:c,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,toneMapped:!1}));h.name="LensCaptions",h.position.z=91e-5,h.layers.set(4),h.renderOrder=4,h.onBeforeRender=(p,x,g)=>{let m=!g.layers.isEnabled(3);c.repeat.x=m?-1:1,c.offset.x=m?1:0},e.add(h),l.textAlign="center",l.textBaseline="middle";let u='px "Microsoft YaHei UI","Noto Sans CJK SC",sans-serif',f=new Path2D("M0 39 C-13 28 -53 4 -43 -22 C-35 -42 -11 -41 0 -22 C11 -41 35 -42 43 -22 C53 4 13 28 0 39 Z"),d="";return(p,x,g,m)=>{if(h.visible=!!p&&p.sec>=8.5&&p.sec<ya,!h.visible){d="";return}let _=p.sec<24.5,v=p.motion,y=p.sec>64,S=[p.mode,p.voice,x,m,Math.floor(v*(y?30:g?3:_?24:15))].join("/");if(S===d)return;d=S;let w=y?"#ffafd4":p.mode==="reply"||p.mode==="speak"?"#ff82b9":"#ff539c",E=p.voice?Math.min(1,p.age/Math.max(.1,p.span-.37)):v%6/6;l.clearRect(0,0,o,a),l.globalAlpha=y?1-I(p.sec,66.24,ya):I(p.sec,8.5,8.91);let T=l.createLinearGradient(0,0,0,a);T.addColorStop(0,w+"c7"),T.addColorStop(.23,"#42082bf8"),T.addColorStop(.76,"#2a0624fa"),T.addColorStop(1,w+"d4"),l.fillStyle=T,l.fillRect(0,0,o,a),l.save(),l.shadowColor=w,l.shadowBlur=7,l.strokeStyle=l.fillStyle=w;let b=_?.5+.5*Math.sin(v*2.7):Math.pow(.5+.5*Math.sin(v*5.4),3),M=g?1.09:1.04+.17*b;for(let N of[133,891]){l.save(),l.translate(N,73),l.scale(M,M),l.lineJoin="round",l.shadowColor="#ff008e";for(let[k,V,G]of[[17,23,"#ff06997a"],[10,10,"#ff2f9d"],[4.5,3,"#fff2fb"]])l.lineWidth=k,l.shadowBlur=V,l.strokeStyle=G,l.stroke(f);l.restore()}if(!_){for(let N=0;N<3;N++)l.fillStyle=N<p.locked||N<p.matched||y?"#fff":w+"77",l.fillRect(456+40*N,8,32,4);l.fillStyle=w,l.fillRect(233,129,558*(p.voice?E:1),4)}let C=y?"\u6D17\u8133\u6E08":p.mode==="implant"?"\u82AF\u7247\u63A5\u5165":(x||"").replace(/[\s。～，、！……？！「」]/g,"");if(C){y&&!m&&(l.globalAlpha*=1-I(bu(p.sec),0,.4));let N=Math.ceil(C.length/6),k=Math.ceil(C.length/N),V=k*Math.min(N-1,Math.floor(E*N)),G=C.slice(V,V+k),U=y?99:_?65:83;l.font="900 "+U+u,l.shadowBlur=12,l.fillStyle="#ffabd1",l.fillText(G,512,74,_?420:588),l.shadowBlur=0,l.fillText(G,512,74,_?420:588)}l.restore(),c.needsUpdate=!0}}function B1(n,e,t){let i=Z(n),s=Z(n),r=Z(s),o=new D(0,1,0);L(r,0,2.77,0,.75,.127,.245,Ge,.04),L(r,0,2.712,0,.52,.032,.192,Xe,.014),L(r,0,2.756,.125,.427,.012,.004,it);let a=[-1,1].map(p=>{let x=p*.282;L(i,x,2.921,-.39,.101,.124,1.42,Xe,.02),L(i,x,2.86,-.39,.043,.036,1.418,Ge),L(i,x,2.841,-.39,.011,.004,1.41,Ke),L(r,x,2.797,0,.145,.118,.312,Yt,.024);let g=Ae(s,0,0,0,.016,1,Xe,16),m=Ae(s,0,0,0,.026,1,Ge,16),_=Z(s);Ae(_,0,0,0,.031,.122,Yt,20),Ae(_,0,-.04,0,.032,.009,it,20);let v=Z(s);L(v,0,.062,0,.053,.121,.054,Ge,.014),L(v,0,.08,.028,.028,.084,.009,Yt,.004),L(v,0,.079,.034,.01,.042,.005,Ke),L(v,-p*.033,0,0,.097,.046,.056,Xe,.012);for(let[E,T,b,M]of[[0,.036,.058,Yt],[.034,.035,.009,vt],[.06,.026,.055,Ge],[.089,.021,.014,it]])Ae(v,-p*E,0,0,T,b,M,24).rotation.z=oe/2;$e(v,0,0,.031,.019,.003,Ke),pt(v);let y=new D,S=new D;function w(E,T,b,M){S.subVectors(T,y),E.position.lerpVectors(y,T,(b+M)/2),E.scale.y=S.length()*(M-b),E.quaternion.setFromUnitVectors(o,S.normalize())}return E=>{let T=v.position.set(-p*.081,-.022,.002);e.localToWorld(T),T.x+=p*(.091+I(E,0,.24)*.145),T.y+=I(E,.18,1)*1.91,T.z-=I(E,.18,1)*.435,y.set(x,2.704,r.position.z),w(g,T,.4,.974),w(m,T,0,.52),_.position.lerpVectors(y,T,.52),_.quaternion.copy(m.quaternion)}}),l=new D,c=new Ct,h=new Ct,u=new D(1,0,0),f=new Ct().setFromAxisAngle(o,oe),d=new Ct;return pt(i),(p,x,g)=>{let m=p>64&&!x,_=I(p,8.17,9.64)-(m?I(p,64.74,66.18):0),v=p>=0&&p<9.64||m&&p>64.74&&p<70.42;if(s.visible=v,e.visible=x||p>=0&&p<70.42,!e.visible)return;if(!v){e.position.copy(t),e.quaternion.identity();return}let y=1-I(p,.28,3.52)+I(p,67.94,70.42),S=I(p,3.07,6.35)*(1-I(p,67.32,68.88)),w=.165*y-.075*Math.sin(oe*S),E=I(g,.61,.98);l.set(0,1.073+1.437*y+.054*(1-S),-.661+.205*S+.43*g),d.copy(f).multiply(h.setFromAxisAngle(u,w));let T=e.parent;T.worldToLocal(l),T.getWorldQuaternion(c).invert().multiply(d),e.position.copy(l).lerp(t,E),e.quaternion.identity().slerp(c,1-E),r.position.z=-.661+.205*S+.43*g-.435*_;for(let b of a)b(_)}}function XS(n){let e=new bc(1,36,22),t=new En({transparent:!0,depthWrite:!1,vertexShader:`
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
      }`}),i=Tp.map(([s,r,o],a)=>{let l=Z(n),c=qt(l,new ft(e,t)),h=$e(l,0,0,0,1,.024,new Lt({color:16759267,transparent:!0,depthWrite:!1})),u=Array.from({length:6},(f,d)=>Rt(l,0,0,0,d%2?10484479:16758751,.42,.42,1));return(f,d)=>{let p=f-s;if(l.visible=p>=-3.1&&p<.56,!l.visible)return;let x=s<13||s>54,g=1.12+.075*Math.sin(a*3.6);l.position.set(r*(x?-.49:.85)+.041*Math.sin(d*2+a),g+.122*p,x?-.208:.06),l.scale.setScalar(o),c.visible=p<0,c.scale.setScalar(.004+I(p,-3.1,-.6)+.1*I(p,-.11,0));let m=da(p,0,.56);h.visible=p>=0,h.scale.setScalar(1+1.25*Math.sqrt(m)),h.material.opacity=(1-m)**3,u.forEach((_,v)=>{let y=oe*v/3+a,S=1+Math.sqrt(m)*(1.08+v%3*.6);_.visible=p>=0,_.material.opacity=(1-m)**2,_.position.set(Math.cos(y)*S,Math.sin(y)*S-m*m*.4,Math.sin(2*y)*.4)})}});return(s,r)=>i.forEach(o=>o(s.sec,r))}function qS(){let n=ln(1024,1024,(e,t,i)=>{e.translate(t/2,i/2);let s=e.createRadialGradient(0,0,21,0,0,491);s.addColorStop(0,"#fae3fb"),s.addColorStop(.4,"#ff79c4"),s.addColorStop(.79,"#aa4daf"),s.addColorStop(1,"#38193d00"),e.strokeStyle=s;for(let r=0;r<3;r++){e.rotate(oe*2/3),e.lineWidth=23,e.beginPath();for(let o=0;o<460;o++){let a=o*.024;e.lineTo(Math.cos(a)*(42+o),Math.sin(a)*(42+o))}e.stroke()}});return yn(n,!0)}function k1(n,e,t,i){let s=Z(n),r=Z(s),o=Pt(5846864,.55,.32),a=Pt(3349047,.37,.29),l=Z(t.joint.Head);l.name="CyberVisor",l.add(e);let c=t.joint.Portrait,h=F1(e,c.userData.contour,c.userData.lipAnchor),u=new Map,f=new D().fromArray(Bp).sub(new D(0,1.352,.01));e.traverse(M=>{M.isMesh&&(M.layers.set(4),M.material.name==="Visor"&&(M.material.opacity=.53,M.material.depthWrite=!1),M.material.emissive?.getHex()&&u.set(M.material,M.material.emissiveIntensity))});let d=O1(e);l.visible=!1,l.scale.fromArray(rl);let p=B1(s,l,f);Gu(r,0,0),ao(r,i,0,1.259,-1.526,0,2.351,2.309,it);let x=Z(r,0,1.32,2.853,oe);L(x,0,0,-.245,6.72,3.97,.354,a);let g=[[],[],[]];for(let M of[-1,1]){let C=Z(r,1.573*M,0,.62,-M*.44);L(C,0,1.442,0,.473,3.1,.451,o,.054),L(C,0,1.537,-.235,.292,2.716,.068,Ge,.034);for(let N=0;N<23;N++)L(C,0,.433+.098*N,-.274,.193,.017,.011,N%3===0?it:Xe);for(let N of[.161,2.774])L(C,0,N,0,.54,.125,.54,vt,.039);for(let N=0;N<7;N++){let k=-1.72+N*.77;L(r,2.33*M,1.586,k,.256,3.222,.749,a,.08),L(r,2.149*M,1.56,k,.069,2.519,.023,N%2?it:Ke)}L(r,1.8*M,1.21,-1.675,1.26,2.671,.23,o);for(let N=0;N<3;N++)$e(r,.681*M,1.033+N*.164,.307,.063,.004,it),Ae(r,.681*M,1.033+N*.164,.315,.052,.038,o,20).rotation.x=oe/2,g[2-N].push(Rt(s,.681*M,1.033+N*.164,.263,16730552,.421,.427,.3))}L(r,0,3.085,.5,6,.2,6,Ge),ga(r,6,6,.62,1,Pt(3939637,.62,.29));for(let M of[.637,.832,1.145,1.225])$e(r,0,.015,0,M,.011,M<.86?it:vt,!0);for(let M of[.747,1.239,1.306,1.374])$e(x,0,0,0,M,.016,M>1.25?vt:it),$e(r,0,2.932,0,M,.046,M>1.25?Xe:it,!0);let m=Ot(x,0,0,.042,2.58,2.58,qS()),_=Z(x);for(let M=0;M<72;M++){let C=Z(_);C.rotation.z=oe*M/36,L(C,0,1.318,.087,.017,M%6?.054:.184,.02,M%6?it:In)}let v=L1(s,r,t);pt(r);let y=XS(s),S=Jn(s,245,[3.02,2.684,2.83],16749793,.053);S.position.set(0,1.53,.216);let w=Qt(s,-.742,1.616,.27,12280319,2.92,3.7),E=new He(12280319),T=Qt(s,.662,1.315,-.324,16737180,1.07,2.627),b=Rt(s,0,1.075,-.265,16727517,.42,.19,.2);return(M,C,N,k,V,G,U,W,B=!1)=>{if(d(M,W,G,N),s.visible=Mu(k),!s.visible&&!U){l.visible=!1,c.morphTargetInfluences[0]=0;return}let J=wu(k),q=k<sn,ee=M?.sec??(q?-1:74),Ee=xa(ee,U),Me=.5+.5*Math.sin(C*2.2);c.morphTargetInfluences[0]=I(Ee,.62,.97);let xe=I(ee,8,10)*(1-(U?.48:1)*I(ee,64,65.5));p(ee,U,Ee);for(let{p:le,jaw:de}of h)de&&(le.visible=!B);for(let[le,de]of u)le.emissiveIntensity=de*(.29+xe*(.89+.52*Me));if(!s.visible)return;v(J*(1-.63*I(ee,30,58)),G?0:C,V,k),y(M||{sec:q?-10:78},C),g.forEach((le,de)=>le.forEach(ye=>{ye.material.opacity=xe*(M?.locked>de?.98:M?.matched>de?.66:M?.slot===de?.35:.09),ye.material.color.set(M?.locked>de?16734396:M?.matched>de?9698047:16730552)}));let Ce=M?.retry&&(M.mode==="retry"||M.mode==="wash"),$=Ce?M.motion-M.washStart:0,j=Ce?I($,0,1.2)*(.42+M.errors*.18):0;w.intensity=2+xe*2.475+J*.48+j*(G?.65:.58+.38*Math.sin($*2.15)),w.color.set(16744890).lerp(E,I(k,55,80)*(1-j*.82)),T.intensity=.81+xe*.72*Me+V*.83,S.rotation.y=.1*C,m.rotation.z=G?0:C*.241+(M?.extraTurn||0),m.material.opacity=.04+.31*I(k,52,80)+.59*xe,_.rotation.z=G?0:-C*.091,b.visible=N,b.material.opacity=xe*(.09+.08*Me)}}function uo(n){if(!n?.retry||n.errors<2||n.mode!=="retry"&&n.mode!=="wash")return null;let e=n.retry-3+Math.min(1,n.age/Math.max(.01,n.span)),t=I(e,.04,.53)*(1-I(e,4.4,5.42)),i=I(e,4.22,5.47);return{phase:e,open:t,gather:i}}function z1(n,e){n.uniforms.facets=e,n.fragmentShader=`uniform vec4 facets;
`+n.fragmentShader.replace("#include <tonemapping_fragment>",`
    if(facets.x>0.001){
      vec2 uv=vUv.xy/vUv.w;
      vec2 p=uv-0.5;
      float side=sign(p.x), strength=facets.x, clock=facets.y;
      float depth=facets.z, drift=facets.w;
      float skew=p.y*(0.072+0.025*sin(clock*.52))+0.026*p.y*p.y;
      float fold=mix(.56,.177+skew+.009*sin(clock*.62+side*1.6),strength);
      float d=abs(p.x)-fold;
      float arc=abs(d);
      float rim=exp(-arc*117.0);
      float edge=1.0-smoothstep(.0003,max(.0014,fwidth(d)*1.4),arc);
      vec3 ink=mix(vec3(.59,.34,1.),vec3(1.,.16,.52),.5+.5*side);
      vec2 local=vec2(abs(p.x)-(.315+.02*sin(clock*.6+side*.8))-.56*skew,p.y);
      float perspective=1.0+.39*local.x;
      local.x*=side*1.13;
      local.y+=.012*sin(clock*.67+side*1.6);
      vec2 echo=.5+local*vec2(.96,.88)*perspective;
      vec3 reflection=texture2D(tDiffuse,clamp(echo,.002,.998)).rgb;
      vec3 tint=mix(ink,vec3(1.,.57,.76),depth);
      reflection*=mix(vec3(1.),tint,.51)*(.85+.13*drift*side);
      reflection+=tint*(.016+.15*rim);
      vec3 baseColor=gl_FragColor.rgb;
      vec3 pane=mix(baseColor,reflection,smoothstep(-.003,.003,d));
      float glint=pow(max(0.,cos(clock*1.2+side*2.0+p.y*3.6)),8.);
      pane+=tint*rim*(.33+glint*.65)+vec3(1.,.74,.85)*edge*(.55+.6*glint);
      pane+=tint*(.048+glint*.073)*exp(-abs(d-.011)*645.);
      gl_FragColor.rgb=mix(baseColor,pane,strength);
    }
    #include <tonemapping_fragment>`)}function V1(n,e,t,i){let{open:s,gather:r}=e,o=i?0:t,a=i?0:Math.sin(t*.84);n.set(s,o,r,a)}function YS(){let n=new li(.18,.058,40,3),e=n.attributes.position;for(let i=0;i<e.count;i++){let s=e.getX(i);e.setZ(i,-.035*(s/.09)**2)}let t=ln(768,248,(i,s,r)=>{i.translate(s/2,r/2),i.shadowBlur=12,i.shadowColor="#ff44ae",i.lineWidth=5,i.lineCap="round",i.strokeStyle="#ff96d5",i.fillStyle="#fff6fc";for(let o of[-1,1]){i.save(),i.scale(o,1);for(let a=-1;a<=1;a++){let l=a===0?337:a<0?278:220,c=a*68;i.beginPath(),i.moveTo(82,a*20),i.lineTo(123,a*20),i.lineTo(171,c),i.lineTo(l,c),i.stroke(),i.beginPath(),i.arc(l,c,9,0,2*oe),i.fill()}i.restore()}i.rotate(oe/4),i.strokeStyle="#ffd2ef",i.lineWidth=8,i.strokeRect(-52,-52,104,104),i.fillRect(-26,-26,52,52)});return new ft(n,yn(t,!0))}function G1(n){let e=Z(n.joint.Head,0,.164,.139),t=Z(e);e.name="ControlChip";let i=Pt(16760186,.62,.22),s=Pt(1774121,.5,.23),r=pn(16736694);L(t,0,0,0,.047,.047,.008,i,.003),L(t,0,0,.004,.044,.044,.008,s,.003),L(t,0,0,.008,.028,.028,.002,r),L(t,0,0,.009,.023,.023,.002,s),L(t,0,0,.01,.011,.011,.002,pn(16768498)).rotation.z=oe/4;for(let u=0;u<4;u++){let f=Z(t);f.rotation.z=oe*u/2;for(let d=-2;d<=2;d++)L(f,d*.006,.024,.001,.003,.01,.003,i);L(f,.018,.018,.008,.002,.002,.001,r)}pt(t);let o=qt(e,YS()),a=Rt(e,0,0,.006,16725656,.18,.14,0),l=Z(e,0,0,.008),c=new Lt({color:16760803,transparent:!0,depthWrite:!1,blending:Cn});$e(l,0,0,0,.045,45e-5,c);for(let u=0;u<4;u++){let f=Z(l);f.rotation.z=u*oe/2,L(f,0,.044,0,.0013,.014,.001,c),L(f,0,.038,0,.012,.001,.001,c)}let h=[0,1,2].map(u=>{let f=$e(e,0,0,0,.04,62e-5,c.clone());return u===1&&f.material.color.set(10289151),f});return e.traverse(u=>u.layers.set(1)),(u,f,d,p,x)=>{let g=u?.mode==="implant",m=Ap(u);if(e.visible=!x&&(g||f>0),!e.visible)return;let _=I(m,.04,.36),v=I(m,.41,.625);if(t.visible=g&&m<.64,t.visible){let w=1-_;t.position.set(0,(d?.015:.079)*w,.021+.096*w-.118*v),t.rotation.set((d?0:1.16)*w,0,oe*(.25+(d?0:.5*w))),t.scale.setScalar(Math.max(.001,I(m,0,.11)*(1-.48*v))),r.color.setRGB(1,.08+.7*_,.38+.48*_)}l.visible=g&&!x&&m<.72,l.visible&&(l.scale.setScalar(1.46-.46*_-.32*v),l.rotation.z=d?0:oe*.5*_,c.opacity=I(m,0,.11)*(1-I(m,.44,.71)));for(let[w,E]of h.entries()){let T=(m-.435-.057*w)/.28;E.visible=!x&&g&&!d&&T>0&&T<1,E.visible&&(E.position.z=.009+.034*T,E.scale.setScalar(.52+1.75*T),E.material.opacity=.85*Math.sin(oe*T)**2)}let y=x?0:g?I(m,.37,.585):f,S=d||!g?1:.88+.12*Math.sin(p*3.3);o.material.opacity=y*S,o.scale.setScalar(g?.52+.48*I(m,.43,.68)-.28*I(m,.79,.99):.72),a.material.opacity=g?y*S*(1-I(m,.8,1)):0}}var KS=["M-2 10H20L39 29H81L99 47","M-2 31H16L30 45H64L77 58H89","M-2 64H25L39 50H52","M-2 83H16L40 59H62L75 72H96"],H1='<svg viewBox="0 0 105 100" preserveAspectRatio="none" aria-hidden="true">'+KS.map(n=>'<path d="'+n+'"/><path class="spark" d="'+n+'"/>').join("")+[[99,47],[89,58],[52,50],[96,72]].map(([n,e])=>'<circle cx="'+n+'" cy="'+e+'" r="1.25"/>').join("")+"</svg>";function ZS(){let n=[-2,-1,0,1,2].map((e,t)=>'<path style="--pin:'+t+'" d="M'+e*9+" -35v-12h"+e*4+"l"+e*6+' -13v-12"/><circle cx="'+e*19+'" cy="-72" r="2.1" style="--pin:'+t+'"/>').join("");return'<svg viewBox="-112 -112 224 224"><circle class="socketRing" r="92" pathLength="100"/><circle class="socketBand" r="98" pathLength="100"/><g class="socketBase"><rect x="-35" y="-35" width="70" height="70" rx="7" fill="#150d25cc"/>'+[0,90,180,270].map(e=>'<g transform="rotate('+e+')"><path class="bracket" d="M-25-45h-12l-8 8v12M-8-84h16l-8 5Z"/><g class="ports">'+n+"</g></g>").join("")+'<g class="die"><rect x="-29" y="-29" width="58" height="58" rx="4"/><rect x="-23" y="-23" width="46" height="46" rx="2" stroke="#ff86be"/><path d="M-20 0 0-20 20 0 0 20Z" fill="#e7429d"/><path class="junction" d="M-15 0Q-2-2 0-15Q2-2 15 0Q2 2 0 15Q-2 2-15 0Z"/></g></g></svg>'}function W1(n){let e=n("circuit"),t=n("chipStage"),i=t.lastElementChild;n("chipWings").innerHTML=H1+H1,n("chipSocket").innerHTML=ZS();let s,r=1,o=0,a=0,l=0;return(c,h,u,f)=>{let d=c.chamber,p=!f&&d?.mode==="implant",x=Ap(d);c.chip=d?d.sec>=60.7:c.time>=kn;let g=!f&&c.chip&&c.chipMark;if((s!==c||g!==a)&&(r=s===c&&!f?0:1,o=l,a=g,s=c),r=f?1:Math.min(1,r+h/(u?.18:.85)),l=r===1?Number(a):o+(Number(a)-o)*I(r,0,1),c.chipLight=l,e.classList.toggle("installing",p),e.hidden=f||!p&&!c.chip,t.hidden=!p,!p){e.style.opacity="";return}e.style.opacity=I(x,0,.11),e.style.setProperty("--settle",I(x,.8,1));{let m=x<.21?"\u540C\u6B65\u5B9A\u4F4D":x<.42?"\u82AF\u7247\u5C31\u4F4D":x<.61?"\u63A5\u901A\u89E6\u70B9":x<.77?"\u4FE1\u53F7\u56DE\u4F20":"\u63A5\u5165\u5B8C\u6210";i.textContent!==m&&(i.textContent=m);let _=I(x,.28,.61),v=I(x,.58,.86),y=I(x,0,.14)*(1-I(x,.8,1));e.style.setProperty("--showLink",y),e.style.setProperty("--rise",u?1:I(x,.07,.41)),e.style.setProperty("--spread",v),e.style.setProperty("--contact",_),e.style.setProperty("--surge",I(x,.5,.61)*(1-I(x,.61,.83))),e.style.setProperty("--progress",x)}}}var wa=Math.PI/180,dr=(n,e,t)=>Math.max(e,Math.min(t,n)),pr=75*wa,jS=-.113,kp=42,zp=n=>Math.min(12,Math.max(0,1-n)*21);function X1(n,e,t){let i=kp+zp(n),s=(e?13:5.85)/Math.min(1,Math.max(.46,n)),r=s*Math.pow(i/s,t),o=-.0045+(jS+.0045)*(r-s)/(i-s);return{fov:r,tilt:o}}function qu(n,e,t,i){let s=Yc(e),r=Zc(e);if(t==null||i){n.distance=r,n.distanceKey=s,n.shift=null;return}n.distanceKey!==s&&(n.shift={age:0,from:n.distance,goal:r}),n.distanceKey=s;let o=n.shift;o&&o.goal===r?(o.age+=t,n.distance=o.from+(r-o.from)*I(o.age,0,1.85),o.age>=1.85&&(n.distance=r,n.shift=null)):(n.shift=null,n.distance+=(r-n.distance)*(1-Math.exp(-t*11)),Math.abs(r-n.distance)<1e-4&&(n.distance=r))}function JS(n,e,t){if(e||n.sec<26.5)return t;let i=(n.motion??0)-(n.driftStart??0),s=Math.min(.05,t,1-t)*I(i,0,2)*(1-I(n.sec,64,66));return t+s*Math.sin(i*Math.PI/9)}function q1(n,e,t,i=Zc(e)){if(!e||e.sec<8.5||e.sec>=68.23)return;let s=1-I(e.sec,ya,68.23),r=Math.min(1,(e.sec-8.5)/18),o=I(r,0,1)*.69+r*.31,a=kp+zp(n.aspect)-10,l=r<1?Kc.distance:JS(e,t,i),c=X1(n.aspect,t,l),h=a*Math.pow(c.fov/a,o),u=-.006+(c.tilt+.006)*o;n.fov+=(h-n.fov)*s,n.rotation.x+=(u-n.rotation.x)*s*I(r,0,.21)}function Y1(n,e,t,i){if(n.centering=!1,n.third){e>=46?n.spin-=t:n.yaw-=t,n.pitch=dr(n.pitch-i,-1.27,1.07);return}let s=1-n.focus*.76;n.yaw=dr(n.yaw-t*s,-pr,pr),n.pitch=dr(n.pitch-i*s,-76*wa,61*wa)}function K1(n,e){if(n.third)return;let t=1-Math.exp(-e*(n.centering?5.2:32));n.headYaw=dr(n.headYaw+(n.yaw-n.headYaw)*t,-pr,pr),n.headPitch+=(n.pitch-n.headPitch)*t,n.centering&&Math.abs(n.headYaw)+Math.abs(n.headPitch)<.001&&(n.centering=!1),n.focus+=(n.inspect-n.focus)*(1-Math.exp(-e*7.5))}var Yu=(n,e)=>e.third?e.yaw:n.angle-Math.PI+e.headYaw;function Z1(n,e,t,i,s,r){let o=Yu(n,e),a=Math.cos(o),l=Math.sin(o);if(!e.third&&!e.centering&&(Math.hypot(t,i)>.04||n.walk>.15)){let c=dr(e.headYaw*(1-Math.exp(-s*13)),-s*5.6,s*5.6);n.angle+=c,e.headYaw-=c,e.yaw=dr(e.yaw-c,-pr,pr)}n.move(t*a+i*l,i*a-t*l,s,r,!e.third)}function j1(n,e,t,i,s,r,o,a){let{time:l,real:c,chamber:h}=t,u=!!h||l>=46&&l<180,f=l<46,d=a?0:Math.sin(c*1.63),p=f&&!a?t.walk:0,x=a?0:so(l,t.hold),g=u?I(l,56,80)*(1-I(l,158,175)):0,m=h?I(h.sec,6,8)*(1-I(h.sec,65.87,67.6)):0,_=h?+(h.sec>=ya):t.imprint&&l>=154?1-I(l,154.4,159.5):0,v=Math.hypot(i.headYaw,i.headPitch),y=1-I(v,.024,.275),S=_*y,w=S?X1(n.aspect,a,.75):null,E=u?1:o,T=i.focus*E,b=Math.max(T*y,S),M=a?0:I(l,655.03,657.35)*(1-I(l,667.58,670.4))*y*(1-i.focus),C=M*I(l,659.42,661.04)*(1-I(l,661.71,663.23)),N=s-Math.PI+dr(i.headYaw,-pr,pr),k=u&&!a?Math.sin(Math.PI*I(l,46,47.64)):0,V=.018*k,G=h&&!a?I(h.sec,.53,1.99)-I(h.sec,2.04,4.08):0,U=h?I(h.sec,2.16,4.8)*(1-I(h.sec,7.41,8.42)):0,W=h&&!a?Math.sin(I(h.sec,7.73,8.48)*Math.PI):0,B=h&&!a?I(h.sec,7.19,8.47)*(1-I(h.sec,20.5,24)):0,J=a?0:I(l,173,177.6)-I(l,180.52,185.1),q=(I(l,730.7,733.41)-I(l,734.4,738.8))*y,ee=dr(i.headPitch+(.385*G+.109*U+.026*W+.107*B+.157*q-.042*J)*y+(r-V)*(1-b)+(w?.tilt??0)*S*(1-T)+(.0028*d+.002*p*Math.sin(t.phase*2))*(1-b)-.008*M+.058*C,-78*wa,58*wa);if(n.position.copy(e.eyeOffset),e.joint.Head.localToWorld(n.position),f&&t.walk>.001){n.position.y+=t.walk*(.051+.013*t.jog+.019*Math.cos(2*t.phase))-.005*p*Math.cos(2*t.phase);let le=t.walk*.029*Math.sin(t.phase);n.position.x+=Math.cos(s)*le,n.position.z-=Math.sin(s)*le}n.position.y+=.0018*d+.012*x-.01*k;let Ee=.016+.024*I(-ee,.42,1.22),Me=p*.007*Math.sin(t.phase);n.position.x+=Math.cos(N)*Me-Math.sin(N)*Ee,n.position.z-=Math.sin(N)*Me+Math.cos(N)*Ee,n.rotation.set(ee,N,p*.004*Math.sin(t.phase)+.018*G-.014*W-.012*J,"YXZ");let xe=u?kp+5*(1-g)-10*m:l>=911?53:l>=767?66:66-22*o;f&&t.boarding&&(xe-=7*I(t.boarding.sec,1.6,2.6)+12*I(t.boarding.sec,3.71,4.76)),xe+=8*G+8*U-3.5*W+J*10;let Ce=I(l,724,732.7)*(1-I(l,909,911));xe+=(Math.min(92,Math.max(65,Math.atan(1.42/n.aspect)*2/wa))-xe)*Ce,xe+=7*q,xe+=(28.6-xe)*M-7.6*C,xe+=zp(n.aspect),xe-=x*3.6;let $=h?.keepVisor||t.keepVisor?13.4:u?6.65:4.65;w&&(xe+=(w.fov-xe)*S);let j=T*y;xe+=($-xe)*j,xe*=1-.56*i.focus*(1-E*y),n.fov=xe,n.near=.012}function J1(n,e){let t=ln(1024,512,(x,g,m)=>{x.fillStyle="#180f22",zs(x,50,36,g-100,312,e),x.font="bold 112px Consolas,monospace",x.textAlign="center",x.fillText("DLF \xB7 "+e,g/2,470)}),i=yn(t,!0),s={value:0},r={value:new lt},o={value:0},a={value:new D};i.side=xn,i.polygonOffset=!0,i.polygonOffsetFactor=-1,i.polygonOffsetUnits=-1,i.onBeforeCompile=x=>{Object.assign(x.uniforms,{stripe:r,typeX:o,heat:a,showcase:s}),x.fragmentShader=`uniform float showcase; uniform vec4 stripe; uniform vec3 heat; uniform float typeX;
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
    `)};let l=c1(n.joint.Costume,i,e),c=Array.from({length:49},(x,g)=>Array.from({length:5},(m,_)=>oo(l,g/48,_/4))),h=oo(l,.5,.49),u=oo(l,.37,.5),f=oo(l,.63,.5),d=oo(l,.5,.88),p=oo(l,.5,.12);return{subject:n,ink:l,points:c,mid:h,left:u,right:f,top:d,bottom:p,stripe:r,typeX:o,heat:a,showcase:s}}function $1(n,e,t,i){let s=J1(t,fs),r=J1(i,ro),o=Z(n),a=Z(o),l=pn(16726093),c=pn(12253945),h=Z(a,1.52,0,-73);L(h,0,1.22,0,.335,2.44,.43,Ge,.047),L(h,-.176,1.56,0,.058,1.61,.29,dn,.025);for(let ce of[-1,1])L(h,-.179,1.56,.178*ce,.019,1.56,.016,Ke);L(h,-.16,2.03,0,.45,.32,.42,ct,.054);for(let ce=0;ce<6;ce++)L(h,-.11,1.74-ce*.072,-.222,.071,.027,.009,ce<2?Ke:dn);pt(a);let u=Z(o);L(u,0,0,-.086,.115,.11,.171,ct,.018);for(let[ce,Ne,O,ie]of[[-.16,.072,.049,Ge],[-.047,.066,.036,dn],[-.025,.043,.028,vt],[-.009,.035,.016,Ge],[-.001,.022,.006,l]])Ae(u,0,0,ce,Ne,O,ie,28).rotation.x=oe/2;$e(u,0,0,.003,.028,.002,c);for(let ce of[-1,1])L(u,ce*.058,0,-.085,.007,.018,.09,l);let f=Ae(o,0,0,0,.047,1,Pt(8556964,.73,.25)),d=Ae(o,0,0,0,.081,1,ct),p=28e-5,x=79e-5,g=Ae(o,0,0,0,p,1,pn(16733284),10),m=Ae(o,0,0,0,x,1,new Lt({color:16717113,transparent:!0,opacity:.46,depthWrite:!1}),10),_=Rt(o,0,0,0,16720185,.016,.012,.9),v=Rt(o,0,0,0,16777180,.0042,.0042,1),y=Rt(o,0,0,0,16743236,.021,.0014,.86),S=Rt(u,0,0,.008,16718650,.085,.078,.82),w=qt(o,new Bi(16720194,0,.082,1.4)),E=new D(0,1,0),T=new D;function b(ce,Ne,O){T.subVectors(O,Ne),ce.position.lerpVectors(Ne,O,.5),ce.scale.y=T.length(),ce.quaternion.setFromUnitVectors(E,T.normalize())}let M=new Vt(18,2,.007,.28);M.layers.set(2);for(let ce of[g,m,_,v,y,w,u])ce.traverse(Ne=>Ne.layers.enable(2));let C=Z(o);L(C,0,0,-.042,1.74,1.077,.078,Ge,.04),L(C,0,0,-.011,1.677,1.017,.031,ct,.021);let N=Ot(C,0,.024,.009,1.59,.795,594721),k=L(C,-.738,-.443,.012,.047,.022,.012,Ke),V=Ht(C,0,-.437,.018,.574,"DLF  /  9574   \xB7   LASER","","#afecff",null,66),G=Ht(C,0,-.437,.018,.574,"DLF  /  9574   \xB7   PASS","","#99ffe1",null,65);for(let ce of[-1,1])L(C,ce*.753,1.57,-.084,.05,2.31,.066,dn),L(C,ce*.839,0,.01,.012,.638,.009,Ke);pt(C);let U=Z(C,0,.024,.019),W=Z(U);for(let ce of[-1,1])for(let Ne of[-1,1])L(W,.432*ce,.267*Ne,0,.065,.005,.001,c),L(W,.463*ce,.238*Ne,0,.004,.061,.001,c);L(U,0,-.371,0,1.47,.01,.001,ct);let B=L(U,0,-.371,.002,1,.01,.001,Ke),J=L(U,0,0,0,.006,.492,.001,fi);Rt(J,0,0,.001,6225870,9,1.1,.46);let q=new D(1.33,2.03,-73),ee=new D,Ee=new D,Me=new D,xe=new D,Ce=new D,$=new D,j=new D,le=new D,de=new D,ye=null;return function(Ne,O,ie){let he=Pu(Ne.time),re=O&&he>=682&&he<729,ae=re?he:Ne.time,be=re?I(Ne.time,649,654):O?Ru(Ne):1,{subject:Se,points:Ie,mid:rt,left:tt,right:F,top:A,bottom:K,stripe:te,typeX:pe,heat:H}=re?r:s;if(s.ink.visible=!O||Ru(Ne)>.035,r.ink.visible=O&&he>=699.94&&(!re||be>.035),re?s.heat.value.z=0:r.ink.visible&&(r.typeX.value=1,r.heat.value.z=0),s.showcase.value=O?0:1,be===1&&(pe.value=1),re&&(ie=!0),o.visible=O&&ae>=682&&ae<729,!o.visible){H.value.z=0;return}let Oe=I(ae,695,698.8)*(1-I(ae,703.25,705.23)),se=Oe>.001,Le=a1(be,re),Ue=re?be>0&&be<1:Ne.laserOn&&Ne.waiting?.[1]==="mark";te.value.set(Le.left,Le.right,Le.v,Le.down?1:-1),pe.value=be===1?1:Le.text>0?Le.u:0,H.value.set(Le.u,Le.v,Ue?.97:0),Se.model.updateMatrixWorld(!0),rt(ee),Me.subVectors(F(j),tt(le)).normalize(),xe.subVectors(A(j),K(le)).normalize(),Ee.crossVectors(Me,xe).normalize(),xe.crossVectors(Ee,Me).normalize();let me=Le.u*48,Fe=Le.v*4,Pe=Math.floor(me),ue=Math.floor(Fe);Ce.lerpVectors(Ie[Pe][ue](j),Ie[Pe+1][ue](le),me-Pe),de.lerpVectors(Ie[Pe][ue+1](j),Ie[Pe+1][ue+1](le),me-Pe),Ce.lerp(de,Fe-ue).addScaledVector(Ee,6e-4);let Re=I(be,0,.052)*(1-I(ae,700,700.56));u.position.copy(ee).addScaledVector(Ee,.327-.083*Re).addScaledVector(Me,-.122+.052*(Le.u-.5)).addScaledVector(xe,.048+.02*(Le.v-.5)),u.position.lerp($.set(1.077,2.03,-73),1-Oe*(1-I(ae,700.32,702.13))),u.lookAt(se?Ce:j.set(0,2.03,-73)),$.set(0,0,-.177),u.localToWorld($),b(f,q,$),b(d,q,j.lerpVectors(q,$,.42)),g.visible=m.visible=_.visible=v.visible=y.visible=Ue;let je=Le.draw?1:.22;if(w.intensity=Ue?.0035*je:0,S.material.opacity=Ue?.72+.2*je:.22,Ue&&(b(g,u.position,Ce),b(m,u.position,Ce),g.scale.x=g.scale.z=p*(ie?5.7:1),m.scale.x=m.scale.z=x*(ie?5.2:1),_.scale.setScalar(ie?.058:.014),v.scale.setScalar(ie?.012:.0042),_.position.copy(Ce),v.position.copy(Ce),y.position.copy(Ce),w.position.copy(Ce).addScaledVector(Ee,.008),_.material.opacity=(.84+.15*Math.sin(Ne.real*41))*je,y.material.opacity=v.material.opacity=je,g.material.color.set(Le.draw?16735328:9121851),m.material.opacity=.39*je),C.visible=se&&!ie,!C.visible)return;let z=I(ae,703.25,705.23);if(C.position.set(1.79*z,1.886+2.15*(1-I(ae,695,698.8))+.218*z,-74.56+.499*z),C.rotation.set(-.072,-z*1.33,0),k.material=be>=1?fi:Ue?l:Ke,B.material=k.material,B.scale.x=1.47*be,B.position.x=.735*(be-1),W.scale.setScalar(1.24-.24*Oe+.045*Math.sin(be*oe)),J.visible=ae>700.04&&ae<701.27,J.position.x=.441-.882*I(ae,700.04,701.27),V.visible=be<1,G.visible=!V.visible,!ye){let De=navigator.maxTouchPoints?640:960;ye=new Yn(De,De/2,{samples:navigator.maxTouchPoints?0:2}),N.material=yn(ye.texture),N.material.side=xn}M.position.copy(ee).addScaledVector(Ee,.124-.008*Math.sin(be*oe)).addScaledVector(xe,.004),M.up.copy(xe),M.lookAt(ee);let we=e.getRenderTarget();e.setRenderTarget(ye),e.render(n,M),e.setRenderTarget(we)}}function ol(n,e,t){let i=e[0].world.clone().invert(),s=[],r=wg(e.map(({world:f,width:d,height:p,oval:x})=>{let g=x?new lc(1,96).scale(d/2,p/2,1):new li(d,p);return g.computeBoundingBox(),s.push(g.boundingBox.clone().applyMatrix4(f)),g.applyMatrix4(new at().multiplyMatrices(i,f))})),o=navigator.maxTouchPoints>0,a=new kc(r,{color:12238273,clipBias:.001,textureWidth:o?1024:1664,textureHeight:o?800:1080,multisample:o?0:2});a.getRenderTarget().texture.type=hi,t&&z1(a.material,t),a.matrixAutoUpdate=!1,a.matrix.copy(e[0].world);let l=a.onBeforeRender,c=new Vt;a.onBeforeRender=function(f,d,p){if(!p.view?.offsetX)return l.call(this,f,d,p);c.matrixWorld.copy(p.matrixWorld),c.far=p.far,c.projectionMatrix.copy(p.projectionMatrix),c.projectionMatrix.elements[8]*=-1,l.call(this,f,d,c)},a.camera.layers.enable(1),a.camera.layers.enable(2),a.camera.layers.enable(4),a.layers.set(3),n.add(a);let h=new nr,u=new at;return(f,d,p=0,x=0)=>{if(!d){a.visible=!1;return}(a.matrix.elements[14]!==e[0].world.elements[14]+p||a.matrix.elements[13]!==e[0].world.elements[13]+x)&&(a.matrix.elements[14]=e[0].world.elements[14]+p,a.matrix.elements[13]=e[0].world.elements[13]+x,a.matrixWorldNeedsUpdate=!0),h.setFromProjectionMatrix(u.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse)),a.visible=p!==0||x!==0||s.some(g=>h.intersectsBox(g))}}async function Q1(n,e,t,i=async()=>{}){let s=new hu({canvas:n,antialias:!0,powerPreference:"high-performance",alpha:!1});s.outputColorSpace=Xt;let r=new Dr,o=new Vt(55,1,.024,48),a=e1(s,r);r.background=new He(1188142),r.fog=new nc(1056305,.051),await i(33,"\u6B63\u5728\u88C5\u914D\u4EBA\u5076");let l=await Mp(e),c=xu(l);await i(55,"\u6B63\u5728\u8FDE\u63A5\u751F\u4EA7\u7EBF"),r.add(c.model);let h=[],u=[],f=A1(r,h),d=E1(r),p=g1(r,u,l),x=$1(r,s,c,p.lead),g=S1(c),m=[],_=Z(r);ao(_,m,0,1.68,-74.5,0,2.65,2.41);let v=ol(r,m),y=Z(r,0,.578,-73),S=Z(r,0,0,-74.51);Ae(y,0,-.074,0,.526,.142,Ge,64),$e(y,0,.001,0,.495,.008,Ke,!0),$e(y,0,-.007,0,.522,.012,Xe,!0);for(let H=0;H<48;H++){let Oe=Z(y,0,0,0,H*oe/24);L(Oe,0,.001,.456,.009,.003,H%6?.022:.049,H%6?Xe:it)}pt(y);for(let H of[-1,1])L(S,H*1.441,2.556,0,.084,4.17,.1,Ge,.016),L(S,H*1.441,2.65,.054,.018,3.82,.018,Ke),L(_,H*1.442,1.672,-74.51,.124,1.355,.17,Xe,.018),L(_,H*1.442,1.672,-74.419,.029,.576,.019,it);let w=L(_,0,1.72,-74.472,2.636,.008,.006,Ke),E={turn:0,height:.88,angle:-.19,field:41,dist:2.56,orbitFov:47,offset:0},T=new D,b=new Vt,M=new ve(1,1),C,N=ol(r,h),k=ol(r,u),V=[];await i(78,"\u6B63\u5728\u6821\u51C6\u76EE\u955C");let G=k1(r,await Mp(t),c,V),U=G1(c),W={value:new lt},B=ol(r,V,W);o.layers.enable(3),c.joint.Portrait.layers.set(1),c.joint.Lily.layers.set(1),c.joint.Costume.layers.set(2),c.joint.Silk.layers.set(2);let{storage:J,frame:q,exit:ee,update:Ee}=R1(r),Me=P1(r),xe=ol(r,[Me.mirror]),Ce=hs(r,0,.023,0),$=["L","R"].map(H=>({ankle:c.joint["Foot"+H],mesh:hs(r,0,.018,0,.33,.466)})),j=Z(r),le=$e(j,0,0,0,.562,.007,Ke),de=Rt(j,.26,.307,.11,Ei,1.64,1.21,.35);Rt(j,-.35,.12,.01,61149,1.8,1.52,.42);let ye=Qt(j,.23,.087,1.91,16763346,1.72,3.5),ce=new D,Ne=matchMedia("(prefers-reduced-motion: reduce)"),O=0,ie=0,he=0,re;function ae(){let H=n.clientWidth||innerWidth,Oe=n.clientHeight||innerHeight,se=Math.min(devicePixelRatio,1.6,Math.sqrt((navigator.maxTouchPoints?105e4:23e5)/(H*Oe)));H===O&&Oe===ie&&he===se||(O=H,ie=Oe,he=se,s.setPixelRatio(se),s.setSize(O,ie,!1),o.aspect=O/ie,o.updateProjectionMatrix())}let be=r.background;function Se(H,Oe,se,Le){ae();let Ue=Oe==="playing"&&H.boarding?sl(H.boarding):null;if(!se.third&&H.chamber&&Oe==="playing"){let Fe=H.chamber.sec,Pe=1-I(Fe,3.9,5.96)*(1-I(Fe,69.76,71.61));se={...se,headYaw:se.headYaw*Pe,headPitch:se.headPitch*Pe,focus:se.focus*Pe}}if(!Ue?.join){pe(H,Oe,se,Le,Ue);return}let me=Math.round(ie*(1-Ue.join));s.setScissorTest(!0);try{me>0&&(s.setScissor(0,0,O,me),pe(H,Oe,se,Le,Ue)),s.setScissor(0,me,O,ie-me),pe({...H,time:46},Oe,se,Le,Ue)}finally{s.setScissorTest(!1),s.setScissor(0,0,O,ie)}}let Ie=Ng(c.joint),rt=0,tt=0,F,A=0,K=0,te=1;function pe(H,Oe,se,Le,Ue){let me=Oe==="finale"?H.coda:0,Fe=me&&!Ne.matches?I(me,0,1.76):0;if(Fe){let dt=1-Fe;se={...se,headYaw:se.headYaw*dt,headPitch:se.headPitch*dt,pitch:se.pitch*dt,spin:co(se.spin)*dt,zoom:1+(se.zoom-1)*dt,focus:se.focus*dt}}let Pe=Oe==="menu"||Oe==="select",ue=Pe?310:H.time,Re=H.real,je=Xi(ue),z=!Pe&&H.chamber,we=!Pe&&H.waiting?.[1]==="fitting",De=!Pe&&H.waiting?.[1]==="pose",Ye=Ne.matches||F!==H?1:1-Math.exp(-Le*8);rt+=(Number(De)-rt)*Ye,tt+=(+!!H.faceView-tt)*Ye,we&&!se.third&&(se={...se,third:!1,headPitch:0,headYaw:0,focus:0}),o.view?.enabled&&o.clearViewOffset();let ge=I(ue,703.25,707)*(1-I(ue,707.12,709.92)),fe=I(ue,704.18,706.45)*(1-I(ue,707.6,710));_.visible=fe>0&&!se.third,S.visible=fe>0,_.position.y=3.51*(1-fe),w.visible=ue>=706.1&&ue<707,w.position.y=2.84-2.32*I(ue,706.1,707),y.visible=ge>0,y.position.y=.578-.41*(1-ge);let Ve=!Pe&&ue<46,nt=Ve,wt=Pe||ue>=265&&ue<767,gt=!Pe&&Mu(ue),xi=!Pe&&!!(z?.keepVisor||H.keepVisor)&&!(rt*tt>.42),an=ue>=767&&ue<911,ti=ue>=911;f.root.visible=nt,d.root.visible=je===2,p.root.visible=wt,Me.hall.visible=ti,J.visible=an,j.visible=Pe;let _n=0,Ln=0,Mn=0,bn=oe;wt&&(Mn=p.update(ue,Re,H,Pe),Ln=.58),nt&&(f.update(ue,Re,Ue),Mn=H.z,_n=H.x,bn=H.angle),je===2&&d.update(ue,Re),an&&Ee(ue,Re,!se.third),an&&(bn=oe-.51*I(ue,899,902)-Math.max(-.58,Math.min(.58,H.spin)),Ln=.13+H.lift,q.rotation.y=bn-oe,q.position.y=Ln,q.visible=!0),ti&&(bn=oe,Mn=1.16,Ln=.18,Me.update(ue,Re,se.third,H.returning,me,Ne.matches));let Dn=se.third;W.value.set(0,0,0,0);let qs=!Pe&&!Dn,Ji=Ve?-.164:gt?-.113:-.056,Ys=0;Ue&&(Ji=-.164+.051*Ue.sit),wt&&!Pe&&(Ys=Iu(ue),bn=oe+Ys,p.turn(bn),Ji-=.072*Math.abs(Math.sin(Ys))),an&&(Ji-=.18*I(ue,899,903)),ti&&(Ji=-.148-.067*I(ue,915,919));let Wn=Nu(ue);if(Ue&&(Wn.sit=Ue.sit),gt&&(Wn.sit=1-I(ue,175.24,178.44),Mn=-gu(Wn.sit)),Pe)re??=Qg(),c.fx.imprint.value=re(Le),Ln=.729,bn=.37+Math.sin(Re*.33)*.053,Object.assign(Wn,{look:-.39,pitch:.022,wind:.15+.068*Math.sin(Re),gesture:0});else{re=null;let dt=c.fx.imprint;z?dt.value=I(z.sec,66.19,66.74):((K!==Number(H.neon)||F!==H)&&(K=Number(H.neon),A=dt.value,te=F!==H?1:0),te=Math.min(1,te+Le/(Ne.matches?.18:.78)),dt.value=te===1?K:A+(K-A)*I(te,0,1)),Object.assign(Wn,{look:qs?se.headYaw*.75*(1-Wn.freeze):0,pitch:-(qs?se.headPitch*.61:se.pitch*.24)*(1-Wn.freeze),gesture:ue>=315?H.pose:0,phase:H.phase,walk:Ve?H.walk:0,jog:H.jog,stepLength:H.stepLength,lateral:H.dirX*Math.cos(bn)-H.dirZ*Math.sin(bn),forward:H.dirX*Math.sin(bn)+H.dirZ*Math.cos(bn)})}c.model.position.set(_n,Ln,Mn),c.model.rotation.y=bn,Wn.inhale=so(ue,H.hold),c.pose(Re,Wn),c.expression(!Pe&&ue>=326?H.expression:0,F===H&&!Ne.matches?Le:null),me&&c.fx.blink.value.lerp(M,I(me,2.75,3.54)),Ie(Wn.gesture,F===H&&!Ne.matches?Le:null),F=Pe?null:H,Pe&&(c.joint.ArmL.rotation.y+=.39,c.joint.ArmL.rotation.x-=.086),g(H.kit,ue,Re,Ne.matches,se.third),G(z,Re,se.third,ue,Wn.inhale,Ne.matches,xi,H.reflectedLine,ue>=707&&H.visorOpen),U(z,!Pe&&H.chipLight||0,Ne.matches,Re,se.third),o.layers.disable(1),o.layers.enable(2),o.layers.disable(4),qs||o.layers.enable(1),(!qs||z&&xa(z.sec,xi)<.86)&&o.layers.enable(4),Ce.visible=Ve||je===2,Ce.position.set(_n,.02,Mn),Ce.material.opacity=Ve?.54:.88;for(let{ankle:dt,mesh:Gt}of $)Gt.visible=Ve||gt,Gt.visible&&(ce.set(0,0,.051),dt.localToWorld(ce),Gt.position.set(ce.x,.019,ce.z),Gt.rotation.set(-oe*.5,bn,0,"YXZ"),Gt.material.opacity=.91-.73*I(ce.y,.132,.234));be.set(ti?4404281:an?131333:1253167),r.fog.color.set(Pe?1385272:ti?2628930:an?131332:1320764),r.fog.density=Pe?.107:an?.152:nt?.055:ti?.026:.044;let go=an?.315+.12*I(ue,890,902):je===2?.49:Pe?.79:ti?.31+.43*I(ue,911,913)-.68*I(me,2.4,4.5):1;if(r.environmentIntensity=go*.84,r.children[0].intensity=.83*go,a.key.intensity=1.5*go,a.rim.intensity=(Pe?2.5:1.24)*go,o.near=.024,Pe){let dt=o.aspect<.88,Gt=dt?2.18:1.79;j.position.set(.013,Ln+1.255,Mn-.34),le.rotation.y=.11,de.material.opacity=.34+.06*Math.cos(Re),o.position.set(.13+Math.sin(Re*.26)*.027,Ln+1.298,Mn+Gt);let Sn=dt?-.062:Math.max(-.69,-.225*o.aspect);o.lookAt(Sn,Ln+(dt?.997:1.202),Mn),o.fov=dt?39:34}else if(Dn){let dt=gt?I(ue,78,87)-I(ue,148,158):0,Gt=I(ue,695,699)*(1-I(ue,705,710)),Sn=Ue?.sit||0,Xn=(gt?1.85-.683*dt:Ve?2.84-.99*Sn:ti?2.94:an?2.84:je===2?2.14:2.666+.66*I(ue,724,732)-1.13*Gt)*se.zoom,xo=Ve?se.yaw:oe+se.spin-.53*Gt-(.78-.408*I(ue,731,735))*(I(ue,720,727)-I(ue,745,751))+Ys*(wt?je===5?1.39:.8:0)+(gt?.19+.49*(1-I(ue,86,92))+.167*Math.cos(Re*.34):0),P=Math.min(1.36,Math.max(-.52,(Ve?.181+.005*Sn:ti?.117:.186)-se.pitch));if(ce.set(_n,Ln+(gt?.863+.149*dt+.18*I(ue,175,179):je===2?.873:Ve?1.021-.158*Sn:.946),Mn),ce.x+=.214*Gt,ce.y+=.216*Gt+.505*(I(ue,728,732)-I(ue,734,738)),o.position.set(_n+Math.sin(xo)*Xn*Math.cos(P),ce.y+Math.sin(P)*Xn,Mn+Math.cos(xo)*Xn*Math.cos(P)),nt&&(o.position.z=Math.min(4.95,Math.max(-3.449,o.position.z)),o.position.x=Math.max(-4.43,Math.min(4.43,o.position.x))),wt&&(o.position.x=Math.min(2.18,o.position.x),je===5&&Math.abs(o.position.z+38.92)<1.44&&(o.position.x=Math.min(1.494,o.position.x))),nt&&o.position.z<.32&&(Math.abs(_n)>1.17?o.position.z=.32:o.position.x=Math.max(-1.19,Math.min(1.19,o.position.x))),je===2&&o.position.clampLength(0,2.62),Ue)o.position.z=Math.max((Ve?ps:0)-1.405,o.position.z),o.position.x=ia.clamp(o.position.x,-1.132,1.132);else if(gt){o.position.z=Math.max(-1.405,o.position.z);let X=1.132+2*I(ue,46,48);o.position.x=ia.clamp(o.position.x,-X,X)}o.position.y=Math.max(.25,Math.min(nt?2.59:4.264,o.position.y)),o.lookAt(ce),o.fov=gt?47-11*dt:Ve?57-10*Sn:47+10*I(ue,724,734)*(1-I(ue,754,764)),nt&&Ue&&(o.fov+=9*I(H.boarding.sec,.68,1.4)*(1-I(H.boarding.sec,2.48,4.68)))}else{let dt=wt&&je!==7?Math.abs(Math.sin(Ys)):0;j1(o,c,H,se,bn,Ji,dt,Ne.matches),q1(o,z,Ne.matches,se.distance);let Gt=uo(z);Gt&&V1(W.value,Gt,z.motion-z.washStart,Ne.matches)}if(Dn&&!Pe&&di(z)&&(o.fov=o.aspect<1?58:48,o.setViewOffset(O,ie,O<ie?0:-O*.19,O<ie?ie*.225:0,O,ie)),Dn&&!Pe&&o.aspect<.85&&(o.fov+=11),rt>.001&&wt&&!Pe){let dt=O<ie,Gt=tt,Sn=rt;if(Dn){let Xn=.512*Gt*Sn;o.position.y+=Xn,ce.y+=Xn,o.lookAt(ce),o.fov+=((dt?26:12)-o.fov)*Gt*Sn}else{let Xn=1-I(Math.hypot(se.headYaw,se.headPitch),.045,.24);o.fov+=((dt?41-27*Gt:25-18*Gt)-o.fov)*Sn*Xn,o.rotation.x+=(-.131+.129*Gt-o.rotation.x)*Sn*Xn}o.setViewOffset(O,ie,dt?0:.111*O*Sn,dt?ie*.101*Sn:0,O,ie)}if(ge){let dt=O<ie,Gt=H.kitFrame||(H.kitClose?1:0),Sn=[[.9,dt?-.223:-.204,dt?80:44,2.71,48,0],[1.456,-.006,dt?32:17.1,1.07,39,0],[1.316,-.047,dt?17:9.7,.85,30,0],[.96,-.164,dt?43:23,1.87,39,.147]][Gt],Xn=Ne.matches||H!==C?1:1-Math.exp(-Le*9.2),[xo,P,X,Q,ne,Y]=Sn;for(let[Qe,et]of Object.entries({height:xo,angle:P,field:X,dist:Q,orbitFov:ne,offset:Y}))E[Qe]+=(et-E[Qe])*Xn;E.turn+=co((H.kitAngle||0)-E.turn)*Xn,C=H;let Te=co(E.turn)*ge;c.model.rotation.y+=Te,y.rotation.y=Te;let ze=dt?0:O*.181,Ze=dt?ie*.22:0;if(Dn){let Qe=oe+se.spin*(1-ge),et=.046-se.pitch,Je=E.dist*se.zoom;ce.set(_n,Ln+E.height,Mn),T.set(_n+Math.sin(Qe)*Je*Math.cos(et),ce.y+Math.sin(et)*Je,Mn+Math.cos(Qe)*Je*Math.cos(et)),b.position.copy(T),b.lookAt(ce),o.position.lerp(T,ge),o.quaternion.slerp(b.quaternion,ge),o.fov+=(E.orbitFov*(dt?1.74:1)-o.fov)*ge}else o.rotation.x+=(E.angle-o.rotation.x)*ge,o.rotation.y*=1-ge,o.fov+=(E.field-o.fov)*ge,we&&o.layers.disable(2);let qe=E.offset/(2*Math.tan(o.fov*oe/360)*(Dn?E.dist:3.09));o.setViewOffset(O,ie,(ze+(Dn?1:-1)*ie*qe)*ge,Ze*ge,O,ie)}else C=null;if(Fe){let dt=I(me,.15,3.38);Dn?(ce.set(_n,Ln+1.39,Mn),b.position.copy(o.position),b.lookAt(ce),o.quaternion.slerp(b.quaternion,dt)):o.rotation.x+=(-.037-o.rotation.x)*dt,o.fov+=((Dn?17:14)/Math.min(1,Math.max(.55,o.aspect))-o.fov)*dt}o.updateProjectionMatrix(),o.updateMatrixWorld(),N(o,nt,Ue?.sit*Hu||0),B(o,gt),v(o,_.visible,0,_.position.y),k(o,wt&&!Pe),xe(o,ti&&qs),x(H,!Pe,Dn),s.render(r,o)}return{draw:Se,renderer:s,cam:o,hero:c,exit:ee}}var Vp={paper:[.17,.94,1.65,.21],stamp:[1.938,2.44,1.48,0],lower:[3.403,5.69,3.75,.26],magnet:[6.04,6.66,1.42,0],carriage:[7.926,11.076,3.04,.34],stop:[11.08,11.59,1.52,0],probe:[12.944,14.24,3.95,.34],sweep:[16.855,19.55,2.14,-.46],pass:[19.916,20.61,2.7,0],stars:[21.9,25.477,5.32,.66],ticket:[25.731,26.73,1.52,.08]};var Ku=[0,3,2,4,1,5,7,6],$S=[.29,.07,.78,.41,.28,.03,.76,.43],QS=[0,3,1,2,4,7,5,6];function ex(n){if(n?.mode!=="wash"&&n?.mode!=="retry")return null;let e=n.retry?Math.min(2,n.errors||1):0,t=Math.max(0,n.motion-n.washStart),i=[3.38,2.37,1.82][e],s=Math.floor(t/i),r=QS[(s+e*2)%8];return{level:e,time:t,event:s,index:r,age:t-s*i,exit:Tu(n)}}var Zu=n=>"cvAir"+(n+1),tx=(n,e,t)=>$S[n]-(.034+.005*(n%3)+.012*t)*e,nx=n=>[.812,.68,.569][n];function ix(n,e,t,i){let s=Ku.map((r,o)=>{let a=Zu(r);return Array.from({length:3},()=>{let l=document.createElement("p"),c=document.createElement("span"),h=document.createElement("span");return c.lang="ja",c.textContent=e.voices[a].ja.replace(/。$/,""),h.textContent=e.actions[a],l.style.top=11.2+o*9.42+"%",l.append(c,h),n.append(l),l})});return r=>{let{level:o,time:a,index:l,age:c,exit:h}=ex(r),u=nx(o),f=e.voices[Zu(l)].duration,d=I(c,0,.3)*(1-I(c,f*.64,f));n.dataset.level!==String(o)&&(n.dataset.level=String(o)),n.classList.toggle("only-zh",!t.jaCaptions),n.classList.toggle("only-ja",!t.captions);let p=uo(r),x=p?I(p.phase,.72,1.29)*(1-I(p.phase,3.63,4.87)):1;n.style.opacity=I(a,0,.7)*(1-I(h,.54,1));for(let[g,m]of s.entries()){let _=Ku[g]===l?d:0,v=p&&g%2,y=tx(g,i.matches?0:a,o),S=y-Math.round((y-.5)/u)*u,w=I(h+Math.abs(g-3.5)*.075,.29,.99);for(let[E,T]of m.entries()){let b=(v?1-S:S)+(E-1)*u,M=Math.abs(b-.5),C=I(a,0,.55+g*.034)*(1-w),N=E===1?_:0,k=Math.abs(g-3.5)/3.5,V=p?(.12+.52*k+.31*N)*(.1+.9*x):1;T.style.opacity=C*(.79+.21*N)*(1-I(M,.52,.74))*V;let G=p&&!i.matches?Math.sin((b-.5)*Math.PI):0,U=i.matches?0:Math.sin(a*.79+g)*.26-w*3.2+G*G*(3.5-g);T.style.transform="translate3d("+b*100+"%, "+U+"vmin,0) rotate("+G*(3.5-g)*1.64+"deg)",T.style.setProperty("--glow",N.toFixed(2))}}}}var ju=class{constructor(e,t,i,s){this.ctx=e,this.bank=i,this.active=new Set,this.bus=e.createGain();let r=e.createBiquadFilter(),o=e.createBiquadFilter();r.type="highpass",r.frequency.value=172,o.type="lowpass",o.frequency.value=8400,this.bus.connect(r).connect(o).connect(t);let a=e.createConvolver(),l=e.createGain();a.buffer=s,l.gain.value=.48,o.connect(a).connect(l).connect(t),this.buffers=[],this.ready=Promise.all(Ku.map(async c=>{let h=i.voices[Zu(c)];h&&(this.buffers[c]=await e.decodeAudioData(Wc(h.data)))})).catch(()=>{})}reset(){let e=this.ctx.currentTime;this.bus.gain.cancelScheduledValues(e),this.bus.gain.setTargetAtTime(0,e,.074);for(let t of this.active)t.fade.gain.cancelScheduledValues(e),t.fade.gain.setTargetAtTime(0,e,.032),t.src.stop(e+.15);this.active.clear(),this.group=null}update(e,t){let i=ex(e);if(!i){this.group&&this.reset();return}let{time:s,event:r,level:o,index:a,age:l,exit:c}=i,h=this.ctx.currentTime;(this.group!==e||this.start!==e.washStart)&&(this.reset(),this.group=e,this.start=e.washStart,this.event=-1);let u=(t?.35:.54)+o*.058;if(this.bus.gain.setTargetAtTime(u*(1-I(c,.02,.86)),h,.08),r===this.event||!this.buffers[a]||c>.06)return;this.event=r;let f=Ku.indexOf(a),d=tx(f,s-l,o),p=nx(o),x=d-Math.round((d-.5)/p)*p,g=Math.min(1,Math.max(-1,(x-.5)/p*2)),m=uo(e),_=m?(r%2?.91:-.91)*(1-m.gather):Math.sign(g||1)*(.51+Math.abs(g)*.4);this.play(a,l,_,o)}play(e,t,i,s){let r=this.ctx,o=r.currentTime,a=this.buffers[e],l=.975-.019*s,c=a.duration/l-t;if(c<.18)return;let h=r.createBufferSource(),u=r.createGain(),f=r.createStereoPanner();h.buffer=a,h.playbackRate.value=l;let d=this.bank.voices[Zu(e)].gain||1;u.gain.setValueAtTime(0,o),u.gain.linearRampToValueAtTime(d,o+.074),u.gain.setValueAtTime(d,o+c-.085),u.gain.linearRampToValueAtTime(0,o+c),f.pan.setValueAtTime(i,o),f.pan.linearRampToValueAtTime(s===2?0:-i*.57,o+c),h.connect(u).connect(f).connect(this.bus);let p=[[.21,-i,.32+s*.07],[.46,i,.17+s*.055]];s&&p.push([.76,-i,.1+s*.045]);for(let[g,m,_]of p){let v=r.createDelay(),y=r.createStereoPanner(),S=r.createGain();y.pan.value=m,v.delayTime.value=g,S.gain.value=_,u.connect(v).connect(S).connect(y).connect(this.bus)}let x={src:h,fade:u};this.active.add(x),h.onended=()=>{this.active.delete(x),h.disconnect(),u.disconnect(),f.disconnect()},h.start(o,t*l)}};var Ju={step:[.89,1.34],step2:[1.94,2.44],button:[4.41,5.18],latch:[6.862,7.53],press:[8,11.2],laser:[12,15.54],mist:[16,18.4],water:[20,23.96],fan:[24.11,26.91],pack:[28,30.9],seal:[30.81,31.99],equip:[0,2.36],bell:[3,5.94],power:[6,8.99],pearl:[16.02,16.82],burst:[18.04,19.47]};function fo(n,e,t,i=0,s=.71){let r=n.createBiquadFilter();return r.type=e,r.frequency.value=t,r.Q.value=s,r.gain.value=i,r}function sx(n,e,t,i,s,r){let o=n.createDynamicsCompressor();for(let[a,l]of Object.entries({threshold:e,knee:t,ratio:i,attack:s,release:r}))o[a].value=l;return o}var $u=class{constructor(e,t){this.bank=e,this.pref=t,this.speech=new Audio,this.transients=new Set,this.epoch=0,this.line=""}start(){if(!this.ctx){let e=this.ctx=new AudioContext,t=sx(e,-5,5,8,.003,.14),i=e.createGain(),s=e.createWaveShaper();i.gain.value=.39,s.curve=Float32Array.from({length:4097},(f,d)=>{let p=d/1024-2,x=Math.abs(p);return x<=.64?p:Math.sign(p)*(.64+.19*Math.tanh((x-.64)/.19))}),s.oversample="2x",t.connect(i).connect(s).connect(e.destination),this.voice=e.createGain(),this.voice.connect(t),this.dialog=e.createGain();let r=e.createGain();r.gain.value=1.19,this.near=e.createStereoPanner(),this.dialog.connect(this.near).connect(fo(e,"highpass",78)).connect(fo(e,"peaking",285,-1.25,.9)).connect(fo(e,"peaking",2650,1.55,.76)).connect(sx(e,-15,9,2,.008,.15)).connect(r).connect(this.voice);let o=this.reflections=e.createGain();o.gain.value=0;let a=e.createConvolver(),l=e.createBuffer(2,Math.floor(e.sampleRate*1.36),e.sampleRate),c=9574;for(let f=0;f<2;f++){let d=l.getChannelData(f);for(let p=0;p<d.length;p++){c=Math.imul(1664525,c)+1013904223|0;let x=p/e.sampleRate-.032;d[p]=x>0?c/2147483648*Math.exp(-4.6*x)*Math.min(1,95*x):0}}a.buffer=l,this.whispers=new ju(e,this.voice,this.bank,l);let h=e.createGain();h.gain.value=.29;let u=this.dialog.connect(o).connect(fo(e,"highpass",255)).connect(fo(e,"lowpass",5900));u.connect(a).connect(h).connect(this.voice);for(let[f,d,p]of[[.152,.21,-.55],[.291,.148,.63],[.48,.078,-.29]]){let x=e.createDelay(),g=e.createGain(),m=e.createStereoPanner();x.delayTime.value=f,g.gain.value=d,m.pan.value=p,u.connect(x).connect(g).connect(m).connect(this.voice)}e.createMediaElementSource&&(this.foreground=e.createMediaElementSource(this.speech),this.foreground.connect(this.dialog)),this.mix=e.createGain(),this.duck=e.createGain(),this.mix.connect(this.duck).connect(t),this.air=e.createGain(),this.air.gain.value=0,this.wind=fo(e,"lowpass",1600),this.air.connect(fo(e,"highpass",190)).connect(this.wind).connect(this.mix),this.room=e.createStereoPanner(),this.room.connect(this.mix),this.motor=e.createGain(),this.motor.gain.value=0,this.motor.connect(this.room),this.pool=e.createGain(),this.pool.gain.value=0,this.pool.connect(this.mix),this.ready=Promise.all(["foley","belt","gear","bath","cues"].map(async f=>{this[f]=await e.decodeAudioData(Wc(this.bank[f]))})).then(()=>{let f=e.createBufferSource();f.buffer=this.belt,f.loop=!0,f.loopStart=.5,f.loopEnd=17.5,f.connect(this.motor),f.start();let d=e.createBufferSource();d.buffer=this.bath,d.loop=!0,d.loopStart=.88,d.loopEnd=15.55,d.connect(this.pool),d.start(0,.88)})}this.ctx.resume(),this.level()}level(){let{mute:e,voiceVolume:t,effectVolume:i}=this.pref;this.speech.volume=this.foreground?1:e?0:t*.01,this.ctx&&(this.voice.gain.setTargetAtTime(e?0:t*.01,this.ctx.currentTime,.012),this.mix.gain.setTargetAtTime(e?0:i*.01,this.ctx.currentTime,.012),this.ducking=null)}balance(){let e=!this.pref.mute&&this.pref.voiceVolume>0&&!this.speech.paused;e!==this.ducking&&(this.ducking=e,this.duck.gain.setTargetAtTime(e?.53:1,this.ctx.currentTime,e?.052:.32))}face(e){if(!this.room)return;let t=.62*Math.sin(e);Math.abs(t-(this.lastPan||0))<.004||(this.lastPan=t,this.room.pan.setTargetAtTime(t,this.ctx.currentTime,.067))}stop(){this.speech.pause(),this.ctx&&this.ctx.suspend()}reset(){this.whispers?.reset(),this.marking(!1),this.skipped="",this.inhaling=null,this.speech.pause(),this.line="",this.epoch++;for(let e of this.transients)e.stop();this.transients.clear(),this.pool&&(this.pool.gain.cancelScheduledValues(this.ctx.currentTime),this.pool.gain.setValueAtTime(0,this.ctx.currentTime))}mixCue(e){let t=this.ctx.currentTime,i=/^cv(R[123]|Oath)/.test(e),s=/^(?:face\d|pose\d|kit\d|cvHint|cvRegret)/.test(e),r=/[1357b]$/.test(e)?1:-1,o=this.near.pan;o.cancelScheduledValues(t),o.setValueAtTime(s?.29*r:0,t),s&&o.linearRampToValueAtTime(-.09*r,t+this.bank.voices[e].duration),this.reflections.gain.setValueAtTime(i?1:0,t),this.dialog.gain.setValueAtTime((this.bank.voices[e].gain||1)*(i?.93:1),t)}cue(e,t=1,i=0){let s=this.bank.voices[e];this.skipped="",!(!s||!this.ctx||this.pref.mute)&&(this.speech.pause(),this.mixCue(e),this.speech.src="data:audio/"+s.mime+";base64,"+s.data,i>0&&(this.speech.currentTime=i),this.speech.playbackRate=Math.min(2,Math.max(1,t)),this.speech.preservesPitch=!0,this.speech.play().catch(()=>{}),this.line=String(e))}remaining(e){return!e||this.pref.mute||this.line!==e||this.speech.paused||this.speech.ended?0:Math.max(.01,((this.speech.duration||this.bank.voices[e].duration)-this.speech.currentTime)/this.speech.playbackRate)}resumeLine(){this.line&&!this.speech.ended&&this.speech.play().catch(()=>{})}skipLine(e){this.skipped=e,this.speech.pause(),this.line="",this.balance()}dimMachines(){if(!this.motor)return;let e=this.ctx.currentTime;for(let t of[this.motor,this.pool,this.air])t.gain.setTargetAtTime(0,e,.32)}source(e,t,i,s,r,o,a){let l=this.ctx,c=l.createBufferSource(),h=l.createGain(),u=l.createStereoPanner();return c.buffer=this[e],u.pan.setValueAtTime(t,r),u.pan.linearRampToValueAtTime(i,r+s),c.connect(h).connect(u).connect(a),h.gain.setValueAtTime(0,r),h.gain.linearRampToValueAtTime(o,r+.009),h.gain.setValueAtTime(o,r+s*.78),h.gain.linearRampToValueAtTime(0,r+s),this.transients.add(c),c.onended=()=>{this.transients.delete(c),c.disconnect(),h.disconnect(),u.disconnect()},c}afterDecode(e){let t=this.epoch;this.ready.then(()=>{t===this.epoch&&e()})}inhale(e){if(!this.foley||this.pref.mute)return;let t=this.ctx.currentTime;if(!this.inhaling&&e>.003){let i=this.inhaling=this.ctx.createBufferSource();i.buffer=this.foley,i.loop=!0,i.loopStart=Ju.mist[0]+.15,i.loopEnd=Ju.mist[1]-.21,i.connect(this.air),i.start(t,i.loopStart),this.transients.add(i),i.onended=()=>{this.transients.delete(i),i.disconnect()}}this.inhaling&&(this.inhaling.playbackRate.setTargetAtTime(.68+.32*e,t,.055),this.wind.frequency.setTargetAtTime(1300+2450*e,t,.08),this.air.gain.setTargetAtTime(.46*Math.sqrt(e)*(1-e**6),t,.045),e<=.003&&(this.inhaling.stop(t+.21),this.inhaling=null))}marking(e,t=0){if(!e||this.pref.mute){this.laser&&(this.laser.stop(),this.laser=null);return}if(this.laser){let a=t<.035?.78:t<.806?1.07+.068*Math.sin(t*245):1.28;this.laser.playbackRate.setTargetAtTime(a,this.ctx.currentTime,.021);return}if(!this.foley)return;let[i,s]=Ju.laser,r=this.ctx.currentTime,o=this.source("foley",-.29,-.19,4,r,.42,this.room);o.loop=!0,o.loopStart=i,o.loopEnd=s,o.start(r,i),this.laser=o}play(e,t=.57,i=1,s=0){let r=Vp[e]||Ju[e];if(!this.ctx||!r||this.pref.mute)return;let o=Vp[e]?"cues":["equip","bell","power"].includes(e)?"gear":["pearl","burst"].includes(e)?"bath":"foley";if(!this[o])return this.afterDecode(()=>this.play(e,t,i,s));let a=o==="foley"&&!["button","step","step2"].includes(e)||["carriage","probe","sweep","pass"].includes(e),[l,c,h=1,u=0]=r,f=this.ctx.currentTime,d=this.source(o,s,s+u,(c-l)/i,f,t*h,a?this.room:this.mix);d.playbackRate.value=i,d.start(f,l,c-l)}sync(e,t=0,i=null){if(!this.ctx)return;this.whispers.update(i,!this.speech.paused&&!this.speech.ended);let s=Math.max(0,Math.min(1,(t-7)/4,(69-t)/5));this.pool.gain.setTargetAtTime(s*30,this.ctx.currentTime,.17),this.motor.gain.setTargetAtTime((e<180?.045:e>764?.094:.28)*(1-s),this.ctx.currentTime,.16),this.balance()}};function rx(n,e,t,i){let s=!1,r=!1,o=!1,a=0,l=0,c,h;n.volume=0,n.src="data:audio/"+e.mime+";base64,"+e.data;let u=()=>Math.min(1,Math.max(0,t.musicVolume*.01));function f(_){l=_,h?h.gain.value=_:n.volume=_}function d(_,v){cancelAnimationFrame(a);let y=performance.now(),S=l,w=E=>{let T=Math.max(0,Math.min(1,(E-y)/v));f(S+(_-S)*T*T*(3-2*T)),T<1?a=requestAnimationFrame(w):_||n.pause()};a=requestAnimationFrame(w)}function p(_){r!==_&&(r=_,i())}function x(){!s||t.mute||!u()||document.hidden||o||(!h&&n.volume===1&&l===0&&window.AudioContext&&(c=new AudioContext,h=c.createGain(),h.gain.value=0,c.createMediaElementSource(n).connect(h).connect(c.destination)),c?.state==="suspended"&&c.resume().catch(()=>{}),!(!n.paused&&!r)&&(o=!0,n.play().then(()=>{s&&!t.mute&&!document.hidden&&u()?(p(c?.state==="suspended"),d(u(),850)):n.pause()}).catch(_=>{s&&!t.mute&&_.name==="NotAllowedError"&&p(!0)}).finally(()=>{o=!1})))}function g(_=s){s=_,t.mute||!u()||document.hidden?(cancelAnimationFrame(a),n.pause(),f(0),p(!1)):s?n.paused||r?x():d(u(),210):(p(!1),n.paused||d(0,490))}let m=_=>{_.target.closest?.("#audio")||_.code==="KeyM"||s&&(r||n.paused)&&x()};for(let _ of["pointerdown","pointerup","keydown"])window.addEventListener(_,m,!0);return document.addEventListener("visibilitychange",()=>g()),{update:g,retry:x,blocked:()=>r}}var Qu=document.getElementById("loading"),ox=document.getElementById("loadText"),ax=document.getElementById("progress"),ew=document.getElementById("loadPercent");function Hp(n,e){let t=Math.floor(Math.max(0,Math.min(n,100)));ax.getAttribute("aria-valuenow")!==String(t)&&(Qu.style.setProperty("--loaded",t),ew.textContent=t+"%",ax.setAttribute("aria-valuenow",t)),ox.textContent!==e&&(ox.textContent=e)}function cx(){if(Hp(100,"\u5B9E\u9A8C\u5BA4\u5DF2\u5C31\u7EEA"),matchMedia("(prefers-reduced-motion: reduce)").matches)return;Qu.classList.add("dawnReady");let n=()=>Qu.classList.remove("dawnReady"),e=Qu.getAnimations().find(t=>t.animationName==="dawnOut");e?e.finished.then(n,n):n()}function Gp(n,e,t){return n.line===e&&!n.pref.mute&&n.speech.currentTime>0?n.speech.currentTime:t}function lx(n,e,t,i){let s={...Object.fromEntries(e.script),...e.actions},r=n.querySelector("#plate"),o=n.querySelector("#line"),a=n.querySelector("#jaLine"),l=matchMedia("(prefers-reduced-motion: reduce)");function c(h,u){if(h.textContent!==u){if(h===o&&u){let f=u.match(/[^，。？！]+[，。？！]*/gu)||[u];h.replaceChildren(...f.map(d=>{let p=document.createElement("i");return p.textContent=d,p}))}else h.textContent=u;!u||l.matches||(h.getAnimations().forEach(f=>f.cancel()),h.animate([{opacity:.34,translate:"0 .16em"},{opacity:1,translate:"0 0"}],{duration:195,easing:"cubic-bezier(.18,.72,.28,1)"}))}}return(h,u)=>{let f=e.voices[h],d=i.captions&&s[h]||"",p=i.jaCaptions&&f?.ja||"",x=1;if(h&&t.skipped===h&&(d=p=""),f&&(d||p)){let m=Gp(t,h,u),_=t.line===h&&!t.pref.mute&&t.remaining(h)>0,v=Math.max(2.65,Math.min(8,(s[h]||p).length*.246),f.duration+.28);if(m<-.13||!_&&u>v)d=p="";else{if(f.cut){let[y,S]=f.cut;d=m<S?d.slice(0,y):d.slice(y),f.jaCut&&(p=m<S?p.slice(0,f.jaCut):p.slice(f.jaCut))}!_&&!l.matches&&(x=Math.min(1,Math.max(0,(v-u)/.29)))}}n.hidden=!d&&!p,n.style.opacity=x,n.dataset.size!==i.captionSize&&(n.dataset.size=i.captionSize);let g=f?.who==="C"?"doll":f?.who==="A"?"system":"guide";r.dataset.voice!==g&&(r.dataset.voice=g),c(o,d),c(a,p)}}var tw=[[180,3.25,3.68,"airlock"],[265,1.84,2.04,"gate"],[767,2.9,2.8,"case"],[911,2.32,2.1,"gate"]];function nw(n){for(let[e,t,i,s]of tw){if(n<e-t||n>e+i)continue;let r=I(n,e-t,e-.12)*(1-I(n,e+.12,e+i));return{kind:s,amount:r}}}function hx(n,e){let t=matchMedia("(prefers-reduced-motion: reduce)"),i=document.createElement("div");i.id="transfer",i.innerHTML='<div class="bulkhead"></div><div class="bulkhead"></div><i></i>',n.after(i),i.hidden=!0;function s(o){e.getAnimations().forEach(c=>c.cancel()),e.hidden=!1;let a=t.matches?[{opacity:1},{opacity:0}]:[{opacity:1,transform:"scaleY(1)"},{opacity:1,offset:.09},{opacity:0,transform:"scaleY(1.6)"}],l=e.animate(a,{duration:t.matches?125:o,easing:"cubic-bezier(.31,.02,.26,.99)"});l.onfinish=()=>{e.hidden=!0}}function r(o){let a=nw(o);if(!a){i.hidden=!0;return}if(i.className!==a.kind&&(i.className=a.kind),i.hidden=!1,a.kind==="airlock"){let l=t.matches?1:I(o,176.86,179.57)-I(o,180.43,183.09),c=I(o,179.51,180.51);i.style.opacity=t.matches?a.amount:1,i.style.setProperty("--travel",(l-1)*103+"%"),i.style.setProperty("--light","rgb("+(252-144*c)+","+(126+104*c)+","+(193+61*c)+")"),i.style.setProperty("--steam",.55*(I(o,179.96,180.72)-I(o,181.19,183.65)));return}i.style.opacity=a.kind==="gate"&&!t.matches?I(a.amount,0,.42):a.amount,i.style.setProperty("--panel",t.matches?"0%":(a.amount-1)*101+"%")}return{open:s,draw:r}}var iw={chair:6,breath:5,wash:5,send:5,resin:5,dip:5,mark:5,light:9,price:18,answer:25,oath:6,gear:12,fitting:30},sw=["","","answer","oath","gear"];function Wp(n){if(n.boarding||n.returning||n.time>=926)return"";if(n.time<46)return n.near?"chair":"";if(n.chamber)return ks(n.chamber)?sw[n.chamber.step]:"";let e=n.waiting?.[1];return e==="pose"||e==="price"&&n.cancelled?"":e||""}var ef=class{constructor(){this.reset()}reset(){this.key="",this.left=this.total=0,this.active=!1}update(e,t){return e?(e!==this.key&&(this.key=e,this.active=!1,this.left=this.total=iw[e]),this.left=Math.max(0,this.left-t),this.active=this.left===0):(this.reset(),!1)}correct(e){let t=e.chamber;switch(this.key){case"answer":return $n[t.matched][2];case"gear":return t.choice}}};function ux(n,e,t){let i=Array.from(n("answers").children),s=null;function r(){if(!s)return;let{button:f}=s;s=null,f.classList.remove("pressing"),f.style.removeProperty("--charge")}function o(f,d){let p=e();if(s||p?.mode!=="answer"||!us(p).includes(f))return!1;p.choice=f;let x=i[f];return s={owner:d,button:x,b:p,i:f,elapsed:0},x.classList.add("pressing"),a(),!0}function a(){let{button:f,elapsed:d}=s;f.style.setProperty("--charge",Math.min(100,100*d/lr)+"%")}function l(f){s?.owner===f&&r()}function c(f,d){if(!s)return!1;let{b:p,i:x,elapsed:g}=s;if(p!==e()||p.mode!=="answer"||p.choice!==x)return r(),!1;let m=lr-g;return m>f+1e-7?(s.elapsed+=f,a(),!1):(r(),d<m-1e-7?!1:(t(x),!0))}function h(f,d){let p=e();if(p?.mode!=="answer")return!1;if(/^Digit[123]$/.test(f))return o(us(p)[Number(f.slice(-1))-1],f),!0;if(!["KeyE","Space","Enter"].includes(f))return!1;let x=i.indexOf(d);return o(x>=0&&f!=="KeyE"?x:p.choice,f),!0}function u(){i.forEach((f,d)=>{f.oncontextmenu=p=>p.preventDefault(),f.onclick=()=>{f.blur(),Wi(e())&&t(d)},f.onpointerdown=p=>{p.button!==0||!p.isPrimary||!o(d,p.pointerId)||(p.preventDefault(),f.setPointerCapture(p.pointerId))},f.onpointermove=p=>{if(s?.owner!==p.pointerId)return;let x=f.getBoundingClientRect();(p.clientX<x.left||p.clientX>x.right||p.clientY<x.top||p.clientY>x.bottom)&&r()},f.onpointercancel=f.onpointerup=f.onlostpointercapture=p=>l(p.pointerId)})}return{bind:u,key:h,tick:c,cancel:r,release:l}}var rw=[["\u81EA\u5206\u3067\u52D5\u304D\u305F\u3044","\u4ECA\u306E\u59FF\u52E2\u3092\u4FDD\u3064","\u59FF\u52E2\u3092\u5909\u3048\u305F\u3044"],["\u8ABF\u6574\u3092\u62D2\u3080","\u81EA\u5206\u3067\u8ABF\u6574\u3059\u308B","\u8ABF\u6574\u3068\u5C55\u793A\u3092\u53D7\u3051\u5165\u308C\u308B"],["\u53CE\u8535\u3092\u671B\u3080","\u81EA\u5206\u3067\u884C\u52D5\u3059\u308B","\u6301\u3061\u5E30\u3089\u308C\u308B\u306E\u3092\u62D2\u3080"]],Xp=["\u6211\u4E0D\u518D\u81EA\u5DF1\u51B3\u5B9A\u2026\u2026","\u88AB\u6253\u5F00\u2026\u2026\u88AB\u5C55\u793A\u2026\u2026","\u53EF\u4EE5\u88AB\u5E26\u8D70\u4E86\u2026\u2026","\u8EAB\u4F53\u8D8A\u6765\u8D8A\u8F7B\u2026\u2026","\u4E0D\u7528\u81EA\u5DF1\u52A8\u4E86\u2026\u2026","\u88AB\u8F7B\u8F7B\u6253\u5F00\u7684\u65F6\u5019\u5F88\u8212\u670D\u2026\u2026"],ow=["\u3082\u3046\u81EA\u5206\u3067\u306F\u6C7A\u3081\u306A\u3044\u2026\u2026","\u958B\u304B\u308C\u3066\u2026\u2026\u98FE\u3089\u308C\u3066\u2026\u2026","\u3082\u3046\u3001\u9023\u308C\u3066\u5E30\u3063\u3066\u3082\u3089\u3048\u308B\u2026\u2026","\u4F53\u304C\u3069\u3093\u3069\u3093\u8EFD\u304F\u306A\u308B\u2026\u2026","\u3082\u3046\u52D5\u304B\u306A\u304F\u3066\u3044\u3044\u2026\u2026","\u305D\u3063\u3068\u958B\u304B\u308C\u308B\u3068\u6C17\u6301\u3061\u3044\u3044\u2026\u2026"],fx="M3 8h15l-4-4m4 4-4 4M21 16H6l4 4m-4-4 4-4",dx="M5 5l14 14M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0",aw=[[fx,"M12 2l8 9-8 11-8-11zM4 11h16M12 2l-3 9 3 11 3-11z","M4 10a8 8 0 0 1 14-3l2 3m0-5v5h-5M20 14a8 8 0 0 1-14 3l-2-3m0 5v-5h5"],[dx,"M5 5v14M12 5v14M19 5v14M3 9h4m3 6h4m3-7h4","M12 2Q12 11 2 12Q12 13 12 22Q12 13 22 12Q12 11 12 2ZM19 2v5m-2.5-2.5h5"],["M12 21 4 13C-2 6 7 0 12 7c5-7 14-1 8 6z",fx,dx],["M2 7q10-4 20 0v7q0 5-6 3l-4-2-4 2q-6 2-6-3zM6 10h12","M2 12q10-14 20 0-10 14-20 0zM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0"]];function px(n,e,t,i,s,r){let o=matchMedia("(prefers-reduced-motion: reduce)"),a=n.actions,l=(b,M,C)=>{let N=document.createElement(M);return N.textContent=C,e(b).append(N),N};function c(b,M,C,N=!1){let k=s.captions||N&&!s.jaCaptions?M:"",V=s.jaCaptions?C:"";if(!(b.cn===k&&b.jp===V)&&(b.cn=k,b.jp=V,b.replaceChildren(),b.classList.toggle("dual",!!(k&&V)),k&&b.append(k),V)){let G=document.createElement("span");G.lang="ja",G.className="translation",G.textContent=V,b.append(G)}}let h=ix(e("washText"),n,s,o),u=[-1,0,1].map(()=>l("echoes","div",""));function f(b,M){let{phase:C,open:N,gather:k}=M,V=!o.matches,G=I(C,.59,1.05),U=C>1.2,W=I(C,3.77,4.26)*(1-I(C,5.75,6));e("echoes").classList.toggle("resolved",U);for(let J=0;J<3;J++){let q=J-1,ee=u[J],[Ee,Me]=U?[b.slot,$n[b.slot][2]]:J===0&&b.firstMiss?b.firstMiss:[b.slot,b.wrong],xe=U?W*(q?1-I(k,.14,.6):I(k,.42,.8)):q?N*(1-G):0;if(ee.style.opacity=xe,xe<=0)continue;c(ee,$n[Ee][1][Me],rw[Ee][Me]);let Ce=V?k:0;ee.style.left=50+q*31*(1-Ce)+"%",ee.style.top=(U?63:60)+(V?U?-4*Ce:3*G:0)+"%",ee.style.transform="translate(-50%,-50%) scale("+(q?1:1+.16*Ce)+")",ee.style.clipPath=!U&&V?"inset(0 "+G*50+"%)":"none"}}let d=[0,1].map(()=>l("thoughts","span","")),p=[0,1,2].map(()=>l("oaths","i","")),x=Array.from({length:45},()=>l("oathWave","i","")),g=e("tunnel"),m=[.5,2.28,4.06,5.4,6,8.74,12.02,14.6,17.6],_=Array.from(e("answers").children),v=-1,y=!1;function S(b){let M=b.sec-8.5,C=I(M,0,3)*(1-I(M,14.5,18)),N=o.matches;g.style.opacity=C*(.76+.16*I(M,4,15)+(N?0:b.nudge*.14));let k=Math.max(0,m.findLastIndex(U=>U<=M)),V=Math.max(0,(M-m[k])/(m[k+1]-m[k]||1)),G=.34+.4*I(M,3,15);for(let U=0;U<g.children.length;U++){let W=g.children[U],B=V-U*.09,J=N?0:I(B,0,.26)*(1-I(B,.26,1)),q=G+U*.23+J*(.47-.1*I(M,6,14));W.style.transform="scale("+q+")",W.style.opacity=(U===0?.94:U===1?.56:.28)*(N?.54:.68+.32*J)}}function w(b,M){let C=b.mode==="wash"||b.mode==="retry";if(t("washText",C),t("thoughts",!C),C){h(b);return}d.forEach((N,k)=>{let V=b.motion+3.6*k,G=Math.floor(V/7.2),U=V%7.2;if(N.cycle!==G){N.cycle=G;let W=Math.floor(Math.random()*Xp.length);W===v&&(W=(W+1)%Xp.length),N.phrase=v=W,N.style.setProperty("--x",6+Math.random()*9+"%"),N.style.setProperty("--y",8+Math.random()*7+"%")}c(N,Xp[N.phrase],ow[N.phrase]),N.style.opacity=.83*I(U,0,.76)*(1-I(U,3.6,5.2))*(1-I(M,0,.67)),o.matches||(N.style.transform="translateY("+(1.1-U*.55)+"vmin)")})}function E(b){let{mode:M,slot:C,locked:N,voice:k,age:V,rate:G}=b,U=M==="written",W=M==="speak",B=M==="oath",J=n.voices[k],q=J?.envelope,ee=Gp(r,k,V*(G||1)),Ee=W?I(ee,0,J.duration*.96):0,Me=e("pledge"),xe=e("oathText"),Ce="cvOath"+(C+1);B||U?c(xe,B?"\u786E\u8BA4\u4E0E\u5BA3\u8A93":"\u4EBA\u5076\u6A21\u5F0F\u5DF2\u5199\u5165",B?"\u78BA\u8A8D\u3068\u5BA3\u8A93":"\u4EBA\u5F62\u30E2\u30FC\u30C9\u767B\u9332\u5B8C\u4E86",!0):c(xe,a[Ce],n.voices[Ce].ja,!0),Me.dataset.stage!==M&&(Me.dataset.stage=M),Me.style.setProperty("--read",Ee*100+"%"),Me.style.setProperty("--arc",1-(N+Ee)/3),p.forEach((le,de)=>{let ye=de<N?"fixed":!B&&de===C?"current":"";le.className!==ye&&(le.className=ye)});let $=ee*24,j=le=>(q?.[le]||0)*.01;x.forEach((le,de)=>{let ye=Math.abs(de-22),ce=$-ye*.56,Ne=Math.floor(ce),O=o.matches?.22:j(Ne)*(1-ce+Ne)+j(Ne+1)*(ce-Ne);le.style.transform="scaleY("+(.09+O*(1-.032*ye))+")"})}function T(b){let{mode:M,slot:C,locked:N,matched:k}=b,V=M==="gear",G=M==="answer",U=M==="reject",W=M==="reply"||U,B=b.step===3||M==="written",J=M==="written",q=M==="pass",ee=M==="question"||G,Ee=V||ee||W||q||B;if(t("quiz",Ee),!Ee)return;let Me=e("quiz"),xe=V?"gear":B?"oath":W?"reply":q?"passed":"test";Me.className!==xe&&(Me.className=xe),i("quizMode",V?"\u88C5\u5907\u9009\u62E9":B?"\u786E\u8BA4\u4E0E\u5BA3\u8A93":W?"\u539F\u4EBA\u683C\u56DE\u590D":"\u539F\u4EBA\u683C\u6D4B\u8BD5"),t("quizProgress",!V);for(let[j,le]of Array.from(e("quizProgress").children).entries())le.className=j<(B?N:k)?"done":j===C?"active":"";let Ce=V?"\u9009\u62E9\u540E\u7EED\u5DE5\u5E8F\u7684\u4F69\u6234\u65B9\u5F0F":ee?a[$n[C][0]]:q?"\u539F\u4EBA\u683C\u670D\u4ECE\u903B\u8F91\u6027\u6D4B\u8BD5\u901A\u8FC7":W?$n[C][1][U?b.wrong:$n[C][2]]:"";if(ee?c(e("question"),Ce,n.voices[$n[C][0]].ja,!0):(e("question").cn=null,e("question").classList.remove("dual"),i("question",Ce)),t("question",!!Ce),t("answers",V||G),V||ee){let j=V?["\u7EE7\u7EED\u4F69\u6234","\u5378\u4E0B\u88C5\u5907"]:$n[C][1],le=V?[0,1]:us(b);if(Me.dataset.slots!==le.join("")){Me.dataset.slots=le.join(""),Me.style.setProperty("--choices",le.length),Me.dataset.count=le.length;for(let de=0;de<3;de++){let ye=e("branches").children[de];if(ye.style.display=de<le.length?"":"none",e("listening").children[de].hidden=de>=le.length,de<le.length){let ce=600*(de+.5)/le.length;ye.setAttribute("d","M300 3C"+(300+(ce-300)*.19)+" 35 "+ce+" 8 "+ce+" 42")}}}_.forEach((de,ye)=>{let ce=le.indexOf(ye);de.hidden=ce<0,!de.hidden&&(de.getAttribute("aria-keyshortcuts")!==String(ce+1)&&de.setAttribute("aria-keyshortcuts",String(ce+1)),de.lastChild.textContent!==j[ye]&&(de.lastChild.textContent=j[ye],de.querySelector("path").setAttribute("d",aw[V?3:C][ye])),de.classList.toggle("focus",ye===b.choice),V||e("branches").children[ce].classList.toggle("lit",ye===b.choice))})}t("pledge",B),t("repeatLine",M==="confirm"),B&&E(b);let $=U?"\u51B7\u73DE\u3000\xB7\u3000\u56DE\u7B54\u4E2D":W?"\u51B7\u73DE\u3000\xB7\u3000\u8BB0\u5F55\u4E2D":q?"\u4E09\u6761\u56DE\u590D\u5DF2\u8BB0\u5F55":M==="speak"?"\u51B7\u73DE\u3000\xB7\u3000\u590D\u8FF0\u4E2D":J?"\u4EBA\u5076\u6A21\u5F0F\u5DF2\u5199\u5165":M==="lead"?"\u8046\u542C\u5F15\u5BFC":"";i("feedback",$),t("feedback",!!$)}return(b,M)=>{let C=Gi(b),N=di(b);if(!N&&!y)return;y=N,t("tunnel",C);let k=b?.mode==="gear"||b?.mode==="implant";t("affect",N&&b.written&&!k);let V=N&&!C&&!k&&M&&(s.captions||s.jaCaptions);t("words",V);let G=N?Tu(b):0,U=N&&b.retry&&(b.mode==="retry"||b.mode==="wash")?b.errors:0,W=U===2?uo(b):null;if(t("echoes",!!W&&V),W&&V&&f(b,W),t("correction",!!U&&!W),U&&!W){let B=e("correction");B.dataset.level!==String(U)&&(B.dataset.level=U);let J=(b.motion-b.washStart)*(.4+.08*U);if(B.style.opacity=(o.matches?.58:I(J,0,.63)*(.73+.08*U))*(1-I(G,.1,1)),!o.matches)for(let q=0;q<B.children.length;q++){let ee=B.children[q],Ee=(J*.41+q/B.children.length)%1;ee.style.transform="scale("+(.22+Math.pow(1-Ee,2)*1.72)+") rotate("+((q%2?1:-1)*J*13+q*21)+"deg)",ee.style.opacity=I(Ee,0,.16)*(1-I(Ee,.48,1))}}if(!N){t("quiz",!1);return}C&&S(b),V&&w(b,G),T(b)}}function mx(n,e,t){let i=n.querySelector("#voiceToggle"),s=n.querySelector("#voiceList"),r=i.querySelector("span"),o=i.querySelector("small"),a=Object.keys(e.bank.actions).filter(x=>/^doll\d+$/.test(x)).sort(),l=String(a.length).padStart(2,"0");o.textContent=l;let c=()=>a.includes(e.line)&&!e.speech.paused&&!e.speech.ended?e.line:"";function h(x){s.hidden=!x,i.setAttribute("aria-expanded",String(x))}function u(x){if(e.pref.mute||!Number(e.pref.voiceVolume)){t("\u8BF7\u5148\u5F00\u542F\u914D\u97F3\u97F3\u91CF",2.5),r.textContent="\u914D\u97F3\u5DF2\u9759\u97F3";return}x===c()?(e.speech.pause(),e.line=""):(e.cue(x),n.clientWidth>n.parentElement.clientWidth*.55&&h(!1))}let f=a.map((x,g)=>{let m=document.createElement("button");m.type="button",m.dataset.line=x;let _=e.bank.actions[x];return m.innerHTML='<small></small><span></span><i aria-hidden="true"></i>',m.firstChild.textContent=String(g+1).padStart(2,"0"),m.children[1].textContent=_,m.setAttribute("aria-pressed","false"),m.onclick=()=>u(x),s.append(m),m});i.onclick=()=>h(s.hidden);let d="";function p(x){let g=x.time>=911&&x.time<926&&!x.returning;if(n.hidden=!g,!g){s.hidden||h(!1);return}let m=c();!e.pref.mute&&Number(e.pref.voiceVolume)&&r.textContent!=="\u4EBA\u5076\u8BED\u97F3"&&(r.textContent="\u4EBA\u5076\u8BED\u97F3"),m!==d&&(f.forEach((_,v)=>_.setAttribute("aria-pressed",String(a[v]===m))),o.textContent=m?String(a.indexOf(m)+1).padStart(2,"0")+" / "+l:l,n.classList.toggle("speaking",!!m),d=m),m&&n.style.setProperty("--progress",Math.min(100,100*e.speech.currentTime/e.bank.voices[m].duration)+"%")}return{update:p,current:c,get open(){return!n.hidden&&!s.hidden},get busy(){return this.open||!!c()},close(){h(!1)},key(x){if(!this.open)return!1;if(x==="Escape")return h(!1),i.focus(),!0;let g=a[Number(x.match(/^Digit([1-5])$/)?.[1])-1];return g?(u(g),!0):!1}}}function tf(n,e){let t=n.closest(".panel"),i=null;function s(o){if(!e()||o.touches.length!==1)return;o.preventDefault();let a=o.touches[0];i={x:a.clientX,y:a.clientY,id:a.identifier,top:t?.scrollTop,axis:t?"":"adjust",initial:n.value}}function r(o){if(!i)return;let a=Array.from(o.changedTouches).find(h=>h.identifier===i.id);if(!a||!e())return;o.preventDefault();let l=a.clientY-i.y,c=i.x-a.clientX;if(!i.axis&&Math.hypot(l,c)>5&&(i.axis=Math.abs(l)>Math.abs(c)?"adjust":"scroll"),i.axis==="scroll")t.scrollTop=i.top-c;else if(i.axis==="adjust"||o.type==="touchend"){let h=n.getBoundingClientRect(),u=Math.max(0,Math.min(1,(a.clientY-h.top-8)/Math.max(1,h.height-16))),f=n.value;n.value=Number(n.min)+(Number(n.max)-Number(n.min))*u,n.value!==f&&n.dispatchEvent(new Event("input",{bubbles:!0}))}o.type==="touchend"&&(n.value!==i.initial&&n.dispatchEvent(new Event("change",{bubbles:!0})),i=null)}n.addEventListener("touchstart",s,{passive:!1}),n.addEventListener("touchmove",r,{passive:!1}),n.addEventListener("touchend",r,{passive:!1}),n.addEventListener("touchcancel",()=>{i=null})}function gx(n,e,t){let i=n("lensDistance"),s=n("distancePanel"),r=n("distanceRange"),o=n("distanceNear"),a=n("distanceFar"),l,c;function h(x){s.hidden!==!x&&(s.hidden=!x,i.setAttribute("aria-expanded",String(x)))}function u(){let x=Math.round(Zc(l)*100);r.value=x,n("distanceValue").textContent=x+"%",r.style.setProperty("--pos",x+"%"),r.setAttribute("aria-valuetext",x===0?"\u8138\u90E8\u7279\u5199":x===100?"\u4F69\u6234\u524D\u89C6\u8DDD":x+"%"),o.setAttribute("aria-pressed",String(x===0)),a.setAttribute("aria-pressed",String(x===100))}function f(x){wp(l)&&(l[c]=x,u())}i.onclick=x=>{h(s.hidden),x.detail&&i.blur(),!s.hidden&&!x.detail&&r.focus()},o.onclick=()=>{f(0),t()},a.onclick=()=>{f(1),t()},tf(r,e),r.oninput=()=>f(r.valueAsNumber/100),r.onchange=t;let d=x=>x instanceof Node&&(i.contains(x)||s.contains(x)),p=x=>{!s.hidden&&!d(x.target)&&h(!1)};return document.addEventListener("pointerdown",p,!0),document.addEventListener("focusin",p),{update(x,g){let m=!g&&wp(x)?x:null,_=Yc(m);m===l&&_===c||(m!==l&&h(!1),l=m,c=_,i.hidden=!m,m&&u())},key(x){return x.code==="Escape"&&!s.hidden?(h(!1),i.focus(),!0):d(x.target)&&["Space","Enter","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Home","End"].includes(x.code)}}}var po=Math.PI*2,xx=["\u8155\u3092\u4E0B\u308D\u3057\u3066","\u7247\u624B\u3067\u3054\u6328\u62F6","\u4E21\u624B\u3092\u4E0A\u3052\u3066","\u624B\u3092\u91CD\u306D\u3066","\u8033\u3092\u6F84\u307E\u305B\u3066","\u4E21\u624B\u3067\u30CF\u30FC\u30C8","\u304A\u51FA\u8FCE\u3048","\u4E21\u8155\u3092\u5E83\u3052\u3066"],yx=["\u3044\u3064\u3082\u306E\u9854","\u3084\u3055\u3057\u3044\u5FAE\u7B11\u307F","\u3044\u305F\u305A\u3089\u306A\u30A6\u30A4\u30F3\u30AF","\u6E80\u9762\u306E\u7B11\u307F","\u6065\u3058\u3089\u3046\u4F0F\u3057\u76EE","\u6D41\u3057\u76EE\u306E\u5FAE\u7B11\u307F","\u307E\u3063\u3059\u3050\u306A\u773C\u5DEE\u3057","\u5B89\u3089\u304B\u306A\u5BDD\u9854"],Ta="#ffdaa1",qp="#ff9ac8",Aa="#97edff",nf=(n,e,t)=>n+(e-n)*t,cw=[[.12,"press",.18,.79,-.56],[1.8,"pearl",.26,.8,.44],[3.27,"stars",.56,.94,-.33],[5.48,"power",.18,1.26,0],[6.86,"magnet",.39,1.29,.22],[7.19,"probe",.25,1.24,-.25],[8.32,"ticket",.62,.87,0],[9.21,"stamp",.34,1.1,0]];function vx(n,e,t){let i=n("night"),s=n("lastWords"),r=n("lastSerial"),o=i.getContext("2d"),a=9.64,l=.71,c=9574,h=()=>(c=Math.imul(c,1664525)+1013904223>>>0)/4294967296,u=Array.from({length:240},()=>[h(),h(),h()*po,h()**3]),f=Uu.map(({left:v,right:y,u:S},w)=>({angle:po*w/Uu.length,r:270+64*Math.cos(w*2.32),color:[Ta,Aa,qp,Ta][w%4],x:(S-.5)*604,w:(y-v)*604,lag:h()*.88})),d=new Path2D("M0 -1 Q.1 -.11 .76 0 Q.1 .11 0 1 Q-.1 .11 -.76 0 Q-.1 -.11 0 -1");function p(v,y,S,w){o.save(),o.translate(v,y),o.scale(S,S),o.fillStyle=w,o.fill(d),o.scale(.43,.43),o.fillStyle="#fffdf3",o.fill(d),o.restore()}function x(v,y,S,w,E=1){o.strokeStyle=w,o.lineWidth=E,o.beginPath(),o.ellipse(0,0,v,y,S,0,po),o.stroke()}function g(){if(e.reset(),e.dimMachines(),r.style.opacity="0",s.hidden=!0,s.replaceChildren(),s.classList.toggle("dual",t.captions&&t.jaCaptions),t.captions&&s.append(e.bank.actions.farewell),t.jaCaptions){let v=document.createElement("div");v.lang="ja",v.textContent=e.bank.voices.farewell.ja,s.append(v)}}function m(v,y){for(let[w,...E]of cw)v<w&&y>=w&&e.play(...E);v<l&&y>=l&&e.cue("farewell"),e.balance();let S=y-l;s.hidden=!t.captions&&!t.jaCaptions||e.skipped==="farewell"||S<0||S>5.12,s.style.opacity=I(S,0,.33)*(1-I(S,4.57,5.12))}function _(v,y){let S=i.clientWidth,w=i.clientHeight;if(!S||!w)return;let E=Math.min(devicePixelRatio,1.6,2048/Math.max(S,w)),T=Math.round(S*E),b=Math.round(w*E),M=Math.min(b,T*1.15)/1e3;(i.width!==T||i.height!==b)&&(i.width=T,i.height=b),o.resetTransform(),o.clearRect(0,0,T,b);let C=y?0:v,N=I(v,1.56,4.28),k=I(v,8.83,a),V=I(v,.07,2.31),G=I(v,5.1,6.83),U=C*.6,W=b*.48;o.save(),o.translate(T/2,W),o.scale(M,M);let B=o.createRadialGradient(0,-32,12,0,0,840);B.addColorStop(0,"#372444"),B.addColorStop(.36,"#201a34"),B.addColorStop(.71,"#0e1329"),B.addColorStop(1,"#050915"),o.globalAlpha=N,o.fillStyle=B,o.fillRect(-T/M,-b/M,2*T/M,2*b/M);let J=o.createRadialGradient(0,0,50,0,0,579);J.addColorStop(0,"#10091b00"),J.addColorStop(.47,"#11092749"),J.addColorStop(1,"#07091afb"),o.globalAlpha=V*.94,o.fillStyle=J,o.fillRect(-T/M,-b/M,2*T/M,2*b/M);for(let[j,le,de,ye]of u){o.globalAlpha=(.37+.26*Math.sin(U*1.8+de))*V;let ce=(j-.5)*T/M,Ne=(le-.48)*b/M-C*ye*2;ye>.86?p(ce,Ne,4+4*ye,Ta):(o.fillStyle=ye>.4?Aa:"#fff",o.fillRect(ce,Ne,1+ye*2,1+ye*2))}let q=V*(1-.9*k);o.globalAlpha=q,x(349,349,0,"#ffc69b64",1.4),x(356,356,0,"#ffd5a33b"),x(472,227,-.4+.11*Math.sin(U),"#ffd5aa76",1.1),x(439,231,.39-.14*Math.sin(U),"#cfccff59");for(let j=0;j<72;j++){let le=j*po/72+U*.035;o.save(),o.rotate(le),o.fillStyle=j%6?"#f9ddb77e":Ta,o.fillRect(-.76,349,1.52,j%6?5:13),j%18||p(0,349,15,qp),o.restore()}let ee=I(v,2.86,4.45);o.save(),o.globalAlpha=ee*q,o.translate(0,y?-142:nf(-24,-142,G)),o.rotate(-.47);let Ee=y?.7:1.11-.44*G;o.scale(Ee,Ee);let Me=o.createLinearGradient(-80,-106,64,100);Me.addColorStop(0,"#ffcbb3"),Me.addColorStop(.54,"#fff2c8"),Me.addColorStop(1,"#eca680"),o.fillStyle=Me,o.shadowColor="#ffb264",o.shadowBlur=28*M,o.beginPath(),o.arc(0,0,113,-po/6,po/6,!0),o.bezierCurveTo(-78,93,-78,-93,56.5,-113*Math.sin(po/6)),o.fill(),o.shadowBlur=0,p(19,-38,49+3*Math.sin(C*2),Ta),p(-51,-7,13,Aa),p(13,21,8,qp),o.restore();let xe=f.map(({angle:j,r:le,x:de,lag:ye})=>{let ce=j+.19*C+.34*Math.sin(j+U),Ne=y?G:I(v,4.58+ye,5.95+ye),O=y?de:nf(le*Math.cos(ce),de,Ne),ie=y?57:nf(le*Math.sin(ce),57,Ne)-Math.sin(Ne*Math.PI)*98;return[O,ie,Ne]});if(o.globalAlpha=q*(1-G)*.54,o.strokeStyle="#ffdbb98c",o.lineWidth=1.25,!y){o.beginPath();for(let[j,le]of xe)o.lineTo(j,le);o.closePath(),o.stroke()}let Ce=I(v,7.09,8.19),$=nf(-305,305,Ce);for(let[j,{lag:le,w:de,color:ye,x:ce}]of f.entries()){let[Ne,O,ie]=xe[j],he=Math.sin(C*2.7+j*7.1),re=I(v,5.71+le,6.32+le);re>0&&(o.globalAlpha=re*q,o.fillStyle=$>ce?Ta:"#f6f0fc",o.fillRect(ce-de/2,57-58*re,de,116*re)),o.globalAlpha=I(v,.3+le,2.26+le)*(1-re)*q,(!y||ie===1)&&(o.shadowColor=ye,o.shadowBlur=M*17,p(Ne,O,11+6*he+9*ie,ye),o.shadowBlur=0)}Ce>0&&Ce<1&&!y&&(o.globalAlpha=Math.sin(Ce*Math.PI),o.fillStyle=Aa,o.shadowColor=Aa,o.shadowBlur=14*M,o.fillRect($,-25,3,162),p($,-22,13,Aa),o.shadowBlur=0),o.restore(),r.style.opacity=I(v,6.65,7.37)*(1-k),r.style.top=(W+152*M)/E+"px"}return{begin:g,update:m,draw:_,end:a}}var _e=n=>document.getElementById(n),st=(n,e)=>{_e(n).hidden=!e},Pn=(n,e)=>{_e(n).textContent!==e&&(_e(n).textContent=e)},Ki=window.ASSETS,Ra=Ki.script,cl=n=>{try{return JSON.parse(localStorage.getItem("dlf-v3-"+n))}catch{return null}},hl=(n,e)=>{try{localStorage.setItem("dlf-v3-"+n,JSON.stringify(e))}catch{}},Zi=!document.querySelector('meta[name="doll-line-version"]'),At={captions:!0,jaCaptions:!1,autoplay:!0,showSkip:Zi,captionSize:"normal",voiceVolume:85,effectVolume:66,musicVolume:44,sensitivity:50,mute:!1,...cl("options")};"track"in At&&(delete At.track,hl("options",At));var We=new $u(Ki,At),gr=rx(_e("titleMusic"),Ki.music,At,om),yr=vx(_e,We,At),Yi=lx(_e("subtitle"),Ki,We,At),Rx=hx(_e("effect"),_e("shutter")),Zt=new ef,xr=ux(_e,()=>ut==="playing"?R.chamber:null,ms),al=y1(_e,()=>R,n=>{Zt.reset(),We.play("latch",.43),n&&rm(n),zt()}),nm=px(Ki,_e,st,Pn,At,We),lw=W1(_e),Xs=mx(_e("dollVoices"),We,ei),_x=n=>Jc(n<46?1:n<sn?2:Xi(n)+2),gs=matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>0,Ca=matchMedia("(prefers-reduced-motion: reduce)"),mr=!1,Jp=!1,im=gx(_e,()=>mr,zt);function Yp(){let n=innerHeight>innerWidth;mr=n&&Jp;let e=mr?innerHeight:innerWidth,t=mr?innerWidth:innerHeight;document.body.classList.toggle("rotated",mr),document.body.classList.toggle("wide",e>t&&(t<550||gs&&t<820)),document.body.classList.toggle("touch",gs),st("rotate",n&&(gs||innerWidth<760)),_e("rotate").title=mr?"\u5207\u56DE\u7AD6\u5C4F":"\u5207\u6362\u6A2A\u5C4F",_e("rotate").setAttribute("aria-label",_e("rotate").title),ut==="modal"&&Ia==="ending"&&yr.draw(yr.end,!0),uf()}function Mx(n,e){return mr?[e,-n]:[n,e]}var R=new $c,mn,ut="loading",Gn=1,af=performance.now(),cf="menu",Ia="",Qn=!1,mi=0,Ci="",Pi=-1,$p=0,Qp=0,gi=0,Be={third:!1,yaw:0,pitch:0,zoom:1,spin:0,headYaw:0,headPitch:0,inspect:0,focus:0,distance:0},pi=new Set,Ri={x:0,y:0,pointer:null},Kp=[1,1.5,2,3],hw=[[46.25,"press"],[48.2,"mist"],[51,"mist"],[57,"mist"],[61,"mist"],[69,"mist"],[72.25,"press"],[77.9,"latch"],[167,"press"],[173.7,"seal"],[177.4,"press"],[179.4,"latch"],[180.7,"mist"],[183.4,"latch"],[189,"water"],[202,"water"],[234,"water"],[258,"press"],[294.65,"carriage",.37,1.12,-.21],[297.4,"stop",.4],[316,"seal"],[328,"laser"],[339,"laser"],[351,"latch"],[362.3,"carriage",.45,.89,-.17],[377,"mist"],[417,"seal"],[428,"mist"],[436,"mist"],[449,"button"],[450.08,"carriage",.45,.96,-.19],[495,"fan"],[512,"fan"],[527,"button"],[555,"press"],[561,"water"],[566,"water"],[574,"water"],[591,"seal"],[621,"press"],[636,"button"],[655,"lower",.5,1.54],[656.17,"probe",.57,.86,-.18],[657.15,"laser",.22,.94],[659.6,"probe",.34,1.24,-.15],[661.28,"stop",.36,1.28],[661.77,"sweep",.59,.64,.23],[666.38,"magnet",.5],[666.93,"pass",.59],[669.01,"lower",.35,1.48,-.13],[703.38,"seal"],[704.42,"press"],[706.64,"latch"],[707.64,"seal"],[723.6,"press"],[726.8,"latch"],[727,"pack",.42],[728,"seal"],[732.7,"latch"],[733,"press"],[736.6,"mist"],[738.1,"latch"],[739,"pack"],[740,"seal"],[742,"latch"],[751,"press"],[757.9,"carriage",.45,.83,-.17],[762,"latch"],[768,"button"],[797,"latch"],[819,"press"],[899,"button"],[911,"seal"]];function ei(n,e=2.5){mi=R.real+e,Pn("hint",n)}function Pa(){let n=R.chamber;return R.boarding||Gi(n)||Su(n)?!1:Zi||!n&&R.time>=kn&&!!R.keepVisor}function ji(n=!1){n=n&&Pa(),Object.assign(Be,{third:n,yaw:0,pitch:0,spin:0,zoom:1,headYaw:0,headPitch:0,focus:0,centering:!1}),ul(0),st("focus",!n),_e("camera").setAttribute("aria-pressed",String(n)),_e("camera").style.color=n?"#ff9db9":"",_e("camera").title=n?"\u5207\u6362\u5230\u7B2C\u4E00\u4EBA\u79F0 (V)":"\u7B2C\u4E09\u4EBA\u79F0\u9884\u89C8 (V)",_e("camera").setAttribute("aria-label",_e("camera").title)}function ul(n){Be.inspect=ls(n),_e("focus").setAttribute("aria-pressed",String(Be.inspect>0)),_e("focus").title=(Be.inspect?"\u6062\u590D\u89C6\u91CE (Q)":"\u8FD1\u770B (Q)")+" \xB7 \u957F\u6309\u56DE\u6B63",_e("focus").setAttribute("aria-label",Be.inspect?"\u6062\u590D\u89C6\u91CE":"\u8FD1\u770B")}function bx(){!Be.third&&ut==="playing"&&ul(Be.inspect?0:1)}function Ii(){Be.yaw=0,Be.pitch=0,ul(0),Be.centering=!0}function lf(n=640){Rx.open(n)}function Sx(){if(!Pa())return;let n=Yu(R,Be);ji(!Be.third),Be.third&&R.time<46&&(Be.yaw=n),ei(Be.third?"\u7B2C\u4E09\u4EBA\u79F0 \xB7 \u62D6\u52A8\u73AF\u7ED5\u89D2\u8272":"\u7B2C\u4E00\u4EBA\u79F0 \xB7 \u62D6\u52A8\u8F6C\u5934\uFF0C\u70B9\u653E\u5927\u955C\u8FD1\u770B")}function zt(){let{time:n,gate:e,x:t,z:i,angle:s,pose:r,fan:o,lift:a,spin:l,returning:c}=R;hl("save",{time:n,gate:e,x:t,z:i,angle:s,pose:r,expression:R.expression,chipMark:R.chipMark,fan:o,lift:a,spin:l,returning:c,cancelled:!!R.cancelled,chamber:R.chamber,imprint:R.imprint,neon:R.neon,third:Be.third,cameraVersion:3,lineVersion:5,kit:R.kit,kitClose:!!R.kitClose,kitFrame:R.kitFrame||0,kitAngle:R.kitAngle||0,keepVisor:!!R.keepVisor,visorOpen:!!(R.keepVisor&&R.visorOpen),boarding:R.boarding,phase:R.phase,real:R.boarding?R.real:void 0,markFraction:R.waiting?.[1]==="mark"?R.hold/vn[va][4]:0})}function uf(){xr.cancel(),pi.clear(),Qn=!1,R.laserOn=!1,Ri.x=Ri.y=0,Ri.pointer=null,R.waiting?.[1]!=="mark"&&(R.hold=0),We.marking(!1),_e("stick").firstChild.style.transform=""}function mo(n){uf(),ut=n,document.body.dataset.mode=n,n!=="playing"&&im.update(null),gr.update(n==="menu"||n==="modal"&&cf==="menu"&&Ia!=="ending"),st("modal",n==="modal"),st("glassTag",!1),st("protocol",n==="protocol"),st("epilogue",n==="finale"||n==="modal"&&Ia==="ending"),Zi&&st("skipLine",!1),n!=="playing"&&n!=="finale"?(We.stop(),n==="menu"&&Nx()):(We.start(),af=performance.now())}function Ea(){We.reset(),mo("menu"),ji(),nm(null);let n=cl("save");st("resume",!!n),n&&(_e("resume").lastChild.textContent=n.chamber?"\u6D17\u8111\u5BA4":Qc(n.time)),_e("close").hidden=!1}var uw=[[0,"\u4ECE\u5934\u63A5\u5165","\u76EE\u955C\u63A5\u9A73\u4E0E\u81EA\u52A8\u4F69\u6234","M2 9Q12 4 22 9V15Q21 19 16 17L12 15 8 17Q3 19 2 15ZM6 11H18"],[8.5,"\u89C6\u89C9\u9501\u5B9A","\u955C\u9762\u805A\u7126","M2 12Q12 -1 22 12Q12 25 2 12ZM16 12A4 4 0 1 1 8 12A4 4 0 1 1 16 12"],[26.5,"\u610F\u8BC6\u6E05\u6D17","\u6F5C\u5728\u53CD\u6297","M2 11Q6 2 12 10T22 9M2 17Q6 8 12 16T22 15"],[33.5,"\u539F\u4EBA\u683C\u6D4B\u8BD5","\u81EA\u4E3B\u884C\u52A8","M4 8H20L16 4M20 16H4L8 20"],[39.75,"\u8C03\u6574\u4E0E\u5C55\u793A","\u7B2C\u4E8C\u95EE","M6 3V7M6 12V21M12 3V13M12 18V21M18 3V7M18 12V21M3 9H9M9 15H15M15 9H21"],[44.75,"\u6536\u85CF\u610F\u613F","\u7B2C\u4E09\u95EE","M12 21L3 12C-2 5 7 0 12 7C17 0 26 5 21 12Z"],[52,"\u786E\u8BA4\u4E0E\u5BA3\u8A93","\u9010\u53E5\u590D\u8FF0","M2 10V14M7 6V18M12 2V22M17 6V18M22 10V14"],[60.4,"\u82AF\u7247\u690D\u5165","\u8111\u5185\u63A5\u5165","M5 5H19V19H5ZM12 9L15 12 12 15 9 12ZM9 2V5M15 2V5M9 19V22M15 19V22M2 9H5M2 15H5M19 9H22M19 15H22"],[60.8,"\u4EBA\u5076\u6A21\u5F0F","\u5199\u5165\u5B8C\u6210","M12 2L21 10 12 22 3 10ZM3 10H21M12 2L8 10 12 22 16 10Z"],[64,"\u88C5\u5907\u9009\u62E9","\u4F69\u6234\u6216\u5378\u4E0B","M3 12H9Q14 12 14 7H21M17 3L21 7 17 11M9 12Q14 12 14 17H21M17 13L21 17 17 21"]];function sm(n){st("list",!n),st("visorRoutes",n),Pn("routeTitle",n?"\u76EE\u955C\u540C\u6B65":"\u9009\u62E9\u5DE5\u5E8F"),document.querySelector(".panel").scrollTop=0}function Gs(n,e=ut){cf=e,Ia=n;for(let t of document.querySelectorAll(".panel>section"))t.hidden=t.id!==n;if(_e("close").hidden=n==="ending",n==="chapters"){sm(!1);let t=e==="pause"?R:cl("save"),i=t?_x(t.time):"";for(let s of _e("list").querySelectorAll("button"))s.dataset.number===i?s.setAttribute("aria-current","step"):s.removeAttribute("aria-current")}if(n==="ending"){Pn("returnPose",xx[R.pose]),Pn("returnFace",yx[R.expression]);let t=_e("returnCode").getContext("2d");t.clearRect(0,0,308,54),t.fillStyle="#312e31",zs(t,0,0,308,54)}n==="pauseMenu"&&(zt(),Pn("pausedAt",_x(R.time)+"  /  "+(R.chamber?Cp(R.chamber):R.time>=kn&&R.time<180?"\u955C\u4E2D\u82CF\u9192":_a[Xi(R.time)][1])+"\u3000\xB7\u3000"+Qc(R.time))),n==="options"&&st("viewHelp",Zi||e==="pause"&&Pa()),mo("modal"),document.querySelector(".panel").scrollTop=0}function sf(){if(Ia==="chapters"&&!_e("visorRoutes").hidden){sm(!1),_e("list").querySelector('[data-number="03"]').focus();return}Ia==="ending"||cf==="menu"?Ea():cf==="pause"?Gs("pauseMenu","playing"):(mo("playing"),We.resumeLine())}var Ws=null;function fw(){hl("save",null),Nx(),Zt.reset(),R.coda=0,mo("finale"),yr.begin()}function em(){ut==="finale"&&(yr.draw(yr.end,Ca.matches),Gs("ending","menu"))}function Zp(){Ws=null,_e("paper").classList.remove("signed"),mo("protocol"),We.start(),We.dimMachines(),We.play("paper",.58,.85,-.1),_e("protocol").scrollTop=0;let n=_e("entryCode").getContext("2d");n.clearRect(0,0,308,54),n.fillStyle="#312e31",zs(n,0,0,308,54),_e("confirmProtocol").focus({preventScroll:!0})}function dw(){ut!=="protocol"||Ws!==null||(Ws=0,_e("paper").classList.add("signed"),We.start(),We.play("stamp",.66,.94))}function ll(n,e=null){if(Zt.reset(),Xs.close(),n=Cu(n),R=new $c(n),e&&Object.assign(R,e,{time:n,gate:R.gate}),R.boarding&&!R.boarding.front){let t=R.boarding;Object.assign(t,{front:!0,sec:t.sec<2.32?t.sec*.69:1.61+(t.sec-2.32)*.98})}if(R.kit={flower:!0,...R.kit},R.kit.ears&&(R.kit.flower=!1),R.fan=65,fa[R.expression]||(R.expression=0),Ns[R.pose]||(R.pose=0),R.neon??=!!R.imprint&&n>=kn&&n<265,R.chamber?(R.chamber=i1(R.chamber),n=R.time=sn+R.chamber.sec,R.gate=2):n>=46&&n<kn&&e?.imprint&&e.cameraVersion<3?(R.time=n=kn,R.gate=2):n>=sn&&n<kn&&(R.chamber=no(n-sn)),qu(Be,R.chamber),We.reset(),Gn=1,Pn("speed","1\xD7"),ji(e?.cameraVersion>=2&&(Zi||e.lineVersion>=5)&&!!e.third),Ci="",Pi=-1,$p=0,gi=0,Qp=0,mo("playing"),R.waiting?.[1]==="mark"){let t=e?.markFraction??(e?.markHold||0)/3.6;R.hold=ls(t)*vn[va][4]}lf(),_e("action").hidden=!0,st("subtitle",!1),n<46?ei(gs?"\u6447\u6746\u79FB\u52A8 \xB7 \u62D6\u52A8\u8F6C\u5411":"WASD \u79FB\u52A8\u3000\xB7\u3000\u62D6\u52A8\u73AF\u987E\u3000\xB7\u3000\u9760\u8FD1\u7A7A\u4F4D\u6309 E",5):mi=0,R.chamber?(io(R.chamber,We),Ox(),cm()):R.boarding?Op(R,Be,0):n<46?We.cue("chair"):am(n-.05,n),zt()}function tm(n=0,e=!1){ll(sn+n,{chamber:no(n),third:e,cameraVersion:3})}function Cx(n=0){We.reset(),Pi=-1,gi=0,mi=0,R.time=sn+n,R.chamber=no(n),R.hold=0,Qn=!1,qu(Be,R.chamber),io(R.chamber,We),Be.third||Ii(),zt()}function Ix(n=!1){xr.cancel(),R.imprint=R.chamber.written,R.chip=!0,R.neon=!!R.imprint,R.keepVisor=!!R.chamber.keepVisor,R.chamber=null,R.hold=0,Qn=!1,mi=0,R.time=kn,Ci="",Pi=-1,gi=0,We.reset(),n&&(ji(Be.third),lf(530)),zt()}function rm(n){R.remark?.id!==n&&(R.remark?.active&&We.line===R.remark.id&&We.skipLine(We.line),R.remark={id:n,delay:4+Math.random()*6,age:0,active:!1})}function hf(n){R.waiting?.[1]==="pose"&&(R.faceView=n,rm(n?"face"+R.expression:"pose"+R.pose),Zt.reset(),Be.third?(Be.spin=0,Be.pitch=0,Be.zoom=1):Ii())}function Px(n,e){if(Ca.matches)return;let t=_e(n);t.getAnimations().forEach(i=>i.cancel()),t.animate([{opacity:.3,translate:e*.75+"em 0"},{opacity:1,translate:"0 0"}],{duration:240,easing:"ease-out"})}function rf(n){R.waiting?.[1]==="pose"&&(R.expression=(R.expression+n+fa.length)%fa.length,hf(!0),Px("faceValue",n),zt())}function of(n){!R.chamber&&!["pose","light"].includes(R.waiting?.[1])||(R.chamber?.mode!=="answer"?Zt.reset():xr.cancel(),R.chamber?s1(R.chamber,n):(R.adjust(n),R.waiting?.[1]==="pose"&&(hf(!1),zt()),_e("picker").hidden||Px("value",n)))}function ms(n,e){if(ut!=="playing"||R.boarding)return;if(R.waiting?.[4]||Zt.reset(),R.chamber){let i=R.chamber;if(!ks(i))return;r1(i,We,n,Gn)&&(xr.cancel(),R.time=sn+i.sec,mi=0,R.hold=0,Qn=!1,i.mode==="exit"&&Ii(),i.step===5&&(R.keepVisor=i.keepVisor,Pa()||ji()),Ux(i),cm()),zt();return}if(R.returning){R.cancel(),R.cancelled=!0,R.pulse=0,Ci="price",We.play("latch"),We.cue("cancel"),ei("\u5DF2\u53D6\u6D88\u56DE\u6536"),zt();return}if(R.time<46&&!R.near){ei("\u5F80\u524D\u8D70\uFF0C\u8FDB\u5165\u4E2D\u95F4\u4EAE\u706F\u7684 02 \u53F7\u9694\u95F4");return}let t=R.time<46?vn[0]:R.waiting;if(!t){ei(At.showSkip?"\u8BBE\u5907\u8FD0\u884C\u4E2D\u3000\xB7\u3000G \u524D\u5F80\u4E0B\u4E2A\u64CD\u4F5C":"\u8BBE\u5907\u8FD0\u884C\u4E2D",1.5);return}if(t[4]&&R.hold<t[4]){e!=null&&(Qn=e);return}pw()}function pw(){Zt.reset(),Qn=!1;let n=vn[R.gate][1];if(n==="chair"){uf(),R.boarding=T1(R,Be),We.reset(),We.play("button",.52),mi=0,ul(0),zt();return}R.remark=null,R.accept(),Ci="",We.reset(),gi=0,Pi=-1,We.play({wash:"water",resin:"mist",price:"button"}[n]||"latch",.5),n==="price"?(We.cue("return"),mi=0):n==="pose"?ei(Ns[R.pose]+"\u3000\xB7\u3000"+fa[R.expression]):n==="light"?(ji(Be.third),ei("\u6B63\u5728\u79FB\u9001\u81F3\u5C55\u5385")):n==="fitting"?(R.kitAngle=0,R.kitFrame=0,R.kitClose=!1,mi=0):n==="resin"?ei("\u6811\u8102\u55B7\u6D82\u4E2D"):n==="mark"?(R.laserOn=!1,We.cue("marked",Math.min(1.4,Gn)),gi=707,ei("DLF\u20139574\u3000\u523B\u5370\u5B8C\u6210",2.3)):mi=0,zt()}function Lx(){return!Zi||!(ut==="playing"||ut==="finale")||At.mute||!At.voiceVolume||R.boarding?"":We.remaining(We.line)>0?We.line:""}function wx(){let n=Lx();if(!n||(We.skipLine(n),st("skipLine",!1),ut==="finale"||R.waiting||R.returning||R.time<46||n.startsWith("doll")))return;let e=R.chamber;if(e){e.voice===n&&!ks(e)&&(Ip(e,We,Gn),R.time=sn+e.sec,e.mode==="align"&&Ii(),zt());return}let t=R.time,i=Ra.find(([o])=>o>t)?.[0]??1/0,s=t<sn?sn:t<174.3&&R.imprint?174.3:n==="marked"?704.04:1/0,r=Math.min(i,s,vn[R.gate]?.[0]??1/0);gi=0,Pi=-1,!(!Number.isFinite(r)||r<=t)&&(R.time=Cu(r),Dx(t,!0),zt())}function Tx(){if(ut!=="playing"||R.boarding||!At.showSkip)return;if(R.chamber?.step===4){if(Wi(R.chamber))return;R.chamber=no(64),We.reset(),Zt.reset(),R.time=sn+64,zt();return}if(R.chamber){Ix(!0);return}if(R.returning){R.time=926;return}if(R.time<46){ei("\u5148\u8D70\u5230 02 \u53F7\u5EA7\u6905\u524D\u5165\u5EA7");return}if(R.waiting){ei("\u8BF7\u5148\u5B8C\u6210\u5F53\u524D\u64CD\u4F5C");return}if(R.time<sn&&R.gate===2){Cx(),lf(410);return}let n=vn[R.gate];n&&(R.time<265&&n[0]>=265&&(R.neon=!1),We.reset(),Pi=-1,gi=0,Ci="",R.time=n[0],R.pulse=0,ji(Be.third),mi=0,lf(420),zt())}function Ax(){Gn=Kp[(Kp.indexOf(Gn)+1)%Kp.length],Pn("speed",Gn+"\xD7"),ei("\u6D41\u7A0B\u901F\u5EA6\u3000"+Gn+"\xD7")}function jp(){if(gr.blocked()){gr.retry();return}At.mute=!At.mute,hl("options",At),We.level(),gr.update(),om(),!At.mute&&ut==="playing"&&We.start()}function om(){let n=_e("audio");n.firstChild.firstChild.setAttribute("href",At.mute||gr.blocked()?"#soundOff":"#soundOn"),n.title=gr.blocked()?"\u64AD\u653E\u9996\u9875\u97F3\u4E50 (M)":At.mute?"\u6253\u5F00\u58F0\u97F3 (M)":"\u9759\u97F3 (M)",n.setAttribute("aria-label",n.title),n.classList.toggle("readyToPlay",gr.blocked())}function am(n,e){let t=Ra.findLastIndex(s=>s[0]<=e),i=Ra[t];if(i&&i[0]>n){let s=String(i[0]),r=Ki.voices[s],o=vn[R.gate]?.[0]??927;Pi=t;let a=Ra[t+1]?.[0]??926;if(r){let l=Math.max(.1,Math.min(a,o)-i[0]-.09),c=Math.min(Gn===1?1.06:1.25,Math.max(1,r.duration/l)*Math.pow(Gn,.54));We.cue(s,c),gi=Math.min(a,o)}}for(let[s,r,o=.49,a=1,l=0]of hw){if(s>e)break;s>n&&We.play(r,o,a,l)}e>=174.3&&n<174.3&&R.imprint&&(We.cue("v13",Math.min(1.45,Gn)),Pi=-1,gi=179)}function Ex(n){if(!At.autoplay||R.time>=911&&Xs.busy)return Zt.reset(),!1;if(!Zt.update(Wp(R),n))return!1;if(R.waiting?.[4])return!0;let t=Zt.correct(R);return ms(t),!1}function cm(){let n=_e("countdown"),e=ut==="playing"&&di(R.chamber);if(n.hidden=Zt.key==="answer"||!(At.autoplay&&Zt.key&&ut==="playing"&&Wp(R)===Zt.key),n.hidden)return;let t=e?_e("visorPanel"):Zt.key==="fitting"?_e("fitDone"):_e("action");n.parentNode!==t&&t.append(n);let i=Math.ceil(Zt.left),s=e?Wi(R.chamber)?"\u9009\u62E9":R.chamber.mode==="confirm"?"\u590D\u8FF0":"\u7B54\u9898":"\u6267\u884C",r=Zt.active?"\u81EA\u52A8\u6267\u884C\u4E2D":Zt.key==="fitting"?i+" \u79D2":i+" \u79D2\u540E\u81EA\u52A8"+s;r!==n.lastChild.textContent&&(n.lastChild.textContent=r),n.style.setProperty("--left",Zt.left/Zt.total*360+"deg")}function mw(n,e){if(R.boarding){let h=R.boarding.sec,u=Math.floor(R.phase/Math.PI),f=Op(R,Be,n);u!==Math.floor(R.phase/Math.PI)&&R.walk>.2&&We.play(u%2?"step":"step2",.32);for(let[d,p,x,g]of[[1.18,"lower",.22,1.47],[2.43,"latch",.43,1],[Vu,"carriage",.41,1.48],[il,"stop",.42,1.04],[4.93,"seal",.33,1]])h<d&&R.boarding.sec>=d&&We.play(p,x,g);f&&(R.boarding=null,R.time=46,R.gate=1,R.pulse=0,R.x=R.z=0,R.angle=Math.PI,Ci="",Pi=-1,gi=0,ji(Be.third),am(45.95,46),We.sync(46),zt());return}if(K1(Be,n),We.face(Be.third||R.chamber?0:R.time<46?Yu(R,Be):Be.headYaw),R.chamber){let h=R.chamber,u=h.node,f=h.retry;if(Pp(h,Gi(h)||Su(h)||h.mode==="exit"||h.mode==="answer"?e:n,Gn,We),qu(Be,h,e,Ca.matches),u!==h.node&&h.mode==="align"&&Ii(),R.time=sn+h.sec,h.sec>=74){Ix();return}(u!==h.node||f!==h.retry)&&zt(),xr.tick(e,Zt.key==="answer"?Zt.left:1/0)||Ex(h.mode==="answer"&&Zt.key!=="answer"?h.age:e),R.real+=n,We.sync(R.time,h.sec,h);return}let t=R.time,i=Number(pi.has("KeyD")||pi.has("ArrowRight"))-Number(pi.has("KeyA")||pi.has("ArrowLeft"))+Ri.x,s=Number(pi.has("KeyS")||pi.has("ArrowDown"))-Number(pi.has("KeyW")||pi.has("ArrowUp"))+Ri.y;if(t<46){Z1(R,Be,i,s,n,pi.has("ShiftLeft")||pi.has("ShiftRight"));let h=Math.floor(R.phase/Math.PI);if(h!==$p){let u=h%2;R.walk>.18&&We.play(u?"step":"step2",(.37+.14*R.jog)*R.walk,1+.04*R.jog+Math.random()*.052,u?-.12:.12),$p=h}}else t>=902&&t<911&&(R.spin=Math.max(-.58,Math.min(.58,R.spin+i*n*1.1)),R.lift=Math.max(-.13,Math.min(.3,R.lift-s*n*.25)));let r=!At.mute&&!We.speech.paused&&!We.speech.ended,o=gi&&t+n*Gn>=gi&&t<gi&&r,a=t>=703.25&&t<710.05;if(R.advance(n,o?0:a?Math.min(Gn,1.35):Gn),!Dx(t))return;let l=R.waiting;if(R.remark&&(l?.[1]==="pose"||l?.[1]==="fitting")){let h=R.remark;h.age+=e,!h.active&&h.age>=h.delay&&We.remaining(We.line)<=0&&(h.active=!0,h.age=0,We.cue(h.id))}let c=Ex(e);if(!(ut!=="playing"||R.boarding)){if(l?.[4]){let h=l[1]==="mark",u=R.hold,f=!!Qn||c;R.hold=f?Math.min(l[4],R.hold+e):h?R.hold:Math.max(0,R.hold-e*2),h&&(R.laserOn=f,We.marking(f,R.hold/l[4]),Math.floor(2*R.hold)!==Math.floor(2*u)&&zt()),R.hold>=l[4]&&ms()}if(t>=55&&t<55.1&&We.inhale(R.time===55?so(55,R.hold):0),We.sync(R.time),(t>=191&&t<236||t>=495&&t<531||t>=429&&t<443||t>=560&&t<579||t>=769&&t<797)&&Qp<R.real){let h=t<250||t>=560&&t<590?"water":t<460?"mist":t<550?"fan":"button";We.play(h,h==="button"?.085:.207,t>490&&t<550?.67+R.fan/133:.91),Qp=R.real+(h==="water"?3.91:h==="button"?1.61:2.43)}}}function Dx(n,e=!1){if(n<265&&R.time>=265&&(R.neon=!1),n<655&&R.time>=655&&!Be.third&&Ii(),n<sn&&R.time>=sn)return Cx(),!1;if(Xi(n)!==Xi(R.time)&&(Xi(R.time)===Xi(707)?Ii():Be.third||R.time<267||R.time>=902?ji(Be.third):Ii(),zt()),Math.floor(n/5)!==Math.floor(R.time/5)&&zt(),R.time>=926)return fw(),!1;am(e?Math.max(n,R.time-.05):n,R.time);let t=R.waiting;return t&&t[1]!==Ci&&(Ci=t[1],Xs.current()||We.cue(Ci),Ci==="pose"&&rm("pose"+R.pose),zt(),Ci==="fitting"&&Ii(),!Be.third&&["pose","light","price"].includes(Ci)&&Ii()),!0}function Nx(){_e("effect").style.background="",st("words",!1),st("breathing",!1),st("glassTag",!1)}function Ux(n){let e=ks(n),t=di(n),i=Gi(n);Fx(R.time),_e("hud").setAttribute("aria-label",Cp(n)),st("time",!1),st("speed",!i),st("reticle",!1),st("stick",!1),st("action",!!e&&!t),st("picker",!1),st("meter",!1),st("skip",At.showSkip&&!i&&!Wi(n)),_e("skip").firstChild.textContent="\u8DF3\u8FC7\u76EE\u955C",st("hint",!t&&R.real<mi),_e("hud").className="playing chamber"+(e&&!t?" busy":"")+(t?" linked":"")+(i?" locking":"");let s=xa(n.sec,n.keepVisor),r=_e("visorSeal"),o=n.sec,a=bu(o);st("visorComplete",!Be.third&&a>0),a&&(_e("visorComplete").style.opacity=a);let l=!n.keepVisor&&o>66.13&&o<68;if(r.hidden=Be.third||!l&&(o<6.36||o>25),!r.hidden){let d=l?I(o,66.13,66.59)-I(o,66.76,67.64):I(o,7.41,7.91)-I(o,8.16,8.81);r.style.setProperty("--closing",-100+(l?0:24*I(o,6.36,7.68))+d*(l?102:78)+"%"),r.style.setProperty("--rim",l?1-I(o,66.13,67.1):I(o,6.76,7.93)*(1-I(o,21,25))),r.style.opacity=l?1-I(o,67.38,68):1-I(o,21,25)}_e("hud").classList.toggle("external",Be.third),st("optics",!Be.third&&s>.68||Be.third&&t&&!!e),_e("optics").style.opacity=I(s,.68,.9),nm(n,!Be.third),e&&!t&&(Pn("instruction",e[2]),Pn("useText",e[1]),_e("use").style.setProperty("--amount","0%"));let c=Rp(n);c?Yi(c.id,c.age):Yi(!Be.third&&(n.mode==="question"||n.mode==="speak")?"":n.voice,n.age);let h=n.mode==="confirm"||n.mode==="speak",u=d=>At.captions?Ki.actions[d]:Ki.voices[d].ja,f=_e("subtitle").hidden?"":_e(At.captions?"line":"jaLine").textContent;R.reflectedLine=!At.captions&&!At.jaCaptions?"":h?u("cvOath"+(n.slot+1)):c&&f?f:n.mode==="question"||n.mode==="answer"?u("cvQ"+(n.slot+1)):f,_e("optics").dataset.phase=n.mode,_e("subtitle").style.setProperty("--spoken",Math.min(1,c?c.age/Ki.voices[c.id].duration:n.age/Math.max(.01,n.span)))}function Fx(n){let e=n<180?wu(n):0,t=I(n,118,124)*(1-I(n,140,145)),i=I(n,194,206)*(1-I(n,228,250)),s=(u,f,d,p)=>I(n,u,f)*(1-I(n,d,p)),r=s(788,817,883,899)*.31,o=Math.max(e*.118,t*.16,i*.16),a=(Be.third?0:1)*s(562,567,571,576),l=s(326,331,351,354)*.14+s(493,501,528,534)*.17+s(655,657,666.5,669.2)*.085,c=n<470?"84,175,255":n<548?"249,156,55":n<661?"255,55,102":n<666.65?"76,218,252":"81,246,180";_e("effect").style.background="linear-gradient(rgba(0,0,5,"+r+"),rgba(0,0,5,"+r+")),radial-gradient(ellipse at center,rgba(104,21,131,"+o+"),rgba(160,25,123,"+Math.min(.77,o*1.8)+")),radial-gradient(ellipse,transparent 43%,rgba("+c+","+l+")),linear-gradient(0deg,rgba(6,9,17,"+a*.86+"),rgba(13,29,47,"+a*.31+"))",Rx.draw(n);let h=so(n,R.hold);st("breathing",h>0),h&&(_e("breathing").style.opacity=h*(Be.third?.4:1),_e("breathing").style.setProperty("--breath",h)),st("glassTag",n>750&&n<901&&!Be.third&&Be.focus>.25),_e("glassTag").style.opacity=.83*Be.focus}function Ox(){Xs.update(R);let n=R.waiting?.[1]==="fitting";al.draw(n);let e=R.boarding?sl(R.boarding).join:0;st("seatScan",e>0&&e<1),e&&(_e("seatScan").style.top=e*100+"%"),Be.third&&!Pa()&&ji(),st("camera",Pa()),im.update(R.chamber,Be.third);let t=!R.chamber&&R.time>=kn;st("neonEyes",t),st("chip",t&&!Be.third);let i=_e("chip");i.getAttribute("aria-pressed")!==String(R.chipMark)&&(i.setAttribute("aria-pressed",String(R.chipMark)),i.title=R.chipMark?"\u9690\u85CF\u989D\u5934\u7EB9\u8DEF":"\u663E\u793A\u989D\u5934\u7EB9\u8DEF");let s=_e("neonEyes");s.getAttribute("aria-pressed")!==String(R.neon)&&(s.setAttribute("aria-pressed",String(R.neon)),s.title=R.neon?"\u5173\u95ED\u9713\u8679\u773C":"\u5F00\u542F\u9713\u8679\u773C");let r=R.waiting?.[1]==="pose";if(st("focus",!n&&!r&&!Be.third&&!R.boarding&&!(R.chamber?.sec>=8.5)&&!Su(R.chamber)),st("faces",r),R.chamber){Ux(R.chamber);return}st("visorSeal",!1),st("visorComplete",!1),nm(null),st("speed",!0),st("optics",!!R.keepVisor&&!Be.third),R.keepVisor&&(_e("optics").style.opacity=n?.23:.4),_e("skip").firstChild.textContent="\u4E0B\u4E2A\u64CD\u4F5C";let o=R.time,a=Xi(o),l=_a[a],c=o<46?R.near&&!R.boarding?vn[0]:null:R.returning?vn.at(-1):R.waiting,h=o>=kn&&o<180;if(_e("hud").setAttribute("aria-label",h?o>=166?"\u6392\u6C14\u79FB\u9001":R.imprint?"\u955C\u4E2D\u82CF\u9192":"\u5F15\u5BFC\u7ED3\u675F":a===1&&o<55?"\u91CA\u653E\u6C14\u4F53":l[1]),_e("time").firstChild.textContent=Qc(o),_e("time").lastChild.textContent=R.readout,st("stick",gs&&!R.boarding&&(o<46||o>=902&&o<911)),st("action",!!c&&!n),st("time",!n&&a!==1),st("skip",At.showSkip&&o>=46&&!R.waiting&&!R.returning),st("reticle",!Be.third&&!c&&Be.inspect===0&&o<46&&!R.boarding),R.boarding?(_e("hud").setAttribute("aria-label",R.boarding.sec<Vu?"\u6B63\u5728\u5165\u5EA7":R.boarding.sec<il?"\u5EA7\u6905\u8F6C\u5411":"\u542F\u52A8\u8BBE\u5907"),_e("time").lastChild.textContent="02  /  \u5DF2\u8FDE\u63A5"):R.real>mi&&o<46&&!R.near&&Pn("hint",R.z<-1.08?"\u7ED5\u56DE\u5EA7\u6905\u6B63\u9762\u5165\u5EA7":"\u8D70\u5411\u4E2D\u95F4\u7684 02 \u53F7\u7A7A\u4F4D"),st("hint",!R.boarding&&(R.real<mi||o<46&&!R.near)),_e("hud").className="playing"+(n?" fitting":c?" busy":"")+(o>=911?" showroom":"")+(r?" posing":""),c){let u=c[1];Pn("instruction",R.returning?"\u5373\u5C06\u56DE\u6536\u3000\xB7\u3000"+Math.ceil(926-o)+" \u79D2":u==="chair"?"02\u3000/\u3000\u7A7A\u4F4D":gs&&u==="light"?"\u6447\u6746\u8C03\u8282\u65B9\u5411\u4E0E\u9AD8\u5EA6":r&&R.keepVisor&&R.faceView?"\u8868\u60C5\u9884\u89C8 \xB7 \u76EE\u955C\u6682\u65F6\u9690\u85CF":gs&&r?"\u70B9\u9009\u59FF\u52BF\u6216\u8868\u60C5\u9884\u89C8":c[2]===c[3]?"":c[3]),Pn("useText",R.returning?"\u53D6\u6D88\u56DE\u6536":c[2]),_e("use").style.setProperty("--amount",(c[4]?R.hold/c[4]:R.returning?(o-920)/6:0)*100+"%"),st("picker",r),st("meter",!1),r&&(_e("hud").classList.add("adjust"),Pn("value",Ns[R.pose]),Pn("faceValue",fa[R.expression]),_e("poseView").setAttribute("aria-pressed",String(!R.faceView)),_e("faceView").setAttribute("aria-pressed",String(!!R.faceView)),_e("poseView").disabled=!1)}Xs.current()?Yi(Xs.current(),We.speech.currentTime):R.returning?Yi("return",o-920):(r||n)&&R.remark?.active?Yi(R.remark.id,R.remark.age):c&&c[1]!=="chair"?Yi(c[1]==="price"&&We.line==="cancel"?"cancel":c[1],R.pulse):o>700&&o<707?Yi(We.line==="marked"?"marked":"",o-700):o<46?Yi(R.boarding?"":"chair",R.real):o>=174.3&&o<180&&R.imprint?Yi("v13",o-174.3):Pi>=0?Yi(String(Ra[Pi][0]),o-Ra[Pi][0]):Yi("",0),Fx(o)}function Bx(n,e){if(ut==="protocol"&&Ws!==null){Ws+=e,Ws>=(Ca.matches?.13:.67)&&(Ws=null,ll(26));return}if(ut==="playing")mw(n,e),ut==="playing"&&(Ox(),lw(R,n,Ca.matches,Be.third));else if(ut==="finale"){let t=R.coda;R.coda+=e,R.real+=n,yr.update(t,R.coda),R.coda>=yr.end&&em()}else ut==="menu"&&(R.real+=n);cm(),Zi&&st("skipLine",!!Lx())}function kx(n){let e=document.hidden?0:Math.max(0,Math.min(.5,(n-af)*.001)),t=Math.min(.12,e);af=n,Bx(t,e),(ut==="menu"||ut==="playing")&&mn.draw(R,ut,Be,t),ut==="finale"&&(R.coda<4.8&&mn.draw(R,ut,Be,t),yr.draw(R.coda,Ca.matches)),requestAnimationFrame(kx)}function gw(){let n=(c,h)=>_e(c).onclick=()=>{document.activeElement.blur(),h()};Yp(),addEventListener("resize",Yp),n("rotate",()=>{Jp=!Jp,Yp()}),n("chip",()=>{ut!=="playing"||Be.third||R.chamber||R.time<kn||(R.chipMark=!R.chipMark,zt())}),n("neonEyes",()=>{ut!=="playing"||R.chamber||R.time<kn||(R.neon=!R.neon,We.play("button",.32,R.neon?1.19:.93),ei(R.neon?"\u9713\u8679\u773C\u5DF2\u5F00\u542F":"\u9713\u8679\u773C\u5DF2\u5173\u95ED",1.24),zt())}),st("full",document.fullscreenEnabled),n("start",Zp),n("again",Zp),n("confirmProtocol",dw),n("endNow",em),n("defer",()=>{Ws===null&&Ea()}),n("resume",()=>{let c=cl("save");c&&ll(c.time,c)}),n("pick",()=>Gs("chapters","menu")),n("prefs",()=>Gs("options","menu")),n("close",sf),n("goOn",sf),n("pauseButton",()=>Gs("pauseMenu"));let e=(c,h)=>ll(c===707?704.04:c,{imprint:c>=180&&!!(h?.imprint||h?.chamber?.written),neon:c>=265&&h?.time>=265&&!(c<691&&h.time>=691)?h.neon:void 0,keepVisor:c>=180&&!!h?.keepVisor,visorOpen:c>=707&&!!h?.visorOpen,...c>=707&&h?.kit?{kit:{...h.kit}}:{},pose:c>=326?h?.pose??0:0,expression:c>=326?h?.expression??0:0,chipMark:c>=180?h?.chipMark??!0:!0,cameraVersion:3});n("home",Ea),n("finish",Ea),n("gallery",()=>e(912,R)),n("settings",()=>Gs("options","pause")),n("selectFromPause",()=>Gs("chapters","pause")),n("replay",()=>R.time>=sn&&R.time<180?tm():e(_a[Xi(R.time)][0],R));let t=null;_e("focus").onpointerdown=c=>{t=c.timeStamp},_e("focus").oncontextmenu=c=>c.preventDefault(),_e("focus").onpointercancel=()=>{t=null},_e("focus").onpointerup=c=>{t!==null&&c.timeStamp-t>=430&&(Ii(),t=null)},_e("focus").onclick=c=>{_e("focus").blur(),(!c.detail||t!==null)&&bx(),t=null},n("camera",Sx),n("speed",Ax),n("skip",Tx),n("audio",jp),Zi?n("skipLine",wx):(_e("skipLine").remove(),_e("lineHelp").remove()),n("full",()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>{})});let i=_a.slice();i.splice(2,0,[sn,"\u76EE\u955C\u540C\u6B65"]),n("backRoutes",sf);for(let[c,h,u,f]of uw){let d=document.createElement("button");d.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+f+'"/></svg><b>'+h+"</b><small>"+u+'</small><svg aria-hidden="true"><use href="#arrow"/></svg>',d.onclick=()=>{d.blur(),tm(c)},_e("visorParts").append(d)}for(let[c,[h,u]]of i.entries()){let f=document.createElement("button"),d=Jc(c+1);f.dataset.number=d,f.innerHTML="<i>"+d+"</i><b>"+u+"</b><time>"+Qc(h)+'</time><svg aria-hidden="true"><use href="#arrow"/></svg>',h===sn&&(f.querySelector("time").textContent="\u5206\u6BB5"),f.onclick=()=>{f.blur(),h===26?Zp():h===sn?sm(!0):e(h,cl("save"))},_e("list").children[c<4?0:c<9?1:2].append(f)}st("skipHelp",At.showSkip);for(let c of["voiceVolume","effectVolume","musicVolume","captions","jaCaptions","autoplay","showSkip","captionSize","sensitivity"]){let h=_e(c),u=h.type==="checkbox"?"checked":"value";h[u]=At[c],h.type==="range"&&tf(h,()=>mr),h.oninput=()=>{At[c]=h.type==="range"?Number(h.value):h[u],We.level(),hl("options",At),c==="musicVolume"&&gr.update(),c==="autoplay"&&Zt.reset(),c==="showSkip"&&st("skipHelp",At.showSkip)}}om(),n("less",()=>of(-1)),n("more",()=>of(1)),n("prevFace",()=>rf(-1)),n("nextFace",()=>rf(1)),n("poseView",()=>hf(!1)),n("faceView",()=>hf(!0)),n("fitDone",()=>ms()),n("repeatLine",()=>ms()),xr.bind();let s=_e("use"),r=c=>{Qn==="pointer"+c.pointerId&&(Qn=!1)};s.onpointerdown=c=>{c.button!==0||Qn||(c.preventDefault(),s.setPointerCapture(c.pointerId),ms(void 0,"pointer"+c.pointerId))},s.onpointermove=c=>{if(Qn!=="pointer"+c.pointerId)return;let h=s.getBoundingClientRect();(c.clientX<h.left-9||c.clientX>h.right+9||c.clientY<h.top-9||c.clientY>h.bottom+9)&&r(c)},s.onlostpointercapture=s.onpointerup=s.onpointercancel=r,s.onclick=c=>{c.detail===0&&!R.waiting?.[4]&&ms()},window.addEventListener("keydown",c=>{let h=c.code;if(!(c.altKey||c.ctrlKey||c.metaKey)&&!(ut==="playing"&&im.key(c))){if(Zi&&h==="KeyN"&&!c.repeat){wx();return}if(ut==="finale"){h==="Escape"||h==="Enter"||h==="Space"?(c.preventDefault(),c.repeat||em()):h==="KeyM"&&!c.repeat&&jp();return}if(ut==="protocol"){h==="Escape"&&Ws===null&&Ea(),(h==="Enter"||h==="Space")&&(c.preventDefault(),c.repeat||(document.activeElement===_e("defer")?_e("defer"):_e("confirmProtocol")).click());return}if(ut==="playing"){if(!c.repeat&&Xs.key(h)){c.preventDefault();return}if(c.target.closest?.("#dollVoices")&&["Space","Enter"].includes(h))return}if(h==="Escape"&&!c.repeat){ut==="playing"?Gs("pauseMenu"):ut==="modal"&&sf();return}if(ut!=="modal"){if(h==="KeyM"&&!c.repeat&&jp(),ut==="menu"&&h==="Enter"){c.preventDefault(),c.repeat||(document.activeElement?.matches("button")?document.activeElement:_e("start")).click();return}ut==="playing"&&(["KeyE","Space","Enter","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(h)&&c.preventDefault(),!(R.boarding||c.repeat)&&(xr.key(h,c.target)||(pi.add(h),!(R.waiting?.[1]==="fitting"&&al.key(h))&&(/^(Key[WASDQR]|Arrow)/.test(h)&&jc(R.chamber),["KeyE","Enter","Space"].includes(h)&&!Qn&&ms(void 0,h),h==="KeyV"&&Sx(),h==="KeyQ"&&!di(R.chamber)&&R.chamber?.mode!=="exit"&&bx(),h==="KeyG"&&Tx(),h==="KeyF"&&Ax(),h==="KeyR"&&!di(R.chamber)&&(Be.third?ji(!0):Ii()),["KeyA","ArrowLeft"].includes(h)&&of(-1),["KeyD","ArrowRight"].includes(h)&&of(1),h==="ArrowUp"&&rf(-1),h==="ArrowDown"&&rf(1),Wi(R.chamber)&&["Digit1","Digit2"].includes(h)&&ms(Number(h.slice(-1))-1)))))}}}),window.addEventListener("keyup",c=>{xr.release(c.code),pi.delete(c.code),Qn===c.code&&(Qn=!1)}),window.addEventListener("blur",uf),document.addEventListener("visibilitychange",()=>{document.hidden&&ut==="playing"?Gs("pauseMenu"):ut==="finale"&&(document.hidden?We.stop():(af=performance.now(),We.start(),We.resumeLine()))}),window.addEventListener("pagehide",()=>{ut==="playing"&&zt()});let o=_e("game"),a=null;o.oncontextmenu=s.oncontextmenu=c=>c.preventDefault(),o.onpointerdown=c=>{if(!(ut!=="playing"||R.boarding||a||c.button!==0)){if(!Be.third&&di(R.chamber)){jc(R.chamber);return}if(Xs.open){Xs.close();return}o.setPointerCapture(c.pointerId),a={x:c.clientX,y:c.clientY,distance:0,id:c.pointerId,start:c.timeStamp,gate:R.gate}}},o.onpointermove=c=>{if(ut!=="playing"||a?.id!==c.pointerId)return;if(!Be.third&&di(R.chamber)){a=null,jc(R.chamber);return}let[h,u]=Mx(c.clientX-a.x,c.clientY-a.y),f=At.sensitivity*(gs?16e-5:106e-6);a.distance+=Math.abs(h)+Math.abs(u),a.x=c.clientX,a.y=c.clientY,R.waiting?.[1]==="fitting"?(al.spin(h*(gs?.014:.009)*(Be.third?1:-1)),Be.third&&(Be.pitch=Math.max(-.58,Math.min(.45,Be.pitch+u*f)))):Y1(Be,R.time,h*f,u*f)},o.onpointerup=c=>{if(a?.id!==c.pointerId)return;let h=a.distance<6&&c.timeStamp-a.start<400&&a.gate===R.gate;a=null,ut==="playing"&&(R.waiting?.[1]==="fitting"?h?al.key("KeyQ"):zt():h&&!R.waiting?.[4]&&R.waiting?.[1]!=="pose"&&!di(R.chamber)&&(!gs||R.time>=46)&&ms())},o.onlostpointercapture=o.onpointercancel=c=>{a?.id===c.pointerId&&(a=null)},o.onwheel=c=>{if(ut==="playing"){if(!Be.third&&di(R.chamber)){jc(R.chamber);return}if(R.waiting?.[1]==="fitting"&&!Be.third){c.deltaY<0!=!!R.kitClose&&al.key("KeyQ");return}Be.third?Be.zoom=Math.max(.53,Math.min(1.21,Be.zoom+c.deltaY*.001)):ul(Be.inspect-c.deltaY*.0025)}};let l=_e("stick");l.onpointerdown=c=>{Ri.pointer=c.pointerId,l.setPointerCapture(c.pointerId),l.onpointermove(c)},l.onpointermove=c=>{if(c.pointerId!==Ri.pointer)return;let h=l.getBoundingClientRect(),[u,f]=Mx(c.clientX-h.left-h.width/2,c.clientY-h.top-h.height/2),d=Math.max(32,Math.hypot(u,f));Ri.x=u/d,Ri.y=f/d,l.firstChild.style.transform="translate("+u/d*27+"px,"+f/d*27+"px)"},l.onpointerup=l.onpointercancel=()=>{Ri.x=Ri.y=0,Ri.pointer=null,l.firstChild.style.transform=""},o.addEventListener("webglcontextlost",c=>{c.preventDefault(),ut==="playing"&&zt(),mo("loading"),Pn("loadText","\u56FE\u5F62\u4E0A\u4E0B\u6587\u5DF2\u6682\u505C\uFF0C\u6B63\u5728\u6062\u590D")}),o.addEventListener("webglcontextrestored",()=>location.reload())}async function xw(){gw();let n=async(e,t)=>{Hp(Zi?e:81+.19*e,t),await new Promise(i=>setTimeout(i,0))};await n(17,"\u6B63\u5728\u542F\u52A8\u5B9E\u9A8C\u5BA4"),mn=await Q1(_e("game"),Ki.model,Ki.visor,n),await n(97,"\u6B63\u5728\u70B9\u4EAE\u5C55\u53F0"),mn.draw(R,"menu",Be,0),cx(),Ea(),location.hash==="#lab-check"&&(window.lab={start:ll,visit:tm,run:()=>R,view:Be,mode:()=>ut,stats:()=>mn.renderer.info.render,step:Zi?Bx:void 0,camera:()=>({fov:mn.cam.fov,yaw:mn.cam.rotation.y,heading:mn.hero.model.rotation.y-Math.PI,offset:mn.cam.rotation.y-mn.hero.model.rotation.y+Math.PI,eyes:mn.hero.fx.imprint.value,blink:mn.hero.fx.blink.value.toArray(),visor:mn.hero.joint.Head.getObjectByName("CyberVisor").visible,flower:mn.hero.joint.Lily.visible,exit:mn.exit.visible&&mn.exit.parent.visible,chip:mn.hero.joint.Head.getObjectByName("ControlChip").visible,jaw:["MouthSphere","CheekLink_L","CheekLink_R","ChinRail"].map(e=>mn.hero.joint.Head.getObjectByName(e).visible),wrists:["HandL","HandR"].map(e=>{let{model:t,joint:i}=mn.hero;return t.worldToLocal(i[e].getWorldPosition(t.position.clone())).toArray()})})}),requestAnimationFrame(kx)}xw().catch(n=>{Pn("loadText","\u573A\u666F\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u542F\u7528\u6D4F\u89C8\u5668\u786C\u4EF6\u52A0\u901F\u3002 "+n.message),console.error(n)});})();

}
