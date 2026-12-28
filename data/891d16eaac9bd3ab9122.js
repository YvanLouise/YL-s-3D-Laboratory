function launchDollLine(){
(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Vm=0,$f=1,Hm=2;var Qf=1,Gm=2,cs=3,Mn=0,Cn=1,an=2,Ls=0,Ar=1,In=2,ed=3,td=4,Wm=5,er=100,Xm=101,qm=102,Ym=103,Km=104,Zm=200,jm=201,Jm=202,$m=203,zl=204,Vl=205,Qm=206,e0=207,t0=208,n0=209,i0=210,s0=211,r0=212,o0=213,a0=214,uh=0,fh=1,dh=2,Er=3,ph=4,mh=5,gh=6,xh=7,yh=0,c0=1,l0=2,Ds=0,h0=1,u0=2,f0=3,d0=4,p0=5,m0=6,g0=7,Bf="attached",x0="detached",nd=300,Yr=301,Kr=302,vh=303,_h=304,Rc=306,ns=1e3,es=1001,Bo=1002,Tn=1003,Mh=1004;var Zr=1005;var An=1006,Jo=1007;var ki=1008;var hi=1009,id=1010,sd=1011,$o=1012,bh=1013,rr=1014,wi=1015,or=1016,Sh=1017,wh=1018,Qo=1020,rd=35902,od=35899,ad=1021,cd=1022,ui=1023,ko=1026,ea=1027,ta=1028,Th=1029,ld=1030,Ah=1031;var Eh=1033,Cc=33776,Ic=33777,Pc=33778,Lc=33779,Rh=35840,Ch=35841,Ih=35842,Ph=35843,Lh=36196,Dh=37492,Nh=37496,Uh=37808,Fh=37809,Oh=37810,Bh=37811,kh=37812,zh=37813,Vh=37814,Hh=37815,Gh=37816,Wh=37817,Xh=37818,qh=37819,Yh=37820,Kh=37821,Zh=36492,jh=36494,Jh=36495,$h=36283,Qh=36284,eu=36285,tu=36286;var Rr=2300,Cr=2301,kl=2302,kf=2400,zf=2401,Vf=2402,y0=2500;var hd=0,Dc=1,na=2,v0=3200,_0=3201;var nu=0,M0=1,Ns="",Xt="srgb",En="srgb-linear",qa="linear",Nt="srgb";var wr=7680;var Hf=519,b0=512,S0=513,w0=514,ud=515,T0=516,A0=517,E0=518,R0=519,Hl=35044,Nc=35048;var fd="300 es",Oi=2e3,Ya=2001;var Ts=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Qp=1234567,Ha=Math.PI/180,Ir=180/Math.PI;function bi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Nn[i&255]+Nn[i>>8&255]+Nn[i>>16&255]+Nn[i>>24&255]+"-"+Nn[e&255]+Nn[e>>8&255]+"-"+Nn[e>>16&15|64]+Nn[e>>24&255]+"-"+Nn[t&63|128]+Nn[t>>8&255]+"-"+Nn[t>>16&255]+Nn[t>>24&255]+Nn[n&255]+Nn[n>>8&255]+Nn[n>>16&255]+Nn[n>>24&255]).toLowerCase()}function xt(i,e,t){return Math.max(e,Math.min(t,i))}function dd(i,e){return(i%e+e)%e}function Rx(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Cx(i,e,t){return i!==e?(t-i)/(e-i):0}function Ga(i,e,t){return(1-t)*i+t*e}function Ix(i,e,t,n){return Ga(i,e,1-Math.exp(-t*n))}function Px(i,e=1){return e-Math.abs(dd(i,e*2)-e)}function Lx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Dx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Nx(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Ux(i,e){return i+Math.random()*(e-i)}function Fx(i){return i*(.5-Math.random())}function Ox(i){i!==void 0&&(Qp=i);let e=Qp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Bx(i){return i*Ha}function kx(i){return i*Ir}function zx(i){return(i&i-1)===0&&i!==0}function Vx(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Hx(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Gx(i,e,t,n,s){let r=Math.cos,o=Math.sin,c=r(t/2),l=o(t/2),a=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(c*h,l*u,l*f,c*a);break;case"YZY":i.set(l*f,c*h,l*u,c*a);break;case"ZXZ":i.set(l*u,l*f,c*h,c*a);break;case"XZX":i.set(c*h,l*p,l*d,c*a);break;case"YXY":i.set(l*d,c*h,l*p,c*a);break;case"ZYZ":i.set(l*p,l*d,c*h,c*a);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ui(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Dt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ia={DEG2RAD:Ha,RAD2DEG:Ir,generateUUID:bi,clamp:xt,euclideanModulo:dd,mapLinear:Rx,inverseLerp:Cx,lerp:Ga,damp:Ix,pingpong:Px,smoothstep:Lx,smootherstep:Dx,randInt:Nx,randFloat:Ux,randFloatSpread:Fx,seededRandom:Ox,degToRad:Bx,radToDeg:kx,isPowerOfTwo:zx,ceilPowerOfTwo:Vx,floorPowerOfTwo:Hx,setQuaternionFromProperEuler:Gx,normalize:Dt,denormalize:Ui},_e=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(xt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ct=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,c){let l=n[s+0],a=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(c===0){e[t+0]=l,e[t+1]=a,e[t+2]=h,e[t+3]=u;return}if(c===1){e[t+0]=f,e[t+1]=d,e[t+2]=p,e[t+3]=x;return}if(u!==x||l!==f||a!==d||h!==p){let g=1-c,m=l*f+a*d+h*p+u*x,_=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){let b=Math.sqrt(v),T=Math.atan2(b,m*_);g=Math.sin(g*T)/b,c=Math.sin(c*T)/b}let y=c*_;if(l=l*g+f*y,a=a*g+d*y,h=h*g+p*y,u=u*g+x*y,g===1-c){let b=1/Math.sqrt(l*l+a*a+h*h+u*u);l*=b,a*=b,h*=b,u*=b}}e[t]=l,e[t+1]=a,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let c=n[s],l=n[s+1],a=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=c*p+h*u+l*d-a*f,e[t+1]=l*p+h*f+a*u-c*d,e[t+2]=a*p+h*d+c*f-l*u,e[t+3]=h*p-c*u-l*f-a*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,c=Math.cos,l=Math.sin,a=c(n/2),h=c(s/2),u=c(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*u+a*d*p,this._y=a*d*u-f*h*p,this._z=a*h*p+f*d*u,this._w=a*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+a*d*p,this._y=a*d*u-f*h*p,this._z=a*h*p-f*d*u,this._w=a*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-a*d*p,this._y=a*d*u+f*h*p,this._z=a*h*p+f*d*u,this._w=a*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-a*d*p,this._y=a*d*u+f*h*p,this._z=a*h*p-f*d*u,this._w=a*h*u+f*d*p;break;case"YZX":this._x=f*h*u+a*d*p,this._y=a*d*u+f*h*p,this._z=a*h*p-f*d*u,this._w=a*h*u-f*d*p;break;case"XZY":this._x=f*h*u-a*d*p,this._y=a*d*u-f*h*p,this._z=a*h*p+f*d*u,this._w=a*h*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],c=t[5],l=t[9],a=t[2],h=t[6],u=t[10],f=n+c+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-a)*d,this._z=(o-s)*d}else if(n>c&&n>u){let d=2*Math.sqrt(1+n-c-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+a)/d}else if(c>u){let d=2*Math.sqrt(1+c-n-u);this._w=(r-a)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-c);this._w=(o-s)/d,this._x=(r+a)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(xt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,c=t._x,l=t._y,a=t._z,h=t._w;return this._x=n*h+o*c+s*a-r*l,this._y=s*h+o*l+r*c-n*a,this._z=r*h+o*a+n*l-s*c,this._w=o*h-n*c-s*l-r*a,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,c=o*e._w+n*e._x+s*e._y+r*e._z;if(c<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,c=-c):this.copy(e),c>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-c*c;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let a=Math.sqrt(l),h=Math.atan2(a,c),u=Math.sin((1-t)*h)/a,f=Math.sin(t*h)/a;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(em.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(em.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,c=e.z,l=e.w,a=2*(o*s-c*n),h=2*(c*t-r*s),u=2*(r*n-o*t);return this.x=t+l*a+o*u-c*h,this.y=n+l*h+c*a-r*u,this.z=s+l*u+r*h-o*a,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,c=t.y,l=t.z;return this.x=s*l-r*c,this.y=r*o-n*l,this.z=n*c-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return af.copy(this).projectOnVector(e),this.sub(af)}reflect(e){return this.sub(af.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(xt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},af=new D,em=new Ct,mt=class i{constructor(e,t,n,s,r,o,c,l,a){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,c,l,a)}set(e,t,n,s,r,o,c,l,a){let h=this.elements;return h[0]=e,h[1]=s,h[2]=c,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=a,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],c=n[3],l=n[6],a=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],x=s[0],g=s[3],m=s[6],_=s[1],v=s[4],y=s[7],b=s[2],T=s[5],A=s[8];return r[0]=o*x+c*_+l*b,r[3]=o*g+c*v+l*T,r[6]=o*m+c*y+l*A,r[1]=a*x+h*_+u*b,r[4]=a*g+h*v+u*T,r[7]=a*m+h*y+u*A,r[2]=f*x+d*_+p*b,r[5]=f*g+d*v+p*T,r[8]=f*m+d*y+p*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],c=e[5],l=e[6],a=e[7],h=e[8];return t*o*h-t*c*a-n*r*h+n*c*l+s*r*a-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],c=e[5],l=e[6],a=e[7],h=e[8],u=h*o-c*a,f=c*l-h*r,d=a*r-o*l,p=t*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=u*x,e[1]=(s*a-h*n)*x,e[2]=(c*n-s*o)*x,e[3]=f*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-c*t)*x,e[6]=d*x,e[7]=(n*l-a*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,c){let l=Math.cos(r),a=Math.sin(r);return this.set(n*l,n*a,-n*(l*o+a*c)+o+e,-s*a,s*l,-s*(-a*o+l*c)+c+t,0,0,1),this}scale(e,t){return this.premultiply(cf.makeScale(e,t)),this}rotate(e){return this.premultiply(cf.makeRotation(-e)),this}translate(e,t){return this.premultiply(cf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},cf=new mt;function pd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function zo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function C0(){let i=zo("canvas");return i.style.display="block",i}var tm={};function Vo(i){i in tm||(tm[i]=!0,console.warn(i))}function I0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var nm=new mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),im=new mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Wx(){let i={enabled:!0,workingColorSpace:En,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Nt&&(s.r=ws(s.r),s.g=ws(s.g),s.b=ws(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Nt&&(s.r=Oo(s.r),s.g=Oo(s.g),s.b=Oo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ns?qa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Vo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Vo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[En]:{primaries:e,whitePoint:n,transfer:qa,toXYZ:nm,fromXYZ:im,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Xt},outputColorSpaceConfig:{drawingBufferColorSpace:Xt}},[Xt]:{primaries:e,whitePoint:n,transfer:Nt,toXYZ:nm,fromXYZ:im,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Xt}}}),i}var St=Wx();function ws(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Oo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var vo,Gl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{vo===void 0&&(vo=zo("canvas")),vo.width=e.width,vo.height=e.height;let s=vo.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=vo}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=zo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ws(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ws(t[n]/255)*255):t[n]=ws(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Xx=0,Ho=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Xx++}),this.uuid=bi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,c=s.length;o<c;o++)s[o].isDataTexture?r.push(lf(s[o].image)):r.push(lf(s[o]))}else r=lf(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function lf(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Gl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var qx=0,hf=new D,dn=class i extends Ts{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=es,s=es,r=An,o=ki,c=ui,l=hi,a=i.DEFAULT_ANISOTROPY,h=Ns){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qx++}),this.uuid=bi(),this.name="",this.source=new Ho(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=a,this.format=c,this.internalFormat=null,this.type=l,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new mt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(hf).x}get height(){return this.source.getSize(hf).y}get depth(){return this.source.getSize(hf).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==nd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ns:e.x=e.x-Math.floor(e.x);break;case es:e.x=e.x<0?0:1;break;case Bo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ns:e.y=e.y-Math.floor(e.y);break;case es:e.y=e.y<0?0:1;break;case Bo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=nd;dn.DEFAULT_ANISOTROPY=1;var ht=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,a=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(a+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(a+1)/2,y=(d+1)/2,b=(m+1)/2,T=(h+f)/4,A=(u+x)/4,w=(p+g)/4;return v>y&&v>b?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=T/n,r=A/n):y>b?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=T/s,r=w/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=A/r,s=w/r),this.set(n,s,r,t),this}let _=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(u-x)/_,this.z=(f-h)/_,this.w=Math.acos((a+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this.w=xt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this.w=xt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Wl=class extends Ts{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new dn(s);this.textures=[];let o=n.count;for(let c=0;c<o;c++)this.textures[c]=r.clone(),this.textures[c].isRenderTargetTexture=!0,this.textures[c].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:An,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ho(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zn=class extends Wl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ka=class extends dn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Xl=class extends dn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ai=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Li.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Li.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Li.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,c=r.count;o<c;o++)e.isMesh===!0?e.getVertexPosition(o,Li):Li.fromBufferAttribute(r,o),Li.applyMatrix4(e.matrixWorld),this.expandByPoint(Li);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ll.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ll.copy(n.boundingBox)),ll.applyMatrix4(e.matrixWorld),this.union(ll)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Li),Li.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ia),hl.subVectors(this.max,Ia),_o.subVectors(e.a,Ia),Mo.subVectors(e.b,Ia),bo.subVectors(e.c,Ia),Ks.subVectors(Mo,_o),Zs.subVectors(bo,Mo),_r.subVectors(_o,bo);let t=[0,-Ks.z,Ks.y,0,-Zs.z,Zs.y,0,-_r.z,_r.y,Ks.z,0,-Ks.x,Zs.z,0,-Zs.x,_r.z,0,-_r.x,-Ks.y,Ks.x,0,-Zs.y,Zs.x,0,-_r.y,_r.x,0];return!uf(t,_o,Mo,bo,hl)||(t=[1,0,0,0,1,0,0,0,1],!uf(t,_o,Mo,bo,hl))?!1:(ul.crossVectors(Ks,Zs),t=[ul.x,ul.y,ul.z],uf(t,_o,Mo,bo,hl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Li).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Li).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ys[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ys[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ys[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ys[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ys[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ys[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ys[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ys[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ys),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ys=[new D,new D,new D,new D,new D,new D,new D,new D],Li=new D,ll=new ai,_o=new D,Mo=new D,bo=new D,Ks=new D,Zs=new D,_r=new D,Ia=new D,hl=new D,ul=new D,Mr=new D;function uf(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Mr.fromArray(i,r);let c=s.x*Math.abs(Mr.x)+s.y*Math.abs(Mr.y)+s.z*Math.abs(Mr.z),l=e.dot(Mr),a=t.dot(Mr),h=n.dot(Mr);if(Math.max(-Math.max(l,a,h),Math.min(l,a,h))>c)return!1}return!0}var Yx=new ai,Pa=new D,ff=new D,Fn=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Yx.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Pa.subVectors(e,this.center);let t=Pa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Pa,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ff.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Pa.copy(e.center).add(ff)),this.expandByPoint(Pa.copy(e.center).sub(ff))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},vs=new D,df=new D,fl=new D,js=new D,pf=new D,dl=new D,mf=new D,Pr=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=vs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vs.copy(this.origin).addScaledVector(this.direction,t),vs.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){df.copy(e).add(t).multiplyScalar(.5),fl.copy(t).sub(e).normalize(),js.copy(this.origin).sub(df);let r=e.distanceTo(t)*.5,o=-this.direction.dot(fl),c=js.dot(this.direction),l=-js.dot(fl),a=js.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*l-c,f=o*c-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*c)+f*(o*u+f+2*l)+a}else f=r,u=Math.max(0,-(o*f+c)),d=-u*u+f*(f+2*l)+a;else f=-r,u=Math.max(0,-(o*f+c)),d=-u*u+f*(f+2*l)+a;else f<=-p?(u=Math.max(0,-(-o*r+c)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+a):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+a):(u=Math.max(0,-(o*r+c)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+a);else f=o>0?-r:r,u=Math.max(0,-(o*f+c)),d=-u*u+f*(f+2*l)+a;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(df).addScaledVector(fl,f),d}intersectSphere(e,t){vs.subVectors(e.center,this.origin);let n=vs.dot(this.direction),s=vs.dot(vs)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),c=n-o,l=n+o;return l<0?null:c<0?this.at(l,t):this.at(c,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,c,l,a=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return a>=0?(n=(e.min.x-f.x)*a,s=(e.max.x-f.x)*a):(n=(e.max.x-f.x)*a,s=(e.min.x-f.x)*a),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(c=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(c=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||c>s)||((c>n||n!==n)&&(n=c),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,vs)!==null}intersectTriangle(e,t,n,s,r){pf.subVectors(t,e),dl.subVectors(n,e),mf.crossVectors(pf,dl);let o=this.direction.dot(mf),c;if(o>0){if(s)return null;c=1}else if(o<0)c=-1,o=-o;else return null;js.subVectors(this.origin,e);let l=c*this.direction.dot(dl.crossVectors(js,dl));if(l<0)return null;let a=c*this.direction.dot(pf.cross(js));if(a<0||l+a>o)return null;let h=-c*js.dot(mf);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ot=class i{constructor(e,t,n,s,r,o,c,l,a,h,u,f,d,p,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,c,l,a,h,u,f,d,p,x,g)}set(e,t,n,s,r,o,c,l,a,h,u,f,d,p,x,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=c,m[13]=l,m[2]=a,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/So.setFromMatrixColumn(e,0).length(),r=1/So.setFromMatrixColumn(e,1).length(),o=1/So.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),c=Math.sin(n),l=Math.cos(s),a=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,p=c*h,x=c*u;t[0]=l*h,t[4]=-l*u,t[8]=a,t[1]=d+p*a,t[5]=f-x*a,t[9]=-c*l,t[2]=x-f*a,t[6]=p+d*a,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,p=a*h,x=a*u;t[0]=f+x*c,t[4]=p*c-d,t[8]=o*a,t[1]=o*u,t[5]=o*h,t[9]=-c,t[2]=d*c-p,t[6]=x+f*c,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,p=a*h,x=a*u;t[0]=f-x*c,t[4]=-o*u,t[8]=p+d*c,t[1]=d+p*c,t[5]=o*h,t[9]=x-f*c,t[2]=-o*a,t[6]=c,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,p=c*h,x=c*u;t[0]=l*h,t[4]=p*a-d,t[8]=f*a+x,t[1]=l*u,t[5]=x*a+f,t[9]=d*a-p,t[2]=-a,t[6]=c*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*a,p=c*l,x=c*a;t[0]=l*h,t[4]=x-f*u,t[8]=p*u+d,t[1]=u,t[5]=o*h,t[9]=-c*h,t[2]=-a*h,t[6]=d*u+p,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*l,d=o*a,p=c*l,x=c*a;t[0]=l*h,t[4]=-u,t[8]=a*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-p,t[2]=p*u-d,t[6]=c*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Kx,e,Zx)}lookAt(e,t,n){let s=this.elements;return si.subVectors(e,t),si.lengthSq()===0&&(si.z=1),si.normalize(),Js.crossVectors(n,si),Js.lengthSq()===0&&(Math.abs(n.z)===1?si.x+=1e-4:si.z+=1e-4,si.normalize(),Js.crossVectors(n,si)),Js.normalize(),pl.crossVectors(si,Js),s[0]=Js.x,s[4]=pl.x,s[8]=si.x,s[1]=Js.y,s[5]=pl.y,s[9]=si.y,s[2]=Js.z,s[6]=pl.z,s[10]=si.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],c=n[4],l=n[8],a=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],x=n[6],g=n[10],m=n[14],_=n[3],v=n[7],y=n[11],b=n[15],T=s[0],A=s[4],w=s[8],S=s[12],M=s[1],C=s[5],O=s[9],B=s[13],V=s[2],X=s[6],F=s[10],H=s[14],k=s[3],$=s[7],K=s[11],se=s[15];return r[0]=o*T+c*M+l*V+a*k,r[4]=o*A+c*C+l*X+a*$,r[8]=o*w+c*O+l*F+a*K,r[12]=o*S+c*B+l*H+a*se,r[1]=h*T+u*M+f*V+d*k,r[5]=h*A+u*C+f*X+d*$,r[9]=h*w+u*O+f*F+d*K,r[13]=h*S+u*B+f*H+d*se,r[2]=p*T+x*M+g*V+m*k,r[6]=p*A+x*C+g*X+m*$,r[10]=p*w+x*O+g*F+m*K,r[14]=p*S+x*B+g*H+m*se,r[3]=_*T+v*M+y*V+b*k,r[7]=_*A+v*C+y*X+b*$,r[11]=_*w+v*O+y*F+b*K,r[15]=_*S+v*B+y*H+b*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],c=e[5],l=e[9],a=e[13],h=e[2],u=e[6],f=e[10],d=e[14],p=e[3],x=e[7],g=e[11],m=e[15];return p*(+r*l*u-s*a*u-r*c*f+n*a*f+s*c*d-n*l*d)+x*(+t*l*d-t*a*f+r*o*f-s*o*d+s*a*h-r*l*h)+g*(+t*a*u-t*c*d-r*o*u+n*o*d+r*c*h-n*a*h)+m*(-s*c*h-t*l*u+t*c*f+s*o*u-n*o*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],c=e[5],l=e[6],a=e[7],h=e[8],u=e[9],f=e[10],d=e[11],p=e[12],x=e[13],g=e[14],m=e[15],_=u*g*a-x*f*a+x*l*d-c*g*d-u*l*m+c*f*m,v=p*f*a-h*g*a-p*l*d+o*g*d+h*l*m-o*f*m,y=h*x*a-p*u*a+p*c*d-o*x*d-h*c*m+o*u*m,b=p*u*l-h*x*l-p*c*f+o*x*f+h*c*g-o*u*g,T=t*_+n*v+s*y+r*b;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/T;return e[0]=_*A,e[1]=(x*f*r-u*g*r-x*s*d+n*g*d+u*s*m-n*f*m)*A,e[2]=(c*g*r-x*l*r+x*s*a-n*g*a-c*s*m+n*l*m)*A,e[3]=(u*l*r-c*f*r-u*s*a+n*f*a+c*s*d-n*l*d)*A,e[4]=v*A,e[5]=(h*g*r-p*f*r+p*s*d-t*g*d-h*s*m+t*f*m)*A,e[6]=(p*l*r-o*g*r-p*s*a+t*g*a+o*s*m-t*l*m)*A,e[7]=(o*f*r-h*l*r+h*s*a-t*f*a-o*s*d+t*l*d)*A,e[8]=y*A,e[9]=(p*u*r-h*x*r-p*n*d+t*x*d+h*n*m-t*u*m)*A,e[10]=(o*x*r-p*c*r+p*n*a-t*x*a-o*n*m+t*c*m)*A,e[11]=(h*c*r-o*u*r-h*n*a+t*u*a+o*n*d-t*c*d)*A,e[12]=b*A,e[13]=(h*x*s-p*u*s+p*n*f-t*x*f-h*n*g+t*u*g)*A,e[14]=(p*c*s-o*x*s-p*n*l+t*x*l+o*n*g-t*c*g)*A,e[15]=(o*u*s-h*c*s+h*n*l-t*u*l-o*n*f+t*c*f)*A,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,c=e.y,l=e.z,a=r*o,h=r*c;return this.set(a*o+n,a*c-s*l,a*l+s*c,0,a*c+s*l,h*c+n,h*l-s*o,0,a*l-s*c,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,c=t._z,l=t._w,a=r+r,h=o+o,u=c+c,f=r*a,d=r*h,p=r*u,x=o*h,g=o*u,m=c*u,_=l*a,v=l*h,y=l*u,b=n.x,T=n.y,A=n.z;return s[0]=(1-(x+m))*b,s[1]=(d+y)*b,s[2]=(p-v)*b,s[3]=0,s[4]=(d-y)*T,s[5]=(1-(f+m))*T,s[6]=(g+_)*T,s[7]=0,s[8]=(p+v)*A,s[9]=(g-_)*A,s[10]=(1-(f+x))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=So.set(s[0],s[1],s[2]).length(),o=So.set(s[4],s[5],s[6]).length(),c=So.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Di.copy(this);let a=1/r,h=1/o,u=1/c;return Di.elements[0]*=a,Di.elements[1]*=a,Di.elements[2]*=a,Di.elements[4]*=h,Di.elements[5]*=h,Di.elements[6]*=h,Di.elements[8]*=u,Di.elements[9]*=u,Di.elements[10]*=u,t.setFromRotationMatrix(Di),n.x=r,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,o,c=Oi,l=!1){let a=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(c===Oi)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(c===Ya)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return a[0]=h,a[4]=0,a[8]=f,a[12]=0,a[1]=0,a[5]=u,a[9]=d,a[13]=0,a[2]=0,a[6]=0,a[10]=p,a[14]=x,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(e,t,n,s,r,o,c=Oi,l=!1){let a=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(c===Oi)p=-2/(o-r),x=-(o+r)/(o-r);else if(c===Ya)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return a[0]=h,a[4]=0,a[8]=0,a[12]=f,a[1]=0,a[5]=u,a[9]=0,a[13]=d,a[2]=0,a[6]=0,a[10]=p,a[14]=x,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},So=new D,Di=new ot,Kx=new D(0,0,0),Zx=new D(1,1,1),Js=new D,pl=new D,si=new D,sm=new ot,rm=new Ct,jn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],c=s[8],l=s[1],a=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(xt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,a),this._z=0);break;case"YXZ":this._x=Math.asin(-xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(c,d),this._z=Math.atan2(l,a)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(xt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,a)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-xt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,a));break;case"YZX":this._z=Math.asin(xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,a),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(c,d));break;case"XZY":this._z=Math.asin(-xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,a),this._y=Math.atan2(c,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return sm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(sm,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return rm.setFromEuler(this),this.setFromQuaternion(rm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};jn.DEFAULT_ORDER="XYZ";var Za=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},jx=0,om=new D,wo=new Ct,_s=new ot,ml=new D,La=new D,Jx=new D,$x=new Ct,am=new D(1,0,0),cm=new D(0,1,0),lm=new D(0,0,1),hm={type:"added"},Qx={type:"removed"},To={type:"childadded",child:null},gf={type:"childremoved",child:null},Ut=class i extends Ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jx++}),this.uuid=bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new jn,n=new Ct,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ot},normalMatrix:{value:new mt}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Za,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wo.setFromAxisAngle(e,t),this.quaternion.multiply(wo),this}rotateOnWorldAxis(e,t){return wo.setFromAxisAngle(e,t),this.quaternion.premultiply(wo),this}rotateX(e){return this.rotateOnAxis(am,e)}rotateY(e){return this.rotateOnAxis(cm,e)}rotateZ(e){return this.rotateOnAxis(lm,e)}translateOnAxis(e,t){return om.copy(e).applyQuaternion(this.quaternion),this.position.add(om.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(am,e)}translateY(e){return this.translateOnAxis(cm,e)}translateZ(e){return this.translateOnAxis(lm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_s.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ml.copy(e):ml.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),La.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_s.lookAt(La,ml,this.up):_s.lookAt(ml,La,this.up),this.quaternion.setFromRotationMatrix(_s),s&&(_s.extractRotation(s.matrixWorld),wo.setFromRotationMatrix(_s),this.quaternion.premultiply(wo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(hm),To.child=e,this.dispatchEvent(To),To.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Qx),gf.child=e,this.dispatchEvent(gf),gf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_s.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_s.multiply(e.parent.matrixWorld)),e.applyMatrix4(_s),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(hm),To.child=e,this.dispatchEvent(To),To.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(La,e,Jx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(La,$x,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(c=>({...c})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(c,l){return c[l.uuid]===void 0&&(c[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let l=c.shapes;if(Array.isArray(l))for(let a=0,h=l.length;a<h;a++){let u=l[a];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let l=0,a=this.material.length;l<a;l++)c.push(r(e.materials,this.material[l]));s.material=c}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let c=0;c<this.children.length;c++)s.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let c=0;c<this.animations.length;c++){let l=this.animations[c];s.animations.push(r(e.animations,l))}}if(t){let c=o(e.geometries),l=o(e.materials),a=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);c.length>0&&(n.geometries=c),l.length>0&&(n.materials=l),a.length>0&&(n.textures=a),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(c){let l=[];for(let a in c){let h=c[a];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Ut.DEFAULT_UP=new D(0,1,0);Ut.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ni=new D,Ms=new D,xf=new D,bs=new D,Ao=new D,Eo=new D,um=new D,yf=new D,vf=new D,_f=new D,Mf=new ht,bf=new ht,Sf=new ht,Fi=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ni.subVectors(e,t),s.cross(Ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ni.subVectors(s,t),Ms.subVectors(n,t),xf.subVectors(e,t);let o=Ni.dot(Ni),c=Ni.dot(Ms),l=Ni.dot(xf),a=Ms.dot(Ms),h=Ms.dot(xf),u=o*a-c*c;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(a*l-c*h)*f,p=(o*h-c*l)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,bs)===null?!1:bs.x>=0&&bs.y>=0&&bs.x+bs.y<=1}static getInterpolation(e,t,n,s,r,o,c,l){return this.getBarycoord(e,t,n,s,bs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,bs.x),l.addScaledVector(o,bs.y),l.addScaledVector(c,bs.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Mf.setScalar(0),bf.setScalar(0),Sf.setScalar(0),Mf.fromBufferAttribute(e,t),bf.fromBufferAttribute(e,n),Sf.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Mf,r.x),o.addScaledVector(bf,r.y),o.addScaledVector(Sf,r.z),o}static isFrontFacing(e,t,n,s){return Ni.subVectors(n,t),Ms.subVectors(e,t),Ni.cross(Ms).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ni.subVectors(this.c,this.b),Ms.subVectors(this.a,this.b),Ni.cross(Ms).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,c;Ao.subVectors(s,n),Eo.subVectors(r,n),yf.subVectors(e,n);let l=Ao.dot(yf),a=Eo.dot(yf);if(l<=0&&a<=0)return t.copy(n);vf.subVectors(e,s);let h=Ao.dot(vf),u=Eo.dot(vf);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*a;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Ao,o);_f.subVectors(e,r);let d=Ao.dot(_f),p=Eo.dot(_f);if(p>=0&&d<=p)return t.copy(r);let x=d*a-l*p;if(x<=0&&a>=0&&p<=0)return c=a/(a-p),t.copy(n).addScaledVector(Eo,c);let g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return um.subVectors(r,s),c=(u-h)/(u-h+(d-p)),t.copy(s).addScaledVector(um,c);let m=1/(g+x+f);return o=x*m,c=f*m,t.copy(n).addScaledVector(Ao,o).addScaledVector(Eo,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},P0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$s={h:0,s:0,l:0},gl={h:0,s:0,l:0};function wf(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var We=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,St.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=St.workingColorSpace){return this.r=e,this.g=t,this.b=n,St.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=St.workingColorSpace){if(e=dd(e,1),t=xt(t,0,1),n=xt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=wf(o,r,e+1/3),this.g=wf(o,r,e),this.b=wf(o,r,e-1/3)}return St.colorSpaceToWorking(this,s),this}setStyle(e,t=Xt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],c=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xt){let n=P0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ws(e.r),this.g=ws(e.g),this.b=ws(e.b),this}copyLinearToSRGB(e){return this.r=Oo(e.r),this.g=Oo(e.g),this.b=Oo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xt){return St.workingToColorSpace(Un.copy(this),e),Math.round(xt(Un.r*255,0,255))*65536+Math.round(xt(Un.g*255,0,255))*256+Math.round(xt(Un.b*255,0,255))}getHexString(e=Xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=St.workingColorSpace){St.workingToColorSpace(Un.copy(this),t);let n=Un.r,s=Un.g,r=Un.b,o=Math.max(n,s,r),c=Math.min(n,s,r),l,a,h=(c+o)/2;if(c===o)l=0,a=0;else{let u=o-c;switch(a=h<=.5?u/(o+c):u/(2-o-c),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=a,e.l=h,e}getRGB(e,t=St.workingColorSpace){return St.workingToColorSpace(Un.copy(this),t),e.r=Un.r,e.g=Un.g,e.b=Un.b,e}getStyle(e=Xt){St.workingToColorSpace(Un.copy(this),e);let t=Un.r,n=Un.g,s=Un.b;return e!==Xt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL($s),this.setHSL($s.h+e,$s.s+t,$s.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL($s),e.getHSL(gl);let n=Ga($s.h,gl.h,t),s=Ga($s.s,gl.s,t),r=Ga($s.l,gl.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Un=new We;We.NAMES=P0;var ey=0,On=class extends Ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ey++}),this.uuid=bi(),this.name="",this.type="Material",this.blending=Ar,this.side=Mn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zl,this.blendDst=Vl,this.blendEquation=er,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=Er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wr,this.stencilZFail=wr,this.stencilZPass=wr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ar&&(n.blending=this.blending),this.side!==Mn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==zl&&(n.blendSrc=this.blendSrc),this.blendDst!==Vl&&(n.blendDst=this.blendDst),this.blendEquation!==er&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Er&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Hf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==wr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==wr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==wr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let c in r){let l=r[c];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Pt=class extends On{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=yh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var hn=new D,xl=new _e,ty=0,Tt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ty++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Hl,this.updateRanges=[],this.gpuType=wi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)xl.fromBufferAttribute(this,t),xl.applyMatrix3(e),this.setXY(t,xl.x,xl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix3(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix4(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyNormalMatrix(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.transformDirection(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ui(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Dt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ui(t,this.array)),t}setX(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ui(t,this.array)),t}setY(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ui(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ui(t,this.array)),t}setW(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array),s=Dt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array),s=Dt(s,this.array),r=Dt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Hl&&(e.usage=this.usage),e}};var Lr=class extends Tt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ja=class extends Tt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ft=class extends Tt{constructor(e,t,n){super(new Float32Array(e),t,n)}},ny=0,_i=new ot,Tf=new Ut,Ro=new D,ri=new ai,Da=new ai,_n=new D,Lt=class i extends Ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ny++}),this.uuid=bi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(pd(e)?ja:Lr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new mt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return _i.makeRotationFromQuaternion(e),this.applyMatrix4(_i),this}rotateX(e){return _i.makeRotationX(e),this.applyMatrix4(_i),this}rotateY(e){return _i.makeRotationY(e),this.applyMatrix4(_i),this}rotateZ(e){return _i.makeRotationZ(e),this.applyMatrix4(_i),this}translate(e,t,n){return _i.makeTranslation(e,t,n),this.applyMatrix4(_i),this}scale(e,t,n){return _i.makeScale(e,t,n),this.applyMatrix4(_i),this}lookAt(e){return Tf.lookAt(e),Tf.updateMatrix(),this.applyMatrix4(Tf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ro).negate(),this.translate(Ro.x,Ro.y,Ro.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ft(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ri.setFromBufferAttribute(r),this.morphTargetsRelative?(_n.addVectors(this.boundingBox.min,ri.min),this.boundingBox.expandByPoint(_n),_n.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(_n)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(ri.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let c=t[r];Da.setFromBufferAttribute(c),this.morphTargetsRelative?(_n.addVectors(ri.min,Da.min),ri.expandByPoint(_n),_n.addVectors(ri.max,Da.max),ri.expandByPoint(_n)):(ri.expandByPoint(Da.min),ri.expandByPoint(Da.max))}ri.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)_n.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(_n));if(t)for(let r=0,o=t.length;r<o;r++){let c=t[r],l=this.morphTargetsRelative;for(let a=0,h=c.count;a<h;a++)_n.fromBufferAttribute(c,a),l&&(Ro.fromBufferAttribute(e,a),_n.add(Ro)),s=Math.max(s,n.distanceToSquared(_n))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Tt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),c=[],l=[];for(let w=0;w<n.count;w++)c[w]=new D,l[w]=new D;let a=new D,h=new D,u=new D,f=new _e,d=new _e,p=new _e,x=new D,g=new D;function m(w,S,M){a.fromBufferAttribute(n,w),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,M),f.fromBufferAttribute(r,w),d.fromBufferAttribute(r,S),p.fromBufferAttribute(r,M),h.sub(a),u.sub(a),d.sub(f),p.sub(f);let C=1/(d.x*p.y-p.x*d.y);isFinite(C)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(C),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(C),c[w].add(x),c[S].add(x),c[M].add(x),l[w].add(g),l[S].add(g),l[M].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let w=0,S=_.length;w<S;++w){let M=_[w],C=M.start,O=M.count;for(let B=C,V=C+O;B<V;B+=3)m(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let v=new D,y=new D,b=new D,T=new D;function A(w){b.fromBufferAttribute(s,w),T.copy(b);let S=c[w];v.copy(S),v.sub(b.multiplyScalar(b.dot(S))).normalize(),y.crossVectors(T,S);let C=y.dot(l[w])<0?-1:1;o.setXYZW(w,v.x,v.y,v.z,C)}for(let w=0,S=_.length;w<S;++w){let M=_[w],C=M.start,O=M.count;for(let B=C,V=C+O;B<V;B+=3)A(e.getX(B+0)),A(e.getX(B+1)),A(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Tt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new D,r=new D,o=new D,c=new D,l=new D,a=new D,h=new D,u=new D;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),c.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),a.fromBufferAttribute(n,g),c.add(h),l.add(h),a.add(h),n.setXYZ(p,c.x,c.y,c.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,a.x,a.y,a.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)_n.fromBufferAttribute(e,t),_n.normalize(),e.setXYZ(t,_n.x,_n.y,_n.z)}toNonIndexed(){function e(c,l){let a=c.array,h=c.itemSize,u=c.normalized,f=new a.constructor(l.length*h),d=0,p=0;for(let x=0,g=l.length;x<g;x++){c.isInterleavedBufferAttribute?d=l[x]*c.data.stride+c.offset:d=l[x]*h;for(let m=0;m<h;m++)f[p++]=a[d++]}return new Tt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let c in s){let l=s[c],a=e(l,n);t.setAttribute(c,a)}let r=this.morphAttributes;for(let c in r){let l=[],a=r[c];for(let h=0,u=a.length;h<u;h++){let f=a[h],d=e(f,n);l.push(d)}t.morphAttributes[c]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let c=0,l=o.length;c<l;c++){let a=o[c];t.addGroup(a.start,a.count,a.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let a in l)l[a]!==void 0&&(e[a]=l[a]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let a=n[l];e.data.attributes[l]=a.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let a=this.morphAttributes[l],h=[];for(let u=0,f=a.length;u<f;u++){let d=a[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let c=this.boundingSphere;return c!==null&&(e.data.boundingSphere=c.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let a in s){let h=s[a];this.setAttribute(a,h.clone(t))}let r=e.morphAttributes;for(let a in r){let h=[],u=r[a];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[a]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let a=0,h=o.length;a<h;a++){let u=o[a];this.addGroup(u.start,u.count,u.materialIndex)}let c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},fm=new ot,br=new Pr,yl=new Fn,dm=new D,vl=new D,_l=new D,Ml=new D,Af=new D,bl=new D,pm=new D,Sl=new D,dt=class extends Ut{constructor(e=new Lt,t=new Pt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let c=this.morphTargetInfluences;if(r&&c){bl.set(0,0,0);for(let l=0,a=r.length;l<a;l++){let h=c[l],u=r[l];h!==0&&(Af.fromBufferAttribute(u,e),o?bl.addScaledVector(Af,h):bl.addScaledVector(Af.sub(t),h))}t.add(bl)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),yl.copy(n.boundingSphere),yl.applyMatrix4(r),br.copy(e.ray).recast(e.near),!(yl.containsPoint(br.origin)===!1&&(br.intersectSphere(yl,dm)===null||br.origin.distanceToSquared(dm)>(e.far-e.near)**2))&&(fm.copy(r).invert(),br.copy(e.ray).applyMatrix4(fm),!(n.boundingBox!==null&&br.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,br)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,c=r.index,l=r.attributes.position,a=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(c!==null)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=o[g.materialIndex],_=Math.max(g.start,d.start),v=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let y=_,b=v;y<b;y+=3){let T=c.getX(y),A=c.getX(y+1),w=c.getX(y+2);s=wl(this,m,e,n,a,h,u,T,A,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let _=c.getX(g),v=c.getX(g+1),y=c.getX(g+2);s=wl(this,o,e,n,a,h,u,_,v,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=o[g.materialIndex],_=Math.max(g.start,d.start),v=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let y=_,b=v;y<b;y+=3){let T=y,A=y+1,w=y+2;s=wl(this,m,e,n,a,h,u,T,A,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let _=g,v=g+1,y=g+2;s=wl(this,o,e,n,a,h,u,_,v,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function iy(i,e,t,n,s,r,o,c){let l;if(e.side===Cn?l=n.intersectTriangle(o,r,s,!0,c):l=n.intersectTriangle(s,r,o,e.side===Mn,c),l===null)return null;Sl.copy(c),Sl.applyMatrix4(i.matrixWorld);let a=t.ray.origin.distanceTo(Sl);return a<t.near||a>t.far?null:{distance:a,point:Sl.clone(),object:i}}function wl(i,e,t,n,s,r,o,c,l,a){i.getVertexPosition(c,vl),i.getVertexPosition(l,_l),i.getVertexPosition(a,Ml);let h=iy(i,e,t,n,vl,_l,Ml,pm);if(h){let u=new D;Fi.getBarycoord(pm,vl,_l,Ml,u),s&&(h.uv=Fi.getInterpolatedAttribute(s,c,l,a,u,new _e)),r&&(h.uv1=Fi.getInterpolatedAttribute(r,c,l,a,u,new _e)),o&&(h.normal=Fi.getInterpolatedAttribute(o,c,l,a,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:c,b:l,c:a,normal:new D,materialIndex:0};Fi.getNormal(vl,_l,Ml,f.normal),h.face=f,h.barycoord=u}return h}var Si=class i extends Lt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let c=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],a=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ft(a,3)),this.setAttribute("normal",new ft(h,3)),this.setAttribute("uv",new ft(u,2));function p(x,g,m,_,v,y,b,T,A,w,S){let M=y/A,C=b/w,O=y/2,B=b/2,V=T/2,X=A+1,F=w+1,H=0,k=0,$=new D;for(let K=0;K<F;K++){let se=K*C-B;for(let Te=0;Te<X;Te++){let De=Te*M-O;$[x]=De*_,$[g]=se*v,$[m]=V,a.push($.x,$.y,$.z),$[x]=0,$[g]=0,$[m]=T>0?1:-1,h.push($.x,$.y,$.z),u.push(Te/A),u.push(1-K/w),H+=1}}for(let K=0;K<w;K++)for(let se=0;se<A;se++){let Te=f+se+X*K,De=f+se+X*(K+1),ye=f+(se+1)+X*(K+1),Ue=f+(se+1)+X*K;l.push(Te,De,Ue),l.push(De,ye,Ue),k+=6}c.addGroup(d,k,S),d+=k,f+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function jr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Bn(i){let e={};for(let t=0;t<i.length;t++){let n=jr(i[t]);for(let s in n)e[s]=n[s]}return e}function sy(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function md(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:St.workingColorSpace}var iu={clone:jr,merge:Bn},ry=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,oy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Rn=class extends On{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ry,this.fragmentShader=oy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=jr(e.uniforms),this.uniformsGroups=sy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ja=class extends Ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=Oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Qs=new D,mm=new _e,gm=new _e,Vt=class extends Ja{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ir*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ha*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ir*2*Math.atan(Math.tan(Ha*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Qs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Qs.x,Qs.y).multiplyScalar(-e/Qs.z),Qs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qs.x,Qs.y).multiplyScalar(-e/Qs.z)}getViewSize(e,t){return this.getViewBounds(e,mm,gm),t.subVectors(gm,mm)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ha*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,a=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/a,s*=o.width/l,n*=o.height/a}let c=this.filmOffset;c!==0&&(r+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Co=-90,Io=1,ql=class extends Ut{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Vt(Co,Io,e,t);s.layers=this.layers,this.add(s);let r=new Vt(Co,Io,e,t);r.layers=this.layers,this.add(r);let o=new Vt(Co,Io,e,t);o.layers=this.layers,this.add(o);let c=new Vt(Co,Io,e,t);c.layers=this.layers,this.add(c);let l=new Vt(Co,Io,e,t);l.layers=this.layers,this.add(l);let a=new Vt(Co,Io,e,t);a.layers=this.layers,this.add(a)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,c,l]=t;for(let a of t)this.remove(a);if(e===Oi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ya)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let a of t)this.add(a),a.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,c,l,a,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,c),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,a),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},$a=class extends dn{constructor(e=[],t=Yr,n,s,r,o,c,l,a,h){super(e,t,n,s,r,o,c,l,a,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Yl=class extends Zn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new $a(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Si(5,5,5),r=new Rn({name:"CubemapFromEquirect",uniforms:jr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Cn,blending:Ls});r.uniforms.tEquirect.value=t;let o=new dt(s,r),c=t.minFilter;return t.minFilter===ki&&(t.minFilter=An),new ql(1,10,this).update(e,o),t.minFilter=c,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},oi=class extends Ut{constructor(){super(),this.isGroup=!0,this.type="Group"}},ay={type:"move"},Go=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new oi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new oi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new oi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,c=this._targetRay,l=this._grip,a=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(a&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),m=this._getHandJoint(a,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=a.joints["index-finger-tip"],u=a.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;a.inputState.pinching&&f>d+p?(a.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!a.inputState.pinching&&f<=d-p&&(a.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));c!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(ay)))}return c!==null&&(c.visible=s!==null),l!==null&&(l.visible=r!==null),a!==null&&(a.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new oi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Qa=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new We(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Dr=class extends Ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Nr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Hl,this.updateRanges=[],this.version=0,this.uuid=bi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Hn=new D,tr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Hn.fromBufferAttribute(this,t),Hn.applyMatrix4(e),this.setXYZ(t,Hn.x,Hn.y,Hn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Hn.fromBufferAttribute(this,t),Hn.applyNormalMatrix(e),this.setXYZ(t,Hn.x,Hn.y,Hn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Hn.fromBufferAttribute(this,t),Hn.transformDirection(e),this.setXYZ(t,Hn.x,Hn.y,Hn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Ui(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Dt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Dt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ui(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ui(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ui(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ui(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array),s=Dt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array),s=Dt(s,this.array),r=Dt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Tt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Wo=class extends On{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Po,Na=new D,Lo=new D,Do=new D,No=new _e,Ua=new _e,L0=new ot,Tl=new D,Fa=new D,Al=new D,xm=new _e,Ef=new _e,ym=new _e,ec=class extends Ut{constructor(e=new Wo){if(super(),this.isSprite=!0,this.type="Sprite",Po===void 0){Po=new Lt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Nr(t,5);Po.setIndex([0,1,2,0,2,3]),Po.setAttribute("position",new tr(n,3,0,!1)),Po.setAttribute("uv",new tr(n,2,3,!1))}this.geometry=Po,this.material=e,this.center=new _e(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Lo.setFromMatrixScale(this.matrixWorld),L0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Do.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Lo.multiplyScalar(-Do.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;El(Tl.set(-.5,-.5,0),Do,o,Lo,s,r),El(Fa.set(.5,-.5,0),Do,o,Lo,s,r),El(Al.set(.5,.5,0),Do,o,Lo,s,r),xm.set(0,0),Ef.set(1,0),ym.set(1,1);let c=e.ray.intersectTriangle(Tl,Fa,Al,!1,Na);if(c===null&&(El(Fa.set(-.5,.5,0),Do,o,Lo,s,r),Ef.set(0,1),c=e.ray.intersectTriangle(Tl,Al,Fa,!1,Na),c===null))return;let l=e.ray.origin.distanceTo(Na);l<e.near||l>e.far||t.push({distance:l,point:Na.clone(),uv:Fi.getInterpolation(Na,Tl,Fa,Al,xm,Ef,ym,new _e),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function El(i,e,t,n,s,r){No.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Ua.x=r*No.x-s*No.y,Ua.y=s*No.x+r*No.y):Ua.copy(No),i.copy(e),i.x+=Ua.x,i.y+=Ua.y,i.applyMatrix4(L0)}var vm=new D,_m=new ht,Mm=new ht,cy=new D,bm=new ot,Rl=new D,Rf=new Fn,Sm=new ot,Cf=new Pr,Ur=class extends dt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Bf,this.bindMatrix=new ot,this.bindMatrixInverse=new ot,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ai),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Rl),this.boundingBox.expandByPoint(Rl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Fn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Rl),this.boundingSphere.expandByPoint(Rl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rf.copy(this.boundingSphere),Rf.applyMatrix4(s),e.ray.intersectsSphere(Rf)!==!1&&(Sm.copy(s).invert(),Cf.copy(e.ray).applyMatrix4(Sm),!(this.boundingBox!==null&&Cf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Cf)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ht,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Bf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===x0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;_m.fromBufferAttribute(s.attributes.skinIndex,e),Mm.fromBufferAttribute(s.attributes.skinWeight,e),vm.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Mm.getComponent(r);if(o!==0){let c=_m.getComponent(r);bm.multiplyMatrices(n.bones[c].matrixWorld,n.boneInverses[c]),t.addScaledVector(cy.copy(vm).applyMatrix4(bm),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Xo=class extends Ut{constructor(){super(),this.isBone=!0,this.type="Bone"}},Fr=class extends dn{constructor(e=null,t=1,n=1,s,r,o,c,l,a=Tn,h=Tn,u,f){super(null,o,c,l,a,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},wm=new ot,ly=new ot,tc=class i{constructor(e=[],t=[]){this.uuid=bi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ot)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ot;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let c=e[r]?e[r].matrixWorld:ly;wm.multiplyMatrices(c,t[r]),wm.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Fr(t,e,e,ui,wi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Xo),this.bones.push(o),this.boneInverses.push(new ot().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let c=n[s];e.boneInverses.push(c.toArray())}return e}},is=class extends Tt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Uo=new ot,Tm=new ot,Cl=[],Am=new ai,hy=new ot,Oa=new dt,Ba=new Fn,As=class extends dt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new is(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,hy)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ai),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Uo),Am.copy(e.boundingBox).applyMatrix4(Uo),this.boundingBox.union(Am)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Uo),Ba.copy(e.boundingSphere).applyMatrix4(Uo),this.boundingSphere.union(Ba)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let c=0;c<n.length;c++)n[c]=s[o+c]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Oa.geometry=this.geometry,Oa.material=this.material,Oa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ba.copy(this.boundingSphere),Ba.applyMatrix4(n),e.ray.intersectsSphere(Ba)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Uo),Tm.multiplyMatrices(n,Uo),Oa.matrixWorld=Tm,Oa.raycast(e,Cl);for(let o=0,c=Cl.length;o<c;o++){let l=Cl[o];l.instanceId=r,l.object=this,t.push(l)}Cl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new is(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Fr(new Float32Array(s*this.count),s,this.count,ta,wi));let r=this.morphTexture.source.data.data,o=0;for(let a=0;a<n.length;a++)o+=n[a];let c=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=c,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},If=new D,uy=new D,fy=new mt,Mi=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=If.subVectors(n,t).cross(uy.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(If),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||fy.getNormalMatrix(e),s=this.coplanarPoint(If).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Sr=new Fn,dy=new _e(.5,.5),Il=new D,nr=class{constructor(e=new Mi,t=new Mi,n=new Mi,s=new Mi,r=new Mi,o=new Mi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(n),c[3].copy(s),c[4].copy(r),c[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Oi,n=!1){let s=this.planes,r=e.elements,o=r[0],c=r[1],l=r[2],a=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],x=r[9],g=r[10],m=r[11],_=r[12],v=r[13],y=r[14],b=r[15];if(s[0].setComponents(a-o,d-h,m-p,b-_).normalize(),s[1].setComponents(a+o,d+h,m+p,b+_).normalize(),s[2].setComponents(a+c,d+u,m+x,b+v).normalize(),s[3].setComponents(a-c,d-u,m-x,b-v).normalize(),n)s[4].setComponents(l,f,g,y).normalize(),s[5].setComponents(a-l,d-f,m-g,b-y).normalize();else if(s[4].setComponents(a-l,d-f,m-g,b-y).normalize(),t===Oi)s[5].setComponents(a+l,d+f,m+g,b+y).normalize();else if(t===Ya)s[5].setComponents(l,f,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Sr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Sr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Sr)}intersectsSprite(e){Sr.center.set(0,0,0);let t=dy.distanceTo(e.center);return Sr.radius=.7071067811865476+t,Sr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Sr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Il.x=s.normal.x>0?e.max.x:e.min.x,Il.y=s.normal.y>0?e.max.y:e.min.y,Il.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Il)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var qo=class extends On{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new We(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Kl=new D,Zl=new D,Em=new ot,ka=new Pr,Pl=new Fn,Pf=new D,Rm=new D,Or=class extends Ut{constructor(e=new Lt,t=new qo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Kl.fromBufferAttribute(t,s-1),Zl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Kl.distanceTo(Zl);e.setAttribute("lineDistance",new ft(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Pl.copy(n.boundingSphere),Pl.applyMatrix4(s),Pl.radius+=r,e.ray.intersectsSphere(Pl)===!1)return;Em.copy(s).invert(),ka.copy(e.ray).applyMatrix4(Em);let c=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=c*c,a=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=d,g=p-1;x<g;x+=a){let m=h.getX(x),_=h.getX(x+1),v=Ll(this,e,ka,l,m,_,x);v&&t.push(v)}if(this.isLineLoop){let x=h.getX(p-1),g=h.getX(d),m=Ll(this,e,ka,l,x,g,p-1);m&&t.push(m)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let x=d,g=p-1;x<g;x+=a){let m=Ll(this,e,ka,l,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){let x=Ll(this,e,ka,l,p-1,d,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}};function Ll(i,e,t,n,s,r,o){let c=i.geometry.attributes.position;if(Kl.fromBufferAttribute(c,s),Zl.fromBufferAttribute(c,r),t.distanceSqToSegment(Kl,Zl,Pf,Rm)>n)return;Pf.applyMatrix4(i.matrixWorld);let a=e.ray.origin.distanceTo(Pf);if(!(a<e.near||a>e.far))return{distance:a,point:Rm.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Cm=new D,Im=new D,nc=class extends Or{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Cm.fromBufferAttribute(t,s),Im.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Cm.distanceTo(Im);e.setAttribute("lineDistance",new ft(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ic=class extends Or{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ir=class extends On{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Pm=new ot,Gf=new Pr,Dl=new Fn,Nl=new D,Br=class extends Ut{constructor(e=new Lt,t=new ir){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Dl.copy(n.boundingSphere),Dl.applyMatrix4(s),Dl.radius+=r,e.ray.intersectsSphere(Dl)===!1)return;Pm.copy(s).invert(),Gf.copy(e.ray).applyMatrix4(Pm);let c=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=c*c,a=n.index,u=n.attributes.position;if(a!==null){let f=Math.max(0,o.start),d=Math.min(a.count,o.start+o.count);for(let p=f,x=d;p<x;p++){let g=a.getX(p);Nl.fromBufferAttribute(u,g),Lm(Nl,g,l,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,x=d;p<x;p++)Nl.fromBufferAttribute(u,p),Lm(Nl,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}};function Lm(i,e,t,n,s,r,o){let c=Gf.distanceSqToPoint(i);if(c<t){let l=new D;Gf.closestPointToPoint(i,l),l.applyMatrix4(n);let a=s.ray.origin.distanceTo(l);if(a<s.near||a>s.far)return;r.push({distance:a,distanceToRay:Math.sqrt(c),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var kr=class extends dn{constructor(e,t,n,s,r,o,c,l,a){super(e,t,n,s,r,o,c,l,a),this.isCanvasTexture=!0,this.needsUpdate=!0}},sc=class extends dn{constructor(e,t,n=rr,s,r,o,c=Tn,l=Tn,a,h=ko,u=1){if(h!==ko&&h!==ea)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,c,l,h,n,a),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ho(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},rc=class extends dn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var oc=class i extends Lt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],c=[],l=[],a=new D,h=new _e;o.push(0,0,0),c.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;a.x=e*Math.cos(d),a.y=e*Math.sin(d),o.push(a.x,a.y,a.z),c.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ft(o,3)),this.setAttribute("normal",new ft(c,3)),this.setAttribute("uv",new ft(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ac=class i extends Lt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,c=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:c,thetaLength:l};let a=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,x=[],g=n/2,m=0;_(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new ft(u,3)),this.setAttribute("normal",new ft(f,3)),this.setAttribute("uv",new ft(d,2));function _(){let y=new D,b=new D,T=0,A=(t-e)/n;for(let w=0;w<=r;w++){let S=[],M=w/r,C=M*(t-e)+e;for(let O=0;O<=s;O++){let B=O/s,V=B*l+c,X=Math.sin(V),F=Math.cos(V);b.x=C*X,b.y=-M*n+g,b.z=C*F,u.push(b.x,b.y,b.z),y.set(X,A,F).normalize(),f.push(y.x,y.y,y.z),d.push(B,1-M),S.push(p++)}x.push(S)}for(let w=0;w<s;w++)for(let S=0;S<r;S++){let M=x[S][w],C=x[S+1][w],O=x[S+1][w+1],B=x[S][w+1];(e>0||S!==0)&&(h.push(M,C,B),T+=3),(t>0||S!==r-1)&&(h.push(C,O,B),T+=3)}a.addGroup(m,T,0),m+=T}function v(y){let b=p,T=new _e,A=new D,w=0,S=y===!0?e:t,M=y===!0?1:-1;for(let O=1;O<=s;O++)u.push(0,g*M,0),f.push(0,M,0),d.push(.5,.5),p++;let C=p;for(let O=0;O<=s;O++){let V=O/s*l+c,X=Math.cos(V),F=Math.sin(V);A.x=S*F,A.y=g*M,A.z=S*X,u.push(A.x,A.y,A.z),f.push(0,M,0),T.x=X*.5+.5,T.y=F*.5*M+.5,d.push(T.x,T.y),p++}for(let O=0;O<s;O++){let B=b+O,V=C+O;y===!0?h.push(V,V+1,B):h.push(V+1,V,B),w+=3}a.addGroup(m,w,y===!0?1:2),m+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var jl=class i extends Lt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];c(s),a(n),h(),this.setAttribute("position",new ft(r,3)),this.setAttribute("normal",new ft(r.slice(),3)),this.setAttribute("uv",new ft(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function c(_){let v=new D,y=new D,b=new D;for(let T=0;T<t.length;T+=3)d(t[T+0],v),d(t[T+1],y),d(t[T+2],b),l(v,y,b,_)}function l(_,v,y,b){let T=b+1,A=[];for(let w=0;w<=T;w++){A[w]=[];let S=_.clone().lerp(y,w/T),M=v.clone().lerp(y,w/T),C=T-w;for(let O=0;O<=C;O++)O===0&&w===T?A[w][O]=S:A[w][O]=S.clone().lerp(M,O/C)}for(let w=0;w<T;w++)for(let S=0;S<2*(T-w)-1;S++){let M=Math.floor(S/2);S%2===0?(f(A[w][M+1]),f(A[w+1][M]),f(A[w][M])):(f(A[w][M+1]),f(A[w+1][M+1]),f(A[w+1][M]))}}function a(_){let v=new D;for(let y=0;y<r.length;y+=3)v.x=r[y+0],v.y=r[y+1],v.z=r[y+2],v.normalize().multiplyScalar(_),r[y+0]=v.x,r[y+1]=v.y,r[y+2]=v.z}function h(){let _=new D;for(let v=0;v<r.length;v+=3){_.x=r[v+0],_.y=r[v+1],_.z=r[v+2];let y=g(_)/2/Math.PI+.5,b=m(_)/Math.PI+.5;o.push(y,1-b)}p(),u()}function u(){for(let _=0;_<o.length;_+=6){let v=o[_+0],y=o[_+2],b=o[_+4],T=Math.max(v,y,b),A=Math.min(v,y,b);T>.9&&A<.1&&(v<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),b<.2&&(o[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,v){let y=_*3;v.x=e[y+0],v.y=e[y+1],v.z=e[y+2]}function p(){let _=new D,v=new D,y=new D,b=new D,T=new _e,A=new _e,w=new _e;for(let S=0,M=0;S<r.length;S+=9,M+=6){_.set(r[S+0],r[S+1],r[S+2]),v.set(r[S+3],r[S+4],r[S+5]),y.set(r[S+6],r[S+7],r[S+8]),T.set(o[M+0],o[M+1]),A.set(o[M+2],o[M+3]),w.set(o[M+4],o[M+5]),b.copy(_).add(v).add(y).divideScalar(3);let C=g(b);x(T,M+0,_,C),x(A,M+2,v,C),x(w,M+4,y,C)}}function x(_,v,y,b){b<0&&_.x===1&&(o[v]=_.x-1),y.x===0&&y.z===0&&(o[v]=b/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var ci=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let c=0,l=r-1,a;for(;c<=l;)if(s=Math.floor(c+(l-c)/2),a=n[s]-o,a<0)c=s+1;else if(a>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),c=this.getPoint(r),l=t||(o.isVector2?new _e:new D);return l.copy(c).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new D,s=[],r=[],o=[],c=new D,l=new ot;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new D)}r[0]=new D,o[0]=new D;let a=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=a&&(a=h,n.set(1,0,0)),u<=a&&(a=u,n.set(0,1,0)),f<=a&&n.set(0,0,1),c.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],c),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),c.crossVectors(s[d-1],s[d]),c.length()>Number.EPSILON){c.normalize();let p=Math.acos(xt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(c,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(xt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(c.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Yo=class extends ci{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,c=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=c,this.aRotation=l}getPoint(e,t=new _e){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let c=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(c),a=this.aY+this.yRadius*Math.sin(c);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=a-this.aY;l=f*h-d*u+this.aX,a=f*u+d*h+this.aY}return n.set(l,a)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Jl=class extends Yo{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function gd(){let i=0,e=0,t=0,n=0;function s(r,o,c,l){i=r,e=c,t=-3*r+3*o-2*c-l,n=2*r-2*o+c+l}return{initCatmullRom:function(r,o,c,l,a){s(o,c,a*(c-r),a*(l-o))},initNonuniformCatmullRom:function(r,o,c,l,a,h,u){let f=(o-r)/a-(c-r)/(a+h)+(c-o)/h,d=(c-o)/h-(l-o)/(h+u)+(l-c)/u;f*=h,d*=h,s(o,c,f,d)},calc:function(r){let o=r*r,c=o*r;return i+e*r+t*o+n*c}}}var Ul=new D,Lf=new gd,Df=new gd,Nf=new gd,Es=class extends ci{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,c=Math.floor(o),l=o-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/r)+1)*r:l===0&&c===r-1&&(c=r-2,l=1);let a,h;this.closed||c>0?a=s[(c-1)%r]:(Ul.subVectors(s[0],s[1]).add(s[0]),a=Ul);let u=s[c%r],f=s[(c+1)%r];if(this.closed||c+2<r?h=s[(c+2)%r]:(Ul.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ul),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(a.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),Lf.initNonuniformCatmullRom(a.x,u.x,f.x,h.x,p,x,g),Df.initNonuniformCatmullRom(a.y,u.y,f.y,h.y,p,x,g),Nf.initNonuniformCatmullRom(a.z,u.z,f.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(Lf.initCatmullRom(a.x,u.x,f.x,h.x,this.tension),Df.initCatmullRom(a.y,u.y,f.y,h.y,this.tension),Nf.initCatmullRom(a.z,u.z,f.z,h.z,this.tension));return n.set(Lf.calc(l),Df.calc(l),Nf.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Dm(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,c=i*i,l=i*c;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*c+r*i+t}function py(i,e){let t=1-i;return t*t*e}function my(i,e){return 2*(1-i)*i*e}function gy(i,e){return i*i*e}function Wa(i,e,t,n){return py(i,e)+my(i,t)+gy(i,n)}function xy(i,e){let t=1-i;return t*t*t*e}function yy(i,e){let t=1-i;return 3*t*t*i*e}function vy(i,e){return 3*(1-i)*i*i*e}function _y(i,e){return i*i*i*e}function Xa(i,e,t,n,s){return xy(i,e)+yy(i,t)+vy(i,n)+_y(i,s)}var cc=class extends ci{constructor(e=new _e,t=new _e,n=new _e,s=new _e){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new _e){let n=t,s=this.v0,r=this.v1,o=this.v2,c=this.v3;return n.set(Xa(e,s.x,r.x,o.x,c.x),Xa(e,s.y,r.y,o.y,c.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},$l=class extends ci{constructor(e=new D,t=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,o=this.v2,c=this.v3;return n.set(Xa(e,s.x,r.x,o.x,c.x),Xa(e,s.y,r.y,o.y,c.y),Xa(e,s.z,r.z,o.z,c.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},lc=class extends ci{constructor(e=new _e,t=new _e){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new _e){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new _e){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ql=class extends ci{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hc=class extends ci{constructor(e=new _e,t=new _e,n=new _e){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new _e){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Wa(e,s.x,r.x,o.x),Wa(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},uc=class extends ci{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Wa(e,s.x,r.x,o.x),Wa(e,s.y,r.y,o.y),Wa(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fc=class extends ci{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new _e){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),c=r-o,l=s[o===0?o:o-1],a=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Dm(c,l.x,a.x,h.x,u.x),Dm(c,l.y,a.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new _e().fromArray(s))}return this}},eh=Object.freeze({__proto__:null,ArcCurve:Jl,CatmullRomCurve3:Es,CubicBezierCurve:cc,CubicBezierCurve3:$l,EllipseCurve:Yo,LineCurve:lc,LineCurve3:Ql,QuadraticBezierCurve:hc,QuadraticBezierCurve3:uc,SplineCurve:fc}),th=class extends ci{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new eh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,c=this.curves[r],l=c.getLength(),a=l===0?0:1-o/l;return c.getPointAt(a,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],c=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(c);for(let a=0;a<l.length;a++){let h=l[a];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new eh[s.type]().fromJSON(s))}return this}},dc=class extends th{constructor(e){super(),this.type="Path",this.currentPoint=new _e,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new lc(this.currentPoint.clone(),new _e(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new hc(this.currentPoint.clone(),new _e(e,t),new _e(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let c=new cc(this.currentPoint.clone(),new _e(e,t),new _e(n,s),new _e(r,o));return this.curves.push(c),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new fc(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+c,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,c,l){let a=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+a,t+h,n,s,r,o,c,l),this}absellipse(e,t,n,s,r,o,c,l){let a=new Yo(e,t,n,s,r,o,c,l);if(this.curves.length>0){let u=a.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(a);let h=a.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ko=class extends dc{constructor(e){super(e),this.uuid=bi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new dc().fromJSON(s))}return this}};function My(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=D0(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let c,l,a;if(n&&(r=Ay(i,e,r,t)),i.length>80*t){c=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=t;f<s;f+=t){let d=i[f],p=i[f+1];d<c&&(c=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}a=Math.max(h-c,u-l),a=a!==0?32767/a:0}return pc(r,o,t,c,l,a,0),o}function D0(i,e,t,n,s){let r;if(s===Oy(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Nm(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Nm(o/n|0,i[o],i[o+1],r);return r&&Zo(r,r.next)&&(gc(r),r=r.next),r}function zr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Zo(t,t.next)||$t(t.prev,t,t.next)===0)){if(gc(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function pc(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Py(i,n,s,r);let c=i;for(;i.prev!==i.next;){let l=i.prev,a=i.next;if(r?Sy(i,n,s,r):by(i)){e.push(l.i,i.i,a.i),gc(i),i=a.next,c=a.next;continue}if(i=a,i===c){o?o===1?(i=wy(zr(i),e),pc(i,e,t,n,s,r,2)):o===2&&Ty(i,e,t,n,s,r):pc(zr(i),e,t,n,s,r,1);break}}}function by(i){let e=i.prev,t=i,n=i.next;if($t(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,c=e.y,l=t.y,a=n.y,h=Math.min(s,r,o),u=Math.min(c,l,a),f=Math.max(s,r,o),d=Math.max(c,l,a),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Va(s,c,r,l,o,a,p.x,p.y)&&$t(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Sy(i,e,t,n){let s=i.prev,r=i,o=i.next;if($t(s,r,o)>=0)return!1;let c=s.x,l=r.x,a=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(c,l,a),p=Math.min(h,u,f),x=Math.max(c,l,a),g=Math.max(h,u,f),m=Wf(d,p,e,t,n),_=Wf(x,g,e,t,n),v=i.prevZ,y=i.nextZ;for(;v&&v.z>=m&&y&&y.z<=_;){if(v.x>=d&&v.x<=x&&v.y>=p&&v.y<=g&&v!==s&&v!==o&&Va(c,h,l,u,a,f,v.x,v.y)&&$t(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=d&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&Va(c,h,l,u,a,f,y.x,y.y)&&$t(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=m;){if(v.x>=d&&v.x<=x&&v.y>=p&&v.y<=g&&v!==s&&v!==o&&Va(c,h,l,u,a,f,v.x,v.y)&&$t(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=d&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&Va(c,h,l,u,a,f,y.x,y.y)&&$t(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function wy(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Zo(n,s)&&U0(n,t,t.next,s)&&mc(n,s)&&mc(s,n)&&(e.push(n.i,t.i,s.i),gc(t),gc(t.next),t=i=s),t=t.next}while(t!==i);return zr(t)}function Ty(i,e,t,n,s,r){let o=i;do{let c=o.next.next;for(;c!==o.prev;){if(o.i!==c.i&&Ny(o,c)){let l=F0(o,c);o=zr(o,o.next),l=zr(l,l.next),pc(o,e,t,n,s,r,0),pc(l,e,t,n,s,r,0);return}c=c.next}o=o.next}while(o!==i)}function Ay(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let c=e[r]*n,l=r<o-1?e[r+1]*n:i.length,a=D0(i,c,l,n,!1);a===a.next&&(a.steiner=!0),s.push(Dy(a))}s.sort(Ey);for(let r=0;r<s.length;r++)t=Ry(s[r],t);return t}function Ey(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Ry(i,e){let t=Cy(i,e);if(!t)return e;let n=F0(t,i);return zr(n,n.next),zr(t,t.next)}function Cy(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Zo(i,t))return t;do{if(Zo(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let c=o,l=o.x,a=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&N0(s<a?n:r,s,l,a,s<a?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);mc(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&Iy(o,t)))&&(o=t,h=u)}t=t.next}while(t!==c);return o}function Iy(i,e){return $t(i.prev,i,e.prev)<0&&$t(e.next,i,i.next)<0}function Py(i,e,t,n){let s=i;do s.z===0&&(s.z=Wf(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ly(s)}function Ly(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,c=0;for(let a=0;a<t&&(c++,o=o.nextZ,!!o);a++);let l=t;for(;c>0||l>0&&o;)c!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,c--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Wf(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Dy(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function N0(i,e,t,n,s,r,o,c){return(s-o)*(e-c)>=(i-o)*(r-c)&&(i-o)*(n-c)>=(t-o)*(e-c)&&(t-o)*(r-c)>=(s-o)*(n-c)}function Va(i,e,t,n,s,r,o,c){return!(i===o&&e===c)&&N0(i,e,t,n,s,r,o,c)}function Ny(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Uy(i,e)&&(mc(i,e)&&mc(e,i)&&Fy(i,e)&&($t(i.prev,i,e.prev)||$t(i,e.prev,e))||Zo(i,e)&&$t(i.prev,i,i.next)>0&&$t(e.prev,e,e.next)>0)}function $t(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Zo(i,e){return i.x===e.x&&i.y===e.y}function U0(i,e,t,n){let s=Ol($t(i,e,t)),r=Ol($t(i,e,n)),o=Ol($t(t,n,i)),c=Ol($t(t,n,e));return!!(s!==r&&o!==c||s===0&&Fl(i,t,e)||r===0&&Fl(i,n,e)||o===0&&Fl(t,i,n)||c===0&&Fl(t,e,n))}function Fl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ol(i){return i>0?1:i<0?-1:0}function Uy(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&U0(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function mc(i,e){return $t(i.prev,i,i.next)<0?$t(i,e,i.next)>=0&&$t(i,i.prev,e)>=0:$t(i,e,i.prev)<0||$t(i,i.next,e)<0}function Fy(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function F0(i,e){let t=Xf(i.i,i.x,i.y),n=Xf(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Nm(i,e,t,n){let s=Xf(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function gc(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Xf(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Oy(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var qf=class{static triangulate(e,t,n=2){return My(e,t,n)}},Tr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Um(e),Fm(n,e);let o=e.length;t.forEach(Um);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Fm(n,t[l]);let c=qf.triangulate(n,s);for(let l=0;l<c.length;l+=3)r.push(c.slice(l,l+3));return r}};function Um(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Fm(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var xc=class i extends Lt{constructor(e=new Ko([new _e(.5,.5),new _e(-.5,.5),new _e(-.5,-.5),new _e(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let c=0,l=e.length;c<l;c++){let a=e[c];o(a)}this.setAttribute("position",new ft(s,3)),this.setAttribute("uv",new ft(r,2)),this.computeVertexNormals();function o(c){let l=[],a=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:By,v,y=!1,b,T,A,w;m&&(v=m.getSpacedPoints(h),y=!0,f=!1,b=m.computeFrenetFrames(h,!1),T=new D,A=new D,w=new D),f||(g=0,d=0,p=0,x=0);let S=c.extractPoints(a),M=S.shape,C=S.holes;if(!Tr.isClockWise(M)){M=M.reverse();for(let he=0,le=C.length;he<le;he++){let ie=C[he];Tr.isClockWise(ie)&&(C[he]=ie.reverse())}}function B(he){let ie=10000000000000001e-36,re=he[0];for(let be=1;be<=he.length;be++){let Se=be%he.length,Ce=he[Se],at=Ce.x-re.x,Qe=Ce.y-re.y,N=at*at+Qe*Qe,E=Math.max(Math.abs(Ce.x),Math.abs(Ce.y),Math.abs(re.x),Math.abs(re.y)),Y=ie*E*E;if(N<=Y){he.splice(Se,1),be--;continue}re=Ce}}B(M),C.forEach(B);let V=C.length,X=M;for(let he=0;he<V;he++){let le=C[he];M=M.concat(le)}function F(he,le,ie){return le||console.error("THREE.ExtrudeGeometry: vec does not exist"),he.clone().addScaledVector(le,ie)}let H=M.length;function k(he,le,ie){let re,be,Se,Ce=he.x-le.x,at=he.y-le.y,Qe=ie.x-he.x,N=ie.y-he.y,E=Ce*Ce+at*at,Y=Ce*N-at*Qe;if(Math.abs(Y)>Number.EPSILON){let ne=Math.sqrt(E),G=Math.sqrt(Qe*Qe+N*N),Q=le.x-at/ne,fe=le.y+Ce/ne,Me=ie.x-N/G,Ie=ie.y+Qe/G,Fe=((Me-Q)*N-(Ie-fe)*Qe)/(Ce*N-at*Qe);re=Q+Ce*Fe-he.x,be=fe+at*Fe-he.y;let xe=re*re+be*be;if(xe<=2)return new _e(re,be);Se=Math.sqrt(xe/2)}else{let ne=!1;Ce>Number.EPSILON?Qe>Number.EPSILON&&(ne=!0):Ce<-Number.EPSILON?Qe<-Number.EPSILON&&(ne=!0):Math.sign(at)===Math.sign(N)&&(ne=!0),ne?(re=-at,be=Ce,Se=Math.sqrt(E)):(re=Ce,be=at,Se=Math.sqrt(E/2))}return new _e(re/Se,be/Se)}let $=[];for(let he=0,le=X.length,ie=le-1,re=he+1;he<le;he++,ie++,re++)ie===le&&(ie=0),re===le&&(re=0),$[he]=k(X[he],X[ie],X[re]);let K=[],se,Te=$.concat();for(let he=0,le=V;he<le;he++){let ie=C[he];se=[];for(let re=0,be=ie.length,Se=be-1,Ce=re+1;re<be;re++,Se++,Ce++)Se===be&&(Se=0),Ce===be&&(Ce=0),se[re]=k(ie[re],ie[Se],ie[Ce]);K.push(se),Te=Te.concat(se)}let De;if(g===0)De=Tr.triangulateShape(X,C);else{let he=[],le=[];for(let ie=0;ie<g;ie++){let re=ie/g,be=d*Math.cos(re*Math.PI/2),Se=p*Math.sin(re*Math.PI/2)+x;for(let Ce=0,at=X.length;Ce<at;Ce++){let Qe=F(X[Ce],$[Ce],Se);ge(Qe.x,Qe.y,-be),re===0&&he.push(Qe)}for(let Ce=0,at=V;Ce<at;Ce++){let Qe=C[Ce];se=K[Ce];let N=[];for(let E=0,Y=Qe.length;E<Y;E++){let ne=F(Qe[E],se[E],Se);ge(ne.x,ne.y,-be),re===0&&N.push(ne)}re===0&&le.push(N)}}De=Tr.triangulateShape(he,le)}let ye=De.length,Ue=p+x;for(let he=0;he<H;he++){let le=f?F(M[he],Te[he],Ue):M[he];y?(A.copy(b.normals[0]).multiplyScalar(le.x),T.copy(b.binormals[0]).multiplyScalar(le.y),w.copy(v[0]).add(A).add(T),ge(w.x,w.y,w.z)):ge(le.x,le.y,0)}for(let he=1;he<=h;he++)for(let le=0;le<H;le++){let ie=f?F(M[le],Te[le],Ue):M[le];y?(A.copy(b.normals[he]).multiplyScalar(ie.x),T.copy(b.binormals[he]).multiplyScalar(ie.y),w.copy(v[he]).add(A).add(T),ge(w.x,w.y,w.z)):ge(ie.x,ie.y,u/h*he)}for(let he=g-1;he>=0;he--){let le=he/g,ie=d*Math.cos(le*Math.PI/2),re=p*Math.sin(le*Math.PI/2)+x;for(let be=0,Se=X.length;be<Se;be++){let Ce=F(X[be],$[be],re);ge(Ce.x,Ce.y,u+ie)}for(let be=0,Se=C.length;be<Se;be++){let Ce=C[be];se=K[be];for(let at=0,Qe=Ce.length;at<Qe;at++){let N=F(Ce[at],se[at],re);y?ge(N.x,N.y+v[h-1].y,v[h-1].x+ie):ge(N.x,N.y,u+ie)}}}J(),Z();function J(){let he=s.length/3;if(f){let le=0,ie=H*le;for(let re=0;re<ye;re++){let be=De[re];ue(be[2]+ie,be[1]+ie,be[0]+ie)}le=h+g*2,ie=H*le;for(let re=0;re<ye;re++){let be=De[re];ue(be[0]+ie,be[1]+ie,be[2]+ie)}}else{for(let le=0;le<ye;le++){let ie=De[le];ue(ie[2],ie[1],ie[0])}for(let le=0;le<ye;le++){let ie=De[le];ue(ie[0]+H*h,ie[1]+H*h,ie[2]+H*h)}}n.addGroup(he,s.length/3-he,0)}function Z(){let he=s.length/3,le=0;ae(X,le),le+=X.length;for(let ie=0,re=C.length;ie<re;ie++){let be=C[ie];ae(be,le),le+=be.length}n.addGroup(he,s.length/3-he,1)}function ae(he,le){let ie=he.length;for(;--ie>=0;){let re=ie,be=ie-1;be<0&&(be=he.length-1);for(let Se=0,Ce=h+g*2;Se<Ce;Se++){let at=H*Se,Qe=H*(Se+1),N=le+re+at,E=le+be+at,Y=le+be+Qe,ne=le+re+Qe;de(N,E,Y,ne)}}}function ge(he,le,ie){l.push(he),l.push(le),l.push(ie)}function ue(he,le,ie){Pe(he),Pe(le),Pe(ie);let re=s.length/3,be=_.generateTopUV(n,s,re-3,re-2,re-1);U(be[0]),U(be[1]),U(be[2])}function de(he,le,ie,re){Pe(he),Pe(le),Pe(re),Pe(le),Pe(ie),Pe(re);let be=s.length/3,Se=_.generateSideWallUV(n,s,be-6,be-3,be-2,be-1);U(Se[0]),U(Se[1]),U(Se[3]),U(Se[1]),U(Se[2]),U(Se[3])}function Pe(he){s.push(l[he*3+0]),s.push(l[he*3+1]),s.push(l[he*3+2])}function U(he){r.push(he.x),r.push(he.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return ky(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let c=t[e.shapes[r]];n.push(c)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new eh[s.type]().fromJSON(s)),new i(n,e.options)}},By={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],c=e[n*3],l=e[n*3+1],a=e[s*3],h=e[s*3+1];return[new _e(r,o),new _e(c,l),new _e(a,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],c=e[t*3+1],l=e[t*3+2],a=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],p=e[s*3+2],x=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(c-h)<Math.abs(o-a)?[new _e(o,1-l),new _e(a,1-u),new _e(f,1-p),new _e(x,1-m)]:[new _e(c,1-l),new _e(h,1-u),new _e(d,1-p),new _e(g,1-m)]}};function ky(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Vr=class i extends jl{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},li=class i extends Lt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,c=Math.floor(n),l=Math.floor(s),a=c+1,h=l+1,u=e/c,f=t/l,d=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let _=m*f-o;for(let v=0;v<a;v++){let y=v*u-r;p.push(y,-_,0),x.push(0,0,1),g.push(v/c),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<c;_++){let v=_+a*m,y=_+a*(m+1),b=_+1+a*(m+1),T=_+1+a*m;d.push(v,y,T),d.push(y,b,T)}this.setIndex(d),this.setAttribute("position",new ft(p,3)),this.setAttribute("normal",new ft(x,3)),this.setAttribute("uv",new ft(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},yc=class i extends Lt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let c=[],l=[],a=[],h=[],u=e,f=(t-e)/s,d=new D,p=new _e;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let m=r+g/n*o;d.x=u*Math.cos(m),d.y=u*Math.sin(m),l.push(d.x,d.y,d.z),a.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,h.push(p.x,p.y)}u+=f}for(let x=0;x<s;x++){let g=x*(n+1);for(let m=0;m<n;m++){let _=m+g,v=_,y=_+n+1,b=_+n+2,T=_+1;c.push(v,y,T),c.push(y,b,T)}}this.setIndex(c),this.setAttribute("position",new ft(l,3)),this.setAttribute("normal",new ft(a,3)),this.setAttribute("uv",new ft(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var vc=class i extends Lt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:c},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+c,Math.PI),a=0,h=[],u=new D,f=new D,d=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let _=[],v=m/n,y=0;m===0&&o===0?y=.5/t:m===n&&l===Math.PI&&(y=-.5/t);for(let b=0;b<=t;b++){let T=b/t;u.x=-e*Math.cos(s+T*r)*Math.sin(o+v*c),u.y=e*Math.cos(o+v*c),u.z=e*Math.sin(s+T*r)*Math.sin(o+v*c),p.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(T+y,1-v),_.push(a++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<t;_++){let v=h[m][_+1],y=h[m][_],b=h[m+1][_],T=h[m+1][_+1];(m!==0||o>0)&&d.push(v,y,T),(m!==n-1||l<Math.PI)&&d.push(y,b,T)}this.setIndex(d),this.setAttribute("position",new ft(p,3)),this.setAttribute("normal",new ft(x,3)),this.setAttribute("uv",new ft(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Hr=class i extends Lt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],c=[],l=[],a=[],h=new D,u=new D,f=new D;for(let d=0;d<=n;d++)for(let p=0;p<=s;p++){let x=p/s*r,g=d/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(x),u.y=(e+t*Math.cos(g))*Math.sin(x),u.z=t*Math.sin(g),c.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),a.push(p/s),a.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=s;p++){let x=(s+1)*d+p-1,g=(s+1)*(d-1)+p-1,m=(s+1)*(d-1)+p,_=(s+1)*d+p;o.push(x,g,_),o.push(g,m,_)}this.setIndex(o),this.setAttribute("position",new ft(c,3)),this.setAttribute("normal",new ft(l,3)),this.setAttribute("uv",new ft(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Gr=class i extends Lt{constructor(e=new uc(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let c=new D,l=new D,a=new _e,h=new D,u=[],f=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new ft(u,3)),this.setAttribute("normal",new ft(f,3)),this.setAttribute("uv",new ft(d,2));function x(){for(let v=0;v<t;v++)g(v);g(r===!1?t:0),_(),m()}function g(v){h=e.getPointAt(v/t,h);let y=o.normals[v],b=o.binormals[v];for(let T=0;T<=s;T++){let A=T/s*Math.PI*2,w=Math.sin(A),S=-Math.cos(A);l.x=S*y.x+w*b.x,l.y=S*y.y+w*b.y,l.z=S*y.z+w*b.z,l.normalize(),f.push(l.x,l.y,l.z),c.x=h.x+n*l.x,c.y=h.y+n*l.y,c.z=h.z+n*l.z,u.push(c.x,c.y,c.z)}}function m(){for(let v=1;v<=t;v++)for(let y=1;y<=s;y++){let b=(s+1)*(v-1)+(y-1),T=(s+1)*v+(y-1),A=(s+1)*v+y,w=(s+1)*(v-1)+y;p.push(b,T,w),p.push(T,A,w)}}function _(){for(let v=0;v<=t;v++)for(let y=0;y<=s;y++)a.x=v/t,a.y=y/s,d.push(a.x,a.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new eh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var sn=class extends On{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nu,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Jn=class extends sn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new _e(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return xt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new We(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new We(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new We(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var _c=class extends On{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nu,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=yh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},nh=class extends On{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=v0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ih=class extends On{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Bl(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function zy(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Vy(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Om(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let c=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[c+l]}return s}function O0(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Rs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let c=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===c)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let c=t[1];e<c&&(n=2,r=c);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let c=n+o>>>1;e<t[c]?o=c:n=c+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},sh=class extends Rs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:kf,endingEnd:kf}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,c=s[r],l=s[o];if(c===void 0)switch(this.getSettings_().endingStart){case zf:r=e,c=2*t-n;break;case Vf:r=s.length-2,c=t+s[r]-s[r+1];break;default:r=e,c=n}if(l===void 0)switch(this.getSettings_().endingEnd){case zf:o=e,l=2*n-t;break;case Vf:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let a=(n-t)*.5,h=this.valueSize;this._weightPrev=a/(t-c),this._weightNext=a/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,l=e*c,a=l-c,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),x=p*p,g=x*p,m=-f*g+2*f*x-f*p,_=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*p+1,v=(-1-d)*g+(1.5+d)*x+.5*p,y=d*g-d*x;for(let b=0;b!==c;++b)r[b]=m*o[h+b]+_*o[a+b]+v*o[l+b]+y*o[u+b];return r}},rh=class extends Rs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,l=e*c,a=l-c,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==c;++f)r[f]=o[a+f]*u+o[l+f]*h;return r}},oh=class extends Rs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},$n=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Bl(t,this.TimeBufferType),this.values=Bl(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Bl(e.times,Array),values:Bl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new oh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new rh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new sh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Rr:t=this.InterpolantFactoryMethodDiscrete;break;case Cr:t=this.InterpolantFactoryMethodLinear;break;case kl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Rr;case this.InterpolantFactoryMethodLinear:return Cr;case this.InterpolantFactoryMethodSmooth:return kl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let c=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*c,o*c)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let c=0;c!==r;c++){let l=n[c];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,c,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,c,l,o),e=!1;break}o=l}if(s!==void 0&&zy(s))for(let c=0,l=s.length;c!==l;++c){let a=s[c];if(isNaN(a)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,c,a),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===kl,r=e.length-1,o=1;for(let c=1;c<r;++c){let l=!1,a=e[c],h=e[c+1];if(a!==h&&(c!==1||a!==e[0]))if(s)l=!0;else{let u=c*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let x=t[u+p];if(x!==t[f+p]||x!==t[d+p]){l=!0;break}}}if(l){if(c!==o){e[o]=e[c];let u=c*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let c=r*n,l=o*n,a=0;a!==n;++a)t[l+a]=t[c+a];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};$n.prototype.ValueTypeName="";$n.prototype.TimeBufferType=Float32Array;$n.prototype.ValueBufferType=Float32Array;$n.prototype.DefaultInterpolation=Cr;var Cs=class extends $n{constructor(e,t,n){super(e,t,n)}};Cs.prototype.ValueTypeName="bool";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=Rr;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Mc=class extends $n{constructor(e,t,n,s){super(e,t,n,s)}};Mc.prototype.ValueTypeName="color";var ss=class extends $n{constructor(e,t,n,s){super(e,t,n,s)}};ss.prototype.ValueTypeName="number";var ah=class extends Rs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,l=(n-t)/(s-t),a=e*c;for(let h=a+c;a!==h;a+=4)Ct.slerpFlat(r,0,o,a-c,o,a,l);return r}},rs=class extends $n{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ah(this.times,this.values,this.getValueSize(),e)}};rs.prototype.ValueTypeName="quaternion";rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Is=class extends $n{constructor(e,t,n){super(e,t,n)}};Is.prototype.ValueTypeName="string";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=Rr;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;var os=class extends $n{constructor(e,t,n,s){super(e,t,n,s)}};os.prototype.ValueTypeName="vector";var bc=class{constructor(e="",t=-1,n=[],s=y0){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=bi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,c=n.length;o!==c;++o)t.push(Gy(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push($n.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let c=0;c<r;c++){let l=[],a=[];l.push((c+r-1)%r,c,(c+1)%r),a.push(0,1,0);let h=Vy(l);l=Om(l,1,h),a=Om(a,1,h),!s&&l[0]===0&&(l.push(r),a.push(a[0])),o.push(new ss(".morphTargetInfluences["+t[c].name+"]",l,a).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let c=0,l=e.length;c<l;c++){let a=e[c],h=a.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(a)}}let o=[];for(let c in s)o.push(this.CreateFromMorphTargetSequence(c,s[c],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,p,x){if(d.length!==0){let g=[],m=[];O0(d,g,m,p),g.length!==0&&x.push(new u(f,g,m))}},s=[],r=e.name||"default",o=e.fps||30,c=e.blendMode,l=e.length||-1,a=e.hierarchy||[];for(let u=0;u<a.length;u++){let f=a[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},p;for(p=0;p<f.length;p++)if(f[p].morphTargets)for(let x=0;x<f[p].morphTargets.length;x++)d[f[p].morphTargets[x]]=-1;for(let x in d){let g=[],m=[];for(let _=0;_!==f[p].morphTargets.length;++_){let v=f[p];g.push(v.time),m.push(v.morphTarget===x?1:0)}s.push(new ss(".morphTargetInfluence["+x+"]",g,m))}l=d.length*o}else{let d=".bones["+t[u].name+"]";n(os,d+".position",f,"pos",s),n(rs,d+".quaternion",f,"rot",s),n(os,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,l,s,c)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Hy(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ss;case"vector":case"vector2":case"vector3":case"vector4":return os;case"color":return Mc;case"quaternion":return rs;case"bool":case"boolean":return Cs;case"string":return Is}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Gy(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Hy(i.type);if(i.times===void 0){let t=[],n=[];O0(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var ts={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},ch=class{constructor(e,t,n){let s=this,r=!1,o=0,c=0,l,a=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){c++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,c),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,c),o===c&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return a.push(h,u),this},this.removeHandler=function(h){let u=a.indexOf(h);return u!==-1&&a.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=a.length;u<f;u+=2){let d=a[u],p=a[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},B0=new ch,as=class{constructor(e){this.manager=e!==void 0?e:B0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};as.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ss={},Yf=class extends Error{constructor(e,t){super(e),this.response=t}},jo=class extends as{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ts.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ss[e]!==void 0){Ss[e].push({onLoad:t,onProgress:n,onError:s});return}Ss[e]=[],Ss[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),c=this.mimeType,l=this.responseType;fetch(o).then(a=>{if(a.status===200||a.status===0){if(a.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||a.body===void 0||a.body.getReader===void 0)return a;let h=Ss[e],u=a.body.getReader(),f=a.headers.get("X-File-Size")||a.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,x=0,g=new ReadableStream({start(m){_();function _(){u.read().then(({done:v,value:y})=>{if(v)m.close();else{x+=y.byteLength;let b=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:d});for(let T=0,A=h.length;T<A;T++){let w=h[T];w.onProgress&&w.onProgress(b)}m.enqueue(y),_()}},v=>{m.error(v)})}}});return new Response(g)}else throw new Yf(`fetch for "${a.url}" responded with ${a.status}: ${a.statusText}`,a)}).then(a=>{switch(l){case"arraybuffer":return a.arrayBuffer();case"blob":return a.blob();case"document":return a.text().then(h=>new DOMParser().parseFromString(h,c));case"json":return a.json();default:if(c==="")return a.text();{let u=/charset="?([^;"\s]*)"?/i.exec(c),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return a.arrayBuffer().then(p=>d.decode(p))}}}).then(a=>{ts.add(`file:${e}`,a);let h=Ss[e];delete Ss[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(a)}}).catch(a=>{let h=Ss[e];if(h===void 0)throw this.manager.itemError(e),a;delete Ss[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(a)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Fo=new WeakMap,lh=class extends as{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ts.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Fo.get(o);u===void 0&&(u=[],Fo.set(o,u)),u.push({onLoad:t,onError:s})}return o}let c=zo("img");function l(){h(),t&&t(this);let u=Fo.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Fo.delete(this),r.manager.itemEnd(e)}function a(u){h(),s&&s(u),ts.remove(`image:${e}`);let f=Fo.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(u)}Fo.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){c.removeEventListener("load",l,!1),c.removeEventListener("error",a,!1)}return c.addEventListener("load",l,!1),c.addEventListener("error",a,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(c.crossOrigin=this.crossOrigin),ts.add(`image:${e}`,c),r.manager.itemStart(e),c.src=e,c}};var Sc=class extends as{constructor(e){super(e)}load(e,t,n,s){let r=new dn,o=new lh(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(c){r.image=c,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Wr=class extends Ut{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},wc=class extends Wr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Uf=new ot,Bm=new D,km=new D,Tc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _e(512,512),this.mapType=hi,this.map=null,this.mapPass=null,this.matrix=new ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new nr,this._frameExtents=new _e(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Bm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bm),km.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(km),t.updateMatrixWorld(),Uf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Uf,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Uf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Kf=class extends Tc{constructor(){super(new Vt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ir*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Xr=class extends Wr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.target=new Ut,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Kf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},zm=new ot,za=new D,Ff=new D,Zf=class extends Tc{constructor(){super(new Vt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new _e(4,2),this._viewportCount=6,this._viewports=[new ht(2,1,1,1),new ht(0,1,1,1),new ht(3,1,1,1),new ht(1,1,1,1),new ht(3,0,1,1),new ht(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),za.setFromMatrixPosition(e.matrixWorld),n.position.copy(za),Ff.copy(n.position),Ff.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ff),n.updateMatrixWorld(),s.makeTranslation(-za.x,-za.y,-za.z),zm.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zm,n.coordinateSystem,n.reversedDepth)}},Bi=class extends Wr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Zf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},qr=class extends Ja{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,c=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let a=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=a*this.view.offsetX,o=r+a*this.view.width,c-=h*this.view.offsetY,l=c-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,c,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},jf=class extends Tc{constructor(){super(new qr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},sr=class extends Wr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.target=new Ut,this.shadow=new jf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ps=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Ac=class extends Lt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Of=new WeakMap,Ec=class extends as{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ts.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(a=>{if(Of.has(o)===!0)s&&s(Of.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(a),r.manager.itemEnd(e),a});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let c={};c.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",c.headers=this.requestHeader,c.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,c).then(function(a){return a.blob()}).then(function(a){return createImageBitmap(a,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(a){return ts.add(`image-bitmap:${e}`,a),t&&t(a),r.manager.itemEnd(e),a}).catch(function(a){s&&s(a),Of.set(l,a),ts.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ts.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var hh=class extends Vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var xd="\\[\\]\\.:\\/",Wy=new RegExp("["+xd+"]","g"),yd="[^"+xd+"]",Xy="[^"+xd.replace("\\.","")+"]",qy=/((?:WC+[\/:])*)/.source.replace("WC",yd),Yy=/(WCOD+)?/.source.replace("WCOD",Xy),Ky=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yd),Zy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yd),jy=new RegExp("^"+qy+Yy+Ky+Zy+"$"),Jy=["material","materials","bones","map"],Jf=class{constructor(e,t,n){let s=n||zt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},zt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Wy,"")}static parseTrackName(e){let t=jy.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Jy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let c=r[o];if(c.name===t||c.uuid===t)return c;let l=n(c.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let a=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===a){a=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(a!==void 0){if(e[a]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[a]}}let o=e[s];if(o===void 0){let a=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+a+"."+s+" but it wasn't found.",e);return}let c=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?c=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};zt.Composite=Jf;zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};zt.prototype.GetterByBindingType=[zt.prototype._getValue_direct,zt.prototype._getValue_array,zt.prototype._getValue_arrayElement,zt.prototype._getValue_toArray];zt.prototype.SetterByBindingTypeAndVersioning=[[zt.prototype._setValue_direct,zt.prototype._setValue_direct_setNeedsUpdate,zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_array,zt.prototype._setValue_array_setNeedsUpdate,zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_arrayElement,zt.prototype._setValue_arrayElement_setNeedsUpdate,zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_fromArray,zt.prototype._setValue_fromArray_setNeedsUpdate,zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sw=new Float32Array(1);function vd(i,e,t,n){let s=$y(n);switch(t){case ad:return i*e;case ta:return i*e/s.components*s.byteLength;case Th:return i*e/s.components*s.byteLength;case ld:return i*e*2/s.components*s.byteLength;case Ah:return i*e*2/s.components*s.byteLength;case cd:return i*e*3/s.components*s.byteLength;case ui:return i*e*4/s.components*s.byteLength;case Eh:return i*e*4/s.components*s.byteLength;case Cc:case Ic:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Pc:case Lc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ch:case Ph:return Math.max(i,16)*Math.max(e,8)/4;case Rh:case Ih:return Math.max(i,8)*Math.max(e,8)/2;case Lh:case Dh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Nh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Uh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Oh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Bh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case kh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case zh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Vh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Hh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Gh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Wh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Xh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case qh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Yh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Kh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Zh:case jh:case Jh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case $h:case Qh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case eu:case tu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function $y(i){switch(i){case hi:case id:return{byteLength:1,components:1};case $o:case sd:case or:return{byteLength:2,components:1};case Sh:case wh:return{byteLength:2,components:4};case rr:case bh:case wi:return{byteLength:4,components:1};case rd:case od:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function cg(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function ev(i){let e=new WeakMap;function t(c,l){let a=c.array,h=c.usage,u=a.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,a,h),c.onUploadCallback();let d;if(a instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&a instanceof Float16Array)d=i.HALF_FLOAT;else if(a instanceof Uint16Array)c.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(a instanceof Int16Array)d=i.SHORT;else if(a instanceof Uint32Array)d=i.UNSIGNED_INT;else if(a instanceof Int32Array)d=i.INT;else if(a instanceof Int8Array)d=i.BYTE;else if(a instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(a instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+a);return{buffer:f,type:d,bytesPerElement:a.BYTES_PER_ELEMENT,version:c.version,size:u}}function n(c,l,a){let h=l.array,u=l.updateRanges;if(i.bindBuffer(a,c),u.length===0)i.bufferSubData(a,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],x=u[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let x=u[d];i.bufferSubData(a,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function r(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let h=e.get(c);(!h||h.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let a=e.get(c);if(a===void 0)e.set(c,t(c,l));else if(a.version<c.version){if(a.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(a.buffer,c,l),a.version=c.version}}return{get:s,remove:r,update:o}}var tv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nv=`#ifdef USE_ALPHAHASH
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
#endif`,iv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ov=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,av=`#ifdef USE_AOMAP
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
#endif`,cv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lv=`#ifdef USE_BATCHING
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
#endif`,hv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,uv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,pv=`#ifdef USE_IRIDESCENCE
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
#endif`,mv=`#ifdef USE_BUMPMAP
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
#endif`,gv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_v=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Mv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,bv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Sv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,wv=`#define PI 3.141592653589793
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
} // validated`,Tv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Av=`vec3 transformedNormal = objectNormal;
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
#endif`,Ev=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Iv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dv=`#ifdef USE_ENVMAP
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
#endif`,Nv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Uv=`#ifdef USE_ENVMAP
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
#endif`,Fv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ov=`#ifdef USE_ENVMAP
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
#endif`,Bv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hv=`#ifdef USE_GRADIENTMAP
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
}`,Gv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qv=`uniform bool receiveShadow;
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
#endif`,Yv=`#ifdef USE_ENVMAP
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
#endif`,Kv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$v=`PhysicalMaterial material;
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
#endif`,Qv=`struct PhysicalMaterial {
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
}`,e_=`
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
#endif`,t_=`#if defined( RE_IndirectDiffuse )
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
#endif`,n_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,i_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,s_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,r_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,o_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,a_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,c_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,l_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,h_=`#if defined( USE_POINTS_UV )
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
#endif`,u_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,f_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,d_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,p_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,m_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,g_=`#ifdef USE_MORPHTARGETS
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
#endif`,x_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,v_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,__=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,M_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,b_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,S_=`#ifdef USE_NORMALMAP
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
#endif`,w_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,T_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,A_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,E_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,R_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,C_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,I_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,P_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,L_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,D_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,N_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,U_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,F_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,O_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,B_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,k_=`float getShadowMask() {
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
}`,z_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,V_=`#ifdef USE_SKINNING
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
#endif`,H_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,G_=`#ifdef USE_SKINNING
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
#endif`,W_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,X_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,q_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Y_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,K_=`#ifdef USE_TRANSMISSION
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
#endif`,Z_=`#ifdef USE_TRANSMISSION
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
#endif`,j_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,e2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,t2=`uniform sampler2D t2D;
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
}`,n2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,s2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o2=`#include <common>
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
}`,a2=`#if DEPTH_PACKING == 3200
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
}`,c2=`#define DISTANCE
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
}`,l2=`#define DISTANCE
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
}`,h2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,u2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f2=`uniform float scale;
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
}`,d2=`uniform vec3 diffuse;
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
}`,p2=`#include <common>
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
}`,m2=`uniform vec3 diffuse;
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
}`,g2=`#define LAMBERT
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
}`,x2=`#define LAMBERT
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
}`,y2=`#define MATCAP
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
}`,v2=`#define MATCAP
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
}`,_2=`#define NORMAL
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
}`,M2=`#define NORMAL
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
}`,b2=`#define PHONG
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
}`,S2=`#define PHONG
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
}`,w2=`#define STANDARD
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
}`,T2=`#define STANDARD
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
}`,A2=`#define TOON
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
}`,E2=`#define TOON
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
}`,R2=`uniform float size;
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
}`,C2=`uniform vec3 diffuse;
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
}`,I2=`#include <common>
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
}`,P2=`uniform vec3 color;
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
}`,L2=`uniform float rotation;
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
}`,D2=`uniform vec3 diffuse;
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
}`,gt={alphahash_fragment:tv,alphahash_pars_fragment:nv,alphamap_fragment:iv,alphamap_pars_fragment:sv,alphatest_fragment:rv,alphatest_pars_fragment:ov,aomap_fragment:av,aomap_pars_fragment:cv,batching_pars_vertex:lv,batching_vertex:hv,begin_vertex:uv,beginnormal_vertex:fv,bsdfs:dv,iridescence_fragment:pv,bumpmap_pars_fragment:mv,clipping_planes_fragment:gv,clipping_planes_pars_fragment:xv,clipping_planes_pars_vertex:yv,clipping_planes_vertex:vv,color_fragment:_v,color_pars_fragment:Mv,color_pars_vertex:bv,color_vertex:Sv,common:wv,cube_uv_reflection_fragment:Tv,defaultnormal_vertex:Av,displacementmap_pars_vertex:Ev,displacementmap_vertex:Rv,emissivemap_fragment:Cv,emissivemap_pars_fragment:Iv,colorspace_fragment:Pv,colorspace_pars_fragment:Lv,envmap_fragment:Dv,envmap_common_pars_fragment:Nv,envmap_pars_fragment:Uv,envmap_pars_vertex:Fv,envmap_physical_pars_fragment:Yv,envmap_vertex:Ov,fog_vertex:Bv,fog_pars_vertex:kv,fog_fragment:zv,fog_pars_fragment:Vv,gradientmap_pars_fragment:Hv,lightmap_pars_fragment:Gv,lights_lambert_fragment:Wv,lights_lambert_pars_fragment:Xv,lights_pars_begin:qv,lights_toon_fragment:Kv,lights_toon_pars_fragment:Zv,lights_phong_fragment:jv,lights_phong_pars_fragment:Jv,lights_physical_fragment:$v,lights_physical_pars_fragment:Qv,lights_fragment_begin:e_,lights_fragment_maps:t_,lights_fragment_end:n_,logdepthbuf_fragment:i_,logdepthbuf_pars_fragment:s_,logdepthbuf_pars_vertex:r_,logdepthbuf_vertex:o_,map_fragment:a_,map_pars_fragment:c_,map_particle_fragment:l_,map_particle_pars_fragment:h_,metalnessmap_fragment:u_,metalnessmap_pars_fragment:f_,morphinstance_vertex:d_,morphcolor_vertex:p_,morphnormal_vertex:m_,morphtarget_pars_vertex:g_,morphtarget_vertex:x_,normal_fragment_begin:y_,normal_fragment_maps:v_,normal_pars_fragment:__,normal_pars_vertex:M_,normal_vertex:b_,normalmap_pars_fragment:S_,clearcoat_normal_fragment_begin:w_,clearcoat_normal_fragment_maps:T_,clearcoat_pars_fragment:A_,iridescence_pars_fragment:E_,opaque_fragment:R_,packing:C_,premultiplied_alpha_fragment:I_,project_vertex:P_,dithering_fragment:L_,dithering_pars_fragment:D_,roughnessmap_fragment:N_,roughnessmap_pars_fragment:U_,shadowmap_pars_fragment:F_,shadowmap_pars_vertex:O_,shadowmap_vertex:B_,shadowmask_pars_fragment:k_,skinbase_vertex:z_,skinning_pars_vertex:V_,skinning_vertex:H_,skinnormal_vertex:G_,specularmap_fragment:W_,specularmap_pars_fragment:X_,tonemapping_fragment:q_,tonemapping_pars_fragment:Y_,transmission_fragment:K_,transmission_pars_fragment:Z_,uv_pars_fragment:j_,uv_pars_vertex:J_,uv_vertex:$_,worldpos_vertex:Q_,background_vert:e2,background_frag:t2,backgroundCube_vert:n2,backgroundCube_frag:i2,cube_vert:s2,cube_frag:r2,depth_vert:o2,depth_frag:a2,distanceRGBA_vert:c2,distanceRGBA_frag:l2,equirect_vert:h2,equirect_frag:u2,linedashed_vert:f2,linedashed_frag:d2,meshbasic_vert:p2,meshbasic_frag:m2,meshlambert_vert:g2,meshlambert_frag:x2,meshmatcap_vert:y2,meshmatcap_frag:v2,meshnormal_vert:_2,meshnormal_frag:M2,meshphong_vert:b2,meshphong_frag:S2,meshphysical_vert:w2,meshphysical_frag:T2,meshtoon_vert:A2,meshtoon_frag:E2,points_vert:R2,points_frag:C2,shadow_vert:I2,shadow_frag:P2,sprite_vert:L2,sprite_frag:D2},ze={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new mt}},envmap:{envMap:{value:null},envMapRotation:{value:new mt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new mt},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0},uvTransform:{value:new mt}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}}},ls={basic:{uniforms:Bn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.fog]),vertexShader:gt.meshbasic_vert,fragmentShader:gt.meshbasic_frag},lambert:{uniforms:Bn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new We(0)}}]),vertexShader:gt.meshlambert_vert,fragmentShader:gt.meshlambert_frag},phong:{uniforms:Bn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30}}]),vertexShader:gt.meshphong_vert,fragmentShader:gt.meshphong_frag},standard:{uniforms:Bn([ze.common,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.roughnessmap,ze.metalnessmap,ze.fog,ze.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag},toon:{uniforms:Bn([ze.common,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.gradientmap,ze.fog,ze.lights,{emissive:{value:new We(0)}}]),vertexShader:gt.meshtoon_vert,fragmentShader:gt.meshtoon_frag},matcap:{uniforms:Bn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,{matcap:{value:null}}]),vertexShader:gt.meshmatcap_vert,fragmentShader:gt.meshmatcap_frag},points:{uniforms:Bn([ze.points,ze.fog]),vertexShader:gt.points_vert,fragmentShader:gt.points_frag},dashed:{uniforms:Bn([ze.common,ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:gt.linedashed_vert,fragmentShader:gt.linedashed_frag},depth:{uniforms:Bn([ze.common,ze.displacementmap]),vertexShader:gt.depth_vert,fragmentShader:gt.depth_frag},normal:{uniforms:Bn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,{opacity:{value:1}}]),vertexShader:gt.meshnormal_vert,fragmentShader:gt.meshnormal_frag},sprite:{uniforms:Bn([ze.sprite,ze.fog]),vertexShader:gt.sprite_vert,fragmentShader:gt.sprite_frag},background:{uniforms:{uvTransform:{value:new mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:gt.background_vert,fragmentShader:gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new mt}},vertexShader:gt.backgroundCube_vert,fragmentShader:gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:gt.cube_vert,fragmentShader:gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:gt.equirect_vert,fragmentShader:gt.equirect_frag},distanceRGBA:{uniforms:Bn([ze.common,ze.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:gt.distanceRGBA_vert,fragmentShader:gt.distanceRGBA_frag},shadow:{uniforms:Bn([ze.lights,ze.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:gt.shadow_vert,fragmentShader:gt.shadow_frag}};ls.physical={uniforms:Bn([ls.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new mt},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new mt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new mt},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new mt},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new mt},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new mt},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new mt}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag};var su={r:0,b:0,g:0},Jr=new jn,N2=new ot;function U2(i,e,t,n,s,r,o){let c=new We(0),l=r===!0?0:1,a,h,u=null,f=0,d=null;function p(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?t:e).get(y)),y}function x(v){let y=!1,b=p(v);b===null?m(c,l):b&&b.isColor&&(m(b,1),y=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(v,y){let b=p(y);b&&(b.isCubeTexture||b.mapping===Rc)?(h===void 0&&(h=new dt(new Si(1,1,1),new Rn({name:"BackgroundCubeMaterial",uniforms:jr(ls.backgroundCube.uniforms),vertexShader:ls.backgroundCube.vertexShader,fragmentShader:ls.backgroundCube.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,A,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Jr.copy(y.backgroundRotation),Jr.x*=-1,Jr.y*=-1,Jr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Jr.y*=-1,Jr.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(N2.makeRotationFromEuler(Jr)),h.material.toneMapped=St.getTransfer(b.colorSpace)!==Nt,(u!==b||f!==b.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=b,f=b.version,d=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(a===void 0&&(a=new dt(new li(2,2),new Rn({name:"BackgroundMaterial",uniforms:jr(ls.background.uniforms),vertexShader:ls.background.vertexShader,fragmentShader:ls.background.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(a)),a.material.uniforms.t2D.value=b,a.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,a.material.toneMapped=St.getTransfer(b.colorSpace)!==Nt,b.matrixAutoUpdate===!0&&b.updateMatrix(),a.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||f!==b.version||d!==i.toneMapping)&&(a.material.needsUpdate=!0,u=b,f=b.version,d=i.toneMapping),a.layers.enableAll(),v.unshift(a,a.geometry,a.material,0,0,null))}function m(v,y){v.getRGB(su,md(i)),n.buffers.color.setClear(su.r,su.g,su.b,y,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0)}return{getClearColor:function(){return c},setClearColor:function(v,y=1){c.set(v),l=y,m(c,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,m(c,l)},render:x,addToRenderList:g,dispose:_}}function F2(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function c(M,C,O,B,V){let X=!1,F=u(B,O,C);r!==F&&(r=F,a(r.object)),X=d(M,B,O,V),X&&p(M,B,O,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,y(M,C,O,B),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return i.createVertexArray()}function a(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,C,O){let B=O.wireframe===!0,V=n[M.id];V===void 0&&(V={},n[M.id]=V);let X=V[C.id];X===void 0&&(X={},V[C.id]=X);let F=X[B];return F===void 0&&(F=f(l()),X[B]=F),F}function f(M){let C=[],O=[],B=[];for(let V=0;V<t;V++)C[V]=0,O[V]=0,B[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:O,attributeDivisors:B,object:M,attributes:{},index:null}}function d(M,C,O,B){let V=r.attributes,X=C.attributes,F=0,H=O.getAttributes();for(let k in H)if(H[k].location>=0){let K=V[k],se=X[k];if(se===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(se=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(se=M.instanceColor)),K===void 0||K.attribute!==se||se&&K.data!==se.data)return!0;F++}return r.attributesNum!==F||r.index!==B}function p(M,C,O,B){let V={},X=C.attributes,F=0,H=O.getAttributes();for(let k in H)if(H[k].location>=0){let K=X[k];K===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(K=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(K=M.instanceColor));let se={};se.attribute=K,K&&K.data&&(se.data=K.data),V[k]=se,F++}r.attributes=V,r.attributesNum=F,r.index=B}function x(){let M=r.newAttributes;for(let C=0,O=M.length;C<O;C++)M[C]=0}function g(M){m(M,0)}function m(M,C){let O=r.newAttributes,B=r.enabledAttributes,V=r.attributeDivisors;O[M]=1,B[M]===0&&(i.enableVertexAttribArray(M),B[M]=1),V[M]!==C&&(i.vertexAttribDivisor(M,C),V[M]=C)}function _(){let M=r.newAttributes,C=r.enabledAttributes;for(let O=0,B=C.length;O<B;O++)C[O]!==M[O]&&(i.disableVertexAttribArray(O),C[O]=0)}function v(M,C,O,B,V,X,F){F===!0?i.vertexAttribIPointer(M,C,O,V,X):i.vertexAttribPointer(M,C,O,B,V,X)}function y(M,C,O,B){x();let V=B.attributes,X=O.getAttributes(),F=C.defaultAttributeValues;for(let H in X){let k=X[H];if(k.location>=0){let $=V[H];if($===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&($=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&($=M.instanceColor)),$!==void 0){let K=$.normalized,se=$.itemSize,Te=e.get($);if(Te===void 0)continue;let De=Te.buffer,ye=Te.type,Ue=Te.bytesPerElement,J=ye===i.INT||ye===i.UNSIGNED_INT||$.gpuType===bh;if($.isInterleavedBufferAttribute){let Z=$.data,ae=Z.stride,ge=$.offset;if(Z.isInstancedInterleavedBuffer){for(let ue=0;ue<k.locationSize;ue++)m(k.location+ue,Z.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ue=0;ue<k.locationSize;ue++)g(k.location+ue);i.bindBuffer(i.ARRAY_BUFFER,De);for(let ue=0;ue<k.locationSize;ue++)v(k.location+ue,se/k.locationSize,ye,K,ae*Ue,(ge+se/k.locationSize*ue)*Ue,J)}else{if($.isInstancedBufferAttribute){for(let Z=0;Z<k.locationSize;Z++)m(k.location+Z,$.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Z=0;Z<k.locationSize;Z++)g(k.location+Z);i.bindBuffer(i.ARRAY_BUFFER,De);for(let Z=0;Z<k.locationSize;Z++)v(k.location+Z,se/k.locationSize,ye,K,se*Ue,se/k.locationSize*Z*Ue,J)}}else if(F!==void 0){let K=F[H];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(k.location,K);break;case 3:i.vertexAttrib3fv(k.location,K);break;case 4:i.vertexAttrib4fv(k.location,K);break;default:i.vertexAttrib1fv(k.location,K)}}}}_()}function b(){w();for(let M in n){let C=n[M];for(let O in C){let B=C[O];for(let V in B)h(B[V].object),delete B[V];delete C[O]}delete n[M]}}function T(M){if(n[M.id]===void 0)return;let C=n[M.id];for(let O in C){let B=C[O];for(let V in B)h(B[V].object),delete B[V];delete C[O]}delete n[M.id]}function A(M){for(let C in n){let O=n[C];if(O[M.id]===void 0)continue;let B=O[M.id];for(let V in B)h(B[V].object),delete B[V];delete O[M.id]}}function w(){S(),o=!0,r!==s&&(r=s,a(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:c,reset:w,resetDefaultState:S,dispose:b,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function O2(i,e,t){let n;function s(a){n=a}function r(a,h){i.drawArrays(n,a,h),t.update(h,n,1)}function o(a,h,u){u!==0&&(i.drawArraysInstanced(n,a,h,u),t.update(h,n,u))}function c(a,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,a,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];t.update(d,n,1)}function l(a,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<a.length;p++)o(a[p],h[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(n,a,0,h,0,f,0,u);let p=0;for(let x=0;x<u;x++)p+=h[x]*f[x];t.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=c,this.renderMultiDrawInstances=l}function B2(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==ui&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(A){let w=A===or&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==hi&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==wi&&!w)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",h=l(a);h!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",h,"instead."),a=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=p>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:c,precision:a,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:b,maxSamples:T}}function k2(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Mi,c=new mt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):a();else{let _=r?0:n,v=_*4,y=m.clippingState||null;l.value=y,y=h(p,f,v,d);for(let b=0;b!==v;++b)y[b]=t[b];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function a(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=d+x*4,_=f.matrixWorldInverse;c.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let v=0,y=d;v!==x;++v,y+=4)o.copy(u[v]).applyMatrix4(_,c),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function z2(i){let e=new WeakMap;function t(o,c){return c===vh?o.mapping=Yr:c===_h&&(o.mapping=Kr),o}function n(o){if(o&&o.isTexture){let c=o.mapping;if(c===vh||c===_h)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let a=new Yl(l.height);return a.fromEquirectangularTexture(i,o),e.set(o,a),o.addEventListener("dispose",s),t(a.texture,o.mapping)}else return null}}return o}function s(o){let c=o.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var ra=4,k0=[.125,.215,.35,.446,.526,.582],eo=20,_d=new qr,z0=new We,Md=null,bd=0,Sd=0,wd=!1,Qr=(1+Math.sqrt(5))/2,sa=1/Qr,V0=[new D(-Qr,sa,0),new D(Qr,sa,0),new D(-sa,0,Qr),new D(sa,0,Qr),new D(0,Qr,-sa),new D(0,Qr,sa),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],V2=new D,aa=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:c=V2}=r;Md=this._renderer.getRenderTarget(),bd=this._renderer.getActiveCubeFace(),Sd=this._renderer.getActiveMipmapLevel(),wd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,c),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=W0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=G0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Md,bd,Sd),this._renderer.xr.enabled=wd,e.scissorTest=!1,ru(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Yr||e.mapping===Kr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Md=this._renderer.getRenderTarget(),bd=this._renderer.getActiveCubeFace(),Sd=this._renderer.getActiveMipmapLevel(),wd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:An,minFilter:An,generateMipmaps:!1,type:or,format:ui,colorSpace:En,depthBuffer:!1},s=H0(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=H0(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=H2(r)),this._blurMaterial=G2(r,e,t)}return s}_compileMaterial(e){let t=new dt(this._lodPlanes[0],e);this._renderer.compile(t,_d)}_sceneToCubeUV(e,t,n,s,r){let l=new Vt(90,1,t,n),a=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(z0),u.toneMapping=Ds,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new Pt({name:"PMREM.Background",side:Cn,depthWrite:!1,depthTest:!1}),g=new dt(new Si,x),m=!1,_=e.background;_?_.isColor&&(x.color.copy(_),e.background=null,m=!0):(x.color.copy(z0),m=!0);for(let v=0;v<6;v++){let y=v%3;y===0?(l.up.set(0,a[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[v],r.y,r.z)):y===1?(l.up.set(0,0,a[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[v],r.z)):(l.up.set(0,a[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[v]));let b=this._cubeSize;ru(s,y*b,v>2?b:0,b,b),u.setRenderTarget(s),m&&u.render(g,l),u.render(e,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=_}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Yr||e.mapping===Kr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=W0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=G0());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new dt(this._lodPlanes[0],r),c=r.uniforms;c.envMap.value=e;let l=this._cubeSize;ru(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,_d)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),c=V0[(s-r-1)%V0.length];this._blur(e,r-1,r,o,c)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,c){let l=this._renderer,a=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new dt(this._lodPlanes[s],a),f=a.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*eo-1),x=r/p,g=isFinite(r)?1+Math.floor(h*x):eo;g>eo&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${eo}`);let m=[],_=0;for(let A=0;A<eo;++A){let w=A/x,S=Math.exp(-w*w/2);m.push(S),A===0?_+=S:A<g&&(_+=2*S)}for(let A=0;A<m.length;A++)m[A]=m[A]/_;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=o==="latitudinal",c&&(f.poleAxis.value=c);let{_lodMax:v}=this;f.dTheta.value=p,f.mipInt.value=v-n;let y=this._sizeLods[s],b=3*y*(s>v-ra?s-v+ra:0),T=4*(this._cubeSize-y);ru(t,b,T,3*y,2*y),l.setRenderTarget(t),l.render(u,_d)}};function H2(i){let e=[],t=[],n=[],s=i,r=i-ra+1+k0.length;for(let o=0;o<r;o++){let c=Math.pow(2,s);t.push(c);let l=1/c;o>i-ra?l=k0[o-i+ra-1]:o===0&&(l=0),n.push(l);let a=1/(c-2),h=-a,u=1+a,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,p=6,x=3,g=2,m=1,_=new Float32Array(x*p*d),v=new Float32Array(g*p*d),y=new Float32Array(m*p*d);for(let T=0;T<d;T++){let A=T%3*2/3-1,w=T>2?0:-1,S=[A,w,0,A+2/3,w,0,A+2/3,w+1,0,A,w,0,A+2/3,w+1,0,A,w+1,0];_.set(S,x*p*T),v.set(f,g*p*T);let M=[T,T,T,T,T,T];y.set(M,m*p*T)}let b=new Lt;b.setAttribute("position",new Tt(_,x)),b.setAttribute("uv",new Tt(v,g)),b.setAttribute("faceIndex",new Tt(y,m)),e.push(b),s>ra&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function H0(i,e,t){let n=new Zn(i,e,t);return n.texture.mapping=Rc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ru(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function G2(i,e,t){let n=new Float32Array(eo),s=new D(0,1,0);return new Rn({name:"SphericalGaussianBlur",defines:{n:eo,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Nd(),fragmentShader:`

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
		`,blending:Ls,depthTest:!1,depthWrite:!1})}function G0(){return new Rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Nd(),fragmentShader:`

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
		`,blending:Ls,depthTest:!1,depthWrite:!1})}function W0(){return new Rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Nd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ls,depthTest:!1,depthWrite:!1})}function Nd(){return`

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
	`}function W2(i){let e=new WeakMap,t=null;function n(c){if(c&&c.isTexture){let l=c.mapping,a=l===vh||l===_h,h=l===Yr||l===Kr;if(a||h){let u=e.get(c),f=u!==void 0?u.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==f)return t===null&&(t=new aa(i)),u=a?t.fromEquirectangular(c,u):t.fromCubemap(c,u),u.texture.pmremVersion=c.pmremVersion,e.set(c,u),u.texture;if(u!==void 0)return u.texture;{let d=c.image;return a&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new aa(i)),u=a?t.fromEquirectangular(c):t.fromCubemap(c),u.texture.pmremVersion=c.pmremVersion,e.set(c,u),c.addEventListener("dispose",r),u.texture):null}}}return c}function s(c){let l=0,a=6;for(let h=0;h<a;h++)c[h]!==void 0&&l++;return l===a}function r(c){let l=c.target;l.removeEventListener("dispose",r);let a=e.get(l);a!==void 0&&(e.delete(l),a.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function X2(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Vo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function q2(i,e,t,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let p in f.attributes)e.remove(f.attributes[p]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function c(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function a(u){let f=[],d=u.index,p=u.attributes.position,x=0;if(d!==null){let _=d.array;x=d.version;for(let v=0,y=_.length;v<y;v+=3){let b=_[v+0],T=_[v+1],A=_[v+2];f.push(b,T,T,A,A,b)}}else if(p!==void 0){let _=p.array;x=p.version;for(let v=0,y=_.length/3-1;v<y;v+=3){let b=v+0,T=v+1,A=v+2;f.push(b,T,T,A,A,b)}}else return;let g=new(pd(f)?ja:Lr)(f,1);g.version=x;let m=r.get(u);m&&e.remove(m),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&a(u)}else a(u);return r.get(u)}return{get:c,update:l,getWireframeAttribute:h}}function Y2(i,e,t){let n;function s(f){n=f}let r,o;function c(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function a(f,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,f*o,p),t.update(d,n,p))}function h(f,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];t.update(g,n,1)}function u(f,d,p,x){if(p===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)a(f[m]/o,d[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,p);let m=0;for(let _=0;_<p;_++)m+=d[_]*x[_];t.update(m,n,1)}}this.setMode=s,this.setIndex=c,this.render=l,this.renderInstances=a,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function K2(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,c){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=c*(r/3);break;case i.LINES:t.lines+=c*(r/2);break;case i.LINE_STRIP:t.lines+=c*(r-1);break;case i.LINE_LOOP:t.lines+=c*r;break;case i.POINTS:t.points+=c*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Z2(i,e,t){let n=new WeakMap,s=new ht;function r(o,c,l){let a=o.morphTargetInfluences,h=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(c);if(f===void 0||f.count!==u){let S=function(){A.dispose(),n.delete(c),c.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let d=c.morphAttributes.position!==void 0,p=c.morphAttributes.normal!==void 0,x=c.morphAttributes.color!==void 0,g=c.morphAttributes.position||[],m=c.morphAttributes.normal||[],_=c.morphAttributes.color||[],v=0;d===!0&&(v=1),p===!0&&(v=2),x===!0&&(v=3);let y=c.attributes.position.count*v,b=1;y>e.maxTextureSize&&(b=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let T=new Float32Array(y*b*4*u),A=new Ka(T,y,b,u);A.type=wi,A.needsUpdate=!0;let w=v*4;for(let M=0;M<u;M++){let C=g[M],O=m[M],B=_[M],V=y*b*4*M;for(let X=0;X<C.count;X++){let F=X*w;d===!0&&(s.fromBufferAttribute(C,X),T[V+F+0]=s.x,T[V+F+1]=s.y,T[V+F+2]=s.z,T[V+F+3]=0),p===!0&&(s.fromBufferAttribute(O,X),T[V+F+4]=s.x,T[V+F+5]=s.y,T[V+F+6]=s.z,T[V+F+7]=0),x===!0&&(s.fromBufferAttribute(B,X),T[V+F+8]=s.x,T[V+F+9]=s.y,T[V+F+10]=s.z,T[V+F+11]=B.itemSize===4?s.w:1)}}f={count:u,texture:A,size:new _e(y,b)},n.set(c,f),c.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<a.length;x++)d+=a[x];let p=c.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",a)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function j2(i,e,t,n){let s=new WeakMap;function r(l){let a=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==a&&(e.update(u),s.set(u,a)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==a&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,a))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==a&&(f.update(),s.set(f,a))}return u}function o(){s=new WeakMap}function c(l){let a=l.target;a.removeEventListener("dispose",c),t.remove(a.instanceMatrix),a.instanceColor!==null&&t.remove(a.instanceColor)}return{update:r,dispose:o}}var lg=new dn,X0=new sc(1,1),hg=new Ka,ug=new Xl,fg=new $a,q0=[],Y0=[],K0=new Float32Array(16),Z0=new Float32Array(9),j0=new Float32Array(4);function ca(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=q0[s];if(r===void 0&&(r=new Float32Array(s),q0[s]=r),e!==0){n.toArray(r,0);for(let o=1,c=0;o!==e;++o)c+=t,i[o].toArray(r,c)}return r}function pn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function mn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function cu(i,e){let t=Y0[e];t===void 0&&(t=new Int32Array(e),Y0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function J2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function $2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;i.uniform2fv(this.addr,e),mn(t,e)}}function Q2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(pn(t,e))return;i.uniform3fv(this.addr,e),mn(t,e)}}function eM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;i.uniform4fv(this.addr,e),mn(t,e)}}function tM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;j0.set(n),i.uniformMatrix2fv(this.addr,!1,j0),mn(t,n)}}function nM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;Z0.set(n),i.uniformMatrix3fv(this.addr,!1,Z0),mn(t,n)}}function iM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;K0.set(n),i.uniformMatrix4fv(this.addr,!1,K0),mn(t,n)}}function sM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function rM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;i.uniform2iv(this.addr,e),mn(t,e)}}function oM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;i.uniform3iv(this.addr,e),mn(t,e)}}function aM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;i.uniform4iv(this.addr,e),mn(t,e)}}function cM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function lM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;i.uniform2uiv(this.addr,e),mn(t,e)}}function hM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;i.uniform3uiv(this.addr,e),mn(t,e)}}function uM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;i.uniform4uiv(this.addr,e),mn(t,e)}}function fM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(X0.compareFunction=ud,r=X0):r=lg,t.setTexture2D(e||r,s)}function dM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ug,s)}function pM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||fg,s)}function mM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||hg,s)}function gM(i){switch(i){case 5126:return J2;case 35664:return $2;case 35665:return Q2;case 35666:return eM;case 35674:return tM;case 35675:return nM;case 35676:return iM;case 5124:case 35670:return sM;case 35667:case 35671:return rM;case 35668:case 35672:return oM;case 35669:case 35673:return aM;case 5125:return cM;case 36294:return lM;case 36295:return hM;case 36296:return uM;case 35678:case 36198:case 36298:case 36306:case 35682:return fM;case 35679:case 36299:case 36307:return dM;case 35680:case 36300:case 36308:case 36293:return pM;case 36289:case 36303:case 36311:case 36292:return mM}}function xM(i,e){i.uniform1fv(this.addr,e)}function yM(i,e){let t=ca(e,this.size,2);i.uniform2fv(this.addr,t)}function vM(i,e){let t=ca(e,this.size,3);i.uniform3fv(this.addr,t)}function _M(i,e){let t=ca(e,this.size,4);i.uniform4fv(this.addr,t)}function MM(i,e){let t=ca(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function bM(i,e){let t=ca(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function SM(i,e){let t=ca(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function wM(i,e){i.uniform1iv(this.addr,e)}function TM(i,e){i.uniform2iv(this.addr,e)}function AM(i,e){i.uniform3iv(this.addr,e)}function EM(i,e){i.uniform4iv(this.addr,e)}function RM(i,e){i.uniform1uiv(this.addr,e)}function CM(i,e){i.uniform2uiv(this.addr,e)}function IM(i,e){i.uniform3uiv(this.addr,e)}function PM(i,e){i.uniform4uiv(this.addr,e)}function LM(i,e,t){let n=this.cache,s=e.length,r=cu(t,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||lg,r[o])}function DM(i,e,t){let n=this.cache,s=e.length,r=cu(t,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||ug,r[o])}function NM(i,e,t){let n=this.cache,s=e.length,r=cu(t,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||fg,r[o])}function UM(i,e,t){let n=this.cache,s=e.length,r=cu(t,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||hg,r[o])}function FM(i){switch(i){case 5126:return xM;case 35664:return yM;case 35665:return vM;case 35666:return _M;case 35674:return MM;case 35675:return bM;case 35676:return SM;case 5124:case 35670:return wM;case 35667:case 35671:return TM;case 35668:case 35672:return AM;case 35669:case 35673:return EM;case 5125:return RM;case 36294:return CM;case 36295:return IM;case 36296:return PM;case 35678:case 36198:case 36298:case 36306:case 35682:return LM;case 35679:case 36299:case 36307:return DM;case 35680:case 36300:case 36308:case 36293:return NM;case 36289:case 36303:case 36311:case 36292:return UM}}var Ad=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=gM(t.type)}},Ed=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=FM(t.type)}},Rd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let c=s[r];c.setValue(e,t[c.id],n)}}},Td=/(\w+)(\])?(\[|\.)?/g;function J0(i,e){i.seq.push(e),i.map[e.id]=e}function OM(i,e,t){let n=i.name,s=n.length;for(Td.lastIndex=0;;){let r=Td.exec(n),o=Td.lastIndex,c=r[1],l=r[2]==="]",a=r[3];if(l&&(c=c|0),a===void 0||a==="["&&o+2===s){J0(t,a===void 0?new Ad(c,i,e):new Ed(c,i,e));break}else{let u=t.map[c];u===void 0&&(u=new Rd(c),J0(t,u)),t=u}}}var oa=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);OM(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let c=t[r],l=n[c.id];l.needsUpdate!==!1&&c.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function $0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var BM=37297,kM=0;function zM(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let c=o+1;n.push(`${c===e?">":" "} ${c}: ${t[o]}`)}return n.join(`
`)}var Q0=new mt;function VM(i){St._getMatrix(Q0,St.workingColorSpace,i);let e=`mat3( ${Q0.elements.map(t=>t.toFixed(4))} )`;switch(St.getTransfer(i)){case qa:return[e,"LinearTransferOETF"];case Nt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function eg(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let c=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+zM(i.getShaderSource(e),c)}else return r}function HM(i,e){let t=VM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function GM(i,e){let t;switch(e){case h0:t="Linear";break;case u0:t="Reinhard";break;case f0:t="Cineon";break;case d0:t="ACESFilmic";break;case m0:t="AgX";break;case g0:t="Neutral";break;case p0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ou=new D;function WM(){St.getLuminanceCoefficients(ou);let i=ou.x.toFixed(4),e=ou.y.toFixed(4),t=ou.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function XM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Uc).join(`
`)}function qM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function YM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,c=1;r.type===i.FLOAT_MAT2&&(c=2),r.type===i.FLOAT_MAT3&&(c=3),r.type===i.FLOAT_MAT4&&(c=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:c}}return t}function Uc(i){return i!==""}function tg(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ng(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var KM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cd(i){return i.replace(KM,jM)}var ZM=new Map;function jM(i,e){let t=gt[e];if(t===void 0){let n=ZM.get(e);if(n!==void 0)t=gt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Cd(t)}var JM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ig(i){return i.replace(JM,$M)}function $M(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function sg(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function QM(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Qf?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Gm?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===cs&&(e="SHADOWMAP_TYPE_VSM"),e}function eb(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Yr:case Kr:e="ENVMAP_TYPE_CUBE";break;case Rc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function tb(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Kr:e="ENVMAP_MODE_REFRACTION";break}return e}function nb(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case yh:e="ENVMAP_BLENDING_MULTIPLY";break;case c0:e="ENVMAP_BLENDING_MIX";break;case l0:e="ENVMAP_BLENDING_ADD";break}return e}function ib(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function sb(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,c=t.fragmentShader,l=QM(t),a=eb(t),h=tb(t),u=nb(t),f=ib(t),d=XM(t),p=qM(r),x=s.createProgram(),g,m,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Uc).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Uc).join(`
`),m.length>0&&(m+=`
`)):(g=[sg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Uc).join(`
`),m=[sg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+a:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ds?"#define TONE_MAPPING":"",t.toneMapping!==Ds?gt.tonemapping_pars_fragment:"",t.toneMapping!==Ds?GM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",gt.colorspace_pars_fragment,HM("linearToOutputTexel",t.outputColorSpace),WM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Uc).join(`
`)),o=Cd(o),o=tg(o,t),o=ng(o,t),c=Cd(c),c=tg(c,t),c=ng(c,t),o=ig(o),c=ig(c),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===fd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===fd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=_+g+o,y=_+m+c,b=$0(s,s.VERTEX_SHADER,v),T=$0(s,s.FRAGMENT_SHADER,y);s.attachShader(x,b),s.attachShader(x,T),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(C){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(x)||"",B=s.getShaderInfoLog(b)||"",V=s.getShaderInfoLog(T)||"",X=O.trim(),F=B.trim(),H=V.trim(),k=!0,$=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,b,T);else{let K=eg(s,b,"vertex"),se=eg(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+X+`
`+K+`
`+se)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(F===""||H==="")&&($=!1);$&&(C.diagnostics={runnable:k,programLog:X,vertexShader:{log:F,prefix:g},fragmentShader:{log:H,prefix:m}})}s.deleteShader(b),s.deleteShader(T),w=new oa(s,x),S=YM(s,x)}let w;this.getUniforms=function(){return w===void 0&&A(this),w};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,BM)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=kM++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=T,this}var rb=0,Id=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Pd(e),t.set(e,n)),n}},Pd=class{constructor(e){this.id=rb++,this.code=e,this.usedTimes=0}};function ob(i,e,t,n,s,r,o){let c=new Za,l=new Id,a=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return a.add(S),S===0?"uv":`uv${S}`}function g(S,M,C,O,B){let V=O.fog,X=B.geometry,F=S.isMeshStandardMaterial?O.environment:null,H=(S.isMeshStandardMaterial?t:e).get(S.envMap||F),k=H&&H.mapping===Rc?H.image.height:null,$=p[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let K=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,se=K!==void 0?K.length:0,Te=0;X.morphAttributes.position!==void 0&&(Te=1),X.morphAttributes.normal!==void 0&&(Te=2),X.morphAttributes.color!==void 0&&(Te=3);let De,ye,Ue,J;if($){let wt=ls[$];De=wt.vertexShader,ye=wt.fragmentShader}else De=S.vertexShader,ye=S.fragmentShader,l.update(S),Ue=l.getVertexShaderID(S),J=l.getFragmentShaderID(S);let Z=i.getRenderTarget(),ae=i.state.buffers.depth.getReversed(),ge=B.isInstancedMesh===!0,ue=B.isBatchedMesh===!0,de=!!S.map,Pe=!!S.matcap,U=!!H,he=!!S.aoMap,le=!!S.lightMap,ie=!!S.bumpMap,re=!!S.normalMap,be=!!S.displacementMap,Se=!!S.emissiveMap,Ce=!!S.metalnessMap,at=!!S.roughnessMap,Qe=S.anisotropy>0,N=S.clearcoat>0,E=S.dispersion>0,Y=S.iridescence>0,ne=S.sheen>0,G=S.transmission>0,Q=Qe&&!!S.anisotropyMap,fe=N&&!!S.clearcoatMap,Me=N&&!!S.clearcoatNormalMap,Ie=N&&!!S.clearcoatRoughnessMap,Fe=Y&&!!S.iridescenceMap,xe=Y&&!!S.iridescenceThicknessMap,pe=ne&&!!S.sheenColorMap,me=ne&&!!S.sheenRoughnessMap,Oe=!!S.specularMap,Le=!!S.specularColorMap,Be=!!S.specularIntensityMap,z=G&&!!S.transmissionMap,Ee=G&&!!S.thicknessMap,Ne=!!S.gradientMap,ke=!!S.alphaMap,we=S.alphaTest>0,ce=!!S.alphaHash,Ye=!!S.extensions,tt=Ds;S.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(tt=i.toneMapping);let vt={shaderID:$,shaderType:S.type,shaderName:S.name,vertexShader:De,fragmentShader:ye,defines:S.defines,customVertexShaderID:Ue,customFragmentShaderID:J,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:ue,batchingColor:ue&&B._colorsTexture!==null,instancing:ge,instancingColor:ge&&B.instanceColor!==null,instancingMorph:ge&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Z===null?i.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:En,alphaToCoverage:!!S.alphaToCoverage,map:de,matcap:Pe,envMap:U,envMapMode:U&&H.mapping,envMapCubeUVHeight:k,aoMap:he,lightMap:le,bumpMap:ie,normalMap:re,displacementMap:f&&be,emissiveMap:Se,normalMapObjectSpace:re&&S.normalMapType===M0,normalMapTangentSpace:re&&S.normalMapType===nu,metalnessMap:Ce,roughnessMap:at,anisotropy:Qe,anisotropyMap:Q,clearcoat:N,clearcoatMap:fe,clearcoatNormalMap:Me,clearcoatRoughnessMap:Ie,dispersion:E,iridescence:Y,iridescenceMap:Fe,iridescenceThicknessMap:xe,sheen:ne,sheenColorMap:pe,sheenRoughnessMap:me,specularMap:Oe,specularColorMap:Le,specularIntensityMap:Be,transmission:G,transmissionMap:z,thicknessMap:Ee,gradientMap:Ne,opaque:S.transparent===!1&&S.blending===Ar&&S.alphaToCoverage===!1,alphaMap:ke,alphaTest:we,alphaHash:ce,combine:S.combine,mapUv:de&&x(S.map.channel),aoMapUv:he&&x(S.aoMap.channel),lightMapUv:le&&x(S.lightMap.channel),bumpMapUv:ie&&x(S.bumpMap.channel),normalMapUv:re&&x(S.normalMap.channel),displacementMapUv:be&&x(S.displacementMap.channel),emissiveMapUv:Se&&x(S.emissiveMap.channel),metalnessMapUv:Ce&&x(S.metalnessMap.channel),roughnessMapUv:at&&x(S.roughnessMap.channel),anisotropyMapUv:Q&&x(S.anisotropyMap.channel),clearcoatMapUv:fe&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:Me&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ie&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Fe&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:me&&x(S.sheenRoughnessMap.channel),specularMapUv:Oe&&x(S.specularMap.channel),specularColorMapUv:Le&&x(S.specularColorMap.channel),specularIntensityMapUv:Be&&x(S.specularIntensityMap.channel),transmissionMapUv:z&&x(S.transmissionMap.channel),thicknessMapUv:Ee&&x(S.thicknessMap.channel),alphaMapUv:ke&&x(S.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(re||Qe),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!X.attributes.uv&&(de||ke),fog:!!V,useFog:S.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ae,skinning:B.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:Te,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:tt,decodeVideoTexture:de&&S.map.isVideoTexture===!0&&St.getTransfer(S.map.colorSpace)===Nt,decodeVideoTextureEmissive:Se&&S.emissiveMap.isVideoTexture===!0&&St.getTransfer(S.emissiveMap.colorSpace)===Nt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===an,flipSided:S.side===Cn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ye&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&S.extensions.multiDraw===!0||ue)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return vt.vertexUv1s=a.has(1),vt.vertexUv2s=a.has(2),vt.vertexUv3s=a.has(3),a.clear(),vt}function m(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let C in S.defines)M.push(C),M.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(_(M,S),v(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function _(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function v(S,M){c.disableAll(),M.supportsVertexTextures&&c.enable(0),M.instancing&&c.enable(1),M.instancingColor&&c.enable(2),M.instancingMorph&&c.enable(3),M.matcap&&c.enable(4),M.envMap&&c.enable(5),M.normalMapObjectSpace&&c.enable(6),M.normalMapTangentSpace&&c.enable(7),M.clearcoat&&c.enable(8),M.iridescence&&c.enable(9),M.alphaTest&&c.enable(10),M.vertexColors&&c.enable(11),M.vertexAlphas&&c.enable(12),M.vertexUv1s&&c.enable(13),M.vertexUv2s&&c.enable(14),M.vertexUv3s&&c.enable(15),M.vertexTangents&&c.enable(16),M.anisotropy&&c.enable(17),M.alphaHash&&c.enable(18),M.batching&&c.enable(19),M.dispersion&&c.enable(20),M.batchingColor&&c.enable(21),M.gradientMap&&c.enable(22),S.push(c.mask),c.disableAll(),M.fog&&c.enable(0),M.useFog&&c.enable(1),M.flatShading&&c.enable(2),M.logarithmicDepthBuffer&&c.enable(3),M.reversedDepthBuffer&&c.enable(4),M.skinning&&c.enable(5),M.morphTargets&&c.enable(6),M.morphNormals&&c.enable(7),M.morphColors&&c.enable(8),M.premultipliedAlpha&&c.enable(9),M.shadowMapEnabled&&c.enable(10),M.doubleSided&&c.enable(11),M.flipSided&&c.enable(12),M.useDepthPacking&&c.enable(13),M.dithering&&c.enable(14),M.transmission&&c.enable(15),M.sheen&&c.enable(16),M.opaque&&c.enable(17),M.pointsUvs&&c.enable(18),M.decodeVideoTexture&&c.enable(19),M.decodeVideoTextureEmissive&&c.enable(20),M.alphaToCoverage&&c.enable(21),S.push(c.mask)}function y(S){let M=p[S.type],C;if(M){let O=ls[M];C=iu.clone(O.uniforms)}else C=S.uniforms;return C}function b(S,M){let C;for(let O=0,B=h.length;O<B;O++){let V=h[O];if(V.cacheKey===M){C=V,++C.usedTimes;break}}return C===void 0&&(C=new sb(i,M,S,r),h.push(C)),C}function T(S){if(--S.usedTimes===0){let M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function A(S){l.remove(S)}function w(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:y,acquireProgram:b,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:w}}function ab(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let c=i.get(o);return c===void 0&&(c={},i.set(o,c)),c}function n(o){i.delete(o)}function s(o,c,l){i.get(o)[c]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function cb(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function rg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function og(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,d,p,x,g){let m=i[e];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:p,renderOrder:u.renderOrder,z:x,group:g},i[e]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=x,m.group=g),e++,m}function c(u,f,d,p,x,g){let m=o(u,f,d,p,x,g);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):t.push(m)}function l(u,f,d,p,x,g){let m=o(u,f,d,p,x,g);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):t.unshift(m)}function a(u,f){t.length>1&&t.sort(u||cb),n.length>1&&n.sort(f||rg),s.length>1&&s.sort(f||rg)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:h,sort:a}}function lb(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new og,i.set(n,[o])):s>=r.length?(o=new og,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function hb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new We};break;case"SpotLight":t={position:new D,direction:new D,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function ub(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var fb=0;function db(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function pb(i){let e=new hb,t=ub(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let a=0;a<9;a++)n.probe.push(new D);let s=new D,r=new ot,o=new ot;function c(a){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,p=0,x=0,g=0,m=0,_=0,v=0,y=0,b=0,T=0,A=0;a.sort(db);for(let S=0,M=a.length;S<M;S++){let C=a[S],O=C.color,B=C.intensity,V=C.distance,X=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=O.r*B,u+=O.g*B,f+=O.b*B;else if(C.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(C.sh.coefficients[F],B);A++}else if(C.isDirectionalLight){let F=e.get(C);if(F.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let H=C.shadow,k=t.get(C);k.shadowIntensity=H.intensity,k.shadowBias=H.bias,k.shadowNormalBias=H.normalBias,k.shadowRadius=H.radius,k.shadowMapSize=H.mapSize,n.directionalShadow[d]=k,n.directionalShadowMap[d]=X,n.directionalShadowMatrix[d]=C.shadow.matrix,_++}n.directional[d]=F,d++}else if(C.isSpotLight){let F=e.get(C);F.position.setFromMatrixPosition(C.matrixWorld),F.color.copy(O).multiplyScalar(B),F.distance=V,F.coneCos=Math.cos(C.angle),F.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),F.decay=C.decay,n.spot[x]=F;let H=C.shadow;if(C.map&&(n.spotLightMap[b]=C.map,b++,H.updateMatrices(C),C.castShadow&&T++),n.spotLightMatrix[x]=H.matrix,C.castShadow){let k=t.get(C);k.shadowIntensity=H.intensity,k.shadowBias=H.bias,k.shadowNormalBias=H.normalBias,k.shadowRadius=H.radius,k.shadowMapSize=H.mapSize,n.spotShadow[x]=k,n.spotShadowMap[x]=X,y++}x++}else if(C.isRectAreaLight){let F=e.get(C);F.color.copy(O).multiplyScalar(B),F.halfWidth.set(C.width*.5,0,0),F.halfHeight.set(0,C.height*.5,0),n.rectArea[g]=F,g++}else if(C.isPointLight){let F=e.get(C);if(F.color.copy(C.color).multiplyScalar(C.intensity),F.distance=C.distance,F.decay=C.decay,C.castShadow){let H=C.shadow,k=t.get(C);k.shadowIntensity=H.intensity,k.shadowBias=H.bias,k.shadowNormalBias=H.normalBias,k.shadowRadius=H.radius,k.shadowMapSize=H.mapSize,k.shadowCameraNear=H.camera.near,k.shadowCameraFar=H.camera.far,n.pointShadow[p]=k,n.pointShadowMap[p]=X,n.pointShadowMatrix[p]=C.shadow.matrix,v++}n.point[p]=F,p++}else if(C.isHemisphereLight){let F=e.get(C);F.skyColor.copy(C.color).multiplyScalar(B),F.groundColor.copy(C.groundColor).multiplyScalar(B),n.hemi[m]=F,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ze.LTC_FLOAT_1,n.rectAreaLTC2=ze.LTC_FLOAT_2):(n.rectAreaLTC1=ze.LTC_HALF_1,n.rectAreaLTC2=ze.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let w=n.hash;(w.directionalLength!==d||w.pointLength!==p||w.spotLength!==x||w.rectAreaLength!==g||w.hemiLength!==m||w.numDirectionalShadows!==_||w.numPointShadows!==v||w.numSpotShadows!==y||w.numSpotMaps!==b||w.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=y+b-T,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,w.directionalLength=d,w.pointLength=p,w.spotLength=x,w.rectAreaLength=g,w.hemiLength=m,w.numDirectionalShadows=_,w.numPointShadows=v,w.numSpotShadows=y,w.numSpotMaps=b,w.numLightProbes=A,n.version=fb++)}function l(a,h){let u=0,f=0,d=0,p=0,x=0,g=h.matrixWorldInverse;for(let m=0,_=a.length;m<_;m++){let v=a[m];if(v.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),u++}else if(v.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),d++}else if(v.isRectAreaLight){let y=n.rectArea[p];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),p++}else if(v.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),f++}else if(v.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:c,setupView:l,state:n}}function ag(i){let e=new pb(i),t=[],n=[];function s(h){a.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function c(){e.setup(t)}function l(h){e.setupView(t,h)}let a={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:a,setupLights:c,setupLightsView:l,pushLight:r,pushShadow:o}}function mb(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),c;return o===void 0?(c=new ag(i),e.set(s,[c])):r>=o.length?(c=new ag(i),o.push(c)):c=o[r],c}function n(){e=new WeakMap}return{get:t,dispose:n}}var gb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xb=`uniform sampler2D shadow_pass;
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
}`;function yb(i,e,t){let n=new nr,s=new _e,r=new _e,o=new ht,c=new nh({depthPacking:_0}),l=new ih,a={},h=t.maxTextureSize,u={[Mn]:Cn,[Cn]:Mn,[an]:an},f=new Rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:gb,fragmentShader:xb}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Lt;p.setAttribute("position",new Tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new dt(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qf;let m=this.type;this.render=function(T,A,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;let S=i.getRenderTarget(),M=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Ls),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let B=m!==cs&&this.type===cs,V=m===cs&&this.type!==cs;for(let X=0,F=T.length;X<F;X++){let H=T[X],k=H.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let $=k.getFrameExtents();if(s.multiply($),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,k.mapSize.y=r.y)),k.map===null||B===!0||V===!0){let se=this.type!==cs?{minFilter:Tn,magFilter:Tn}:{};k.map!==null&&k.map.dispose(),k.map=new Zn(s.x,s.y,se),k.map.texture.name=H.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();let K=k.getViewportCount();for(let se=0;se<K;se++){let Te=k.getViewport(se);o.set(r.x*Te.x,r.y*Te.y,r.x*Te.z,r.y*Te.w),O.viewport(o),k.updateMatrices(H,se),n=k.getFrustum(),y(A,w,k.camera,H,this.type)}k.isPointLightShadow!==!0&&this.type===cs&&_(k,w),k.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(S,M,C)};function _(T,A){let w=e.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Zn(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(A,null,w,f,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(A,null,w,d,x,null)}function v(T,A,w,S){let M=null,C=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)M=C;else if(M=w.isPointLight===!0?l:c,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let O=M.uuid,B=A.uuid,V=a[O];V===void 0&&(V={},a[O]=V);let X=V[B];X===void 0&&(X=M.clone(),V[B]=X,A.addEventListener("dispose",b)),M=X}if(M.visible=A.visible,M.wireframe=A.wireframe,S===cs?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:u[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,w.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let O=i.properties.get(M);O.light=w}return M}function y(T,A,w,S,M){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===cs)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);let B=e.update(T),V=T.material;if(Array.isArray(V)){let X=B.groups;for(let F=0,H=X.length;F<H;F++){let k=X[F],$=V[k.materialIndex];if($&&$.visible){let K=v(T,$,S,M);T.onBeforeShadow(i,T,A,w,B,K,k),i.renderBufferDirect(w,null,B,K,T,k),T.onAfterShadow(i,T,A,w,B,K,k)}}}else if(V.visible){let X=v(T,V,S,M);T.onBeforeShadow(i,T,A,w,B,X,null),i.renderBufferDirect(w,null,B,X,T,null),T.onAfterShadow(i,T,A,w,B,X,null)}}let O=T.children;for(let B=0,V=O.length;B<V;B++)y(O[B],A,w,S,M)}function b(T){T.target.removeEventListener("dispose",b);for(let w in a){let S=a[w],M=T.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var vb={[uh]:fh,[dh]:gh,[ph]:xh,[Er]:mh,[fh]:uh,[gh]:dh,[xh]:ph,[mh]:Er};function _b(i,e){function t(){let z=!1,Ee=new ht,Ne=null,ke=new ht(0,0,0,0);return{setMask:function(we){Ne!==we&&!z&&(i.colorMask(we,we,we,we),Ne=we)},setLocked:function(we){z=we},setClear:function(we,ce,Ye,tt,vt){vt===!0&&(we*=tt,ce*=tt,Ye*=tt),Ee.set(we,ce,Ye,tt),ke.equals(Ee)===!1&&(i.clearColor(we,ce,Ye,tt),ke.copy(Ee))},reset:function(){z=!1,Ne=null,ke.set(-1,0,0,0)}}}function n(){let z=!1,Ee=!1,Ne=null,ke=null,we=null;return{setReversed:function(ce){if(Ee!==ce){let Ye=e.get("EXT_clip_control");ce?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT),Ee=ce;let tt=we;we=null,this.setClear(tt)}},getReversed:function(){return Ee},setTest:function(ce){ce?Z(i.DEPTH_TEST):ae(i.DEPTH_TEST)},setMask:function(ce){Ne!==ce&&!z&&(i.depthMask(ce),Ne=ce)},setFunc:function(ce){if(Ee&&(ce=vb[ce]),ke!==ce){switch(ce){case uh:i.depthFunc(i.NEVER);break;case fh:i.depthFunc(i.ALWAYS);break;case dh:i.depthFunc(i.LESS);break;case Er:i.depthFunc(i.LEQUAL);break;case ph:i.depthFunc(i.EQUAL);break;case mh:i.depthFunc(i.GEQUAL);break;case gh:i.depthFunc(i.GREATER);break;case xh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ke=ce}},setLocked:function(ce){z=ce},setClear:function(ce){we!==ce&&(Ee&&(ce=1-ce),i.clearDepth(ce),we=ce)},reset:function(){z=!1,Ne=null,ke=null,we=null,Ee=!1}}}function s(){let z=!1,Ee=null,Ne=null,ke=null,we=null,ce=null,Ye=null,tt=null,vt=null;return{setTest:function(wt){z||(wt?Z(i.STENCIL_TEST):ae(i.STENCIL_TEST))},setMask:function(wt){Ee!==wt&&!z&&(i.stencilMask(wt),Ee=wt)},setFunc:function(wt,fn,on){(Ne!==wt||ke!==fn||we!==on)&&(i.stencilFunc(wt,fn,on),Ne=wt,ke=fn,we=on)},setOp:function(wt,fn,on){(ce!==wt||Ye!==fn||tt!==on)&&(i.stencilOp(wt,fn,on),ce=wt,Ye=fn,tt=on)},setLocked:function(wt){z=wt},setClear:function(wt){vt!==wt&&(i.clearStencil(wt),vt=wt)},reset:function(){z=!1,Ee=null,Ne=null,ke=null,we=null,ce=null,Ye=null,tt=null,vt=null}}}let r=new t,o=new n,c=new s,l=new WeakMap,a=new WeakMap,h={},u={},f=new WeakMap,d=[],p=null,x=!1,g=null,m=null,_=null,v=null,y=null,b=null,T=null,A=new We(0,0,0),w=0,S=!1,M=null,C=null,O=null,B=null,V=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,H=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(k)[1]),F=H>=1):k.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),F=H>=2);let $=null,K={},se=i.getParameter(i.SCISSOR_BOX),Te=i.getParameter(i.VIEWPORT),De=new ht().fromArray(se),ye=new ht().fromArray(Te);function Ue(z,Ee,Ne,ke){let we=new Uint8Array(4),ce=i.createTexture();i.bindTexture(z,ce),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ye=0;Ye<Ne;Ye++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(Ee,0,i.RGBA,1,1,ke,0,i.RGBA,i.UNSIGNED_BYTE,we):i.texImage2D(Ee+Ye,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,we);return ce}let J={};J[i.TEXTURE_2D]=Ue(i.TEXTURE_2D,i.TEXTURE_2D,1),J[i.TEXTURE_CUBE_MAP]=Ue(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[i.TEXTURE_2D_ARRAY]=Ue(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),J[i.TEXTURE_3D]=Ue(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),c.setClear(0),Z(i.DEPTH_TEST),o.setFunc(Er),ie(!1),re($f),Z(i.CULL_FACE),he(Ls);function Z(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function ae(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function ge(z,Ee){return u[z]!==Ee?(i.bindFramebuffer(z,Ee),u[z]=Ee,z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Ee),z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Ee),!0):!1}function ue(z,Ee){let Ne=d,ke=!1;if(z){Ne=f.get(Ee),Ne===void 0&&(Ne=[],f.set(Ee,Ne));let we=z.textures;if(Ne.length!==we.length||Ne[0]!==i.COLOR_ATTACHMENT0){for(let ce=0,Ye=we.length;ce<Ye;ce++)Ne[ce]=i.COLOR_ATTACHMENT0+ce;Ne.length=we.length,ke=!0}}else Ne[0]!==i.BACK&&(Ne[0]=i.BACK,ke=!0);ke&&i.drawBuffers(Ne)}function de(z){return p!==z?(i.useProgram(z),p=z,!0):!1}let Pe={[er]:i.FUNC_ADD,[Xm]:i.FUNC_SUBTRACT,[qm]:i.FUNC_REVERSE_SUBTRACT};Pe[Ym]=i.MIN,Pe[Km]=i.MAX;let U={[Zm]:i.ZERO,[jm]:i.ONE,[Jm]:i.SRC_COLOR,[zl]:i.SRC_ALPHA,[i0]:i.SRC_ALPHA_SATURATE,[t0]:i.DST_COLOR,[Qm]:i.DST_ALPHA,[$m]:i.ONE_MINUS_SRC_COLOR,[Vl]:i.ONE_MINUS_SRC_ALPHA,[n0]:i.ONE_MINUS_DST_COLOR,[e0]:i.ONE_MINUS_DST_ALPHA,[s0]:i.CONSTANT_COLOR,[r0]:i.ONE_MINUS_CONSTANT_COLOR,[o0]:i.CONSTANT_ALPHA,[a0]:i.ONE_MINUS_CONSTANT_ALPHA};function he(z,Ee,Ne,ke,we,ce,Ye,tt,vt,wt){if(z===Ls){x===!0&&(ae(i.BLEND),x=!1);return}if(x===!1&&(Z(i.BLEND),x=!0),z!==Wm){if(z!==g||wt!==S){if((m!==er||y!==er)&&(i.blendEquation(i.FUNC_ADD),m=er,y=er),wt)switch(z){case Ar:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case In:i.blendFunc(i.ONE,i.ONE);break;case ed:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case td:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Ar:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case In:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ed:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case td:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}_=null,v=null,b=null,T=null,A.set(0,0,0),w=0,g=z,S=wt}return}we=we||Ee,ce=ce||Ne,Ye=Ye||ke,(Ee!==m||we!==y)&&(i.blendEquationSeparate(Pe[Ee],Pe[we]),m=Ee,y=we),(Ne!==_||ke!==v||ce!==b||Ye!==T)&&(i.blendFuncSeparate(U[Ne],U[ke],U[ce],U[Ye]),_=Ne,v=ke,b=ce,T=Ye),(tt.equals(A)===!1||vt!==w)&&(i.blendColor(tt.r,tt.g,tt.b,vt),A.copy(tt),w=vt),g=z,S=!1}function le(z,Ee){z.side===an?ae(i.CULL_FACE):Z(i.CULL_FACE);let Ne=z.side===Cn;Ee&&(Ne=!Ne),ie(Ne),z.blending===Ar&&z.transparent===!1?he(Ls):he(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let ke=z.stencilWrite;c.setTest(ke),ke&&(c.setMask(z.stencilWriteMask),c.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),c.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Se(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?Z(i.SAMPLE_ALPHA_TO_COVERAGE):ae(i.SAMPLE_ALPHA_TO_COVERAGE)}function ie(z){M!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),M=z)}function re(z){z!==Vm?(Z(i.CULL_FACE),z!==C&&(z===$f?i.cullFace(i.BACK):z===Hm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ae(i.CULL_FACE),C=z}function be(z){z!==O&&(F&&i.lineWidth(z),O=z)}function Se(z,Ee,Ne){z?(Z(i.POLYGON_OFFSET_FILL),(B!==Ee||V!==Ne)&&(i.polygonOffset(Ee,Ne),B=Ee,V=Ne)):ae(i.POLYGON_OFFSET_FILL)}function Ce(z){z?Z(i.SCISSOR_TEST):ae(i.SCISSOR_TEST)}function at(z){z===void 0&&(z=i.TEXTURE0+X-1),$!==z&&(i.activeTexture(z),$=z)}function Qe(z,Ee,Ne){Ne===void 0&&($===null?Ne=i.TEXTURE0+X-1:Ne=$);let ke=K[Ne];ke===void 0&&(ke={type:void 0,texture:void 0},K[Ne]=ke),(ke.type!==z||ke.texture!==Ee)&&($!==Ne&&(i.activeTexture(Ne),$=Ne),i.bindTexture(z,Ee||J[z]),ke.type=z,ke.texture=Ee)}function N(){let z=K[$];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function E(){try{i.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Y(){try{i.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ne(){try{i.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function G(){try{i.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Q(){try{i.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function fe(){try{i.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Me(){try{i.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ie(){try{i.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Fe(){try{i.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function xe(){try{i.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function pe(z){De.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),De.copy(z))}function me(z){ye.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),ye.copy(z))}function Oe(z,Ee){let Ne=a.get(Ee);Ne===void 0&&(Ne=new WeakMap,a.set(Ee,Ne));let ke=Ne.get(z);ke===void 0&&(ke=i.getUniformBlockIndex(Ee,z.name),Ne.set(z,ke))}function Le(z,Ee){let ke=a.get(Ee).get(z);l.get(Ee)!==ke&&(i.uniformBlockBinding(Ee,ke,z.__bindingPointIndex),l.set(Ee,ke))}function Be(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},$=null,K={},u={},f=new WeakMap,d=[],p=null,x=!1,g=null,m=null,_=null,v=null,y=null,b=null,T=null,A=new We(0,0,0),w=0,S=!1,M=null,C=null,O=null,B=null,V=null,De.set(0,0,i.canvas.width,i.canvas.height),ye.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),c.reset()}return{buffers:{color:r,depth:o,stencil:c},enable:Z,disable:ae,bindFramebuffer:ge,drawBuffers:ue,useProgram:de,setBlending:he,setMaterial:le,setFlipSided:ie,setCullFace:re,setLineWidth:be,setPolygonOffset:Se,setScissorTest:Ce,activeTexture:at,bindTexture:Qe,unbindTexture:N,compressedTexImage2D:E,compressedTexImage3D:Y,texImage2D:Fe,texImage3D:xe,updateUBOMapping:Oe,uniformBlockBinding:Le,texStorage2D:Me,texStorage3D:Ie,texSubImage2D:ne,texSubImage3D:G,compressedTexSubImage2D:Q,compressedTexSubImage3D:fe,scissor:pe,viewport:me,reset:Be}}function Mb(i,e,t,n,s,r,o){let c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),a=new _e,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(N,E){return d?new OffscreenCanvas(N,E):zo("canvas")}function x(N,E,Y){let ne=1,G=Qe(N);if((G.width>Y||G.height>Y)&&(ne=Y/Math.max(G.width,G.height)),ne<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let Q=Math.floor(ne*G.width),fe=Math.floor(ne*G.height);u===void 0&&(u=p(Q,fe));let Me=E?p(Q,fe):u;return Me.width=Q,Me.height=fe,Me.getContext("2d").drawImage(N,0,0,Q,fe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+G.width+"x"+G.height+") to ("+Q+"x"+fe+")."),Me}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+G.width+"x"+G.height+")."),N;return N}function g(N){return N.generateMipmaps}function m(N){i.generateMipmap(N)}function _(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(N,E,Y,ne,G=!1){if(N!==null){if(i[N]!==void 0)return i[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Q=E;if(E===i.RED&&(Y===i.FLOAT&&(Q=i.R32F),Y===i.HALF_FLOAT&&(Q=i.R16F),Y===i.UNSIGNED_BYTE&&(Q=i.R8)),E===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(Q=i.R8UI),Y===i.UNSIGNED_SHORT&&(Q=i.R16UI),Y===i.UNSIGNED_INT&&(Q=i.R32UI),Y===i.BYTE&&(Q=i.R8I),Y===i.SHORT&&(Q=i.R16I),Y===i.INT&&(Q=i.R32I)),E===i.RG&&(Y===i.FLOAT&&(Q=i.RG32F),Y===i.HALF_FLOAT&&(Q=i.RG16F),Y===i.UNSIGNED_BYTE&&(Q=i.RG8)),E===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(Q=i.RG8UI),Y===i.UNSIGNED_SHORT&&(Q=i.RG16UI),Y===i.UNSIGNED_INT&&(Q=i.RG32UI),Y===i.BYTE&&(Q=i.RG8I),Y===i.SHORT&&(Q=i.RG16I),Y===i.INT&&(Q=i.RG32I)),E===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),Y===i.UNSIGNED_INT&&(Q=i.RGB32UI),Y===i.BYTE&&(Q=i.RGB8I),Y===i.SHORT&&(Q=i.RGB16I),Y===i.INT&&(Q=i.RGB32I)),E===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),Y===i.UNSIGNED_INT&&(Q=i.RGBA32UI),Y===i.BYTE&&(Q=i.RGBA8I),Y===i.SHORT&&(Q=i.RGBA16I),Y===i.INT&&(Q=i.RGBA32I)),E===i.RGB&&(Y===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),E===i.RGBA){let fe=G?qa:St.getTransfer(ne);Y===i.FLOAT&&(Q=i.RGBA32F),Y===i.HALF_FLOAT&&(Q=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(Q=fe===Nt?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function y(N,E){let Y;return N?E===null||E===rr||E===Qo?Y=i.DEPTH24_STENCIL8:E===wi?Y=i.DEPTH32F_STENCIL8:E===$o&&(Y=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===rr||E===Qo?Y=i.DEPTH_COMPONENT24:E===wi?Y=i.DEPTH_COMPONENT32F:E===$o&&(Y=i.DEPTH_COMPONENT16),Y}function b(N,E){return g(N)===!0||N.isFramebufferTexture&&N.minFilter!==Tn&&N.minFilter!==An?Math.log2(Math.max(E.width,E.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?E.mipmaps.length:1}function T(N){let E=N.target;E.removeEventListener("dispose",T),w(E),E.isVideoTexture&&h.delete(E)}function A(N){let E=N.target;E.removeEventListener("dispose",A),M(E)}function w(N){let E=n.get(N);if(E.__webglInit===void 0)return;let Y=N.source,ne=f.get(Y);if(ne){let G=ne[E.__cacheKey];G.usedTimes--,G.usedTimes===0&&S(N),Object.keys(ne).length===0&&f.delete(Y)}n.remove(N)}function S(N){let E=n.get(N);i.deleteTexture(E.__webglTexture);let Y=N.source,ne=f.get(Y);delete ne[E.__cacheKey],o.memory.textures--}function M(N){let E=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(E.__webglFramebuffer[ne]))for(let G=0;G<E.__webglFramebuffer[ne].length;G++)i.deleteFramebuffer(E.__webglFramebuffer[ne][G]);else i.deleteFramebuffer(E.__webglFramebuffer[ne]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[ne])}else{if(Array.isArray(E.__webglFramebuffer))for(let ne=0;ne<E.__webglFramebuffer.length;ne++)i.deleteFramebuffer(E.__webglFramebuffer[ne]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ne=0;ne<E.__webglColorRenderbuffer.length;ne++)E.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[ne]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let Y=N.textures;for(let ne=0,G=Y.length;ne<G;ne++){let Q=n.get(Y[ne]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),o.memory.textures--),n.remove(Y[ne])}n.remove(N)}let C=0;function O(){C=0}function B(){let N=C;return N>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+s.maxTextures),C+=1,N}function V(N){let E=[];return E.push(N.wrapS),E.push(N.wrapT),E.push(N.wrapR||0),E.push(N.magFilter),E.push(N.minFilter),E.push(N.anisotropy),E.push(N.internalFormat),E.push(N.format),E.push(N.type),E.push(N.generateMipmaps),E.push(N.premultiplyAlpha),E.push(N.flipY),E.push(N.unpackAlignment),E.push(N.colorSpace),E.join()}function X(N,E){let Y=n.get(N);if(N.isVideoTexture&&Ce(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&Y.__version!==N.version){let ne=N.image;if(ne===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(Y,N,E);return}}else N.isExternalTexture&&(Y.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+E)}function F(N,E){let Y=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Y.__version!==N.version){J(Y,N,E);return}t.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+E)}function H(N,E){let Y=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Y.__version!==N.version){J(Y,N,E);return}t.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+E)}function k(N,E){let Y=n.get(N);if(N.version>0&&Y.__version!==N.version){Z(Y,N,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+E)}let $={[ns]:i.REPEAT,[es]:i.CLAMP_TO_EDGE,[Bo]:i.MIRRORED_REPEAT},K={[Tn]:i.NEAREST,[Mh]:i.NEAREST_MIPMAP_NEAREST,[Zr]:i.NEAREST_MIPMAP_LINEAR,[An]:i.LINEAR,[Jo]:i.LINEAR_MIPMAP_NEAREST,[ki]:i.LINEAR_MIPMAP_LINEAR},se={[b0]:i.NEVER,[R0]:i.ALWAYS,[S0]:i.LESS,[ud]:i.LEQUAL,[w0]:i.EQUAL,[E0]:i.GEQUAL,[T0]:i.GREATER,[A0]:i.NOTEQUAL};function Te(N,E){if(E.type===wi&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===An||E.magFilter===Jo||E.magFilter===Zr||E.magFilter===ki||E.minFilter===An||E.minFilter===Jo||E.minFilter===Zr||E.minFilter===ki)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,$[E.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,$[E.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,$[E.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,K[E.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,K[E.minFilter]),E.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,se[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Tn||E.minFilter!==Zr&&E.minFilter!==ki||E.type===wi&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");i.texParameterf(N,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function De(N,E){let Y=!1;N.__webglInit===void 0&&(N.__webglInit=!0,E.addEventListener("dispose",T));let ne=E.source,G=f.get(ne);G===void 0&&(G={},f.set(ne,G));let Q=V(E);if(Q!==N.__cacheKey){G[Q]===void 0&&(G[Q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),G[Q].usedTimes++;let fe=G[N.__cacheKey];fe!==void 0&&(G[N.__cacheKey].usedTimes--,fe.usedTimes===0&&S(E)),N.__cacheKey=Q,N.__webglTexture=G[Q].texture}return Y}function ye(N,E,Y){return Math.floor(Math.floor(N/Y)/E)}function Ue(N,E,Y,ne){let Q=N.updateRanges;if(Q.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,Y,ne,E.data);else{Q.sort((xe,pe)=>xe.start-pe.start);let fe=0;for(let xe=1;xe<Q.length;xe++){let pe=Q[fe],me=Q[xe],Oe=pe.start+pe.count,Le=ye(me.start,E.width,4),Be=ye(pe.start,E.width,4);me.start<=Oe+1&&Le===Be&&ye(me.start+me.count-1,E.width,4)===Le?pe.count=Math.max(pe.count,me.start+me.count-pe.start):(++fe,Q[fe]=me)}Q.length=fe+1;let Me=i.getParameter(i.UNPACK_ROW_LENGTH),Ie=i.getParameter(i.UNPACK_SKIP_PIXELS),Fe=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let xe=0,pe=Q.length;xe<pe;xe++){let me=Q[xe],Oe=Math.floor(me.start/4),Le=Math.ceil(me.count/4),Be=Oe%E.width,z=Math.floor(Oe/E.width),Ee=Le,Ne=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Be),i.pixelStorei(i.UNPACK_SKIP_ROWS,z),t.texSubImage2D(i.TEXTURE_2D,0,Be,z,Ee,Ne,Y,ne,E.data)}N.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Me),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ie),i.pixelStorei(i.UNPACK_SKIP_ROWS,Fe)}}function J(N,E,Y){let ne=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ne=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ne=i.TEXTURE_3D);let G=De(N,E),Q=E.source;t.bindTexture(ne,N.__webglTexture,i.TEXTURE0+Y);let fe=n.get(Q);if(Q.version!==fe.__version||G===!0){t.activeTexture(i.TEXTURE0+Y);let Me=St.getPrimaries(St.workingColorSpace),Ie=E.colorSpace===Ns?null:St.getPrimaries(E.colorSpace),Fe=E.colorSpace===Ns||Me===Ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);let xe=x(E.image,!1,s.maxTextureSize);xe=at(E,xe);let pe=r.convert(E.format,E.colorSpace),me=r.convert(E.type),Oe=v(E.internalFormat,pe,me,E.colorSpace,E.isVideoTexture);Te(ne,E);let Le,Be=E.mipmaps,z=E.isVideoTexture!==!0,Ee=fe.__version===void 0||G===!0,Ne=Q.dataReady,ke=b(E,xe);if(E.isDepthTexture)Oe=y(E.format===ea,E.type),Ee&&(z?t.texStorage2D(i.TEXTURE_2D,1,Oe,xe.width,xe.height):t.texImage2D(i.TEXTURE_2D,0,Oe,xe.width,xe.height,0,pe,me,null));else if(E.isDataTexture)if(Be.length>0){z&&Ee&&t.texStorage2D(i.TEXTURE_2D,ke,Oe,Be[0].width,Be[0].height);for(let we=0,ce=Be.length;we<ce;we++)Le=Be[we],z?Ne&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,Le.width,Le.height,pe,me,Le.data):t.texImage2D(i.TEXTURE_2D,we,Oe,Le.width,Le.height,0,pe,me,Le.data);E.generateMipmaps=!1}else z?(Ee&&t.texStorage2D(i.TEXTURE_2D,ke,Oe,xe.width,xe.height),Ne&&Ue(E,xe,pe,me)):t.texImage2D(i.TEXTURE_2D,0,Oe,xe.width,xe.height,0,pe,me,xe.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){z&&Ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ke,Oe,Be[0].width,Be[0].height,xe.depth);for(let we=0,ce=Be.length;we<ce;we++)if(Le=Be[we],E.format!==ui)if(pe!==null)if(z){if(Ne)if(E.layerUpdates.size>0){let Ye=vd(Le.width,Le.height,E.format,E.type);for(let tt of E.layerUpdates){let vt=Le.data.subarray(tt*Ye/Le.data.BYTES_PER_ELEMENT,(tt+1)*Ye/Le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,tt,Le.width,Le.height,1,pe,vt)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,0,Le.width,Le.height,xe.depth,pe,Le.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,we,Oe,Le.width,Le.height,xe.depth,0,Le.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?Ne&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,0,Le.width,Le.height,xe.depth,pe,me,Le.data):t.texImage3D(i.TEXTURE_2D_ARRAY,we,Oe,Le.width,Le.height,xe.depth,0,pe,me,Le.data)}else{z&&Ee&&t.texStorage2D(i.TEXTURE_2D,ke,Oe,Be[0].width,Be[0].height);for(let we=0,ce=Be.length;we<ce;we++)Le=Be[we],E.format!==ui?pe!==null?z?Ne&&t.compressedTexSubImage2D(i.TEXTURE_2D,we,0,0,Le.width,Le.height,pe,Le.data):t.compressedTexImage2D(i.TEXTURE_2D,we,Oe,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?Ne&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,Le.width,Le.height,pe,me,Le.data):t.texImage2D(i.TEXTURE_2D,we,Oe,Le.width,Le.height,0,pe,me,Le.data)}else if(E.isDataArrayTexture)if(z){if(Ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ke,Oe,xe.width,xe.height,xe.depth),Ne)if(E.layerUpdates.size>0){let we=vd(xe.width,xe.height,E.format,E.type);for(let ce of E.layerUpdates){let Ye=xe.data.subarray(ce*we/xe.data.BYTES_PER_ELEMENT,(ce+1)*we/xe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ce,xe.width,xe.height,1,pe,me,Ye)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,xe.width,xe.height,xe.depth,pe,me,xe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Oe,xe.width,xe.height,xe.depth,0,pe,me,xe.data);else if(E.isData3DTexture)z?(Ee&&t.texStorage3D(i.TEXTURE_3D,ke,Oe,xe.width,xe.height,xe.depth),Ne&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,xe.width,xe.height,xe.depth,pe,me,xe.data)):t.texImage3D(i.TEXTURE_3D,0,Oe,xe.width,xe.height,xe.depth,0,pe,me,xe.data);else if(E.isFramebufferTexture){if(Ee)if(z)t.texStorage2D(i.TEXTURE_2D,ke,Oe,xe.width,xe.height);else{let we=xe.width,ce=xe.height;for(let Ye=0;Ye<ke;Ye++)t.texImage2D(i.TEXTURE_2D,Ye,Oe,we,ce,0,pe,me,null),we>>=1,ce>>=1}}else if(Be.length>0){if(z&&Ee){let we=Qe(Be[0]);t.texStorage2D(i.TEXTURE_2D,ke,Oe,we.width,we.height)}for(let we=0,ce=Be.length;we<ce;we++)Le=Be[we],z?Ne&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,pe,me,Le):t.texImage2D(i.TEXTURE_2D,we,Oe,pe,me,Le);E.generateMipmaps=!1}else if(z){if(Ee){let we=Qe(xe);t.texStorage2D(i.TEXTURE_2D,ke,Oe,we.width,we.height)}Ne&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pe,me,xe)}else t.texImage2D(i.TEXTURE_2D,0,Oe,pe,me,xe);g(E)&&m(ne),fe.__version=Q.version,E.onUpdate&&E.onUpdate(E)}N.__version=E.version}function Z(N,E,Y){if(E.image.length!==6)return;let ne=De(N,E),G=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+Y);let Q=n.get(G);if(G.version!==Q.__version||ne===!0){t.activeTexture(i.TEXTURE0+Y);let fe=St.getPrimaries(St.workingColorSpace),Me=E.colorSpace===Ns?null:St.getPrimaries(E.colorSpace),Ie=E.colorSpace===Ns||fe===Me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let Fe=E.isCompressedTexture||E.image[0].isCompressedTexture,xe=E.image[0]&&E.image[0].isDataTexture,pe=[];for(let ce=0;ce<6;ce++)!Fe&&!xe?pe[ce]=x(E.image[ce],!0,s.maxCubemapSize):pe[ce]=xe?E.image[ce].image:E.image[ce],pe[ce]=at(E,pe[ce]);let me=pe[0],Oe=r.convert(E.format,E.colorSpace),Le=r.convert(E.type),Be=v(E.internalFormat,Oe,Le,E.colorSpace),z=E.isVideoTexture!==!0,Ee=Q.__version===void 0||ne===!0,Ne=G.dataReady,ke=b(E,me);Te(i.TEXTURE_CUBE_MAP,E);let we;if(Fe){z&&Ee&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ke,Be,me.width,me.height);for(let ce=0;ce<6;ce++){we=pe[ce].mipmaps;for(let Ye=0;Ye<we.length;Ye++){let tt=we[Ye];E.format!==ui?Oe!==null?z?Ne&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ye,0,0,tt.width,tt.height,Oe,tt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ye,Be,tt.width,tt.height,0,tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?Ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ye,0,0,tt.width,tt.height,Oe,Le,tt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ye,Be,tt.width,tt.height,0,Oe,Le,tt.data)}}}else{if(we=E.mipmaps,z&&Ee){we.length>0&&ke++;let ce=Qe(pe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ke,Be,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(xe){z?Ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,pe[ce].width,pe[ce].height,Oe,Le,pe[ce].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Be,pe[ce].width,pe[ce].height,0,Oe,Le,pe[ce].data);for(let Ye=0;Ye<we.length;Ye++){let vt=we[Ye].image[ce].image;z?Ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ye+1,0,0,vt.width,vt.height,Oe,Le,vt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ye+1,Be,vt.width,vt.height,0,Oe,Le,vt.data)}}else{z?Ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Oe,Le,pe[ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Be,Oe,Le,pe[ce]);for(let Ye=0;Ye<we.length;Ye++){let tt=we[Ye];z?Ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ye+1,0,0,Oe,Le,tt.image[ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ye+1,Be,Oe,Le,tt.image[ce])}}}g(E)&&m(i.TEXTURE_CUBE_MAP),Q.__version=G.version,E.onUpdate&&E.onUpdate(E)}N.__version=E.version}function ae(N,E,Y,ne,G,Q){let fe=r.convert(Y.format,Y.colorSpace),Me=r.convert(Y.type),Ie=v(Y.internalFormat,fe,Me,Y.colorSpace),Fe=n.get(E),xe=n.get(Y);if(xe.__renderTarget=E,!Fe.__hasExternalTextures){let pe=Math.max(1,E.width>>Q),me=Math.max(1,E.height>>Q);G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?t.texImage3D(G,Q,Ie,pe,me,E.depth,0,fe,Me,null):t.texImage2D(G,Q,Ie,pe,me,0,fe,Me,null)}t.bindFramebuffer(i.FRAMEBUFFER,N),Se(E)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,G,xe.__webglTexture,0,be(E)):(G===i.TEXTURE_2D||G>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&G<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ne,G,xe.__webglTexture,Q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ge(N,E,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,N),E.depthBuffer){let ne=E.depthTexture,G=ne&&ne.isDepthTexture?ne.type:null,Q=y(E.stencilBuffer,G),fe=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=be(E);Se(E)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me,Q,E.width,E.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me,Q,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Q,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,N)}else{let ne=E.textures;for(let G=0;G<ne.length;G++){let Q=ne[G],fe=r.convert(Q.format,Q.colorSpace),Me=r.convert(Q.type),Ie=v(Q.internalFormat,fe,Me,Q.colorSpace),Fe=be(E);Y&&Se(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe,Ie,E.width,E.height):Se(E)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Fe,Ie,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Ie,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ue(N,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,N),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ne=n.get(E.depthTexture);ne.__renderTarget=E,(!ne.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),X(E.depthTexture,0);let G=ne.__webglTexture,Q=be(E);if(E.depthTexture.format===ko)Se(E)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,G,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,G,0);else if(E.depthTexture.format===ea)Se(E)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,G,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,G,0);else throw new Error("Unknown depthTexture format")}function de(N){let E=n.get(N),Y=N.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==N.depthTexture){let ne=N.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ne){let G=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ne.removeEventListener("dispose",G)};ne.addEventListener("dispose",G),E.__depthDisposeCallback=G}E.__boundDepthTexture=ne}if(N.depthTexture&&!E.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");let ne=N.texture.mipmaps;ne&&ne.length>0?ue(E.__webglFramebuffer[0],N):ue(E.__webglFramebuffer,N)}else if(Y){E.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[ne]),E.__webglDepthbuffer[ne]===void 0)E.__webglDepthbuffer[ne]=i.createRenderbuffer(),ge(E.__webglDepthbuffer[ne],N,!1);else{let G=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=E.__webglDepthbuffer[ne];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,G,i.RENDERBUFFER,Q)}}else{let ne=N.texture.mipmaps;if(ne&&ne.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),ge(E.__webglDepthbuffer,N,!1);else{let G=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,G,i.RENDERBUFFER,Q)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Pe(N,E,Y){let ne=n.get(N);E!==void 0&&ae(ne.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&de(N)}function U(N){let E=N.texture,Y=n.get(N),ne=n.get(E);N.addEventListener("dispose",A);let G=N.textures,Q=N.isWebGLCubeRenderTarget===!0,fe=G.length>1;if(fe||(ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture()),ne.__version=E.version,o.memory.textures++),Q){Y.__webglFramebuffer=[];for(let Me=0;Me<6;Me++)if(E.mipmaps&&E.mipmaps.length>0){Y.__webglFramebuffer[Me]=[];for(let Ie=0;Ie<E.mipmaps.length;Ie++)Y.__webglFramebuffer[Me][Ie]=i.createFramebuffer()}else Y.__webglFramebuffer[Me]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){Y.__webglFramebuffer=[];for(let Me=0;Me<E.mipmaps.length;Me++)Y.__webglFramebuffer[Me]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(fe)for(let Me=0,Ie=G.length;Me<Ie;Me++){let Fe=n.get(G[Me]);Fe.__webglTexture===void 0&&(Fe.__webglTexture=i.createTexture(),o.memory.textures++)}if(N.samples>0&&Se(N)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let Me=0;Me<G.length;Me++){let Ie=G[Me];Y.__webglColorRenderbuffer[Me]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[Me]);let Fe=r.convert(Ie.format,Ie.colorSpace),xe=r.convert(Ie.type),pe=v(Ie.internalFormat,Fe,xe,Ie.colorSpace,N.isXRRenderTarget===!0),me=be(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,me,pe,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,Y.__webglColorRenderbuffer[Me])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),ge(Y.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),Te(i.TEXTURE_CUBE_MAP,E);for(let Me=0;Me<6;Me++)if(E.mipmaps&&E.mipmaps.length>0)for(let Ie=0;Ie<E.mipmaps.length;Ie++)ae(Y.__webglFramebuffer[Me][Ie],N,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ie);else ae(Y.__webglFramebuffer[Me],N,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0);g(E)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(fe){for(let Me=0,Ie=G.length;Me<Ie;Me++){let Fe=G[Me],xe=n.get(Fe),pe=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(pe=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(pe,xe.__webglTexture),Te(pe,Fe),ae(Y.__webglFramebuffer,N,Fe,i.COLOR_ATTACHMENT0+Me,pe,0),g(Fe)&&m(pe)}t.unbindTexture()}else{let Me=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Me=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Me,ne.__webglTexture),Te(Me,E),E.mipmaps&&E.mipmaps.length>0)for(let Ie=0;Ie<E.mipmaps.length;Ie++)ae(Y.__webglFramebuffer[Ie],N,E,i.COLOR_ATTACHMENT0,Me,Ie);else ae(Y.__webglFramebuffer,N,E,i.COLOR_ATTACHMENT0,Me,0);g(E)&&m(Me),t.unbindTexture()}N.depthBuffer&&de(N)}function he(N){let E=N.textures;for(let Y=0,ne=E.length;Y<ne;Y++){let G=E[Y];if(g(G)){let Q=_(N),fe=n.get(G).__webglTexture;t.bindTexture(Q,fe),m(Q),t.unbindTexture()}}}let le=[],ie=[];function re(N){if(N.samples>0){if(Se(N)===!1){let E=N.textures,Y=N.width,ne=N.height,G=i.COLOR_BUFFER_BIT,Q=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=n.get(N),Me=E.length>1;if(Me)for(let Fe=0;Fe<E.length;Fe++)t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer);let Ie=N.texture.mipmaps;Ie&&Ie.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let Fe=0;Fe<E.length;Fe++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(G|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(G|=i.STENCIL_BUFFER_BIT)),Me){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,fe.__webglColorRenderbuffer[Fe]);let xe=n.get(E[Fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,xe,0)}i.blitFramebuffer(0,0,Y,ne,0,0,Y,ne,G,i.NEAREST),l===!0&&(le.length=0,ie.length=0,le.push(i.COLOR_ATTACHMENT0+Fe),N.depthBuffer&&N.resolveDepthBuffer===!1&&(le.push(Q),ie.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ie)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,le))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Me)for(let Fe=0;Fe<E.length;Fe++){t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.RENDERBUFFER,fe.__webglColorRenderbuffer[Fe]);let xe=n.get(E[Fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.TEXTURE_2D,xe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&l){let E=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function be(N){return Math.min(s.maxSamples,N.samples)}function Se(N){let E=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ce(N){let E=o.render.frame;h.get(N)!==E&&(h.set(N,E),N.update())}function at(N,E){let Y=N.colorSpace,ne=N.format,G=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||Y!==En&&Y!==Ns&&(St.getTransfer(Y)===Nt?(ne!==ui||G!==hi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),E}function Qe(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(a.width=N.naturalWidth||N.width,a.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(a.width=N.displayWidth,a.height=N.displayHeight):(a.width=N.width,a.height=N.height),a}this.allocateTextureUnit=B,this.resetTextureUnits=O,this.setTexture2D=X,this.setTexture2DArray=F,this.setTexture3D=H,this.setTextureCube=k,this.rebindTextures=Pe,this.setupRenderTarget=U,this.updateRenderTargetMipmap=he,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=Se}function bb(i,e){function t(n,s=Ns){let r,o=St.getTransfer(s);if(n===hi)return i.UNSIGNED_BYTE;if(n===Sh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===wh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===rd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===od)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===id)return i.BYTE;if(n===sd)return i.SHORT;if(n===$o)return i.UNSIGNED_SHORT;if(n===bh)return i.INT;if(n===rr)return i.UNSIGNED_INT;if(n===wi)return i.FLOAT;if(n===or)return i.HALF_FLOAT;if(n===ad)return i.ALPHA;if(n===cd)return i.RGB;if(n===ui)return i.RGBA;if(n===ko)return i.DEPTH_COMPONENT;if(n===ea)return i.DEPTH_STENCIL;if(n===ta)return i.RED;if(n===Th)return i.RED_INTEGER;if(n===ld)return i.RG;if(n===Ah)return i.RG_INTEGER;if(n===Eh)return i.RGBA_INTEGER;if(n===Cc||n===Ic||n===Pc||n===Lc)if(o===Nt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Cc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ic)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Pc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Lc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Cc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ic)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Pc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Lc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Rh||n===Ch||n===Ih||n===Ph)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Rh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ch)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ih)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ph)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Lh||n===Dh||n===Nh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Lh||n===Dh)return o===Nt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Nh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Uh||n===Fh||n===Oh||n===Bh||n===kh||n===zh||n===Vh||n===Hh||n===Gh||n===Wh||n===Xh||n===qh||n===Yh||n===Kh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Uh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Oh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===kh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===zh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Vh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Hh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Gh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===qh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Kh)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Zh||n===jh||n===Jh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Zh)return o===Nt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===jh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Jh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$h||n===Qh||n===eu||n===tu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===$h)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Qh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===eu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===tu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Sb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wb=`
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

}`,Ld=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new rc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Rn({vertexShader:Sb,fragmentShader:wb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new dt(new li(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Dd=class extends Ts{constructor(e,t){super();let n=this,s=null,r=1,o=null,c="local-floor",l=1,a=null,h=null,u=null,f=null,d=null,p=null,x=typeof XRWebGLBinding<"u",g=new Ld,m={},_=t.getContextAttributes(),v=null,y=null,b=[],T=[],A=new _e,w=null,S=new Vt;S.viewport=new ht;let M=new Vt;M.viewport=new ht;let C=[S,M],O=new hh,B=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let Z=b[J];return Z===void 0&&(Z=new Go,b[J]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(J){let Z=b[J];return Z===void 0&&(Z=new Go,b[J]=Z),Z.getGripSpace()},this.getHand=function(J){let Z=b[J];return Z===void 0&&(Z=new Go,b[J]=Z),Z.getHandSpace()};function X(J){let Z=T.indexOf(J.inputSource);if(Z===-1)return;let ae=b[Z];ae!==void 0&&(ae.update(J.inputSource,J.frame,a||o),ae.dispatchEvent({type:J.type,data:J.inputSource}))}function F(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",H);for(let J=0;J<b.length;J++){let Z=T[J];Z!==null&&(T[J]=null,b[J].disconnect(Z))}B=null,V=null,g.reset();for(let J in m)delete m[J];e.setRenderTarget(v),d=null,f=null,u=null,s=null,y=null,Ue.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){c=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return a||o},this.setReferenceSpace=function(J){a=J},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",F),s.addEventListener("inputsourceschange",H),_.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,ge=null,ue=null;_.depth&&(ue=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=_.stencil?ea:ko,ge=_.stencil?Qo:rr);let de={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(de),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Zn(f.textureWidth,f.textureHeight,{format:ui,type:hi,depthTexture:new sc(f.textureWidth,f.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ae={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ae),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Zn(d.framebufferWidth,d.framebufferHeight,{format:ui,type:hi,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),a=null,o=await s.requestReferenceSpace(c),Ue.setContext(s),Ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function H(J){for(let Z=0;Z<J.removed.length;Z++){let ae=J.removed[Z],ge=T.indexOf(ae);ge>=0&&(T[ge]=null,b[ge].disconnect(ae))}for(let Z=0;Z<J.added.length;Z++){let ae=J.added[Z],ge=T.indexOf(ae);if(ge===-1){for(let de=0;de<b.length;de++)if(de>=T.length){T.push(ae),ge=de;break}else if(T[de]===null){T[de]=ae,ge=de;break}if(ge===-1)break}let ue=b[ge];ue&&ue.connect(ae)}}let k=new D,$=new D;function K(J,Z,ae){k.setFromMatrixPosition(Z.matrixWorld),$.setFromMatrixPosition(ae.matrixWorld);let ge=k.distanceTo($),ue=Z.projectionMatrix.elements,de=ae.projectionMatrix.elements,Pe=ue[14]/(ue[10]-1),U=ue[14]/(ue[10]+1),he=(ue[9]+1)/ue[5],le=(ue[9]-1)/ue[5],ie=(ue[8]-1)/ue[0],re=(de[8]+1)/de[0],be=Pe*ie,Se=Pe*re,Ce=ge/(-ie+re),at=Ce*-ie;if(Z.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(at),J.translateZ(Ce),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),ue[10]===-1)J.projectionMatrix.copy(Z.projectionMatrix),J.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{let Qe=Pe+Ce,N=U+Ce,E=be-at,Y=Se+(ge-at),ne=he*U/N*Qe,G=le*U/N*Qe;J.projectionMatrix.makePerspective(E,Y,ne,G,Qe,N),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function se(J,Z){Z===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(Z.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let Z=J.near,ae=J.far;g.texture!==null&&(g.depthNear>0&&(Z=g.depthNear),g.depthFar>0&&(ae=g.depthFar)),O.near=M.near=S.near=Z,O.far=M.far=S.far=ae,(B!==O.near||V!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),B=O.near,V=O.far),O.layers.mask=J.layers.mask|6,S.layers.mask=O.layers.mask&3,M.layers.mask=O.layers.mask&5;let ge=J.parent,ue=O.cameras;se(O,ge);for(let de=0;de<ue.length;de++)se(ue[de],ge);ue.length===2?K(O,S,M):O.projectionMatrix.copy(S.projectionMatrix),Te(J,O,ge)};function Te(J,Z,ae){ae===null?J.matrix.copy(Z.matrixWorld):(J.matrix.copy(ae.matrixWorld),J.matrix.invert(),J.matrix.multiply(Z.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(Z.projectionMatrix),J.projectionMatrixInverse.copy(Z.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Ir*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(O)},this.getCameraTexture=function(J){return m[J]};let De=null;function ye(J,Z){if(h=Z.getViewerPose(a||o),p=Z,h!==null){let ae=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let ge=!1;ae.length!==O.cameras.length&&(O.cameras.length=0,ge=!0);for(let U=0;U<ae.length;U++){let he=ae[U],le=null;if(d!==null)le=d.getViewport(he);else{let re=u.getViewSubImage(f,he);le=re.viewport,U===0&&(e.setRenderTargetTextures(y,re.colorTexture,re.depthStencilTexture),e.setRenderTarget(y))}let ie=C[U];ie===void 0&&(ie=new Vt,ie.layers.enable(U),ie.viewport=new ht,C[U]=ie),ie.matrix.fromArray(he.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(he.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(le.x,le.y,le.width,le.height),U===0&&(O.matrix.copy(ie.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),ge===!0&&O.cameras.push(ie)}let ue=s.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let U=u.getDepthInformation(ae[0]);U&&U.isValid&&U.texture&&g.init(U,s.renderState)}if(ue&&ue.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let U=0;U<ae.length;U++){let he=ae[U].camera;if(he){let le=m[he];le||(le=new rc,m[he]=le);let ie=u.getCameraImage(he);le.sourceTexture=ie}}}}for(let ae=0;ae<b.length;ae++){let ge=T[ae],ue=b[ae];ge!==null&&ue!==void 0&&ue.update(ge,Z,a||o)}De&&De(J,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),p=null}let Ue=new cg;Ue.setAnimationLoop(ye),this.setAnimationLoop=function(J){De=J},this.dispose=function(){}}},$r=new jn,Tb=new ot;function Ab(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,md(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,_,v,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&c(g,m)):m.isPointsMaterial?l(g,m,_,v):m.isSpriteMaterial?a(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Cn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Cn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=e.get(m),v=_.envMap,y=_.envMapRotation;v&&(g.envMap.value=v,$r.copy(y),$r.x*=-1,$r.y*=-1,$r.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&($r.y*=-1,$r.z*=-1),g.envMapRotation.value.setFromMatrix4(Tb.makeRotationFromEuler($r)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function c(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,_,v){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=v*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,_){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Cn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let _=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Eb(i,e,t,n){let s={},r={},o=[],c=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,v){let y=v.program;n.uniformBlockBinding(_,y)}function a(_,v){let y=s[_.id];y===void 0&&(p(_),y=h(_),s[_.id]=y,_.addEventListener("dispose",g));let b=v.program;n.updateUBOMapping(_,b);let T=e.render.frame;r[_.id]!==T&&(f(_),r[_.id]=T)}function h(_){let v=u();_.__bindingPointIndex=v;let y=i.createBuffer(),b=_.__size,T=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,b,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,y),y}function u(){for(let _=0;_<c;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let v=s[_.id],y=_.uniforms,b=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let T=0,A=y.length;T<A;T++){let w=Array.isArray(y[T])?y[T]:[y[T]];for(let S=0,M=w.length;S<M;S++){let C=w[S];if(d(C,T,S,b)===!0){let O=C.__offset,B=Array.isArray(C.value)?C.value:[C.value],V=0;for(let X=0;X<B.length;X++){let F=B[X],H=x(F);typeof F=="number"||typeof F=="boolean"?(C.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,O+V,C.__data)):F.isMatrix3?(C.__data[0]=F.elements[0],C.__data[1]=F.elements[1],C.__data[2]=F.elements[2],C.__data[3]=0,C.__data[4]=F.elements[3],C.__data[5]=F.elements[4],C.__data[6]=F.elements[5],C.__data[7]=0,C.__data[8]=F.elements[6],C.__data[9]=F.elements[7],C.__data[10]=F.elements[8],C.__data[11]=0):(F.toArray(C.__data,V),V+=H.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(_,v,y,b){let T=_.value,A=v+"_"+y;if(b[A]===void 0)return typeof T=="number"||typeof T=="boolean"?b[A]=T:b[A]=T.clone(),!0;{let w=b[A];if(typeof T=="number"||typeof T=="boolean"){if(w!==T)return b[A]=T,!0}else if(w.equals(T)===!1)return w.copy(T),!0}return!1}function p(_){let v=_.uniforms,y=0,b=16;for(let A=0,w=v.length;A<w;A++){let S=Array.isArray(v[A])?v[A]:[v[A]];for(let M=0,C=S.length;M<C;M++){let O=S[M],B=Array.isArray(O.value)?O.value:[O.value];for(let V=0,X=B.length;V<X;V++){let F=B[V],H=x(F),k=y%b,$=k%H.boundary,K=k+$;y+=$,K!==0&&b-K<H.storage&&(y+=b-K),O.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=y,y+=H.storage}}}let T=y%b;return T>0&&(y+=b-T),_.__size=y,_.__cache={},this}function x(_){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),v}function g(_){let v=_.target;v.removeEventListener("dispose",g);let y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(let _ in s)i.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:a,dispose:m}}var au=class{constructor(e={}){let{canvas:t=C0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:c=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:a=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,_=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ds,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,b=!1;this._outputColorSpace=Xt;let T=0,A=0,w=null,S=-1,M=null,C=new ht,O=new ht,B=null,V=new We(0),X=0,F=t.width,H=t.height,k=1,$=null,K=null,se=new ht(0,0,F,H),Te=new ht(0,0,F,H),De=!1,ye=new nr,Ue=!1,J=!1,Z=new ot,ae=new D,ge=new ht,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},de=!1;function Pe(){return w===null?k:1}let U=n;function he(P,W){return t.getContext(P,W)}try{let P={alpha:!0,depth:s,stencil:r,antialias:c,premultipliedAlpha:l,preserveDrawingBuffer:a,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Ne,!1),t.addEventListener("webglcontextrestored",ke,!1),t.addEventListener("webglcontextcreationerror",we,!1),U===null){let W="webgl2";if(U=he(W,P),U===null)throw he(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let le,ie,re,be,Se,Ce,at,Qe,N,E,Y,ne,G,Q,fe,Me,Ie,Fe,xe,pe,me,Oe,Le,Be;function z(){le=new X2(U),le.init(),Oe=new bb(U,le),ie=new B2(U,le,e,Oe),re=new _b(U,le),ie.reversedDepthBuffer&&f&&re.buffers.depth.setReversed(!0),be=new K2(U),Se=new ab,Ce=new Mb(U,le,re,Se,ie,Oe,be),at=new z2(y),Qe=new W2(y),N=new ev(U),Le=new F2(U,N),E=new q2(U,N,be,Le),Y=new j2(U,E,N,be),xe=new Z2(U,ie,Ce),Me=new k2(Se),ne=new ob(y,at,Qe,le,ie,Le,Me),G=new Ab(y,Se),Q=new lb,fe=new mb(le),Fe=new U2(y,at,Qe,re,Y,d,l),Ie=new yb(y,Y,ie),Be=new Eb(U,be,ie,re),pe=new O2(U,le,be),me=new Y2(U,le,be),be.programs=ne.programs,y.capabilities=ie,y.extensions=le,y.properties=Se,y.renderLists=Q,y.shadowMap=Ie,y.state=re,y.info=be}z();let Ee=new Dd(y,U);this.xr=Ee,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let P=le.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=le.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(P){P!==void 0&&(k=P,this.setSize(F,H,!1))},this.getSize=function(P){return P.set(F,H)},this.setSize=function(P,W,ee=!0){if(Ee.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=P,H=W,t.width=Math.floor(P*k),t.height=Math.floor(W*k),ee===!0&&(t.style.width=P+"px",t.style.height=W+"px"),this.setViewport(0,0,P,W)},this.getDrawingBufferSize=function(P){return P.set(F*k,H*k).floor()},this.setDrawingBufferSize=function(P,W,ee){F=P,H=W,k=ee,t.width=Math.floor(P*ee),t.height=Math.floor(W*ee),this.setViewport(0,0,P,W)},this.getCurrentViewport=function(P){return P.copy(C)},this.getViewport=function(P){return P.copy(se)},this.setViewport=function(P,W,ee,te){P.isVector4?se.set(P.x,P.y,P.z,P.w):se.set(P,W,ee,te),re.viewport(C.copy(se).multiplyScalar(k).round())},this.getScissor=function(P){return P.copy(Te)},this.setScissor=function(P,W,ee,te){P.isVector4?Te.set(P.x,P.y,P.z,P.w):Te.set(P,W,ee,te),re.scissor(O.copy(Te).multiplyScalar(k).round())},this.getScissorTest=function(){return De},this.setScissorTest=function(P){re.setScissorTest(De=P)},this.setOpaqueSort=function(P){$=P},this.setTransparentSort=function(P){K=P},this.getClearColor=function(P){return P.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor(...arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha(...arguments)},this.clear=function(P=!0,W=!0,ee=!0){let te=0;if(P){let q=!1;if(w!==null){let Re=w.texture.format;q=Re===Eh||Re===Ah||Re===Th}if(q){let Re=w.texture.type,Ve=Re===hi||Re===rr||Re===$o||Re===Qo||Re===Sh||Re===wh,je=Fe.getClearColor(),Ge=Fe.getClearAlpha(),$e=je.r,st=je.g,et=je.b;Ve?(p[0]=$e,p[1]=st,p[2]=et,p[3]=Ge,U.clearBufferuiv(U.COLOR,0,p)):(x[0]=$e,x[1]=st,x[2]=et,x[3]=Ge,U.clearBufferiv(U.COLOR,0,x))}else te|=U.COLOR_BUFFER_BIT}W&&(te|=U.DEPTH_BUFFER_BIT),ee&&(te|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ne,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",we,!1),Fe.dispose(),Q.dispose(),fe.dispose(),Se.dispose(),at.dispose(),Qe.dispose(),Y.dispose(),Le.dispose(),Be.dispose(),ne.dispose(),Ee.dispose(),Ee.removeEventListener("sessionstart",on),Ee.removeEventListener("sessionend",xi),ln.stop()};function Ne(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function ke(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let P=be.autoReset,W=Ie.enabled,ee=Ie.autoUpdate,te=Ie.needsUpdate,q=Ie.type;z(),be.autoReset=P,Ie.enabled=W,Ie.autoUpdate=ee,Ie.needsUpdate=te,Ie.type=q}function we(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function ce(P){let W=P.target;W.removeEventListener("dispose",ce),Ye(W)}function Ye(P){tt(P),Se.remove(P)}function tt(P){let W=Se.get(P).programs;W!==void 0&&(W.forEach(function(ee){ne.releaseProgram(ee)}),P.isShaderMaterial&&ne.releaseShaderCache(P))}this.renderBufferDirect=function(P,W,ee,te,q,Re){W===null&&(W=ue);let Ve=q.isMesh&&q.matrixWorld.determinant()<0,je=ut(P,W,ee,te,q);re.setMaterial(te,Ve);let Ge=ee.index,$e=1;if(te.wireframe===!0){if(Ge=E.getWireframeAttribute(ee),Ge===void 0)return;$e=2}let st=ee.drawRange,et=ee.attributes.position,bt=st.start*$e,Ft=(st.start+st.count)*$e;Re!==null&&(bt=Math.max(bt,Re.start*$e),Ft=Math.min(Ft,(Re.start+Re.count)*$e)),Ge!==null?(bt=Math.max(bt,0),Ft=Math.min(Ft,Ge.count)):et!=null&&(bt=Math.max(bt,0),Ft=Math.min(Ft,et.count));let nn=Ft-bt;if(nn<0||nn===1/0)return;Le.setup(q,te,je,ee,Ge);let Wt,kt=pe;if(Ge!==null&&(Wt=N.get(Ge),kt=me,kt.setIndex(Wt)),q.isMesh)te.wireframe===!0?(re.setLineWidth(te.wireframeLinewidth*Pe()),kt.setMode(U.LINES)):kt.setMode(U.TRIANGLES);else if(q.isLine){let rt=te.linewidth;rt===void 0&&(rt=1),re.setLineWidth(rt*Pe()),q.isLineSegments?kt.setMode(U.LINES):q.isLineLoop?kt.setMode(U.LINE_LOOP):kt.setMode(U.LINE_STRIP)}else q.isPoints?kt.setMode(U.POINTS):q.isSprite&&kt.setMode(U.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)Vo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),kt.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(le.get("WEBGL_multi_draw"))kt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let rt=q._multiDrawStarts,jt=q._multiDrawCounts,Et=q._multiDrawCount,ni=Ge?N.get(Ge).bytesPerElement:1,yo=Se.get(te).currentProgram.getUniforms();for(let ii=0;ii<Et;ii++)yo.setValue(U,"_gl_DrawID",ii),kt.render(rt[ii]/ni,jt[ii])}else if(q.isInstancedMesh)kt.renderInstances(bt,nn,q.count);else if(ee.isInstancedBufferGeometry){let rt=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,jt=Math.min(ee.instanceCount,rt);kt.renderInstances(bt,nn,jt)}else kt.render(bt,nn)};function vt(P,W,ee){P.transparent===!0&&P.side===an&&P.forceSinglePass===!1?(P.side=Cn,P.needsUpdate=!0,Qi(P,W,ee),P.side=Mn,P.needsUpdate=!0,Qi(P,W,ee),P.side=an):Qi(P,W,ee)}this.compile=function(P,W,ee=null){ee===null&&(ee=P),m=fe.get(ee),m.init(W),v.push(m),ee.traverseVisible(function(q){q.isLight&&q.layers.test(W.layers)&&(m.pushLight(q),q.castShadow&&m.pushShadow(q))}),P!==ee&&P.traverseVisible(function(q){q.isLight&&q.layers.test(W.layers)&&(m.pushLight(q),q.castShadow&&m.pushShadow(q))}),m.setupLights();let te=new Set;return P.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let Re=q.material;if(Re)if(Array.isArray(Re))for(let Ve=0;Ve<Re.length;Ve++){let je=Re[Ve];vt(je,ee,q),te.add(je)}else vt(Re,ee,q),te.add(Re)}),m=v.pop(),te},this.compileAsync=function(P,W,ee=null){let te=this.compile(P,W,ee);return new Promise(q=>{function Re(){if(te.forEach(function(Ve){Se.get(Ve).currentProgram.isReady()&&te.delete(Ve)}),te.size===0){q(P);return}setTimeout(Re,10)}le.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let wt=null;function fn(P){wt&&wt(P)}function on(){ln.stop()}function xi(){ln.start()}let ln=new cg;ln.setAnimationLoop(fn),typeof self<"u"&&ln.setContext(self),this.setAnimationLoop=function(P){wt=P,Ee.setAnimationLoop(P),P===null?ln.stop():ln.start()},Ee.addEventListener("sessionstart",on),Ee.addEventListener("sessionend",xi),this.render=function(P,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),Ee.enabled===!0&&Ee.isPresenting===!0&&(Ee.cameraAutoUpdate===!0&&Ee.updateCamera(W),W=Ee.getCamera()),P.isScene===!0&&P.onBeforeRender(y,P,W,w),m=fe.get(P,v.length),m.init(W),v.push(m),Z.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),ye.setFromProjectionMatrix(Z,Oi,W.reversedDepth),J=this.localClippingEnabled,Ue=Me.init(this.clippingPlanes,J),g=Q.get(P,_.length),g.init(),_.push(g),Ee.enabled===!0&&Ee.isPresenting===!0){let Re=y.xr.getDepthSensingMesh();Re!==null&&vn(Re,W,-1/0,y.sortObjects)}vn(P,W,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort($,K),de=Ee.enabled===!1||Ee.isPresenting===!1||Ee.hasDepthSensing()===!1,de&&Fe.addToRenderList(g,P),this.info.render.frame++,Ue===!0&&Me.beginShadows();let ee=m.state.shadowsArray;Ie.render(ee,P,W),Ue===!0&&Me.endShadows(),this.info.autoReset===!0&&this.info.reset();let te=g.opaque,q=g.transmissive;if(m.setupLights(),W.isArrayCamera){let Re=W.cameras;if(q.length>0)for(let Ve=0,je=Re.length;Ve<je;Ve++){let Ge=Re[Ve];Xn(te,q,P,Ge)}de&&Fe.render(P);for(let Ve=0,je=Re.length;Ve<je;Ve++){let Ge=Re[Ve];Sn(g,P,Ge,Ge.viewport)}}else q.length>0&&Xn(te,q,P,W),de&&Fe.render(P),Sn(g,P,W);w!==null&&A===0&&(Ce.updateMultisampleRenderTarget(w),Ce.updateRenderTargetMipmap(w)),P.isScene===!0&&P.onAfterRender(y,P,W),Le.resetDefaultState(),S=-1,M=null,v.pop(),v.length>0?(m=v[v.length-1],Ue===!0&&Me.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function vn(P,W,ee,te){if(P.visible===!1)return;if(P.layers.test(W.layers)){if(P.isGroup)ee=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(W);else if(P.isLight)m.pushLight(P),P.castShadow&&m.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||ye.intersectsSprite(P)){te&&ge.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Z);let Ve=Y.update(P),je=P.material;je.visible&&g.push(P,Ve,je,ee,ge.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||ye.intersectsObject(P))){let Ve=Y.update(P),je=P.material;if(te&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),ge.copy(P.boundingSphere.center)):(Ve.boundingSphere===null&&Ve.computeBoundingSphere(),ge.copy(Ve.boundingSphere.center)),ge.applyMatrix4(P.matrixWorld).applyMatrix4(Z)),Array.isArray(je)){let Ge=Ve.groups;for(let $e=0,st=Ge.length;$e<st;$e++){let et=Ge[$e],bt=je[et.materialIndex];bt&&bt.visible&&g.push(P,Ve,bt,ee,ge.z,et)}}else je.visible&&g.push(P,Ve,je,ee,ge.z,null)}}let Re=P.children;for(let Ve=0,je=Re.length;Ve<je;Ve++)vn(Re[Ve],W,ee,te)}function Sn(P,W,ee,te){let q=P.opaque,Re=P.transmissive,Ve=P.transparent;m.setupLightsView(ee),Ue===!0&&Me.setGlobalState(y.clippingPlanes,ee),te&&re.viewport(C.copy(te)),q.length>0&&$i(q,W,ee),Re.length>0&&$i(Re,W,ee),Ve.length>0&&$i(Ve,W,ee),re.buffers.depth.setTest(!0),re.buffers.depth.setMask(!0),re.buffers.color.setMask(!0),re.setPolygonOffset(!1)}function Xn(P,W,ee,te){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[te.id]===void 0&&(m.state.transmissionRenderTarget[te.id]=new Zn(1,1,{generateMipmaps:!0,type:le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float")?or:hi,minFilter:ki,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:St.workingColorSpace}));let Re=m.state.transmissionRenderTarget[te.id],Ve=te.viewport||C;Re.setSize(Ve.z*y.transmissionResolutionScale,Ve.w*y.transmissionResolutionScale);let je=y.getRenderTarget(),Ge=y.getActiveCubeFace(),$e=y.getActiveMipmapLevel();y.setRenderTarget(Re),y.getClearColor(V),X=y.getClearAlpha(),X<1&&y.setClearColor(16777215,.5),y.clear(),de&&Fe.render(ee);let st=y.toneMapping;y.toneMapping=Ds;let et=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),m.setupLightsView(te),Ue===!0&&Me.setGlobalState(y.clippingPlanes,te),$i(P,ee,te),Ce.updateMultisampleRenderTarget(Re),Ce.updateRenderTargetMipmap(Re),le.has("WEBGL_multisampled_render_to_texture")===!1){let bt=!1;for(let Ft=0,nn=W.length;Ft<nn;Ft++){let Wt=W[Ft],kt=Wt.object,rt=Wt.geometry,jt=Wt.material,Et=Wt.group;if(jt.side===an&&kt.layers.test(te.layers)){let ni=jt.side;jt.side=Cn,jt.needsUpdate=!0,Ys(kt,ee,te,rt,jt,Et),jt.side=ni,jt.needsUpdate=!0,bt=!0}}bt===!0&&(Ce.updateMultisampleRenderTarget(Re),Ce.updateRenderTargetMipmap(Re))}y.setRenderTarget(je,Ge,$e),y.setClearColor(V,X),et!==void 0&&(te.viewport=et),y.toneMapping=st}function $i(P,W,ee){let te=W.isScene===!0?W.overrideMaterial:null;for(let q=0,Re=P.length;q<Re;q++){let Ve=P[q],je=Ve.object,Ge=Ve.geometry,$e=Ve.group,st=Ve.material;st.allowOverride===!0&&te!==null&&(st=te),je.layers.test(ee.layers)&&Ys(je,W,ee,Ge,st,$e)}}function Ys(P,W,ee,te,q,Re){P.onBeforeRender(y,W,ee,te,q,Re),P.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),q.onBeforeRender(y,W,ee,te,P,Re),q.transparent===!0&&q.side===an&&q.forceSinglePass===!1?(q.side=Cn,q.needsUpdate=!0,y.renderBufferDirect(ee,W,te,q,P,Re),q.side=Mn,q.needsUpdate=!0,y.renderBufferDirect(ee,W,te,q,P,Re),q.side=an):y.renderBufferDirect(ee,W,te,q,P,Re),P.onAfterRender(y,W,ee,te,q,Re)}function Qi(P,W,ee){W.isScene!==!0&&(W=ue);let te=Se.get(P),q=m.state.lights,Re=m.state.shadowsArray,Ve=q.state.version,je=ne.getParameters(P,q.state,Re,W,ee),Ge=ne.getProgramCacheKey(je),$e=te.programs;te.environment=P.isMeshStandardMaterial?W.environment:null,te.fog=W.fog,te.envMap=(P.isMeshStandardMaterial?Qe:at).get(P.envMap||te.environment),te.envMapRotation=te.environment!==null&&P.envMap===null?W.environmentRotation:P.envMapRotation,$e===void 0&&(P.addEventListener("dispose",ce),$e=new Map,te.programs=$e);let st=$e.get(Ge);if(st!==void 0){if(te.currentProgram===st&&te.lightsStateVersion===Ve)return yr(P,je),st}else je.uniforms=ne.getUniforms(P),P.onBeforeCompile(je,y),st=ne.acquireProgram(je,Ge),$e.set(Ge,st),te.uniforms=je.uniforms;let et=te.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(et.clippingPlanes=Me.uniform),yr(P,je),te.needsLights=tn(P),te.lightsStateVersion=Ve,te.needsLights&&(et.ambientLightColor.value=q.state.ambient,et.lightProbe.value=q.state.probe,et.directionalLights.value=q.state.directional,et.directionalLightShadows.value=q.state.directionalShadow,et.spotLights.value=q.state.spot,et.spotLightShadows.value=q.state.spotShadow,et.rectAreaLights.value=q.state.rectArea,et.ltc_1.value=q.state.rectAreaLTC1,et.ltc_2.value=q.state.rectAreaLTC2,et.pointLights.value=q.state.point,et.pointLightShadows.value=q.state.pointShadow,et.hemisphereLights.value=q.state.hemi,et.directionalShadowMap.value=q.state.directionalShadowMap,et.directionalShadowMatrix.value=q.state.directionalShadowMatrix,et.spotShadowMap.value=q.state.spotShadowMap,et.spotLightMatrix.value=q.state.spotLightMatrix,et.spotLightMap.value=q.state.spotLightMap,et.pointShadowMap.value=q.state.pointShadowMap,et.pointShadowMatrix.value=q.state.pointShadowMatrix),te.currentProgram=st,te.uniformsList=null,st}function qn(P){if(P.uniformsList===null){let W=P.currentProgram.getUniforms();P.uniformsList=oa.seqWithValue(W.seq,P.uniforms)}return P.uniformsList}function yr(P,W){let ee=Se.get(P);ee.outputColorSpace=W.outputColorSpace,ee.batching=W.batching,ee.batchingColor=W.batchingColor,ee.instancing=W.instancing,ee.instancingColor=W.instancingColor,ee.instancingMorph=W.instancingMorph,ee.skinning=W.skinning,ee.morphTargets=W.morphTargets,ee.morphNormals=W.morphNormals,ee.morphColors=W.morphColors,ee.morphTargetsCount=W.morphTargetsCount,ee.numClippingPlanes=W.numClippingPlanes,ee.numIntersection=W.numClipIntersection,ee.vertexAlphas=W.vertexAlphas,ee.vertexTangents=W.vertexTangents,ee.toneMapping=W.toneMapping}function ut(P,W,ee,te,q){W.isScene!==!0&&(W=ue),Ce.resetTextureUnits();let Re=W.fog,Ve=te.isMeshStandardMaterial?W.environment:null,je=w===null?y.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:En,Ge=(te.isMeshStandardMaterial?Qe:at).get(te.envMap||Ve),$e=te.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,st=!!ee.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),et=!!ee.morphAttributes.position,bt=!!ee.morphAttributes.normal,Ft=!!ee.morphAttributes.color,nn=Ds;te.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(nn=y.toneMapping);let Wt=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,kt=Wt!==void 0?Wt.length:0,rt=Se.get(te),jt=m.state.lights;if(Ue===!0&&(J===!0||P!==M)){let Vn=P===M&&te.id===S;Me.setState(te,P,Vn)}let Et=!1;te.version===rt.__version?(rt.needsLights&&rt.lightsStateVersion!==jt.state.version||rt.outputColorSpace!==je||q.isBatchedMesh&&rt.batching===!1||!q.isBatchedMesh&&rt.batching===!0||q.isBatchedMesh&&rt.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&rt.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&rt.instancing===!1||!q.isInstancedMesh&&rt.instancing===!0||q.isSkinnedMesh&&rt.skinning===!1||!q.isSkinnedMesh&&rt.skinning===!0||q.isInstancedMesh&&rt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&rt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&rt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&rt.instancingMorph===!1&&q.morphTexture!==null||rt.envMap!==Ge||te.fog===!0&&rt.fog!==Re||rt.numClippingPlanes!==void 0&&(rt.numClippingPlanes!==Me.numPlanes||rt.numIntersection!==Me.numIntersection)||rt.vertexAlphas!==$e||rt.vertexTangents!==st||rt.morphTargets!==et||rt.morphNormals!==bt||rt.morphColors!==Ft||rt.toneMapping!==nn||rt.morphTargetsCount!==kt)&&(Et=!0):(Et=!0,rt.__version=te.version);let ni=rt.currentProgram;Et===!0&&(ni=Qi(te,W,q));let yo=!1,ii=!1,Ca=!1,Jt=ni.getUniforms(),yi=rt.uniforms;if(re.useProgram(ni.program)&&(yo=!0,ii=!0,Ca=!0),te.id!==S&&(S=te.id,ii=!0),yo||M!==P){re.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Jt.setValue(U,"projectionMatrix",P.projectionMatrix),Jt.setValue(U,"viewMatrix",P.matrixWorldInverse);let Kn=Jt.map.cameraPosition;Kn!==void 0&&Kn.setValue(U,ae.setFromMatrixPosition(P.matrixWorld)),ie.logarithmicDepthBuffer&&Jt.setValue(U,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&Jt.setValue(U,"isOrthographic",P.isOrthographicCamera===!0),M!==P&&(M=P,ii=!0,Ca=!0)}if(q.isSkinnedMesh){Jt.setOptional(U,q,"bindMatrix"),Jt.setOptional(U,q,"bindMatrixInverse");let Vn=q.skeleton;Vn&&(Vn.boneTexture===null&&Vn.computeBoneTexture(),Jt.setValue(U,"boneTexture",Vn.boneTexture,Ce))}q.isBatchedMesh&&(Jt.setOptional(U,q,"batchingTexture"),Jt.setValue(U,"batchingTexture",q._matricesTexture,Ce),Jt.setOptional(U,q,"batchingIdTexture"),Jt.setValue(U,"batchingIdTexture",q._indirectTexture,Ce),Jt.setOptional(U,q,"batchingColorTexture"),q._colorsTexture!==null&&Jt.setValue(U,"batchingColorTexture",q._colorsTexture,Ce));let vi=ee.morphAttributes;if((vi.position!==void 0||vi.normal!==void 0||vi.color!==void 0)&&xe.update(q,ee,ni),(ii||rt.receiveShadow!==q.receiveShadow)&&(rt.receiveShadow=q.receiveShadow,Jt.setValue(U,"receiveShadow",q.receiveShadow)),te.isMeshGouraudMaterial&&te.envMap!==null&&(yi.envMap.value=Ge,yi.flipEnvMap.value=Ge.isCubeTexture&&Ge.isRenderTargetTexture===!1?-1:1),te.isMeshStandardMaterial&&te.envMap===null&&W.environment!==null&&(yi.envMapIntensity.value=W.environmentIntensity),ii&&(Jt.setValue(U,"toneMappingExposure",y.toneMappingExposure),rt.needsLights&&Bt(yi,Ca),Re&&te.fog===!0&&G.refreshFogUniforms(yi,Re),G.refreshMaterialUniforms(yi,te,k,H,m.state.transmissionRenderTarget[P.id]),oa.upload(U,qn(rt),yi,Ce)),te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(oa.upload(U,qn(rt),yi,Ce),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&Jt.setValue(U,"center",q.center),Jt.setValue(U,"modelViewMatrix",q.modelViewMatrix),Jt.setValue(U,"normalMatrix",q.normalMatrix),Jt.setValue(U,"modelMatrix",q.matrixWorld),te.isShaderMaterial||te.isRawShaderMaterial){let Vn=te.uniformsGroups;for(let Kn=0,of=Vn.length;Kn<of;Kn++){let vr=Vn[Kn];Be.update(vr,ni),Be.bind(vr,ni)}}return ni}function Bt(P,W){P.ambientLightColor.needsUpdate=W,P.lightProbe.needsUpdate=W,P.directionalLights.needsUpdate=W,P.directionalLightShadows.needsUpdate=W,P.pointLights.needsUpdate=W,P.pointLightShadows.needsUpdate=W,P.spotLights.needsUpdate=W,P.spotLightShadows.needsUpdate=W,P.rectAreaLights.needsUpdate=W,P.hemisphereLights.needsUpdate=W}function tn(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(P,W,ee){let te=Se.get(P);te.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),Se.get(P.texture).__webglTexture=W,Se.get(P.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:ee,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,W){let ee=Se.get(P);ee.__webglFramebuffer=W,ee.__useDefaultFramebuffer=W===void 0};let wn=U.createFramebuffer();this.setRenderTarget=function(P,W=0,ee=0){w=P,T=W,A=ee;let te=!0,q=null,Re=!1,Ve=!1;if(P){let Ge=Se.get(P);if(Ge.__useDefaultFramebuffer!==void 0)re.bindFramebuffer(U.FRAMEBUFFER,null),te=!1;else if(Ge.__webglFramebuffer===void 0)Ce.setupRenderTarget(P);else if(Ge.__hasExternalTextures)Ce.rebindTextures(P,Se.get(P.texture).__webglTexture,Se.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let et=P.depthTexture;if(Ge.__boundDepthTexture!==et){if(et!==null&&Se.has(et)&&(P.width!==et.image.width||P.height!==et.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ce.setupDepthRenderbuffer(P)}}let $e=P.texture;($e.isData3DTexture||$e.isDataArrayTexture||$e.isCompressedArrayTexture)&&(Ve=!0);let st=Se.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(st[W])?q=st[W][ee]:q=st[W],Re=!0):P.samples>0&&Ce.useMultisampledRTT(P)===!1?q=Se.get(P).__webglMultisampledFramebuffer:Array.isArray(st)?q=st[ee]:q=st,C.copy(P.viewport),O.copy(P.scissor),B=P.scissorTest}else C.copy(se).multiplyScalar(k).floor(),O.copy(Te).multiplyScalar(k).floor(),B=De;if(ee!==0&&(q=wn),re.bindFramebuffer(U.FRAMEBUFFER,q)&&te&&re.drawBuffers(P,q),re.viewport(C),re.scissor(O),re.setScissorTest(B),Re){let Ge=Se.get(P.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ge.__webglTexture,ee)}else if(Ve){let Ge=W;for(let $e=0;$e<P.textures.length;$e++){let st=Se.get(P.textures[$e]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+$e,st.__webglTexture,ee,Ge)}}else if(P!==null&&ee!==0){let Ge=Se.get(P.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ge.__webglTexture,ee)}S=-1},this.readRenderTargetPixels=function(P,W,ee,te,q,Re,Ve,je=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ge=Se.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ve!==void 0&&(Ge=Ge[Ve]),Ge){re.bindFramebuffer(U.FRAMEBUFFER,Ge);try{let $e=P.textures[je],st=$e.format,et=$e.type;if(!ie.textureFormatReadable(st)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ie.textureTypeReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=P.width-te&&ee>=0&&ee<=P.height-q&&(P.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+je),U.readPixels(W,ee,te,q,Oe.convert(st),Oe.convert(et),Re))}finally{let $e=w!==null?Se.get(w).__webglFramebuffer:null;re.bindFramebuffer(U.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(P,W,ee,te,q,Re,Ve,je=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ge=Se.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ve!==void 0&&(Ge=Ge[Ve]),Ge)if(W>=0&&W<=P.width-te&&ee>=0&&ee<=P.height-q){re.bindFramebuffer(U.FRAMEBUFFER,Ge);let $e=P.textures[je],st=$e.format,et=$e.type;if(!ie.textureFormatReadable(st))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ie.textureTypeReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let bt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,bt),U.bufferData(U.PIXEL_PACK_BUFFER,Re.byteLength,U.STREAM_READ),P.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+je),U.readPixels(W,ee,te,q,Oe.convert(st),Oe.convert(et),0);let Ft=w!==null?Se.get(w).__webglFramebuffer:null;re.bindFramebuffer(U.FRAMEBUFFER,Ft);let nn=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await I0(U,nn,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,bt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Re),U.deleteBuffer(bt),U.deleteSync(nn),Re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,W=null,ee=0){let te=Math.pow(2,-ee),q=Math.floor(P.image.width*te),Re=Math.floor(P.image.height*te),Ve=W!==null?W.x:0,je=W!==null?W.y:0;Ce.setTexture2D(P,0),U.copyTexSubImage2D(U.TEXTURE_2D,ee,0,0,Ve,je,q,Re),re.unbindTexture()};let xs=U.createFramebuffer(),Yn=U.createFramebuffer();this.copyTextureToTexture=function(P,W,ee=null,te=null,q=0,Re=null){Re===null&&(q!==0?(Vo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Re=q,q=0):Re=0);let Ve,je,Ge,$e,st,et,bt,Ft,nn,Wt=P.isCompressedTexture?P.mipmaps[Re]:P.image;if(ee!==null)Ve=ee.max.x-ee.min.x,je=ee.max.y-ee.min.y,Ge=ee.isBox3?ee.max.z-ee.min.z:1,$e=ee.min.x,st=ee.min.y,et=ee.isBox3?ee.min.z:0;else{let vi=Math.pow(2,-q);Ve=Math.floor(Wt.width*vi),je=Math.floor(Wt.height*vi),P.isDataArrayTexture?Ge=Wt.depth:P.isData3DTexture?Ge=Math.floor(Wt.depth*vi):Ge=1,$e=0,st=0,et=0}te!==null?(bt=te.x,Ft=te.y,nn=te.z):(bt=0,Ft=0,nn=0);let kt=Oe.convert(W.format),rt=Oe.convert(W.type),jt;W.isData3DTexture?(Ce.setTexture3D(W,0),jt=U.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(Ce.setTexture2DArray(W,0),jt=U.TEXTURE_2D_ARRAY):(Ce.setTexture2D(W,0),jt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,W.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,W.unpackAlignment);let Et=U.getParameter(U.UNPACK_ROW_LENGTH),ni=U.getParameter(U.UNPACK_IMAGE_HEIGHT),yo=U.getParameter(U.UNPACK_SKIP_PIXELS),ii=U.getParameter(U.UNPACK_SKIP_ROWS),Ca=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Wt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Wt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,$e),U.pixelStorei(U.UNPACK_SKIP_ROWS,st),U.pixelStorei(U.UNPACK_SKIP_IMAGES,et);let Jt=P.isDataArrayTexture||P.isData3DTexture,yi=W.isDataArrayTexture||W.isData3DTexture;if(P.isDepthTexture){let vi=Se.get(P),Vn=Se.get(W),Kn=Se.get(vi.__renderTarget),of=Se.get(Vn.__renderTarget);re.bindFramebuffer(U.READ_FRAMEBUFFER,Kn.__webglFramebuffer),re.bindFramebuffer(U.DRAW_FRAMEBUFFER,of.__webglFramebuffer);for(let vr=0;vr<Ge;vr++)Jt&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Se.get(P).__webglTexture,q,et+vr),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Se.get(W).__webglTexture,Re,nn+vr)),U.blitFramebuffer($e,st,Ve,je,bt,Ft,Ve,je,U.DEPTH_BUFFER_BIT,U.NEAREST);re.bindFramebuffer(U.READ_FRAMEBUFFER,null),re.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(q!==0||P.isRenderTargetTexture||Se.has(P)){let vi=Se.get(P),Vn=Se.get(W);re.bindFramebuffer(U.READ_FRAMEBUFFER,xs),re.bindFramebuffer(U.DRAW_FRAMEBUFFER,Yn);for(let Kn=0;Kn<Ge;Kn++)Jt?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,vi.__webglTexture,q,et+Kn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,vi.__webglTexture,q),yi?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Vn.__webglTexture,Re,nn+Kn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Vn.__webglTexture,Re),q!==0?U.blitFramebuffer($e,st,Ve,je,bt,Ft,Ve,je,U.COLOR_BUFFER_BIT,U.NEAREST):yi?U.copyTexSubImage3D(jt,Re,bt,Ft,nn+Kn,$e,st,Ve,je):U.copyTexSubImage2D(jt,Re,bt,Ft,$e,st,Ve,je);re.bindFramebuffer(U.READ_FRAMEBUFFER,null),re.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else yi?P.isDataTexture||P.isData3DTexture?U.texSubImage3D(jt,Re,bt,Ft,nn,Ve,je,Ge,kt,rt,Wt.data):W.isCompressedArrayTexture?U.compressedTexSubImage3D(jt,Re,bt,Ft,nn,Ve,je,Ge,kt,Wt.data):U.texSubImage3D(jt,Re,bt,Ft,nn,Ve,je,Ge,kt,rt,Wt):P.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Re,bt,Ft,Ve,je,kt,rt,Wt.data):P.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Re,bt,Ft,Wt.width,Wt.height,kt,Wt.data):U.texSubImage2D(U.TEXTURE_2D,Re,bt,Ft,Ve,je,kt,rt,Wt);U.pixelStorei(U.UNPACK_ROW_LENGTH,Et),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ni),U.pixelStorei(U.UNPACK_SKIP_PIXELS,yo),U.pixelStorei(U.UNPACK_SKIP_ROWS,ii),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ca),Re===0&&W.generateMipmaps&&U.generateMipmap(jt),re.unbindTexture()},this.initRenderTarget=function(P){Se.get(P).__webglFramebuffer===void 0&&Ce.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Ce.setTextureCube(P,0):P.isData3DTexture?Ce.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Ce.setTexture2DArray(P,0):Ce.setTexture2D(P,0),re.unbindTexture()},this.resetState=function(){T=0,A=0,w=null,re.reset(),Le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=St._getDrawingBufferColorSpace(e),t.unpackColorSpace=St._getUnpackColorSpace()}};var Fc=class i extends dt{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Vt;let n=this,s=t.color!==void 0?new We(t.color):new We(8355711),r=t.textureWidth||512,o=t.textureHeight||512,c=t.clipBias||0,l=t.shader||i.ReflectorShader,a=t.multisample!==void 0?t.multisample:4,h=new Mi,u=new D,f=new D,d=new D,p=new ot,x=new D(0,0,-1),g=new ht,m=new D,_=new D,v=new ht,y=new ot,b=this.camera,T=new Zn(r,o,{samples:a,type:or}),A=new Rn({name:l.name!==void 0?l.name:"unspecified",uniforms:iu.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});A.uniforms.tDiffuse.value=T.texture,A.uniforms.color.value=s,A.uniforms.textureMatrix.value=y,this.material=A,this.onBeforeRender=function(w,S,M){if(f.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(M.matrixWorld),p.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(p),m.subVectors(f,d),m.dot(u)>0===!0&&this.forceUpdate===!1)return;m.reflect(u).negate(),m.add(f),p.extractRotation(M.matrixWorld),x.set(0,0,-1),x.applyMatrix4(p),x.add(d),_.subVectors(f,x),_.reflect(u).negate(),_.add(f),b.position.copy(m),b.up.set(0,1,0),b.up.applyMatrix4(p),b.up.reflect(u),b.lookAt(_),b.far=M.far,b.updateMatrixWorld(),b.projectionMatrix.copy(M.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(b.projectionMatrix),y.multiply(b.matrixWorldInverse),y.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,f),h.applyMatrix4(b.matrixWorldInverse),g.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let O=b.projectionMatrix;v.x=(Math.sign(g.x)+O.elements[8])/O.elements[0],v.y=(Math.sign(g.y)+O.elements[9])/O.elements[5],v.z=-1,v.w=(1+O.elements[10])/O.elements[14],g.multiplyScalar(2/g.dot(v)),O.elements[2]=g.x,O.elements[6]=g.y,O.elements[10]=g.z+1-c,O.elements[14]=g.w,n.visible=!1;let B=w.getRenderTarget(),V=w.xr.enabled,X=w.shadowMap.autoUpdate;w.xr.enabled=!1,w.shadowMap.autoUpdate=!1,w.setRenderTarget(T),w.state.buffers.depth.setMask(!0),w.autoClear===!1&&w.clear(),w.render(S,b),w.xr.enabled=V,w.shadowMap.autoUpdate=X,w.setRenderTarget(B);let F=M.viewport;F!==void 0&&w.state.viewport(F),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return T},this.dispose=function(){T.dispose(),n.material.dispose()}}};Fc.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function pg(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},c=i[0].morphTargetsRelative,l=new Lt,a=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(c!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(a,d,h),a+=d}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=dg(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let p=dg(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function dg(i){let e,t,n,s=-1,r=0;for(let a=0;a<i.length;++a){let h=i[a];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),c=new Tt(o,t,n),l=0;for(let a=0;a<i.length;++a){let h=i[a];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<t;p++){let x=h.getComponent(f,p);c.setComponent(f+u,p,x)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(c.gpuType=s),c}function Ud(i,e){if(e===hd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===na||e===Dc){let t=i.getIndex();if(t===null){let o=[],c=i.getAttribute("position");if(c!==void 0){for(let l=0;l<c.count;l++)o.push(l);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===na)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var lu=class extends as{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Hd(t)}),this.register(function(t){return new Gd(t)}),this.register(function(t){return new $d(t)}),this.register(function(t){return new Qd(t)}),this.register(function(t){return new ep(t)}),this.register(function(t){return new Xd(t)}),this.register(function(t){return new qd(t)}),this.register(function(t){return new Yd(t)}),this.register(function(t){return new Kd(t)}),this.register(function(t){return new Vd(t)}),this.register(function(t){return new Zd(t)}),this.register(function(t){return new Wd(t)}),this.register(function(t){return new Jd(t)}),this.register(function(t){return new jd(t)}),this.register(function(t){return new kd(t)}),this.register(function(t){return new tp(t)}),this.register(function(t){return new np(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let a=Ps.extractUrlBase(e);o=Ps.resolveURL(a,this.path)}else o=Ps.extractUrlBase(e);this.manager.itemStart(e);let c=function(a){s?s(a):console.error(a),r.manager.itemError(e),r.manager.itemEnd(e)},l=new jo(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(a){try{r.parse(a,o,function(h){t(h),r.manager.itemEnd(e)},c)}catch(h){c(h)}},n,c)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},c={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===vg){try{o[_t.KHR_BINARY_GLTF]=new ip(e)}catch(u){s&&s(u);return}r=JSON.parse(o[_t.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let a=new hp(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});a.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](a);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),c[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case _t.KHR_MATERIALS_UNLIT:o[u]=new zd;break;case _t.KHR_DRACO_MESH_COMPRESSION:o[u]=new sp(r,this.dracoLoader);break;case _t.KHR_TEXTURE_TRANSFORM:o[u]=new rp;break;case _t.KHR_MESH_QUANTIZATION:o[u]=new op;break;default:f.indexOf(u)>=0&&c[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}a.setExtensions(o),a.setPlugins(c),a.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function Rb(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var _t={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},kd=class{constructor(e){this.parser=e,this.name=_t.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],a,h=new We(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],En);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":a=new sr(h),a.target.position.set(0,0,-1),a.add(a.target);break;case"point":a=new Bi(h),a.distance=u;break;case"spot":a=new Xr(h),a.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,a.angle=l.spot.outerConeAngle,a.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,a.target.position.set(0,0,-1),a.add(a.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return a.position.set(0,0,0),hs(a,l),l.intensity!==void 0&&(a.intensity=l.intensity),a.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(a),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],c=(r.extensions&&r.extensions[this.name]||{}).light;return c===void 0?null:this._loadLight(c).then(function(l){return n._getNodeRef(t.cache,c,l)})}},zd=class{constructor(){this.name=_t.KHR_MATERIALS_UNLIT}getMaterialType(){return Pt}extendParams(e,t,n){let s=[];e.color=new We(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],En),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Xt))}return Promise.all(s)}},Vd=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Hd=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let c=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new _e(c,c)}return Promise.all(r)}},Gd=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Wd=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Xd=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new We(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let c=o.sheenColorFactor;t.sheenColor.setRGB(c[0],c[1],c[2],En)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Xt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},qd=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Yd=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let c=o.attenuationColor||[1,1,1];return t.attenuationColor=new We().setRGB(c[0],c[1],c[2],En),Promise.all(r)}},Kd=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Zd=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let c=o.specularColorFactor||[1,1,1];return t.specularColor=new We().setRGB(c[0],c[1],c[2],En),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Xt)),Promise.all(r)}},jd=class{constructor(e){this.parser=e,this.name=_t.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Jd=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},$d=class{constructor(e){this.parser=e,this.name=_t.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Qd=class{constructor(e){this.parser=e,this.name=_t.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],c=s.images[o.source],l=n.textureLoader;if(c.uri){let a=n.options.manager.getHandler(c.uri);a!==null&&(l=a)}return n.loadTextureImage(e,o.source,l)}},ep=class{constructor(e){this.parser=e,this.name=_t.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],c=s.images[o.source],l=n.textureLoader;if(c.uri){let a=n.options.manager.getHandler(c.uri);a!==null&&(l=a)}return n.loadTextureImage(e,o.source,l)}},tp=class{constructor(e){this.name=_t.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(c){let l=s.byteOffset||0,a=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(c,l,a);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},np=class{constructor(e){this.name=_t.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let a of s.primitives)if(a.mode!==Ti.TRIANGLES&&a.mode!==Ti.TRIANGLE_STRIP&&a.mode!==Ti.TRIANGLE_FAN&&a.mode!==void 0)return null;let o=n.extensions[this.name].attributes,c=[],l={};for(let a in o)c.push(this.parser.getDependency("accessor",o[a]).then(h=>(l[a]=h,l[a])));return c.length<1?null:(c.push(this.parser.createNodeMesh(e)),Promise.all(c).then(a=>{let h=a.pop(),u=h.isGroup?h.children:[h],f=a[0].count,d=[];for(let p of u){let x=new ot,g=new D,m=new Ct,_=new D(1,1,1),v=new As(p.geometry,p.material,f);for(let y=0;y<f;y++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,y),l.SCALE&&_.fromBufferAttribute(l.SCALE,y),v.setMatrixAt(y,x.compose(g,m,_));for(let y in l)if(y==="_COLOR_0"){let b=l[y];v.instanceColor=new is(b.array,b.itemSize,b.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&p.geometry.setAttribute(y,l[y]);Ut.prototype.copy.call(v,p),this.parser.assignFinalMaterial(v),d.push(v)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},vg="glTF",Oc=12,mg={JSON:1313821514,BIN:5130562},ip=class{constructor(e){this.name=_t.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Oc),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==vg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Oc,r=new DataView(e,Oc),o=0;for(;o<s;){let c=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===mg.JSON){let a=new Uint8Array(e,Oc+o,c);this.content=n.decode(a)}else if(l===mg.BIN){let a=Oc+o;this.body=e.slice(a,a+c)}o+=c}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},sp=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=_t.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,c={},l={},a={};for(let h in o){let u=cp[h]||h.toLowerCase();c[u]=o[h]}for(let h in e.attributes){let u=cp[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=la[f.componentType];a[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let p in d.attributes){let x=d.attributes[p],g=l[p];g!==void 0&&(x.normalized=g)}u(d)},c,a,En,f)})})}},rp=class{constructor(){this.name=_t.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},op=class{constructor(){this.name=_t.KHR_MESH_QUANTIZATION}},hu=class extends Rs{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,l=c*2,a=c*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,p=e*a,x=p-a,g=-2*d+3*f,m=d-f,_=1-g,v=m-f+u;for(let y=0;y!==c;y++){let b=o[x+y+c],T=o[x+y+l]*h,A=o[p+y+c],w=o[p+y]*h;r[y]=_*b+v*T+g*A+m*w}return r}},Cb=new Ct,ap=class extends hu{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return Cb.fromArray(r).normalize().toArray(r),r}},Ti={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},la={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},gg={9728:Tn,9729:An,9984:Mh,9985:Jo,9986:Zr,9987:ki},xg={33071:es,33648:Bo,10497:ns},Fd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},cp={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ar={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Ib={CUBICSPLINE:void 0,LINEAR:Cr,STEP:Rr},Od={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Pb(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new sn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Mn})),i.DefaultMaterial}function to(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function hs(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Lb(i,e,t){let n=!1,s=!1,r=!1;for(let a=0,h=e.length;a<h;a++){let u=e[a];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],c=[],l=[];for(let a=0,h=e.length;a<h;a++){let u=e[a];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;c.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(c),Promise.all(l)]).then(function(a){let h=a[0],u=a[1],f=a[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function Db(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Nb(i){let e,t=i.extensions&&i.extensions[_t.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Bd(t.attributes):e=i.indices+":"+Bd(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Bd(i.targets[n]);return e}function Bd(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function lp(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Ub(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Fb=new ot,hp=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Rb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let c=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(c)===!0;let l=c.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=c.indexOf("Firefox")>-1,o=r?c.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new Sc(this.options.manager):this.textureLoader=new Ec(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new jo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let c={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return to(r,c,s),hs(c,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(c)})).then(function(){for(let l of c.scenes)l.updateMatrixWorld();e(c)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let c=0,l=o.length;c<l;c++)e[o[c]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,c)=>{let l=this.associations.get(o);l!=null&&this.associations.set(c,l);for(let[a,h]of o.children.entries())r(h,c.children[a])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[_t.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Ps.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Fd[s.type],c=la[s.componentType],l=s.normalized===!0,a=new c(s.count*o);return Promise.resolve(new Tt(a,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let c=o[0],l=Fd[s.type],a=la[s.componentType],h=a.BYTES_PER_ELEMENT,u=h*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,x,g;if(d&&d!==u){let m=Math.floor(f/d),_="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,v=t.cache.get(_);v||(x=new a(c,m*d,s.count*d/h),v=new Nr(x,d/h),t.cache.add(_,v)),g=new tr(v,l,f%d/h,p)}else c===null?x=new a(s.count*l):x=new a(c,f,s.count*l),g=new Tt(x,l,p);if(s.sparse!==void 0){let m=Fd.SCALAR,_=la[s.sparse.indices.componentType],v=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,b=new _(o[1],v,s.sparse.count*m),T=new a(o[2],y,s.sparse.count*l);c!==null&&(g=new Tt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let A=0,w=b.length;A<w;A++){let S=b[A];if(g.setX(S,T[A*l]),l>=2&&g.setY(S,T[A*l+1]),l>=3&&g.setZ(S,T[A*l+2]),l>=4&&g.setW(S,T[A*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],c=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(c=l)}return this.loadTextureImage(e,r,c)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],c=r.images[t],l=(c.uri||c.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let a=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||c.name||"",h.name===""&&typeof c.uri=="string"&&c.uri.startsWith("data:image/")===!1&&(h.name=c.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=gg[f.magFilter]||An,h.minFilter=gg[f.minFilter]||ki,h.wrapS=xg[f.wrapS]||ns,h.wrapT=xg[f.wrapT]||ns,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Tn&&h.minFilter!==An,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=a,a}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],c=self.URL||self.webkitURL,l=o.uri||"",a=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){a=!0;let f=new Blob([u],{type:o.mimeType});return l=c.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let p=f;t.isImageBitmapLoader===!0&&(p=function(x){let g=new dn(x);g.needsUpdate=!0,f(g)}),t.load(Ps.resolveURL(u,r.path),p,void 0,d)})}).then(function(u){return a===!0&&c.revokeObjectURL(l),hs(u,o),u.userData.mimeType=o.mimeType||Ub(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[_t.KHR_TEXTURE_TRANSFORM]){let c=n.extensions!==void 0?n.extensions[_t.KHR_TEXTURE_TRANSFORM]:void 0;if(c){let l=r.associations.get(o);o=r.extensions[_t.KHR_TEXTURE_TRANSFORM].extendTexture(o,c),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let c="PointsMaterial:"+n.uuid,l=this.cache.get(c);l||(l=new ir,On.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(c,l)),n=l}else if(e.isLine){let c="LineBasicMaterial:"+n.uuid,l=this.cache.get(c);l||(l=new qo,On.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(c,l)),n=l}if(s||r||o){let c="ClonedMaterial:"+n.uuid+":";s&&(c+="derivative-tangents:"),r&&(c+="vertex-colors:"),o&&(c+="flat-shading:");let l=this.cache.get(c);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(c,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return sn}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,c={},l=r.extensions||{},a=[];if(l[_t.KHR_MATERIALS_UNLIT]){let u=s[_t.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),a.push(u.extendParams(c,r,t))}else{let u=r.pbrMetallicRoughness||{};if(c.color=new We(1,1,1),c.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;c.color.setRGB(f[0],f[1],f[2],En),c.opacity=f[3]}u.baseColorTexture!==void 0&&a.push(t.assignTexture(c,"map",u.baseColorTexture,Xt)),c.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,c.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(a.push(t.assignTexture(c,"metalnessMap",u.metallicRoughnessTexture)),a.push(t.assignTexture(c,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),a.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,c)})))}r.doubleSided===!0&&(c.side=an);let h=r.alphaMode||Od.OPAQUE;if(h===Od.BLEND?(c.transparent=!0,c.depthWrite=!1):(c.transparent=!1,h===Od.MASK&&(c.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Pt&&(a.push(t.assignTexture(c,"normalMap",r.normalTexture)),c.normalScale=new _e(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;c.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Pt&&(a.push(t.assignTexture(c,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(c.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Pt){let u=r.emissiveFactor;c.emissive=new We().setRGB(u[0],u[1],u[2],En)}return r.emissiveTexture!==void 0&&o!==Pt&&a.push(t.assignTexture(c,"emissiveMap",r.emissiveTexture,Xt)),Promise.all(a).then(function(){let u=new o(c);return r.name&&(u.name=r.name),hs(u,r),t.associations.set(u,{materials:e}),r.extensions&&to(s,u,r),u})}createUniqueName(e){let t=zt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(c){return n[_t.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(c,t).then(function(l){return yg(l,c,t)})}let o=[];for(let c=0,l=e.length;c<l;c++){let a=e[c],h=Nb(a),u=s[h];if(u)o.push(u.promise);else{let f;a.extensions&&a.extensions[_t.KHR_DRACO_MESH_COMPRESSION]?f=r(a):f=yg(new Lt,a,t),s[h]={primitive:a,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,c=[];for(let l=0,a=o.length;l<a;l++){let h=o[l].material===void 0?Pb(this.cache):this.getDependency("material",o[l].material);c.push(h)}return c.push(t.loadGeometries(o)),Promise.all(c).then(function(l){let a=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,p=h.length;d<p;d++){let x=h[d],g=o[d],m,_=a[d];if(g.mode===Ti.TRIANGLES||g.mode===Ti.TRIANGLE_STRIP||g.mode===Ti.TRIANGLE_FAN||g.mode===void 0)m=r.isSkinnedMesh===!0?new Ur(x,_):new dt(x,_),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),g.mode===Ti.TRIANGLE_STRIP?m.geometry=Ud(m.geometry,Dc):g.mode===Ti.TRIANGLE_FAN&&(m.geometry=Ud(m.geometry,na));else if(g.mode===Ti.LINES)m=new nc(x,_);else if(g.mode===Ti.LINE_STRIP)m=new Or(x,_);else if(g.mode===Ti.LINE_LOOP)m=new ic(x,_);else if(g.mode===Ti.POINTS)m=new Br(x,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&Db(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),hs(m,r),g.extensions&&to(s,m,g),t.assignFinalMaterial(m),u.push(m)}for(let d=0,p=u.length;d<p;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&to(s,u[0],r),u[0];let f=new oi;r.extensions&&to(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,p=u.length;d<p;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Vt(ia.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new qr(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),hs(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,c=[],l=[];for(let a=0,h=o.length;a<h;a++){let u=o[a];if(u){c.push(u);let f=new ot;r!==null&&f.fromArray(r.array,a*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[a])}return new tc(c,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],c=[],l=[],a=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],p=s.samplers[d.sampler],x=d.target,g=x.node,m=s.parameters!==void 0?s.parameters[p.input]:p.input,_=s.parameters!==void 0?s.parameters[p.output]:p.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),c.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",_)),a.push(p),h.push(x))}return Promise.all([Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(a),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],p=u[2],x=u[3],g=u[4],m=[];for(let v=0,y=f.length;v<y;v++){let b=f[v],T=d[v],A=p[v],w=x[v],S=g[v];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();let M=n._createAnimationTracks(b,T,A,w,S);if(M)for(let C=0;C<M.length;C++)m.push(M[C])}let _=new bc(r,void 0,m);return hs(_,s),_})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(c){if(c.isMesh)for(let l=0,a=s.weights.length;l<a;l++)c.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],c=s.children||[];for(let a=0,h=c.length;a<h;a++)o.push(n.getDependency("node",c[a]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(a){let h=a[0],u=a[1],f=a[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,Fb)});for(let d=0,p=u.length;d<p;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",c=[],l=s._invokeOne(function(a){return a.createNodeMesh&&a.createNodeMesh(e)});return l&&c.push(l),r.camera!==void 0&&c.push(s.getDependency("camera",r.camera).then(function(a){return s._getNodeRef(s.cameraCache,r.camera,a)})),s._invokeAll(function(a){return a.createNodeAttachment&&a.createNodeAttachment(e)}).forEach(function(a){c.push(a)}),this.nodeCache[e]=Promise.all(c).then(function(a){let h;if(r.isBone===!0?h=new Xo:a.length>1?h=new oi:a.length===1?h=a[0]:h=new Ut,h!==a[0])for(let u=0,f=a.length;u<f;u++)h.add(a[u]);if(r.name&&(h.userData.name=r.name,h.name=o),hs(h,r),r.extensions&&to(n,h,r),r.matrix!==void 0){let u=new ot;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new oi;n.name&&(r.name=s.createUniqueName(n.name)),hs(r,n),n.extensions&&to(t,r,n);let o=n.nodes||[],c=[];for(let l=0,a=o.length;l<a;l++)c.push(s.getDependency("node",o[l]));return Promise.all(c).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let a=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof On||f instanceof dn)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=a(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],c=e.name?e.name:e.uuid,l=[];ar[r.path]===ar.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(c);let a;switch(ar[r.path]){case ar.weights:a=ss;break;case ar.rotation:a=rs;break;case ar.translation:case ar.scale:a=os;break;default:switch(n.itemSize){case 1:a=ss;break;case 2:case 3:default:a=os;break}break}let h=s.interpolation!==void 0?Ib[s.interpolation]:Cr,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let p=new a(l[f]+"."+ar[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),o.push(p)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=lp(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof rs?ap:hu;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Ob(i,e,t){let n=e.attributes,s=new ai;if(n.POSITION!==void 0){let c=t.json.accessors[n.POSITION],l=c.min,a=c.max;if(l!==void 0&&a!==void 0){if(s.set(new D(l[0],l[1],l[2]),new D(a[0],a[1],a[2])),c.normalized){let h=lp(la[c.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let c=new D,l=new D;for(let a=0,h=r.length;a<h;a++){let u=r[a];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){let x=lp(la[f.componentType]);l.multiplyScalar(x)}c.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(c)}i.boundingBox=s;let o=new Fn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function yg(i,e,t){let n=e.attributes,s=[];function r(o,c){return t.getDependency("accessor",o).then(function(l){i.setAttribute(c,l)})}for(let o in n){let c=cp[o]||o.toLowerCase();c in i.attributes||s.push(r(n[o],c))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(c){i.setIndex(c)});s.push(o)}return St.workingColorSpace!==En&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${St.workingColorSpace}" not supported.`),hs(i,e),Ob(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Lb(i,e.targets,t):i})}function _g(i){let e=new Map,t=new Map,n=i.clone();return Mg(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),c=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=c.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Mg(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Mg(i.children[n],e.children[n],t)}var Bb=(i,e,t,n,s,r,o,c,l=0)=>[i*e,t,n,i*s,r,o,i*c,i*l],bg=(...i)=>[-1,1].map(e=>Bb(e,...i)),up=[["\u81EA\u7136\u5782\u624B"],["\u5355\u624B\u81F4\u610F"],["\u53CC\u624B\u4E3E\u8D77"],["\u88D9\u524D\u53E0\u624B",[[-.023,.932,.193,.89,-.39,.2,-.8,.35],[.036,.976,.204,-.93,-.37,.07,.84,-.27]],.044,-.035],["\u4FA7\u9996\u8046\u542C",[null,[.169,1.356,.111,.06,.98,-.19,.55,.11]],.03,-.128],["\u53CC\u624B\u6367\u5FC3",bg(.105,1.188,.198,-.93,.33,.04,.89,.11),.051,.03],["\u793C\u5BBE\u9080\u7EA6",[[-.055,1.056,.161,.92,.28,.05,-1.07,.12],[.362,1.106,.232,.74,.22,.64,1.16,1.27]],.087,.043],["\u53CC\u81C2\u8F7B\u5C55",bg(.383,.997,.115,.77,-.59,.16,.29,-.12),-.044,.043]],Us=up.map(([i])=>i);function Sg(i){let[,e,t=0,n=0]=up[i]||up[0];return e?{targets:e.map((r,o)=>{if(!r)return;let[c,l,a,h,u,f,d,p]=r,x=new D(h,u,f).normalize();return{goal:new D(c,l-.899,a),pole:d,aim:x,twist:p,fingers:new D(o?.025:-.025,-.094,.028).normalize()}}),nod:t,tilt:n}:void 0}function wg(i){let e=["Head","ArmL","ArmR","SleeveL","SleeveR","HandL","HandR"].map(s=>({bone:i[s],start:new Ct,last:new Ct})),t,n=0;return(s,r)=>{if(t!==s&&t!=null){n=0;for(let c of e)c.start.copy(c.last)}r==null||t==null?n=1:n=Math.min(1,n+r/.46);let o=n*n*(3-2*n);for(let{bone:c,last:l,start:a}of e)n<1&&c.quaternion.slerp(a,1-o),l.copy(c.quaternion);t=s}}var kb=[["L",-.075,.114,.193,-1.18,.23,.35],["R",.075,.111,.211,-1.18,-.23,-.27]];function Tg(i){let e=new D,t=new D,n=new D,s=new D,r=new D,o=new D,c=i.Spine,l=new Ct,a=new Ct,h=new Ct,u=new Ct,f=kb.map(([g,m,_,v,y,b,T])=>{let A=i["Arm"+g],w=i["Sleeve"+g],S=i["Hand"+g],M=w.position.length(),C=S.position.length(),O=new D(m,_,v),B=new Ct().setFromEuler(new jn(y,b,T,"YXZ"));return{arm:A,sleeve:w,hand:S,a:M,b:C,goal:O,palm:B}});function d(g,m,_,v,y,b,T){b.multiplyQuaternions(y,g.quaternion),r.copy(m).normalize().applyQuaternion(b),o.subVectors(v,_).normalize(),b.premultiply(u.setFromUnitVectors(r,o)),g.quaternion.slerp(h.copy(y).invert().multiply(b),T)}let p=Us.map((g,m)=>Sg(m)),x=new Ct;return(g,m)=>{let _=p[m];if(!(!g&&!_)){_&&(g=1,i.Head.rotation.x+=_.nod,i.Head.rotation.z+=_.tilt);for(let v=0;v<f.length;v++){let{arm:y,sleeve:b,hand:T,a:A,b:w}=f[v],S=_?_.targets[v]:f[v];if(!S)continue;let{goal:M}=S;e.copy(y.position).applyQuaternion(c.quaternion).add(c.position),n.subVectors(M,e);let C=Math.min(A+w,Math.max(.001,n.length()));n.normalize(),s.set(S.pole??.59*Math.sign(M.x),-1,0),s.addScaledVector(n,-s.dot(n)).normalize();let O=(A*A+C*C-w*w)/(2*C);t.copy(e).addScaledVector(n,O).addScaledVector(s,Math.sqrt(Math.max(0,A*A-O*O))),d(y,b.position,e,t,c.quaternion,l,g),d(b,T.position,t,M,l,a,g),_&&(r.copy(S.fingers).applyQuaternion(a),u.setFromUnitVectors(r,S.aim).multiply(a),u.premultiply(x.setFromAxisAngle(S.aim,S.twist))),T.quaternion.slerp(h.copy(a).invert().multiply(_?u:S.palm),g)}}}}function Ag(i){let e=i.geometry;if(e.hasAttribute("cuff"))return;let{skinIndex:t,position:n,surfaceKind:s}=e.attributes,r=new Uint8Array(n.count);if(i.name!=="Portrait"){let o=i.skeleton.bones.map(c=>/^(Sleeve|Hand)[LR]$/.test(c.name));for(let c=0;c<r.length;c++)!o[t.getX(c)]||s.getX(c)===1||n.getY(c)>.788&&(r[c]=1)}e.setAttribute("cuff",new Tt(r,1))}var Eg=`
  if(cuff>0.5 && seated>0.0){
    float fold=seated*(1.-smoothstep(.802,.931,position.y));
    transformed.z-=fold*.047;
    transformed.x+=sign(position.x)*fold*.028;
    float x=abs(transformed.x);
    float inside=1.-smoothstep(.137,.17,x);
    float lap=.619-.17*(transformed.z-.188)+.009*(1.-smoothstep(.018,.06,x));
    float gap=transformed.y-lap;
    transformed.y+=inside*seated*(sqrt(gap*gap+.00009)-gap)*.5;
  }`;var{PI:uu,sin:Os,cos:Fs,sqrt:Rg,abs:zb,min:Ig,max:fu}=Math,ha=(i,e,t)=>{let n=Ig(1,fu(0,(i-e)/(t-e)));return n*n*(3-2*n)},Vb=new D(1,0,0),Hb=(i,e)=>(i/(uu*2)+(e>0?.5:0))%1,ua=i=>1.49*i,Bc=i=>.08*i+.225*Os(uu*i),Cg=i=>.41*Os(ua(i))+.009*Fs(ua(i))-.362*Os(Bc(i))-.024*Fs(Bc(i)),du=i=>Cg(1)-Cg(i);function Gb(i,e,t,n,s,r,o,c){let l=Hb(t,e),a=.55-.092*s,h=fu(0,(l-a)/(1-a)),u=Os(uu*h),f=l<=a?a-2*l:a*(2*ha(h,0,1)-1)-2*(1-a)*h*(1-h)*(1-2*h),d=r*n*f,p=ha(l,a-.165,a+.04)*(1-ha(h,.25,.92)),x=1-ha(l,0,.126)+ha(h,.7,1),g=n*c*((.25+.25*s)*p-.092*x),m=g>0?.149:-.044,_=n*(.064+.067*s)*u*u*(1.08+.38*Fs(h*uu)),v=zb(o)*n*r*a*.88;return i.set(e*(.071+v)+o*d,.126*Fs(g)+m*Os(g)+_+.002*n,-.015+c*d+.126*Os(g)+m*(1-Fs(g))),g}function Pg(i){let e=i.Hips,t=["L","R"].map((h,u)=>{let f=i["Thigh"+h],d=i["Boot"+h],p=i["Foot"+h];return{thigh:f,shin:d,foot:p,side:u?1:-1,upper:d.position.clone().normalize(),lower:p.position.clone().normalize(),a:d.position.length(),b:p.position.length(),ankle:new D,hip:new D}}),n=new D,s=new D,r=new D,o=new D,c=new Ct,l=new Ct,a=new Ct;return(h,u,f,d,p,x,g)=>{let m=Os(h),_=Fs(h),v=.127+.41*Fs(ua(g))-.009*Os(ua(g))+.362*Fs(Bc(g))-.024*Os(Bc(g));e.position.set(-.022*m*u,v-u*(.051+.019*Fs(2*h)+.013*f),0),e.rotation.set(0,-_*u*x*.076,.029*m*u);for(let y of t){let{thigh:b,shin:T,foot:A,side:w,a:S,b:M,hip:C,ankle:O}=y;if(b.rotation.set(-ua(g),0,w*(.016-.035*g)),T.rotation.set(ua(g)+Bc(g),0,w*.026*g),A.quaternion.identity(),g>0&&(A.quaternion.multiplyQuaternions(b.quaternion,T.quaternion).invert(),A.rotateY(w*.086*g)),u<1e-4)continue;y.roll=Gb(O,w,h,u,f,d,p,x),C.copy(b.position).applyQuaternion(e.quaternion);let B=O.x-C.x-e.position.x,V=O.z-C.z,X=O.y-C.y+Rg(fu(.1,(S+M-.001)**2-B*B-V*V));e.position.y=Ig(e.position.y,X)}if(!(u<1e-4))for(let{thigh:y,shin:b,foot:T,side:A,a:w,b:S,hip:M,ankle:C,upper:O,lower:B,roll:V}of t){n.copy(C).sub(M).sub(e.position);let X=n.length();n.normalize(),s.set(A*.052+p*.2,0,1),s.addScaledVector(n,-s.dot(n)).normalize();let F=(w*w+X*X-S*S)/(2*X);r.copy(n).multiplyScalar(F).addScaledVector(s,Rg(fu(0,w*w-F*F))),o.copy(n).multiplyScalar(X).sub(r),c.setFromUnitVectors(O,r.normalize()),l.setFromUnitVectors(B,o.normalize());let H=ha(u,0,.34);y.quaternion.slerp(a.copy(e.quaternion).invert().multiply(c),H),b.quaternion.slerp(a.copy(c).invert().multiply(l),H),T.quaternion.slerp(a.setFromAxisAngle(Vb,V).premultiply(l.invert()),H)}}}var kc=i=>i*1.95-.131,Lg=`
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
`,Dg=`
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
`;var Wb=`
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
`,Xb=`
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
`,qb=`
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
`;function Ng(i,e){Object.assign(i.uniforms,e),i.vertexShader=`attribute float cuff; uniform float seated; attribute float surfaceKind; varying vec4 vRest; varying vec3 vBody,vCastNormal; uniform float floorY;
`+i.vertexShader.replace("#include <skinnormal_vertex>",`#include <skinnormal_vertex>
`+Lg).replace("#include <project_vertex>",Eg+`
#include <project_vertex>
      vRest=vec4(position,surfaceKind);
      vBody=transformed;
      vBody.y=(modelMatrix*vec4(transformed,1.)).y-floorY;`),i.fragmentShader=Wb+i.fragmentShader.replace("#include <common>",`#include <common>
`+Dg).replace("#include <color_fragment>",Xb).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
      roughnessFactor=mix(roughnessFactor,.39-.12*fresh-.09*bead,coat);
      roughnessFactor=mix(roughnessFactor,.153+.051*(1.-relief),steel);
      roughnessFactor=mix(roughnessFactor,.193+.027*relief-.08*wet,dip);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor=.97*steel;`).replace("#include <opaque_fragment>",qb)}var fp=i=>(i=Math.min(1,Math.max(0,i)),i*i*(3-2*i));function Ug(i){return fp(i/.092)*(1-fp((i-.151)/.177))}function Fg(i=Math.random){let e=0,t=1/0,n=!1,s=1,r=0;return(o,c,l)=>{(c<t||c-t>.6)&&(e=c+1.35+i()*1.55,n=!1),t=c;let a=(c-e)*s;a>.35&&(n=!n&&i()<.16,e=c+(n?.095+i()*.08:2.05+i()*4.1),s=n?1.21:.94+i()*.2,r=(i()-.5)*.018);let h=1-fp(l);return o.set(h*Ug(a),h*Ug(a-r))}}function Og(i,e,t){let n=i.attributes.position,s=new Tt(new Float32Array(n.count*4),4),r=new Tt(new Float32Array(n.count*2),2);for(let{rim:o,spans:c,lids:l}of e){let f=function(d,p,x){for(let g=d;g<d+p;g++){let m=Math.abs(n.getX(g)),_=n.getY(g),v=1;for(;v<o.length-1&&m>o[v][0];)v++;let y=o[v-1],b=o[v],T=Math.min(1,Math.max(0,(m-y[0])/Math.max(1e-6,b[0]-y[0]))),A=y[1]+T*(b[1]-y[1]),w=y[2]+T*(b[2]-y[2]),S=Math.min(1,Math.max(0,(m-a)/h)),M=o[0][1]-u*(1.78*S*(1-S)+.075*S);if(x==="iris"||x==="white"){x==="white"&&(t[3*g+2]=2);let B=65e-5;s.setXYZW(g,A-_+B,_-w+B,A-M+B+.001,M-w+B+5e-4);continue}let C=M+(_-A-.0023)*.56;x==="brow"?C=_-94e-5:x==="crease"?C=_-.0034*4*S*(1-S):x==="lower"?C=M+(_-w)*.75:x==="corner"?C=M+(_-(A+w)*.5)*.26:x==="wing"&&(C=M+(_-A-.003)*.45-9e-4);let O=C-_;x==="brow"?r.setXY(g,1,S*2-1):x!=="crease"&&r.setXY(g,-1,S*(1-S)*4),s.setXYZW(g,O,-Math.min(.00165,Math.abs(O)*.056),0,0)}},a=o[0][0],h=o.at(-1)[0]-a,u=Math.max(...o.map(d=>d[1]-d[2]));for(let[d,p]of c)f(d,p,"iris");for(let d of l)f(...d)}i.setAttribute("lidData",s),i.setAttribute("features",r)}var Bg=`
  vIris=irisLocal;
  float amount=position.x<0.?blink.x:blink.y;
  vLid=vec3(lidData.xy-amount*lidData.zw,amount);
  if(irisLocal.z<.5) transformed.yz+=amount*lidData.xy;
`,kg=`
  if(vIris.z>.5 && vLid.z>.001){
    if(vLid.z>.987 || min(vLid.x,vLid.y)<0.) discard;
    outgoingLight*=1.-.22*(1.-smoothstep(0.,.0045,vLid.x))*smoothstep(0.,.24,vLid.z);
  }
`;var dp=[["\u81EA\u7136\u795E\u60C5",[0,0,0,0],[0,0,0,0],[0,0],0],["\u6E29\u67D4\u5FAE\u7B11",[.015,0,.0046,.26],[0,.002,.001,0],[.15,.15],0],["\u4FCF\u76AE\u7728\u773C",[.016,-.0012,.0058,.37],[0,.003,.001,.0055],[1,.03],0],["\u5F2F\u7738\u751C\u7B11",[.017,0,.006,.58],[0,.003,.002,.019],[1,1],0],["\u542B\u7F9E\u5782\u7738",[.009,0,.0018,.76],[-.003,.002,-.005,0],[.41,.41],-.002],["\u4FA7\u76EE\u6D45\u7B11",[.014,.0019,.003,.16],[5e-4,.003,.001,0],[.04,.16],.0044],["\u8BA4\u771F\u51DD\u89C6",[.013,0,-.002,.04],[-.001,-.004,.006,0],[.22,.22],0],["\u5B89\u9759\u5408\u773C",[.011,0,.001,.12],[0,0,-.001,.0015],[1,1],0]],fa=dp.map(i=>i[0]),zc=i=>(i=Math.max(0,Math.min(1,i)),i*i*i*(i*(i*6-15)+10));function zg(i){let e=new ht(0,0,0,0),t=new ht(0,0,0,0),n=[0,0];i.mouth={value:e},i.expression={value:t},i.lipOrigin={value:new D},i.glance={value:0};let s=-1,r=1,o=0,c=new ht,l=new ht,a=[0,0],h=new ht,u=new ht;return(f,d)=>{let[,p,x,g,m]=dp[f]||dp[0];f!==s&&(r=s<0?1:0,s=f,c.copy(e),l.copy(t),o=i.glance.value,a[0]=n[0],a[1]=n[1],h.fromArray(p),u.fromArray(x)),r=d==null?1:Math.min(1,r+d),i.glance.value=o+(m-o)*zc(r/.315),t.lerpVectors(l,u,zc(r/.405)),e.lerpVectors(c,h,zc((r-.046)/.46)),e.w=c.w+(h.w-c.w)*zc(r/.58);let _=i.blink.value;for(let v=0;v<2;v++){let y=g[v]>a[v],b=zc((r-.016*v)/(y?.295:.42));n[v]=a[v]+b*(g[v]-a[v]),_.setComponent(v,1-(1-_.getComponent(v))*(1-n[v]))}}}var pp=`uniform vec3 lipOrigin; uniform vec4 expression,mouth; uniform float glance;
`,Vg=`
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
`,Hg=`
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
`;var Yb=new lu,Bs=i=>Math.min(1,Math.max(0,i)),da=(i,e,t)=>Bs((i-e)/(t-e)),I=(i,e,t)=>{let n=da(i,e,t);return n*n*(3-2*n)},Vc=i=>Uint8Array.from(atob(i),e=>e.charCodeAt(0)).buffer;async function mp(i){return(await Yb.parseAsync(Vc(i),"")).scene}function Gg(i=Math.random){let e=!1,t=2.5+i()*2.5,n=0,s=1.6;return r=>{n+=r,n>=t+s&&(n-=t+s,e=!e,t=e?2+i()*2.5:3+i()*4);let o=I(n,t,t+s);return e?1-o:o}}function Kb(i){let e=i.geometry,t=i.userData.eyeMap;if(!e.hasAttribute("irisLocal")){let s=e.attributes.position,r=new Float32Array(s.count*3);for(let{center:o,radius:c,spans:l}of t)for(let[a,h]of l)for(let u=a;u<a+h;u++)r[3*u]=(s.getX(u)-o[0])/c[0],r[3*u+1]=(s.getY(u)-o[1])/c[1],r[3*u+2]=1;Og(e,t,r),e.setAttribute("irisLocal",new Tt(r,3))}let n=new D;for(let s of t)n.addScaledVector(new D().fromArray(s.center),.5);return n}var Zb=`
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
`;function pu(i,e=0){let t=_g(i),n={},s={seated:{value:0},metal:{value:0},coatHeight:{value:kc(0)},rubber:{value:0},floorY:{value:0},variant:{value:e},imprint:{value:0},clock:{value:0},wet:{value:0},surface:{value:-1},fresh:{value:0},blink:{value:new _e},probe:{value:new D}},r=zg(s),o=new sn({vertexColors:!0,side:an,roughness:.46,envMapIntensity:.46});o.onBeforeCompile=g=>Ng(g,s);let c=o.clone(),l=o.clone();c.onBeforeCompile=g=>{o.onBeforeCompile(g),g.vertexShader=pp+`attribute vec2 features; attribute vec3 irisLocal; attribute vec4 lidData; uniform vec2 blink; varying vec3 vIris,vLid;
`+g.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+Bg+Vg),g.fragmentShader=pp+`uniform float imprint; varying vec3 vIris,vLid;
`+g.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+Hg).replace("#include <opaque_fragment>",Zb+kg+`
#include <opaque_fragment>`)},Object.assign(l,{onBeforeCompile:o.onBeforeCompile,transparent:!0,opacity:.41,depthWrite:!1}),t.traverse(g=>{if(n[g.name]=g,!!g.isMesh){if(g.material=g.name==="Silk"?l:g.name==="Portrait"?c:o,g.frustumCulled=!1,!g.geometry.hasAttribute("surfaceKind")){let m=new Uint8Array(g.geometry.attributes.position.count);for(let[_,v,y]of g.userData.regions)m.fill(y,_,_+v);g.geometry.setAttribute("surfaceKind",new Tt(m,1))}Ag(g)}});let a=Kb(n.Portrait);s.lipOrigin.value.fromArray(n.Portrait.userData.lipAnchor);let h=a.clone().sub(n.Head.getWorldPosition(new D)),u=Pg(n),f=Fg(),d=Tg(n),p=n.Spine.position.y;function x(g,{phase:m=0,inhale:_=0,walk:v=0,jog:y=0,stepLength:b=.543,lateral:T=0,forward:A=1,sit:w=0,freeze:S=0,wind:M=0,gesture:C=0,look:O=0,pitch:B=0,metal:V=0,gloss:X=0,rubber:F=0,wet:H=0,surface:k=-1,fresh:$=0,inspection:K=null}={}){K?s.probe.value.set(K.height-t.position.y,K.energy,K.pass):s.probe.value.y=0;let{sin:se,cos:Te}=Math,De=1-S;s.metal.value=V,s.coatHeight.value=kc(X),s.rubber.value=F,s.floorY.value=t.position.y,s.clock.value=g,s.wet.value=H,s.surface.value=k,s.fresh.value=$,f(s.blink.value,g,S),_&&s.blink.value.multiplyScalar(1-.61*_).addScalar(.61*_),n.Spine.position.y=p+.011*_,u(m,v,y,b,T,A,w),n.Skirt.rotation.set(-1.26*w-v*(.144+.036*Te(m*2-.62)),-.035*v*se(m-.62),-.046*v*se(m-.29)),n.Skirt.scale.y=1+.52*w;let ye=v*(.054+.11*y)*A+.316*se(Math.PI*w)+.038*w;n.Spine.rotation.set(-.038*w+.016*se(g*2)*De+ye-.032*_,-n.Hips.rotation.y*1.77,.012*se(g)*De-.048*v*se(m-.18)-T*.056*v),n.Head.rotation.set(B-.027+.033*se(g*1.54)*De-ye*.75-.063*_,O+.029*se(g*.81)*De+n.Hips.rotation.y*.58,De*se(g*.83)*.038+v*(.017*se(m)+T*.044));for(let[J,Z]of[["L",-1],["R",1]]){let ae=-Te(m-.18)*Z*v*A,ge=C===1&&Z===1||C===2?1:0;n["Arm"+J].rotation.set(ae*(.294+.111*y)-.29*w-.89*ge,.04*Z,Z*(.002+ge*.25+.018*De*se(g*1.3)+.08*w+.058*v)+.078*T*v*Te(m)),n["Sleeve"+J].rotation.set(-.07-w*.83-.93*ge-v*(.102+.26*y)+ae*.104,Z*-.1,-Z*(w*.42+.17*ge)),n["Hand"+J].rotation.set(ge*.56-.08*se(g*2)*De-.053*Z*v*Te(m-.36),0,0),n["Train"+J].rotation.set(.16*v+.026*se(g*1.67)*De+.043*v*Te(m*2-.8),0,.048*v*se(m-.88)),n["Hair"+J].rotation.set(.023+v*.101*A+se(2*m-.5)*v*.027,M*.22+.031*se(g*1.6)*De,.026*se(1.2*g)*De+M*(.45+.09*se(g*6))+v*(.052*se(m-.65)-T*.09))}let Ue=I(w,.14,1);d(Ue,C),s.seated.value=I(w,.74,1)}return{model:t,pose:x,joint:n,fx:s,eyeOffset:h,expression:r}}var Hc=new D;function Ai(i,e,t,n,s,r){let o=2*Math.PI*s/4,c=Math.max(r-2*s,0),l=Math.PI/4;Hc.copy(e),Hc[n]=0,Hc.normalize();let a=.5*o/(o+c),h=1-Hc.angleTo(i)/l;return Math.sign(Hc[t])===1?h*a:c/(o+c)+a+a*(1-h)}var mu=class i extends Si{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let c=this.toNonIndexed();this.index=null,this.attributes.position=c.attributes.position,this.attributes.normal=c.attributes.normal,this.attributes.uv=c.attributes.uv;let l=new D,a=new D,h=new D(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=u.length/6,x=new D,g=.5/o;for(let m=0,_=0;m<u.length;m+=3,_+=2)switch(l.fromArray(u,m),a.copy(l),a.x-=Math.sign(a.x)*g,a.y-=Math.sign(a.y)*g,a.z-=Math.sign(a.z)*g,a.normalize(),u[m+0]=h.x*Math.sign(l.x)+a.x*r,u[m+1]=h.y*Math.sign(l.y)+a.y*r,u[m+2]=h.z*Math.sign(l.z)+a.z*r,f[m+0]=a.x,f[m+1]=a.y,f[m+2]=a.z,Math.floor(m/p)){case 0:x.set(1,0,0),d[_+0]=Ai(x,a,"z","y",r,n),d[_+1]=1-Ai(x,a,"y","z",r,t);break;case 1:x.set(-1,0,0),d[_+0]=1-Ai(x,a,"z","y",r,n),d[_+1]=1-Ai(x,a,"y","z",r,t);break;case 2:x.set(0,1,0),d[_+0]=1-Ai(x,a,"x","z",r,e),d[_+1]=Ai(x,a,"z","x",r,n);break;case 3:x.set(0,-1,0),d[_+0]=1-Ai(x,a,"x","z",r,e),d[_+1]=1-Ai(x,a,"z","x",r,n);break;case 4:x.set(0,0,1),d[_+0]=1-Ai(x,a,"x","y",r,e),d[_+1]=1-Ai(x,a,"y","x",r,t);break;case 5:x.set(0,0,-1),d[_+0]=Ai(x,a,"x","y",r,e),d[_+1]=1-Ai(x,a,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var gu=class extends Dr{constructor(){super();let e=new Si;e.deleteAttribute("uv");let t=new sn({side:Cn}),n=new sn,s=new Bi(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new dt(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new As(e,n,6),c=new Ut;c.position.set(-10.906,2.009,1.846),c.rotation.set(0,-.195,0),c.scale.set(2.328,7.905,4.651),c.updateMatrix(),o.setMatrixAt(0,c.matrix),c.position.set(-5.607,-.754,-.758),c.rotation.set(0,.994,0),c.scale.set(1.97,1.534,3.955),c.updateMatrix(),o.setMatrixAt(1,c.matrix),c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),c.updateMatrix(),o.setMatrixAt(2,c.matrix),c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),c.updateMatrix(),o.setMatrixAt(3,c.matrix),c.position.set(2.291,-.756,-2.621),c.rotation.set(0,-.286,0),c.scale.set(1.546,1.552,1.496),c.updateMatrix(),o.setMatrixAt(4,c.matrix),c.position.set(-2.193,-.369,-5.547),c.rotation.set(0,.516,0),c.scale.set(3.875,3.487,2.986),c.updateMatrix(),o.setMatrixAt(5,c.matrix),this.add(o);let l=new dt(e,pa(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let a=new dt(e,pa(50));a.position.set(-16.109,18.021,-8.207),a.scale.set(.1,2.425,2.751),this.add(a);let h=new dt(e,pa(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new dt(e,pa(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let f=new dt(e,pa(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new dt(e,pa(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function pa(i){return new _c({color:0,emissive:16777215,emissiveIntensity:i})}var qe=1055014,ct=2701385,Mt=3558757,gn=9019829,qt=13227746,yt=13737577,zi=7403518,Ei=16745391,cr=527896,oe=Math.PI,ma=new Map,gp=new Map,Gc=(i,e)=>(gp.has(i)||gp.set(i,e()),gp.get(i));function It(i,e=.37,t=.43){if(i?.isMaterial)return i;let n=[i,e,t].join();return ma.has(n)||ma.set(n,new sn({color:i,roughness:t,metalness:e})),ma.get(n)}var xn=i=>new Pt({color:i}),Ze=xn(zi),nt=xn(Ei),Pn=xn(15793407),cn=xn(16756848),fi=xn(8454076);function ks(i,e=.19){return new sn({color:i,transparent:!0,opacity:e,roughness:.19,metalness:.25,depthWrite:!1,side:an})}function Zt(i,e,t=0,n=0,s=0,r=0){return i.add(e),e.position.set(t,n,s),e.rotation.y=r,e}var j=(...i)=>Zt(i[0],new oi,...i.slice(1));function zs(i,e,t,n,s,r,o=0){return Zt(i,new dt(e,It(t)),n,s,r,o)}function L(i,e,t,n,s,r,o,c,l=0,a=0){let h=zs(i,l?Gc([s,r,o,l].join(),()=>new mu(s,r,o,1,l)):Gc("unit",()=>new Si),c,e,t,n,a);return l||h.scale.set(s,r,o),h}function Ae(i,e,t,n,s,r,o,c=28){let l=zs(i,Gc("c"+c,()=>new ac(1,1,1,c)),o,e,t,n);return l.scale.set(s,r,s),l}function Je(i,e,t,n,s,r,o,c=!1){let l=zs(i,Gc("r"+s+"/"+r,()=>new Hr(s,r,8,64)),o,e,t,n);return c&&(l.rotation.x=-oe*.5),l}function Ot(i,e,t,n,s,r,o,c=0){let l=zs(i,Gc("sheet",()=>new li(1,1)),o,e,t,n,c);return l.scale.set(s,r,1),l}function Qt(i,e,t,n,s,r=3,o=4){return Zt(i,new Bi(s,r,o,1.65),e,t,n)}function un(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new kr(n);return s.colorSpace=Xt,s.anisotropy=4,s}function bn(i,e=!1){return new Pt({map:i,transparent:e,depthWrite:!e,side:an})}function jb(i,e="",t="#c7ffff",n="#122738",s=62){let r=i+e+t+n+s;if(!ma.has(r)){let o=un(768,176,(l,a,h)=>{n&&(l.fillStyle=n,l.fillRect(0,0,a,h)),l.fillStyle=t,l.textAlign="center",l.textBaseline="middle",l.font="bold "+s+'px "Microsoft YaHei",sans-serif',l.fillText(i,a/2,e?64:89,a-25),e&&(l.font="bold 29px Consolas, monospace",l.fillText(e,a/2,132,a-22))}),c=bn(o,!n);c.side=Mn,ma.set(r,c)}return ma.get(r)}var Ht=(i,e,t,n,s,r,o="",c,l,a)=>Ot(i,e,t,n,s,s*176/768,jb(r,o,c,l,a)),xp=un(128,128,i=>{let e=i.createRadialGradient(64,64,0,64,64,64);for(let[t,n]of[[0,1],[.14,.76],[.39,.27],[.7,.07],[1,0]])e.addColorStop(t,"rgba(255,255,255,"+n+")");i.fillStyle=e,i.fillRect(0,0,128,128)});function Rt(i,e,t,n,s,r,o,c){let l=Zt(i,new ec(new Wo({map:xp,color:s,transparent:!0,opacity:c,depthWrite:!1,blending:In})),e,t,n);return l.scale.set(r,o,1),l}function us(i,e,t,n,s=1.35,r=.78){let o=Ot(i,e,t,n,s,r,new Pt({map:xp,transparent:!0,color:459796,opacity:.88,depthWrite:!1}));return o.rotation.x=-oe/2,o}function Wg(i,e,t=!0){let n=new aa(i),s=new gu;e.environment=n.fromScene(s,.045).texture,e.environmentIntensity=.8,n.dispose(),s.dispose(),e.add(new wc(14806271,9867437,.88));let r=Zt(e,new sr(16773606,1.52),-2.6,4.2,t?3.4:-3.4),o=Zt(e,new sr(9166591,1.52),3,2,-4);return{key:r,rim:o}}function pt(i){i.updateWorldMatrix(!0,!0);let e=i.matrixWorld.clone().invert(),t=new Map;i.traverse(n=>{if(!n.isMesh||n.material.transparent)return;let s=n.geometry.uuid+n.material.uuid;t.has(s)||t.set(s,[]),t.get(s).push(n)});for(let n of t.values()){if(n.length<3)continue;let s=n[0],r=new As(s.geometry,s.material,n.length);n.forEach((o,c)=>{r.setMatrixAt(c,new ot().multiplyMatrices(e,o.matrixWorld)),o.removeFromParent()}),i.add(r)}}var Vi=bn(un(512,64,i=>{i.fillStyle="#19232c",i.fillRect(0,0,512,64),i.fillStyle="#e59c40",i.transform(1,0,-.7,1,0,0);for(let e=0;e<600;e+=64)i.fillRect(e,0,31,64)})),Ke=It(7832720,.8,.26);function ga(i,e,t,n,s,r){L(i,0,-.135,n,e,.24,t,qe);for(let o=-e/2+s/2;o<e/2;o+=s)for(let c=-t/2+s/2;c<t/2;c+=s)L(i,o,-.048,c+n,s-.01,.096,s-.01,r)}function Qn(i,e,t,n,s){let r=new Lt,o=new Float32Array(e*3);for(let c=0;c<o.length;c++)o[c]=(Math.random()-.5)*t[c%3];return r.setAttribute("position",new Tt(o,3)),Zt(i,new Br(r,new ir({map:xp,color:n,size:s,transparent:!0,opacity:.65,depthWrite:!1,blending:In})))}var rn=80,kn=154,yu=i=>i>=46&&i<180,so=(i,e)=>i===55?I(e,0,2.6):i>55?1-I(i,55.08,58.1):0,xa=(i,e=!1)=>I(i,6.15,8.43)*(e?1:1-I(i,66.18,68.55)),Xg=i=>I(i,64,64.38)*(1-I(i,65.89,66.27)),vu=i=>!!i&&(i.mode==="align"||i.mode==="fit");function _u(i){return .48*I(i,46,50)+.52*I(i,56,61)-.62*I(i,68,79)+.16*I(i,121,130)-.38*I(i,141,148)-.16*I(i,166,176)}var yp=[[28,-.69,.079],[30,.72,.105],[32,-.47,.058],[34.2,.76,.09],[37,-.74,.089],[39.6,.48,.071],[42.8,.76,.099],[44.7,-.55,.066],[47.57,.72,.103],[50.81,-.61,.083],[53.42,.64,.084],[56.5,-.64,.105],[60.57,.64,.084],[63,-.54,.078]],Ri=[["cvQ1",["\u4ECD\u8981\u81EA\u5DF1\u79FB\u52A8","\u4FDD\u6301\u6446\u597D\u7684\u59FF\u52BF","\u60F3\u6362\u4E2A\u59FF\u52BF"],1],["cvQ2",["\u62D2\u7EDD\u8C03\u6574","\u53EA\u63A5\u53D7\u81EA\u5DF1\u8C03\u6574","\u63A5\u53D7\u8C03\u6574\u4E0E\u5C55\u793A"],2],["cvQ3",["\u613F\u610F\u88AB\u6536\u85CF","\u4ECD\u8981\u72EC\u7ACB\u884C\u52A8","\u62D2\u7EDD\u88AB\u5E26\u8D70"],0]];function fs(i){let e=Ri[i.slot][2];return[0,1,2].filter(t=>t===e||!(i.rejectedMask&1<<t))}var Jb={answer:["\u56DE\u7B54\u95EE\u9898","\u5728\u76EE\u955C\u5185\u9009\u62E9\u7B54\u6848"],confirm:["\u786E\u8BA4\u590D\u8FF0","\u9010\u53E5\u786E\u8BA4\u5BA3\u8A93\u8BCD"],gear:["\u88C5\u5907\u9009\u62E9","\u9009\u62E9\u76EE\u955C\u4F69\u6234\u65B9\u5F0F"]},Hi=[];function Yt(i,e,t="",n=0,s=0){Hi.push({at:i,mode:e,voice:t,slot:n,seconds:s})}Yt(0,"arrival","v23");Yt(6,"align","",0,.6);Yt(6.48,"fit","",0,2.57);Yt(8.5,"pulse","",0,6);Yt(14.5,"lock","cvLock",0,6);Yt(20.5,"release","",0,4);Yt(24.5,"into","cvInto",0,2);var qg=["cvWash1","cvWash2","cvMeter1","cvWash3","cvWash4","cvMeter2","cvWash5"];qg.forEach((i,e)=>Yt(26.5+e,"wash",i));Yt(33.5,"test","cvTest");Ri.forEach(([i],e)=>{let t=36+e*5;Yt(t-1.25,"ask","cvAsk",e),Yt(t-1,"question",i,e),Yt(t,"answer","",e);for(let[n,s]of Array.from(e===2?"abcd":"abc").entries())Yt(t+.01+n,"reply","cvR"+(e+1)+s,e)});Yt(50,"pass","cvPass");Yt(51,"pass","cvGood");Yt(52,"oath","cvRepeat");for(let i=0;i<3;i++)Yt(53+i*2,"lead","cvLead"+(i+1),i),Yt(54+i*2,"confirm","",i),Yt(54.01+i*2,"speak","cvOath"+(i+1),i);Yt(60,"written","cvWritten",2);var $b=Hi.length;Yt(60.4,"implant","cvChip",2,6.4);var Wc=i=>i?.mode==="implant"?Math.min(1,Math.max(0,(i.sec-60.4)/.4)):0;for(let i=1;i<=4;i++)Yt(60+i*.8,"end","cvEnd"+i);Yt(64,"gear");Yt(64.01,"exit","",0,9.99);Yt(74,"done");function vp(i){let e=["cvWash3","cvWash4","cvWash5"][i.slot],t=i.errors===1?["cvMeter1",e,"cvMeter2"]:i.errors===2?["cvWash1","cvMeter1",e,"cvMeter2",e==="cvWash5"?"cvWash3":"cvWash5"]:qg;return[["reject","cvR"+(i.slot+1)+"x"+i.wrong],["regret","cvRegret"+(i.slot+1)],["retry","cvRetry"],...t.map(n=>["wash",n]),["ask","cvAsk"],["question",Ri[i.slot][0]]]}function _p(i){if(i.mode!=="answer"||i.age<5||i.age>22)return;let e=i.age>=15.5;if(!(!e&&i.age>=12))return{id:"cvHint"+(i.slot+1)+(e?"b":"a"),age:i.age-(e?15.5:5)}}function Mu(i){return i.mode!=="wash"||!i.span?0:(i.retry?vp(i)[i.retry]?.[0]==="ask":Hi[i.node+1].mode==="test")?1-I(i.span-i.age,0,Math.min(i.span*.62,1.42)):0}function Yg(i,e){let t=_p(i);t&&t.age<e.bank.voices[t.id].duration&&e.cue(t.id,1,t.age)}var Qb=i=>i<=6?0:i<33.5?1:i<52?2:i<60?3:i<=64?4:5,Wi=i=>i?.mode==="gear",Gi=i=>!!i&&i.sec>=8.5&&i.sec<26.5,ei=i=>!!i&&i.sec>=8.5&&i.sec<=64;function Vs(i){let e=Jb[i.mode];return e?[i.sec,...e]:null}function Mp(i){return i.mode==="implant"?"\u8111\u5185\u63A7\u5236\u82AF\u7247\u690D\u5165":Gi(i)?"\u89C6\u89C9\u9501\u5B9A":i.mode==="reject"?"\u539F\u4EBA\u683C\u56DE\u590D":i.mode==="regret"?"\u56DE\u590D\u5224\u5B9A":i.retry?"\u5F3A\u5316\u6E05\u6D17":i.written&&!Wi(i)&&i.step===4?"\u4EBA\u5076\u6A21\u5F0F\u5199\u5165":["\u76EE\u955C\u63A5\u9A73",i.mode==="fit"?"\u76EE\u955C\u63A5\u9A73":"\u6F5C\u5728\u53CD\u6297\u6E05\u6D17","\u539F\u4EBA\u683C\u6D4B\u8BD5","\u786E\u8BA4\u4E0E\u5BA3\u8A93","\u88C5\u5907\u9009\u62E9",i.keepVisor?"\u7EE7\u7EED\u4F69\u6234":"\u5378\u4E0B\u76EE\u955C"][i.step]}function xu(i,e){let{at:t,mode:n,slot:s,voice:r}=Hi[e];r==="cvWash1"&&(i.washStart=i.motion),Object.assign(i,{node:e,mode:n,slot:s,voice:r,sec:t,age:0,choice:0,step:Qb(t),retry:0,matched:t>=50?3:t>=34.75?s:0,locked:t>=60?3:t>=53?s:0,written:t>=60}),n==="answer"&&(i.choice=fs(i)[0])}function no(i=0){let e={version:4,motion:0,nudge:0,washStart:0},t=Hi.findLastIndex(s=>s.at<=i);xu(e,Math.max(0,t));let n=Hi[e.node];return!Vs(e)&&n.mode!=="done"&&(e.sec=i,e.offset=(i-n.at)/(Hi[e.node+1].at-n.at)),e}function Kg(i){if(i.retry&&!i.errors&&(i={...i,errors:1,retry:[0,3,5,7,8][i.retry]}),i.errors&&Number.isInteger(i.wrong)&&(i.rejectedMask??=1<<i.wrong),i.mode==="answer"&&!fs(i).includes(i.choice)&&(i.choice=fs(i)[0]),i.version===4)return i;if(i.version===3||i.version===2){if(i.mode==="mount"||i.mode==="fit")return no(i.sec);let s=i.node>=$b?i.node+1:i.node,r=i.mode==="written"?60+(i.sec-60)*.5:i.sec;return{...i,version:4,node:s,sec:r}}let e=i.sec,t=e<=8.5||e>=64?e:i.step===4?64:i.step===3?52:i.step===2&&e>=36?36+Math.min(2,i.matched||0)*5:e>=20?26.5:8.5,n=no(t);return n.keepVisor=!!i.keepVisor,Wi(n)&&(n.choice=i.choice===1?1:0),n}function io(i,e,t=1){if(i.mode==="answer"){Yg(i,e);return}let n=Hi[i.node].seconds,s=e.bank.voices[i.voice]?.duration||0,r=e.bank.voices[i.voice]?.who==="C",o=n?Math.max(1,s/(n-.09)):i.age>0&&i.rate?i.rate:Math.min(t,r?1.08:1.16);i.rate=o,i.span=n||s/o+(r?.54:.22),i.offset&&(i.age=i.span*i.offset),i.voice&&i.age*o<s&&e.cue(i.voice,o,i.age*o),i.offset=0}function Xc(i){Gi(i)&&!i.nudge&&(i.nudge=.56)}function Zg(i,e){if(i.mode==="answer"){let t=fs(i);i.choice=t[(t.indexOf(i.choice)+e+t.length)%t.length]}Wi(i)&&(i.choice=(i.choice+e+2)%2)}function jg(i,e,t,n=1){if(!Vs(i))return!1;let s=t??i.choice;if(Wi(i)){if(s!==0&&s!==1)return!1;i.keepVisor=s===0,e.play("button",.45)}else if(i.mode==="answer"){if(!fs(i).includes(s))return!1;if(s!==Ri[i.slot][2]){i.errors=Math.min(3,(i.errors||0)+1),i.wrong=s,i.rejectedMask=(i.rejectedMask||0)|1<<s;let[r,o]=vp(i)[0];return Object.assign(i,{retry:1,mode:r,voice:o,age:0}),e.play("button",.31,.72),io(i,e,n),!0}i.errors=0,i.rejectedMask=0,delete i.wrong,e.play("bell",.48,.92+i.slot*.14)}else e.play("button",.52);return xu(i,i.node+1),io(i,e,n),!0}function bp(i,e,t){if(i.retry){let n=vp(i)[i.retry];if(n){let[s,r]=n;Object.assign(i,{mode:s,voice:r,age:0,retry:i.retry+1}),s==="retry"?(i.washStart=i.motion,e.play("sweep",.37,.86+i.errors*.08)):s==="wash"&&e.play("probe",.14+.04*i.errors,.82+.07*i.retry,i.retry%2?.56:-.56)}else xu(i,i.node)}else i.mode==="speak"&&e.play("latch",.45,1+i.slot*.11),i.mode==="reply"&&Hi[i.node+1].mode!=="reply"&&e.play("bell",.32,1.2),xu(i,i.node+1),i.mode==="written"&&e.play("power",.53),i.mode==="implant"&&e.play("equip",.32,.86);io(i,e,t)}function Sp(i,e,t,n){if(i.nudge=Math.max(0,i.nudge-e),i.motion+=e,i.retry&&(i.mode==="retry"||i.mode==="wash")&&(i.extraTurn=(i.extraTurn||0)+e*(.2+.09*i.errors)),i.mode==="answer"){let o=i.age;i.age+=e,(o<5&&i.age>=5||o<15.5&&i.age>=15.5)&&Yg(i,n);return}if(Vs(i)||i.mode==="done")return;i.span||io(i,n,t),i.age+=e;let s=i.sec,r=i.age+1e-7>=i.span&&(Gi(i)||!i.voice||n.remaining(i.voice)<=0||i.age>i.span+1.5);if(!i.retry){let o=Hi[i.node].at,c=Hi[i.node+1].at;if(i.sec=o+(c-o)*Math.min(.99999,i.age/i.span),i.mode==="implant")for(let[l,a,h]of[[60.48,"press",1.17],[60.567,"latch",1.08],[60.637,"power",1.25],[60.703,"bell",1.14]])l>s&&l<=i.sec&&n.play(a,.38,h);for(let[l,a,h]of yp)l>s&&l<=i.sec&&n.play(h>.09?"burst":"pearl",h>.09?1.17:1.62,1.2-h*2.8,a);for(let[l,a,h=.32,u=1,f=0]of[[.48,"press",.23],[2.8,"lower",.47,.88,-.13],[5.41,"stop",.42],[6.44,"press",.25],[7.88,"magnet",.48,1,-.54],[8.05,"magnet",.46,.95,.54],[8.36,"seal"],[9,"sweep",.19,1.26,-.42],[10.2,"probe",.23,.82,-.65],[11.98,"probe",.22,.96,.65],[13.16,"probe",.18,1.06,-.36],[14.5,"magnet",.24,1.17],[17.24,"stars",.22,.86,.35],[20.52,"sweep",.21,.89,.38],[64.22,"bell"],[66.21,"equip"],[68.56,"stop",.41]])l>s&&l<=i.sec&&!(l>66&&i.keepVisor)&&n.play(a,h,u,f)}if(r){let o=Gi(i)?Math.max(0,i.age-i.span):0;bp(i,n,t),o&&Gi(i)&&(i.motion-=o,Sp(i,o,t,n))}}var ya=[[26,"\u5165\u573A\u767B\u8BB0","\u63A5\u5F85\u5927\u5385","\u6B65\u884C\u81F3\u4EAE\u706F\u7684\u7A7A\u4F4D"],[46,"\u6C14\u4F53\u5F15\u5BFC","\u6D17\u8111\u5BA4","\u5165\u5EA7\u540E\u5148\u91CA\u653E\u9999\u6C1B\uFF0C\u518D\u5B8C\u6210\u76EE\u955C\u540C\u6B65"],[180,"\u6D78\u6CE1\u6E05\u6D17","\u51C0\u5316\u5355\u5143","\u7B49\u5F85\u6DB2\u4F53\u6392\u7A7A"],[265,"\u91D1\u5C5E\u9AA8\u9ABC","\u7B2C\u4E00\u8F6C\u53F0","\u89C2\u5BDF\u5173\u8282\u786C\u5316"],[378,"\u6811\u8102\u6D82\u5E03","\u7B2C\u4E8C\u8F6C\u53F0","\u89C2\u5BDF\u8868\u9762\u6D82\u5C42"],[484,"\u70ED\u98CE\u5B9A\u578B","\u5E72\u71E5\u8231","\u7B49\u5F85\u6811\u8102\u5B9A\u578B"],[548,"\u4E73\u80F6\u6D78\u6E0D","\u6D78\u900F\u69FD","\u89C2\u5BDF\u4E73\u80F6\u6E17\u900F"],[626,"\u54C1\u8D28\u68C0\u9A8C","\u5149\u6805\u68C0\u6D4B\u7AD9","\u7B49\u5F85\u626B\u63CF\u7ED3\u679C"],[691,"\u6FC0\u5149\u523B\u7801","\u7F16\u53F7\u5DE5\u4F4D","\u5728\u5DE6\u4E0A\u81C2\u523B\u5370\u5546\u54C1\u6761\u5F62\u7801"],[707,"\u88C5\u5907\u914D\u5907","\u8BD5\u88C5\u955C","\u9009\u62E9\u76EE\u955C\u3001\u9879\u5708\u3001\u8033\u9970\u548C\u5C3E\u9970"],[712,"\u5C01\u88C5\u8D34\u6807","\u5305\u88C5\u7AD9","\u67E5\u770B\u5305\u88C5\u8FC7\u7A0B"],[764,"\u51FA\u8D27\u901A\u9053","\u8F6C\u8FD0\u4ED3","\u542C\u5B8C\u6700\u540E\u7684\u7559\u8A00"],[902,"\u5C55\u5385\u56DE\u6536","\u661F\u6708\u5C55\u5385","\u67E5\u770B\u5C55\u5385\u91CC\u7684\u4EF7\u7B7E"]],Ln=[[45,"chair","\u5165\u5EA7\u5E76\u542F\u52A8","\u9760\u8FD1\u4E2D\u95F4\u4EAE\u706F\u7684\u5EA7\u6905"],[55,"breath","\u957F\u6309\uFF0C\u6DF1\u547C\u5438","\u9999\u6C1B\u5DF2\u91CA\u653E\uFF0C\u4FDD\u6301\u6309\u4F4F\u76F4\u5230\u5438\u6C14\u5B8C\u6210",2.6],[187,"wash","\u542F\u52A8\u6E05\u6D17\u73AF","\u6E05\u6D17\u73AF\u5DF2\u5C31\u7EEA"],[263,"send","\u8E0F\u4E0A\u8F93\u9001\u53F0","\u79FB\u9001\u81F3\u751F\u4EA7\u7EBF"],[326,"pose","\u56FA\u5B9A\u9020\u578B","\u5DE6\u53F3\u6362\u59FF\u52BF\uFF0C\u4E0A\u4E0B\u6362\u8868\u60C5"],[427,"resin","\u957F\u6309\uFF0C\u55B7\u6D82\u6811\u8102","\u6309\u4F4F\u542F\u52A8\u55B7\u5934",1.9],[494,"fan","\u542F\u52A8\u70ED\u98CE","\u8C03\u8282\u98CE\u91CF\u81F3\u7EFF\u8272\u533A\u57DF"],[554,"dip","\u89E3\u9664\u6D78\u6E0D\u69FD\u9501\u5B9A","\u542F\u52A8\u5347\u964D\u673A"],[655,"test","\u5F00\u59CB\u626B\u63CF","\u6307\u9488\u8FDB\u5165\u7EA2\u6846\u65F6\u6309\u4E0B"],[700,"mark","\u957F\u6309\uFF0C\u6FC0\u5149\u523B\u7801","\u5DE6\u4E0A\u81C2\u5DF2\u5B9A\u4F4D \xB7 \u677E\u5F00\u6682\u505C",3.6],[707,"fitting","\u786E\u8BA4\u88C5\u5907","\u4ECE\u955C\u4E2D\u67E5\u770B\u4F69\u6234\u6548\u679C"],[727,"box","\u957F\u6309\uFF0C\u542F\u52A8\u5C01\u88C5","\u8231\u95E8\u5DF2\u5F00 \xB7 \u9001\u5165\u5916\u76D2",2],[906,"light","\u89E6\u78B0\u7EFF\u706F","\u65B9\u5411\u952E\u65CB\u8F6C\u548C\u8C03\u8282\u9AD8\u5EA6"],[920,"price","\u7533\u8BF7\u56DE\u6536","\u5C55\u5385\u9648\u5217\u4E2D"]],Xi=i=>ya.findLastIndex(([e])=>i>=e),qc=Ln.findIndex(i=>i[1]==="mark"),wu=i=>i.gate>qc?1:i.gate===qc&&i.time===700?Bs(i.hold/Ln[qc][4]):0,Yc=i=>String(i).padStart(2,"0"),Tu=i=>i>=600&&i<623?623:i,lr=i=>i-Math.min(23,Math.max(0,i-600)),Zc=i=>Yc(Math.floor(lr(i)/60))+":"+Yc(Math.floor(lr(i)%60)),eS=[[311,320,358,374],[411,420,447,457],[482,489,542,547],[547,554,588,593],[641,652,688,697],[715,724,750,758]];function Au(i){let e=0;for(let[t,n,s,r]of eS)e-=(I(i,t,n)-I(i,s,r))*Math.PI*.5;return e}var bu=[[265,286],[278,315],[282,327],[293,351],[296,362],[326,416],[375,423],[379,427],[391,447],[394,450],[422,495],[448,531],[454,534],[481,555],[487,567],[502,579],[513,589],[558,647],[575,655],[586,670],[600,681],[638,691],[644,698],[649,699.94],[654,700],[655,703],[657,710],[665,723],[675,746],[685,768]];function Eu(i){if(i<=265)return bu[0][1];let e=bu.findIndex(([o])=>o>i);if(e<1)return 768;let[t,n]=bu[e-1],[s,r]=bu[e];return n+(r-n)*da(lr(i),lr(t),lr(s))}function wp(i){let e=[[265,1],[315,-9],[362,-9],[416,-23],[450,-23],[495,-36],[534,-36],[555,-49],[589,-49],[651,-67],[691,-67],[698,-73],[710,-73],[723,-82],[751,-82],[770,-92]],t=e.findIndex(([c])=>c>i);if(t<1)return t===0?1:-92;let[n,s]=e[t-1],[r,o]=e[t];return s+(o-s)*I(lr(i),lr(n),lr(r))}var Ru=i=>.541+1.73*I(i,327,351);function jc(i){if(i<=655||i>=670.4)return null;let e=I(i,655,656.32)*(1-I(i,668.8,670.4)),t=I(i,656.24,660.83),n=I(i,661.79,666.38),s=I(i,660.79,661.84),r=I(i,666.56,667.13),o=.654+1.612*t-.21*I(i,660.79,661.43)-1.402*n,c=I(i,655.92,656.42)*(1-I(i,666.4,666.92));return{lift:e,height:o,energy:c,pass:s,ok:r}}var Cu=i=>I(i,428,447),Su=i=>.23+2.19*(I(i,560,567)-I(i,571,578));function Iu(i){return{inspection:jc(i),metal:I(i,327,351)*(1-I(i,377,386)),gloss:Cu(i),fresh:I(i,427,429)*(1-I(i,488,535)),rubber:Bs((Su(Math.min(i,567))-.541)/1.73)*(1-I(i,591,600)),wet:I(i,560,568)*(1-I(i,578,592)),surface:Su(i)-.58,freeze:I(i,327,349),wind:.67*I(i,489,502)*(1-I(i,531,547)),sit:I(i,45,46.5)*(1-I(i,175,179))}}var Kc=class{constructor(e=26){Object.assign(this,{time:e,gate:Ln.findIndex(([t])=>t>=e),x:0,z:2.48,phase:0,walk:0,jog:0,angle:Math.PI,vx:0,vz:0,dirX:0,dirZ:-1,stepLength:.55,pose:0,fan:30,hold:0,pulse:0,spin:0,lift:0,returning:!1,real:0,elapsed:0}),this.kit={collar:!1,flower:!0,ears:"",tail:""},this.expression=0,this.chip=e>=kn,this.chipMark=!0,this.gate<0&&(this.gate=Ln.length)}get waiting(){let e=Ln[this.gate];return e&&this.time>=e[0]?e:null}get near(){return this.z<.1&&this.z>-1.09&&Math.abs(this.x)<.76}get cursor(){return .5-.5*Math.cos(this.pulse*1.96)}move(e,t,n,s,r=!1){if(n<=0)return;let o=Math.hypot(e,t),c=(s?2.64:1.46)/Math.max(1,o),l=1-Math.exp(-n*(o>.04?14:23));this.vx+=(e*c-this.vx)*l,this.vz+=(t*c-this.vz)*l,Math.hypot(this.vx,this.vz)<.025&&(this.vx=this.vz=0);let a=this.x+this.vx*n,h=this.z+this.vz*n,u=(d,p)=>Math.abs(d)<4.53&&p<4.65&&p>-3.15&&(p>.38||Math.abs(d)<(p<-.56?.98:1.09))&&!(Math.abs(d)<.663&&p<-1.07&&p>-2.27)&&!(d>3.16&&p>1.15&&p<3.72)&&!(d<-3.58&&p>1.55&&p<4.35);u(a,this.z)?this.x=a:this.vx=0,u(this.x,h)?this.z=h:this.vz=0;let f=Math.hypot(this.vx,this.vz);if(this.walk+=(I(f,.02,1.03)-this.walk)*(1-Math.exp(-n*17)),this.jog+=(I(f,1.5,2.62)-this.jog)*(1-Math.exp(-n*9)),f>.02){if(this.dirX=this.vx/f,this.dirZ=this.vz/f,!r){let x=Math.atan2(this.dirX,this.dirZ)-this.angle;this.angle+=Math.atan2(Math.sin(x),Math.cos(x))*(1-Math.exp(-n*15))}let d=r?Math.abs(this.dirX*Math.cos(this.angle)-this.dirZ*Math.sin(this.angle)):0,p=(.543+.157*this.jog)*(1-.37*d);this.stepLength+=(p-this.stepLength)*(1-Math.exp(-n*17)),this.phase+=Math.PI*f*n/this.stepLength}}advance(e,t){if(this.real+=e,this.elapsed+=e,this.waiting){this.pulse+=e;return}let n=Math.min(926,Ln[this.gate]?.[0]??926,this.time+e*t);this.time=this.time<600&&n>=600?n+23:Tu(n)}accept(){let e=Ln[this.gate];this.time=e[0]+.02,this.gate++,this.hold=0,this.pulse=0,e[1]==="price"&&(this.returning=!0)}cancel(){this.returning=!1,this.gate=Ln.length-1,this.time=920}adjust(e){switch(this.waiting?.[1]){case"pose":this.pose=(this.pose+e+Us.length)%Us.length;break;case"fan":this.fan=Math.max(0,Math.min(100,this.fan+e*5));break;case"light":this.spin=Math.max(-.58,Math.min(.58,this.spin+e*.18));break}}get readout(){let e=this.time,t=(n,s)=>Math.round(da(e,n,s)*100)+"%";return e<46?"01  /  03":e<180?e<80?"\u96FE\u5316  "+t(46,76):e<166?this.imprint?"\u540C\u6B65\u5B8C\u6210":"\u5F15\u5BFC\u5B8C\u6210":e<176.8?"\u6B63\u5728\u6392\u6C14":"\u79FB\u9001\u81F3\u6E05\u6D17\u8231":e<265?e<235?"\u6E05\u6D17  "+t(188,235):e<252?"\u6B63\u5728\u6392\u6DB2":"\u79FB\u9001\u5C31\u7EEA":e<378?"\u786C\u5316\u7387  "+t(327,351):e<484?"\u6D82\u5E03\u7387  "+Math.round(Cu(e)*100)+"%":e<548?"\u5B9A\u578B\u7387  "+t(488,528):e<590?"\u6E17\u900F\u7387  "+t(555,585):e<626?"\u79FB\u9001\u8D28\u68C0":e<691?e<655?"\u7B49\u5F85\u626B\u63CF":e<661?"\u8868\u9762\u626B\u63CF  "+t(655,661):e<667?"\u5C3A\u5BF8\u6838\u9A8C  "+t(661,667):"\u68C0\u9A8C\u5408\u683C":e>=707&&e<712?"\u88C5\u5907\u914D\u5907":e<707?e<698?"\u79FB\u9001\u5B9A\u4F4D":e<700?"\u5BF9\u51C6\u5DE6\u4E0A\u81C2":e===700?"\u523B\u7801  "+Math.floor(wu(this)*100)+"%":"DLF\u20139574  \xB7  \u5DF2\u523B\u5370":e<764?"\u5C01\u88C5  "+t(728,743):e<912?"DLF\u20139574":this.returning?"\u5373\u5C06\u56DE\u6536":"\u9648\u5217\u4E2D"}};var ds="9574",ro="9573",tS=[52,289,97,352,49,304,112,37,292,100];function Tp(i=ds){let e="";for(let t of[148,...Array.from(i,n=>tS[+n]),148]){e&&(e+="0");for(let n=8;n>=0;n--)e+=(n%2?"0":"1").repeat(t&1<<n?2:1)}return e}function Hs(i,e,t,n,s,r=ds){let o=Tp(r);for(let c=0;c<o.length;c++)if(o[c]==="1"){let l=Math.round(c*n/o.length),a=Math.round((c+1)*n/o.length);i.fillRect(e+l,t,a-l,s)}}var nS=Tp(),Jg=i=>Array.from(i.matchAll(/1+/g),e=>{let t=r=>(50+Math.round(924*r/i.length))/1024,n=t(e.index),s=t(e.index+e[0].length);return{left:n,right:s,u:(n+s)/2}}),Pu=Jg(nS),iS=Jg(Tp(ro));function $g(i,e=!1){let t=e?iS:Pu,n=i>=.806,s=Math.max(0,i-.035)/.771*t.length,r=Math.min(t.length-1,Math.floor(s)),{left:o,right:c,u:l}=t[r],a=r%2===0,h=Math.min(1,(s-r)/.886),u=.314+.624*(a?1-h:h),f=Math.max(0,Math.min(1,(i-.806)/.194)),d=Math.max(0,Math.min(1,(s-r-.886)/.114)),p=t[r+1]?.u??l;return{left:o,right:c,down:a,text:f,u:n?.213+.575*f:l+(p-l)*d,v:n?.168+.086*Math.sin(f*Math.PI*21):u,draw:n||i>=.035&&d===0}}function sS(i){let e=i.geometry,t=e.attributes,n=e.index.array,s=[],r=[],o=[],c=[],l=[],a=new Map;function h(f){if(a.has(f))return a.get(f);let d=t.position.getX(f),p=t.position.getY(f),x=t.position.getZ(f),g=Math.atan2(-d-.1145+.18*(p-1.23),x-.003),m=s.length/3;s.push(d,p,x);for(let _=0;_<4;_++)r.push(t.skinIndex.getComponent(f,_)),o.push(t.skinWeight.getComponent(f,_));return c.push(.5+(.995-g)/1.55,.5+(p-1.238)/.0235),a.set(f,m),m}for(let f=0;f<n.length;f+=3){let d=n[f],p=t.position.getY(d);if(t.surfaceKind.getX(d)!==1||t.position.getX(d)>-.083||p<1.18||p>1.276)continue;let x=h(d),g=h(n[f+1]),m=h(n[f+2]);Math.max(c[2*x],c[2*g],c[2*m])-Math.min(c[2*x],c[2*g],c[2*m])>1||[x,g,m].some(_=>Math.abs(c[2*_]-.5)<1.1&&Math.abs(c[2*_+1]-.5)<1.1)&&l.push(x,g,m)}let u=new Lt;return u.setAttribute("position",new ft(s,3)),u.setAttribute("skinIndex",new Lr(r,4)),u.setAttribute("skinWeight",new ft(o,4)),u.setAttribute("uv",new ft(c,2)),u.setIndex(l),u}function oo(i,e,t){let{index:n,attributes:{uv:s}}=i.geometry,r=new Fi,o=new D(e,t,0),c=new D;for(let l=0;l<n.count;l+=3){let a=n.getX(l),h=n.getX(l+1),u=n.getX(l+2);if(r.a.set(s.getX(a),s.getY(a),0),r.b.set(s.getX(h),s.getY(h),0),r.c.set(s.getX(u),s.getY(u),0),!r.containsPoint(o))continue;r.getBarycoord(o,c);let f=new D;return d=>(i.getVertexPosition(a,d).multiplyScalar(c.x),d.addScaledVector(i.getVertexPosition(h,f),c.y),d.addScaledVector(i.getVertexPosition(u,f),c.z),i.localToWorld(d))}throw Error("Missing upper arm surface at "+e+","+t)}function Qg(i,e,t=ds){let n=new Ur(sS(i),e);return n.name="DLF-"+t,n.bind(i.skeleton,i.bindMatrix),n.frustumCulled=!1,n.layers.set(2),i.add(n),n}function rS(i){let e=I(i,727.72,732.8),t=I(i,733,737.28),n=I(i,737.27,738.32),s=I(i,739.32,739.87),r=I(i,739.79,742.62);return{opening:I(i,723.6,726.87)-I(i,735.19,737.77),cart:-4.59*(1-e),height:1.89*(1-t),face:.564+.247*(1-n),slide:.267*s,raise:1.89*r,lock:I(i,738.28,739.17)}}function e1(i,e){let t=j(i,0,0,-82,oe/2),n=j(t),s=[],r=[],o=[],c=[],l=-3.17,a=j(t),h=j(t);L(n,0,1.61,-5.45,2,3.22,.15,qe),L(n,0,2.83,-4.17,1.85,.24,2.54,ct),L(n,0,.29,-3.01,1.53,.236,4.85,ct);for(let u=0;u<18;u++){let f=-5.1+u*.198;Ae(n,0,.394,f,.058,1.34,u%3?Ke:Mt,12).rotation.z=oe/2}for(let u of[-1,1]){L(n,u*1.64,1.5,l-.23,1.57,3,.36,ct,.05),L(n,u*1.64,1.515,l+.068,1.58,2.965,.16,qe,.047),L(n,u*1.598,1.49,l+.17,1.119,2.598,.101,Mt,.045),L(n,u*.876,1.506,l+.136,.114,2.483,.248,Ke,.029),L(n,u*.83,1.506,l+.263,.022,2.327,.014,Ze);for(let p=0;p<8;p++)L(n,u*1.598,.669+p*.1,l+.223,.83,.041,.015,ct);Ht(n,u*1.598,2.22,l+.231,.878,"DLF    /    07","PACKAGING"),L(n,u*.911,1.459,-4.47,.19,2.6,1.89,qe);for(let p=0;p<4;p++)L(n,u*.802,1.548,-5.1+p*.42,.045,2.1,.037,Pn);L(n,u*.71,.386,-3.352,.076,.108,3.94,yt),L(n,u*.71,.45,-3.352,.031,.011,3.94,Ze);let f=j(t,0,0,l);s.push({door:f,s:u}),L(f,0,1.518,0,.864,2.378,.098,Mt,.018),L(f,0,1.54,.054,.694,2.072,.028,ct,.016),L(f,-u*.379,1.505,.071,.021,2.263,.019,cn);for(let p of[.51,2.51])Ot(f,0,p,.072,.685,.072,Vi);for(let p of[1.07,1.34,1.61,1.88])for(let x of[-1,1])L(f,x*.128,p,.071,.298,.05,.018,Ke).rotation.z=x*u*.46;pt(f),c.push(L(t,u*.645,2.847,l+.244,.346,.058,.024,cn));let d=Ae(t,u*.412,0,0,.046,1,Ke);r.push(d),L(n,u*.411,4.561,.801,.186,.354,.626,Mt,.036);for(let p of[.56,.25])Ae(n,p*u,4.435,.798,.063,.298,Ke);L(h,u*.414,2.447,.16,.136,.192,.199,gn,.031),L(h,u*.549,1.824,.15,.088,1.24,.086,Ke,.013),L(h,u*.549,1.81,.198,.025,1.074,.019,Ze);for(let p of[1.244,2.208]){L(h,u*.546,p,.133,.174,.184,.12,qe,.028);let x=j(h,u*.546,p,.111);Ae(x,0,0,-.034,.054,.096,yt).rotation.x=oe/2,Ae(x,0,0,-.074,.076,.025,ct).rotation.x=oe/2,Je(x,0,0,-.086,.053,.006,Ze),Je(x,0,0,.088,.048,.006,cn)}for(let p of[.293,1.165,1.784]){let x=j(e.pack,u*.587,p,.572);L(x,0,0,.039,.117,.096,.037,Ke,.01),L(x,0,0,.061,.084,.056,.013,yt,.005);let g=L(x,0,0,.07,.048,.012,.01,cn);o.push({clip:x,s:u,y:p,light:g})}}L(n,0,2.839,l+.042,1.897,.298,.34,Mt,.05),Ot(n,0,2.751,l+.216,1.485,.068,Vi),L(n,0,4.758,.825,1.57,.145,.96,ct,.028),L(h,0,2.411,.164,1.308,.176,.208,qe,.032),Ot(h,0,2.412,.271,.581,.104,Vi),L(h,0,2.365,.082,.838,.052,.036,qt),L(a,0,1.5,-.49,1.182,1.808,.091,ct,.046);for(let u of[-1,1])L(a,.489*u,1.5,-.55,.073,1.74,.06,Ke);return pt(h),pt(n),(u,f)=>{t.visible=u>692&&u<765;let d=rS(u);if(e.update(u),u<740&&(e.pack.rotation.y=oe/2),e.pack.position.set(d.cart,.49,u<733?-82:f),!!t.visible){for(let{s:p,door:x}of s)x.position.x=p*(.43+.9*d.opening);for(let p of c)p.material=d.opening>.98?fi:cn;a.position.z=d.cart-4.59*I(u,732.82,735.96),e.lid.position.set(0,d.height,d.face-d.cart),h.position.set(0,d.height+d.raise,d.face+d.slide);for(let p of r){let x=h.position.y+2.446;p.scale.y=4.59-x,p.position.set(p.position.x,(x+4.59)/2,h.position.z+.16)}for(let{clip:p,s:x,y:g,light:m}of o){let _=I(d.lock,(1.8-g)*.31,.51+(1.8-g)*.31);p.position.x=x*(.562+.091*(1-_)),p.rotation.y=x*1.36*(1-_),m.material=_>.93?fi:cn}}}}function t1(i,e,t){let n=j(i),s=[],r=Qt(i,0,.264,-.412,zi,.49,2.28),o=j(e,0,1.73,5.137,oe);for(let a=-3;a<=3;a++)if(L(o,a*1.343,0,0,1.318,3.26,.058,a?ct:qe,.022),L(o,a*1.343,1.266,.043,.782,.025,.036,a?Ze:nt),a)for(let h=0;h<6;h++)L(o,a*1.343,-1.324+h*.069,.051,1,.029,.057,Mt);for(let a of[-1,1]){let h=3.14*a,u=j(e,h,0,.132);L(u,0,1.313,0,1.479,1.98,.096,Ke,.046),L(u,0,1.313,.057,1.421,1.925,.043,qe,.033);for(let d of[.388,.42])Je(u,0,1.536,.096,d,.006,d>.4?nt:Ke);for(let d=0;d<28;d++){let p=j(u,0,1.536,.096);p.rotation.z=d*oe/14,L(p,0,.481,0,.012,d%7?.042:.094,.007,d%7?Ke:nt)}Ht(u,0,1.536,.106,1.192,a<0?"01":"03","","#ffbdd4","#101926",159),Ht(u,0,.74,.107,1.084,"\u4F7F \u7528 \u4E2D","IN SESSION","#f4e0e6","#101926");for(let d=0;d<4;d++)L(u,.17*d-.252,.468,.099,.122,.021,.005,d?Mt:nt);L(e,a*1.249,1.32,-1.852,.057,2.434,3.41,qe);for(let d=0;d<4;d++){let p=-.612-.82*d;L(e,a*1.214,1.421,p,.043,1.89,.781,Mt,.013),L(e,a*1.181,1.432,p-.375,.012,1.76,.015,Ze)}for(let d=0;d<5;d++)L(e,a*1.263,.42+d*.048,-2.212,.16,.029,2.42,gn);let f=j(i,0,0,-.204);s.push(f),L(f,0,1.314,0,1.284,2.626,.107,ct,.037),L(f,0,1.314,-.055,1.225,2.513,.022,qe,.009),L(f,-a*.575,1.342,-.087,.022,2.389,.015,Ze);for(let d=0;d<5;d++)L(f,0,.338+d*.1,-.079,.82,.037,.018,Mt);for(let d of[.273,2.344])L(f,0,d,-.088,1.02,.011,.012,yt);for(let d=0;d<2;d++){let p=j(t,.916*a,.735+d*1.303,-3.574);L(p,0,0,0,.201,.384,.093,Ke,.03);for(let x of[-1,0,1])Ae(p,0,x*.106,.062,.036,.065,qe,12).rotation.x=oe/2}}for(let a of[-1,1])L(n,a*.116,0,0,.311,.014,.081,Pn,0,.54*a),L(e,a*.435,.013,-.166,.035,.008,2.88,nt),L(e,a*.713,.008,-1.75,.039,.014,.606,yt);let c=Qt(i,.25,1.893,-2.23,Ei,.6,2.49),l=Qn(i,124,[1.27,1.53,.48],16751841,.48);l.position.set(0,1.15,-3);for(let a of s)pt(a);return(a,h,u)=>{let f=u?I(u.sec,1.14,2.51):I(a,46,49)*(1-I(a,174,178));s.forEach((d,p)=>{d.position.x=(2*p-1)*(.647+1.32*(1-f))}),n.visible=a<46&&!u,n.position.set(0,.032,1.636-h%1.4),r.intensity=a<46?.91+.39*Math.cos(h*4):.14,c.color.set(a>68?16148451:Ei),c.intensity=(.79+.24*Math.cos(h*1.24))*(.61+f),l.visible=a>57&&a<83,l.material.opacity=.38*I(a,57,61)*(1-I(a,64,83)),l.position.z=-3.05+.9*I(a,57,66),l.rotation.z=.13*h}}function n1(i,e,t){for(let[d,p]of t){let x=p==="05"?nt:p==="03"?cn:Ze;for(let m of[-1,1]){let _=j(e,m*1.05,.462,d);L(_,m*.73,-.29,0,.201,.354,2.43,qe,.049);for(let v of[-1,1]){let y=j(_,m*.64,-.424,v*1.076);Ae(y,0,.159,0,.131,.318,ct),Ae(y,0,.255,0,.102,.203,Ke),Ae(y,0,.295,0,.11,.047,x)}for(let v=0;v<11;v++){let y=j(_,m*.097,0,0);y.rotation.y=v*oe/5.5,Ae(y,0,0,.116,.011,.013,yt,8)}}let g=j(e,0,3.986,d);for(let m=0;m<3;m++)Je(g,0,m*.078,0,1.032+m*.054,.039,m===1?x:Ke,!0);Ae(g,0,.21,0,1.172,.126,ct,44);for(let m=0;m<12;m++){let _=j(g,0,0,0,m*oe/6);L(_,0,.23,1.16,.105,.455,.127,gn,.021),L(_,0,.003,1.16,.079,.037,.079,x)}}for(let d=0;d<19;d++){let p=j(e,-2.739,0,6-5*d);for(let x=0;x<2;x++){let g=2*x-1;for(let m=0;m<4;m++){L(p,.211*g,.02,.651*m,.381,.016,.532,ct);for(let _=0;_<6;_++)L(p,.211*g,.03,.651*m-.22+.087*_,.262,.014,.032,qe)}}if(d%3===0)for(let x=0;x<6;x++){let g=j(p,.98,0,-1.18+.181*x);Ae(g,0,.32,0,.037,.64,Ke,8),Ae(g,0,.51,0,.043,.12,cn,8)}}let n=[];for(let d of[-1,1]){let p=j(i,-.56,1.46,-9+d*1.16),x=j(p);n.push({rig:x,p,side:d}),Ae(p,0,.656,0,.066,1.441,Ke,12),Ae(p,0,.119,0,.125,.343,Mt,12),Je(p,0,.251,0,.123,.016,Ze,!0),L(x,.292,0,0,.615,.205,.218,qt,.045),Ot(x,.287,.008,.111,.312,.083,Vi),Ae(x,.529,0,0,.141,.251,yt).rotation.x=oe/2,L(x,.573,0,-d*.172,.298,.164,.316,qe,.043),L(x,.565,0,-d*.342,.183,.061,.033,Ze),Rt(x,.565,0,-d*.37,zi,.39,.39,.71);let g=j(e,-.56,3.172,-9+d*1.16);Ae(g,0,.056,0,.144,1.681,Mt,16),Ae(g,0,-.611,0,.162,.097,Ke),Ae(g,0,-.682,0,.148,.034,Ze)}let s=j(i,0,.477,-9);for(let d=0;d<36;d++){let p=j(s,0,0,0,d*oe/18);L(p,0,0,1.155,d%6?.078:.143,.018,.034,d%6?Ke:nt)}pt(s);let r=j(i,0,0,-9);Je(r,0,0,0,.715,.008,Ze,!0);for(let d=0;d<10;d++){let p=j(r,0,0,0,d*oe*.2);L(p,0,0,.715,.112,.04,.047,Mt,.007),L(p,0,0,.689,.046,.012,.009,Pn)}pt(r),r.traverse(d=>{d.isMesh&&d.layers.set(1)});let o=j(i,0,1.41,-36),c=new Pt({color:16768940,transparent:!0,opacity:.32,depthWrite:!1,blending:In});for(let d=0;d<49;d++){let p=L(o,0,0,0,.068+.203*Math.random(),.005,.006,c);p.userData={dx:Math.random()*3.13,y:Math.random()*1.75-.875,z:Math.random()*1.6-.8}}let l=Qt(i,-.98,1.98,-36,16747305,0,3.6),a=Qt(i,.65,1,-67,16726125,0,1.64),h=new We(6548223),u=new We(6619066),f=Qn(i,137,[1.088,.384,1.172],16751061,.042);return f.position.set(0,1,-9),(d,p,x,g=d,m=d)=>{let _=I(d,324,328)*(1-I(d,352,357)),v=Ru(d);s.rotation.y=d*.51,r.visible=_>.03,r.visible&&r.traverse(A=>{A.isMesh&&A.layers.set(d===x.time?1:0)}),r.position.y=v,r.rotation.y=p*1.63;for(let{p:A,rig:w,side:S}of n)A.position.y=3.08+(v-3.08)*_,w.rotation.y=S*(1-_)*1.48,w.rotation.z=.068*Math.sin(d*2.45)*_;f.visible=_>.72,f.material.opacity=.28,f.position.y=v,f.rotation.y=p*3;let y=I(g,494,498)*(1-I(g,529,537));if(l.intensity=y*(1.72+x.fan/37+.342*Math.sin(p*4)),o.visible=y>0,o.visible)for(let A of o.children){let{dx:w,y:S,z:M}=A.userData;A.position.set((p*(.95+x.fan/21)+w)%3.13-1.58,S+.068*Math.sin(p*5+w),M),A.rotation.z=.056*Math.cos(p*4+w)}let b=jc(m),T=I(m,666.56,667.13)*(1-I(m,679,685));a.position.y=(b?.height??.654)+T*.52,a.intensity=(b?.energy??0)*.85+T*.46,a.color.set(16726125).lerp(h,b?.pass??0).lerp(u,T)}}var oS=new We(16726125),aS=new We(6548223),i1=new We(6619066),cS=new We(3763849);function s1(i){let e=j(i,0,0,-67,oe/2),t=xn(16777215),n=xn(3763849),s=new Pt({transparent:!0,depthWrite:!1,side:an,blending:In}),r=j(e),o=(p,x,g,m,_,v)=>zs(p,new yc(x,x+g,40,1,m,_),v,0,0,0).rotation.x=-oe/2,c=[-1,1].map(p=>{let x=j(r,p*.93,.463,.29);Ae(x,0,0,0,.189,.046,qe,12),Je(x,0,.025,0,.157,.011,n,!0),Ae(x,0,.031,0,.125,.024,Ke,12);let g=j(e,p*.93,.509,.29),m=j(g);L(m,0,.96,0,.097,1.92,.096,ct,.015);for(let b of[-1,1])Ae(m,0,.952,.053*b,.014,1.904,Ke,12),L(m,-p*.049,.96,.023*b,.006,1.91,.009,n);for(let b=0;b<37;b++)L(m,0,.066+b*.05,.05,b%5?.031:.067,.005,.009,b%5?qt:yt);L(m,0,1.903,0,.131,.108,.156,Ke,.02),L(m,0,1.942,0,.134,.014,.159,n),pt(m);let _=j(g);L(_,0,0,0,.156,.176,.194,qe,.02),L(_,-p*.073,0,0,.099,.133,.173,Ke,.014);for(let b of[-1,1])L(_,0,b*.084,0,.166,.022,.193,qt,.007),L(_,0,0,b*.097,.076,.028,.007,t);for(let[b,T,A,w]of[[.13,.068,.059,cr],[.16,.058,.021,yt],[.18,.052,.021,t],[.197,.039,.022,qe],[.212,.031,.015,t]])Ae(_,-p*b,0,0,T,A,w,20).rotation.z=oe/2;pt(_);let v=Rt(_,-p*.235,0,0,16777215,.394,.25,.68),y=j(_,-p*.218,0,0);for(let b of[-1,1]){let T=L(y,-p*.174,0,-.116+b*.084,.42,.006,.006,s);T.rotation.y=p*(-.59+b*.38)}return{tower:g,mast:m,head:_,point:v,ray:y}});pt(r);let l=j(e),a=j(l),h=j(l);for(let p=0;p<4;p++){o(a,.532,.009,p*oe/2+.093,1.382,s),o(h,.595,.017,p*oe/2+.2,.46,s);for(let x=0;x<6;x++){let g=p*oe/2+x*.115+.17;L(h,.577*Math.cos(g),0,-.577*Math.sin(g),x?.024:.058,.006,.009,s,0,g)}}let u=j(e,0,.462,0),f=j(u);for(let p=0;p<8;p++)o(u,.992,.014,p*oe/4,.697,n),o(f,.998,.024,p*oe/4,.618,t);let d;return(p,x)=>{let g=jc(p);if(e.visible=p>622&&p<697,!e.visible)return;if(d!==x){d=x;for(let w of[l,...c.map(S=>S.ray)])w.traverse(S=>S.layers.set(x?1:0))}let{height:m=.654,lift:_=0,energy:v=0,pass:y=0,ok:b=0}=g||{},T=I(_,0,.93),A=I(p,666.56,667.13)*(1-I(p,683,688));t.color.copy(oS).lerp(aS,y).lerp(i1,b),n.color.copy(cS).lerp(t.color,_*.85).lerp(i1,A),s.color.copy(t.color),s.opacity=.83*v;for(let{tower:w,mast:S,head:M,point:C,ray:O}of c)w.visible=T>.001,S.scale.y=T,M.position.y=m-.509,M.scale.setScalar(I(_,.17,.64)),C.material.color.copy(t.color),C.material.opacity=.16+.63*v+.38*b,O.visible=v>.01;if(l.visible=v>.001,l.position.y=m,a.rotation.y=(p-655)*.57,h.rotation.y=-(p-655)*1.18,f.visible=p>666.57&&p<669.34,f.visible){let w=I(p,666.57,669.34);f.scale.setScalar(.598+.625*w),f.scale.y=1,f.position.y=.003,f.rotation.y=w*1.31}}}var r1=[[-9,"01","\u9AA8 \u9ABC \u6210 \u5F62","METAL CASTING"],[-23,"02","\u6811 \u8102 \u6D82 \u5E03","RESIN FINISH"],[-36,"03","\u70ED \u98CE \u5B9A \u578B","WIND TUNNEL"],[-49,"04","\u4E73 \u80F6 \u6D78 \u6E0D","LATEX BATH"],[-67,"05","\u54C1 \u8D28 \u68C0 \u9A8C","OPTICAL CHECK"],[-73,"06","\u6FC0 \u5149 \u523B \u7801","LASER MARKING"],[-82,"07","\u5C01 \u88C5 \u8D34 \u6807","PACKAGING"]];function ao(i,e,t,n,s,r,o,c,l=Ze){let a=j(i,t,n,s,r);L(a,0,0,-.093,o+.15,c+.16,.17,Ke,.045),L(a,0,0,-.043,o+.049,c+.052,.076,qe,.026);for(let h of[-1,1]){L(a,h*(o*.5+.05),0,.001,.014,c*.91,.011,l),L(a,0,h*(c*.5+.04),.002,o*.61,.009,.009,gn);for(let u of[-1,1])Ae(a,h*(o*.5+.021),u*(c*.5+.021),.014,.012,.021,yt,12).rotation.x=oe/2}return a.updateWorldMatrix(!0,!1),e.push({world:a.matrixWorld.clone(),width:o,height:c}),a}function lS(i,e,t){for(let n of[-1,1]){L(i,1.51*n,1.65,e,.52,3.3,1.12,qt,.11),L(i,1.5*n,1.65,e+.57,.316,3,.045,ct,.036),L(i,1.42*n,1.63,e+.6,.039,2.9,.024,t),L(i,1.52*n,.55,e,.6,.5,1.2,Mt,.03);for(let s=0;s<5;s++)L(i,1.58*n,2.21+s*.08,e+.61,.1,.028,.024,gn);L(i,1.25*n,2.94,e,.43,.86,1,qt,.035).rotation.z=n*.82}L(i,0,3.14,e,3.4,.61,1.09,qt,.12),L(i,0,2.96,e+.53,2.4,.15,.12,Mt,.035),L(i,0,2.969,e+.601,1.85,.048,.012,t),Ot(i,0,3.26,e+.556,1.27,.086,Vi)}function o1(i,e,t,n){let s=j(i,e,t,n,e<0?oe*.5:-oe*.5);Ae(s,0,0,-.2,1.12,.43,qe,48).rotation.x=oe*.5;for(let[o,c,l]of[[1.1,.16,qt],[.91,.04,Ke],[1.03,.027,Ze]])Je(s,0,0,0,o,c,l);let r=j(s,0,0,.01);for(let o=0;o<10;o++){let c=j(r);c.rotation.z=o*oe*.2,L(c,.49,.04,0,.72,.21,.023,Mt,.01).rotation.set(.31,0,.29)}for(let o=1;o<=6;o++)Je(s,0,0,.122,o*.143,.008,Ke);return Ae(s,0,0,.07,.23,.23,gn).rotation.x=oe/2,r}function Ap(i,e=!1){let t=j(i),n=j(t);L(t,0,1,-.421,1.27,2.08,.06,9127535,.028);let s=new sn({color:14256557,emissive:5842497,metalness:.42,roughness:.33});for(let a of[-1,1]){L(t,.598*a,1,.061,.087,2.08,1.012,s,.023);for(let h of[-.308,.363,.49])L(t,a*.552,1,h,.018,1.966,.012,h===.363?nt:yt);for(let h of[.27,1.16,1.787])L(t,.543*a,h,.455,.034,.072,.184,yt,.009),L(t,.525*a,h,.467,.011,.021,.099,Pn);L(n,.545*a,1,0,.118,2.052,.057,s,.008),L(n,.492*a,1,-.03,.012,1.935,.007,nt),L(n,.561*a,1,-.03,.009,1.935,.006,yt),L(t,0,1+a*.995,.061,1.25,.09,1.016,s,.015),L(n,0,1+a*.927,0,.984,.073,.034,s);for(let h of[.101,1.899]){let u=L(n,a*.429,h,-.004,.028,.188,.059,yt);u.rotation.z=a*(h>1?1:-1)*oe/4}}Ot(n,0,1,0,1.058,1.931,ks(16758222,.086));let r=bn(un(512,960,(a,h,u)=>{let f=a.createLinearGradient(0,0,h,u*.21);for(let[d,p]of[[0,0],[.19,0],[.194,.11],[.242,.048],[.244,0],[.25,.08],[.266,.04],[.27,0],[.72,0],[.724,.063],[.91,0]])f.addColorStop(d,"rgba(255,235,251,"+p+")");a.fillStyle=f,a.fillRect(0,0,h,u);for(let d of[0,1]){a.save(),a.translate(h*d,0),a.scale(1-d*2,1);let p=a.createLinearGradient(0,0,62,0);p.addColorStop(0,"#ff97c987"),p.addColorStop(1,"#ffd5e300"),a.fillStyle=p,a.fillRect(0,0,62,u),a.fillStyle="#ffddedba";for(let x=0;x<60;x++)a.fillRect(16,41+x*15,x%5?5:17,1.6);a.restore()}}),!0);Ot(n,0,1,-.002,.984,1.867,r);function o(a){let h=j(n),u=j(h,.329,1.254,-.006,oe);Ht(u,0,.041,0,.216,"DLF   /   "+a,"SEALED   \xB7   1:1","#ffdeee","#43293f",83);for(let d of[-1,1])L(u,d*.111,.041,0,.004,.054,.001,nt);Ht(h,0,.24,.017,1.07,"DLF\u2013"+a+(a===ds?"    /    \u51B7\u73DE":""),"DOLLIFY   \u2022   GLOSS     1:1","#faf5ff","#321f39");let f=bn(un(970,168,(d,p,x)=>{d.fillStyle="#fff4ed",d.fillRect(0,0,p,x),d.fillStyle="#150d1a",Hs(d,100,12,770,144,a)}));return f.side=Mn,Ot(h,0,.445,.017,.773,.134,f),h}let c=o(ds),l=e&&o(ro);return{pack:t,lid:n,update(a,h=!0){t.visible=h&&a>691&&a<768,n.position.z=.564,c.visible=a>739&&!this.leading,l&&(l.visible=a>739&&this.leading)}}}function a1(i,e,t){let n=j(i),s=j(n),r=un(256,256,F=>{F.fillStyle="#101725",F.fillRect(0,0,256,256);for(let H=0;H<256;H+=32)F.fillStyle="#304055",F.fillRect(0,H,256,3),F.fillStyle="#0b101c",F.fillRect(0,H+4,256,2),F.fillStyle="#6a7990",F.fillRect(5,H+9,7,12),F.fillRect(244,H+9,7,12)});r.wrapT=ns,r.repeat.y=88,L(s,0,.19,-43,1.94,.38,110,qe),Ot(s,0,.399,-43,1.74,110,new sn({map:r,metalness:.27,roughness:.45})).rotation.x=-oe/2;for(let F of[-1,1])L(s,F*.94,.366,-43,.116,.094,110,2514341),L(s,F*.93,.415,-43,.023,.013,110,Ke);let o=[];for(let F=0;F<22;F++){let H=8-F*5,k=j(n,0,0,H);o.push(k),L(k,0,-.092,0,10,.17,5,ct),L(k,0,4.93,0,10,.17,5,qe),L(k,0,4.68,0,9.86,.22,.23,Mt);for(let $ of[-1,1]){for(let K=-2;K<=2;K++)L(k,2.98*$,-.035,K,3.95,.07,.987,It(F<12?4545392:7438999,.23,.55)),L(k,$*1.315,.006,K,.035,.01,.976,yt),L(k,$*1.46,.011,K,.096,.013,.24,$===1?cn:Ze);if($===-1&&H===-82){for(let K of[-1,1])L(k,-4.47,1.465,1.718*K,.32,2.984,1.576,ct);L(k,-4.47,3.89,0,.32,1.9,5,ct),L(k,-3.68,3.11,0,1.48,.24,5,ct),L(k,-2.21,4.28,0,.3,.044,3.87,Pn);continue}L(k,$*4.58,2.34,0,.19,4.9,5,ct),L(k,$*4.4,2.42,0,.26,4.44,4.955,Mt,.048);for(let K of[1.02,2.91,4.18])L(k,$*4.218,K,0,.088,.17,5,ct),L(k,$*4.157,K,0,.059,.034,5,K===2.91?Ze:yt);L(k,$*4.05,2.28,2.45,.37,4.64,.26,ct),L(k,$*3.7,3.1,0,1.45,.22,5,ct);for(let K of[3.48,3.88])Ae(k,$*3,K,0,.026,5,yt,8).rotation.x=oe*.5;for(let K of[-2.45,-1.22,0,1.21])L(k,$*3,3.536,K,.055,.81,.07,yt),L(k,$*2.945,3.44,K,.03,.21,.09,Ke);L(k,$*2.21,4.37,0,.43,.155,4.29,Mt,.046),L(k,$*2.21,4.28,0,.3,.044,3.87,Pn),L(k,$*1.235,4.328,0,.055,.034,5,F%4<2?Ze:nt);for(let K=0;K<3;K++)Ae(k,$*(.19+K*.34),4.445,0,.11,5,K===2?yt:Ke,12).rotation.x=oe/2;L(k,$*1.079,.26,2.43,.16,.32,.66,Mt,.03),L(k,$*1.165,.26,2.43,.018,.04,.46,cn);for(let K=0;K<8;K++)L(k,$*4.14,.47+K*.05,0,.112,.027,3.9,qe)}Rt(k,-1.98,4.23,0,11987455,4.2,1.27,.29),pt(k)}for(let F of[-2,-16,-30,-42,-61,-76,-88])lS(s,F,F===-16||F===-76?nt:Ze);for(let[F,H,k,$]of r1){let K=H==="02"||H==="06"?nt:Ze;Ae(s,0,.2,F,1.68,.4,2246269,56),Ae(s,0,.416,F,1.57,.05,ct,56),Je(s,0,.447,F,1.51,.014,K,!0),Je(s,0,.447,F,1.25,.016,Ke,!0);for(let ye=0;ye<48;ye++){let Ue=j(s,0,.45,F,ye*oe/24);L(Ue,0,0,1.37,.018,.009,ye%4?.08:.175,ye%4?gn:K)}let se=j(s,-3.4,0,F,oe/2);if(F!==-82){L(se,0,1.5,0,4.35,2.98,.41,qe,.15);for(let ye of[-1,1]){Ht(se,ye*1.387,2.49,.219,.827,"DLF    /    "+H,$,"#adcbd9","#152133",75);for(let Ue=0;Ue<9;Ue++)L(se,ye*1.425,.496+Ue*.184,.219,.738,.071,.057,Mt);L(se,ye*.903,1.51,.232,.022,2.363,.025,K)}L(se,0,1.522,.178,1.674,2.497,.082,ct,.04);for(let ye=0;ye<4;ye++)L(se,0,2.712-ye*.063,.232,1.27,.016,.04,Mt)}for(let ye of[-1,1])L(se,ye*1.988,1.41,.21,.043,2.39,.06,K),L(s,ye*1.848,1.74,F-1.54,.18,3.49,.23,Ke,.028),L(s,ye*1.85,.915,F-1.41,.082,1.59,.056,K);let Te=j(s,0,3.56,F-1.6);L(Te,0,0,0,4,.72,.22,qe,.047),Ht(Te,0,0,.117,2.75,H+"   /   "+k,$);for(let ye of[-1,1])L(Te,ye*1.704,.66,0,.066,1.28,.1,Ke);let De=j(s,2.456,0,F,-oe/2);ao(De,e,0,1.642,0,0,2.044,2.426,K);for(let ye of[-1,1]){let Ue=ye*1.649;L(De,Ue,1.58,-.125,1.091,2.62,.193,ct,.04);for(let J=0;J<8;J++)L(De,Ue,.658+J*.091,-.017,.873,.036,.024,Mt);Ht(De,Ue,2.51,-.01,1.013,"UNIT    /    "+H,"ONLINE   \xB7   "+$),Ot(De,Ue,1.734,-.014,.76,.093,Vi),L(De,Ue,1.496,-.014,.76,.013,.022,K)}}let c=n1(n,s,r1);pt(s);let l=[o1(n,-1.93,1.47,-36),o1(n,1.91,1.47,-38.92)],a=j(n,0,-1.64,-49),h=ks(787993,.8);h.metalness=0,h.roughness=.123,Ae(a,0,0,0,1.27,1.72,h,64);let u=[];for(let F=0;F<5;F++)u.push(Je(a,0,.862,0,.375+F*.2,.004,It(7236498,.27,.18),!0));Je(a,0,.85,0,1.267,.056,Ke,!0);let f=j(n),d=ks(7440035,.022);for(let F of[-1,1]){L(f,F*1.3,1.49,-49,.08,2.18,2.27,d);for(let H=0;H<2;H++){let k=-48-H*2;Ae(f,F*1.31,1.48,k,.062,2.23,Ke),Ae(f,F*1.31,1.47,k+.07,.017,2.13,fi)}}let p=j(n,0,1.52,-23);p.rotation.y=.73;for(let F of[-1,1]){Ae(p,F*1.23,1.241,0,.046,1.23,Ke),Ae(p,F*1.23,1.957,0,.083,1.347,ct),Ae(p,F*1.23,1.31,0,.094,.072,Ze),L(p,F*1.23,0,0,.13,1.67,.39,gn,.048);for(let H=-.6;H<=.61;H+=.3)Ae(p,F*1.13,H,0,.068,.21,yt,12).rotation.z=oe/2,Ae(p,F*1.02,H,0,.04,.044,Ze,12).rotation.z=oe/2}let x=Qn(p,780,[1,1,1],16772840,.052),g=x.geometry.attributes.position,m=g.array.slice();g.setUsage(Nc),x.frustumCulled=!1;function _(F,H){let k=I(F,426.9,428)*(1-I(F,446.5,447.4)),$=.58+kc(Cu(F));if(p.position.y=1.52+k*(Math.max(1.19,Math.min(1.71,$))-1.52),p.rotation.y=.93+.196*k*Math.sin(F*.94),x.visible=k>.001,!x.visible)return;x.material.opacity=.39*k;let K=$-p.position.y;for(let se=0;se<g.count;se++){let Te=m[3*se],De=(H*(1.82+Te*.48)+m[3*se+1]+1)%1,ye=.3*Math.max(-2,Math.min(2,Math.round(K/.3+(se*7%41/40-.5)*1.48))),Ue=.021+.295*De,J=ye+(K-ye)*De+.044*De*(1-De)+Te*Ue;g.setXYZ(se,(se%2?1:-1)*(.996-De*.91),J,m[3*se+2]*Ue)}g.needsUpdate=!0}let v=s1(n),y=new Pt({color:16720964,transparent:!0,opacity:.81,blending:In}),b=j(n);L(b,0,0,0,1.28,.007,1.28,new Pt({color:16732782,transparent:!0,opacity:.09,blending:In,depthWrite:!1})),L(b,.493,0,0,.012,.012,1.28,y),Rt(b,.493,0,0,16723542,1.48,.127,.48);let T=Ap(n,!0),A=e1(n,T),w=[];b.traverse(F=>{(F.isMesh||F.isSprite)&&w.push(F)});let S=j(n);L(S,0,.062,0,.78,.12,.756,qt,.022),L(S,0,.11,0,.805,.025,.764,Ke,.006);for(let F=0;F<4;F++)Ht(j(S,0,0,0,F*oe/2),0,.052,.381,.389,"D L F   /   9 5 7 4","","#203340","#c6d5df",82);us(S,0,.128,0,.78,.68);let M=pu(t,2);n.add(M.model),M.model.name="DLF-"+ro,M.model.traverse(F=>{F.isSkinnedMesh&&(F.frustumCulled=!0,F.boundingSphere=new Fn(new D(0,.85,0),1.1))});let C=j(n),O=[];L(C,0,.058,0,.8,.118,.77,qt,.025),L(C,0,.033,0,.823,.057,.792,qe,.013),L(C,0,.11,0,.78,.026,.748,ct,.01),us(C,0,.128,0,.73,.64);for(let F=0;F<4;F++){let H=j(C,0,0,0,F*oe/2);Ht(H,0,.064,.415,.365,"DLF   /   "+ro,"","#ffe3a4","#182033",81);for(let k of[-1,1])O.push(L(H,.283*k,.049,.414,.114,.016,.015,cn)),L(H,.37*k,.077,.398,.021,.056,.031,yt)}let B=[-1,1].map(F=>{let H=j(n,1.36*F,0,-88.6);L(H,0,1.56,0,2.76,3.11,.18,ct,.03),L(H,-F*1.31,1.46,.096,.033,2.79,.022,Ze);for(let k=0;k<11;k++)L(H,0,.15+k*.274,.096,2.5,.018,.01,Mt);return pt(H),H}),V=[Qt(n,-1.8,2.85,0,6015743,5,5),Qt(n,1.9,2.37,0,Ei,4,5)],X=Qn(n,320,[4.2,3.39,12],zi,.064);return{root:n,lead:M,turn(F){T.leading||(T.pack.rotation.y=F),S.rotation.y=F},update(F,H,k,$){let K=$?768:Eu(F),se=wp(K),Te=K>=324&&K<357?K:F,De=K>=426&&K<448?K:F,ye=K>=494&&K<537?K:F,Ue=K>=555&&K<592?K:F,J=K>=622&&K<697?K:F;v(J,J===F),c(Te,H,k,ye,J);let Z=$?-7.8:wp(F),ae=$?-10.5:Z;for(let de of o)de.visible=Math.abs(de.position.z-ae)<($?18:30);r.offset.y=-Z*.8,S.position.set(0,.455,Z);for(let[de,Pe]of V.entries())Pe.position.z=Z+($?de?-1:.85:-1);V[0].color.set(F>553&&F<590?10268671:6015743),l.forEach(de=>{de.rotation.z=H*(k.fan*.139+.3)}),_(De,H),a.position.y=Su(Ue)-.86,d.opacity=.016+.08*(I(Ue,560,567)-I(Ue,571,578));for(let[de,Pe]of u.entries())Pe.scale.setScalar(.988+.027*Math.sin(H*2.68-de*.97)),Pe.position.y=.863+.0021*Math.cos(H*2.68-de*.97);if(b.visible=Te>327&&Te<352,b.position.set(0,Ru(Te),-9),b.visible)for(let de of w)de.layers.set(Te===F?1:0);if(M.model.visible=C.visible=!$&&K<768,M.model.visible){let de=Iu(K),Pe=oe+Au(K);M.model.position.set(0,.58,se),M.model.rotation.y=Pe,M.pose(H,{...de,gesture:3}),M.expression(1,null),C.position.set(0,.455,se),C.rotation.y=Pe;for(let U of O)U.material=K>=670?fi:Math.abs(Math.sin(Pe))>.9?Ze:cn}T.leading=K>691&&K<768;let ge=T.leading?K:F;T.leading&&(T.pack.rotation.y=M.model.rotation.y),A(ge,T.leading?se:Z);let ue=I(ge,748,754)*(1-I(ge,763,767));for(let de=0;de<2;de++)B[de].position.x=(de?1:-1)*(1.36+ue*1.54);return X.position.set(0,1.38+.31*Math.sin(H*.5),Z-2),X.rotation.z=H*.06,Z}}}var hS=[["\u88C5\u5907",[["visor","\u6D17\u8111\u76EE\u955C \xB7 \u5E26\u53E3\u90E8\u88C5\u7F6E","M2 5q10-3 20 0v5q-1 4-6 3l-4-2-4 2q-5 1-6-3z M6 8h6m2 0h4 M3 12q1 5 6 6m6 0q5-1 6-6 M9 18a3 3 0 1 0 6 0a3 3 0 1 0-6 0"],["visor","\u6D17\u8111\u76EE\u955C \xB7 \u65E0\u53E3\u90E8\u88C5\u7F6E","M2 7q10-3 20 0v6q-1 5-6 3l-4-2-4 2q-5 2-6-3z M6 10h6m2 0h4","Open"],["collar","\u6807\u8BC6\u9879\u5708","M3 6q9 4 18 0v6q-9 4-18 0z M12 14v2 M9 18a3 3 0 1 0 6 0a3 3 0 1 0-6 0"]]],["\u5934\u9970",[["ears","\u62DF\u771F\u732B\u8033","M3 19 4 4l6 6h4l6-6 1 15 M7 14l-1-4 3 3m6 0 3-3-1 4","cat"],["ears","\u72AC\u8033","M8 8q4-3 8 0M9 6Q6 2 3 10t2 10q3-1 4-14zm6 0q3-4 6 4t-2 10q-3-1-4-14z","dog"],["ears","\u72D0\u8033","M4 19Q0 12 3 2l8 10h2l8-10q3 10-1 17M7 16l-2-6m12 6 2-6","fox"],["flower","\u7D2B\u6676\u5934\u82B1","M12 10Q6 3 12 1Q18 3 12 10 M14 11Q19 3 23 9Q22 15 14 11 M13 14Q23 15 18 22Q12 22 13 14 M11 14Q12 22 6 22Q1 15 11 14 M10 11Q2 15 1 9Q5 3 10 11 M10 12a2 2 0 1 0 4 0a2 2 0 1 0-4 0"]]],["\u5C3E\u9970",[["tail","\u732B\u5C3E\u5DF4","M4 18Q18 22 16 10Q14 1 20 3M4 21Q22 25 19 10L19 7Q22 7 20 3","cat"],["tail","\u72D7\u5C3E\u5DF4","M3 17q6 1 8-8t9-5q5 7-2 10-4 0-2-5Q12 23 3 20Z","dog"],["tail","\u72D0\u72F8\u5C3E\u5DF4","M3 20Q2 9 11 8Q19 7 21 2Q23 19 3 20ZM13 8l-2 4 4-1-1 4 4-1","fox"]]]],Lu=Math.PI/2,co=i=>Math.atan2(Math.sin(i),Math.cos(i));function c1(i,e,t){let n=Array.from(i("fitViews").children);new ResizeObserver(()=>{i("fitting").hidden||i("hud").style.setProperty("--kit-size",i("fitting").offsetHeight+"px")}).observe(i("fitting"));function r(f,d,p=0){f.kitAngle=co(d),f.kitFrame=p,f.kitClose=!!p}function o(f){let d=e(),p=+f.dataset.frame||0;d.waiting?.[1]==="fitting"&&(r(d,p===3?Math.PI+.46:p?0:Lu*Number(f.dataset.turn),p),t(),h(d))}for(let f of n)f.onclick=()=>{f.blur(),o(f)};let c=[],l=(f,[d,,,p])=>d==="visor"?!!f.keepVisor&&!!f.visorOpen==!!p:p?f.kit[d]===p:!!f.kit[d];function a(f){let d=e();if(d.waiting?.[1]!=="fitting")return;let[p,,,x]=f;p==="visor"?(d.keepVisor=!l(d,f),d.visorOpen=d.keepVisor&&x==="Open"):p==="detail"?r(d,d.kitAngle||0,d.kitClose?0:1):p==="reset"?(d.keepVisor=!1,d.visorOpen=!1,r(d,0),d.kit={collar:!1,flower:!1,ears:"",tail:""}):d.kit[p]=x?l(d,f)?"":x:!d.kit[p],p==="tail"?r(d,0):p==="collar"?r(d,0,2):(p==="ears"||p==="visor"||p==="flower")&&r(d,0,1),t(),h(d)}function h(f){for(let d of n){let p=f.kitFrame||(f.kitClose?1:0),x=p?+d.dataset.frame===p:Math.abs(co((f.kitAngle||0)-Lu*Number(d.dataset.turn)))<.09;d.setAttribute("aria-pressed",String(x))}i("detail").textContent=f.kitClose?"\u5168\u8EAB":"\u8FD1\u770B";for(let[d,p]of c)d.setAttribute("aria-pressed",String(l(f,p)))}for(let[f,d]of hS){let p=document.createElement("div");p.dataset.group=f;for(let x of d){let[g,m,_,v]=x,y=document.createElement("button");y.dataset.part=g+(v||"");let b=g==="visor"?v?"X":"1":String(c.length);y.dataset.shortcut=b,y.title=m+" ("+b+")",y.setAttribute("aria-label",m),y.setAttribute("aria-keyshortcuts",b);let T=g==="visor"?"\u6D17\u8111\u76EE\u955C<small>"+m.split(" \xB7 ")[1]+"</small>":m;y.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+_+'"/></svg><span>'+T+"</span>",y.onclick=()=>{y.blur(),a(x)},c.push([y,x]),p.append(y)}i("kitOptions").append(p)}i("detail").onclick=()=>{i("detail").blur(),a(["detail"])},i("removeAll").onclick=()=>{i("removeAll").blur(),a(["reset"])};let u;return{draw(f){f&&(i("fitting").hidden||u!==e())&&h(u=e()),f||(u=null),i("fitting").hidden=i("fitViews").hidden=!f},spin(f){let d=e();d.waiting?.[1]==="fitting"&&(d.kitAngle=co((d.kitAngle||0)+f),h(d))},key(f){let d=f==="KeyX"?"X":/^Digit([1-9])$/.exec(f)?.[1];if(["KeyA","KeyD","ArrowLeft","ArrowRight","KeyR"].includes(f)){let p=e(),x=f==="KeyA"||f==="ArrowLeft"?-1:1;r(p,f==="KeyR"?0:Lu*(Math.round((p.kitAngle||0)/Lu)+x),f==="KeyR"?0:p.kitFrame||0),t(),h(p)}else if(d)a(c.find(([p])=>p.dataset.shortcut===d)[1]);else if(f==="KeyQ")a(["detail"]);else if(f==="Digit0")a(["reset"]);else return!1;return!0}}}var lo=D,Gs=It(15645300,.71,.23),Rp=It(2560814,.23,.37),uS=new sn({vertexColors:!0,roughness:.8,side:an}),h1=3547711,u1=16772319,fS=14842166,dS=10311994,Jc=It(2695487,.64,.29),Ep=It(9537461,.66,.23),l1=It(8735382,.41,.3),ur=(i,e,t)=>new We(i).lerp(new We(e),t),Nu=i=>Math.pow(Math.max(0,Math.sin(i*oe)),.55),Cp=i=>new Es(i.map(e=>new lo(...e))),hr=(i,e,t,n,s=!1)=>Zt(i,new dt(new Gr(new Es(e.map(r=>new lo(...r)),s),40,t,8,s),n));function $c(i,e,t,n,s,{cup:r=0,rings:o=24,sides:c=28}={}){let l=Cp(e),a=[],h=[],u=[],{tangents:f}=l.computeFrenetFrames(o,!1);for(let p=0;p<=o;p++){let x=p/o,g=l.getPointAt(x),m=f[p],_=new lo(m.y,-m.x,0).normalize(),v=new lo().crossVectors(_,m).normalize();for(let y=0;y<c;y++){let b=y*2*oe/c,T=Math.cos(b),A=Math.sin(b),w=r*Math.max(0,A)**5,S=g.clone().addScaledVector(_,t(x)*T).addScaledVector(v,n(x)*(A-w)),M=new We(s(x,b)).multiplyScalar(.84+.13*A+.06*Math.cos(3*b+x*.7));if(a.push(...S.toArray()),h.push(...M.toArray()),!p)continue;let C=(p-1)*c+y,O=(p-1)*c+(y+1)%c;u.push(C,C+c,O,O,C+c,O+c)}}let d=new Lt;return d.setAttribute("position",new ft(a,3)),d.setAttribute("color",new ft(h,3)),d.setIndex(u),d.computeVertexNormals(),Zt(i,new dt(d,uS))}function va(i,e,t,n,s,r){return $c(i,e,o=>t*Nu(o)*(1.3-.83*o),o=>n*Nu(o)*(1.2-.68*o),o=>ur(s,r,o),{rings:11,sides:10})}function pS(i,e){let t=e?.21:.156,n=j(i,e?.08:.082,1.567,.008,-.19);n.rotation.z=e?-.255:-.219;let s=[[0,-.022,-.019],[.002,.045,.009],[.011,t*.61,.011],[.024,t*.88,-.001],[.031,t,-.015]],r=h=>(e?.063:.065)*Math.pow(1-h,.81)*(.75+.62*Math.sin(oe*h**.71)),o=e?fS:h1;$c(n,s,r,h=>r(h)*.67,(h,u)=>e&&h>.764+.032*Math.cos(5*u)?ur(5383222,2365226,h):h>.92?e?2626345:2430761:ur(e?9973544:2364975,e?16755279:6111591,.4+.28*Math.sin(u)+.22*h),{cup:.62,rings:34,sides:36});let l=[[0,.013,.022],[.004,.048,.032],[.013,t*.56,.031],[.026,t*.885,.005]],a=h=>.047*(1-h)**.92*(.87+.32*Math.sin(h*oe));$c(n,l,a,h=>a(h)*.324,(h,u)=>ur(9452128,e?16765876:16759509,.35+.62*Math.pow(Math.cos(u),2)+.13*h),{cup:.73});for(let h of[-1,1])va(n,[[h*.034,.012,.015],[h*.046,.052,.037],[.007+h*.027,t*.58,.031],[.026,t*.888,.002]],.009,.008,o,e?16764050:9855367),va(n,[[h*.037,.048,.007],[h*.053,.021,.023],[h*.062,-.002,.013]],.014,.013,o,e?16768929:6046310);for(let h=-2;h<=2;h++){let u=h*.014;va(n,[[u*.6,-.008,.012],[u,.025,.041],[u*.82+.008,.044,.046],[u*1.17+.007,t*(.52-.105*Math.abs(h))+.006*(h%2),.037]],.021,.01,e?16759690:13209004,u1)}}function mS(i){$c(i,[[.065,1.583,-.011],[.112,1.608,.006],[.151,1.57,.033],[.157,1.494,.061],[.177,1.437,.045],[.167,1.406,.024]],n=>.049*Nu(n)*(.88+.16*n+.18*Math.sin(n*oe*3)),n=>.032*Nu(n),(n,s)=>n>.765+.035*Math.sin(4*s)?5056832:ur(16100709,dS,.12+.94*n),{rings:36});for(let n=-1;n<=1;n++){let s=n*.023;va(i,[[.143+s,1.56,.04],[.156+s,1.519,.083],[.168+s,1.472,.077],[.176+s*.82,1.411+.014*Math.abs(n),.043]],.023,.012,n===0?14258520:11102275,5318459)}va(i,[[.144,1.494,.057],[.147,1.443,.06],[.151,1.423,.035]],.012,.01,15110241,16768690),hr(i,[[.154,1.59,.058],[.14,1.575,.074],[.147,1.565,.073]],.002,Gs),L(i,.139,1.574,.075,.009,.009,.004,Gs,.001).rotation.z=oe/4}function Du(i,e,t,n,s,r){let o=new Ko(e.map(([l,a])=>new _e(l,a))),c=new xc(o,{depth:n,bevelThickness:r,bevelSize:r,bevelSegments:3});return Zt(i,new dt(c,s),0,0,t)}function gS(i,e){let t=j(i,.091,1.592,.016,-.19);t.rotation.z=-.16;let n=[[-.058,.019],[-.051,.044],[.014,.123],[.025,.129],[.033,.124],[.059,.045],[.059,.014],[.045,.004],[-.044,.005]],s=(o,c)=>n.map(([l,a])=>[l*o,.052+(a-.052)*o,c]);Du(t,n,-.022,.036,Jc,.004),Du(t,s(.88),.016,.003,Ep,.0017),Du(t,s(.77),.021,.003,Rp,.001),hr(t,s(.861,.024),.0038,nt,!0),hr(t,s(.94,-.021),.002,Ze,!0),L(t,.002,.01,.001,.136,.026,.059,Jc,.008),L(t,-.004,.009,.031,.076,.006,.002,Ze);for(let o of[-1,1])Ae(t,o*.052,.009,.032,.006,.006,Ep,12).rotation.x=oe/2,L(t,o*.052,.009,.035,.006,.001,.001,Rp);for(let o=-3;o<=3;o++){let c=L(t,.007+o*.008,.044,.026,.004,.02,.003,o%2?nt:Ze);e.push({bar:c,j:o})}let r=j(i,.129,1.536,.017,1.05);Ae(r,0,0,0,.038,.03,Jc,24).rotation.x=oe/2,Je(r,0,0,.017,.031,.004,Ep),Je(r,0,0,.021,.021,.0025,nt),L(r,0,0,.022,.019,.019,.004,Ze,.001).rotation.z=oe/4,hr(i,[[.124,1.54,.012],[.129,1.58,.026],[.109,1.608,.02]],.011,Jc),hr(i,[[.124,1.54,.023],[.129,1.58,.037],[.109,1.608,.031]],.0018,Ze)}function xS(i,e,t){let n=j(i);if(e==="neon"){let s=[[-.126,1.557,.019],[-.095,1.625,.004],[0,1.658,-.007],[.095,1.625,.004],[.126,1.557,.019]];hr(n,s,.009,Jc),hr(n,s.map(([r,o,c])=>[r,o+.008,c]),.0025,Ze)}for(let s of[-1,1]){let r=j(n);r.scale.x=s,e==="neon"?gS(r,t):e==="dog"?mS(r):pS(r,e==="fox")}return n}function yS(i,e){let t=e==="fox",n=e==="cat",s=n?[[0,0,0],[-.029,-.078,-.104],[-.174,-.227,-.158],[-.372,-.25,-.167],[-.46,-.075,-.143],[-.412,.17,-.098],[-.338,.202,-.087],[-.3,.177,-.092]]:t?[[0,0,0],[-.07,-.127,-.107],[-.248,-.181,-.152],[-.386,-.093,-.171],[-.415,.118,-.14],[-.39,.285,-.08],[-.312,.393,-.04]]:[[0,0,0],[-.061,-.069,-.104],[-.226,-.093,-.153],[-.371,-.012,-.132],[-.392,.143,-.094],[-.294,.217,-.057],[-.227,.142,-.056],[-.28,.086,-.05]];s.unshift([0,.011,.098]);let r=a=>n?.024*(.92+.16*a)*Math.min(1,Math.sqrt((1-a)*26)):t?.026*(1-a)+.117*Math.sin(a*oe)**.93:.023*(1-a)+.057*Math.sin(a*oe)**.51,o=(a,h)=>a>(t?.715:n?.902:.846)+.026*Math.sin(h*5+3*a)?ur(16764591,u1,.65+.32*Math.cos(4*h)):n?a>.58&&Math.cos(a*78)>.57?10449306:ur(h1,6439784,a):ur(t?11744805:6566711,t?16752955:14058575,.58+.28*Math.sin(h*3+a*8)+.1*Math.sin(h));if($c(i,s,r,a=>r(a)*.89,o,{rings:78,sides:34}),n){let a=Cp(s);for(let h of[.795,.819]){let u=Je(i,0,0,0,.025,.0028,Gs);u.position.copy(a.getPointAt(h)),u.quaternion.setFromUnitVectors(new lo(0,0,1),a.getTangentAt(h))}return}let c=Cp(s),l=t?11:8;for(let a of t?[.24,.41,.552,.72]:[.23,.45,.64])for(let h=0;h<l;h++){let u=2*oe*(h/l+a*1.57),f=t?.046:.024,d=(g,m)=>{let _=c.getTangentAt(g),v=new lo(_.y,-_.x,0).normalize(),y=new lo().crossVectors(v,_).normalize();return c.getPointAt(g).addScaledVector(v,Math.cos(u)*(r(g)+m)).addScaledVector(y,Math.sin(u)*(.89*r(g)+m)).toArray()},p=Math.min(.998,a+(t?.214:.186)+.038*Math.sin(h*5.35)),x=a>.7||!t&&a>.6;va(i,[d(a,-f*.6),d(a+.075,-f*.25),d(p-.046,f*.15),d(p,f*.44)],f,f*.47,x?16768708:o(a,u),x?16776171:o(p-.05,u+.36))}}function vS(i){let e=j(i,0,1.331,.007),t=Ae(e,0,0,0,.054,.029,Rp,64);t.scale.z=.049;for(let o of[-.014,.014]){let c=Je(e,0,o,0,.054,.00185,Gs,!0);c.scale.y=.91}for(let o=-5;o<=5;o++){let c=o*.31;L(e,.054*Math.sin(c),0,.049*Math.cos(c),.006,.006,.003,o%2?Gs:l1,9e-4,c).rotation.z=oe/4}let n=j(e,0,0,.052);L(n,0,0,0,.024,.024,.007,Gs,.002).rotation.z=oe/4,Zt(n,new dt(new Vr(.014),l1),0,0,.005);for(let o of[-1,1])hr(e,[[o*.043,-.006,.032],[o*.041,-.022,.049],[o*.029,-.029,.059]],.00155,Gs),Je(e,o*.029,-.029,.06,.005,.0015,Gs);let s=j(e,0,-.039,.062);s.rotation.x=-.116,Du(s,[[-.04,.011],[-.036,.015],[.036,.015],[.04,.011],[.04,-.01],[0,-.019],[-.04,-.01]],-.004,.005,Gs,.001);let r=un(512,146,(o,c,l)=>{o.fillStyle="#271333",o.fillRect(0,0,c,l),o.strokeStyle="#cd93bd",o.lineWidth=4,o.strokeRect(6,6,c-12,l-12),o.fillStyle="#ffeab0",o.textAlign="center",o.font="bold 86px Consolas,monospace",o.fillText("DLF-9574",c/2,103)});return Ot(s,0,.001,.0023,.076,.022,bn(r)),pt(e),{g:e,map:r}}function f1(i){let e=j(i.joint.Head,0,-1.352,-.01),t=j(i.joint.Spine,0,-1.026,0),n=j(i.joint.Hips,0,.05,-.112),s=j(n),r=[],o=vS(t),c=["cat","dog","fox","neon"].map(a=>[a,xS(e,a,r)]),l=["cat","dog","fox"].map(a=>{let h=j(s);return yS(h,a),[a,h]});for(let a of[e,t,n])a.traverse(h=>{h.isMesh&&h.layers.set(1)});return(a,h,u,f,d)=>{let p=!!a&&h>=707;if(i.joint.Lily.visible=!p||a.flower!==!1,e.visible=p&&!!a.ears,t.visible=p&&!!a.collar,n.visible=p&&!!a.tail,!p)return;o.map.repeat.x=d?1:-1,o.map.offset.x=d?0:1;let x=f||h>725&&h<911,g=I(h,726,731)*(1-I(h,908,911));for(let[m,_]of c)_.visible=a.ears===m;for(let[m,_]of l)_.visible=a.tail===m;for(let{bar:m,j:_}of r){let v=(.033+.004*_-.003*Math.abs(_))*(f?.8:.68+.31*Math.cos(5.7*u+.84*_));m.scale.y=v,m.position.y=.036+v/2}s.rotation.z=x?0:.048*Math.sin((a.tail==="dog"?3.4:1.75)*u),s.rotation.y=x?0:.088*Math.sin(1.57*u),s.scale.set(1-.062*g,1,1-.13*g)}}var ho=(i,e,t)=>i+(e-i)*t,d1=(i,e,t)=>i+Math.atan2(Math.sin(e-i),Math.cos(e-i))*t,ps=-1.681,Uu=5.65,Fu=2.62,Qc=4.72,Ou=3.64+ps-1.526;function p1(i,e){let{x:t,z:n,angle:s,time:r,phase:o,walk:c}=i,{headYaw:l,headPitch:a,yaw:h,pitch:u,zoom:f,focus:d}=e;return{x:t,z:n,angle:s,time:r,phase:o,walk:c,headYaw:l,headPitch:a,yaw:h,pitch:u,zoom:f,focus:d,sec:0,front:!0}}function el(i){let e=i.sec,t=I(e,0,1.07),n=I(e,.68,1.58),s=I(e,1.61,2.48),r=I(e,Fu,Qc),o=I(e,Qc+.06,Uu),c=i.x*(1-t),l=ho(ho(i.z,ps+.675,t),ps+du(s),n),h=d1(i.angle,0,n)+Math.PI*r,u=ho(i.walk,Math.min(.82,Math.hypot(i.x,i.z-ps-.675)*1.2),I(e,0,.25))*(1-I(e,.79,1.12))+.38*Math.sin(Math.PI*n);return{sec:e,x:c,z:l,sit:s,walk:u,join:o,angle:h,swivel:r,lean:Math.sin(Math.PI*s)}}function Ip(i,e,t){let n=i.boarding;n.sec=Math.min(Uu,n.sec+t);let s=n.sec,{x:r,z:o,walk:c,angle:l,swivel:a,lean:h}=el(n),u=I(s,0,.78),f=I(s,.8,2.46),d=r-i.x,p=o-i.z,x=Math.hypot(d,p);x>1e-4&&(i.dirX=d/x,i.dirZ=p/x,i.phase+=Math.PI*x/.495),Object.assign(i,{x:r,z:o,angle:l,walk:c,jog:0,stepLength:.495,real:i.real+t,time:ho(n.time,45.99,s/Uu)});let g=ho(n.headPitch,-.19*h-.052*Math.sin(Math.PI*a),u),m=.68+.167*Math.cos(i.real*.34),_=e.third?d1(n.yaw,m,f)+Math.PI*a:ho(n.headYaw,0,u);return Object.assign(e,{yaw:_,headYaw:e.third?0:_,headPitch:g,pitch:e.third?n.pitch*(1-f):g,zoom:ho(n.zoom,1,f),focus:n.focus*(1-u),inspect:0}),s>=Uu}function Bu(i,e,t){let n=j(i,e,0,t,oe);Ae(n,0,.138,0,.23,.27,Mt),Je(n,0,.243,0,.22,.015,Ze,!0),L(n,0,.309,-.07,.75,.174,.512,qt,.076),L(n,0,.383,0,.497,.088,.512,ct,.044),L(n,0,.376,.255,.42,.007,.003,Ke),L(n,0,.863,-.25,.67,1.06,.181,qt,.067),L(n,0,.896,-.195,.539,.928,.16,qe,.071);for(let s of[-1,1])L(n,s*.338,.471,.025,.101,.465,.686,qt,.044),L(n,s*.246,.417,.014,.072,.066,.421,qe,.031),L(n,s*.338,.704,.069,.091,.026,.522,Ke,.009),L(n,s*.278,.998,-.122,.011,.67,.019,Ze);return us(n,0,.008,0,1.95,1.47),L(n,.338,.728,.281,.104,.033,.114,qe,.014),Ae(n,.338,.75,.281,.037,.012,nt),Je(n,.338,.748,.281,.043,.003,yt,!0),Rt(n,.338,.759,.281,Ei,.174,.134,.41),n}function m1(i,e){let t=j(i),n=j(t),s=Bu(t,0,ps),r=j(t);s.rotation.y=0,pt(s),ga(n,10,12,-.24,1,It(3163484,.42,.25)),L(n,0,3.71,0,10,.18,12,qe);for(let h of[-1,1]){L(n,h*4.91,1.8,0,.256,3.59,12,Mt);for(let u of[-5,-3,-1,1,3,5])L(n,h*4.738,1.793,u,.1,3.42,1.955,ct),L(n,h*4.66,1.534,u-1,.056,2.889,.026,h<0?nt:Ze);for(let u of[1,3,5])L(n,h*1.98,3.49,u,2.88,.19,.3,Ke,.04),L(n,h*1.98,3.38,u,2.63,.025,.21,Pn);L(n,h*.73,.012,2.786,.026,.009,5.47,Ze),L(n,h*4.61,.14,0,.14,.263,11,Ke)}L(n,0,1.76,5.23,9.89,3.6,.113,Mt),L(n,0,1.76,-5.336,9.89,3.6,.121,Mt),L(n,0,3.2,.005,9.88,.8,.45,qe),Ht(n,0,3.21,.234,2.957,"\u4EBA \u5076 \u7F8E \u5BB9 \u5B9E \u9A8C \u5BA4","D O L L I F Y    /    B E A U T Y    L A B");for(let h=-1;h<=1;h++){let u=h*3.14,f=j(n,u,0,0);for(let d of[-1,1])L(f,d*1.417,1.42,-2.5,.196,2.91,5.33,ct),L(f,d*1.398,1.396,.168,.191,2.847,.15,Ke,.036),L(f,d*1.398,1.387,.252,.037,2.47,.029,h?nt:Ze);if(L(f,0,2.77,-2.46,3.01,.16,5.06,qe),L(f,0,2.675,-1.96,.17,.03,3.37,Pn),L(f,0,1.38,-4.71,2.835,2.76,.18,qe),h||(ao(r,e,0,1.248,-3.64,0,2.208,2.238),L(f,0,1.383,-4.18,2.66,2.76,.86,Mt)),h&&Bu(f,0,ps),L(f,0,2.461,.063,1.22,.289,.129,qe,.035),Ht(f,0,2.46,.135,1.086,"0"+(h+2)+"  /  "+(h?"\u4F7F\u7528\u4E2D":"\u7A7A   \u4F4D"),h?"OCCUPIED":"AVAILABLE",h?"#ff82ad":"#73fcff","#101626",57),h){let d=ks(2767699,.72);L(f,0,1.26,.007,2.596,2.54,.052,d);for(let p=-4;p<5;p++)L(f,.27*p,1.19,.045,.01,2.36,.017,Mt)}else{Je(f,0,.015,-1.68,.708,.012,Ze,!0);for(let d=0;d<24;d++){let p=j(f,0,0,ps,d*oe/12);L(p,0,.016,.667,.018,.007,d%3?.039:.067,d%3?Ke:nt)}}}for(let h=0;h<3;h++)for(let u of[-1,1])L(n,.119*u,.014,.36+h*.477,.304,.014,.064,Ze,0,.54*u);let o=j(n,3.942,0,2.42,-oe/2);L(o,0,.469,0,2.23,.94,1.027,ct,.044),L(o,0,.957,0,2.36,.102,1.11,gn,.026),L(o,0,.868,.531,2.12,.025,.026,nt),L(o,0,1.343,0,.08,.71,.12,Ke),L(o,0,1.58,0,1.24,.74,.16,qe,.046),Ht(o,0,1.68,.083,1.068,"\u4ECA\u65E5\u5DF2\u6253\u5361","CHECKED IN  \u2022  2 PT"),Ht(o,0,1.421,.083,.94,"\u5019\u8865\u5165\u804C   /   0 of 6","#   STAFF   ID    019","#ffc3d9");let c=j(n,-4.635,1.738,2.75,oe/2);L(c,0,0,-.04,3.32,1.35,.08,qe,.033),Ht(c,0,0,.009,2.85,"DOLLIFY    /    02","BEAUTY LAB    \xB7    RECEPTION","#f3e6dd","#101926");for(let h of[-.57,.57])L(c,0,h,.006,3.14,.012,.012,nt);let l=t1(t,n,r);pt(r),pt(n);let a=Qn(t,370,[2.98,2.72,3.33],16755920,.386);return a.position.set(0,1.22,-2.718),Qt(t,1.03,2.17,-1.547,zi,3.75,4.28),Qt(t,-2.306,2.23,1.316,Ei,4.87,4.47),{root:t,turntable:s,update(h,u,f){s.rotation.y=oe*(f?.swivel||0),r.position.z=Ou*(f?.sit||0),l(h,u,f),a.visible=h>57&&h<176,a.rotation.y=.11*u,a.material.opacity=.313*I(h,57,66)*(1-I(h,167,177))}}}function g1(i){let e=j(i),t=j(e);ga(t,10,10,0,1,ct),L(t,0,3,0,10,.2,10,qe);for(let a=0;a<8;a++){let h=j(t,0,0,0,a*oe/4);L(h,0,1.5,-3.28,2.769,3.06,.217,cr),L(h,0,1.587,-3.086,2.472,1.694,.269,Mt,.069),L(h,0,1.593,-2.91,2.217,1.445,.108,ct,.024),Ot(h,0,2.283,-2.847,2.18,.078,Vi);for(let u of[-1,1])L(h,u*1.058,1.556,-2.843,.021,1.257,.021,Ze),Ae(h,u*1.19,1.47,-2.65,.076,3.027,Ke);for(let u=0;u<8;u++)L(h,0,1.043+u*.142,-2.795,1.906,.037,.066,qe);L(h,0,1.55,-2.69,.222,2.7,.19,Mt),Ht(h,0,2.27,-2.61,1.42,a?"WASH    /    0"+a:"\u6E05 \u6D17 \u5DE5 \u5E8F","A.M.A.S.    DECONTAMINATION"),L(h,0,.63,-2.285,2.571,.08,.108,yt,.038),L(h,0,2.72,-2.77,1.426,.064,.123,Pn),Rt(h,0,2.68,-2.67,zi,2.18,.78,.33),L(h,0,1.42,-1.246,1.006,2.963,.026,ks(2719381,.058)),Ae(h,.515,1.431,-1.236,.02,2.88,gn,10)}pt(t);let n=j(e);for(let[a,h]of[[1,Mt],[.932,Ze],[1.14,Ke]])Je(n,0,0,0,a,a===1?.076:.02,h,!0);for(let a=0;a<16;a++)L(j(n,0,0,0,a*oe/8),0,0,.887,.237,.059,.11,a%4?Ze:nt);let s=Ae(e,0,0,0,1.23,2.67,ks(2387603,.36),44),r=j(e);for(let a=0;a<5;a++)Je(r,0,0,0,.19+.241*a,.004,ks(10087935,.42),!0);let o=Qt(e,.773,.22,-.52,5492735,2,2.79),c=Qn(r,220,[1.71,.047,1.71],10089471,.073),l=Qn(e,388,[1.78,2.65,1.78],zi,.057);return Qt(e,-.7,2.291,-.96,zi,3.194,3.28),Qt(e,.5,.413,1.5,Ei,1.45,3.13),{root:e,update(a,h){let u=I(a,190,203)-I(a,234,252);s.position.y=-1.34+2.33*u+.015*Math.sin(3*h),l.visible=u>.04,r.visible=u>.02,r.position.y=s.position.y+1.344,r.scale.setScalar(.965+.048*Math.sin(h*3.5)),c.rotation.y=h*.42,o.position.y=n.position.y,o.intensity=1.37+u*2.4,l.position.y=s.position.y+h%2*.388,l.rotation.y=h*.22,n.rotation.y=h*.8,n.position.y=2.72-I(a,188,194)*(.41+1.832*(.5-.5*Math.cos(h*1.49)))*(1-I(a,235,253))}}}function x1(i){let e=j(i),t=j(e);ga(t,8,12,0,2,cr);for(let a of[-1,1]){L(t,a*2.66,1.931,0,.307,4,12,qe);for(let h of[.17,2.6])L(t,a*2.41,h,0,.064,.017,12,cn);for(let h=-5;h<6;h+=2)L(t,a*2.363,1.387,h,.248,2.306,1.49,ct),L(t,a*2.123,1.8,h,.074,.106,.132,h<2?fi:nt)}L(t,0,1.741,-5.8,5.33,3.6,.211,ct);for(let a=-2;a<=2;a++)L(t,a*.943,1.735,-5.626,.62,2.554,.11,qe);for(let a=-2;a<=2;a++)L(t,a*.943,2.26,-5.553,.02,.06,.047,a%2?fi:nt);for(let a of[.09,.27,3.2])L(t,0,a,-5.521,4.36,.019,.056,cn);for(let a of[-1,1]){for(let h=0;h<5;h++){let u=j(t,a*1.973,1.263,4-h*2,-a*oe/2);L(u,0,0,0,1.326,2.087,.503,qe,.04);for(let f of[-1,1])L(u,f*.62,0,.266,.081,2.029,.111,h%2?yt:13140130,.02),L(u,f*.57,0,.303,.014,1.982,.011,h%2?cn:nt),L(u,0,f*.994,.277,1.275,.078,.066,Ke),L(u,f*.62,0,.14,.019,1.908,.02,cn);L(u,0,0,.254,1.132,1.918,.019,7619426),Ht(u,0,.293,.277,1.01,"DLF \u2013 "+(9560+5*(a+1)+h),"IN TRANSIT","#ffe3cf","#1e1323");for(let f=0;f<7;f++)L(u,0,-.678+.065*f,.277,.869,.024,.022,Mt);Ht(u,0,.701,.278,.625,"\u2191\u3000 \u2191\u3000 \u2191","","#fbd8e9",null,123)}for(let h=0;h<20;h++)L(t,a*.939,.017,4.85-h*.511,.105,.025,.149,yt)}L(t,0,.024,0,1.592,.044,12,ct);let n=j(e);for(let a of[-1,1])for(let h=0;h<28;h++)L(n,a*.774,.051,6-h*.48,.039,.009,.223,cn);pt(n);let s=j(e);s.name="GalleryExit";let r=Qt(s,.77,1.316,-.92,4390829,.249,1.5);L(s,.78,1.227,-1.191,.296,.352,.215,qe,.021);let o=L(s,.78,1.227,-1.053,.195,.195,.073,fi,.022);Rt(s,.78,1.227,-.98,2097029,.676,.716,.63),Ht(s,.78,1.489,-1.09,.59,"\u5C55 \u5385  /  OUT","","#81f7af","#132734",74);let c=j(e),l=Ap(c);l.pack.rotation.y=oe,l.pack.position.y=-.09,l.update(763);for(let a of[-1,1])Qt(e,a*1.044,2.42,-1.97,16757974,2.35,4.8);return pt(t),{storage:e,frame:c,exit:s,update(a,h,u){s.visible=u,n.position.z=h*.45%.48,r.intensity=a>901?.78+.39*Math.sin(h*4):.037,o.position.z=-1.053-.045*(I(a,906,906.26)-I(a,906.26,906.68))}}}var Ma=It(1054253,.28,.35),uo=It(2696259,.41,.36),en=It(15251073,.72,.23),ku=It(5447490,.11,.68),fr=xn(16039559),qi=xn(16772039),_S=xn(14543103);function MS(){return bn(un(2048,768,(i,e,t)=>{let n=9574,s=()=>(n=n*16807%2147483647)/2147483647,r=i.createLinearGradient(0,0,0,t);for(let[o,c]of[[0,"#09112f"],[.32,"#242b60"],[.64,"#795682"],[.8,"#e78a91"],[1,"#372443"]])r.addColorStop(o,c);i.fillStyle=r,i.fillRect(0,0,e,t);for(let o=0;o<900;o++){let c=s()*e,l=s()*t*.7;i.fillStyle="rgba(230,237,255,"+(.18+s()*.75)+")",i.beginPath(),i.arc(c,l,.41+s()*1.38,0,oe*2),i.fill(),o%29===1&&(i.fillRect(c-.65,l-4,.95,8),i.fillRect(c-4,l-.55,8,.85))}for(let o=0;o<3;o++)for(let c=0;c<e;){let l=17+s()*56,a=t*(.38+.147*o+s()*.315),h=["#4a3c64","#282a52","#131c39"][o];i.fillStyle=h,i.fillRect(c,a,l,t-a),s()<.39&&(i.fillRect(c+l*.2,a-9,l*.6,10),i.fillRect(c+l*.54,a-42,1.2,35));for(let u=a+7;u<t;u+=10)for(let f=4;f<l-5;f+=8)s()<.49&&(i.fillStyle=s()<.65?"#ffce99a9":"#a3bdffc4",i.fillRect(c+f,u,4.6,3));c+=l+s()*8}}))}function y1(i,e,t,n){for(let[s,r,o]of[[.051,.044,Ma],[.05,.017,en],[0,.009,n]]){zs(i,new Hr(e+s,r,7,48,oe),o,0,t,-s);for(let c of[-1,1])Ae(i,c*(e+s),t/2,-s,r,t,o,10)}}function _a(i,e,t,n,s,r){let o=zs(i,new Vr(s,0),r,e,t,n);return o.scale.set(.49,1,.49),o}function bS(){return un(1024,1024,(i,e,t)=>{let n=i.createRadialGradient(512,512,10,512,512,708);n.addColorStop(0,"#52425a"),n.addColorStop(.47,"#282a46"),n.addColorStop(1,"#12152a"),i.fillStyle=n,i.fillRect(0,0,e,t),i.translate(e/2,t/2);for(let s of[86,97,143,145,292,300,410,494])i.beginPath(),i.arc(0,0,s,0,2*oe),i.strokeStyle="#c4986b",i.lineWidth=s===292?2:1,i.stroke();for(let s=0;s<32;s++){i.rotate(oe/16),i.strokeStyle="#ceb0907a",i.lineWidth=.85,i.beginPath(),i.moveTo(0,97),i.quadraticCurveTo(-41,184,0,291),i.quadraticCurveTo(41,184,0,97),i.stroke(),i.fillStyle="#cda984b2",i.beginPath();for(let[r,o]of[[0,294],[-4,321],[0,385],[4,321]])i.lineTo(r,o);i.fill(),i.fillStyle="#ffffff13",i.fillRect(0,300,1,480)}})}function v1(i){return bn(un(1024,300,(e,t,n)=>{let s=i?"#90e6d5":"#ffdcad";e.fillStyle="#12162d",e.fillRect(0,0,t,n),e.strokeStyle=s,e.lineWidth=3,e.strokeRect(8,8,t-16,n-16),e.fillStyle=s,e.font="600 36px Consolas,monospace",e.fillText("DLF   /   "+ds,50,69),e.textAlign="right",e.font="bold 56px Georgia,serif",e.fillText("\xA5 2,559,580",t-51,86),e.textAlign="left",e.font='bold 86px "SimSun",serif',e.fillText("\u51B7 \u73DE",48,174),e.fillRect(49,202,922,2),Hs(e,371,114,593,59),e.textAlign="center",e.font='bold 39px "Microsoft YaHei",sans-serif',e.fillText(i?"\u56DE\u6536\u7533\u8BF7\u4E2D   \xB7   \u518D\u6B21\u89E6\u78B0\u53D6\u6D88":"\u661F \u6708 \u9650 \u5B9A     /     AMETHYST",512,261)}))}function _1(i){let e=j(i),t=j(e),n=j(e),s=MS(),r=new sn({map:bS(),metalness:.13,roughness:.65});Ot(t,0,0,0,13.2,13.2,r).rotation.x=-oe/2,L(t,0,5.41,0,13.2,.18,13.2,Ma);for(let v of[-1,0,1,2]){let y=j(t,0,0,0,v*oe/2);Ot(y,0,2.71,-6.37,13.12,5.44,s);for(let b of[.08,.45,4.86,5.21])L(y,0,b,-6.13,13,.16,.19,uo),L(y,0,b+.086,-6.015,13,.016,.034,fr);L(y,0,.26,-6.146,13,.434,.194,Ma);for(let b=-2;b<=2;b++){let T=j(y,b*2.48,0,-6);y1(T,1.12,3.39,en);for(let A of[-1,1]){let w=A*1.203;Ae(T,w,2.51,0,.121,5.07,uo,16);for(let S of[.6,3.41,4.72])Ae(T,w,S,0,.149,.063,en,16);L(T,w,2.05,.125,.018,2.4,.018,fr)}Ae(T,0,4.38,0,.006,.935,en,8),_a(T,0,3.81,0,.113,qi)}}let o=bn(un(128,384,(v,y,b)=>{let T=v.createRadialGradient(y/2,0,0,y/2,0,y/2);T.addColorStop(0,"#ffe1b794"),T.addColorStop(1,"#d4a4af00"),v.scale(1,5.9),v.fillStyle=T,v.fillRect(0,0,y,b)}),!0);o.blending=In;for(let v of[-4.7,-2.25,0,2.25,4.7])Ot(t,v,.008,-2.9,2.15,4.9,o).rotation.x=-oe/2;((v,y,b,T)=>{for(let[A,w,S,M]of[[1,.32,.61,Ma],[.98,.64,.033,fr],[.935,.795,.3,uo],[.91,.968,.04,en],[.88,.994,.026,ku]])Ae(t,v,y*w,b,T*A,S*y,M,64);Je(t,v,y+.002,b,T*.837,.009,qi,!0),us(t,v,y+.01,b,1.2,.79),Rt(n,v,y+.02,b,14722684,1.427,.126,.15)})(0,.18,1.16,.988);let l=j(t,0,0,3.12,oe);L(l,0,2.55,-.82,5.48,5.3,.26,Ma);for(let v=-25;v<=25;v++){let y=v/25;Ae(l,2.57*y,2.62,-.534+.689*y*y,.074,5.25,v%5?uo:ku,14)}for(let v of[-1,1])for(let y=0;y<10;y++){let b=j(l,v*.79,1.18,-.008);b.rotation.z=-v*(.066+y*.071),L(b,0,1.026,0,.01,2.13,.011,y%3?en:fr),_a(b,0,2.18,0,.068,y%3?en:qi)}for(let[v,y,b]of[[.941,.012,en],[.909,.008,fr],[.807,.005,en]])Je(l,0,1.399,.072,v,y,b).scale.y=1.252;_a(l,0,2.49,.093,.098,qi);for(let v of[-1,1]){let y=v*2.11,b=-2.34,T=j(t,y,0,b,-v*.43),A=j(T,0,0,.001);A.position.z=-.584,y1(A,.817,1.835,qi),Je(A,0,1.789,.04,.485,.009,en),Je(A,0,1.789,.04,.452,.005,fr);for(let w=-7;w<=7;w++){let S=j(A,0,1.789,.038);S.rotation.z=w*oe/14,L(S,0,.578,0,.009,.147+Math.abs(w%2)*.087,.007,qi)}for(let w of[-1,1])for(let S=0;S<5;S++){let M=2.56+.144*S;Ae(A,w*(.876+.062*S),M/2,-.19,.063,M,ku,14)}for(let w of[.16,.243,.402])L(A,0,w,0,1.69,.028,.088,en);for(let w=-4;w<=4;w++)Ae(A,w*.192,.32,0,.01,.54,en,8);Zt(n,new Xr(16768970,6.7,4,.47,.7,1.7),y,2.74,b+.45).target=Zt(n,new Ut,y,.31,b),Rt(n,y,2.51,b-.19,16763796,1.16,.412,.4);for(let w=0;w<8;w++){let S=j(t,v*(4.2+w*.164),0,-3.42+.12*w);Ae(S,0,2.56,0,.138,5.16,w%2?uo:ku,12),Ae(S,0,.983,0,.149,.087,en)}}let a=j(e,0,1.369,-.647);a.scale.set(.761,.761,1);for(let[v,y,b]of[[1.09,.043,Ma],[1.11,.012,en],[1.055,.019,fr],[1.02,.011,en],[1,.007,qi]])Je(a,0,0,0,.689*v,y,b).scale.y=1.254;for(let v of[-1,1]){L(a,v*.583,-1.142,-.041,.043,1.255,.084,en,.02);for(let y=0;y<4;y++){let b=(.86+.107*y)*v,T=.018+.115*Math.cos(y*1.6);Ae(a,b,1.58+T,0,.0036,2.83,en,6),_a(a,b,.071+T,0,.098,y%2?en:qi),Rt(a,b,.079+T,.04,16768698,.31,.63,.195)}}for(let v=-5;v<=5;v++){let y=j(a);y.rotation.z=v*.093;let b=.31-.037*Math.abs(v);L(y,0,.936+b*.48,0,.012,b,.01,fr),_a(y,0,.952+b,0,.041,qi)}Ae(a,0,-1.737,0,.751,.113,uo,48),a.updateWorldMatrix(!0,!1);let h={world:a.matrixWorld.clone(),width:1.385,height:1.736,oval:!0},u=j(e);L(u,0,0,-.026,1.035,.323,.046,en,.021);let f=Ot(u,0,0,0,1,.297,v1(!1)),d=f.material,p=v1(!0),x=j(e,0,0,-.602);Ae(x,0,.46,0,.022,.921,en),Ae(x,0,.046,0,.239,.091,uo,48),Je(x,0,.087,0,.212,.012,en,!0);for(let v of[u,x])v.traverse(y=>y.layers.set(3));let g=j(e,0,0,-1.66);for(let[v,y]of[[1.67,3.46],[1.32,3.61],[.917,3.78]]){Je(g,0,y,0,v,.033,en,!0),Je(g,0,y-.04,0,v,.011,qi,!0);for(let b=0;b<30;b++){let T=j(g,0,y,0,b*oe/15),A=.135+.214*Math.pow(Math.cos(b*oe/5),2);Ae(T,0,-A/2,v,.0045,A,en,6),_a(T,0,-A,v,.075,b%2?qi:_S)}}let m=Qn(e,196,[9,4.1,6.7],16765338,.045),_=Qt(n,0,2.53,.151,16768447,1.2,3.89);return pt(t),pt(a),pt(g),{hall:e,mirror:h,update(v,y,b,T,A,w){let S=I(v,911,913.48),M=w?0:I(A,.08,1.57);_.intensity=(T?.84:1.53)*S*(1-I(A,1.7,3.76)),m.rotation.y=y*.023,m.position.y=2.04+Math.sin(y*.33)*.075,g.rotation.y=y*.036,a.visible=!b,x.position.set(b?-.991:0,-1.26*M,b?.573:-.187),x.scale.y=b?.85:1,f.material=T?p:d,u.position.set(b?-.975:0,(b?.789:.928)-1.26*M,b?.53:-.146),u.rotation.x=b?-.098:-.264,u.rotation.y=b?oe-.374:0,u.scale.setScalar(b?.727:.51)}}}function SS(){let e=new Uint8Array(16384);for(let n=0;n<128;n++)for(let s=0;s<128;s++){let r=s/128*2-1,o=n/128*2-1,c=Math.cos(r*11+Math.sin(o*7)*2.1)+Math.sin(o*13+r*7+Math.sin(r*13))+.52*Math.cos(o*28-r*23),l=r*r+o*o;e[n*128+s]=255*(1-I(l,0,.98))**2*(.63+.135*c)}let t=new Fr(e,128,128,ta);return t.magFilter=t.minFilter=An,t.needsUpdate=!0,t}function wS(i,e,t){let s=new Ac().copy(new li(2,2));s.instanceCount=166;let r=(h,u)=>{let f=new is(new Float32Array(u*166),u);return s.setAttribute(h,f.setUsage(Nc)),f},o=r("center",3),c=r("shape",4),l=new Rn({transparent:!0,depthWrite:!1,uniforms:{density:{value:t}},vertexShader:`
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
      }`}),a=Zt(i,new dt(s,l));return a.frustumCulled=!1,a.renderOrder=3,(h,u,f,d,p)=>{if(a.visible=f>.001,!!a.visible){for(let x=0;x<166;x++){let g=x>=94,m=x*.618034%1,_=x*.3943%1,v=(m+d*(.53+.19*_)+.19*p)%1,y=e*2.16+d*1.2+v*8.9+m*5.1,b=v*(1-.94*v*p),T=x*2.4+e*y,A=Math.sin(y),w=1-v,S=.011*w+b*(.052+.109*_),M=w*h.x+v*u.x+S*Math.cos(T)+e*b*(.069*A+.092*(1-p)),C=w*h.y+v*u.y+S*Math.sin(T)+b*(.06*Math.cos(y)+.13*(1-p)),O=w*h.z+v*u.z-b*.15*_,B=g?.003+.003*_:.034+.026*w+.235*b,V=I(v,0,.07)*(1-I(v,.72+.18*p,1))*f;o.setXYZ(x,M,C,O),c.setXYZW(x,B,T,V*(g?1:.21+.115*w),g?1:.07+.8*v)}o.needsUpdate=c.needsUpdate=!0}}}function M1(i,e,t){let n=new D,s=new D,r=new D().fromArray(t.joint.Portrait.userData.lipAnchor).sub(new D(0,1.352,.01)),o=SS(),c=It(15250310,.77,.24),l=It(qt,.27,.26),a=[-1,1].map(h=>{let u=j(e,h*.98,.906,-1.396);L(u,0,0,0,.164,.638,.128,qe,.04);for(let m of[-1,1])Ae(u,.053*m,0,.069,.018,.53,Ke),Ae(u,0,.275*m,.041,.092,.066,l),Ae(u,0,.237*m,.041,.082,.012,c),L(u,0,.16*m,.068,.025,.12,.01,Ze);let f=new Es([[0,-.28,.07],[-.043,-.37,.094],[-.17,-.34,.095],[-.196,-.12,.095],[-.14,-.012,.095]].map(([m,_,v])=>new D(h*m,_,v)));Zt(u,new dt(new Gr(f,24,.015,8,!1),It(qe))),L(u,0,0,.095,.198,.208,.147,l,.043);for(let[m,_,v,y]of[[.084,.175,.036,Ke],[.066,.196,.012,c],[.055,.206,.012,qe],[.031,.214,.01,nt]])Ae(u,0,0,_,m,v,y).rotation.x=oe/2;for(let m of[-.045,.045])Ae(u,-.158*h,m,.095,.029,.172,cr).rotation.z=oe/2,Ae(u,-.239*h,m,.095,.032,.022,c).rotation.z=oe/2;let d=j(i,.74*h,.906,-1.301);for(let m of[-.045,.045])Ae(d,0,m,0,.019,1,Ke).rotation.z=oe/2;let p=j(i);for(let[m,_,v,y]of[[-.045,.103,.118,qe],[.006,.121,.08,l],[.054,.113,.018,c],[.079,.103,.044,cr],[.104,.11,.018,l],[.119,.092,.024,Ke],[.132,.075,.018,qe],[.144,.034,.01,Pn]])Ae(p,0,0,m,_,v,y,40).rotation.x=oe/2;for(let[m,_,v,y]of[[-.032,.108,.006,nt],[.07,.101,.006,Ze],[.13,.082,.005,c],[.141,.067,.004,nt],[.149,.036,.004,nt]])Je(p,0,0,m,_,v,y);for(let m=0;m<12;m++){let _=j(p);_.rotation.z=m*oe/6,L(_,0,.105,.083,.015,.013,.029,Ke),L(_,0,.121,.008,.012,.006,.045,m%3?qe:nt),L(_,0,.051,.143,.008,.024,.005,Ke).rotation.z=-.46}pt(p);let x=Rt(p,0,0,.16,16732831,.34,.32,0),g=wS(i,h,o);return(m,_,v,y)=>{let b=.07+.131*m;d.position.x=(.74-b/2)*h;for(let T of d.children)T.scale.y=b+.01;p.position.set((.74-b)*h,.906,-1.301),p.lookAt(n),p.rotateX((1-m)*.44),p.rotateZ(m*1.03*h+h*y*.47),p.localToWorld(s.set(0,0,.151)),x.material.opacity=_*(.85+.12*Math.sin(v*3)),g(s,n,_,v,y)}});return(h,u,f,d)=>{let p=I(d,46.25,49.4)*(1-.28*I(d,72.2,78))*(1-I(d,144,153));t.joint.Head.localToWorld(n.copy(r));let x=p*(h*(1-.33*I(d,58,62))+.44*f);for(let g of a)g(p,x,u,f)}}var TS={span:[-16,36],drop:[-12,28],reach:[-10,20]},b1={span:0,drop:0,reach:0},AS=["span","drop","reach"],ES=["Widen","Narrow","LowerJaw","RaiseJaw","Forward","Back"],SE=ES.map((i,e)=>{let t=e>>1,n=AS[t],s=TS[n][1-e%2];return{name:i,key:n,axis:t,mm:s}});var RS={opening:15,width:100,opacity:.6,lightOn:!0,...b1};function S1(i,e,t){let n=e.slice(),s=[1,1,1],r=(t.opening-RS.opening)*.001;if(i==="brow"||i==="lower"){let o=i==="brow",c=o?.0368:-.0264,l=o?.00781763:-.00716852,a=o?.555:.445;s[1]=1-a*r/Math.abs(c-l),s[0]=t.width/100,n[1]=c+(e[1]-c)*s[1]}else i==="lens"&&(s[1]=1+Math.max(0,r)/.02216,n[1]+=r*.055);return{position:n,scale:s}}var tl=[1.598,1.06,1.438],Pp=[0,1.461,.025],zu=56,w1=43,CS=180/Math.PI;function IS(i,e,t){let n=Bs(e/110)*(zu-1),s=Bs((t+36)/84)*(w1-1),r=Math.min(zu-2,Math.floor(n)),o=Math.min(w1-2,Math.floor(s)),c=o*zu+r,l=a=>i[a]*(1-n+r)+i[a+1]*(n-r);return(l(c)*(1-s+o)+l(c+zu)*(s-o))*.1}function PS(i,e,t){let n=i.attributes.position,s=new D(...tl).multiplyScalar(1e3),r=new D;for(let o=0;o<n.count;o++){r.fromBufferAttribute(n,o).multiply(e.scale).add(e.position).multiply(s),e.userData.family==="lens"&&r.y>0&&(r.y*=1.219-.465*I(Math.abs(r.x),80,112)),r.z+=15;let c=Math.atan2(Math.abs(r.x),r.z)*CS,l=r.y,a=Math.hypot(r.x,r.z),h=(26.65-.226*l)*(1-I(c,2,60)),u=(4.75-7.85*I(l,-9,20))*I(c,33,52)*(1-I(c,52,70)),f=(7.2-5.1*I(l,-16,23))*I(c,53,65)*(1-I(c,66,78)),d=a-h-u-f,p=IS(t,c,l)+2.8,x=p+1.32*Math.log1p(Math.exp((d-p)/1.32));r.x*=x/a,r.z=r.z*x/a-15,r.divide(s).sub(e.position).divide(e.scale),n.setXYZ(o,r.x,r.y,r.z)}n.needsUpdate=!0,i.computeVertexNormals(),i.computeBoundingBox(),i.computeBoundingSphere()}function LS(i,e,t){let n=i.attributes.position,s=new D;for(let r=0;r<n.count;r++){s.fromBufferAttribute(n,r);let o=Math.abs((s.x+e.position.x)*tl[0]);s.addScaledVector(t,1-I(o,.033,.101)),n.setXYZ(r,s.x,s.y,s.z)}n.needsUpdate=!0,i.computeVertexNormals(),i.computeBoundingBox(),i.computeBoundingSphere()}function T1(i,e,t){let n=i.children.find(r=>r.userData.family==="mouth"),s=new D().fromArray(t).sub(new D(...Pp)).divide(new D(...tl)).sub(n.position);return i.children.map(r=>{let o=r.userData.family,c=S1(o,r.position.toArray(),{width:100,opening:20});return o==="brow"&&(c.position[1]=.0368+(c.position[1]-.0368)*.67,c.scale[1]*=.67),o==="lens"&&(c.position[1]=-.0095+(c.position[1]- -.0095)*1.2,c.scale[1]*=1.2),o==="chin"&&(c.scale[2]=.84,c.position[2]-=.009,c.position[1]+=.002),o==="mouth"&&(c.scale=[.858,1.21,.89]),o==="antenna"&&(r.rotation.z=-Math.sign(r.position.x)*.065),r.scale.fromArray(c.scale),r.position.fromArray(c.position),o==="mouth"&&r.position.add(s),o==="links"&&r.traverse(a=>{a.isMesh&&LS(a.geometry,r,s)}),["brow","lower","lens","temples"].includes(o)&&r.traverse(a=>{a.isMesh&&PS(a.geometry,r,e)}),{p:r,jaw:o==="mouth"||o==="links"||o==="chin"}})}function Lp(i,e,t){return i.line===e&&!i.pref.mute&&i.speech.currentTime>0?i.speech.currentTime:t}function A1(i,e,t,n){let s={...Object.fromEntries(e.script),...e.actions},r=i.querySelector("#plate"),o=i.querySelector("#line"),c=i.querySelector("#jaLine"),l=matchMedia("(prefers-reduced-motion: reduce)");function a(h,u){if(h.textContent!==u){if(h===o&&u){let f=u.match(/[^，。？！]+[，。？！]*/gu)||[u];h.replaceChildren(...f.map(d=>{let p=document.createElement("i");return p.textContent=d,p}))}else h.textContent=u;!u||l.matches||(h.getAnimations().forEach(f=>f.cancel()),h.animate([{opacity:.34,translate:"0 .16em"},{opacity:1,translate:"0 0"}],{duration:195,easing:"cubic-bezier(.18,.72,.28,1)"}))}}return(h,u)=>{let f=e.voices[h],d=n.captions&&s[h]||"",p=n.jaCaptions&&f?.ja||"",x=1;if(h&&t.skipped===h&&(d=p=""),f&&(d||p)){let m=Lp(t,h,u),_=t.line===h&&!t.pref.mute&&t.remaining(h)>0,v=Math.max(2.65,Math.min(8,(s[h]||p).length*.246),f.duration+.28);if(m<-.13||!_&&u>v)d=p="";else{if(f.cut){let[y,b]=f.cut;d=m<b?d.slice(0,y):d.slice(y),f.jaCut&&(p=m<b?p.slice(0,f.jaCut):p.slice(f.jaCut))}!_&&!l.matches&&(x=Math.min(1,Math.max(0,(v-u)/.29)))}}i.hidden=!d&&!p,i.style.opacity=x,i.dataset.size!==n.captionSize&&(i.dataset.size=n.captionSize);let g=f?.who==="C"?"doll":f?.who==="A"?"system":"guide";r.dataset.voice!==g&&(r.dataset.voice=g),a(o,d),a(c,p)}}var fo=Math.PI*2,DS=[1.7,3.48,4.66,6],di=["#ff96cd","#ffdcf5","#a4f8ff","#fff3d7"];function E1(i){let e=i.getContext("2d"),t=new Path2D("M0 -12 Q1 -1 9 0 Q1 1 0 12 Q-1 1 -9 0 Q-1 -1 0 -12"),n=new Path2D("M0 -54 L37 -8 L0 54 L-37 -8 Z"),s=new Path2D("M-37 -8 H37 M0 -54 L-15 -8 L0 54 L15 -8 Z");function r(l,a,h,u,f,d){d<=0||(e.strokeStyle=u,e.globalAlpha=d,e.lineWidth=f,e.beginPath(),e.arc(0,0,l,a,a+h),e.stroke())}function o(l,a,h,u,f=1){e.save(),e.translate(l,a),e.scale(h,h),e.globalAlpha=f,e.fillStyle=u,e.fill(t),e.restore()}function c(l,a,h,u,f){o(Math.cos(a)*l,Math.sin(a)*l,h,u,f)}return(l,a,h,u)=>{if(l<=.5||l>=16)return;let f=Math.min(1152,Math.ceil(i.clientWidth*Math.min(devicePixelRatio,1.65)));if(!f)return;f!==i.width&&(i.width=i.height=f),e.setTransform(f/1e3,0,0,f/1e3,f/2,f/2),e.clearRect(-500,-500,1e3,1e3);let d=I(l,5.77,6.83),p=I(l,11.9,15.65),x=u?0:l*.25+d*1.02+p*.6,g=u?0:Math.sin(l*2.5),m=u?0:Math.sin(Math.PI*I(.56-h,0,.5)),_=142+a*196+d*(86+g*8)+m*28,v=e.createRadialGradient(0,0,5,0,0,458);v.addColorStop(0,"#fb438b40"),v.addColorStop(.19,"#520e42a1"),v.addColorStop(.71,"#36133a62"),v.addColorStop(1,"#250f2e00"),e.globalAlpha=.65+.33*d,e.fillStyle=v,e.fillRect(-500,-500,1e3,1e3),e.save();let y=u?1:1+.78*p;e.scale(y,y),e.lineCap="round",e.globalCompositeOperation="lighter";for(let b=0;b<12;b++){let T=b*fo/12+x*.42,A=.28+.22*d,w=b%3===0?1:.47;r(_+33,T,.38,di[0],1.45,A),r(_+40,T+.032,.067,di[2],2.1,A*w),r(_-7,T+.07,.334,di[1],2.75,A*w),c(_+32,T,.46+.44*w,di[1],w*.88)}for(let b=0;b<120;b++){let T=b*fo/120-x*.18,A=b%10===0?18:b%5===0?11:4,w=Math.cos(T),S=Math.sin(T),M=_+54;e.lineWidth=b%5===0?2:1.2,e.strokeStyle=di[b%10===0?2:1],e.globalAlpha=b%5===0?.74:.35,e.beginPath(),e.moveTo(w*M,S*M),e.lineTo(w*(M+A),S*(M+A)),e.stroke()}for(let b=0;b<16;b++){let T=b*fo/16-x*.9,A=_*.92,w=45+a*86+p*55;e.save(),e.rotate(T),e.beginPath(),e.moveTo(w,0),e.quadraticCurveTo(.35*A,-.55*A,.9*A,-.34*A),e.quadraticCurveTo(.49*A,-.36*A,w,0),e.fillStyle=b%2?"#ff70ce":"#c378ff",e.globalAlpha=.054+d*.114,e.fill(),e.strokeStyle=b%4?di[0]:di[2],e.lineWidth=1.45,e.globalAlpha=.13+d*.22,e.stroke(),e.restore()}for(let[b,T]of DS.entries()){let A=l-T,w=b*fo/4-Math.PI*.5,S=I(A,-.14,.07),M=u?1:I(A,0,.77),C=_+6;if(r(C,w-.59,1.18,di[b],3,.12+.65*S),c(C,w,1+S*.57,di[b],.48+.49*S),!u&&A>=0&&A<1.18){let O=1-(1-A/1.18)**2;r(46+393*O,0,fo,di[b],4-O*3,.9*(1-O))}S>0&&c(C-(C-75)*M,w,1.25,di[b],S*(1-p))}if(d>0){for(let T=0;T<3;T++)e.save(),e.rotate(T*fo/3+x*.58),e.scale(1,.36+g*.084),r(159,0,fo,di[T],2.3,.42*d),c(159,x+T*2,.94,di[T],d),e.restore();let b=.35+.65*d+.062*g;e.scale(b,b),e.globalAlpha=d,e.fillStyle="#fb68a259",e.fill(n),e.shadowColor="#ff72ca",e.shadowBlur=f*.012,e.strokeStyle="#fff5da",e.lineWidth=3.2,e.stroke(n),e.strokeStyle="#ff94dd",e.lineWidth=2.25,e.stroke(s)}e.restore()}}var Vu=[0,3,2,4,1,5,7,6],NS=[.29,.07,.78,.41,.28,.03,.76,.43],US=[0,3,1,2,4,7,5,6];function Wu(i){if(i?.mode!=="wash"&&i?.mode!=="retry")return null;let e=i.retry?Math.min(2,i.errors||1):0,t=Math.max(0,i.motion-i.washStart),n=[3.38,2.37,1.82][e],s=Math.floor(t/n),r=US[(s+e*2)%8];return{level:e,time:t,event:s,index:r,age:t-s*n,exit:Mu(i)}}var Hu=i=>"cvAir"+(i+1),R1=(i,e,t)=>NS[i]-(.034+.005*(i%3)+.012*t)*e,C1=i=>[.812,.68,.569][i];function I1(i,e,t,n){let s=Vu.map((r,o)=>{let c=Hu(r);return Array.from({length:3},()=>{let l=document.createElement("p"),a=document.createElement("span"),h=document.createElement("span");return a.lang="ja",a.textContent=e.voices[c].ja.replace(/。$/,""),h.textContent=e.actions[c],l.style.top=11.2+o*9.42+"%",l.append(a,h),i.append(l),l})});return r=>{let{level:o,time:c,index:l,age:a,exit:h}=Wu(r),u=C1(o),f=e.voices[Hu(l)].duration,d=I(a,0,.3)*(1-I(a,f*.64,f));i.dataset.level!==String(o)&&(i.dataset.level=String(o)),i.classList.toggle("only-zh",!t.jaCaptions),i.classList.toggle("only-ja",!t.captions),i.style.opacity=I(c,0,.7)*(1-I(h,.54,1));for(let[p,x]of s.entries()){let g=Vu[p]===l?d:0,m=R1(p,n.matches?0:c,o),_=m-Math.round((m-.5)/u)*u,v=I(h+Math.abs(p-3.5)*.075,.29,.99);for(let[y,b]of x.entries()){let T=_+(y-1)*u,A=Math.abs(T-.5),w=I(c,0,.55+p*.034)*(1-v),S=y===1?g:0;b.style.opacity=w*(.79+.21*S)*(1-I(A,.52,.74));let M=n.matches?0:Math.sin(c*.79+p)*.26-v*3.2;b.style.transform="translate3d("+T*100+"%, "+M+"vmin,0)",b.style.setProperty("--glow",S.toFixed(2))}}}}var Gu=class{constructor(e,t,n,s){this.ctx=e,this.bank=n,this.active=new Set,this.bus=e.createGain();let r=e.createBiquadFilter(),o=e.createBiquadFilter();r.type="highpass",r.frequency.value=172,o.type="lowpass",o.frequency.value=8400,this.bus.connect(r).connect(o).connect(t);let c=e.createConvolver(),l=e.createGain();c.buffer=s,l.gain.value=.48,o.connect(c).connect(l).connect(t),this.buffers=[],this.ready=Promise.all(Vu.map(async a=>{let h=n.voices[Hu(a)];h&&(this.buffers[a]=await e.decodeAudioData(Vc(h.data)))})).catch(()=>{})}reset(){let e=this.ctx.currentTime;this.bus.gain.cancelScheduledValues(e),this.bus.gain.setTargetAtTime(0,e,.074);for(let t of this.active)t.fade.gain.cancelScheduledValues(e),t.fade.gain.setTargetAtTime(0,e,.032),t.src.stop(e+.15);this.active.clear(),this.group=null}update(e,t){let n=Wu(e);if(!n){this.group&&this.reset();return}let{time:s,event:r,level:o,index:c,age:l,exit:a}=n,h=this.ctx.currentTime;(this.group!==e||this.start!==e.washStart)&&(this.reset(),this.group=e,this.start=e.washStart,this.event=-1);let u=(t?.35:.54)+o*.058;if(this.bus.gain.setTargetAtTime(u*(1-I(a,.02,.86)),h,.08),r===this.event||!this.buffers[c]||a>.06)return;this.event=r;let f=Vu.indexOf(c),d=R1(f,s-l,o),p=C1(o),x=d-Math.round((d-.5)/p)*p,g=Math.min(1,Math.max(-1,(x-.5)/p*2)),m=Math.sign(g||1)*(.51+Math.abs(g)*.4);this.play(c,l,m,o)}play(e,t,n,s){let r=this.ctx,o=r.currentTime,c=this.buffers[e],l=.975-.019*s,a=c.duration/l-t;if(a<.18)return;let h=r.createBufferSource(),u=r.createGain(),f=r.createStereoPanner();h.buffer=c,h.playbackRate.value=l;let d=this.bank.voices[Hu(e)].gain||1;u.gain.setValueAtTime(0,o),u.gain.linearRampToValueAtTime(d,o+.074),u.gain.setValueAtTime(d,o+a-.085),u.gain.linearRampToValueAtTime(0,o+a),f.pan.setValueAtTime(n,o),f.pan.linearRampToValueAtTime(-n*.57,o+a),h.connect(u).connect(f).connect(this.bus);let p=[[.21,-n,.32+s*.07],[.46,n,.17+s*.055]];s&&p.push([.76,-n,.1+s*.045]);for(let[g,m,_]of p){let v=r.createDelay(),y=r.createStereoPanner(),b=r.createGain();y.pan.value=m,v.delayTime.value=g,b.gain.value=_,u.connect(v).connect(b).connect(y).connect(this.bus)}let x={src:h,fade:u};this.active.add(x),h.onended=()=>{this.active.delete(x),h.disconnect(),u.disconnect(),f.disconnect()},h.start(o,t*l)}};var Dp=["\u6211\u4E0D\u518D\u81EA\u5DF1\u51B3\u5B9A\u2026\u2026","\u88AB\u6253\u5F00\u2026\u2026\u88AB\u5C55\u793A\u2026\u2026","\u53EF\u4EE5\u88AB\u5E26\u8D70\u4E86\u2026\u2026","\u8EAB\u4F53\u8D8A\u6765\u8D8A\u8F7B\u2026\u2026","\u4E0D\u7528\u81EA\u5DF1\u52A8\u4E86\u2026\u2026","\u88AB\u8F7B\u8F7B\u6253\u5F00\u7684\u65F6\u5019\u5F88\u8212\u670D\u2026\u2026"],FS=["\u3082\u3046\u81EA\u5206\u3067\u306F\u6C7A\u3081\u306A\u3044\u2026\u2026","\u958B\u304B\u308C\u3066\u2026\u2026\u98FE\u3089\u308C\u3066\u2026\u2026","\u3082\u3046\u3001\u9023\u308C\u3066\u5E30\u3063\u3066\u3082\u3089\u3048\u308B\u2026\u2026","\u4F53\u304C\u3069\u3093\u3069\u3093\u8EFD\u304F\u306A\u308B\u2026\u2026","\u3082\u3046\u52D5\u304B\u306A\u304F\u3066\u3044\u3044\u2026\u2026","\u305D\u3063\u3068\u958B\u304B\u308C\u308B\u3068\u6C17\u6301\u3061\u3044\u3044\u2026\u2026"],P1=[[.5,1.2],[2.28,1.2],[4.06,.6],[5.4,.6]],L1="M3 8h15l-4-4m4 4-4 4M21 16H6l4 4m-4-4 4-4",D1="M5 5l14 14M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0",OS=[[L1,"M12 2l8 9-8 11-8-11zM4 11h16M12 2l-3 9 3 11 3-11z","M4 10a8 8 0 0 1 14-3l2 3m0-5v5h-5M20 14a8 8 0 0 1-14 3l-2-3m0 5v-5h5"],[D1,"M5 5v14M12 5v14M19 5v14M3 9h4m3 6h4m3-7h4","M12 2Q12 11 2 12Q12 13 12 22Q12 13 22 12Q12 11 12 2ZM19 2v5m-2.5-2.5h5"],["M12 21 4 13C-2 6 7 0 12 7c5-7 14-1 8 6z",L1,D1],["M2 7q10-4 20 0v7q0 5-6 3l-4-2-4 2q-6 2-6-3zM6 10h12","M2 12q10-14 20 0-10 14-20 0zM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0"]];function Np(i,e=0,t=!1){let n=I(i,.5,.61)*(1-I(i,12,16)),[s,r]=P1.findLast(([u])=>i>=u)||P1[0],o=(i-s)/r,c=Math.sin(Math.PI*I(.56-e,0,.36)),l=t?0:I(o,0,.24)*(1-I(o,.24,1)),a=(.132+.868*l)*(t?1:1-.36*c)*I(i,.5,.64),h=i<6?.37-.23*l:.37+.23*I(i,6,6.8);return{width:a,fade:n,edge:n*h,blur:n*I(i,5.7,6.7),gain:1-.21*I(i,6,6.8)}}function N1(i,e,t,n,s,r){let o=matchMedia("(prefers-reduced-motion: reduce)"),c=i.actions,l=(w,S,M)=>{let C=document.createElement(S);return C.textContent=M,e(w).append(C),C};function a(w,S,M,C=!1){let O=s.captions||C&&!s.jaCaptions?S:"",B=s.jaCaptions?M:"";if(!(w.cn===O&&w.jp===B)&&(w.cn=O,w.jp=B,w.replaceChildren(),w.classList.toggle("dual",!!(O&&B)),O&&w.append(O),B)){let V=document.createElement("span");V.lang="ja",V.className="translation",V.textContent=B,w.append(V)}}let h=I1(e("washText"),i,s,o),u=[0,1].map(()=>l("thoughts","span","")),f=[0,1,2].map(()=>l("oaths","i","")),d=Array.from({length:45},()=>l("oathWave","i","")),p=e("lockRing"),x=e("tunnel"),g=E1(e("irisField")),m=Array.from(e("answers").children),_=-1,v=!1;function y(w){let S=w.sec-8.5,{width:M,fade:C,edge:O,blur:B,gain:V}=Np(S,w.nudge,o.matches);g(S,M,w.nudge,o.matches),p.style.opacity=C*V,p.firstChild.style.transform="scale("+M+")",p.firstChild.style.opacity=1-.7*I(S,5.88,6.57),p.firstChild.style.borderWidth=Math.min(16,.46/Math.max(.04,M))+"vmin",p.firstChild.style.setProperty("--r",Math.min(26,1/Math.max(.04,M))),x.style.opacity=O,e("game").style.filter=B>.01?"blur("+B*5+"px) contrast("+(1-B*.25)+")":""}function b(w,S){let M=w.mode==="wash"||w.mode==="retry";if(t("washText",M),t("thoughts",!M),M){h(w);return}u.forEach((C,O)=>{let B=w.motion+3.6*O,V=Math.floor(B/7.2),X=B%7.2;if(C.cycle!==V){C.cycle=V;let F=Math.floor(Math.random()*Dp.length);F===_&&(F=(F+1)%Dp.length),C.phrase=_=F,C.style.setProperty("--x",6+Math.random()*9+"%"),C.style.setProperty("--y",8+Math.random()*7+"%")}a(C,Dp[C.phrase],FS[C.phrase]),C.style.opacity=.83*I(X,0,.76)*(1-I(X,3.6,5.2))*(1-I(S,0,.67)),o.matches||(C.style.transform="translateY("+(1.1-X*.55)+"vmin)")})}function T(w){let{mode:S,slot:M,locked:C,voice:O,age:B,rate:V}=w,X=S==="written",F=S==="speak",H=S==="oath",k=i.voices[O],$=k?.envelope,K=Lp(r,O,B*(V||1)),se=F?I(K,0,k.duration*.96):0,Te=e("pledge"),De=e("oathText"),ye="cvOath"+(M+1);H||X?a(De,H?"\u786E\u8BA4\u4E0E\u5BA3\u8A93":"\u4EBA\u5076\u6A21\u5F0F\u5DF2\u5199\u5165",H?"\u78BA\u8A8D\u3068\u5BA3\u8A93":"\u4EBA\u5F62\u30E2\u30FC\u30C9\u767B\u9332\u5B8C\u4E86",!0):a(De,c[ye],i.voices[ye].ja,!0),Te.dataset.stage!==S&&(Te.dataset.stage=S),Te.style.setProperty("--read",se*100+"%"),Te.style.setProperty("--arc",1-(C+se)/3),f.forEach((Z,ae)=>{let ge=ae<C?"fixed":!H&&ae===M?"current":"";Z.className!==ge&&(Z.className=ge)});let Ue=K*24,J=Z=>($?.[Z]||0)*.01;d.forEach((Z,ae)=>{let ge=Math.abs(ae-22),ue=Ue-ge*.56,de=Math.floor(ue),Pe=o.matches?.22:J(de)*(1-ue+de)+J(de+1)*(ue-de);Z.style.transform="scaleY("+(.09+Pe*(1-.032*ge))+")"})}function A(w){let{mode:S,slot:M,locked:C,matched:O}=w,B=S==="gear",V=S==="answer",X=S==="reject",F=S==="reply"||X,H=w.step===3||S==="written",k=S==="written",$=S==="pass",K=S==="question"||V,se=B||K||F||$||H;if(t("quiz",se),!se)return;let Te=e("quiz"),De=B?"gear":H?"oath":F?"reply":$?"passed":"test";Te.className!==De&&(Te.className=De),n("quizMode",B?"\u88C5\u5907\u9009\u62E9":H?"\u786E\u8BA4\u4E0E\u5BA3\u8A93":F?"\u539F\u4EBA\u683C\u56DE\u590D":"\u539F\u4EBA\u683C\u6D4B\u8BD5"),t("quizProgress",!B);for(let[J,Z]of Array.from(e("quizProgress").children).entries())Z.className=J<(H?C:O)?"done":J===M?"active":"";let ye=B?"\u9009\u62E9\u540E\u7EED\u5DE5\u5E8F\u7684\u4F69\u6234\u65B9\u5F0F":K?c[Ri[M][0]]:$?"\u539F\u4EBA\u683C\u670D\u4ECE\u903B\u8F91\u6027\u6D4B\u8BD5\u901A\u8FC7":F?Ri[M][1][X?w.wrong:Ri[M][2]]:"";if(K?a(e("question"),ye,i.voices[Ri[M][0]].ja,!0):(e("question").cn=null,e("question").classList.remove("dual"),n("question",ye)),t("question",!!ye),t("answers",B||V),B||K){let J=B?["\u7EE7\u7EED\u4F69\u6234","\u5378\u4E0B\u88C5\u5907"]:Ri[M][1],Z=B?[0,1]:fs(w);if(Te.dataset.slots!==Z.join("")){Te.dataset.slots=Z.join(""),Te.style.setProperty("--choices",Z.length),Te.dataset.count=Z.length;for(let ae=0;ae<3;ae++){let ge=e("branches").children[ae];if(ge.style.display=ae<Z.length?"":"none",e("listening").children[ae].hidden=ae>=Z.length,ae<Z.length){let ue=600*(ae+.5)/Z.length;ge.setAttribute("d","M300 3C"+(300+(ue-300)*.19)+" 35 "+ue+" 8 "+ue+" 42")}}}m.forEach((ae,ge)=>{let ue=Z.indexOf(ge);ae.hidden=ue<0,!ae.hidden&&(ae.getAttribute("aria-keyshortcuts")!==String(ue+1)&&ae.setAttribute("aria-keyshortcuts",String(ue+1)),ae.lastChild.textContent!==J[ge]&&(ae.lastChild.textContent=J[ge],ae.querySelector("path").setAttribute("d",OS[B?3:M][ge])),ae.classList.toggle("focus",ge===w.choice),B||e("branches").children[ue].classList.toggle("lit",ge===w.choice))})}t("pledge",H),t("repeatLine",S==="confirm"),H&&T(w);let Ue=X?"\u51B7\u73DE\u3000\xB7\u3000\u56DE\u7B54\u4E2D":F?"\u51B7\u73DE\u3000\xB7\u3000\u8BB0\u5F55\u4E2D":$?"\u4E09\u6761\u56DE\u590D\u5DF2\u8BB0\u5F55":S==="speak"?"\u51B7\u73DE\u3000\xB7\u3000\u590D\u8FF0\u4E2D":k?"\u4EBA\u5076\u6A21\u5F0F\u5DF2\u5199\u5165":S==="lead"?"\u8046\u542C\u5F15\u5BFC":"";n("feedback",Ue),t("feedback",!!Ue)}return(w,S)=>{let M=Gi(w),C=ei(w);if(!C&&!v)return;v=C,!M&&e("game").style.filter&&(e("game").style.filter=""),t("lockRing",M),t("tunnel",M);let O=w?.mode==="gear"||w?.mode==="implant";t("affect",C&&w.written&&!O);let B=C&&!M&&!O&&S&&(s.captions||s.jaCaptions);t("words",B);let V=C?Mu(w):0,X=C&&w.retry&&(w.mode==="retry"||w.mode==="wash")?w.errors:0;if(t("correction",!!X),X){let F=e("correction");F.dataset.level!==String(X)&&(F.dataset.level=X);let H=(w.motion-w.washStart)*(.4+.08*X);if(F.style.opacity=(o.matches?.58:I(H,0,.63)*(.73+.08*X))*(1-I(V,.1,1)),!o.matches)for(let k=0;k<F.children.length;k++){let $=F.children[k],K=(H*.41+k/F.children.length)%1;$.style.transform="scale("+(.22+Math.pow(1-K,2)*1.72)+") rotate("+((k%2?1:-1)*H*13+k*21)+"deg)",$.style.opacity=I(K,0,.16)*(1-I(K,.48,1))}}if(!C){t("quiz",!1);return}M&&y(w),B&&b(w,V),A(w)}}function U1(i){let e=i.getObjectByName("Visor"),t=e.geometry.clone(),n=t.attributes.position,s=new Tt(new Float32Array(n.count*2),2);for(let p=0;p<n.count;p++){let x=n.getY(p)*e.scale.y+e.position.y;s.setXY(p,.5+n.getX(p)/.14,(x+.01)/.029)}t.setAttribute("uv",s);let r=document.createElement("canvas"),o=r.width=1024,c=r.height=144,l=r.getContext("2d"),a=new kr(r);a.colorSpace=Xt,a.anisotropy=4;let h=new dt(t,new Pt({map:a,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,toneMapped:!1}));h.name="LensCaptions",h.position.z=91e-5,h.layers.set(4),h.renderOrder=4,h.onBeforeRender=(p,x,g)=>{let m=!g.layers.isEnabled(3);a.repeat.x=m?-1:1,a.offset.x=m?1:0},e.add(h),l.textAlign="center",l.textBaseline="middle";let u='px "Microsoft YaHei UI","Noto Sans CJK SC",sans-serif',f=new Path2D("M0 39 C-13 28 -53 4 -43 -22 C-35 -42 -11 -41 0 -22 C11 -41 35 -42 43 -22 C53 4 13 28 0 39 Z"),d="";return(p,x,g)=>{if(h.visible=!!p&&p.sec>=8.5&&p.sec<66.82,!h.visible){d="";return}let m=p.sec<24.5,_=p.motion,v=p.sec>64,y=[p.mode,p.voice,x,Math.floor(_*(g?3:m?24:15))].join("/");if(y===d)return;d=y;let b=v?"#ffafd4":p.mode==="reply"||p.mode==="speak"?"#ff82b9":"#ff539c",T=p.voice?Math.min(1,p.age/Math.max(.1,p.span-.37)):_%6/6;l.clearRect(0,0,o,c),l.globalAlpha=v?1-I(p.sec,66.24,66.82):I(p.sec,8.5,8.91);let A=l.createLinearGradient(0,0,0,c);A.addColorStop(0,b+"c7"),A.addColorStop(.23,"#42082bf8"),A.addColorStop(.76,"#2a0624fa"),A.addColorStop(1,b+"d4"),l.fillStyle=A,l.fillRect(0,0,o,c),l.save(),l.shadowColor=b,l.shadowBlur=7,l.strokeStyle=l.fillStyle=b;let w=m?Np(p.sec-8.5,p.nudge,g).width:Math.pow(.5+.5*Math.sin(_*5.4),3),S=g?1.09:1.04+.17*w;for(let C of[133,891]){l.save(),l.translate(C,73),l.scale(S,S),l.lineJoin="round",l.shadowColor="#ff008e";for(let[O,B,V]of[[17,23,"#ff06997a"],[10,10,"#ff2f9d"],[4.5,3,"#fff2fb"]])l.lineWidth=O,l.shadowBlur=B,l.strokeStyle=V,l.stroke(f);l.restore()}if(!m){for(let C=0;C<3;C++)l.fillStyle=C<p.locked||C<p.matched||v?"#fff":b+"77",l.fillRect(456+40*C,8,32,4);l.fillStyle=b,l.fillRect(233,129,558*(p.voice?T:1),4)}let M=v?"\u6D17\u8133\u6E08":p.mode==="implant"?"\u82AF\u7247\u63A5\u5165":(x||"").replace(/[\s。～，、！……？！「」]/g,"");if(M){let C=Math.ceil(M.length/6),O=Math.ceil(M.length/C),B=O*Math.min(C-1,Math.floor(T*C)),V=M.slice(B,B+O),X=v?99:m?65:83;l.font="900 "+X+u,l.shadowBlur=12,l.fillStyle="#ffabd1",l.fillText(V,512,74,m?420:588),l.shadowBlur=0,l.fillText(V,512,74,m?420:588)}l.restore(),a.needsUpdate=!0}}function F1(i,e,t){let n=j(i),s=j(i),r=j(s),o=new D(0,1,0);L(r,0,2.77,0,.75,.127,.245,qe,.04),L(r,0,2.712,0,.52,.032,.192,Ke,.014),L(r,0,2.756,.125,.427,.012,.004,nt);let c=[-1,1].map(p=>{let x=p*.282;L(n,x,2.921,-.39,.101,.124,1.42,Ke,.02),L(n,x,2.86,-.39,.043,.036,1.418,qe),L(n,x,2.841,-.39,.011,.004,1.41,Ze),L(r,x,2.797,0,.145,.118,.312,qt,.024);let g=Ae(s,0,0,0,.016,1,Ke,16),m=Ae(s,0,0,0,.026,1,qe,16),_=j(s);Ae(_,0,0,0,.031,.122,qt,20),Ae(_,0,-.04,0,.032,.009,nt,20);let v=j(s);L(v,0,.062,0,.053,.121,.054,qe,.014),L(v,0,.08,.028,.028,.084,.009,qt,.004),L(v,0,.079,.034,.01,.042,.005,Ze),L(v,-p*.033,0,0,.097,.046,.056,Ke,.012);for(let[A,w,S,M]of[[0,.036,.058,qt],[.034,.035,.009,yt],[.06,.026,.055,qe],[.089,.021,.014,nt]])Ae(v,-p*A,0,0,w,S,M,24).rotation.z=oe/2;Je(v,0,0,.031,.019,.003,Ze),pt(v);let y=new D,b=new D;function T(A,w,S,M){b.subVectors(w,y),A.position.lerpVectors(y,w,(S+M)/2),A.scale.y=b.length()*(M-S),A.quaternion.setFromUnitVectors(o,b.normalize())}return A=>{let w=v.position.set(-p*.081,-.022,.002);e.localToWorld(w),w.x+=p*(.091+I(A,0,.24)*.145),w.y+=I(A,.18,1)*1.91,w.z-=I(A,.18,1)*.435,y.set(x,2.704,r.position.z),T(g,w,.4,.974),T(m,w,0,.52),_.position.lerpVectors(y,w,.52),_.quaternion.copy(m.quaternion)}}),l=new D,a=new Ct,h=new Ct,u=new D(1,0,0),f=new Ct().setFromAxisAngle(o,oe),d=new Ct;return pt(n),(p,x,g)=>{let m=p>64&&!x,_=I(p,8.17,9.64)-(m?I(p,64.74,66.18):0),v=p>=0&&p<9.64||m&&p>64.74&&p<70.42;if(s.visible=v,e.visible=x||p>=0&&p<70.42,!e.visible)return;if(!v){e.position.copy(t),e.quaternion.identity();return}let y=1-I(p,.28,3.52)+I(p,67.94,70.42),b=I(p,3.07,6.35)*(1-I(p,67.32,68.88)),T=.165*y-.075*Math.sin(oe*b),A=I(g,.61,.98);l.set(0,1.073+1.437*y+.054*(1-b),-.661+.205*b+.43*g),d.copy(f).multiply(h.setFromAxisAngle(u,T));let w=e.parent;w.worldToLocal(l),w.getWorldQuaternion(a).invert().multiply(d),e.position.copy(l).lerp(t,A),e.quaternion.identity().slerp(a,1-A),r.position.z=-.661+.205*b+.43*g-.435*_;for(let S of c)S(_)}}function BS(i){let e=new vc(1,36,22),t=new Rn({transparent:!0,depthWrite:!1,vertexShader:`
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
      }`}),n=yp.map(([s,r,o],c)=>{let l=j(i),a=Zt(l,new dt(e,t)),h=Je(l,0,0,0,1,.024,new Pt({color:16759267,transparent:!0,depthWrite:!1})),u=Array.from({length:6},(f,d)=>Rt(l,0,0,0,d%2?10484479:16758751,.42,.42,1));return(f,d)=>{let p=f-s;if(l.visible=p>=-3.1&&p<.56,!l.visible)return;let x=s<13||s>54,g=1.12+.075*Math.sin(c*3.6);l.position.set(r*(x?-.49:.85)+.041*Math.sin(d*2+c),g+.122*p,x?-.208:.06),l.scale.setScalar(o),a.visible=p<0,a.scale.setScalar(.004+I(p,-3.1,-.6)+.1*I(p,-.11,0));let m=da(p,0,.56);h.visible=p>=0,h.scale.setScalar(1+1.25*Math.sqrt(m)),h.material.opacity=(1-m)**3,u.forEach((_,v)=>{let y=oe*v/3+c,b=1+Math.sqrt(m)*(1.08+v%3*.6);_.visible=p>=0,_.material.opacity=(1-m)**2,_.position.set(Math.cos(y)*b,Math.sin(y)*b-m*m*.4,Math.sin(2*y)*.4)})}});return(s,r)=>n.forEach(o=>o(s.sec,r))}function kS(){let i=un(1024,1024,(e,t,n)=>{e.translate(t/2,n/2);let s=e.createRadialGradient(0,0,21,0,0,491);s.addColorStop(0,"#fae3fb"),s.addColorStop(.4,"#ff79c4"),s.addColorStop(.79,"#aa4daf"),s.addColorStop(1,"#38193d00"),e.strokeStyle=s;for(let r=0;r<3;r++){e.rotate(oe*2/3),e.lineWidth=23,e.beginPath();for(let o=0;o<460;o++){let c=o*.024;e.lineTo(Math.cos(c)*(42+o),Math.sin(c)*(42+o))}e.stroke()}});return bn(i,!0)}function O1(i,e,t,n){let s=j(i),r=j(s),o=It(5846864,.55,.32),c=It(3349047,.37,.29),l=j(t.joint.Head);l.name="CyberVisor",l.add(e);let a=t.joint.Portrait,h=T1(e,a.userData.contour,a.userData.lipAnchor),u=new Map,f=new D().fromArray(Pp).sub(new D(0,1.352,.01));e.traverse(M=>{M.isMesh&&(M.layers.set(4),M.material.name==="Visor"&&(M.material.opacity=.53,M.material.depthWrite=!1),M.material.emissive?.getHex()&&u.set(M.material,M.material.emissiveIntensity))});let d=U1(e);l.visible=!1,l.scale.fromArray(tl);let p=F1(s,l,f);Bu(r,0,0),ao(r,n,0,1.259,-1.526,0,2.351,2.309,nt);let x=j(r,0,1.32,2.853,oe);L(x,0,0,-.245,6.72,3.97,.354,c);let g=[[],[],[]];for(let M of[-1,1]){let C=j(r,1.573*M,0,.62,-M*.44);L(C,0,1.442,0,.473,3.1,.451,o,.054),L(C,0,1.537,-.235,.292,2.716,.068,qe,.034);for(let O=0;O<23;O++)L(C,0,.433+.098*O,-.274,.193,.017,.011,O%3===0?nt:Ke);for(let O of[.161,2.774])L(C,0,O,0,.54,.125,.54,yt,.039);for(let O=0;O<7;O++){let B=-1.72+O*.77;L(r,2.33*M,1.586,B,.256,3.222,.749,c,.08),L(r,2.149*M,1.56,B,.069,2.519,.023,O%2?nt:Ze)}L(r,1.8*M,1.21,-1.675,1.26,2.671,.23,o);for(let O=0;O<3;O++)Je(r,.681*M,1.033+O*.164,.307,.063,.004,nt),Ae(r,.681*M,1.033+O*.164,.315,.052,.038,o,20).rotation.x=oe/2,g[2-O].push(Rt(s,.681*M,1.033+O*.164,.263,16730552,.421,.427,.3))}L(r,0,3.085,.5,6,.2,6,qe),ga(r,6,6,.62,1,It(3939637,.62,.29));for(let M of[.637,.832,1.145,1.225])Je(r,0,.015,0,M,.011,M<.86?nt:yt,!0);for(let M of[.747,1.239,1.306,1.374])Je(x,0,0,0,M,.016,M>1.25?yt:nt),Je(r,0,2.932,0,M,.046,M>1.25?Ke:nt,!0);let m=Ot(x,0,0,.042,2.58,2.58,kS()),_=j(x);for(let M=0;M<72;M++){let C=j(_);C.rotation.z=oe*M/36,L(C,0,1.318,.087,.017,M%6?.054:.184,.02,M%6?nt:Pn)}let v=M1(s,r,t);pt(r);let y=BS(s),b=Qn(s,245,[3.02,2.684,2.83],16749793,.053);b.position.set(0,1.53,.216);let T=Qt(s,-.742,1.616,.27,12280319,2.92,3.7),A=new We(12280319),w=Qt(s,.662,1.315,-.324,16737180,1.07,2.627),S=Rt(s,0,1.075,-.265,16727517,.42,.19,.2);return(M,C,O,B,V,X,F,H,k=!1)=>{if(d(M,H,X),s.visible=yu(B),!s.visible&&!F){l.visible=!1,a.morphTargetInfluences[0]=0;return}let $=_u(B),K=B<rn,se=M?.sec??(K?-1:74),Te=xa(se,F),De=.5+.5*Math.sin(C*2.2);a.morphTargetInfluences[0]=I(Te,.62,.97);let ye=I(se,8,10)*(1-(F?.48:1)*I(se,64,65.5));p(se,F,Te);for(let{p:ae,jaw:ge}of h)ge&&(ae.visible=!k);for(let[ae,ge]of u)ae.emissiveIntensity=ge*(.29+ye*(.89+.52*De));if(!s.visible)return;v($*(1-.63*I(se,30,58)),X?0:C,V,B),y(M||{sec:K?-10:78},C),g.forEach((ae,ge)=>ae.forEach(ue=>{ue.material.opacity=ye*(M?.locked>ge?.98:M?.matched>ge?.66:M?.slot===ge?.35:.09),ue.material.color.set(M?.locked>ge?16734396:M?.matched>ge?9698047:16730552)}));let Ue=M?.retry&&(M.mode==="retry"||M.mode==="wash"),J=Ue?M.motion-M.washStart:0,Z=Ue?I(J,0,1.2)*(.42+M.errors*.18):0;T.intensity=2+ye*2.475+$*.48+Z*(X?.65:.58+.38*Math.sin(J*2.15)),T.color.set(16744890).lerp(A,I(B,55,80)*(1-Z*.82)),w.intensity=.81+ye*.72*De+V*.83,b.rotation.y=.1*C,m.rotation.z=X?0:C*.241+(M?.extraTurn||0),m.material.opacity=.04+.31*I(B,52,80)+.59*ye,_.rotation.z=X?0:-C*.091,S.visible=O,S.material.opacity=ye*(.09+.08*De)}}function zS(){let i=new li(.18,.058,40,3),e=i.attributes.position;for(let n=0;n<e.count;n++){let s=e.getX(n);e.setZ(n,-.035*(s/.09)**2)}let t=un(768,248,(n,s,r)=>{n.translate(s/2,r/2),n.shadowBlur=12,n.shadowColor="#ff44ae",n.lineWidth=5,n.lineCap="round",n.strokeStyle="#ff96d5",n.fillStyle="#fff6fc";for(let o of[-1,1]){n.save(),n.scale(o,1);for(let c=-1;c<=1;c++){let l=c===0?337:c<0?278:220,a=c*68;n.beginPath(),n.moveTo(82,c*20),n.lineTo(123,c*20),n.lineTo(171,a),n.lineTo(l,a),n.stroke(),n.beginPath(),n.arc(l,a,9,0,2*oe),n.fill()}n.restore()}n.rotate(oe/4),n.strokeStyle="#ffd2ef",n.lineWidth=8,n.strokeRect(-52,-52,104,104),n.fillRect(-26,-26,52,52)});return new dt(i,bn(t,!0))}function k1(i){let e=j(i.joint.Head,0,.164,.139),t=j(e);e.name="ControlChip";let n=It(16760186,.62,.22),s=It(1774121,.5,.23),r=xn(16736694);L(t,0,0,0,.047,.047,.008,n,.003),L(t,0,0,.004,.044,.044,.008,s,.003),L(t,0,0,.008,.028,.028,.002,r),L(t,0,0,.009,.023,.023,.002,s),L(t,0,0,.01,.011,.011,.002,xn(16768498)).rotation.z=oe/4;for(let u=0;u<4;u++){let f=j(t);f.rotation.z=oe*u/2;for(let d=-2;d<=2;d++)L(f,d*.006,.024,.001,.003,.01,.003,n);L(f,.018,.018,.008,.002,.002,.001,r)}pt(t);let o=Zt(e,zS()),c=Rt(e,0,0,.006,16725656,.18,.14,0),l=j(e,0,0,.008),a=new Pt({color:16760803,transparent:!0,depthWrite:!1,blending:In});Je(l,0,0,0,.045,45e-5,a);for(let u=0;u<4;u++){let f=j(l);f.rotation.z=u*oe/2,L(f,0,.044,0,.0013,.014,.001,a),L(f,0,.038,0,.012,.001,.001,a)}let h=[0,1,2].map(u=>{let f=Je(e,0,0,0,.04,62e-5,a.clone());return u===1&&f.material.color.set(10289151),f});return e.traverse(u=>u.layers.set(1)),(u,f,d,p,x)=>{let g=u?.mode==="implant",m=Wc(u);if(e.visible=!x&&(g||f>0),!e.visible)return;let _=I(m,.04,.36),v=I(m,.41,.625);if(t.visible=g&&m<.64,t.visible){let T=1-_;t.position.set(0,(d?.015:.079)*T,.021+.096*T-.118*v),t.rotation.set((d?0:1.16)*T,0,oe*(.25+(d?0:.5*T))),t.scale.setScalar(Math.max(.001,I(m,0,.11)*(1-.48*v))),r.color.setRGB(1,.08+.7*_,.38+.48*_)}l.visible=g&&!x&&m<.72,l.visible&&(l.scale.setScalar(1.46-.46*_-.32*v),l.rotation.z=d?0:oe*.5*_,a.opacity=I(m,0,.11)*(1-I(m,.44,.71)));for(let[T,A]of h.entries()){let w=(m-.435-.057*T)/.28;A.visible=!x&&g&&!d&&w>0&&w<1,A.visible&&(A.position.z=.009+.034*w,A.scale.setScalar(.52+1.75*w),A.material.opacity=.85*Math.sin(oe*w)**2)}let y=x?0:g?I(m,.37,.585):f,b=d||!g?1:.88+.12*Math.sin(p*3.3);o.material.opacity=y*b,o.scale.setScalar(g?.52+.48*I(m,.43,.68)-.28*I(m,.79,.99):.72),c.material.opacity=g?y*b*(1-I(m,.8,1)):0}}var VS=["M-2 10H20L39 29H81L99 47","M-2 31H16L30 45H64L77 58H89","M-2 64H25L39 50H52","M-2 83H16L40 59H62L75 72H96"],B1='<svg viewBox="0 0 105 100" preserveAspectRatio="none" aria-hidden="true">'+VS.map(i=>'<path d="'+i+'"/><path class="spark" d="'+i+'"/>').join("")+[[99,47],[89,58],[52,50],[96,72]].map(([i,e])=>'<circle cx="'+i+'" cy="'+e+'" r="1.25"/>').join("")+"</svg>";function HS(){let i=[-2,-1,0,1,2].map((e,t)=>'<path style="--pin:'+t+'" d="M'+e*9+" -35v-12h"+e*4+"l"+e*6+' -13v-12"/><circle cx="'+e*19+'" cy="-72" r="2.1" style="--pin:'+t+'"/>').join("");return'<svg viewBox="-112 -112 224 224"><circle class="socketRing" r="92" pathLength="100"/><circle class="socketBand" r="98" pathLength="100"/><g class="socketBase"><rect x="-35" y="-35" width="70" height="70" rx="7" fill="#150d25cc"/>'+[0,90,180,270].map(e=>'<g transform="rotate('+e+')"><path class="bracket" d="M-25-45h-12l-8 8v12M-8-84h16l-8 5Z"/><g class="ports">'+i+"</g></g>").join("")+'<g class="die"><rect x="-29" y="-29" width="58" height="58" rx="4"/><rect x="-23" y="-23" width="46" height="46" rx="2" stroke="#ff86be"/><path d="M-20 0 0-20 20 0 0 20Z" fill="#e7429d"/><path class="junction" d="M-15 0Q-2-2 0-15Q2-2 15 0Q2 2 0 15Q-2 2-15 0Z"/></g></g></svg>'}function z1(i){let e=i("circuit"),t=i("chipStage"),n=t.lastElementChild;i("chipWings").innerHTML=B1+B1,i("chipSocket").innerHTML=HS();let s,r=1,o=0,c=0,l=0;return(a,h,u,f)=>{let d=a.chamber,p=!f&&d?.mode==="implant",x=Wc(d);a.chip=d?d.sec>=60.7:a.time>=kn;let g=!f&&a.chip&&a.chipMark;if((s!==a||g!==c)&&(r=s===a&&!f?0:1,o=l,c=g,s=a),r=f?1:Math.min(1,r+h/(u?.18:.85)),l=r===1?Number(c):o+(Number(c)-o)*I(r,0,1),a.chipLight=l,e.classList.toggle("installing",p),e.hidden=!p,t.hidden=!p,!e.hidden){e.style.opacity=I(x,0,.11)*(1-I(x,.88,1));{let m=x<.21?"\u540C\u6B65\u5B9A\u4F4D":x<.42?"\u82AF\u7247\u5C31\u4F4D":x<.61?"\u63A5\u901A\u89E6\u70B9":x<.77?"\u4FE1\u53F7\u56DE\u4F20":"\u63A5\u5165\u5B8C\u6210";n.textContent!==m&&(n.textContent=m);let _=I(x,.28,.61),v=I(x,.58,.86),y=I(x,0,.14)*(1-I(x,.8,1));e.style.setProperty("--showLink",y),e.style.setProperty("--rise",u?1:I(x,.07,.41)),e.style.setProperty("--spread",v),e.style.setProperty("--contact",_),e.style.setProperty("--surge",I(x,.5,.61)*(1-I(x,.61,.83))),e.style.setProperty("--progress",x)}}}}var ba=Math.PI/180,dr=(i,e,t)=>Math.max(e,Math.min(t,i)),pr=75*ba;function V1(i,e,t,n){if(i.centering=!1,i.third){e>=46?i.spin-=t:i.yaw-=t,i.pitch=dr(i.pitch-n,-1.27,1.07);return}let s=1-i.focus*.76;i.yaw=dr(i.yaw-t*s,-pr,pr),i.pitch=dr(i.pitch-n*s,-76*ba,61*ba)}function H1(i,e){if(i.third)return;let t=1-Math.exp(-e*(i.centering?5.2:32));i.headYaw=dr(i.headYaw+(i.yaw-i.headYaw)*t,-pr,pr),i.headPitch+=(i.pitch-i.headPitch)*t,i.centering&&Math.abs(i.headYaw)+Math.abs(i.headPitch)<.001&&(i.centering=!1),i.focus+=(i.inspect-i.focus)*(1-Math.exp(-e*7.5))}var Xu=(i,e)=>e.third?e.yaw:i.angle-Math.PI+e.headYaw;function G1(i,e,t,n,s,r){let o=Xu(i,e),c=Math.cos(o),l=Math.sin(o);if(!e.third&&!e.centering&&(Math.hypot(t,n)>.04||i.walk>.15)){let a=dr(e.headYaw*(1-Math.exp(-s*13)),-s*5.6,s*5.6);i.angle+=a,e.headYaw-=a,e.yaw=dr(e.yaw-a,-pr,pr)}i.move(t*c+n*l,n*c-t*l,s,r,!e.third)}function W1(i,e,t,n,s,r,o,c){let{time:l,real:a,chamber:h}=t,u=!!h||l>=46&&l<180,f=l<46,d=c?0:Math.sin(a*1.63),p=f&&!c?t.walk:0,x=c?0:so(l,t.hold),g=u?I(l,56,80)*(1-I(l,158,175)):0,m=h?I(h.sec,6,8)*(1-I(h.sec,65.87,67.6)):0,_=h?I(h.sec,68.23,70.07):0,v=t.imprint&&!h&&l>=154?1-I(l,154.4,159.5):0,y=Math.hypot(n.headYaw,n.headPitch),b=1-I(y,.024,.275),T=c?0:Math.max(_,v)*b,A=u?1:o,w=n.focus*A,S=Math.max(w*b,T),M=c?0:I(l,655.03,657.35)*(1-I(l,667.58,670.4))*b*(1-n.focus),C=M*I(l,659.42,661.04)*(1-I(l,661.71,663.23)),O=s-Math.PI+dr(n.headYaw,-pr,pr),B=u&&!c?Math.sin(Math.PI*I(l,46,47.64)):0,V=.018*B,X=h&&!c?I(h.sec,.53,1.99)-I(h.sec,2.04,4.08):0,F=h?I(h.sec,2.16,4.8)*(1-I(h.sec,7.41,8.42)):0,H=h&&!c?Math.sin(I(h.sec,7.73,8.48)*Math.PI):0,k=h&&!c?I(h.sec,7.19,8.47)*(1-I(h.sec,20.5,24)):0,$=c?0:I(l,173,177.6)-I(l,180.52,185.1),K=(I(l,730.7,733.41)-I(l,734.4,738.8))*b,se=dr(n.headPitch+(.385*X+.109*F+.026*H+.107*k+.157*K-.042*$)*b+(r-V)*(1-S)+(.0028*d+.002*p*Math.sin(t.phase*2))*(1-S)-.008*M+.058*C,-78*ba,58*ba);if(i.position.copy(e.eyeOffset),e.joint.Head.localToWorld(i.position),f&&t.walk>.001){i.position.y+=t.walk*(.051+.013*t.jog+.019*Math.cos(2*t.phase))-.005*p*Math.cos(2*t.phase);let ae=t.walk*.029*Math.sin(t.phase);i.position.x+=Math.cos(s)*ae,i.position.z-=Math.sin(s)*ae}i.position.y+=.0018*d+.012*x-.01*B;let Te=.016+.024*I(-se,.42,1.22),De=p*.007*Math.sin(t.phase);i.position.x+=Math.cos(O)*De-Math.sin(O)*Te,i.position.z-=Math.sin(O)*De+Math.cos(O)*Te,i.rotation.set(se,O,p*.004*Math.sin(t.phase)+.018*X-.014*H-.012*$,"YXZ");let ye=u?47-5*g-10*m:l>=911?53:l>=767?66:66-22*o;f&&t.boarding&&(ye-=7*I(t.boarding.sec,1.6,2.6)+12*I(t.boarding.sec,3.71,4.76)),ye+=8*X+8*F-3.5*H+$*10;let Ue=I(l,724,732.7)*(1-I(l,909,911));ye+=(Math.min(92,Math.max(65,Math.atan(1.42/i.aspect)*2/ba))-ye)*Ue,ye+=7*K,ye+=(28.6-ye)*M-7.6*C,ye+=Math.min(12,Math.max(0,(1-i.aspect)*21)),ye-=x*3.6;let J=h?.keepVisor||t.keepVisor?13.4:u?6.65:4.65,Z=Math.max(T,w*b);ye+=(J-ye)*Z,ye*=1-.56*n.focus*(1-A*b),i.fov=ye,i.near=.012}function X1(i,e){let t=un(1024,512,(x,g,m)=>{x.fillStyle="#180f22",Hs(x,50,36,g-100,312,e),x.font="bold 112px Consolas,monospace",x.textAlign="center",x.fillText("DLF \xB7 "+e,g/2,470)}),n=bn(t,!0),s={value:0},r={value:new ht},o={value:0},c={value:new D};n.side=Mn,n.polygonOffset=!0,n.polygonOffsetFactor=-1,n.polygonOffsetUnits=-1,n.onBeforeCompile=x=>{Object.assign(x.uniforms,{stripe:r,typeX:o,heat:c,showcase:s}),x.fragmentShader=`uniform float showcase; uniform vec4 stripe; uniform vec3 heat; uniform float typeX;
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
    `)};let l=Qg(i.joint.Costume,n,e),a=Array.from({length:49},(x,g)=>Array.from({length:5},(m,_)=>oo(l,g/48,_/4))),h=oo(l,.5,.49),u=oo(l,.37,.5),f=oo(l,.63,.5),d=oo(l,.5,.88),p=oo(l,.5,.12);return{subject:i,ink:l,points:a,mid:h,left:u,right:f,top:d,bottom:p,stripe:r,typeX:o,heat:c,showcase:s}}function q1(i,e,t,n){let s=X1(t,ds),r=X1(n,ro),o=j(i),c=j(o),l=xn(16726093),a=xn(12253945),h=j(c,1.52,0,-73);L(h,0,1.22,0,.335,2.44,.43,qe,.047),L(h,-.176,1.56,0,.058,1.61,.29,gn,.025);for(let de of[-1,1])L(h,-.179,1.56,.178*de,.019,1.56,.016,Ze);L(h,-.16,2.03,0,.45,.32,.42,ct,.054);for(let de=0;de<6;de++)L(h,-.11,1.74-de*.072,-.222,.071,.027,.009,de<2?Ze:gn);pt(c);let u=j(o);L(u,0,0,-.086,.115,.11,.171,ct,.018);for(let[de,Pe,U,he]of[[-.16,.072,.049,qe],[-.047,.066,.036,gn],[-.025,.043,.028,yt],[-.009,.035,.016,qe],[-.001,.022,.006,l]])Ae(u,0,0,de,Pe,U,he,28).rotation.x=oe/2;Je(u,0,0,.003,.028,.002,a);for(let de of[-1,1])L(u,de*.058,0,-.085,.007,.018,.09,l);let f=Ae(o,0,0,0,.047,1,It(8556964,.73,.25)),d=Ae(o,0,0,0,.081,1,ct),p=28e-5,x=79e-5,g=Ae(o,0,0,0,p,1,xn(16733284),10),m=Ae(o,0,0,0,x,1,new Pt({color:16717113,transparent:!0,opacity:.46,depthWrite:!1}),10),_=Rt(o,0,0,0,16720185,.016,.012,.9),v=Rt(o,0,0,0,16777180,.0042,.0042,1),y=Rt(o,0,0,0,16743236,.021,.0014,.86),b=Rt(u,0,0,.008,16718650,.085,.078,.82),T=Zt(o,new Bi(16720194,0,.082,1.4)),A=new D(0,1,0),w=new D;function S(de,Pe,U){w.subVectors(U,Pe),de.position.lerpVectors(Pe,U,.5),de.scale.y=w.length(),de.quaternion.setFromUnitVectors(A,w.normalize())}let M=new Vt(18,2,.007,.28);M.layers.set(2);for(let de of[g,m,_,v,y,T,u])de.traverse(Pe=>Pe.layers.enable(2));let C=j(o);L(C,0,0,-.042,1.74,1.077,.078,qe,.04),L(C,0,0,-.011,1.677,1.017,.031,ct,.021);let O=Ot(C,0,.024,.009,1.59,.795,594721),B=L(C,-.738,-.443,.012,.047,.022,.012,Ze),V=Ht(C,0,-.437,.018,.574,"DLF  /  9574   \xB7   LASER","","#afecff",null,66),X=Ht(C,0,-.437,.018,.574,"DLF  /  9574   \xB7   PASS","","#99ffe1",null,65);for(let de of[-1,1])L(C,de*.753,1.57,-.084,.05,2.31,.066,gn),L(C,de*.839,0,.01,.012,.638,.009,Ze);pt(C);let F=j(C,0,.024,.019),H=j(F);for(let de of[-1,1])for(let Pe of[-1,1])L(H,.432*de,.267*Pe,0,.065,.005,.001,a),L(H,.463*de,.238*Pe,0,.004,.061,.001,a);L(F,0,-.371,0,1.47,.01,.001,ct);let k=L(F,0,-.371,.002,1,.01,.001,Ze),$=L(F,0,0,0,.006,.492,.001,fi);Rt($,0,0,.001,6225870,9,1.1,.46);let K=new D(1.33,2.03,-73),se=new D,Te=new D,De=new D,ye=new D,Ue=new D,J=new D,Z=new D,ae=new D,ge=new D,ue=null;return function(Pe,U,he){let le=Eu(Pe.time),ie=U&&le>=682&&le<729,re=ie?le:Pe.time,be=ie?I(Pe.time,649,654):U?wu(Pe):1,{subject:Se,points:Ce,mid:at,left:Qe,right:N,top:E,bottom:Y,stripe:ne,typeX:G,heat:Q}=ie?r:s;if(s.ink.visible=!U||wu(Pe)>.035,r.ink.visible=U&&le>=699.94&&(!ie||be>.035),ie?s.heat.value.z=0:r.ink.visible&&(r.typeX.value=1,r.heat.value.z=0),s.showcase.value=U?0:1,be===1&&(G.value=1),ie&&(he=!0),o.visible=U&&re>=682&&re<729,!o.visible){Q.value.z=0;return}let fe=I(re,695,698.8)*(1-I(re,703.25,705.23)),Me=fe>.001,Ie=$g(be,ie),Fe=ie?be>0&&be<1:Pe.laserOn&&Pe.waiting?.[1]==="mark";ne.value.set(Ie.left,Ie.right,Ie.v,Ie.down?1:-1),G.value=be===1?1:Ie.text>0?Ie.u:0,Q.value.set(Ie.u,Ie.v,Fe?.97:0),Se.model.updateMatrixWorld(!0),at(se),De.subVectors(N(Z),Qe(ae)).normalize(),ye.subVectors(E(Z),Y(ae)).normalize(),Te.crossVectors(De,ye).normalize(),ye.crossVectors(Te,De).normalize();let xe=Ie.u*48,pe=Ie.v*4,me=Math.floor(xe),Oe=Math.floor(pe);Ue.lerpVectors(Ce[me][Oe](Z),Ce[me+1][Oe](ae),xe-me),ge.lerpVectors(Ce[me][Oe+1](Z),Ce[me+1][Oe+1](ae),xe-me),Ue.lerp(ge,pe-Oe).addScaledVector(Te,6e-4);let Le=I(be,0,.052)*(1-I(re,700,700.56));u.position.copy(se).addScaledVector(Te,.327-.083*Le).addScaledVector(De,-.122+.052*(Ie.u-.5)).addScaledVector(ye,.048+.02*(Ie.v-.5)),u.position.lerp(J.set(1.077,2.03,-73),1-fe*(1-I(re,700.32,702.13))),u.lookAt(Me?Ue:Z.set(0,2.03,-73)),J.set(0,0,-.177),u.localToWorld(J),S(f,K,J),S(d,K,Z.lerpVectors(K,J,.42)),g.visible=m.visible=_.visible=v.visible=y.visible=Fe;let Be=Ie.draw?1:.22;if(T.intensity=Fe?.0035*Be:0,b.material.opacity=Fe?.72+.2*Be:.22,Fe&&(S(g,u.position,Ue),S(m,u.position,Ue),g.scale.x=g.scale.z=p*(he?5.7:1),m.scale.x=m.scale.z=x*(he?5.2:1),_.scale.setScalar(he?.058:.014),v.scale.setScalar(he?.012:.0042),_.position.copy(Ue),v.position.copy(Ue),y.position.copy(Ue),T.position.copy(Ue).addScaledVector(Te,.008),_.material.opacity=(.84+.15*Math.sin(Pe.real*41))*Be,y.material.opacity=v.material.opacity=Be,g.material.color.set(Ie.draw?16735328:9121851),m.material.opacity=.39*Be),C.visible=Me&&!he,!C.visible)return;let z=I(re,703.25,705.23);if(C.position.set(1.79*z,1.886+2.15*(1-I(re,695,698.8))+.218*z,-74.56+.499*z),C.rotation.set(-.072,-z*1.33,0),B.material=be>=1?fi:Fe?l:Ze,k.material=B.material,k.scale.x=1.47*be,k.position.x=.735*(be-1),H.scale.setScalar(1.24-.24*fe+.045*Math.sin(be*oe)),$.visible=re>700.04&&re<701.27,$.position.x=.441-.882*I(re,700.04,701.27),V.visible=be<1,X.visible=!V.visible,!ue){let Ne=navigator.maxTouchPoints?640:960;ue=new Zn(Ne,Ne/2,{samples:navigator.maxTouchPoints?0:2}),O.material=bn(ue.texture),O.material.side=Mn}M.position.copy(se).addScaledVector(Te,.124-.008*Math.sin(be*oe)).addScaledVector(ye,.004),M.up.copy(ye),M.lookAt(se);let Ee=e.getRenderTarget();e.setRenderTarget(ue),e.render(i,M),e.setRenderTarget(Ee)}}function nl(i,e){let t=e[0].world.clone().invert(),n=[],s=pg(e.map(({world:u,width:f,height:d,oval:p})=>{let x=p?new oc(1,96).scale(f/2,d/2,1):new li(f,d);return x.computeBoundingBox(),n.push(x.boundingBox.clone().applyMatrix4(u)),x.applyMatrix4(new ot().multiplyMatrices(t,u))})),r=navigator.maxTouchPoints>0,o=new Fc(s,{color:12238273,clipBias:.001,textureWidth:r?1024:1664,textureHeight:r?800:1080,multisample:r?0:2});o.getRenderTarget().texture.type=hi,o.matrixAutoUpdate=!1,o.matrix.copy(e[0].world);let c=o.onBeforeRender,l=new Vt;o.onBeforeRender=function(u,f,d){if(!d.view?.offsetX)return c.call(this,u,f,d);l.matrixWorld.copy(d.matrixWorld),l.far=d.far,l.projectionMatrix.copy(d.projectionMatrix),l.projectionMatrix.elements[8]*=-1,c.call(this,u,f,l)},o.camera.layers.enable(1),o.camera.layers.enable(2),o.camera.layers.enable(4),o.layers.set(3),i.add(o);let a=new nr,h=new ot;return(u,f,d=0,p=0)=>{if(!f){o.visible=!1;return}(o.matrix.elements[14]!==e[0].world.elements[14]+d||o.matrix.elements[13]!==e[0].world.elements[13]+p)&&(o.matrix.elements[14]=e[0].world.elements[14]+d,o.matrix.elements[13]=e[0].world.elements[13]+p,o.matrixWorldNeedsUpdate=!0),a.setFromProjectionMatrix(h.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse)),o.visible=d!==0||p!==0||n.some(x=>a.intersectsBox(x))}}async function Y1(i,e,t,n=async()=>{}){let s=new au({canvas:i,antialias:!0,powerPreference:"high-performance",alpha:!1});s.outputColorSpace=Xt;let r=new Dr,o=new Vt(55,1,.024,48),c=Wg(s,r);r.background=new We(1188142),r.fog=new Qa(1056305,.051),await n(33,"\u6B63\u5728\u88C5\u914D\u4EBA\u5076");let l=await mp(e),a=pu(l);await n(55,"\u6B63\u5728\u8FDE\u63A5\u751F\u4EA7\u7EBF"),r.add(a.model);let h=[],u=[],f=m1(r,h),d=g1(r),p=a1(r,u,l),x=q1(r,s,a,p.lead),g=f1(a),m=[],_=j(r);ao(_,m,0,1.68,-74.5,0,2.65,2.41);let v=nl(r,m),y=j(r,0,.578,-73),b=j(r,0,0,-74.51);Ae(y,0,-.074,0,.526,.142,qe,64),Je(y,0,.001,0,.495,.008,Ze,!0),Je(y,0,-.007,0,.522,.012,Ke,!0);for(let G=0;G<48;G++){let Q=j(y,0,0,0,G*oe/24);L(Q,0,.001,.456,.009,.003,G%6?.022:.049,G%6?Ke:nt)}pt(y);for(let G of[-1,1])L(b,G*1.441,2.556,0,.084,4.17,.1,qe,.016),L(b,G*1.441,2.65,.054,.018,3.82,.018,Ze),L(_,G*1.442,1.672,-74.51,.124,1.355,.17,Ke,.018),L(_,G*1.442,1.672,-74.419,.029,.576,.019,nt);let T=L(_,0,1.72,-74.472,2.636,.008,.006,Ze),A={turn:0,height:.88,angle:-.19,field:41,dist:2.56,orbitFov:47,offset:0},w=new D,S=new Vt,M=new _e(1,1),C,O=nl(r,h),B=nl(r,u),V=[];await n(78,"\u6B63\u5728\u6821\u51C6\u76EE\u955C");let X=O1(r,await mp(t),a,V),F=k1(a),H=nl(r,V);o.layers.enable(3),a.joint.Portrait.layers.set(1),a.joint.Lily.layers.set(1),a.joint.Costume.layers.set(2),a.joint.Silk.layers.set(2);let{storage:k,frame:$,exit:K,update:se}=x1(r),Te=_1(r),De=nl(r,[Te.mirror]),ye=us(r,0,.023,0),Ue=["L","R"].map(G=>({ankle:a.joint["Foot"+G],mesh:us(r,0,.018,0,.33,.466)})),J=j(r),Z=Je(J,0,0,0,.562,.007,Ze),ae=Rt(J,.26,.307,.11,Ei,1.64,1.21,.35);Rt(J,-.35,.12,.01,61149,1.8,1.52,.42);let ge=Qt(J,.23,.087,1.91,16763346,1.72,3.5),ue=new D,de=matchMedia("(prefers-reduced-motion: reduce)"),Pe=0,U=0,he=0,le;function ie(){let G=i.clientWidth||innerWidth,Q=i.clientHeight||innerHeight,fe=Math.min(devicePixelRatio,1.6,Math.sqrt((navigator.maxTouchPoints?105e4:23e5)/(G*Q)));G===Pe&&Q===U&&he===fe||(Pe=G,U=Q,he=fe,s.setPixelRatio(fe),s.setSize(Pe,U,!1),o.aspect=Pe/U,o.updateProjectionMatrix())}let re=r.background;function be(G,Q,fe,Me){ie();let Ie=Q==="playing"&&G.boarding?el(G.boarding):null;if(!fe.third&&G.chamber&&Q==="playing"){let xe=G.chamber.sec,pe=1-I(xe,3.9,5.96)*(1-I(xe,69.76,71.61));fe={...fe,headYaw:fe.headYaw*pe,headPitch:fe.headPitch*pe,focus:fe.focus*pe}}if(!Ie?.join){ne(G,Q,fe,Me,Ie);return}let Fe=Math.round(U*(1-Ie.join));s.setScissorTest(!0);try{Fe>0&&(s.setScissor(0,0,Pe,Fe),ne(G,Q,fe,Me,Ie)),s.setScissor(0,Fe,Pe,U-Fe),ne({...G,time:46},Q,fe,Me,Ie)}finally{s.setScissorTest(!1),s.setScissor(0,0,Pe,U)}}let Se=wg(a.joint),Ce=0,at=0,Qe,N=0,E=0,Y=1;function ne(G,Q,fe,Me,Ie){let Fe=Q==="finale"?G.coda:0,xe=Fe&&!de.matches?I(Fe,0,1.76):0;if(xe){let ut=1-xe;fe={...fe,headYaw:fe.headYaw*ut,headPitch:fe.headPitch*ut,pitch:fe.pitch*ut,spin:co(fe.spin)*ut,zoom:1+(fe.zoom-1)*ut,focus:fe.focus*ut}}let pe=Q==="menu"||Q==="select",me=pe?310:G.time,Oe=G.real,Le=Xi(me),Be=!pe&&G.chamber,z=!pe&&G.waiting?.[1]==="fitting",Ee=!pe&&G.waiting?.[1]==="pose",Ne=de.matches||Qe!==G?1:1-Math.exp(-Me*8);Ce+=(Number(Ee)-Ce)*Ne,at+=(+!!G.faceView-at)*Ne,z&&!fe.third&&(fe={...fe,third:!1,headPitch:0,headYaw:0,focus:0}),o.view?.enabled&&o.clearViewOffset();let ke=I(me,703.25,707)*(1-I(me,707.12,709.92)),we=I(me,704.18,706.45)*(1-I(me,707.6,710));_.visible=we>0&&!fe.third,b.visible=we>0,_.position.y=3.51*(1-we),T.visible=me>=706.1&&me<707,T.position.y=2.84-2.32*I(me,706.1,707),y.visible=ke>0,y.position.y=.578-.41*(1-ke);let ce=!pe&&me<46,Ye=ce,tt=pe||me>=265&&me<767,vt=!pe&&yu(me),wt=!pe&&!!(Be?.keepVisor||G.keepVisor)&&!(Ce*at>.42),fn=me>=767&&me<911,on=me>=911;f.root.visible=Ye,d.root.visible=Le===2,p.root.visible=tt,Te.hall.visible=on,k.visible=fn,J.visible=pe;let xi=0,ln=0,vn=0,Sn=oe;tt&&(vn=p.update(me,Oe,G,pe),ln=.58),Ye&&(f.update(me,Oe,Ie),vn=G.z,xi=G.x,Sn=G.angle),Le===2&&d.update(me,Oe),fn&&se(me,Oe,!fe.third),fn&&(Sn=oe-.51*I(me,899,902)-Math.max(-.58,Math.min(.58,G.spin)),ln=.13+G.lift,$.rotation.y=Sn-oe,$.position.y=ln,$.visible=!0),on&&(Sn=oe,vn=1.16,ln=.18,Te.update(me,Oe,fe.third,G.returning,Fe,de.matches));let Xn=fe.third,$i=!pe&&!Xn,Ys=ce?-.164:vt?-.113:-.056,Qi=0;Ie&&(Ys=-.164+.051*Ie.sit),tt&&!pe&&(Qi=Au(me),Sn=oe+Qi,p.turn(Sn),Ys-=.072*Math.abs(Math.sin(Qi))),fn&&(Ys-=.18*I(me,899,903)),on&&(Ys=-.148-.067*I(me,915,919));let qn=Iu(me);if(Ie&&(qn.sit=Ie.sit),vt&&(qn.sit=1-I(me,175.24,178.44),vn=-du(qn.sit)),pe)le??=Gg(),a.fx.imprint.value=le(Me),ln=.729,Sn=.37+Math.sin(Oe*.33)*.053,Object.assign(qn,{look:-.39,pitch:.022,wind:.15+.068*Math.sin(Oe),gesture:0});else{le=null;let ut=a.fx.imprint;Be?ut.value=I(Be.sec,66.19,66.74):((E!==Number(G.neon)||Qe!==G)&&(E=Number(G.neon),N=ut.value,Y=Qe!==G?1:0),Y=Math.min(1,Y+Me/(de.matches?.18:.78)),ut.value=Y===1?E:N+(E-N)*I(Y,0,1)),Object.assign(qn,{look:$i?fe.headYaw*.75*(1-qn.freeze):0,pitch:-($i?fe.headPitch*.61:fe.pitch*.24)*(1-qn.freeze),gesture:me>=315?G.pose:0,phase:G.phase,walk:ce?G.walk:0,jog:G.jog,stepLength:G.stepLength,lateral:G.dirX*Math.cos(Sn)-G.dirZ*Math.sin(Sn),forward:G.dirX*Math.sin(Sn)+G.dirZ*Math.cos(Sn)})}a.model.position.set(xi,ln,vn),a.model.rotation.y=Sn,qn.inhale=so(me,G.hold),a.pose(Oe,qn),a.expression(!pe&&me>=326?G.expression:0,Qe===G&&!de.matches?Me:null),Fe&&a.fx.blink.value.lerp(M,I(Fe,2.75,3.54)),Se(qn.gesture,Qe===G&&!de.matches?Me:null),Qe=pe?null:G,pe&&(a.joint.ArmL.rotation.y+=.39,a.joint.ArmL.rotation.x-=.086),g(G.kit,me,Oe,de.matches,fe.third),X(Be,Oe,fe.third,me,qn.inhale,de.matches,wt,G.reflectedLine,me>=707&&G.visorOpen),F(Be,!pe&&G.chipLight||0,de.matches,Oe,fe.third),o.layers.disable(1),o.layers.enable(2),o.layers.disable(4),$i||o.layers.enable(1),(!$i||Be&&xa(Be.sec,wt)<.86)&&o.layers.enable(4),ye.visible=ce||Le===2,ye.position.set(xi,.02,vn),ye.material.opacity=ce?.54:.88;for(let{ankle:ut,mesh:Bt}of Ue)Bt.visible=ce||vt,Bt.visible&&(ue.set(0,0,.051),ut.localToWorld(ue),Bt.position.set(ue.x,.019,ue.z),Bt.rotation.set(-oe*.5,Sn,0,"YXZ"),Bt.material.opacity=.91-.73*I(ue.y,.132,.234));re.set(on?4404281:fn?131333:1253167),r.fog.color.set(pe?1385272:on?2628930:fn?131332:1320764),r.fog.density=pe?.107:fn?.152:Ye?.055:on?.026:.044;let yr=fn?.315+.12*I(me,890,902):Le===2?.49:pe?.79:on?.31+.43*I(me,911,913)-.68*I(Fe,2.4,4.5):1;if(r.environmentIntensity=yr*.84,r.children[0].intensity=.83*yr,c.key.intensity=1.5*yr,c.rim.intensity=(pe?2.5:1.24)*yr,o.near=.024,pe){let ut=o.aspect<.88,Bt=ut?2.18:1.79;J.position.set(.013,ln+1.255,vn-.34),Z.rotation.y=.11,ae.material.opacity=.34+.06*Math.cos(Oe),o.position.set(.13+Math.sin(Oe*.26)*.027,ln+1.298,vn+Bt);let tn=ut?-.062:Math.max(-.69,-.225*o.aspect);o.lookAt(tn,ln+(ut?.997:1.202),vn),o.fov=ut?39:34}else if(Xn){let ut=vt?I(me,78,87)-I(me,148,158):0,Bt=I(me,695,699)*(1-I(me,705,710)),tn=Ie?.sit||0,wn=(vt?1.85-.683*ut:ce?2.84-.99*tn:on?2.94:fn?2.84:Le===2?2.14:2.666+.66*I(me,724,732)-1.13*Bt)*fe.zoom,xs=ce?fe.yaw:oe+fe.spin-.53*Bt-(.78-.408*I(me,731,735))*(I(me,720,727)-I(me,745,751))+Qi*(tt?Le===5?1.39:.8:0)+(vt?.19+.49*(1-I(me,86,92))+.167*Math.cos(Oe*.34):0),Yn=Math.min(1.36,Math.max(-.52,(ce?.181+.005*tn:on?.117:.186)-fe.pitch));if(ue.set(xi,ln+(vt?.863+.149*ut+.18*I(me,175,179):Le===2?.873:ce?1.021-.158*tn:.946),vn),ue.x+=.214*Bt,ue.y+=.216*Bt+.505*(I(me,728,732)-I(me,734,738)),o.position.set(xi+Math.sin(xs)*wn*Math.cos(Yn),ue.y+Math.sin(Yn)*wn,vn+Math.cos(xs)*wn*Math.cos(Yn)),Ye&&(o.position.z=Math.min(4.95,Math.max(-3.449,o.position.z)),o.position.x=Math.max(-4.43,Math.min(4.43,o.position.x))),tt&&(o.position.x=Math.min(2.18,o.position.x),Le===5&&Math.abs(o.position.z+38.92)<1.44&&(o.position.x=Math.min(1.494,o.position.x))),Ye&&o.position.z<.32&&(Math.abs(xi)>1.17?o.position.z=.32:o.position.x=Math.max(-1.19,Math.min(1.19,o.position.x))),Le===2&&o.position.clampLength(0,2.62),Ie)o.position.z=Math.max((ce?ps:0)-1.405,o.position.z),o.position.x=ia.clamp(o.position.x,-1.132,1.132);else if(vt){o.position.z=Math.max(-1.405,o.position.z);let P=1.132+2*I(me,46,48);o.position.x=ia.clamp(o.position.x,-P,P)}o.position.y=Math.max(.25,Math.min(Ye?2.59:4.264,o.position.y)),o.lookAt(ue),o.fov=vt?47-11*ut:ce?57-10*tn:47+10*I(me,724,734)*(1-I(me,754,764)),Ye&&Ie&&(o.fov+=9*I(G.boarding.sec,.68,1.4)*(1-I(G.boarding.sec,2.48,4.68)))}else{let ut=tt&&Le!==7?Math.abs(Math.sin(Qi)):0;if(W1(o,a,G,fe,Sn,Ys,ut,de.matches),Be&&!de.matches){let Bt=I(Be.sec,9,14.5)*(1-I(Be.sec,20.5,24.5));o.fov-=Bt*5.5}if(Be&&Be.sec>=24.5){let Bt=I(Be.sec,24.5,27.1)*(1-I(Be.sec,65.79,67.37)),tn=36+Be.slot*5,wn=Be.mode==="reject"?I(Be.age,0,.8)*(1-I(Be.age,Be.span-.72,Be.span)):Be.mode==="reply"?I(Be.sec,tn,tn+.48)*(1-I(Be.sec,tn+2.86,tn+3.74)):Be.mode==="end"?I(Be.sec,60.8,61.6)*(1-I(Be.sec,62.45,63.8)):0;o.fov+=(14.3-3.3*wn-o.fov)*Bt,o.rotation.x+=(-.051+.013*wn-o.rotation.x)*Bt;let xs=Wu(Be);if(xs){let{time:Yn,level:P,exit:W}=xs,ee=I(Yn,0,1.7)*(1-W),te=de.matches?0:Math.sin(Yn*(.75+.22*P));o.fov+=(32+1.7*P+te*(.5+.3*P)-o.fov)*ee,o.rotation.x+=.025*ee}if(Be.mode==="implant"){let Yn=Wc(Be),P=I(Yn,0,.28)*(1-I(Yn,.78,1));o.rotation.x+=.052*P,de.matches||(o.fov-=2.4*P-1.48*Math.sin(oe*I(Yn,.47,.71)))}}}if(Xn&&!pe&&ei(Be)&&(o.fov=o.aspect<1?58:48,o.setViewOffset(Pe,U,Pe<U?0:-Pe*.19,Pe<U?U*.225:0,Pe,U)),Xn&&!pe&&o.aspect<.85&&(o.fov+=11),Ce>.001&&tt&&!pe){let ut=Pe<U,Bt=at,tn=Ce;if(Xn){let wn=.512*Bt*tn;o.position.y+=wn,ue.y+=wn,o.lookAt(ue),o.fov+=((ut?26:12)-o.fov)*Bt*tn}else{let wn=1-I(Math.hypot(fe.headYaw,fe.headPitch),.045,.24);o.fov+=((ut?41-27*Bt:25-18*Bt)-o.fov)*tn*wn,o.rotation.x+=(-.131+.129*Bt-o.rotation.x)*tn*wn}o.setViewOffset(Pe,U,ut?0:.111*Pe*tn,ut?U*.101*tn:0,Pe,U)}if(ke){let ut=Pe<U,Bt=G.kitFrame||(G.kitClose?1:0),tn=[[.9,ut?-.223:-.204,ut?80:44,2.71,48,0],[1.456,-.006,ut?32:17.1,1.07,39,0],[1.316,-.047,ut?17:9.7,.85,30,0],[.96,-.164,ut?43:23,1.87,39,.147]][Bt],wn=de.matches||G!==C?1:1-Math.exp(-Me*9.2),[xs,Yn,P,W,ee,te]=tn;for(let[Ge,$e]of Object.entries({height:xs,angle:Yn,field:P,dist:W,orbitFov:ee,offset:te}))A[Ge]+=($e-A[Ge])*wn;A.turn+=co((G.kitAngle||0)-A.turn)*wn,C=G;let q=co(A.turn)*ke;a.model.rotation.y+=q,y.rotation.y=q;let Re=ut?0:Pe*.181,Ve=ut?U*.22:0;if(Xn){let Ge=oe+fe.spin*(1-ke),$e=.046-fe.pitch,st=A.dist*fe.zoom;ue.set(xi,ln+A.height,vn),w.set(xi+Math.sin(Ge)*st*Math.cos($e),ue.y+Math.sin($e)*st,vn+Math.cos(Ge)*st*Math.cos($e)),S.position.copy(w),S.lookAt(ue),o.position.lerp(w,ke),o.quaternion.slerp(S.quaternion,ke),o.fov+=(A.orbitFov*(ut?1.74:1)-o.fov)*ke}else o.rotation.x+=(A.angle-o.rotation.x)*ke,o.rotation.y*=1-ke,o.fov+=(A.field-o.fov)*ke,z&&o.layers.disable(2);let je=A.offset/(2*Math.tan(o.fov*oe/360)*(Xn?A.dist:3.09));o.setViewOffset(Pe,U,(Re+(Xn?1:-1)*U*je)*ke,Ve*ke,Pe,U)}else C=null;if(xe){let ut=I(Fe,.15,3.38);Xn?(ue.set(xi,ln+1.39,vn),S.position.copy(o.position),S.lookAt(ue),o.quaternion.slerp(S.quaternion,ut)):o.rotation.x+=(-.037-o.rotation.x)*ut,o.fov+=((Xn?17:14)/Math.min(1,Math.max(.55,o.aspect))-o.fov)*ut}o.updateProjectionMatrix(),o.updateMatrixWorld(),O(o,Ye,Ie?.sit*Ou||0),H(o,vt),v(o,_.visible,0,_.position.y),B(o,tt&&!pe),De(o,on&&$i),x(G,!pe,Xn),s.render(r,o)}return{draw:be,renderer:s,cam:o,hero:a,exit:K}}var Up={paper:[.17,.94,1.65,.21],stamp:[1.938,2.44,1.48,0],lower:[3.403,5.69,3.75,.26],magnet:[6.04,6.66,1.42,0],carriage:[7.926,11.076,3.04,.34],stop:[11.08,11.59,1.52,0],probe:[12.944,14.24,3.95,.34],sweep:[16.855,19.55,2.14,-.46],pass:[19.916,20.61,2.7,0],stars:[21.9,25.477,5.32,.66],ticket:[25.731,26.73,1.52,.08]};var qu={step:[.89,1.34],step2:[1.94,2.44],button:[4.41,5.18],latch:[6.862,7.53],press:[8,11.2],laser:[12,15.54],mist:[16,18.4],water:[20,23.96],fan:[24.11,26.91],pack:[28,30.9],seal:[30.81,31.99],equip:[0,2.36],bell:[3,5.94],power:[6,8.99],pearl:[16.02,16.82],burst:[18.04,19.47]};function po(i,e,t,n=0,s=.71){let r=i.createBiquadFilter();return r.type=e,r.frequency.value=t,r.Q.value=s,r.gain.value=n,r}function K1(i,e,t,n,s,r){let o=i.createDynamicsCompressor();for(let[c,l]of Object.entries({threshold:e,knee:t,ratio:n,attack:s,release:r}))o[c].value=l;return o}var Yu=class{constructor(e,t){this.bank=e,this.pref=t,this.speech=new Audio,this.transients=new Set,this.epoch=0,this.line=""}start(){if(!this.ctx){let e=this.ctx=new AudioContext,t=K1(e,-5,5,8,.003,.14),n=e.createGain(),s=e.createWaveShaper();n.gain.value=.39,s.curve=Float32Array.from({length:4097},(f,d)=>{let p=d/1024-2,x=Math.abs(p);return x<=.64?p:Math.sign(p)*(.64+.19*Math.tanh((x-.64)/.19))}),s.oversample="2x",t.connect(n).connect(s).connect(e.destination),this.voice=e.createGain(),this.voice.connect(t),this.dialog=e.createGain();let r=e.createGain();r.gain.value=1.19,this.near=e.createStereoPanner(),this.dialog.connect(this.near).connect(po(e,"highpass",78)).connect(po(e,"peaking",285,-1.25,.9)).connect(po(e,"peaking",2650,1.55,.76)).connect(K1(e,-15,9,2,.008,.15)).connect(r).connect(this.voice);let o=this.reflections=e.createGain();o.gain.value=0;let c=e.createConvolver(),l=e.createBuffer(2,Math.floor(e.sampleRate*1.36),e.sampleRate),a=9574;for(let f=0;f<2;f++){let d=l.getChannelData(f);for(let p=0;p<d.length;p++){a=Math.imul(1664525,a)+1013904223|0;let x=p/e.sampleRate-.032;d[p]=x>0?a/2147483648*Math.exp(-4.6*x)*Math.min(1,95*x):0}}c.buffer=l,this.whispers=new Gu(e,this.voice,this.bank,l);let h=e.createGain();h.gain.value=.29;let u=this.dialog.connect(o).connect(po(e,"highpass",255)).connect(po(e,"lowpass",5900));u.connect(c).connect(h).connect(this.voice);for(let[f,d,p]of[[.152,.21,-.55],[.291,.148,.63],[.48,.078,-.29]]){let x=e.createDelay(),g=e.createGain(),m=e.createStereoPanner();x.delayTime.value=f,g.gain.value=d,m.pan.value=p,u.connect(x).connect(g).connect(m).connect(this.voice)}e.createMediaElementSource&&(this.foreground=e.createMediaElementSource(this.speech),this.foreground.connect(this.dialog)),this.mix=e.createGain(),this.duck=e.createGain(),this.mix.connect(this.duck).connect(t),this.air=e.createGain(),this.air.gain.value=0,this.wind=po(e,"lowpass",1600),this.air.connect(po(e,"highpass",190)).connect(this.wind).connect(this.mix),this.room=e.createStereoPanner(),this.room.connect(this.mix),this.motor=e.createGain(),this.motor.gain.value=0,this.motor.connect(this.room),this.pool=e.createGain(),this.pool.gain.value=0,this.pool.connect(this.mix),this.ready=Promise.all(["foley","belt","gear","bath","cues"].map(async f=>{this[f]=await e.decodeAudioData(Vc(this.bank[f]))})).then(()=>{let f=e.createBufferSource();f.buffer=this.belt,f.loop=!0,f.loopStart=.5,f.loopEnd=17.5,f.connect(this.motor),f.start();let d=e.createBufferSource();d.buffer=this.bath,d.loop=!0,d.loopStart=.88,d.loopEnd=15.55,d.connect(this.pool),d.start(0,.88)})}this.ctx.resume(),this.level()}level(){let{mute:e,voiceVolume:t,effectVolume:n}=this.pref;this.speech.volume=this.foreground?1:e?0:t*.01,this.ctx&&(this.voice.gain.setTargetAtTime(e?0:t*.01,this.ctx.currentTime,.012),this.mix.gain.setTargetAtTime(e?0:n*.01,this.ctx.currentTime,.012),this.ducking=null)}balance(){let e=!this.pref.mute&&this.pref.voiceVolume>0&&!this.speech.paused;e!==this.ducking&&(this.ducking=e,this.duck.gain.setTargetAtTime(e?.53:1,this.ctx.currentTime,e?.052:.32))}face(e){if(!this.room)return;let t=.62*Math.sin(e);Math.abs(t-(this.lastPan||0))<.004||(this.lastPan=t,this.room.pan.setTargetAtTime(t,this.ctx.currentTime,.067))}stop(){this.speech.pause(),this.ctx&&this.ctx.suspend()}reset(){this.whispers?.reset(),this.marking(!1),this.skipped="",this.inhaling=null,this.speech.pause(),this.line="",this.epoch++;for(let e of this.transients)e.stop();this.transients.clear(),this.pool&&(this.pool.gain.cancelScheduledValues(this.ctx.currentTime),this.pool.gain.setValueAtTime(0,this.ctx.currentTime))}mixCue(e){let t=this.ctx.currentTime,n=/^cv(R[123]|Oath)/.test(e),s=/^(?:face\d|pose\d|cvHint|cvRegret)/.test(e),r=/[1357b]$/.test(e)?1:-1,o=this.near.pan;o.cancelScheduledValues(t),o.setValueAtTime(s?.29*r:0,t),s&&o.linearRampToValueAtTime(-.09*r,t+this.bank.voices[e].duration),this.reflections.gain.setValueAtTime(n?1:0,t),this.dialog.gain.setValueAtTime((this.bank.voices[e].gain||1)*(n?.93:1),t)}cue(e,t=1,n=0){let s=this.bank.voices[e];this.skipped="",!(!s||!this.ctx||this.pref.mute)&&(this.speech.pause(),this.mixCue(e),this.speech.src="data:audio/"+s.mime+";base64,"+s.data,n>0&&(this.speech.currentTime=n),this.speech.playbackRate=Math.min(2,Math.max(1,t)),this.speech.preservesPitch=!0,this.speech.play().catch(()=>{}),this.line=String(e))}remaining(e){return!e||this.pref.mute||this.line!==e||this.speech.paused||this.speech.ended?0:Math.max(.01,((this.speech.duration||this.bank.voices[e].duration)-this.speech.currentTime)/this.speech.playbackRate)}resumeLine(){this.line&&!this.speech.ended&&this.speech.play().catch(()=>{})}skipLine(e){this.skipped=e,this.speech.pause(),this.line="",this.balance()}dimMachines(){if(!this.motor)return;let e=this.ctx.currentTime;for(let t of[this.motor,this.pool,this.air])t.gain.setTargetAtTime(0,e,.32)}source(e,t,n,s,r,o,c){let l=this.ctx,a=l.createBufferSource(),h=l.createGain(),u=l.createStereoPanner();return a.buffer=this[e],u.pan.setValueAtTime(t,r),u.pan.linearRampToValueAtTime(n,r+s),a.connect(h).connect(u).connect(c),h.gain.setValueAtTime(0,r),h.gain.linearRampToValueAtTime(o,r+.009),h.gain.setValueAtTime(o,r+s*.78),h.gain.linearRampToValueAtTime(0,r+s),this.transients.add(a),a.onended=()=>{this.transients.delete(a),a.disconnect(),h.disconnect(),u.disconnect()},a}afterDecode(e){let t=this.epoch;this.ready.then(()=>{t===this.epoch&&e()})}inhale(e){if(!this.foley||this.pref.mute)return;let t=this.ctx.currentTime;if(!this.inhaling&&e>.003){let n=this.inhaling=this.ctx.createBufferSource();n.buffer=this.foley,n.loop=!0,n.loopStart=qu.mist[0]+.15,n.loopEnd=qu.mist[1]-.21,n.connect(this.air),n.start(t,n.loopStart),this.transients.add(n),n.onended=()=>{this.transients.delete(n),n.disconnect()}}this.inhaling&&(this.inhaling.playbackRate.setTargetAtTime(.68+.32*e,t,.055),this.wind.frequency.setTargetAtTime(1300+2450*e,t,.08),this.air.gain.setTargetAtTime(.46*Math.sqrt(e)*(1-e**6),t,.045),e<=.003&&(this.inhaling.stop(t+.21),this.inhaling=null))}marking(e,t=0){if(!e||this.pref.mute){this.laser&&(this.laser.stop(),this.laser=null);return}if(this.laser){let c=t<.035?.78:t<.806?1.07+.068*Math.sin(t*245):1.28;this.laser.playbackRate.setTargetAtTime(c,this.ctx.currentTime,.021);return}if(!this.foley)return;let[n,s]=qu.laser,r=this.ctx.currentTime,o=this.source("foley",-.29,-.19,4,r,.42,this.room);o.loop=!0,o.loopStart=n,o.loopEnd=s,o.start(r,n),this.laser=o}play(e,t=.57,n=1,s=0){let r=Up[e]||qu[e];if(!this.ctx||!r||this.pref.mute)return;let o=Up[e]?"cues":["equip","bell","power"].includes(e)?"gear":["pearl","burst"].includes(e)?"bath":"foley";if(!this[o])return this.afterDecode(()=>this.play(e,t,n,s));let c=o==="foley"&&!["button","step","step2"].includes(e)||["carriage","probe","sweep","pass"].includes(e),[l,a,h=1,u=0]=r,f=this.ctx.currentTime,d=this.source(o,s,s+u,(a-l)/n,f,t*h,c?this.room:this.mix);d.playbackRate.value=n,d.start(f,l,a-l)}sync(e,t=0,n=null){if(!this.ctx)return;this.whispers.update(n,!this.speech.paused&&!this.speech.ended);let s=Math.max(0,Math.min(1,(t-7)/4,(69-t)/5));this.pool.gain.setTargetAtTime(s*30,this.ctx.currentTime,.17),this.motor.gain.setTargetAtTime((e<180?.045:e>764?.094:.28)*(1-s),this.ctx.currentTime,.16),this.balance()}};function Z1(i,e,t,n){let s=!1,r=!1,o=!1,c=0,l=0,a,h;i.volume=0,i.src="data:audio/"+e.mime+";base64,"+e.data;let u=()=>Math.min(1,Math.max(0,t.musicVolume*.01));function f(_){l=_,h?h.gain.value=_:i.volume=_}function d(_,v){cancelAnimationFrame(c);let y=performance.now(),b=l,T=A=>{let w=Math.max(0,Math.min(1,(A-y)/v));f(b+(_-b)*w*w*(3-2*w)),w<1?c=requestAnimationFrame(T):_||i.pause()};c=requestAnimationFrame(T)}function p(_){r!==_&&(r=_,n())}function x(){!s||t.mute||!u()||document.hidden||o||(!h&&i.volume===1&&l===0&&window.AudioContext&&(a=new AudioContext,h=a.createGain(),h.gain.value=0,a.createMediaElementSource(i).connect(h).connect(a.destination)),a?.state==="suspended"&&a.resume().catch(()=>{}),!(!i.paused&&!r)&&(o=!0,i.play().then(()=>{s&&!t.mute&&!document.hidden&&u()?(p(a?.state==="suspended"),d(u(),850)):i.pause()}).catch(_=>{s&&!t.mute&&_.name==="NotAllowedError"&&p(!0)}).finally(()=>{o=!1})))}function g(_=s){s=_,t.mute||!u()||document.hidden?(cancelAnimationFrame(c),i.pause(),f(0),p(!1)):s?i.paused||r?x():d(u(),210):(p(!1),i.paused||d(0,490))}let m=_=>{_.target.closest?.("#audio")||_.code==="KeyM"||s&&(r||i.paused)&&x()};for(let _ of["pointerdown","pointerup","keydown"])window.addEventListener(_,m,!0);return document.addEventListener("visibilitychange",()=>g()),{update:g,retry:x,blocked:()=>r}}var Ku=document.getElementById("loading"),j1=document.getElementById("loadText"),J1=document.getElementById("progress"),GS=document.getElementById("loadPercent");function Fp(i,e){let t=Math.floor(Math.max(0,Math.min(i,100)));J1.getAttribute("aria-valuenow")!==String(t)&&(Ku.style.setProperty("--loaded",t),GS.textContent=t+"%",J1.setAttribute("aria-valuenow",t)),j1.textContent!==e&&(j1.textContent=e)}function $1(){if(Fp(100,"\u5B9E\u9A8C\u5BA4\u5DF2\u5C31\u7EEA"),matchMedia("(prefers-reduced-motion: reduce)").matches)return;Ku.classList.add("dawnReady");let i=()=>Ku.classList.remove("dawnReady"),e=Ku.getAnimations().find(t=>t.animationName==="dawnOut");e?e.finished.then(i,i):i()}var WS=[[180,3.25,3.68,"airlock"],[265,1.84,2.04,"gate"],[767,2.9,2.8,"case"],[911,2.32,2.1,"gate"]];function XS(i){for(let[e,t,n,s]of WS){if(i<e-t||i>e+n)continue;let r=I(i,e-t,e-.12)*(1-I(i,e+.12,e+n));return{kind:s,amount:r}}}function Q1(i,e){let t=matchMedia("(prefers-reduced-motion: reduce)"),n=document.createElement("div");n.id="transfer",n.innerHTML='<div class="bulkhead"></div><div class="bulkhead"></div><i></i>',i.after(n),n.hidden=!0;function s(o){e.getAnimations().forEach(a=>a.cancel()),e.hidden=!1;let c=t.matches?[{opacity:1},{opacity:0}]:[{opacity:1,transform:"scaleY(1)"},{opacity:1,offset:.09},{opacity:0,transform:"scaleY(1.6)"}],l=e.animate(c,{duration:t.matches?125:o,easing:"cubic-bezier(.31,.02,.26,.99)"});l.onfinish=()=>{e.hidden=!0}}function r(o){let c=XS(o);if(!c){n.hidden=!0;return}if(n.className!==c.kind&&(n.className=c.kind),n.hidden=!1,c.kind==="airlock"){let l=t.matches?1:I(o,176.86,179.57)-I(o,180.43,183.09),a=I(o,179.51,180.51);n.style.opacity=t.matches?c.amount:1,n.style.setProperty("--travel",(l-1)*103+"%"),n.style.setProperty("--light","rgb("+(252-144*a)+","+(126+104*a)+","+(193+61*a)+")"),n.style.setProperty("--steam",.55*(I(o,179.96,180.72)-I(o,181.19,183.65)));return}n.style.opacity=c.kind==="gate"&&!t.matches?I(c.amount,0,.42):c.amount,n.style.setProperty("--panel",t.matches?"0%":(c.amount-1)*101+"%")}return{open:s,draw:r}}var qS={chair:6,breath:5,wash:5,send:5,resin:5,fan:9,dip:5,test:8,mark:5,box:5,light:9,price:18,answer:25,oath:6,gear:12,fitting:30},YS=["","","answer","oath","gear"];function Op(i){if(i.boarding||i.returning||i.time>=926)return"";if(i.time<46)return i.near?"chair":"";if(i.chamber)return Vs(i.chamber)?YS[i.chamber.step]:"";let e=i.waiting?.[1];return e==="pose"||e==="price"&&i.cancelled?"":e||""}var Zu=class{constructor(){this.reset()}reset(){this.key="",this.left=this.total=0,this.active=!1}update(e,t){return e?(e!==this.key&&(this.key=e,this.active=!1,this.left=this.total=qS[e]),this.left=Math.max(0,this.left-t),this.active=this.left===0):(this.reset(),!1)}correct(e){let t=e.chamber;switch(this.key){case"answer":return Ri[t.matched][2];case"gear":return t.choice;case"fan":(e.fan<60||e.fan>75)&&(e.fan=65);break}}};var ex=3;function tx(i,e,t){let n=Array.from(i("answers").children),s=null;function r(){if(!s)return;let{button:f}=s;s=null,f.classList.remove("pressing"),f.style.removeProperty("--charge")}function o(f,d){let p=e();if(s||p?.mode!=="answer"||!fs(p).includes(f))return!1;p.choice=f;let x=n[f];return s={owner:d,button:x,b:p,i:f,elapsed:0},x.classList.add("pressing"),c(),!0}function c(){let{button:f,elapsed:d}=s;f.style.setProperty("--charge",Math.min(100,100*d/ex)+"%")}function l(f){s?.owner===f&&r()}function a(f,d){if(!s)return!1;let{b:p,i:x,elapsed:g}=s;if(p!==e()||p.mode!=="answer"||p.choice!==x)return r(),!1;let m=ex-g;return m>f+1e-7?(s.elapsed+=f,c(),!1):(r(),d<m-1e-7?!1:(t(x),!0))}function h(f,d){let p=e();if(p?.mode!=="answer")return!1;if(/^Digit[123]$/.test(f))return o(fs(p)[Number(f.slice(-1))-1],f),!0;if(!["KeyE","Space","Enter"].includes(f))return!1;let x=n.indexOf(d);return o(x>=0&&f!=="KeyE"?x:p.choice,f),!0}function u(){n.forEach((f,d)=>{f.oncontextmenu=p=>p.preventDefault(),f.onclick=()=>{f.blur(),Wi(e())&&t(d)},f.onpointerdown=p=>{p.button!==0||!p.isPrimary||!o(d,p.pointerId)||(p.preventDefault(),f.setPointerCapture(p.pointerId))},f.onpointermove=p=>{if(s?.owner!==p.pointerId)return;let x=f.getBoundingClientRect();(p.clientX<x.left||p.clientX>x.right||p.clientY<x.top||p.clientY>x.bottom)&&r()},f.onpointercancel=f.onpointerup=f.onlostpointercapture=p=>l(p.pointerId)})}return{bind:u,key:h,tick:a,cancel:r,release:l}}function nx(i,e,t){let n=i.querySelector("#voiceToggle"),s=i.querySelector("#voiceList"),r=n.querySelector("span"),o=n.querySelector("small"),c=Object.keys(e.bank.actions).filter(x=>/^doll\d+$/.test(x)).sort(),l=String(c.length).padStart(2,"0");o.textContent=l;let a=()=>c.includes(e.line)&&!e.speech.paused&&!e.speech.ended?e.line:"";function h(x){s.hidden=!x,n.setAttribute("aria-expanded",String(x))}function u(x){if(e.pref.mute||!Number(e.pref.voiceVolume)){t("\u8BF7\u5148\u5F00\u542F\u914D\u97F3\u97F3\u91CF",2.5),r.textContent="\u914D\u97F3\u5DF2\u9759\u97F3";return}x===a()?(e.speech.pause(),e.line=""):(e.cue(x),i.clientWidth>i.parentElement.clientWidth*.55&&h(!1))}let f=c.map((x,g)=>{let m=document.createElement("button");m.type="button",m.dataset.line=x;let _=e.bank.actions[x];return m.innerHTML='<small></small><span></span><i aria-hidden="true"></i>',m.firstChild.textContent=String(g+1).padStart(2,"0"),m.children[1].textContent=_,m.setAttribute("aria-pressed","false"),m.onclick=()=>u(x),s.append(m),m});n.onclick=()=>h(s.hidden);let d="";function p(x){let g=x.time>=911&&x.time<926&&!x.returning;if(i.hidden=!g,!g){s.hidden||h(!1);return}let m=a();!e.pref.mute&&Number(e.pref.voiceVolume)&&r.textContent!=="\u4EBA\u5076\u8BED\u97F3"&&(r.textContent="\u4EBA\u5076\u8BED\u97F3"),m!==d&&(f.forEach((_,v)=>_.setAttribute("aria-pressed",String(c[v]===m))),o.textContent=m?String(c.indexOf(m)+1).padStart(2,"0")+" / "+l:l,i.classList.toggle("speaking",!!m),d=m),m&&i.style.setProperty("--progress",Math.min(100,100*e.speech.currentTime/e.bank.voices[m].duration)+"%")}return{update:p,current:a,get open(){return!i.hidden&&!s.hidden},get busy(){return this.open||!!a()},close(){h(!1)},key(x){if(!this.open)return!1;if(x==="Escape")return h(!1),n.focus(),!0;let g=c[Number(x.match(/^Digit([1-5])$/)?.[1])-1];return g?(u(g),!0):!1}}}function ix(i,e){let t=i.closest(".panel"),n=null;function s(o){if(!e()||o.touches.length!==1)return;o.preventDefault();let c=o.touches[0];n={x:c.clientX,y:c.clientY,id:c.identifier,top:t.scrollTop,axis:"",initial:i.value}}function r(o){if(!n)return;let c=Array.from(o.changedTouches).find(h=>h.identifier===n.id);if(!c||!e())return;o.preventDefault();let l=c.clientY-n.y,a=n.x-c.clientX;if(!n.axis&&Math.hypot(l,a)>5&&(n.axis=Math.abs(l)>Math.abs(a)?"adjust":"scroll"),n.axis==="scroll")t.scrollTop=n.top-a;else if(n.axis==="adjust"||o.type==="touchend"){let h=i.getBoundingClientRect(),u=Math.max(0,Math.min(1,(c.clientY-h.top-8)/Math.max(1,h.height-16))),f=i.value;i.value=Number(i.min)+(Number(i.max)-Number(i.min))*u,i.value!==f&&i.dispatchEvent(new Event("input",{bubbles:!0}))}o.type==="touchend"&&(i.value!==n.initial&&i.dispatchEvent(new Event("change",{bubbles:!0})),n=null)}i.addEventListener("touchstart",s,{passive:!1}),i.addEventListener("touchmove",r,{passive:!1}),i.addEventListener("touchend",r,{passive:!1}),i.addEventListener("touchcancel",()=>{n=null})}var mo=Math.PI*2,sx=["\u8155\u3092\u4E0B\u308D\u3057\u3066","\u7247\u624B\u3067\u3054\u6328\u62F6","\u4E21\u624B\u3092\u4E0A\u3052\u3066","\u624B\u3092\u91CD\u306D\u3066","\u8033\u3092\u6F84\u307E\u305B\u3066","\u4E21\u624B\u3067\u30CF\u30FC\u30C8","\u304A\u51FA\u8FCE\u3048","\u4E21\u8155\u3092\u5E83\u3052\u3066"],rx=["\u3044\u3064\u3082\u306E\u9854","\u3084\u3055\u3057\u3044\u5FAE\u7B11\u307F","\u3044\u305F\u305A\u3089\u306A\u30A6\u30A4\u30F3\u30AF","\u6E80\u9762\u306E\u7B11\u307F","\u6065\u3058\u3089\u3046\u4F0F\u3057\u76EE","\u6D41\u3057\u76EE\u306E\u5FAE\u7B11\u307F","\u307E\u3063\u3059\u3050\u306A\u773C\u5DEE\u3057","\u5B89\u3089\u304B\u306A\u5BDD\u9854"],Sa="#ffdaa1",Bp="#ff9ac8",wa="#97edff",ju=(i,e,t)=>i+(e-i)*t,KS=[[.12,"press",.18,.79,-.56],[1.8,"pearl",.26,.8,.44],[3.27,"stars",.56,.94,-.33],[5.48,"power",.18,1.26,0],[6.86,"magnet",.39,1.29,.22],[7.19,"probe",.25,1.24,-.25],[8.32,"ticket",.62,.87,0],[9.21,"stamp",.34,1.1,0]];function ox(i,e,t){let n=i("night"),s=i("lastWords"),r=i("lastSerial"),o=n.getContext("2d"),c=9.64,l=.71,a=9574,h=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296,u=Array.from({length:240},()=>[h(),h(),h()*mo,h()**3]),f=Pu.map(({left:v,right:y,u:b},T)=>({angle:mo*T/Pu.length,r:270+64*Math.cos(T*2.32),color:[Sa,wa,Bp,Sa][T%4],x:(b-.5)*604,w:(y-v)*604,lag:h()*.88})),d=new Path2D("M0 -1 Q.1 -.11 .76 0 Q.1 .11 0 1 Q-.1 .11 -.76 0 Q-.1 -.11 0 -1");function p(v,y,b,T){o.save(),o.translate(v,y),o.scale(b,b),o.fillStyle=T,o.fill(d),o.scale(.43,.43),o.fillStyle="#fffdf3",o.fill(d),o.restore()}function x(v,y,b,T,A=1){o.strokeStyle=T,o.lineWidth=A,o.beginPath(),o.ellipse(0,0,v,y,b,0,mo),o.stroke()}function g(){if(e.reset(),e.dimMachines(),r.style.opacity="0",s.hidden=!0,s.replaceChildren(),s.classList.toggle("dual",t.captions&&t.jaCaptions),t.captions&&s.append(e.bank.actions.farewell),t.jaCaptions){let v=document.createElement("div");v.lang="ja",v.textContent=e.bank.voices.farewell.ja,s.append(v)}}function m(v,y){for(let[T,...A]of KS)v<T&&y>=T&&e.play(...A);v<l&&y>=l&&e.cue("farewell"),e.balance();let b=y-l;s.hidden=!t.captions&&!t.jaCaptions||e.skipped==="farewell"||b<0||b>5.12,s.style.opacity=I(b,0,.33)*(1-I(b,4.57,5.12))}function _(v,y){let b=n.clientWidth,T=n.clientHeight;if(!b||!T)return;let A=Math.min(devicePixelRatio,1.6,2048/Math.max(b,T)),w=Math.round(b*A),S=Math.round(T*A),M=Math.min(S,w*1.15)/1e3;(n.width!==w||n.height!==S)&&(n.width=w,n.height=S),o.resetTransform(),o.clearRect(0,0,w,S);let C=y?0:v,O=I(v,1.56,4.28),B=I(v,8.83,c),V=I(v,.07,2.31),X=I(v,5.1,6.83),F=C*.6,H=S*.48;o.save(),o.translate(w/2,H),o.scale(M,M);let k=o.createRadialGradient(0,-32,12,0,0,840);k.addColorStop(0,"#372444"),k.addColorStop(.36,"#201a34"),k.addColorStop(.71,"#0e1329"),k.addColorStop(1,"#050915"),o.globalAlpha=O,o.fillStyle=k,o.fillRect(-w/M,-S/M,2*w/M,2*S/M);let $=o.createRadialGradient(0,0,50,0,0,579);$.addColorStop(0,"#10091b00"),$.addColorStop(.47,"#11092749"),$.addColorStop(1,"#07091afb"),o.globalAlpha=V*.94,o.fillStyle=$,o.fillRect(-w/M,-S/M,2*w/M,2*S/M);for(let[Z,ae,ge,ue]of u){o.globalAlpha=(.37+.26*Math.sin(F*1.8+ge))*V;let de=(Z-.5)*w/M,Pe=(ae-.48)*S/M-C*ue*2;ue>.86?p(de,Pe,4+4*ue,Sa):(o.fillStyle=ue>.4?wa:"#fff",o.fillRect(de,Pe,1+ue*2,1+ue*2))}let K=V*(1-.9*B);o.globalAlpha=K,x(349,349,0,"#ffc69b64",1.4),x(356,356,0,"#ffd5a33b"),x(472,227,-.4+.11*Math.sin(F),"#ffd5aa76",1.1),x(439,231,.39-.14*Math.sin(F),"#cfccff59");for(let Z=0;Z<72;Z++){let ae=Z*mo/72+F*.035;o.save(),o.rotate(ae),o.fillStyle=Z%6?"#f9ddb77e":Sa,o.fillRect(-.76,349,1.52,Z%6?5:13),Z%18||p(0,349,15,Bp),o.restore()}let se=I(v,2.86,4.45);o.save(),o.globalAlpha=se*K,o.translate(0,y?-142:ju(-24,-142,X)),o.rotate(-.47);let Te=y?.7:1.11-.44*X;o.scale(Te,Te);let De=o.createLinearGradient(-80,-106,64,100);De.addColorStop(0,"#ffcbb3"),De.addColorStop(.54,"#fff2c8"),De.addColorStop(1,"#eca680"),o.fillStyle=De,o.shadowColor="#ffb264",o.shadowBlur=28*M,o.beginPath(),o.arc(0,0,113,-mo/6,mo/6,!0),o.bezierCurveTo(-78,93,-78,-93,56.5,-113*Math.sin(mo/6)),o.fill(),o.shadowBlur=0,p(19,-38,49+3*Math.sin(C*2),Sa),p(-51,-7,13,wa),p(13,21,8,Bp),o.restore();let ye=f.map(({angle:Z,r:ae,x:ge,lag:ue})=>{let de=Z+.19*C+.34*Math.sin(Z+F),Pe=y?X:I(v,4.58+ue,5.95+ue),U=y?ge:ju(ae*Math.cos(de),ge,Pe),he=y?57:ju(ae*Math.sin(de),57,Pe)-Math.sin(Pe*Math.PI)*98;return[U,he,Pe]});if(o.globalAlpha=K*(1-X)*.54,o.strokeStyle="#ffdbb98c",o.lineWidth=1.25,!y){o.beginPath();for(let[Z,ae]of ye)o.lineTo(Z,ae);o.closePath(),o.stroke()}let Ue=I(v,7.09,8.19),J=ju(-305,305,Ue);for(let[Z,{lag:ae,w:ge,color:ue,x:de}]of f.entries()){let[Pe,U,he]=ye[Z],le=Math.sin(C*2.7+Z*7.1),ie=I(v,5.71+ae,6.32+ae);ie>0&&(o.globalAlpha=ie*K,o.fillStyle=J>de?Sa:"#f6f0fc",o.fillRect(de-ge/2,57-58*ie,ge,116*ie)),o.globalAlpha=I(v,.3+ae,2.26+ae)*(1-ie)*K,(!y||he===1)&&(o.shadowColor=ue,o.shadowBlur=M*17,p(Pe,U,11+6*le+9*he,ue),o.shadowBlur=0)}Ue>0&&Ue<1&&!y&&(o.globalAlpha=Math.sin(Ue*Math.PI),o.fillStyle=wa,o.shadowColor=wa,o.shadowBlur=14*M,o.fillRect(J,-25,3,162),p(J,-22,13,wa),o.shadowBlur=0),o.restore(),r.style.opacity=I(v,6.65,7.37)*(1-B),r.style.top=(H+152*M)/A+"px"}return{begin:g,update:m,draw:_,end:c}}var ve=i=>document.getElementById(i),it=(i,e)=>{ve(i).hidden=!e},Dn=(i,e)=>{ve(i).textContent!==e&&(ve(i).textContent=e)},Zi=window.ASSETS,Aa=Zi.script,sl=i=>{try{return JSON.parse(localStorage.getItem("dlf-v3-"+i))}catch{return null}},al=(i,e)=>{try{localStorage.setItem("dlf-v3-"+i,JSON.stringify(e))}catch{}},ji=!document.querySelector('meta[name="doll-line-version"]'),At={captions:!0,jaCaptions:!1,autoplay:!0,showSkip:ji,captionSize:"normal",voiceVolume:85,effectVolume:66,musicVolume:44,sensitivity:50,mute:!1,...sl("options")};"track"in At&&(delete At.track,al("options",At));var Xe=new Yu(Zi,At),mr=Z1(ve("titleMusic"),Zi.music,At,jp),xr=ox(ve,Xe,At),Yi=A1(ve("subtitle"),Zi,Xe,At),mx=Q1(ve("effect"),ve("shutter")),Kt=new Zu,gr=tx(ve,()=>lt==="playing"?R.chamber:null,ms),il=c1(ve,()=>R,()=>{Kt.reset(),Xe.play("latch",.43),Gt()}),Kp=N1(Zi,ve,it,Dn,At,Xe),ZS=z1(ve),qs=nx(ve("dollVoices"),Xe,zn),ax=i=>Yc(i<46?1:i<rn?2:Xi(i)+2),gs=matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>0,rl=matchMedia("(prefers-reduced-motion: reduce)"),go=!1,Gp=!1;function kp(){let i=innerHeight>innerWidth;go=i&&Gp;let e=go?innerHeight:innerWidth,t=go?innerWidth:innerHeight;document.body.classList.toggle("rotated",go),document.body.classList.toggle("wide",e>t&&(t<550||gs&&t<820)),document.body.classList.toggle("touch",gs),it("rotate",i&&(gs||innerWidth<760)),ve("rotate").title=go?"\u5207\u56DE\u7AD6\u5C4F":"\u5207\u6362\u6A2A\u5C4F",ve("rotate").setAttribute("aria-label",ve("rotate").title),lt==="modal"&&Ea==="ending"&&xr.draw(xr.end,!0),rf()}function cx(i,e){return go?[e,-i]:[i,e]}var R=new Kc,yn,lt="loading",Wn=1,ef=performance.now(),tf="menu",Ea="",ti=!1,mi=0,Ii="",Pi=-1,Wp=0,Xp=0,gi=0,He={third:!1,yaw:0,pitch:0,zoom:1,spin:0,headYaw:0,headPitch:0,inspect:0,focus:0},pi=new Set,Ci={x:0,y:0,pointer:null},zp=[1,1.5,2,3],jS=[[46.25,"press"],[48.2,"mist"],[51,"mist"],[57,"mist"],[61,"mist"],[69,"mist"],[72.25,"press"],[77.9,"latch"],[167,"press"],[173.7,"seal"],[177.4,"press"],[179.4,"latch"],[180.7,"mist"],[183.4,"latch"],[189,"water"],[202,"water"],[234,"water"],[258,"press"],[294.65,"carriage",.37,1.12,-.21],[297.4,"stop",.4],[316,"seal"],[328,"laser"],[339,"laser"],[351,"latch"],[362.3,"carriage",.45,.89,-.17],[377,"mist"],[417,"seal"],[428,"mist"],[436,"mist"],[449,"button"],[450.08,"carriage",.45,.96,-.19],[495,"fan"],[512,"fan"],[527,"button"],[555,"press"],[561,"water"],[566,"water"],[574,"water"],[591,"seal"],[621,"press"],[636,"button"],[656.17,"probe",.57,.86,-.18],[657.15,"laser",.22,.94],[659.6,"probe",.34,1.24,-.15],[661.28,"stop",.36,1.28],[661.77,"sweep",.59,.64,.23],[666.38,"magnet",.5],[666.93,"pass",.59],[669.01,"lower",.35,1.48,-.13],[703.38,"seal"],[704.42,"press"],[706.64,"latch"],[707.64,"seal"],[723.6,"press"],[726.8,"latch"],[728,"seal"],[732.7,"latch"],[733,"press"],[736.6,"mist"],[738.1,"latch"],[739,"pack"],[740,"seal"],[742,"latch"],[751,"press"],[757.9,"carriage",.45,.83,-.17],[762,"latch"],[768,"button"],[797,"latch"],[819,"press"],[899,"button"],[911,"seal"]];function zn(i,e=2.5){mi=R.real+e,Dn("hint",i)}function Ra(){let i=R.chamber;return R.boarding||Gi(i)||vu(i)?!1:ji||!i&&R.time>=kn&&!!R.keepVisor}function Ji(i=!1){i=i&&Ra(),Object.assign(He,{third:i,yaw:0,pitch:0,spin:0,zoom:1,headYaw:0,headPitch:0,focus:0,centering:!1}),cl(0),it("focus",!i),ve("camera").setAttribute("aria-pressed",String(i)),ve("camera").style.color=i?"#ff9db9":"",ve("camera").title=i?"\u5207\u6362\u5230\u7B2C\u4E00\u4EBA\u79F0 (V)":"\u7B2C\u4E09\u4EBA\u79F0\u9884\u89C8 (V)",ve("camera").setAttribute("aria-label",ve("camera").title)}function cl(i){He.inspect=Bs(i),ve("focus").setAttribute("aria-pressed",String(He.inspect>0)),ve("focus").title=(He.inspect?"\u6062\u590D\u89C6\u91CE (Q)":"\u8FD1\u770B (Q)")+" \xB7 \u957F\u6309\u56DE\u6B63",ve("focus").setAttribute("aria-label",He.inspect?"\u6062\u590D\u89C6\u91CE":"\u8FD1\u770B")}function lx(){!He.third&&lt==="playing"&&cl(He.inspect?0:1)}function Ki(){He.yaw=0,He.pitch=0,cl(0),He.centering=!0}function nf(i=640){mx.open(i)}function hx(){if(!Ra())return;let i=Xu(R,He);Ji(!He.third),He.third&&R.time<46&&(He.yaw=i),zn(He.third?"\u7B2C\u4E09\u4EBA\u79F0 \xB7 \u62D6\u52A8\u73AF\u7ED5\u89D2\u8272":"\u7B2C\u4E00\u4EBA\u79F0 \xB7 \u62D6\u52A8\u8F6C\u5934\uFF0C\u70B9\u653E\u5927\u955C\u8FD1\u770B")}function Gt(){let{time:i,gate:e,x:t,z:n,angle:s,pose:r,fan:o,lift:c,spin:l,returning:a}=R;al("save",{time:i,gate:e,x:t,z:n,angle:s,pose:r,expression:R.expression,chipMark:R.chipMark,fan:o,lift:c,spin:l,returning:a,cancelled:!!R.cancelled,chamber:R.chamber,imprint:R.imprint,neon:R.neon,third:He.third,cameraVersion:3,lineVersion:5,kit:R.kit,kitClose:!!R.kitClose,kitFrame:R.kitFrame||0,kitAngle:R.kitAngle||0,keepVisor:!!R.keepVisor,visorOpen:!!(R.keepVisor&&R.visorOpen),boarding:R.boarding,phase:R.phase,real:R.boarding?R.real:void 0,markHold:R.waiting?.[1]==="mark"?R.hold:0})}function rf(){gr.cancel(),pi.clear(),ti=!1,R.laserOn=!1,Ci.x=Ci.y=0,Ci.pointer=null,R.waiting?.[1]!=="mark"&&(R.hold=0),Xe.marking(!1),ve("stick").firstChild.style.transform=""}function xo(i){rf(),lt=i,document.body.dataset.mode=i,mr.update(i==="menu"||i==="modal"&&tf==="menu"&&Ea!=="ending"),it("modal",i==="modal"),it("glassTag",!1),it("protocol",i==="protocol"),it("epilogue",i==="finale"||i==="modal"&&Ea==="ending"),ji&&it("skipLine",!1),i!=="playing"&&i!=="finale"?(Xe.stop(),i==="menu"&&bx()):(Xe.start(),ef=performance.now())}function Ta(){Xe.reset(),xo("menu"),Ji(),Kp(null);let i=sl("save");it("resume",!!i),i&&(ve("resume").lastChild.textContent=i.chamber?"\u6D17\u8111\u5BA4":Zc(i.time)),ve("close").hidden=!1}var JS=[[0,"\u4ECE\u5934\u63A5\u5165","\u76EE\u955C\u63A5\u9A73\u4E0E\u81EA\u52A8\u4F69\u6234","M2 9Q12 4 22 9V15Q21 19 16 17L12 15 8 17Q3 19 2 15ZM6 11H18"],[8.5,"\u89C6\u89C9\u9501\u5B9A","\u8109\u51B2\u6821\u51C6","M2 12Q12 -1 22 12Q12 25 2 12ZM16 12A4 4 0 1 1 8 12A4 4 0 1 1 16 12"],[26.5,"\u610F\u8BC6\u6E05\u6D17","\u6F5C\u5728\u53CD\u6297","M2 11Q6 2 12 10T22 9M2 17Q6 8 12 16T22 15"],[33.5,"\u539F\u4EBA\u683C\u6D4B\u8BD5","\u81EA\u4E3B\u884C\u52A8","M4 8H20L16 4M20 16H4L8 20"],[39.75,"\u8C03\u6574\u4E0E\u5C55\u793A","\u7B2C\u4E8C\u95EE","M6 3V7M6 12V21M12 3V13M12 18V21M18 3V7M18 12V21M3 9H9M9 15H15M15 9H21"],[44.75,"\u6536\u85CF\u610F\u613F","\u7B2C\u4E09\u95EE","M12 21L3 12C-2 5 7 0 12 7C17 0 26 5 21 12Z"],[52,"\u786E\u8BA4\u4E0E\u5BA3\u8A93","\u9010\u53E5\u590D\u8FF0","M2 10V14M7 6V18M12 2V22M17 6V18M22 10V14"],[60.4,"\u82AF\u7247\u690D\u5165","\u8111\u5185\u63A5\u5165","M5 5H19V19H5ZM12 9L15 12 12 15 9 12ZM9 2V5M15 2V5M9 19V22M15 19V22M2 9H5M2 15H5M19 9H22M19 15H22"],[60.8,"\u4EBA\u5076\u6A21\u5F0F","\u5199\u5165\u5B8C\u6210","M12 2L21 10 12 22 3 10ZM3 10H21M12 2L8 10 12 22 16 10Z"],[64,"\u88C5\u5907\u9009\u62E9","\u4F69\u6234\u6216\u5378\u4E0B","M3 12H9Q14 12 14 7H21M17 3L21 7 17 11M9 12Q14 12 14 17H21M17 13L21 17 17 21"]];function Zp(i){it("list",!i),it("visorRoutes",i),Dn("routeTitle",i?"\u76EE\u955C\u540C\u6B65":"\u9009\u62E9\u5DE5\u5E8F"),document.querySelector(".panel").scrollTop=0}function Ws(i,e=lt){tf=e,Ea=i;for(let t of document.querySelectorAll(".panel>section"))t.hidden=t.id!==i;if(ve("close").hidden=i==="ending",i==="chapters"){Zp(!1);let t=e==="pause"?R:sl("save"),n=t?ax(t.time):"";for(let s of ve("list").querySelectorAll("button"))s.dataset.number===n?s.setAttribute("aria-current","step"):s.removeAttribute("aria-current")}if(i==="ending"){Dn("returnPose",sx[R.pose]),Dn("returnFace",rx[R.expression]);let t=ve("returnCode").getContext("2d");t.clearRect(0,0,308,54),t.fillStyle="#312e31",Hs(t,0,0,308,54)}i==="pauseMenu"&&(Gt(),Dn("pausedAt",ax(R.time)+"  /  "+(R.chamber?Mp(R.chamber):R.time>=kn&&R.time<180?"\u955C\u4E2D\u82CF\u9192":ya[Xi(R.time)][1])+"\u3000\xB7\u3000"+Zc(R.time))),i==="options"&&it("viewHelp",ji||e==="pause"&&Ra()),xo("modal"),document.querySelector(".panel").scrollTop=0}function Ju(){if(Ea==="chapters"&&!ve("visorRoutes").hidden){Zp(!1),ve("list").querySelector('[data-number="03"]').focus();return}Ea==="ending"||tf==="menu"?Ta():tf==="pause"?Ws("pauseMenu","playing"):(xo("playing"),Xe.resumeLine())}var Xs=null;function $S(){al("save",null),bx(),Kt.reset(),R.coda=0,xo("finale"),xr.begin()}function qp(){lt==="finale"&&(xr.draw(xr.end,rl.matches),Ws("ending","menu"))}function Vp(){Xs=null,ve("paper").classList.remove("signed"),xo("protocol"),Xe.start(),Xe.dimMachines(),Xe.play("paper",.58,.85,-.1),ve("protocol").scrollTop=0;let i=ve("entryCode").getContext("2d");i.clearRect(0,0,308,54),i.fillStyle="#312e31",Hs(i,0,0,308,54),ve("confirmProtocol").focus({preventScroll:!0})}function QS(){lt!=="protocol"||Xs!==null||(Xs=0,ve("paper").classList.add("signed"),Xe.start(),Xe.play("stamp",.66,.94))}function ol(i,e=null){if(Kt.reset(),qs.close(),i=Tu(i),R=new Kc(i),e&&Object.assign(R,e,{time:i,gate:R.gate}),R.boarding&&!R.boarding.front){let t=R.boarding;Object.assign(t,{front:!0,sec:t.sec<2.32?t.sec*.69:1.61+(t.sec-2.32)*.98})}R.kit={flower:!0,...R.kit},fa[R.expression]||(R.expression=0),Us[R.pose]||(R.pose=0),R.neon??=!!R.imprint&&i>=kn&&i<265,R.chamber?(R.chamber=Kg(R.chamber),i=R.time=rn+R.chamber.sec,R.gate=2):i>=46&&i<kn&&e?.imprint&&e.cameraVersion<3?(R.time=i=kn,R.gate=2):i>=rn&&i<kn&&(R.chamber=no(i-rn)),Xe.reset(),Wn=1,Dn("speed","1\xD7"),Ji(e?.cameraVersion>=2&&(ji||e.lineVersion>=5)&&!!e.third),Ii="",Pi=-1,Wp=0,gi=0,Xp=0,xo("playing"),R.waiting?.[1]==="mark"&&(R.hold=Math.min(Ln[qc][4],Math.max(0,e?.markHold||0))),nf(),ve("action").hidden=!0,it("subtitle",!1),i<46?zn(gs?"\u6447\u6746\u79FB\u52A8 \xB7 \u62D6\u52A8\u8F6C\u5411":"WASD \u79FB\u52A8\u3000\xB7\u3000\u62D6\u52A8\u73AF\u987E\u3000\xB7\u3000\u9760\u8FD1\u7A7A\u4F4D\u6309 E",5):mi=0,R.chamber?(io(R.chamber,Xe),Tx(),$p()):R.boarding?Ip(R,He,0):i<46?Xe.cue("chair"):Jp(i-.05,i),Gt()}function Yp(i=0,e=!1){ol(rn+i,{chamber:no(i),third:e,cameraVersion:3})}function gx(i=0){Xe.reset(),Pi=-1,gi=0,mi=0,R.time=rn+i,R.chamber=no(i),R.hold=0,ti=!1,io(R.chamber,Xe),He.third||Ki(),Gt()}function xx(i=!1){gr.cancel(),R.imprint=R.chamber.written,R.chip=!0,R.neon=!!R.imprint,R.keepVisor=!!R.chamber.keepVisor,R.chamber=null,R.hold=0,ti=!1,mi=0,R.time=kn,Ii="",Pi=-1,gi=0,Xe.reset(),i&&(Ji(He.third),nf(530)),Gt()}function yx(i){let e=i?"face"+R.expression:"pose"+R.pose;R.remark?.id!==e&&(R.remark?.active&&Xe.line===R.remark.id&&Xe.skipLine(Xe.line),R.remark={id:e,delay:4+Math.random()*6,age:0,active:!1})}function sf(i){R.waiting?.[1]==="pose"&&(R.faceView=i,yx(i),Kt.reset(),He.third?(He.spin=0,He.pitch=0,He.zoom=1):Ki())}function vx(i,e){if(rl.matches)return;let t=ve(i);t.getAnimations().forEach(n=>n.cancel()),t.animate([{opacity:.3,translate:e*.75+"em 0"},{opacity:1,translate:"0 0"}],{duration:240,easing:"ease-out"})}function $u(i){R.waiting?.[1]==="pose"&&(R.expression=(R.expression+i+fa.length)%fa.length,sf(!0),vx("faceValue",i),Gt())}function Qu(i){!R.chamber&&!["pose","fan","light"].includes(R.waiting?.[1])||(R.chamber?.mode!=="answer"?Kt.reset():gr.cancel(),R.chamber?Zg(R.chamber,i):(R.adjust(i),R.waiting?.[1]==="pose"&&(sf(!1),Gt()),ve("picker").hidden||vx("value",i)))}function ms(i,e){if(lt!=="playing"||R.boarding)return;if(R.waiting?.[4]||Kt.reset(),R.chamber){let s=R.chamber;if(!Vs(s))return;jg(s,Xe,i,Wn)&&(gr.cancel(),R.time=rn+s.sec,mi=0,R.hold=0,ti=!1,s.mode==="exit"&&Ki(),s.step===5&&(R.keepVisor=s.keepVisor,Ra()||Ji()),Sx(s),$p()),Gt();return}if(R.returning){R.cancel(),R.cancelled=!0,R.pulse=0,Ii="price",Xe.play("latch"),Xe.cue("cancel"),zn("\u5DF2\u53D6\u6D88\u56DE\u6536"),Gt();return}if(R.time<46&&!R.near){zn("\u5F80\u524D\u8D70\uFF0C\u8FDB\u5165\u4E2D\u95F4\u4EAE\u706F\u7684 02 \u53F7\u9694\u95F4");return}let t=R.time<46?Ln[0]:R.waiting;if(!t){zn(At.showSkip?"\u8BBE\u5907\u8FD0\u884C\u4E2D\u3000\xB7\u3000G \u524D\u5F80\u4E0B\u4E2A\u64CD\u4F5C":"\u8BBE\u5907\u8FD0\u884C\u4E2D",1.5);return}let n=t[1];if(t[4]&&R.hold<t[4]){e!=null&&(ti=e);return}if(n==="test"&&Math.abs(R.cursor-.5)>.14){Xe.play("button",.46,.67),zn("\u6307\u9488\u672A\u5BF9\u51C6\uFF0C\u8FDB\u5165\u7EA2\u6846\u65F6\u91CD\u8BD5",1.25);return}if(n==="fan"&&(R.fan<60||R.fan>75)){zn("\u5C06\u98CE\u91CF\u8C03\u5230 60% \u81F3 75%",2.1);return}ew()}function ew(){Kt.reset(),ti=!1;let i=Ln[R.gate][1];if(i==="chair"){rf(),R.boarding=p1(R,He),Xe.reset(),Xe.play("button",.52),mi=0,cl(0),Gt();return}R.remark=null,R.accept(),Ii="",Xe.reset(),gi=0,Pi=-1,Xe.play({wash:"water",resin:"mist",fan:"fan",test:"lower",price:"button",box:"pack",light:"latch"}[i]||"latch",.5,i==="test"?1.54:1),i==="price"?(Xe.cue("return"),mi=0):i==="pose"?zn(Us[R.pose]+"\u3000\xB7\u3000"+fa[R.expression]):i==="light"?(Ji(He.third),zn("\u6B63\u5728\u79FB\u9001\u81F3\u5C55\u5385")):i==="fitting"?(R.kitAngle=0,R.kitFrame=0,R.kitClose=!1,mi=0):i==="resin"?zn("\u6811\u8102\u55B7\u6D82\u4E2D"):i==="mark"?(R.laserOn=!1,Xe.cue("marked",Math.min(1.4,Wn)),gi=707,zn("DLF\u20139574\u3000\u523B\u5370\u5B8C\u6210",2.3)):mi=0,Gt()}function _x(){return!ji||!(lt==="playing"||lt==="finale")||At.mute||!At.voiceVolume||R.boarding?"":Xe.remaining(Xe.line)>0?Xe.line:""}function ux(){let i=_x();if(!i||(Xe.skipLine(i),it("skipLine",!1),lt==="finale"||R.waiting||R.returning||R.time<46||i.startsWith("doll")))return;let e=R.chamber;if(e){e.voice===i&&!Vs(e)&&(bp(e,Xe,Wn),R.time=rn+e.sec,e.mode==="align"&&Ki(),Gt());return}let t=R.time,n=Aa.find(([o])=>o>t)?.[0]??1/0,s=t<rn?rn:t<174.3&&R.imprint?174.3:i==="marked"?704.04:1/0,r=Math.min(n,s,Ln[R.gate]?.[0]??1/0);gi=0,Pi=-1,!(!Number.isFinite(r)||r<=t)&&(R.time=Tu(r),Mx(t,!0),Gt())}function fx(){if(lt!=="playing"||R.boarding||!At.showSkip)return;if(R.chamber?.step===4){if(Wi(R.chamber))return;R.chamber=no(64),Xe.reset(),Kt.reset(),R.time=rn+64,Gt();return}if(R.chamber){xx(!0);return}if(R.returning){R.time=926;return}if(R.time<46){zn("\u5148\u8D70\u5230 02 \u53F7\u5EA7\u6905\u524D\u5165\u5EA7");return}if(R.waiting){zn("\u8BF7\u5148\u5B8C\u6210\u5F53\u524D\u64CD\u4F5C");return}if(R.time<rn&&R.gate===2){gx(),nf(410);return}let i=Ln[R.gate];i&&(R.time<265&&i[0]>=265&&(R.neon=!1),Xe.reset(),Pi=-1,gi=0,Ii="",R.time=i[0],R.pulse=0,Ji(He.third),mi=0,nf(420),Gt())}function dx(){Wn=zp[(zp.indexOf(Wn)+1)%zp.length],Dn("speed",Wn+"\xD7"),zn("\u6D41\u7A0B\u901F\u5EA6\u3000"+Wn+"\xD7")}function Hp(){if(mr.blocked()){mr.retry();return}At.mute=!At.mute,al("options",At),Xe.level(),mr.update(),jp(),!At.mute&&lt==="playing"&&Xe.start()}function jp(){let i=ve("audio");i.firstChild.firstChild.setAttribute("href",At.mute||mr.blocked()?"#soundOff":"#soundOn"),i.title=mr.blocked()?"\u64AD\u653E\u9996\u9875\u97F3\u4E50 (M)":At.mute?"\u6253\u5F00\u58F0\u97F3 (M)":"\u9759\u97F3 (M)",i.setAttribute("aria-label",i.title),i.classList.toggle("readyToPlay",mr.blocked())}function Jp(i,e){let t=Aa.findLastIndex(s=>s[0]<=e),n=Aa[t];if(n&&n[0]>i){let s=String(n[0]),r=Zi.voices[s],o=Ln[R.gate]?.[0]??927;Pi=t;let c=Aa[t+1]?.[0]??926;if(r){let l=Math.max(.1,Math.min(c,o)-n[0]-.09),a=Math.min(Wn===1?1.06:1.25,Math.max(1,r.duration/l)*Math.pow(Wn,.54));Xe.cue(s,a),gi=Math.min(c,o)}}for(let[s,r,o=.49,c=1,l=0]of jS){if(s>e)break;s>i&&Xe.play(r,o,c,l)}e>=174.3&&i<174.3&&R.imprint&&(Xe.cue("v13",Math.min(1.45,Wn)),Pi=-1,gi=179)}function px(i){if(!At.autoplay||R.time>=911&&qs.busy)return Kt.reset(),!1;if(!Kt.update(Op(R),i))return!1;if(R.waiting?.[4])return!0;if(Kt.key==="test"&&Math.abs(R.cursor-.5)>.14)return!1;let t=Kt.correct(R);return ms(t),!1}function $p(){let i=ve("countdown"),e=lt==="playing"&&ei(R.chamber);if(i.hidden=Kt.key==="answer"||!(At.autoplay&&Kt.key&&lt==="playing"&&Op(R)===Kt.key),i.hidden)return;let t=e?ve("visorPanel"):Kt.key==="fitting"?ve("fitDone"):ve("action");i.parentNode!==t&&t.append(i);let n=Math.ceil(Kt.left),s=e?Wi(R.chamber)?"\u9009\u62E9":R.chamber.mode==="confirm"?"\u590D\u8FF0":"\u7B54\u9898":"\u6267\u884C",r=Kt.active?"\u81EA\u52A8\u6267\u884C\u4E2D":Kt.key==="fitting"?n+" \u79D2":n+" \u79D2\u540E\u81EA\u52A8"+s;r!==i.lastChild.textContent&&(i.lastChild.textContent=r),i.style.setProperty("--left",Kt.left/Kt.total*360+"deg")}function tw(i,e){if(R.boarding){let h=R.boarding.sec,u=Math.floor(R.phase/Math.PI),f=Ip(R,He,i);u!==Math.floor(R.phase/Math.PI)&&R.walk>.2&&Xe.play(u%2?"step":"step2",.32);for(let[d,p,x,g]of[[1.18,"lower",.22,1.47],[2.43,"latch",.43,1],[Fu,"carriage",.41,1.48],[Qc,"stop",.42,1.04],[4.93,"seal",.33,1]])h<d&&R.boarding.sec>=d&&Xe.play(p,x,g);f&&(R.boarding=null,R.time=46,R.gate=1,R.pulse=0,R.x=R.z=0,R.angle=Math.PI,Ii="",Pi=-1,gi=0,Ji(He.third),Jp(45.95,46),Xe.sync(46),Gt());return}if(H1(He,i),Xe.face(He.third||R.chamber?0:R.time<46?Xu(R,He):He.headYaw),R.chamber){let h=R.chamber,u=h.node,f=h.retry;if(Sp(h,Gi(h)||vu(h)||h.mode==="exit"||h.mode==="answer"?e:i,Wn,Xe),u!==h.node&&h.mode==="align"&&Ki(),R.time=rn+h.sec,h.sec>=74){xx();return}(u!==h.node||f!==h.retry)&&Gt(),gr.tick(e,Kt.key==="answer"?Kt.left:1/0)||px(h.mode==="answer"&&Kt.key!=="answer"?h.age:e),R.real+=i,Xe.sync(R.time,h.sec,h);return}let t=R.time,n=Number(pi.has("KeyD")||pi.has("ArrowRight"))-Number(pi.has("KeyA")||pi.has("ArrowLeft"))+Ci.x,s=Number(pi.has("KeyS")||pi.has("ArrowDown"))-Number(pi.has("KeyW")||pi.has("ArrowUp"))+Ci.y;if(t<46){G1(R,He,n,s,i,pi.has("ShiftLeft")||pi.has("ShiftRight"));let h=Math.floor(R.phase/Math.PI);if(h!==Wp){let u=h%2;R.walk>.18&&Xe.play(u?"step":"step2",(.37+.14*R.jog)*R.walk,1+.04*R.jog+Math.random()*.052,u?-.12:.12),Wp=h}}else t>=902&&t<911&&(R.spin=Math.max(-.58,Math.min(.58,R.spin+n*i*1.1)),R.lift=Math.max(-.13,Math.min(.3,R.lift-s*i*.25)));let r=!At.mute&&!Xe.speech.paused&&!Xe.speech.ended,o=gi&&t+i*Wn>=gi&&t<gi&&r,c=t>=703.25&&t<710.05;if(R.advance(i,o?0:c?Math.min(Wn,1.35):Wn),!Mx(t))return;let l=R.waiting;if(l?.[1]==="pose"&&R.remark){let h=R.remark;h.age+=e,!h.active&&h.age>=h.delay&&Xe.remaining(Xe.line)<=0&&(h.active=!0,h.age=0,Xe.cue(h.id))}let a=px(e);if(!(lt!=="playing"||R.boarding)){if(l?.[4]){let h=l[1]==="mark",u=R.hold,f=!!ti||a;R.hold=f?R.hold+i:h?R.hold:Math.max(0,R.hold-i*2),h&&(R.laserOn=f,Xe.marking(f,R.hold/l[4]),Math.floor(2*R.hold)!==Math.floor(2*u)&&Gt()),R.hold>=l[4]&&ms()}if(t>=55&&t<55.1&&Xe.inhale(R.time===55?so(55,R.hold):0),Xe.sync(R.time),(t>=191&&t<236||t>=495&&t<531||t>=429&&t<443||t>=560&&t<579||t>=769&&t<797)&&Xp<R.real){let h=t<250||t>=560&&t<590?"water":t<460?"mist":t<550?"fan":"button";Xe.play(h,h==="button"?.085:.207,t>490&&t<550?.67+R.fan/133:.91),Xp=R.real+(h==="water"?3.91:h==="button"?1.61:2.43)}}}function Mx(i,e=!1){if(i<265&&R.time>=265&&(R.neon=!1),i<rn&&R.time>=rn)return gx(),!1;if(Xi(i)!==Xi(R.time)&&(Xi(R.time)===Xi(707)?Ki():He.third||R.time<267||R.time>=902?Ji(He.third):Ki(),Gt()),Math.floor(i/5)!==Math.floor(R.time/5)&&Gt(),R.time>=926)return $S(),!1;Jp(e?Math.max(i,R.time-.05):i,R.time);let t=R.waiting;return t&&t[1]!==Ii&&(Ii=t[1],qs.current()||Xe.cue(Ii),Ii==="pose"&&yx(!1),Gt(),Ii==="fitting"&&Ki(),!He.third&&["pose","test","light","price"].includes(Ii)&&Ki()),!0}function bx(){ve("effect").style.background="",it("words",!1),it("breathing",!1),it("glassTag",!1)}function Sx(i){let e=Vs(i),t=ei(i),n=Gi(i);wx(R.time),ve("hud").setAttribute("aria-label",Mp(i)),it("time",!1),it("speed",!n),it("reticle",!1),it("stick",!1),it("action",!!e&&!t),it("picker",!1),it("meter",!1),it("skip",At.showSkip&&!n&&!Wi(i)),ve("skip").firstChild.textContent="\u8DF3\u8FC7\u76EE\u955C",it("hint",!t&&R.real<mi),ve("hud").className="playing chamber"+(e&&!t?" busy":"")+(t?" linked":"")+(n?" locking":"");let s=xa(i.sec,i.keepVisor),r=ve("visorSeal"),o=i.sec,c=Xg(o);it("visorComplete",!He.third&&c>0),c&&(ve("visorComplete").style.opacity=c);let l=!i.keepVisor&&o>66.13&&o<68;if(r.hidden=He.third||!l&&(o<6.36||o>25),!r.hidden){let d=l?I(o,66.13,66.59)-I(o,66.76,67.64):I(o,7.41,7.91)-I(o,8.16,8.81);r.style.setProperty("--closing",-100+(l?0:24*I(o,6.36,7.68))+d*(l?102:78)+"%"),r.style.setProperty("--rim",l?1-I(o,66.13,67.1):I(o,6.76,7.93)*(1-I(o,21,25))),r.style.opacity=l?1-I(o,67.38,68):1-I(o,21,25)}ve("hud").classList.toggle("external",He.third),it("optics",!He.third&&s>.68||He.third&&t&&!!e),ve("optics").style.opacity=I(s,.68,.9),Kp(i,!He.third),e&&!t&&(Dn("instruction",e[2]),Dn("useText",e[1]),ve("use").style.setProperty("--amount","0%"));let a=_p(i);a?Yi(a.id,a.age):Yi(!He.third&&(i.mode==="question"||i.mode==="speak")?"":i.voice,i.age);let h=i.mode==="confirm"||i.mode==="speak",u=d=>At.captions?Zi.actions[d]:Zi.voices[d].ja,f=ve("subtitle").hidden?"":ve(At.captions?"line":"jaLine").textContent;R.reflectedLine=!At.captions&&!At.jaCaptions?"":h?u("cvOath"+(i.slot+1)):a&&f?f:i.mode==="question"||i.mode==="answer"?u("cvQ"+(i.slot+1)):f,ve("optics").dataset.phase=i.mode,ve("subtitle").style.setProperty("--spoken",Math.min(1,a?a.age/Zi.voices[a.id].duration:i.age/Math.max(.01,i.span)))}function wx(i){let e=i<180?_u(i):0,t=I(i,118,124)*(1-I(i,140,145)),n=I(i,194,206)*(1-I(i,228,250)),s=(u,f,d,p)=>I(i,u,f)*(1-I(i,d,p)),r=s(788,817,883,899)*.31,o=Math.max(e*.118,t*.16,n*.16),c=(He.third?0:1)*s(562,567,571,576),l=s(326,331,351,354)*.14+s(493,501,528,534)*.17+s(655,657,666.5,669.2)*.085,a=i<470?"84,175,255":i<548?"249,156,55":i<661?"255,55,102":i<666.65?"76,218,252":"81,246,180";ve("effect").style.background="linear-gradient(rgba(0,0,5,"+r+"),rgba(0,0,5,"+r+")),radial-gradient(ellipse at center,rgba(104,21,131,"+o+"),rgba(160,25,123,"+Math.min(.77,o*1.8)+")),radial-gradient(ellipse,transparent 43%,rgba("+a+","+l+")),linear-gradient(0deg,rgba(6,9,17,"+c*.86+"),rgba(13,29,47,"+c*.31+"))",mx.draw(i);let h=so(i,R.hold);it("breathing",h>0),h&&(ve("breathing").style.opacity=h*(He.third?.4:1),ve("breathing").style.setProperty("--breath",h)),it("glassTag",i>750&&i<901&&!He.third&&He.focus>.25),ve("glassTag").style.opacity=.83*He.focus}function Tx(){qs.update(R);let i=R.waiting?.[1]==="fitting";il.draw(i);let e=R.boarding?el(R.boarding).join:0;it("seatScan",e>0&&e<1),e&&(ve("seatScan").style.top=e*100+"%"),He.third&&!Ra()&&Ji(),it("camera",Ra());let t=!R.chamber&&R.time>=kn;it("neonEyes",t),it("chip",t&&!He.third);let n=ve("chip");n.getAttribute("aria-pressed")!==String(R.chipMark)&&(n.setAttribute("aria-pressed",String(R.chipMark)),n.title=R.chipMark?"\u9690\u85CF\u989D\u5934\u7EB9\u8DEF":"\u663E\u793A\u989D\u5934\u7EB9\u8DEF");let s=ve("neonEyes");s.getAttribute("aria-pressed")!==String(R.neon)&&(s.setAttribute("aria-pressed",String(R.neon)),s.title=R.neon?"\u5173\u95ED\u9713\u8679\u773C":"\u5F00\u542F\u9713\u8679\u773C");let r=R.waiting?.[1]==="pose";if(it("focus",!i&&!r&&!He.third&&!R.boarding&&!ei(R.chamber)&&!vu(R.chamber)),it("faces",r),R.chamber){Sx(R.chamber);return}it("visorSeal",!1),it("visorComplete",!1),Kp(null),it("speed",!0),it("optics",!!R.keepVisor&&!He.third),R.keepVisor&&(ve("optics").style.opacity=i?.23:.4),ve("skip").firstChild.textContent="\u4E0B\u4E2A\u64CD\u4F5C";let o=R.time,c=Xi(o),l=ya[c],a=o<46?R.near&&!R.boarding?Ln[0]:null:R.returning?Ln.at(-1):R.waiting,h=o>=kn&&o<180;if(ve("hud").setAttribute("aria-label",h?o>=166?"\u6392\u6C14\u79FB\u9001":R.imprint?"\u955C\u4E2D\u82CF\u9192":"\u5F15\u5BFC\u7ED3\u675F":c===1&&o<55?"\u91CA\u653E\u6C14\u4F53":l[1]),ve("time").firstChild.textContent=Zc(o),ve("time").lastChild.textContent=R.readout,it("stick",gs&&!R.boarding&&(o<46||o>=902&&o<911)),it("action",!!a&&!i),it("time",!i&&c!==1),it("skip",At.showSkip&&o>=46&&!R.waiting&&!R.returning),it("reticle",!He.third&&!a&&He.inspect===0&&o<46&&!R.boarding),R.boarding?(ve("hud").setAttribute("aria-label",R.boarding.sec<Fu?"\u6B63\u5728\u5165\u5EA7":R.boarding.sec<Qc?"\u5EA7\u6905\u8F6C\u5411":"\u542F\u52A8\u8BBE\u5907"),ve("time").lastChild.textContent="02  /  \u5DF2\u8FDE\u63A5"):R.real>mi&&o<46&&!R.near&&Dn("hint",R.z<-1.08?"\u7ED5\u56DE\u5EA7\u6905\u6B63\u9762\u5165\u5EA7":"\u8D70\u5411\u4E2D\u95F4\u7684 02 \u53F7\u7A7A\u4F4D"),it("hint",!R.boarding&&(R.real<mi||o<46&&!R.near)),ve("hud").className="playing"+(i?" fitting":a?" busy":"")+(o>=911?" showroom":"")+(r?" posing":""),a){let u=a[1],f=u==="pose"||u==="fan",d=u==="test"||u==="fan";Dn("instruction",R.returning?"\u5373\u5C06\u56DE\u6536\u3000\xB7\u3000"+Math.ceil(926-o)+" \u79D2":u==="chair"?"02\u3000/\u3000\u7A7A\u4F4D":gs&&u==="light"?"\u6447\u6746\u8C03\u8282\u65B9\u5411\u4E0E\u9AD8\u5EA6":r&&R.keepVisor&&R.faceView?"\u8868\u60C5\u9884\u89C8 \xB7 \u76EE\u955C\u6682\u65F6\u9690\u85CF":gs&&r?"\u70B9\u9009\u59FF\u52BF\u6216\u8868\u60C5\u9884\u89C8":a[2]===a[3]?"":a[3]),Dn("useText",R.returning?"\u53D6\u6D88\u56DE\u6536":a[2]),ve("use").style.setProperty("--amount",(a[4]?R.hold/a[4]:R.returning?(o-920)/6:0)*100+"%"),it("picker",f),it("meter",d),(f||d)&&ve("hud").classList.add("adjust"),f&&Dn("value",u==="pose"?Us[R.pose]:R.fan+" %"),r?(Dn("faceValue",fa[R.expression]),ve("poseView").setAttribute("aria-pressed",String(!R.faceView)),ve("faceView").setAttribute("aria-pressed",String(!!R.faceView)),ve("poseView").disabled=!1):f&&(ve("poseView").disabled=!0),d&&(ve("meter").className=u==="test"?"scan":"",ve("meter").lastChild.style.left=100*(u==="test"?R.cursor:R.fan/100)+"%")}qs.current()?Yi(qs.current(),Xe.speech.currentTime):R.returning?Yi("return",o-920):r&&R.remark?.active?Yi(R.remark.id,R.remark.age):a&&a[1]!=="chair"?Yi(a[1]==="price"&&Xe.line==="cancel"?"cancel":a[1],R.pulse):o>700&&o<707?Yi(Xe.line==="marked"?"marked":"",o-700):o<46?Yi(R.boarding?"":"chair",R.real):o>=174.3&&o<180&&R.imprint?Yi("v13",o-174.3):Pi>=0?Yi(String(Aa[Pi][0]),o-Aa[Pi][0]):Yi("",0),wx(o)}function Ax(i,e){if(lt==="protocol"&&Xs!==null){Xs+=e,Xs>=(rl.matches?.13:.67)&&(Xs=null,ol(26));return}if(lt==="playing")tw(i,e),lt==="playing"&&(Tx(),ZS(R,i,rl.matches,He.third));else if(lt==="finale"){let t=R.coda;R.coda+=e,R.real+=i,xr.update(t,R.coda),R.coda>=xr.end&&qp()}else lt==="menu"&&(R.real+=i);$p(),ji&&it("skipLine",!!_x())}function Ex(i){let e=document.hidden?0:Math.max(0,Math.min(.5,(i-ef)*.001)),t=Math.min(.12,e);ef=i,Ax(t,e),(lt==="menu"||lt==="playing")&&yn.draw(R,lt,He,t),lt==="finale"&&(R.coda<4.8&&yn.draw(R,lt,He,t),xr.draw(R.coda,rl.matches)),requestAnimationFrame(Ex)}function nw(){let i=(a,h)=>ve(a).onclick=()=>{document.activeElement.blur(),h()};kp(),addEventListener("resize",kp),i("rotate",()=>{Gp=!Gp,kp()}),i("chip",()=>{lt!=="playing"||He.third||R.chamber||R.time<kn||(R.chipMark=!R.chipMark,Gt())}),i("neonEyes",()=>{lt!=="playing"||R.chamber||R.time<kn||(R.neon=!R.neon,Xe.play("button",.32,R.neon?1.19:.93),zn(R.neon?"\u9713\u8679\u773C\u5DF2\u5F00\u542F":"\u9713\u8679\u773C\u5DF2\u5173\u95ED",1.24),Gt())}),it("full",document.fullscreenEnabled),i("start",Vp),i("again",Vp),i("confirmProtocol",QS),i("endNow",qp),i("defer",()=>{Xs===null&&Ta()}),i("resume",()=>{let a=sl("save");a&&ol(a.time,a)}),i("pick",()=>Ws("chapters","menu")),i("prefs",()=>Ws("options","menu")),i("close",Ju),i("goOn",Ju),i("pauseButton",()=>Ws("pauseMenu"));let e=(a,h)=>ol(a===707?704.04:a,{imprint:a>=180&&!!(h?.imprint||h?.chamber?.written),neon:a>=265&&h?.time>=265&&!(a<691&&h.time>=691)?h.neon:void 0,keepVisor:a>=180&&!!h?.keepVisor,visorOpen:a>=707&&!!h?.visorOpen,...a>=707&&h?.kit?{kit:{...h.kit}}:{},pose:a>=326?h?.pose??0:0,expression:a>=326?h?.expression??0:0,chipMark:a>=180?h?.chipMark??!0:!0,cameraVersion:3});i("home",Ta),i("finish",Ta),i("gallery",()=>e(912,R)),i("settings",()=>Ws("options","pause")),i("selectFromPause",()=>Ws("chapters","pause")),i("replay",()=>R.time>=rn&&R.time<180?Yp():e(ya[Xi(R.time)][0],R));let t=null;ve("focus").onpointerdown=a=>{t=a.timeStamp},ve("focus").oncontextmenu=a=>a.preventDefault(),ve("focus").onpointercancel=()=>{t=null},ve("focus").onpointerup=a=>{t!==null&&a.timeStamp-t>=430&&(Ki(),t=null)},ve("focus").onclick=a=>{ve("focus").blur(),(!a.detail||t!==null)&&lx(),t=null},i("camera",hx),i("speed",dx),i("skip",fx),i("audio",Hp),ji?i("skipLine",ux):(ve("skipLine").remove(),ve("lineHelp").remove()),i("full",()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>{})});let n=ya.slice();n.splice(2,0,[rn,"\u76EE\u955C\u540C\u6B65"]),i("backRoutes",Ju);for(let[a,h,u,f]of JS){let d=document.createElement("button");d.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+f+'"/></svg><b>'+h+"</b><small>"+u+'</small><svg aria-hidden="true"><use href="#arrow"/></svg>',d.onclick=()=>{d.blur(),Yp(a)},ve("visorParts").append(d)}for(let[a,[h,u]]of n.entries()){let f=document.createElement("button"),d=Yc(a+1);f.dataset.number=d,f.innerHTML="<i>"+d+"</i><b>"+u+"</b><time>"+Zc(h)+'</time><svg aria-hidden="true"><use href="#arrow"/></svg>',h===rn&&(f.querySelector("time").textContent="\u5206\u6BB5"),f.onclick=()=>{f.blur(),h===26?Vp():h===rn?Zp(!0):e(h,sl("save"))},ve("list").children[a<4?0:a<9?1:2].append(f)}it("skipHelp",At.showSkip);for(let a of["voiceVolume","effectVolume","musicVolume","captions","jaCaptions","autoplay","showSkip","captionSize","sensitivity"]){let h=ve(a),u=h.type==="checkbox"?"checked":"value";h[u]=At[a],h.type==="range"&&ix(h,()=>go),h.oninput=()=>{At[a]=h.type==="range"?Number(h.value):h[u],Xe.level(),al("options",At),a==="musicVolume"&&mr.update(),a==="autoplay"&&Kt.reset(),a==="showSkip"&&it("skipHelp",At.showSkip)}}jp(),i("less",()=>Qu(-1)),i("more",()=>Qu(1)),i("prevFace",()=>$u(-1)),i("nextFace",()=>$u(1)),i("poseView",()=>sf(!1)),i("faceView",()=>sf(!0)),i("fitDone",()=>ms()),i("repeatLine",()=>ms()),gr.bind();let s=ve("use"),r=a=>{ti==="pointer"+a.pointerId&&(ti=!1)};s.onpointerdown=a=>{a.button!==0||ti||(a.preventDefault(),s.setPointerCapture(a.pointerId),ms(void 0,"pointer"+a.pointerId))},s.onpointermove=a=>{if(ti!=="pointer"+a.pointerId)return;let h=s.getBoundingClientRect();(a.clientX<h.left-9||a.clientX>h.right+9||a.clientY<h.top-9||a.clientY>h.bottom+9)&&r(a)},s.onlostpointercapture=s.onpointerup=s.onpointercancel=r,s.onclick=a=>{a.detail===0&&!R.waiting?.[4]&&ms()},window.addEventListener("keydown",a=>{let h=a.code;if(!(a.altKey||a.ctrlKey||a.metaKey)){if(ji&&h==="KeyN"&&!a.repeat){ux();return}if(lt==="finale"){h==="Escape"||h==="Enter"||h==="Space"?(a.preventDefault(),a.repeat||qp()):h==="KeyM"&&!a.repeat&&Hp();return}if(lt==="protocol"){h==="Escape"&&Xs===null&&Ta(),(h==="Enter"||h==="Space")&&(a.preventDefault(),a.repeat||(document.activeElement===ve("defer")?ve("defer"):ve("confirmProtocol")).click());return}if(lt==="playing"){if(!a.repeat&&qs.key(h)){a.preventDefault();return}if(a.target.closest?.("#dollVoices")&&["Space","Enter"].includes(h))return}if(h==="Escape"&&!a.repeat){lt==="playing"?Ws("pauseMenu"):lt==="modal"&&Ju();return}if(lt!=="modal"){if(h==="KeyM"&&!a.repeat&&Hp(),lt==="menu"&&h==="Enter"){a.preventDefault(),a.repeat||(document.activeElement?.matches("button")?document.activeElement:ve("start")).click();return}lt==="playing"&&(["KeyE","Space","Enter","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(h)&&a.preventDefault(),!(R.boarding||a.repeat)&&(gr.key(h,a.target)||(pi.add(h),!(R.waiting?.[1]==="fitting"&&il.key(h))&&(/^(Key[WASDQR]|Arrow)/.test(h)&&Xc(R.chamber),["KeyE","Enter","Space"].includes(h)&&!ti&&ms(void 0,h),h==="KeyV"&&hx(),h==="KeyQ"&&!ei(R.chamber)&&lx(),h==="KeyG"&&fx(),h==="KeyF"&&dx(),h==="KeyR"&&!ei(R.chamber)&&(He.third?Ji(!0):Ki()),["KeyA","ArrowLeft"].includes(h)&&Qu(-1),["KeyD","ArrowRight"].includes(h)&&Qu(1),h==="ArrowUp"&&$u(-1),h==="ArrowDown"&&$u(1),Wi(R.chamber)&&["Digit1","Digit2"].includes(h)&&ms(Number(h.slice(-1))-1)))))}}}),window.addEventListener("keyup",a=>{gr.release(a.code),pi.delete(a.code),ti===a.code&&(ti=!1)}),window.addEventListener("blur",rf),document.addEventListener("visibilitychange",()=>{document.hidden&&lt==="playing"?Ws("pauseMenu"):lt==="finale"&&(document.hidden?Xe.stop():(ef=performance.now(),Xe.start(),Xe.resumeLine()))}),window.addEventListener("pagehide",()=>{lt==="playing"&&Gt()});let o=ve("game"),c=null;o.oncontextmenu=s.oncontextmenu=a=>a.preventDefault(),o.onpointerdown=a=>{if(!(lt!=="playing"||R.boarding||c||a.button!==0)){if(!He.third&&ei(R.chamber)){Xc(R.chamber);return}if(qs.open){qs.close();return}o.setPointerCapture(a.pointerId),c={x:a.clientX,y:a.clientY,distance:0,id:a.pointerId,start:a.timeStamp,gate:R.gate}}},o.onpointermove=a=>{if(lt!=="playing"||c?.id!==a.pointerId)return;if(!He.third&&ei(R.chamber)){c=null,Xc(R.chamber);return}let[h,u]=cx(a.clientX-c.x,a.clientY-c.y),f=At.sensitivity*(gs?16e-5:106e-6);c.distance+=Math.abs(h)+Math.abs(u),c.x=a.clientX,c.y=a.clientY,R.waiting?.[1]==="fitting"?(il.spin(h*(gs?.014:.009)*(He.third?1:-1)),He.third&&(He.pitch=Math.max(-.58,Math.min(.45,He.pitch+u*f)))):V1(He,R.time,h*f,u*f)},o.onpointerup=a=>{if(c?.id!==a.pointerId)return;let h=c.distance<6&&a.timeStamp-c.start<400&&c.gate===R.gate;c=null,lt==="playing"&&(R.waiting?.[1]==="fitting"?h?il.key("KeyQ"):Gt():h&&!R.waiting?.[4]&&R.waiting?.[1]!=="pose"&&!ei(R.chamber)&&(!gs||R.time>=46)&&ms())},o.onlostpointercapture=o.onpointercancel=a=>{c?.id===a.pointerId&&(c=null)},o.onwheel=a=>{if(lt==="playing"){if(!He.third&&ei(R.chamber)){Xc(R.chamber);return}if(R.waiting?.[1]==="fitting"&&!He.third){a.deltaY<0!=!!R.kitClose&&il.key("KeyQ");return}He.third?He.zoom=Math.max(.53,Math.min(1.21,He.zoom+a.deltaY*.001)):cl(He.inspect-a.deltaY*.0025)}};let l=ve("stick");l.onpointerdown=a=>{Ci.pointer=a.pointerId,l.setPointerCapture(a.pointerId),l.onpointermove(a)},l.onpointermove=a=>{if(a.pointerId!==Ci.pointer)return;let h=l.getBoundingClientRect(),[u,f]=cx(a.clientX-h.left-h.width/2,a.clientY-h.top-h.height/2),d=Math.max(32,Math.hypot(u,f));Ci.x=u/d,Ci.y=f/d,l.firstChild.style.transform="translate("+u/d*27+"px,"+f/d*27+"px)"},l.onpointerup=l.onpointercancel=()=>{Ci.x=Ci.y=0,Ci.pointer=null,l.firstChild.style.transform=""},o.addEventListener("webglcontextlost",a=>{a.preventDefault(),lt==="playing"&&Gt(),xo("loading"),Dn("loadText","\u56FE\u5F62\u4E0A\u4E0B\u6587\u5DF2\u6682\u505C\uFF0C\u6B63\u5728\u6062\u590D")}),o.addEventListener("webglcontextrestored",()=>location.reload())}async function iw(){nw();let i=async(e,t)=>{Fp(ji?e:81+.19*e,t),await new Promise(n=>setTimeout(n,0))};await i(17,"\u6B63\u5728\u542F\u52A8\u5B9E\u9A8C\u5BA4"),yn=await Y1(ve("game"),Zi.model,Zi.visor,i),await i(97,"\u6B63\u5728\u70B9\u4EAE\u5C55\u53F0"),yn.draw(R,"menu",He,0),$1(),Ta(),location.hash==="#lab-check"&&(window.lab={start:ol,visit:Yp,run:()=>R,view:He,mode:()=>lt,stats:()=>yn.renderer.info.render,step:ji?Ax:void 0,camera:()=>({fov:yn.cam.fov,yaw:yn.cam.rotation.y,heading:yn.hero.model.rotation.y-Math.PI,offset:yn.cam.rotation.y-yn.hero.model.rotation.y+Math.PI,eyes:yn.hero.fx.imprint.value,blink:yn.hero.fx.blink.value.toArray(),visor:yn.hero.joint.Head.getObjectByName("CyberVisor").visible,flower:yn.hero.joint.Lily.visible,exit:yn.exit.visible&&yn.exit.parent.visible,chip:yn.hero.joint.Head.getObjectByName("ControlChip").visible,jaw:["MouthSphere","CheekLink_L","CheekLink_R","ChinRail"].map(e=>yn.hero.joint.Head.getObjectByName(e).visible),wrists:["HandL","HandR"].map(e=>{let{model:t,joint:n}=yn.hero;return t.worldToLocal(n[e].getWorldPosition(t.position.clone())).toArray()})})}),requestAnimationFrame(Ex)}iw().catch(i=>{Dn("loadText","\u573A\u666F\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u542F\u7528\u6D4F\u89C8\u5668\u786C\u4EF6\u52A0\u901F\u3002 "+i.message),console.error(i)});})();

}
