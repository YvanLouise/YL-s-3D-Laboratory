function launchDollLine(){
(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var r0=0,hd=1,o0=2;var ud=1,a0=2,as=3,yn=0,En=1,Kt=2,Ns=0,Lr=1,dn=2,fd=3,dd=4,c0=5,tr=100,l0=101,h0=102,u0=103,f0=104,d0=200,p0=201,m0=202,g0=203,ql=204,Yl=205,x0=206,y0=207,v0=208,_0=209,M0=210,b0=211,S0=212,w0=213,T0=214,xh=0,yh=1,vh=2,Dr=3,_h=4,Mh=5,bh=6,Sh=7,wh=0,A0=1,E0=2,Us=0,R0=1,C0=2,I0=3,P0=4,L0=5,D0=6,N0=7,Zf="attached",U0="detached",pd=300,to=301,no=302,Th=303,Ah=304,Uc=306,ns=1e3,es=1001,Wo=1002,wn=1003,Eh=1004;var io=1005;var Tn=1006,ia=1007;var Wi=1008;var li=1009,md=1010,gd=1011,sa=1012,Rh=1013,ar=1014,Ai=1015,cr=1016,Ch=1017,Ih=1018,ra=1020,xd=35902,yd=35899,vd=1021,_d=1022,hi=1023,Xo=1026,oa=1027,aa=1028,Ph=1029,Md=1030,Lh=1031;var Dh=1033,Fc=33776,Oc=33777,kc=33778,Bc=33779,Nh=35840,Uh=35841,Fh=35842,Oh=35843,kh=36196,Bh=37492,zh=37496,Vh=37808,Hh=37809,Gh=37810,Wh=37811,Xh=37812,qh=37813,Yh=37814,jh=37815,Kh=37816,Zh=37817,Jh=37818,$h=37819,Qh=37820,eu=37821,tu=36492,nu=36494,iu=36495,su=36283,ru=36284,ou=36285,au=36286;var Nr=2300,Ur=2301,Xl=2302,Jf=2400,$f=2401,Qf=2402,F0=2500;var bd=0,zc=1,ca=2,O0=3200,k0=3201;var cu=0,B0=1,Fs="",Ht="srgb",An="srgb-linear",nc="linear",Ot="srgb";var Ir=7680;var ed=519,z0=512,V0=513,H0=514,Sd=515,G0=516,W0=517,X0=518,q0=519,jl=35044,Vc=35048;var wd="300 es",Vi=2e3,ic=2001;var Es=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xm=1234567,$a=Math.PI/180,Fr=180/Math.PI;function wi(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ln[n&255]+Ln[n>>8&255]+Ln[n>>16&255]+Ln[n>>24&255]+"-"+Ln[e&255]+Ln[e>>8&255]+"-"+Ln[e>>16&15|64]+Ln[e>>24&255]+"-"+Ln[t&63|128]+Ln[t>>8&255]+"-"+Ln[t>>16&255]+Ln[t>>24&255]+Ln[i&255]+Ln[i>>8&255]+Ln[i>>16&255]+Ln[i>>24&255]).toLowerCase()}function yt(n,e,t){return Math.max(e,Math.min(t,n))}function Td(n,e){return(n%e+e)%e}function iy(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function sy(n,e,t){return n!==e?(t-n)/(e-n):0}function Qa(n,e,t){return(1-t)*n+t*e}function ry(n,e,t,i){return Qa(n,e,1-Math.exp(-t*i))}function oy(n,e=1){return e-Math.abs(Td(n,e*2)-e)}function ay(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function cy(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function ly(n,e){return n+Math.floor(Math.random()*(e-n+1))}function hy(n,e){return n+Math.random()*(e-n)}function uy(n){return n*(.5-Math.random())}function fy(n){n!==void 0&&(xm=n);let e=xm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function dy(n){return n*$a}function py(n){return n*Fr}function my(n){return(n&n-1)===0&&n!==0}function gy(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function xy(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function yy(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),h=o((e+i)/2),u=r((e-i)/2),f=o((e-i)/2),d=r((i-e)/2),p=o((i-e)/2);switch(s){case"XYX":n.set(a*h,l*u,l*f,a*c);break;case"YZY":n.set(l*f,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*f,a*h,a*c);break;case"XZX":n.set(a*h,l*p,l*d,a*c);break;case"YXY":n.set(l*d,a*h,l*p,a*c);break;case"ZYZ":n.set(l*p,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Bi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ft(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var lr={DEG2RAD:$a,RAD2DEG:Fr,generateUUID:wi,clamp:yt,euclideanModulo:Td,mapLinear:iy,inverseLerp:sy,lerp:Qa,damp:ry,pingpong:oy,smoothstep:ay,smootherstep:cy,randInt:ly,randFloat:hy,randFloatSpread:uy,seededRandom:fy,degToRad:dy,radToDeg:py,isPowerOfTwo:my,ceilPowerOfTwo:gy,floorPowerOfTwo:xy,setQuaternionFromProperEuler:yy,normalize:Ft,denormalize:Bi},_e=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(yt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(yt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},It=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=p,e[t+3]=x;return}if(u!==x||l!==f||c!==d||h!==p){let g=1-a,m=l*f+c*d+h*p+u*x,_=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){let S=Math.sqrt(y),w=Math.atan2(S,m*_);g=Math.sin(g*w)/S,a=Math.sin(a*w)/S}let v=a*_;if(l=l*g+f*v,c=c*g+d*v,h=h*g+p*v,u=u*g+x*v,g===1-a){let S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+h*u+l*d-c*f,e[t+1]=l*p+h*f+c*u-a*d,e[t+2]=c*p+h*d+a*f-l*u,e[t+3]=h*p-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),f=l(i/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(yt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ym.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ym.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(yt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return vf.copy(this).projectOnVector(e),this.sub(vf)}reflect(e){return this.sub(vf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(yt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vf=new D,ym=new It,gt=class n{constructor(e,t,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],p=i[8],x=s[0],g=s[3],m=s[6],_=s[1],y=s[4],v=s[7],S=s[2],w=s[5],A=s[8];return r[0]=o*x+a*_+l*S,r[3]=o*g+a*y+l*w,r[6]=o*m+a*v+l*A,r[1]=c*x+h*_+u*S,r[4]=c*g+h*y+u*w,r[7]=c*m+h*v+u*A,r[2]=f*x+d*_+p*S,r[5]=f*g+d*y+p*w,r[8]=f*m+d*v+p*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,p=t*u+i*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=u*x,e[1]=(s*c-h*i)*x,e[2]=(a*i-s*o)*x,e[3]=f*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(_f.makeScale(e,t)),this}rotate(e){return this.premultiply(_f.makeRotation(-e)),this}translate(e,t){return this.premultiply(_f.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},_f=new gt;function Ad(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function qo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Y0(){let n=qo("canvas");return n.style.display="block",n}var vm={};function Yo(n){n in vm||(vm[n]=!0,console.warn(n))}function j0(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var _m=new gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mm=new gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vy(){let n={enabled:!0,workingColorSpace:An,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ot&&(s.r=As(s.r),s.g=As(s.g),s.b=As(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ot&&(s.r=Go(s.r),s.g=Go(s.g),s.b=Go(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Fs?nc:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Yo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Yo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[An]:{primaries:e,whitePoint:i,transfer:nc,toXYZ:_m,fromXYZ:Mm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ht},outputColorSpaceConfig:{drawingBufferColorSpace:Ht}},[Ht]:{primaries:e,whitePoint:i,transfer:Ot,toXYZ:_m,fromXYZ:Mm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ht}}}),n}var bt=vy();function As(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Go(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var To,Kl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{To===void 0&&(To=qo("canvas")),To.width=e.width,To.height=e.height;let s=To.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=To}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=qo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=As(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(As(t[i]/255)*255):t[i]=As(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},_y=0,jo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_y++}),this.uuid=wi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Mf(s[o].image)):r.push(Mf(s[o]))}else r=Mf(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Mf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Kl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var My=0,bf=new D,fn=class n extends Es{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=es,s=es,r=Tn,o=Wi,a=hi,l=li,c=n.DEFAULT_ANISOTROPY,h=Fs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:My++}),this.uuid=wi(),this.name="",this.source=new jo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(bf).x}get height(){return this.source.getSize(bf).y}get depth(){return this.source.getSize(bf).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==pd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ns:e.x=e.x-Math.floor(e.x);break;case es:e.x=e.x<0?0:1;break;case Wo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ns:e.y=e.y-Math.floor(e.y);break;case es:e.y=e.y<0?0:1;break;case Wo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=pd;fn.DEFAULT_ANISOTROPY=1;var ct=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,v=(d+1)/2,S=(m+1)/2,w=(h+f)/4,A=(u+x)/4,T=(p+g)/4;return y>v&&y>S?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=w/i,r=A/i):v>S?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=w/s,r=T/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=A/r,s=T/r),this.set(i,s,r,t),this}let _=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(u-x)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this.w=yt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this.w=yt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(yt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Zl=class extends Es{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new fn(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:Tn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new jo(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nn=class extends Zl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},sc=class extends fn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Jl=class extends fn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var oi=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Fi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Fi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Fi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Fi):Fi.fromBufferAttribute(r,o),Fi.applyMatrix4(e.matrixWorld),this.expandByPoint(Fi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ml.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ml.copy(i.boundingBox)),ml.applyMatrix4(e.matrixWorld),this.union(ml)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Fi),Fi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(za),gl.subVectors(this.max,za),Ao.subVectors(e.a,za),Eo.subVectors(e.b,za),Ro.subVectors(e.c,za),Ks.subVectors(Eo,Ao),Zs.subVectors(Ro,Eo),Ar.subVectors(Ao,Ro);let t=[0,-Ks.z,Ks.y,0,-Zs.z,Zs.y,0,-Ar.z,Ar.y,Ks.z,0,-Ks.x,Zs.z,0,-Zs.x,Ar.z,0,-Ar.x,-Ks.y,Ks.x,0,-Zs.y,Zs.x,0,-Ar.y,Ar.x,0];return!Sf(t,Ao,Eo,Ro,gl)||(t=[1,0,0,0,1,0,0,0,1],!Sf(t,Ao,Eo,Ro,gl))?!1:(xl.crossVectors(Ks,Zs),t=[xl.x,xl.y,xl.z],Sf(t,Ao,Eo,Ro,gl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Fi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_s[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_s[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_s[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_s[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_s[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_s[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_s[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_s[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_s),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},_s=[new D,new D,new D,new D,new D,new D,new D,new D],Fi=new D,ml=new oi,Ao=new D,Eo=new D,Ro=new D,Ks=new D,Zs=new D,Ar=new D,za=new D,gl=new D,xl=new D,Er=new D;function Sf(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Er.fromArray(n,r);let a=s.x*Math.abs(Er.x)+s.y*Math.abs(Er.y)+s.z*Math.abs(Er.z),l=e.dot(Er),c=t.dot(Er),h=i.dot(Er);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var by=new oi,Va=new D,wf=new D,Un=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):by.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Va.subVectors(e,this.center);let t=Va.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Va,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Va.copy(e.center).add(wf)),this.expandByPoint(Va.copy(e.center).sub(wf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ms=new D,Tf=new D,yl=new D,Js=new D,Af=new D,vl=new D,Ef=new D,Or=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ms)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ms.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ms.copy(this.origin).addScaledVector(this.direction,t),Ms.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Tf.copy(e).add(t).multiplyScalar(.5),yl.copy(t).sub(e).normalize(),Js.copy(this.origin).sub(Tf);let r=e.distanceTo(t)*.5,o=-this.direction.dot(yl),a=Js.dot(this.direction),l=-Js.dot(yl),c=Js.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*l-a,f=o*a-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Tf).addScaledVector(yl,f),d}intersectSphere(e,t){Ms.subVectors(e.center,this.origin);let i=Ms.dot(this.direction),s=Ms.dot(Ms)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ms)!==null}intersectTriangle(e,t,i,s,r){Af.subVectors(t,e),vl.subVectors(i,e),Ef.crossVectors(Af,vl);let o=this.direction.dot(Ef),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Js.subVectors(this.origin,e);let l=a*this.direction.dot(vl.crossVectors(Js,vl));if(l<0)return null;let c=a*this.direction.dot(Af.cross(Js));if(c<0||l+c>o)return null;let h=-a*Js.dot(Ef);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},et=class n{constructor(e,t,i,s,r,o,a,l,c,h,u,f,d,p,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,u,f,d,p,x,g)}set(e,t,i,s,r,o,a,l,c,h,u,f,d,p,x,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Co.setFromMatrixColumn(e,0).length(),r=1/Co.setFromMatrixColumn(e,1).length(),o=1/Co.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,p=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+p*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,p=c*h,x=c*u;t[0]=f+x*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-p,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,p=c*h,x=c*u;t[0]=f-x*a,t[4]=-o*u,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,p=a*h,x=a*u;t[0]=l*h,t[4]=p*c-d,t[8]=f*c+x,t[1]=l*u,t[5]=x*c+f,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,p=a*l,x=a*c;t[0]=l*h,t[4]=x-f*u,t[8]=p*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+p,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*l,d=o*c,p=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-p,t[2]=p*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Sy,e,wy)}lookAt(e,t,i){let s=this.elements;return ii.subVectors(e,t),ii.lengthSq()===0&&(ii.z=1),ii.normalize(),$s.crossVectors(i,ii),$s.lengthSq()===0&&(Math.abs(i.z)===1?ii.x+=1e-4:ii.z+=1e-4,ii.normalize(),$s.crossVectors(i,ii)),$s.normalize(),_l.crossVectors(ii,$s),s[0]=$s.x,s[4]=_l.x,s[8]=ii.x,s[1]=$s.y,s[5]=_l.y,s[9]=ii.y,s[2]=$s.z,s[6]=_l.z,s[10]=ii.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],p=i[2],x=i[6],g=i[10],m=i[14],_=i[3],y=i[7],v=i[11],S=i[15],w=s[0],A=s[4],T=s[8],b=s[12],M=s[1],I=s[5],N=s[9],z=s[13],V=s[2],H=s[6],U=s[10],W=s[14],B=s[3],Z=s[7],q=s[11],ee=s[15];return r[0]=o*w+a*M+l*V+c*B,r[4]=o*A+a*I+l*H+c*Z,r[8]=o*T+a*N+l*U+c*q,r[12]=o*b+a*z+l*W+c*ee,r[1]=h*w+u*M+f*V+d*B,r[5]=h*A+u*I+f*H+d*Z,r[9]=h*T+u*N+f*U+d*q,r[13]=h*b+u*z+f*W+d*ee,r[2]=p*w+x*M+g*V+m*B,r[6]=p*A+x*I+g*H+m*Z,r[10]=p*T+x*N+g*U+m*q,r[14]=p*b+x*z+g*W+m*ee,r[3]=_*w+y*M+v*V+S*B,r[7]=_*A+y*I+v*H+S*Z,r[11]=_*T+y*N+v*U+S*q,r[15]=_*b+y*z+v*W+S*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],p=e[3],x=e[7],g=e[11],m=e[15];return p*(+r*l*u-s*c*u-r*a*f+i*c*f+s*a*d-i*l*d)+x*(+t*l*d-t*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+g*(+t*c*u-t*a*d-r*o*u+i*o*d+r*a*h-i*c*h)+m*(-s*a*h-t*l*u+t*a*f+s*o*u-i*o*f+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],p=e[12],x=e[13],g=e[14],m=e[15],_=u*g*c-x*f*c+x*l*d-a*g*d-u*l*m+a*f*m,y=p*f*c-h*g*c-p*l*d+o*g*d+h*l*m-o*f*m,v=h*x*c-p*u*c+p*a*d-o*x*d-h*a*m+o*u*m,S=p*u*l-h*x*l-p*a*f+o*x*f+h*a*g-o*u*g,w=t*_+i*y+s*v+r*S;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/w;return e[0]=_*A,e[1]=(x*f*r-u*g*r-x*s*d+i*g*d+u*s*m-i*f*m)*A,e[2]=(a*g*r-x*l*r+x*s*c-i*g*c-a*s*m+i*l*m)*A,e[3]=(u*l*r-a*f*r-u*s*c+i*f*c+a*s*d-i*l*d)*A,e[4]=y*A,e[5]=(h*g*r-p*f*r+p*s*d-t*g*d-h*s*m+t*f*m)*A,e[6]=(p*l*r-o*g*r-p*s*c+t*g*c+o*s*m-t*l*m)*A,e[7]=(o*f*r-h*l*r+h*s*c-t*f*c-o*s*d+t*l*d)*A,e[8]=v*A,e[9]=(p*u*r-h*x*r-p*i*d+t*x*d+h*i*m-t*u*m)*A,e[10]=(o*x*r-p*a*r+p*i*c-t*x*c-o*i*m+t*a*m)*A,e[11]=(h*a*r-o*u*r-h*i*c+t*u*c+o*i*d-t*a*d)*A,e[12]=S*A,e[13]=(h*x*s-p*u*s+p*i*f-t*x*f-h*i*g+t*u*g)*A,e[14]=(p*a*s-o*x*s-p*i*l+t*x*l+o*i*g-t*a*g)*A,e[15]=(o*u*s-h*a*s+h*i*l-t*u*l-o*i*f+t*a*f)*A,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,p=r*u,x=o*h,g=o*u,m=a*u,_=l*c,y=l*h,v=l*u,S=i.x,w=i.y,A=i.z;return s[0]=(1-(x+m))*S,s[1]=(d+v)*S,s[2]=(p-y)*S,s[3]=0,s[4]=(d-v)*w,s[5]=(1-(f+m))*w,s[6]=(g+_)*w,s[7]=0,s[8]=(p+y)*A,s[9]=(g-_)*A,s[10]=(1-(f+x))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Co.set(s[0],s[1],s[2]).length(),o=Co.set(s[4],s[5],s[6]).length(),a=Co.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Oi.copy(this);let c=1/r,h=1/o,u=1/a;return Oi.elements[0]*=c,Oi.elements[1]*=c,Oi.elements[2]*=c,Oi.elements[4]*=h,Oi.elements[5]*=h,Oi.elements[6]*=h,Oi.elements[8]*=u,Oi.elements[9]*=u,Oi.elements[10]*=u,t.setFromRotationMatrix(Oi),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Vi,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(i-s),f=(t+e)/(t-e),d=(i+s)/(i-s),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===Vi)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===ic)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Vi,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-s),f=-(t+e)/(t-e),d=-(i+s)/(i-s),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===Vi)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===ic)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Co=new D,Oi=new et,Sy=new D(0,0,0),wy=new D(1,1,1),$s=new D,_l=new D,ii=new D,bm=new et,Sm=new It,Wn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(yt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-yt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return bm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(bm,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sm.setFromEuler(this),this.setFromQuaternion(Sm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wn.DEFAULT_ORDER="XYZ";var rc=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ty=0,wm=new D,Io=new It,bs=new et,Ml=new D,Ha=new D,Ay=new D,Ey=new It,Tm=new D(1,0,0),Am=new D(0,1,0),Em=new D(0,0,1),Rm={type:"added"},Ry={type:"removed"},Po={type:"childadded",child:null},Rf={type:"childremoved",child:null},Pt=class n extends Es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ty++}),this.uuid=wi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new D,t=new Wn,i=new It,s=new D(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new et},normalMatrix:{value:new gt}}),this.matrix=new et,this.matrixWorld=new et,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new rc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Io.setFromAxisAngle(e,t),this.quaternion.multiply(Io),this}rotateOnWorldAxis(e,t){return Io.setFromAxisAngle(e,t),this.quaternion.premultiply(Io),this}rotateX(e){return this.rotateOnAxis(Tm,e)}rotateY(e){return this.rotateOnAxis(Am,e)}rotateZ(e){return this.rotateOnAxis(Em,e)}translateOnAxis(e,t){return wm.copy(e).applyQuaternion(this.quaternion),this.position.add(wm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Tm,e)}translateY(e){return this.translateOnAxis(Am,e)}translateZ(e){return this.translateOnAxis(Em,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(bs.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ml.copy(e):Ml.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ha.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bs.lookAt(Ha,Ml,this.up):bs.lookAt(Ml,Ha,this.up),this.quaternion.setFromRotationMatrix(bs),s&&(bs.extractRotation(s.matrixWorld),Io.setFromRotationMatrix(bs),this.quaternion.premultiply(Io.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Rm),Po.child=e,this.dispatchEvent(Po),Po.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ry),Rf.child=e,this.dispatchEvent(Rf),Rf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),bs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),bs.multiply(e.parent.matrixWorld)),e.applyMatrix4(bs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Rm),Po.child=e,this.dispatchEvent(Po),Po.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ha,e,Ay),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ha,Ey,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Pt.DEFAULT_UP=new D(0,1,0);Pt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ki=new D,Ss=new D,Cf=new D,ws=new D,Lo=new D,Do=new D,Cm=new D,If=new D,Pf=new D,Lf=new D,Df=new ct,Nf=new ct,Uf=new ct,zi=class n{constructor(e=new D,t=new D,i=new D){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ki.subVectors(e,t),s.cross(ki);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ki.subVectors(s,t),Ss.subVectors(i,t),Cf.subVectors(e,t);let o=ki.dot(ki),a=ki.dot(Ss),l=ki.dot(Cf),c=Ss.dot(Ss),h=Ss.dot(Cf),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ws)===null?!1:ws.x>=0&&ws.y>=0&&ws.x+ws.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,ws)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ws.x),l.addScaledVector(o,ws.y),l.addScaledVector(a,ws.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Df.setScalar(0),Nf.setScalar(0),Uf.setScalar(0),Df.fromBufferAttribute(e,t),Nf.fromBufferAttribute(e,i),Uf.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Df,r.x),o.addScaledVector(Nf,r.y),o.addScaledVector(Uf,r.z),o}static isFrontFacing(e,t,i,s){return ki.subVectors(i,t),Ss.subVectors(e,t),ki.cross(Ss).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ki.subVectors(this.c,this.b),Ss.subVectors(this.a,this.b),ki.cross(Ss).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Lo.subVectors(s,i),Do.subVectors(r,i),If.subVectors(e,i);let l=Lo.dot(If),c=Do.dot(If);if(l<=0&&c<=0)return t.copy(i);Pf.subVectors(e,s);let h=Lo.dot(Pf),u=Do.dot(Pf);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(i).addScaledVector(Lo,o);Lf.subVectors(e,r);let d=Lo.dot(Lf),p=Do.dot(Lf);if(p>=0&&d<=p)return t.copy(r);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(i).addScaledVector(Do,a);let g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return Cm.subVectors(r,s),a=(u-h)/(u-h+(d-p)),t.copy(s).addScaledVector(Cm,a);let m=1/(g+x+f);return o=x*m,a=f*m,t.copy(i).addScaledVector(Lo,o).addScaledVector(Do,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},K0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qs={h:0,s:0,l:0},bl={h:0,s:0,l:0};function Ff(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ne=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=bt.workingColorSpace){return this.r=e,this.g=t,this.b=i,bt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=bt.workingColorSpace){if(e=Td(e,1),t=yt(t,0,1),i=yt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Ff(o,r,e+1/3),this.g=Ff(o,r,e),this.b=Ff(o,r,e-1/3)}return bt.colorSpaceToWorking(this,s),this}setStyle(e,t=Ht){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ht){let i=K0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=As(e.r),this.g=As(e.g),this.b=As(e.b),this}copyLinearToSRGB(e){return this.r=Go(e.r),this.g=Go(e.g),this.b=Go(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ht){return bt.workingToColorSpace(Dn.copy(this),e),Math.round(yt(Dn.r*255,0,255))*65536+Math.round(yt(Dn.g*255,0,255))*256+Math.round(yt(Dn.b*255,0,255))}getHexString(e=Ht){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bt.workingColorSpace){bt.workingToColorSpace(Dn.copy(this),t);let i=Dn.r,s=Dn.g,r=Dn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=bt.workingColorSpace){return bt.workingToColorSpace(Dn.copy(this),t),e.r=Dn.r,e.g=Dn.g,e.b=Dn.b,e}getStyle(e=Ht){bt.workingToColorSpace(Dn.copy(this),e);let t=Dn.r,i=Dn.g,s=Dn.b;return e!==Ht?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Qs),this.setHSL(Qs.h+e,Qs.s+t,Qs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Qs),e.getHSL(bl);let i=Qa(Qs.h,bl.h,t),s=Qa(Qs.s,bl.s,t),r=Qa(Qs.l,bl.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dn=new Ne;Ne.NAMES=K0;var Cy=0,Fn=class extends Es{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cy++}),this.uuid=wi(),this.name="",this.type="Material",this.blending=Lr,this.side=yn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ql,this.blendDst=Yl,this.blendEquation=tr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=Dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ed,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ir,this.stencilZFail=Ir,this.stencilZPass=Ir,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Lr&&(i.blending=this.blending),this.side!==yn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ql&&(i.blendSrc=this.blendSrc),this.blendDst!==Yl&&(i.blendDst=this.blendDst),this.blendEquation!==tr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Dr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ed&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ir&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ir&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ir&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},St=class extends Fn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=wh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var cn=new D,Sl=new _e,Iy=0,wt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Iy++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=jl,this.updateRanges=[],this.gpuType=Ai,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Sl.fromBufferAttribute(this,t),Sl.applyMatrix3(e),this.setXY(t,Sl.x,Sl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix3(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix4(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.applyNormalMatrix(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.transformDirection(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Bi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Ft(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Bi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Bi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Bi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Bi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),i=Ft(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),i=Ft(i,this.array),s=Ft(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),i=Ft(i,this.array),s=Ft(s,this.array),r=Ft(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==jl&&(e.usage=this.usage),e}};var kr=class extends wt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var oc=class extends wt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var dt=class extends wt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Py=0,bi=new et,Of=new Pt,No=new D,si=new oi,Ga=new oi,xn=new D,Lt=class n extends Es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Py++}),this.uuid=wi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ad(e)?oc:kr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new gt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return bi.makeRotationFromQuaternion(e),this.applyMatrix4(bi),this}rotateX(e){return bi.makeRotationX(e),this.applyMatrix4(bi),this}rotateY(e){return bi.makeRotationY(e),this.applyMatrix4(bi),this}rotateZ(e){return bi.makeRotationZ(e),this.applyMatrix4(bi),this}translate(e,t,i){return bi.makeTranslation(e,t,i),this.applyMatrix4(bi),this}scale(e,t,i){return bi.makeScale(e,t,i),this.applyMatrix4(bi),this}lookAt(e){return Of.lookAt(e),Of.updateMatrix(),this.applyMatrix4(Of.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(No).negate(),this.translate(No.x,No.y,No.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new dt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];si.setFromBufferAttribute(r),this.morphTargetsRelative?(xn.addVectors(this.boundingBox.min,si.min),this.boundingBox.expandByPoint(xn),xn.addVectors(this.boundingBox.max,si.max),this.boundingBox.expandByPoint(xn)):(this.boundingBox.expandByPoint(si.min),this.boundingBox.expandByPoint(si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let i=this.boundingSphere.center;if(si.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ga.setFromBufferAttribute(a),this.morphTargetsRelative?(xn.addVectors(si.min,Ga.min),si.expandByPoint(xn),xn.addVectors(si.max,Ga.max),si.expandByPoint(xn)):(si.expandByPoint(Ga.min),si.expandByPoint(Ga.max))}si.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)xn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(xn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)xn.fromBufferAttribute(a,c),l&&(No.fromBufferAttribute(e,c),xn.add(No)),s=Math.max(s,i.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let T=0;T<i.count;T++)a[T]=new D,l[T]=new D;let c=new D,h=new D,u=new D,f=new _e,d=new _e,p=new _e,x=new D,g=new D;function m(T,b,M){c.fromBufferAttribute(i,T),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,M),f.fromBufferAttribute(r,T),d.fromBufferAttribute(r,b),p.fromBufferAttribute(r,M),h.sub(c),u.sub(c),d.sub(f),p.sub(f);let I=1/(d.x*p.y-p.x*d.y);isFinite(I)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(I),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(I),a[T].add(x),a[b].add(x),a[M].add(x),l[T].add(g),l[b].add(g),l[M].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let T=0,b=_.length;T<b;++T){let M=_[T],I=M.start,N=M.count;for(let z=I,V=I+N;z<V;z+=3)m(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let y=new D,v=new D,S=new D,w=new D;function A(T){S.fromBufferAttribute(s,T),w.copy(S);let b=a[T];y.copy(b),y.sub(S.multiplyScalar(S.dot(b))).normalize(),v.crossVectors(w,b);let I=v.dot(l[T])<0?-1:1;o.setXYZW(T,y.x,y.y,y.z,I)}for(let T=0,b=_.length;T<b;++T){let M=_[T],I=M.start,N=M.count;for(let z=I,V=I+N;z<V;z+=3)A(e.getX(z+0)),A(e.getX(z+1)),A(e.getX(z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new wt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,u=new D;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)xn.fromBufferAttribute(e,t),xn.normalize(),e.setXYZ(t,xn.x,xn.y,xn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let m=0;m<h;m++)f[p++]=c[d++]}return new wt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Im=new et,Rr=new Or,wl=new Un,Pm=new D,Tl=new D,Al=new D,El=new D,kf=new D,Rl=new D,Lm=new D,Cl=new D,ht=class extends Pt{constructor(e=new Lt,t=new St){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Rl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(kf.fromBufferAttribute(u,e),o?Rl.addScaledVector(kf,h):Rl.addScaledVector(kf.sub(t),h))}t.add(Rl)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),wl.copy(i.boundingSphere),wl.applyMatrix4(r),Rr.copy(e.ray).recast(e.near),!(wl.containsPoint(Rr.origin)===!1&&(Rr.intersectSphere(wl,Pm)===null||Rr.origin.distanceToSquared(Pm)>(e.far-e.near)**2))&&(Im.copy(r).invert(),Rr.copy(e.ray).applyMatrix4(Im),!(i.boundingBox!==null&&Rr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Rr)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=o[g.materialIndex],_=Math.max(g.start,d.start),y=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let v=_,S=y;v<S;v+=3){let w=a.getX(v),A=a.getX(v+1),T=a.getX(v+2);s=Il(this,m,e,i,c,h,u,w,A,T),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let _=a.getX(g),y=a.getX(g+1),v=a.getX(g+2);s=Il(this,o,e,i,c,h,u,_,y,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=o[g.materialIndex],_=Math.max(g.start,d.start),y=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let v=_,S=y;v<S;v+=3){let w=v,A=v+1,T=v+2;s=Il(this,m,e,i,c,h,u,w,A,T),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let _=g,y=g+1,v=g+2;s=Il(this,o,e,i,c,h,u,_,y,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Ly(n,e,t,i,s,r,o,a){let l;if(e.side===En?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===yn,a),l===null)return null;Cl.copy(a),Cl.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Cl);return c<t.near||c>t.far?null:{distance:c,point:Cl.clone(),object:n}}function Il(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,Tl),n.getVertexPosition(l,Al),n.getVertexPosition(c,El);let h=Ly(n,e,t,i,Tl,Al,El,Lm);if(h){let u=new D;zi.getBarycoord(Lm,Tl,Al,El,u),s&&(h.uv=zi.getInterpolatedAttribute(s,a,l,c,u,new _e)),r&&(h.uv1=zi.getInterpolatedAttribute(r,a,l,c,u,new _e)),o&&(h.normal=zi.getInterpolatedAttribute(o,a,l,c,u,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new D,materialIndex:0};zi.getNormal(Tl,Al,El,f.normal),h.face=f,h.barycoord=u}return h}var Ti=class n extends Lt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,i,t,e,o,r,0),p("z","y","x",1,-1,i,t,-e,o,r,1),p("x","z","y",1,1,e,i,t,s,o,2),p("x","z","y",1,-1,e,i,-t,s,o,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new dt(c,3)),this.setAttribute("normal",new dt(h,3)),this.setAttribute("uv",new dt(u,2));function p(x,g,m,_,y,v,S,w,A,T,b){let M=v/A,I=S/T,N=v/2,z=S/2,V=w/2,H=A+1,U=T+1,W=0,B=0,Z=new D;for(let q=0;q<U;q++){let ee=q*I-z;for(let be=0;be<H;be++){let ge=be*M-N;Z[x]=ge*_,Z[g]=ee*y,Z[m]=V,c.push(Z.x,Z.y,Z.z),Z[x]=0,Z[g]=0,Z[m]=w>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(be/A),u.push(1-q/T),W+=1}}for(let q=0;q<T;q++)for(let ee=0;ee<A;ee++){let be=f+ee+H*q,ge=f+ee+H*(q+1),pe=f+(ee+1)+H*(q+1),Ee=f+(ee+1)+H*q;l.push(be,ge,Ee),l.push(ge,pe,Ee),B+=6}a.addGroup(d,B,b),d+=B,f+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function so(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function kn(n){let e={};for(let t=0;t<n.length;t++){let i=so(n[t]);for(let s in i)e[s]=i[s]}return e}function Dy(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Ed(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:bt.workingColorSpace}var lu={clone:so,merge:kn},Ny=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Uy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,on=class extends Fn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ny,this.fragmentShader=Uy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=so(e.uniforms),this.uniformsGroups=Dy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Br=class extends Pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new et,this.projectionMatrix=new et,this.projectionMatrixInverse=new et,this.coordinateSystem=Vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},er=new D,Dm=new _e,Nm=new _e,Wt=class extends Br{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Fr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan($a*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fr*2*Math.atan(Math.tan($a*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){er.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(er.x,er.y).multiplyScalar(-e/er.z),er.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(er.x,er.y).multiplyScalar(-e/er.z)}getViewSize(e,t){return this.getViewBounds(e,Dm,Nm),t.subVectors(Nm,Dm)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan($a*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Uo=-90,Fo=1,$l=class extends Pt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Wt(Uo,Fo,e,t);s.layers=this.layers,this.add(s);let r=new Wt(Uo,Fo,e,t);r.layers=this.layers,this.add(r);let o=new Wt(Uo,Fo,e,t);o.layers=this.layers,this.add(o);let a=new Wt(Uo,Fo,e,t);a.layers=this.layers,this.add(a);let l=new Wt(Uo,Fo,e,t);l.layers=this.layers,this.add(l);let c=new Wt(Uo,Fo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Vi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ic)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},ac=class extends fn{constructor(e=[],t=to,i,s,r,o,a,l,c,h){super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ql=class extends Nn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ac(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ti(5,5,5),r=new on({name:"CubemapFromEquirect",uniforms:so(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:En,blending:Ns});r.uniforms.tEquirect.value=t;let o=new ht(s,r),a=t.minFilter;return t.minFilter===Wi&&(t.minFilter=Tn),new $l(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},ri=class extends Pt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Fy={type:"move"},Ko=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ri,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ri,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ri,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,i),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Fy)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ri;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},cc=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ne(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Rs=class extends Pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wn,this.environmentIntensity=1,this.environmentRotation=new Wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},zr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=jl,this.updateRanges=[],this.version=0,this.uuid=wi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Hn=new D,nr=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Hn.fromBufferAttribute(this,t),Hn.applyMatrix4(e),this.setXYZ(t,Hn.x,Hn.y,Hn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Hn.fromBufferAttribute(this,t),Hn.applyNormalMatrix(e),this.setXYZ(t,Hn.x,Hn.y,Hn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Hn.fromBufferAttribute(this,t),Hn.transformDirection(e),this.setXYZ(t,Hn.x,Hn.y,Hn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Bi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Ft(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Ft(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Bi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Bi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Bi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Bi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ft(t,this.array),i=Ft(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ft(t,this.array),i=Ft(i,this.array),s=Ft(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ft(t,this.array),i=Ft(i,this.array),s=Ft(s,this.array),r=Ft(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new wt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Zo=class extends Fn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Oo,Wa=new D,ko=new D,Bo=new D,zo=new _e,Xa=new _e,Z0=new et,Pl=new D,qa=new D,Ll=new D,Um=new _e,Bf=new _e,Fm=new _e,lc=class extends Pt{constructor(e=new Zo){if(super(),this.isSprite=!0,this.type="Sprite",Oo===void 0){Oo=new Lt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new zr(t,5);Oo.setIndex([0,1,2,0,2,3]),Oo.setAttribute("position",new nr(i,3,0,!1)),Oo.setAttribute("uv",new nr(i,2,3,!1))}this.geometry=Oo,this.material=e,this.center=new _e(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ko.setFromMatrixScale(this.matrixWorld),Z0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Bo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ko.multiplyScalar(-Bo.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Dl(Pl.set(-.5,-.5,0),Bo,o,ko,s,r),Dl(qa.set(.5,-.5,0),Bo,o,ko,s,r),Dl(Ll.set(.5,.5,0),Bo,o,ko,s,r),Um.set(0,0),Bf.set(1,0),Fm.set(1,1);let a=e.ray.intersectTriangle(Pl,qa,Ll,!1,Wa);if(a===null&&(Dl(qa.set(-.5,.5,0),Bo,o,ko,s,r),Bf.set(0,1),a=e.ray.intersectTriangle(Pl,Ll,qa,!1,Wa),a===null))return;let l=e.ray.origin.distanceTo(Wa);l<e.near||l>e.far||t.push({distance:l,point:Wa.clone(),uv:zi.getInterpolation(Wa,Pl,qa,Ll,Um,Bf,Fm,new _e),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Dl(n,e,t,i,s,r){zo.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Xa.x=r*zo.x-s*zo.y,Xa.y=s*zo.x+r*zo.y):Xa.copy(zo),n.copy(e),n.x+=Xa.x,n.y+=Xa.y,n.applyMatrix4(Z0)}var Om=new D,km=new ct,Bm=new ct,Oy=new D,zm=new et,Nl=new D,zf=new Un,Vm=new et,Vf=new Or,Vr=class extends ht{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Zf,this.bindMatrix=new et,this.bindMatrixInverse=new et,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new oi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Nl),this.boundingBox.expandByPoint(Nl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Un),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Nl),this.boundingSphere.expandByPoint(Nl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zf.copy(this.boundingSphere),zf.applyMatrix4(s),e.ray.intersectsSphere(zf)!==!1&&(Vm.copy(s).invert(),Vf.copy(e.ray).applyMatrix4(Vm),!(this.boundingBox!==null&&Vf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Vf)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ct,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Zf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===U0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;km.fromBufferAttribute(s.attributes.skinIndex,e),Bm.fromBufferAttribute(s.attributes.skinWeight,e),Om.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Bm.getComponent(r);if(o!==0){let a=km.getComponent(r);zm.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(Oy.copy(Om).applyMatrix4(zm),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Jo=class extends Pt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Hr=class extends fn{constructor(e=null,t=1,i=1,s,r,o,a,l,c=wn,h=wn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Hm=new et,ky=new et,hc=class n{constructor(e=[],t=[]){this.uuid=wi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new et)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new et;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:ky;Hm.multiplyMatrices(a,t[r]),Hm.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Hr(t,e,e,hi,Ai);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Jo),this.bones.push(o),this.boneInverses.push(new et().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}},ai=class extends wt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Vo=new et,Gm=new et,Ul=[],Wm=new oi,By=new et,Ya=new ht,ja=new Un,Hi=class extends ht{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ai(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,By)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new oi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Vo),Wm.copy(e.boundingBox).applyMatrix4(Vo),this.boundingBox.union(Wm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Un),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Vo),ja.copy(e.boundingSphere).applyMatrix4(Vo),this.boundingSphere.union(ja)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Ya.geometry=this.geometry,Ya.material=this.material,Ya.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ja.copy(this.boundingSphere),ja.applyMatrix4(i),e.ray.intersectsSphere(ja)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Vo),Gm.multiplyMatrices(i,Vo),Ya.matrixWorld=Gm,Ya.raycast(e,Ul);for(let o=0,a=Ul.length;o<a;o++){let l=Ul[o];l.instanceId=r,l.object=this,t.push(l)}Ul.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ai(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Hr(new Float32Array(s*this.count),s,this.count,aa,Ai));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Hf=new D,zy=new D,Vy=new gt,Si=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Hf.subVectors(i,t).cross(zy.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Hf),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Vy.getNormalMatrix(e),s=this.coplanarPoint(Hf).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Cr=new Un,Hy=new _e(.5,.5),Fl=new D,ir=class{constructor(e=new Si,t=new Si,i=new Si,s=new Si,r=new Si,o=new Si){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Vi,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],x=r[9],g=r[10],m=r[11],_=r[12],y=r[13],v=r[14],S=r[15];if(s[0].setComponents(c-o,d-h,m-p,S-_).normalize(),s[1].setComponents(c+o,d+h,m+p,S+_).normalize(),s[2].setComponents(c+a,d+u,m+x,S+y).normalize(),s[3].setComponents(c-a,d-u,m-x,S-y).normalize(),i)s[4].setComponents(l,f,g,v).normalize(),s[5].setComponents(c-l,d-f,m-g,S-v).normalize();else if(s[4].setComponents(c-l,d-f,m-g,S-v).normalize(),t===Vi)s[5].setComponents(c+l,d+f,m+g,S+v).normalize();else if(t===ic)s[5].setComponents(l,f,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Cr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Cr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Cr)}intersectsSprite(e){Cr.center.set(0,0,0);let t=Hy.distanceTo(e.center);return Cr.radius=.7071067811865476+t,Cr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Cr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Fl.x=s.normal.x>0?e.max.x:e.min.x,Fl.y=s.normal.y>0?e.max.y:e.min.y,Fl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Fl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var $o=class extends Fn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},eh=new D,th=new D,Xm=new et,Ka=new Or,Ol=new Un,Gf=new D,qm=new D,Gr=class extends Pt{constructor(e=new Lt,t=new $o){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)eh.fromBufferAttribute(t,s-1),th.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=eh.distanceTo(th);e.setAttribute("lineDistance",new dt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ol.copy(i.boundingSphere),Ol.applyMatrix4(s),Ol.radius+=r,e.ray.intersectsSphere(Ol)===!1)return;Xm.copy(s).invert(),Ka.copy(e.ray).applyMatrix4(Xm);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=d,g=p-1;x<g;x+=c){let m=h.getX(x),_=h.getX(x+1),y=kl(this,e,Ka,l,m,_,x);y&&t.push(y)}if(this.isLineLoop){let x=h.getX(p-1),g=h.getX(d),m=kl(this,e,Ka,l,x,g,p-1);m&&t.push(m)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let x=d,g=p-1;x<g;x+=c){let m=kl(this,e,Ka,l,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){let x=kl(this,e,Ka,l,p-1,d,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function kl(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(eh.fromBufferAttribute(a,s),th.fromBufferAttribute(a,r),t.distanceSqToSegment(eh,th,Gf,qm)>i)return;Gf.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Gf);if(!(c<e.near||c>e.far))return{distance:c,point:qm.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Ym=new D,jm=new D,uc=class extends Gr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Ym.fromBufferAttribute(t,s),jm.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Ym.distanceTo(jm);e.setAttribute("lineDistance",new dt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},fc=class extends Gr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},sr=class extends Fn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Km=new et,td=new Or,Bl=new Un,zl=new D,Wr=class extends Pt{constructor(e=new Lt,t=new sr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Bl.copy(i.boundingSphere),Bl.applyMatrix4(s),Bl.radius+=r,e.ray.intersectsSphere(Bl)===!1)return;Km.copy(s).invert(),td.copy(e.ray).applyMatrix4(Km);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=f,x=d;p<x;p++){let g=c.getX(p);zl.fromBufferAttribute(u,g),Zm(zl,g,l,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,x=d;p<x;p++)zl.fromBufferAttribute(u,p),Zm(zl,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Zm(n,e,t,i,s,r,o){let a=td.distanceSqToPoint(n);if(a<t){let l=new D;td.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Xr=class extends fn{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},dc=class extends fn{constructor(e,t,i=ar,s,r,o,a=wn,l=wn,c,h=Xo,u=1){if(h!==Xo&&h!==oa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new jo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},pc=class extends fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var mc=class n extends Lt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new D,h=new _e;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=i+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new dt(o,3)),this.setAttribute("normal",new dt(a,3)),this.setAttribute("uv",new dt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},rr=class n extends Lt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,x=[],g=i/2,m=0;_(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new dt(u,3)),this.setAttribute("normal",new dt(f,3)),this.setAttribute("uv",new dt(d,2));function _(){let v=new D,S=new D,w=0,A=(t-e)/i;for(let T=0;T<=r;T++){let b=[],M=T/r,I=M*(t-e)+e;for(let N=0;N<=s;N++){let z=N/s,V=z*l+a,H=Math.sin(V),U=Math.cos(V);S.x=I*H,S.y=-M*i+g,S.z=I*U,u.push(S.x,S.y,S.z),v.set(H,A,U).normalize(),f.push(v.x,v.y,v.z),d.push(z,1-M),b.push(p++)}x.push(b)}for(let T=0;T<s;T++)for(let b=0;b<r;b++){let M=x[b][T],I=x[b+1][T],N=x[b+1][T+1],z=x[b][T+1];(e>0||b!==0)&&(h.push(M,I,z),w+=3),(t>0||b!==r-1)&&(h.push(I,N,z),w+=3)}c.addGroup(m,w,0),m+=w}function y(v){let S=p,w=new _e,A=new D,T=0,b=v===!0?e:t,M=v===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,g*M,0),f.push(0,M,0),d.push(.5,.5),p++;let I=p;for(let N=0;N<=s;N++){let V=N/s*l+a,H=Math.cos(V),U=Math.sin(V);A.x=b*U,A.y=g*M,A.z=b*H,u.push(A.x,A.y,A.z),f.push(0,M,0),w.x=H*.5+.5,w.y=U*.5*M+.5,d.push(w.x,w.y),p++}for(let N=0;N<s;N++){let z=S+N,V=I+N;v===!0?h.push(V,V+1,z):h.push(V+1,V,z),T+=3}c.addGroup(m,T,v===!0?1:2),m+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},gc=class n extends rr{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},nh=class n extends Lt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new dt(r,3)),this.setAttribute("normal",new dt(r.slice(),3)),this.setAttribute("uv",new dt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let y=new D,v=new D,S=new D;for(let w=0;w<t.length;w+=3)d(t[w+0],y),d(t[w+1],v),d(t[w+2],S),l(y,v,S,_)}function l(_,y,v,S){let w=S+1,A=[];for(let T=0;T<=w;T++){A[T]=[];let b=_.clone().lerp(v,T/w),M=y.clone().lerp(v,T/w),I=w-T;for(let N=0;N<=I;N++)N===0&&T===w?A[T][N]=b:A[T][N]=b.clone().lerp(M,N/I)}for(let T=0;T<w;T++)for(let b=0;b<2*(w-T)-1;b++){let M=Math.floor(b/2);b%2===0?(f(A[T][M+1]),f(A[T+1][M]),f(A[T][M])):(f(A[T][M+1]),f(A[T+1][M+1]),f(A[T+1][M]))}}function c(_){let y=new D;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(_),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function h(){let _=new D;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];let v=g(_)/2/Math.PI+.5,S=m(_)/Math.PI+.5;o.push(v,1-S)}p(),u()}function u(){for(let _=0;_<o.length;_+=6){let y=o[_+0],v=o[_+2],S=o[_+4],w=Math.max(y,v,S),A=Math.min(y,v,S);w>.9&&A<.1&&(y<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),S<.2&&(o[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,y){let v=_*3;y.x=e[v+0],y.y=e[v+1],y.z=e[v+2]}function p(){let _=new D,y=new D,v=new D,S=new D,w=new _e,A=new _e,T=new _e;for(let b=0,M=0;b<r.length;b+=9,M+=6){_.set(r[b+0],r[b+1],r[b+2]),y.set(r[b+3],r[b+4],r[b+5]),v.set(r[b+6],r[b+7],r[b+8]),w.set(o[M+0],o[M+1]),A.set(o[M+2],o[M+3]),T.set(o[M+4],o[M+5]),S.copy(_).add(y).add(v).divideScalar(3);let I=g(S);x(w,M+0,_,I),x(A,M+2,y,I),x(T,M+4,v,I)}}function x(_,y,v,S){S<0&&_.x===1&&(o[y]=_.x-1),v.x===0&&v.z===0&&(o[y]=S/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var ci=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new _e:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new D,s=[],r=[],o=[],a=new D,l=new et;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(yt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(yt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Qo=class extends ci{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new _e){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ih=class extends Qo{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Rd(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var Vl=new D,Wf=new Rd,Xf=new Rd,qf=new Rd,Cs=class extends ci{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new D){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Vl.subVectors(s[0],s[1]).add(s[0]),c=Vl);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Vl.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Vl),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),Wf.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,x,g),Xf.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,x,g),qf.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(Wf.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Xf.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),qf.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(Wf.calc(l),Xf.calc(l),qf.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Jm(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function Gy(n,e){let t=1-n;return t*t*e}function Wy(n,e){return 2*(1-n)*n*e}function Xy(n,e){return n*n*e}function ec(n,e,t,i){return Gy(n,e)+Wy(n,t)+Xy(n,i)}function qy(n,e){let t=1-n;return t*t*t*e}function Yy(n,e){let t=1-n;return 3*t*t*n*e}function jy(n,e){return 3*(1-n)*n*n*e}function Ky(n,e){return n*n*n*e}function tc(n,e,t,i,s){return qy(n,e)+Yy(n,t)+jy(n,i)+Ky(n,s)}var xc=class extends ci{constructor(e=new _e,t=new _e,i=new _e,s=new _e){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new _e){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(tc(e,s.x,r.x,o.x,a.x),tc(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},sh=class extends ci{constructor(e=new D,t=new D,i=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new D){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(tc(e,s.x,r.x,o.x,a.x),tc(e,s.y,r.y,o.y,a.y),tc(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},yc=class extends ci{constructor(e=new _e,t=new _e){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new _e){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new _e){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rh=class extends ci{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vc=class extends ci{constructor(e=new _e,t=new _e,i=new _e){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new _e){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(ec(e,s.x,r.x,o.x),ec(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_c=class extends ci{constructor(e=new D,t=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new D){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(ec(e,s.x,r.x,o.x),ec(e,s.y,r.y,o.y),ec(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Mc=class extends ci{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new _e){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Jm(a,l.x,c.x,h.x,u.x),Jm(a,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new _e().fromArray(s))}return this}},oh=Object.freeze({__proto__:null,ArcCurve:ih,CatmullRomCurve3:Cs,CubicBezierCurve:xc,CubicBezierCurve3:sh,EllipseCurve:Qo,LineCurve:yc,LineCurve3:rh,QuadraticBezierCurve:vc,QuadraticBezierCurve3:_c,SplineCurve:Mc}),ah=class extends ci{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new oh[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new oh[s.type]().fromJSON(s))}return this}},bc=class extends ah{constructor(e){super(),this.type="Path",this.currentPoint=new _e,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new yc(this.currentPoint.clone(),new _e(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new vc(this.currentPoint.clone(),new _e(e,t),new _e(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new xc(this.currentPoint.clone(),new _e(e,t),new _e(i,s),new _e(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Mc(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,o,a,l),this}absellipse(e,t,i,s,r,o,a,l){let c=new Qo(e,t,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ea=class extends bc{constructor(e){super(e),this.uuid=wi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new bc().fromJSON(s))}return this}};function Zy(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=J0(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=tv(n,e,r,t)),n.length>80*t){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=t;f<s;f+=t){let d=n[f],p=n[f+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Sc(r,o,t,a,l,c,0),o}function J0(n,e,t,i,s){let r;if(s===fv(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=$m(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=$m(o/i|0,n[o],n[o+1],r);return r&&ta(r,r.next)&&(Tc(r),r=r.next),r}function qr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(ta(t,t.next)||$t(t.prev,t,t.next)===0)){if(Tc(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Sc(n,e,t,i,s,r,o){if(!n)return;!o&&r&&ov(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?$y(n,i,s,r):Jy(n)){e.push(l.i,n.i,c.i),Tc(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Qy(qr(n),e),Sc(n,e,t,i,s,r,2)):o===2&&ev(n,e,t,i,s,r):Sc(qr(n),e,t,i,s,r,1);break}}}function Jy(n){let e=n.prev,t=n,i=n.next;if($t(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,l=t.y,c=i.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),p=i.next;for(;p!==e;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Ja(s,a,r,l,o,c,p.x,p.y)&&$t(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function $y(n,e,t,i){let s=n.prev,r=n,o=n.next;if($t(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),p=Math.min(h,u,f),x=Math.max(a,l,c),g=Math.max(h,u,f),m=nd(d,p,e,t,i),_=nd(x,g,e,t,i),y=n.prevZ,v=n.nextZ;for(;y&&y.z>=m&&v&&v.z<=_;){if(y.x>=d&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&Ja(a,h,l,u,c,f,y.x,y.y)&&$t(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=d&&v.x<=x&&v.y>=p&&v.y<=g&&v!==s&&v!==o&&Ja(a,h,l,u,c,f,v.x,v.y)&&$t(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=m;){if(y.x>=d&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&Ja(a,h,l,u,c,f,y.x,y.y)&&$t(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=_;){if(v.x>=d&&v.x<=x&&v.y>=p&&v.y<=g&&v!==s&&v!==o&&Ja(a,h,l,u,c,f,v.x,v.y)&&$t(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Qy(n,e){let t=n;do{let i=t.prev,s=t.next.next;!ta(i,s)&&Q0(i,t,t.next,s)&&wc(i,s)&&wc(s,i)&&(e.push(i.i,t.i,s.i),Tc(t),Tc(t.next),t=n=s),t=t.next}while(t!==n);return qr(t)}function ev(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&lv(o,a)){let l=eg(o,a);o=qr(o,o.next),l=qr(l,l.next),Sc(o,e,t,i,s,r,0),Sc(l,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function tv(n,e,t,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,l=r<o-1?e[r+1]*i:n.length,c=J0(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(cv(c))}s.sort(nv);for(let r=0;r<s.length;r++)t=iv(s[r],t);return t}function nv(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function iv(n,e){let t=sv(n,e);if(!t)return e;let i=eg(t,n);return qr(i,i.next),qr(t,t.next)}function sv(n,e){let t=e,i=n.x,s=n.y,r=-1/0,o;if(ta(n,t))return t;do{if(ta(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&$0(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let u=Math.abs(s-t.y)/(i-t.x);wc(t,n)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&rv(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function rv(n,e){return $t(n.prev,n,e.prev)<0&&$t(e.next,n,n.next)<0}function ov(n,e,t,i){let s=n;do s.z===0&&(s.z=nd(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,av(s)}function av(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function nd(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function cv(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function $0(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function Ja(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&$0(n,e,t,i,s,r,o,a)}function lv(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!hv(n,e)&&(wc(n,e)&&wc(e,n)&&uv(n,e)&&($t(n.prev,n,e.prev)||$t(n,e.prev,e))||ta(n,e)&&$t(n.prev,n,n.next)>0&&$t(e.prev,e,e.next)>0)}function $t(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function ta(n,e){return n.x===e.x&&n.y===e.y}function Q0(n,e,t,i){let s=Gl($t(n,e,t)),r=Gl($t(n,e,i)),o=Gl($t(t,i,n)),a=Gl($t(t,i,e));return!!(s!==r&&o!==a||s===0&&Hl(n,t,e)||r===0&&Hl(n,i,e)||o===0&&Hl(t,n,i)||a===0&&Hl(t,e,i))}function Hl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Gl(n){return n>0?1:n<0?-1:0}function hv(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Q0(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function wc(n,e){return $t(n.prev,n,n.next)<0?$t(n,e,n.next)>=0&&$t(n,n.prev,e)>=0:$t(n,e,n.prev)<0||$t(n,n.next,e)<0}function uv(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function eg(n,e){let t=id(n.i,n.x,n.y),i=id(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function $m(n,e,t,i){let s=id(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Tc(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function id(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function fv(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var sd=class{static triangulate(e,t,i=2){return Zy(e,t,i)}},Pr=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Qm(e),e0(i,e);let o=e.length;t.forEach(Qm);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,e0(i,t[l]);let a=sd.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Qm(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function e0(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Ac=class n extends Lt{constructor(e=new ea([new _e(.5,.5),new _e(-.5,.5),new _e(-.5,-.5),new _e(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new dt(s,3)),this.setAttribute("uv",new dt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:dv,y,v=!1,S,w,A,T;m&&(y=m.getSpacedPoints(h),v=!0,f=!1,S=m.computeFrenetFrames(h,!1),w=new D,A=new D,T=new D),f||(g=0,d=0,p=0,x=0);let b=a.extractPoints(c),M=b.shape,I=b.holes;if(!Pr.isClockWise(M)){M=M.reverse();for(let ce=0,oe=I.length;ce<oe;ce++){let te=I[ce];Pr.isClockWise(te)&&(I[ce]=te.reverse())}}function z(ce){let te=10000000000000001e-36,ie=ce[0];for(let Te=1;Te<=ce.length;Te++){let Se=Te%ce.length,Ie=ce[Se],lt=Ie.x-ie.x,rt=Ie.y-ie.y,F=lt*lt+rt*rt,R=Math.max(Math.abs(Ie.x),Math.abs(Ie.y),Math.abs(ie.x),Math.abs(ie.y)),Y=te*R*R;if(F<=Y){ce.splice(Se,1),Te--;continue}ie=Ie}}z(M),I.forEach(z);let V=I.length,H=M;for(let ce=0;ce<V;ce++){let oe=I[ce];M=M.concat(oe)}function U(ce,oe,te){return oe||console.error("THREE.ExtrudeGeometry: vec does not exist"),ce.clone().addScaledVector(oe,te)}let W=M.length;function B(ce,oe,te){let ie,Te,Se,Ie=ce.x-oe.x,lt=ce.y-oe.y,rt=te.x-ce.x,F=te.y-ce.y,R=Ie*Ie+lt*lt,Y=Ie*F-lt*rt;if(Math.abs(Y)>Number.EPSILON){let re=Math.sqrt(R),me=Math.sqrt(rt*rt+F*F),le=oe.x-lt/re,qe=oe.y+Ie/re,Ce=te.x-F/me,ne=te.y+rt/me,Le=((Ce-le)*F-(ne-qe)*rt)/(Ie*F-lt*rt);ie=le+Ie*Le-ce.x,Te=qe+lt*Le-ce.y;let se=ie*ie+Te*Te;if(se<=2)return new _e(ie,Te);Se=Math.sqrt(se/2)}else{let re=!1;Ie>Number.EPSILON?rt>Number.EPSILON&&(re=!0):Ie<-Number.EPSILON?rt<-Number.EPSILON&&(re=!0):Math.sign(lt)===Math.sign(F)&&(re=!0),re?(ie=-lt,Te=Ie,Se=Math.sqrt(R)):(ie=Ie,Te=lt,Se=Math.sqrt(R/2))}return new _e(ie/Se,Te/Se)}let Z=[];for(let ce=0,oe=H.length,te=oe-1,ie=ce+1;ce<oe;ce++,te++,ie++)te===oe&&(te=0),ie===oe&&(ie=0),Z[ce]=B(H[ce],H[te],H[ie]);let q=[],ee,be=Z.concat();for(let ce=0,oe=V;ce<oe;ce++){let te=I[ce];ee=[];for(let ie=0,Te=te.length,Se=Te-1,Ie=ie+1;ie<Te;ie++,Se++,Ie++)Se===Te&&(Se=0),Ie===Te&&(Ie=0),ee[ie]=B(te[ie],te[Se],te[Ie]);q.push(ee),be=be.concat(ee)}let ge;if(g===0)ge=Pr.triangulateShape(H,I);else{let ce=[],oe=[];for(let te=0;te<g;te++){let ie=te/g,Te=d*Math.cos(ie*Math.PI/2),Se=p*Math.sin(ie*Math.PI/2)+x;for(let Ie=0,lt=H.length;Ie<lt;Ie++){let rt=U(H[Ie],Z[Ie],Se);ue(rt.x,rt.y,-Te),ie===0&&ce.push(rt)}for(let Ie=0,lt=V;Ie<lt;Ie++){let rt=I[Ie];ee=q[Ie];let F=[];for(let R=0,Y=rt.length;R<Y;R++){let re=U(rt[R],ee[R],Se);ue(re.x,re.y,-Te),ie===0&&F.push(re)}ie===0&&oe.push(F)}}ge=Pr.triangulateShape(ce,oe)}let pe=ge.length,Ee=p+x;for(let ce=0;ce<W;ce++){let oe=f?U(M[ce],be[ce],Ee):M[ce];v?(A.copy(S.normals[0]).multiplyScalar(oe.x),w.copy(S.binormals[0]).multiplyScalar(oe.y),T.copy(y[0]).add(A).add(w),ue(T.x,T.y,T.z)):ue(oe.x,oe.y,0)}for(let ce=1;ce<=h;ce++)for(let oe=0;oe<W;oe++){let te=f?U(M[oe],be[oe],Ee):M[oe];v?(A.copy(S.normals[ce]).multiplyScalar(te.x),w.copy(S.binormals[ce]).multiplyScalar(te.y),T.copy(y[ce]).add(A).add(w),ue(T.x,T.y,T.z)):ue(te.x,te.y,u/h*ce)}for(let ce=g-1;ce>=0;ce--){let oe=ce/g,te=d*Math.cos(oe*Math.PI/2),ie=p*Math.sin(oe*Math.PI/2)+x;for(let Te=0,Se=H.length;Te<Se;Te++){let Ie=U(H[Te],Z[Te],ie);ue(Ie.x,Ie.y,u+te)}for(let Te=0,Se=I.length;Te<Se;Te++){let Ie=I[Te];ee=q[Te];for(let lt=0,rt=Ie.length;lt<rt;lt++){let F=U(Ie[lt],ee[lt],ie);v?ue(F.x,F.y+y[h-1].y,y[h-1].x+te):ue(F.x,F.y,u+te)}}}$(),J();function $(){let ce=s.length/3;if(f){let oe=0,te=W*oe;for(let ie=0;ie<pe;ie++){let Te=ge[ie];fe(Te[2]+te,Te[1]+te,Te[0]+te)}oe=h+g*2,te=W*oe;for(let ie=0;ie<pe;ie++){let Te=ge[ie];fe(Te[0]+te,Te[1]+te,Te[2]+te)}}else{for(let oe=0;oe<pe;oe++){let te=ge[oe];fe(te[2],te[1],te[0])}for(let oe=0;oe<pe;oe++){let te=ge[oe];fe(te[0]+W*h,te[1]+W*h,te[2]+W*h)}}i.addGroup(ce,s.length/3-ce,0)}function J(){let ce=s.length/3,oe=0;he(H,oe),oe+=H.length;for(let te=0,ie=I.length;te<ie;te++){let Te=I[te];he(Te,oe),oe+=Te.length}i.addGroup(ce,s.length/3-ce,1)}function he(ce,oe){let te=ce.length;for(;--te>=0;){let ie=te,Te=te-1;Te<0&&(Te=ce.length-1);for(let Se=0,Ie=h+g*2;Se<Ie;Se++){let lt=W*Se,rt=W*(Se+1),F=oe+ie+lt,R=oe+Te+lt,Y=oe+Te+rt,re=oe+ie+rt;xe(F,R,Y,re)}}}function ue(ce,oe,te){l.push(ce),l.push(oe),l.push(te)}function fe(ce,oe,te){Oe(ce),Oe(oe),Oe(te);let ie=s.length/3,Te=_.generateTopUV(i,s,ie-3,ie-2,ie-1);O(Te[0]),O(Te[1]),O(Te[2])}function xe(ce,oe,te,ie){Oe(ce),Oe(oe),Oe(ie),Oe(oe),Oe(te),Oe(ie);let Te=s.length/3,Se=_.generateSideWallUV(i,s,Te-6,Te-3,Te-2,Te-1);O(Se[0]),O(Se[1]),O(Se[3]),O(Se[1]),O(Se[2]),O(Se[3])}function Oe(ce){s.push(l[ce*3+0]),s.push(l[ce*3+1]),s.push(l[ce*3+2])}function O(ce){r.push(ce.x),r.push(ce.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return pv(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new oh[s.type]().fromJSON(s)),new n(i,e.options)}},dv={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new _e(r,o),new _e(a,l),new _e(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],u=e[i*3+2],f=e[s*3],d=e[s*3+1],p=e[s*3+2],x=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new _e(o,1-l),new _e(c,1-u),new _e(f,1-p),new _e(x,1-m)]:[new _e(a,1-l),new _e(h,1-u),new _e(d,1-p),new _e(g,1-m)]}};function pv(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Yr=class n extends nh{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},On=class n extends Lt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,d=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let _=m*f-o;for(let y=0;y<c;y++){let v=y*u-r;p.push(v,-_,0),x.push(0,0,1),g.push(y/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<a;_++){let y=_+c*m,v=_+c*(m+1),S=_+1+c*(m+1),w=_+1+c*m;d.push(y,v,w),d.push(v,S,w)}this.setIndex(d),this.setAttribute("position",new dt(p,3)),this.setAttribute("normal",new dt(x,3)),this.setAttribute("uv",new dt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},jr=class n extends Lt{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,f=(t-e)/s,d=new D,p=new _e;for(let x=0;x<=s;x++){for(let g=0;g<=i;g++){let m=r+g/i*o;d.x=u*Math.cos(m),d.y=u*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,h.push(p.x,p.y)}u+=f}for(let x=0;x<s;x++){let g=x*(i+1);for(let m=0;m<i;m++){let _=m+g,y=_,v=_+i+1,S=_+i+2,w=_+1;a.push(y,v,w),a.push(v,S,w)}}this.setIndex(a),this.setAttribute("position",new dt(l,3)),this.setAttribute("normal",new dt(c,3)),this.setAttribute("uv",new dt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Ec=class n extends Lt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new D,f=new D,d=[],p=[],x=[],g=[];for(let m=0;m<=i;m++){let _=[],y=m/i,v=0;m===0&&o===0?v=.5/t:m===i&&l===Math.PI&&(v=-.5/t);for(let S=0;S<=t;S++){let w=S/t;u.x=-e*Math.cos(s+w*r)*Math.sin(o+y*a),u.y=e*Math.cos(o+y*a),u.z=e*Math.sin(s+w*r)*Math.sin(o+y*a),p.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(w+v,1-y),_.push(c++)}h.push(_)}for(let m=0;m<i;m++)for(let _=0;_<t;_++){let y=h[m][_+1],v=h[m][_],S=h[m+1][_],w=h[m+1][_+1];(m!==0||o>0)&&d.push(y,v,w),(m!==i-1||l<Math.PI)&&d.push(v,S,w)}this.setIndex(d),this.setAttribute("position",new dt(p,3)),this.setAttribute("normal",new dt(x,3)),this.setAttribute("uv",new dt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Kr=class n extends Lt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new D,u=new D,f=new D;for(let d=0;d<=i;d++)for(let p=0;p<=s;p++){let x=p/s*r,g=d/i*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(x),u.y=(e+t*Math.cos(g))*Math.sin(x),u.z=t*Math.sin(g),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(p/s),c.push(d/i)}for(let d=1;d<=i;d++)for(let p=1;p<=s;p++){let x=(s+1)*d+p-1,g=(s+1)*(d-1)+p-1,m=(s+1)*(d-1)+p,_=(s+1)*d+p;o.push(x,g,_),o.push(g,m,_)}this.setIndex(o),this.setAttribute("position",new dt(a,3)),this.setAttribute("normal",new dt(l,3)),this.setAttribute("uv",new dt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Zr=class n extends Lt{constructor(e=new _c(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new D,l=new D,c=new _e,h=new D,u=[],f=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new dt(u,3)),this.setAttribute("normal",new dt(f,3)),this.setAttribute("uv",new dt(d,2));function x(){for(let y=0;y<t;y++)g(y);g(r===!1?t:0),_(),m()}function g(y){h=e.getPointAt(y/t,h);let v=o.normals[y],S=o.binormals[y];for(let w=0;w<=s;w++){let A=w/s*Math.PI*2,T=Math.sin(A),b=-Math.cos(A);l.x=b*v.x+T*S.x,l.y=b*v.y+T*S.y,l.z=b*v.z+T*S.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let y=1;y<=t;y++)for(let v=1;v<=s;v++){let S=(s+1)*(y-1)+(v-1),w=(s+1)*y+(v-1),A=(s+1)*y+v,T=(s+1)*(y-1)+v;p.push(S,w,T),p.push(w,A,T)}}function _(){for(let y=0;y<=t;y++)for(let v=0;v<=s;v++)c.x=y/t,c.y=v/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new oh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var sn=class extends Fn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cu,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Xn=class extends sn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new _e(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return yt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ne(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ne(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ne(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Rc=class extends Fn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cu,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=wh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ch=class extends Fn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=O0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},lh=class extends Fn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Wl(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function mv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function gv(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function t0(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,o=0;o!==i;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=n[a+l]}return s}function tg(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let o=r[i];if(o!==void 0)if(Array.isArray(o))do o=r[i],o!==void 0&&(e.push(r.time),t.push(...o)),r=n[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[i],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do o=r[i],o!==void 0&&(e.push(r.time),t.push(o)),r=n[s++];while(r!==void 0)}var Is=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},hh=class extends Is{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jf,endingEnd:Jf}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case $f:r=e,a=2*t-i;break;case Qf:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case $f:o=e,l=2*i-t;break;case Qf:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-t)/(s-t),x=p*p,g=x*p,m=-f*g+2*f*x-f*p,_=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*p+1,y=(-1-d)*g+(1.5+d)*x+.5*p,v=d*g-d*x;for(let S=0;S!==a;++S)r[S]=m*o[h+S]+_*o[c+S]+y*o[l+S]+v*o[u+S];return r}},uh=class extends Is{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},fh=class extends Is{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},qn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Wl(t,this.TimeBufferType),this.values=Wl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Wl(e.times,Array),values:Wl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new fh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new uh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new hh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Nr:t=this.InterpolantFactoryMethodDiscrete;break;case Ur:t=this.InterpolantFactoryMethodLinear;break;case Xl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Nr;case this.InterpolantFactoryMethodLinear:return Ur;case this.InterpolantFactoryMethodSmooth:return Xl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&mv(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Xl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*i,f=u-i,d=u+i;for(let p=0;p!==i;++p){let x=t[u+p];if(x!==t[f+p]||x!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};qn.prototype.ValueTypeName="";qn.prototype.TimeBufferType=Float32Array;qn.prototype.ValueBufferType=Float32Array;qn.prototype.DefaultInterpolation=Ur;var Ps=class extends qn{constructor(e,t,i){super(e,t,i)}};Ps.prototype.ValueTypeName="bool";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=Nr;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Cc=class extends qn{constructor(e,t,i,s){super(e,t,i,s)}};Cc.prototype.ValueTypeName="color";var is=class extends qn{constructor(e,t,i,s){super(e,t,i,s)}};is.prototype.ValueTypeName="number";var dh=class extends Is{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)It.slerpFlat(r,0,o,c-a,o,c,l);return r}},ss=class extends qn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new dh(this.times,this.values,this.getValueSize(),e)}};ss.prototype.ValueTypeName="quaternion";ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Ls=class extends qn{constructor(e,t,i){super(e,t,i)}};Ls.prototype.ValueTypeName="string";Ls.prototype.ValueBufferType=Array;Ls.prototype.DefaultInterpolation=Nr;Ls.prototype.InterpolantFactoryMethodLinear=void 0;Ls.prototype.InterpolantFactoryMethodSmooth=void 0;var rs=class extends qn{constructor(e,t,i,s){super(e,t,i,s)}};rs.prototype.ValueTypeName="vector";var Ic=class{constructor(e="",t=-1,i=[],s=F0){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=wi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push(yv(i[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=i.length;r!==o;++r)t.push(qn.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=gv(l);l=t0(l,1,h),c=t0(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new is(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,i));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(u,f,d,p,x){if(d.length!==0){let g=[],m=[];tg(d,g,m,p),g.length!==0&&x.push(new u(f,g,m))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},p;for(p=0;p<f.length;p++)if(f[p].morphTargets)for(let x=0;x<f[p].morphTargets.length;x++)d[f[p].morphTargets[x]]=-1;for(let x in d){let g=[],m=[];for(let _=0;_!==f[p].morphTargets.length;++_){let y=f[p];g.push(y.time),m.push(y.morphTarget===x?1:0)}s.push(new is(".morphTargetInfluence["+x+"]",g,m))}l=d.length*o}else{let d=".bones["+t[u].name+"]";i(rs,d+".position",f,"pos",s),i(ss,d+".quaternion",f,"rot",s),i(rs,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function xv(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return is;case"vector":case"vector2":case"vector3":case"vector4":return rs;case"color":return Cc;case"quaternion":return ss;case"bool":case"boolean":return Ps;case"string":return Ls}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function yv(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=xv(n.type);if(n.times===void 0){let t=[],i=[];tg(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}var ts={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},ph=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},ng=new ph,os=class{constructor(e){this.manager=e!==void 0?e:ng,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};os.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ts={},rd=class extends Error{constructor(e,t){super(e),this.response=t}},na=class extends os{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ts.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ts[e]!==void 0){Ts[e].push({onLoad:t,onProgress:i,onError:s});return}Ts[e]=[],Ts[e].push({onLoad:t,onProgress:i,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Ts[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,x=0,g=new ReadableStream({start(m){_();function _(){u.read().then(({done:y,value:v})=>{if(y)m.close();else{x+=v.byteLength;let S=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:d});for(let w=0,A=h.length;w<A;w++){let T=h[w];T.onProgress&&T.onProgress(S)}m.enqueue(v),_()}},y=>{m.error(y)})}}});return new Response(g)}else throw new rd(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{ts.add(`file:${e}`,c);let h=Ts[e];delete Ts[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=Ts[e];if(h===void 0)throw this.manager.itemError(e),c;delete Ts[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ho=new WeakMap,mh=class extends os{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ts.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Ho.get(o);u===void 0&&(u=[],Ho.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=qo("img");function l(){h(),t&&t(this);let u=Ho.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Ho.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),ts.remove(`image:${e}`);let f=Ho.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(u)}Ho.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ts.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Pc=class extends os{constructor(e){super(e)}load(e,t,i,s){let r=new fn,o=new mh(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},Jr=class extends Pt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Lc=class extends Jr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ne(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Yf=new et,n0=new D,i0=new D,Dc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _e(512,512),this.mapType=li,this.map=null,this.mapPass=null,this.matrix=new et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ir,this._frameExtents=new _e(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;n0.setFromMatrixPosition(e.matrixWorld),t.position.copy(n0),i0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(i0),t.updateMatrixWorld(),Yf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yf,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Yf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},od=class extends Dc{constructor(){super(new Wt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=Fr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},$r=class extends Jr{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.target=new Pt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new od}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},s0=new et,Za=new D,jf=new D,ad=class extends Dc{constructor(){super(new Wt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new _e(4,2),this._viewportCount=6,this._viewports=[new ct(2,1,1,1),new ct(0,1,1,1),new ct(3,1,1,1),new ct(1,1,1,1),new ct(3,0,1,1),new ct(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Za.setFromMatrixPosition(e.matrixWorld),i.position.copy(Za),jf.copy(i.position),jf.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(jf),i.updateMatrixWorld(),s.makeTranslation(-Za.x,-Za.y,-Za.z),s0.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(s0,i.coordinateSystem,i.reversedDepth)}},Gi=class extends Jr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new ad}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Qr=class extends Br{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},cd=class extends Dc{constructor(){super(new Qr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},or=class extends Jr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.target=new Pt,this.shadow=new cd}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ds=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},eo=class extends Lt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Kf=new WeakMap,Nc=class extends os{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ts.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{if(Kf.has(o)===!0)s&&s(Kf.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ts.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Kf.set(l,c),ts.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ts.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var gh=class extends Wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Cd="\\[\\]\\.:\\/",vv=new RegExp("["+Cd+"]","g"),Id="[^"+Cd+"]",_v="[^"+Cd.replace("\\.","")+"]",Mv=/((?:WC+[\/:])*)/.source.replace("WC",Id),bv=/(WCOD+)?/.source.replace("WCOD",_v),Sv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Id),wv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Id),Tv=new RegExp("^"+Mv+bv+Sv+wv+"$"),Av=["material","materials","bones","map"],ld=class{constructor(e,t,i){let s=i||Vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Vt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(vv,"")}static parseTrackName(e){let t=Tv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Av.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Vt.Composite=ld;Vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Vt.prototype.GetterByBindingType=[Vt.prototype._getValue_direct,Vt.prototype._getValue_array,Vt.prototype._getValue_arrayElement,Vt.prototype._getValue_toArray];Vt.prototype.SetterByBindingTypeAndVersioning=[[Vt.prototype._setValue_direct,Vt.prototype._setValue_direct_setNeedsUpdate,Vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_array,Vt.prototype._setValue_array_setNeedsUpdate,Vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_arrayElement,Vt.prototype._setValue_arrayElement_setNeedsUpdate,Vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_fromArray,Vt.prototype._setValue_fromArray_setNeedsUpdate,Vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var z3=new Float32Array(1);function Pd(n,e,t,i){let s=Ev(i);switch(t){case vd:return n*e;case aa:return n*e/s.components*s.byteLength;case Ph:return n*e/s.components*s.byteLength;case Md:return n*e*2/s.components*s.byteLength;case Lh:return n*e*2/s.components*s.byteLength;case _d:return n*e*3/s.components*s.byteLength;case hi:return n*e*4/s.components*s.byteLength;case Dh:return n*e*4/s.components*s.byteLength;case Fc:case Oc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case kc:case Bc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Uh:case Oh:return Math.max(n,16)*Math.max(e,8)/4;case Nh:case Fh:return Math.max(n,8)*Math.max(e,8)/2;case kh:case Bh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case zh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Vh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Hh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Gh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Wh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Xh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case qh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Yh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case jh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Kh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Zh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Jh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case $h:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Qh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case eu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case tu:case nu:case iu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case su:case ru:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ou:case au:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ev(n){switch(n){case li:case md:return{byteLength:1,components:1};case sa:case gd:case cr:return{byteLength:2,components:1};case Ch:case Ih:return{byteLength:2,components:4};case ar:case Rh:case Ai:return{byteLength:4,components:1};case xd:case yd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ag(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Cv(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],x=u[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let x=u[d];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Iv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pv=`#ifdef USE_ALPHAHASH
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
#endif`,Lv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Uv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fv=`#ifdef USE_AOMAP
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
#endif`,Ov=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kv=`#ifdef USE_BATCHING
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
#endif`,Bv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gv=`#ifdef USE_IRIDESCENCE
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
#endif`,Wv=`#ifdef USE_BUMPMAP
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
#endif`,Xv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Zv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Jv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$v=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Qv=`#define PI 3.141592653589793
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
#endif`,v_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,__=`varying vec3 vViewPosition;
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
#endif`,k_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,B_=`#if defined( USE_POINTS_UV )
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
vec3 nonPerturbedNormal = normal;`,j_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,K_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z_=`#ifndef FLAT_SHADED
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
#endif`,e2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,t2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,n2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,i2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,s2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,r2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,o2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,a2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,c2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,l2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,h2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,u2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,f2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,d2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,p2=`float getShadowMask() {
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
}`,m2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,g2=`#ifdef USE_SKINNING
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
#endif`,x2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,y2=`#ifdef USE_SKINNING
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
#endif`,v2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,M2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,b2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,S2=`#ifdef USE_TRANSMISSION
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
#endif`,w2=`#ifdef USE_TRANSMISSION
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
#endif`,T2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,C2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,I2=`uniform sampler2D t2D;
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
}`,P2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,D2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U2=`#include <common>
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
}`,F2=`#if DEPTH_PACKING == 3200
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
}`,O2=`#define DISTANCE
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
}`,k2=`#define DISTANCE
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
}`,B2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,z2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V2=`uniform float scale;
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
}`,H2=`uniform vec3 diffuse;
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
}`,G2=`#include <common>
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
}`,W2=`uniform vec3 diffuse;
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
}`,X2=`#define LAMBERT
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
}`,q2=`#define LAMBERT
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
}`,Y2=`#define MATCAP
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
}`,j2=`#define MATCAP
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
}`,K2=`#define NORMAL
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
}`,Z2=`#define NORMAL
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
}`,J2=`#define PHONG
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
}`,$2=`#define PHONG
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
}`,Q2=`#define STANDARD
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
}`,xt={alphahash_fragment:Iv,alphahash_pars_fragment:Pv,alphamap_fragment:Lv,alphamap_pars_fragment:Dv,alphatest_fragment:Nv,alphatest_pars_fragment:Uv,aomap_fragment:Fv,aomap_pars_fragment:Ov,batching_pars_vertex:kv,batching_vertex:Bv,begin_vertex:zv,beginnormal_vertex:Vv,bsdfs:Hv,iridescence_fragment:Gv,bumpmap_pars_fragment:Wv,clipping_planes_fragment:Xv,clipping_planes_pars_fragment:qv,clipping_planes_pars_vertex:Yv,clipping_planes_vertex:jv,color_fragment:Kv,color_pars_fragment:Zv,color_pars_vertex:Jv,color_vertex:$v,common:Qv,cube_uv_reflection_fragment:e_,defaultnormal_vertex:t_,displacementmap_pars_vertex:n_,displacementmap_vertex:i_,emissivemap_fragment:s_,emissivemap_pars_fragment:r_,colorspace_fragment:o_,colorspace_pars_fragment:a_,envmap_fragment:c_,envmap_common_pars_fragment:l_,envmap_pars_fragment:h_,envmap_pars_vertex:u_,envmap_physical_pars_fragment:b_,envmap_vertex:f_,fog_vertex:d_,fog_pars_vertex:p_,fog_fragment:m_,fog_pars_fragment:g_,gradientmap_pars_fragment:x_,lightmap_pars_fragment:y_,lights_lambert_fragment:v_,lights_lambert_pars_fragment:__,lights_pars_begin:M_,lights_toon_fragment:S_,lights_toon_pars_fragment:w_,lights_phong_fragment:T_,lights_phong_pars_fragment:A_,lights_physical_fragment:E_,lights_physical_pars_fragment:R_,lights_fragment_begin:C_,lights_fragment_maps:I_,lights_fragment_end:P_,logdepthbuf_fragment:L_,logdepthbuf_pars_fragment:D_,logdepthbuf_pars_vertex:N_,logdepthbuf_vertex:U_,map_fragment:F_,map_pars_fragment:O_,map_particle_fragment:k_,map_particle_pars_fragment:B_,metalnessmap_fragment:z_,metalnessmap_pars_fragment:V_,morphinstance_vertex:H_,morphcolor_vertex:G_,morphnormal_vertex:W_,morphtarget_pars_vertex:X_,morphtarget_vertex:q_,normal_fragment_begin:Y_,normal_fragment_maps:j_,normal_pars_fragment:K_,normal_pars_vertex:Z_,normal_vertex:J_,normalmap_pars_fragment:$_,clearcoat_normal_fragment_begin:Q_,clearcoat_normal_fragment_maps:e2,clearcoat_pars_fragment:t2,iridescence_pars_fragment:n2,opaque_fragment:i2,packing:s2,premultiplied_alpha_fragment:r2,project_vertex:o2,dithering_fragment:a2,dithering_pars_fragment:c2,roughnessmap_fragment:l2,roughnessmap_pars_fragment:h2,shadowmap_pars_fragment:u2,shadowmap_pars_vertex:f2,shadowmap_vertex:d2,shadowmask_pars_fragment:p2,skinbase_vertex:m2,skinning_pars_vertex:g2,skinning_vertex:x2,skinnormal_vertex:y2,specularmap_fragment:v2,specularmap_pars_fragment:_2,tonemapping_fragment:M2,tonemapping_pars_fragment:b2,transmission_fragment:S2,transmission_pars_fragment:w2,uv_pars_fragment:T2,uv_pars_vertex:A2,uv_vertex:E2,worldpos_vertex:R2,background_vert:C2,background_frag:I2,backgroundCube_vert:P2,backgroundCube_frag:L2,cube_vert:D2,cube_frag:N2,depth_vert:U2,depth_frag:F2,distanceRGBA_vert:O2,distanceRGBA_frag:k2,equirect_vert:B2,equirect_frag:z2,linedashed_vert:V2,linedashed_frag:H2,meshbasic_vert:G2,meshbasic_frag:W2,meshlambert_vert:X2,meshlambert_frag:q2,meshmatcap_vert:Y2,meshmatcap_frag:j2,meshnormal_vert:K2,meshnormal_frag:Z2,meshphong_vert:J2,meshphong_frag:$2,meshphysical_vert:Q2,meshphysical_frag:eM,meshtoon_vert:tM,meshtoon_frag:nM,points_vert:iM,points_frag:sM,shadow_vert:rM,shadow_frag:oM,sprite_vert:aM,sprite_frag:cM},Ve={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new gt}},envmap:{envMap:{value:null},envMapRotation:{value:new gt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new gt},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0},uvTransform:{value:new gt}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}}},cs={basic:{uniforms:kn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.fog]),vertexShader:xt.meshbasic_vert,fragmentShader:xt.meshbasic_frag},lambert:{uniforms:kn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new Ne(0)}}]),vertexShader:xt.meshlambert_vert,fragmentShader:xt.meshlambert_frag},phong:{uniforms:kn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30}}]),vertexShader:xt.meshphong_vert,fragmentShader:xt.meshphong_frag},standard:{uniforms:kn([Ve.common,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.roughnessmap,Ve.metalnessmap,Ve.fog,Ve.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag},toon:{uniforms:kn([Ve.common,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.gradientmap,Ve.fog,Ve.lights,{emissive:{value:new Ne(0)}}]),vertexShader:xt.meshtoon_vert,fragmentShader:xt.meshtoon_frag},matcap:{uniforms:kn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,{matcap:{value:null}}]),vertexShader:xt.meshmatcap_vert,fragmentShader:xt.meshmatcap_frag},points:{uniforms:kn([Ve.points,Ve.fog]),vertexShader:xt.points_vert,fragmentShader:xt.points_frag},dashed:{uniforms:kn([Ve.common,Ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xt.linedashed_vert,fragmentShader:xt.linedashed_frag},depth:{uniforms:kn([Ve.common,Ve.displacementmap]),vertexShader:xt.depth_vert,fragmentShader:xt.depth_frag},normal:{uniforms:kn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,{opacity:{value:1}}]),vertexShader:xt.meshnormal_vert,fragmentShader:xt.meshnormal_frag},sprite:{uniforms:kn([Ve.sprite,Ve.fog]),vertexShader:xt.sprite_vert,fragmentShader:xt.sprite_frag},background:{uniforms:{uvTransform:{value:new gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xt.background_vert,fragmentShader:xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new gt}},vertexShader:xt.backgroundCube_vert,fragmentShader:xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xt.cube_vert,fragmentShader:xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xt.equirect_vert,fragmentShader:xt.equirect_frag},distanceRGBA:{uniforms:kn([Ve.common,Ve.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xt.distanceRGBA_vert,fragmentShader:xt.distanceRGBA_frag},shadow:{uniforms:kn([Ve.lights,Ve.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:xt.shadow_vert,fragmentShader:xt.shadow_frag}};cs.physical={uniforms:kn([cs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new gt},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new gt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new gt},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new gt},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new gt},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new gt},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new gt}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag};var hu={r:0,b:0,g:0},ro=new Wn,lM=new et;function hM(n,e,t,i,s,r,o){let a=new Ne(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function p(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?t:e).get(v)),v}function x(y){let v=!1,S=p(y);S===null?m(a,l):S&&S.isColor&&(m(S,1),v=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(y,v){let S=p(v);S&&(S.isCubeTexture||S.mapping===Uc)?(h===void 0&&(h=new ht(new Ti(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:so(cs.backgroundCube.uniforms),vertexShader:cs.backgroundCube.vertexShader,fragmentShader:cs.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,A,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ro.copy(v.backgroundRotation),ro.x*=-1,ro.y*=-1,ro.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(ro.y*=-1,ro.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(lM.makeRotationFromEuler(ro)),h.material.toneMapped=bt.getTransfer(S.colorSpace)!==Ot,(u!==S||f!==S.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=S,f=S.version,d=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new ht(new On(2,2),new on({name:"BackgroundMaterial",uniforms:so(cs.background.uniforms),vertexShader:cs.background.vertexShader,fragmentShader:cs.background.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=bt.getTransfer(S.colorSpace)!==Ot,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||f!==S.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=S,f=S.version,d=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,v){y.getRGB(hu,Ed(n)),i.buffers.color.setClear(hu.r,hu.g,hu.b,v,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),l=v,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,m(a,l)},render:x,addToRenderList:g,dispose:_}}function uM(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(M,I,N,z,V){let H=!1,U=u(z,N,I);r!==U&&(r=U,c(r.object)),H=d(M,z,N,V),H&&p(M,z,N,V),V!==null&&e.update(V,n.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,v(M,I,N,z),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function u(M,I,N){let z=N.wireframe===!0,V=i[M.id];V===void 0&&(V={},i[M.id]=V);let H=V[I.id];H===void 0&&(H={},V[I.id]=H);let U=H[z];return U===void 0&&(U=f(l()),H[z]=U),U}function f(M){let I=[],N=[],z=[];for(let V=0;V<t;V++)I[V]=0,N[V]=0,z[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:N,attributeDivisors:z,object:M,attributes:{},index:null}}function d(M,I,N,z){let V=r.attributes,H=I.attributes,U=0,W=N.getAttributes();for(let B in W)if(W[B].location>=0){let q=V[B],ee=H[B];if(ee===void 0&&(B==="instanceMatrix"&&M.instanceMatrix&&(ee=M.instanceMatrix),B==="instanceColor"&&M.instanceColor&&(ee=M.instanceColor)),q===void 0||q.attribute!==ee||ee&&q.data!==ee.data)return!0;U++}return r.attributesNum!==U||r.index!==z}function p(M,I,N,z){let V={},H=I.attributes,U=0,W=N.getAttributes();for(let B in W)if(W[B].location>=0){let q=H[B];q===void 0&&(B==="instanceMatrix"&&M.instanceMatrix&&(q=M.instanceMatrix),B==="instanceColor"&&M.instanceColor&&(q=M.instanceColor));let ee={};ee.attribute=q,q&&q.data&&(ee.data=q.data),V[B]=ee,U++}r.attributes=V,r.attributesNum=U,r.index=z}function x(){let M=r.newAttributes;for(let I=0,N=M.length;I<N;I++)M[I]=0}function g(M){m(M,0)}function m(M,I){let N=r.newAttributes,z=r.enabledAttributes,V=r.attributeDivisors;N[M]=1,z[M]===0&&(n.enableVertexAttribArray(M),z[M]=1),V[M]!==I&&(n.vertexAttribDivisor(M,I),V[M]=I)}function _(){let M=r.newAttributes,I=r.enabledAttributes;for(let N=0,z=I.length;N<z;N++)I[N]!==M[N]&&(n.disableVertexAttribArray(N),I[N]=0)}function y(M,I,N,z,V,H,U){U===!0?n.vertexAttribIPointer(M,I,N,V,H):n.vertexAttribPointer(M,I,N,z,V,H)}function v(M,I,N,z){x();let V=z.attributes,H=N.getAttributes(),U=I.defaultAttributeValues;for(let W in H){let B=H[W];if(B.location>=0){let Z=V[W];if(Z===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(Z=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(Z=M.instanceColor)),Z!==void 0){let q=Z.normalized,ee=Z.itemSize,be=e.get(Z);if(be===void 0)continue;let ge=be.buffer,pe=be.type,Ee=be.bytesPerElement,$=pe===n.INT||pe===n.UNSIGNED_INT||Z.gpuType===Rh;if(Z.isInterleavedBufferAttribute){let J=Z.data,he=J.stride,ue=Z.offset;if(J.isInstancedInterleavedBuffer){for(let fe=0;fe<B.locationSize;fe++)m(B.location+fe,J.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let fe=0;fe<B.locationSize;fe++)g(B.location+fe);n.bindBuffer(n.ARRAY_BUFFER,ge);for(let fe=0;fe<B.locationSize;fe++)y(B.location+fe,ee/B.locationSize,pe,q,he*Ee,(ue+ee/B.locationSize*fe)*Ee,$)}else{if(Z.isInstancedBufferAttribute){for(let J=0;J<B.locationSize;J++)m(B.location+J,Z.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let J=0;J<B.locationSize;J++)g(B.location+J);n.bindBuffer(n.ARRAY_BUFFER,ge);for(let J=0;J<B.locationSize;J++)y(B.location+J,ee/B.locationSize,pe,q,ee*Ee,ee/B.locationSize*J*Ee,$)}}else if(U!==void 0){let q=U[W];if(q!==void 0)switch(q.length){case 2:n.vertexAttrib2fv(B.location,q);break;case 3:n.vertexAttrib3fv(B.location,q);break;case 4:n.vertexAttrib4fv(B.location,q);break;default:n.vertexAttrib1fv(B.location,q)}}}}_()}function S(){T();for(let M in i){let I=i[M];for(let N in I){let z=I[N];for(let V in z)h(z[V].object),delete z[V];delete I[N]}delete i[M]}}function w(M){if(i[M.id]===void 0)return;let I=i[M.id];for(let N in I){let z=I[N];for(let V in z)h(z[V].object),delete z[V];delete I[N]}delete i[M.id]}function A(M){for(let I in i){let N=i[I];if(N[M.id]===void 0)continue;let z=N[M.id];for(let V in z)h(z[V].object),delete z[V];delete N[M.id]}}function T(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:b,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function fM(n,e,t){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),t.update(h,i,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];t.update(d,i,1)}function l(c,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)o(c[p],h[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let p=0;for(let x=0;x<u;x++)p+=h[x]*f[x];t.update(p,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function dM(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==hi&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let T=A===cr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==li&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Ai&&!T)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=p>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:S,maxSamples:w}}function pM(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Si,a=new gt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=n.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let _=r?0:i,y=_*4,v=m.clippingState||null;l.value=v,v=h(p,f,y,d);for(let S=0;S!==y;++S)v[S]=t[S];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,d,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=d+x*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,v=d;y!==x;++y,v+=4)o.copy(u[y]).applyMatrix4(_,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function mM(n){let e=new WeakMap;function t(o,a){return a===Th?o.mapping=to:a===Ah&&(o.mapping=no),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Th||a===Ah)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ql(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var ha=4,ig=[.125,.215,.35,.446,.526,.582],co=20,Ld=new Qr,sg=new Ne,Dd=null,Nd=0,Ud=0,Fd=!1,ao=(1+Math.sqrt(5))/2,la=1/ao,rg=[new D(-ao,la,0),new D(ao,la,0),new D(-la,0,ao),new D(la,0,ao),new D(0,ao,-la),new D(0,ao,la),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],gM=new D,fa=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=gM}=r;Dd=this._renderer.getRenderTarget(),Nd=this._renderer.getActiveCubeFace(),Ud=this._renderer.getActiveMipmapLevel(),Fd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ag(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Dd,Nd,Ud),this._renderer.xr.enabled=Fd,e.scissorTest=!1,uu(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===to||e.mapping===no?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Dd=this._renderer.getRenderTarget(),Nd=this._renderer.getActiveCubeFace(),Ud=this._renderer.getActiveMipmapLevel(),Fd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Tn,minFilter:Tn,generateMipmaps:!1,type:cr,format:hi,colorSpace:An,depthBuffer:!1},s=og(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=og(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=xM(r)),this._blurMaterial=yM(r,e,t)}return s}_compileMaterial(e){let t=new ht(this._lodPlanes[0],e);this._renderer.compile(t,Ld)}_sceneToCubeUV(e,t,i,s,r){let l=new Wt(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(sg),u.toneMapping=Us,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new St({name:"PMREM.Background",side:En,depthWrite:!1,depthTest:!1}),g=new ht(new Ti,x),m=!1,_=e.background;_?_.isColor&&(x.color.copy(_),e.background=null,m=!0):(x.color.copy(sg),m=!0);for(let y=0;y<6;y++){let v=y%3;v===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):v===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));let S=this._cubeSize;uu(s,v*S,y>2?S:0,S,S),u.setRenderTarget(s),m&&u.render(g,l),u.render(e,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=_}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===to||e.mapping===no;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=cg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ag());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ht(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;uu(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Ld)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=rg[(s-r-1)%rg.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ht(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*co-1),x=r/p,g=isFinite(r)?1+Math.floor(h*x):co;g>co&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${co}`);let m=[],_=0;for(let A=0;A<co;++A){let T=A/x,b=Math.exp(-T*T/2);m.push(b),A===0?_+=b:A<g&&(_+=2*b)}for(let A=0;A<m.length;A++)m[A]=m[A]/_;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=p,f.mipInt.value=y-i;let v=this._sizeLods[s],S=3*v*(s>y-ha?s-y+ha:0),w=4*(this._cubeSize-v);uu(t,S,w,3*v,2*v),l.setRenderTarget(t),l.render(u,Ld)}};function xM(n){let e=[],t=[],i=[],s=n,r=n-ha+1+ig.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-ha?l=ig[o-n+ha-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,p=6,x=3,g=2,m=1,_=new Float32Array(x*p*d),y=new Float32Array(g*p*d),v=new Float32Array(m*p*d);for(let w=0;w<d;w++){let A=w%3*2/3-1,T=w>2?0:-1,b=[A,T,0,A+2/3,T,0,A+2/3,T+1,0,A,T,0,A+2/3,T+1,0,A,T+1,0];_.set(b,x*p*w),y.set(f,g*p*w);let M=[w,w,w,w,w,w];v.set(M,m*p*w)}let S=new Lt;S.setAttribute("position",new wt(_,x)),S.setAttribute("uv",new wt(y,g)),S.setAttribute("faceIndex",new wt(v,m)),e.push(S),s>ha&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function og(n,e,t){let i=new Nn(n,e,t);return i.texture.mapping=Uc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function uu(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function yM(n,e,t){let i=new Float32Array(co),s=new D(0,1,0);return new on({name:"SphericalGaussianBlur",defines:{n:co,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:qd(),fragmentShader:`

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
		`,blending:Ns,depthTest:!1,depthWrite:!1})}function ag(){return new on({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qd(),fragmentShader:`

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
		`,blending:Ns,depthTest:!1,depthWrite:!1})}function cg(){return new on({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ns,depthTest:!1,depthWrite:!1})}function qd(){return`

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
	`}function vM(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Th||l===Ah,h=l===to||l===no;if(c||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new fa(n)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new fa(n)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function _M(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Yo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function MM(n,e,t,i){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let p in f.attributes)e.remove(f.attributes[p]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)e.update(f[d],n.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,p=u.attributes.position,x=0;if(d!==null){let _=d.array;x=d.version;for(let y=0,v=_.length;y<v;y+=3){let S=_[y+0],w=_[y+1],A=_[y+2];f.push(S,w,w,A,A,S)}}else if(p!==void 0){let _=p.array;x=p.version;for(let y=0,v=_.length/3-1;y<v;y+=3){let S=y+0,w=y+1,A=y+2;f.push(S,w,w,A,A,S)}}else return;let g=new(Ad(f)?oc:kr)(f,1);g.version=x;let m=r.get(u);m&&e.remove(m),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function bM(n,e,t){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*o),t.update(d,i,1)}function c(f,d,p){p!==0&&(n.drawElementsInstanced(i,d,r,f*o,p),t.update(d,i,p))}function h(f,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];t.update(g,i,1)}function u(f,d,p,x){if(p===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)c(f[m]/o,d[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,x,0,p);let m=0;for(let _=0;_<p;_++)m+=d[_]*x[_];t.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function SM(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function wM(n,e,t){let i=new WeakMap,s=new ct;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let b=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],y=0;d===!0&&(y=1),p===!0&&(y=2),x===!0&&(y=3);let v=a.attributes.position.count*y,S=1;v>e.maxTextureSize&&(S=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let w=new Float32Array(v*S*4*u),A=new sc(w,v,S,u);A.type=Ai,A.needsUpdate=!0;let T=y*4;for(let M=0;M<u;M++){let I=g[M],N=m[M],z=_[M],V=v*S*4*M;for(let H=0;H<I.count;H++){let U=H*T;d===!0&&(s.fromBufferAttribute(I,H),w[V+U+0]=s.x,w[V+U+1]=s.y,w[V+U+2]=s.z,w[V+U+3]=0),p===!0&&(s.fromBufferAttribute(N,H),w[V+U+4]=s.x,w[V+U+5]=s.y,w[V+U+6]=s.z,w[V+U+7]=0),x===!0&&(s.fromBufferAttribute(z,H),w[V+U+8]=s.x,w[V+U+9]=s.y,w[V+U+10]=s.z,w[V+U+11]=z.itemSize===4?s.w:1)}}f={count:u,texture:A,size:new _e(v,S)},i.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function TM(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Eg=new fn,lg=new dc(1,1),Rg=new sc,Cg=new Jl,Ig=new ac,hg=[],ug=[],fg=new Float32Array(16),dg=new Float32Array(9),pg=new Float32Array(4);function da(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=hg[s];if(r===void 0&&(r=new Float32Array(s),hg[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function pn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function mn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function pu(n,e){let t=ug[e];t===void 0&&(t=new Int32Array(e),ug[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function AM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function EM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;n.uniform2fv(this.addr,e),mn(t,e)}}function RM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(pn(t,e))return;n.uniform3fv(this.addr,e),mn(t,e)}}function CM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;n.uniform4fv(this.addr,e),mn(t,e)}}function IM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(pn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,i))return;pg.set(i),n.uniformMatrix2fv(this.addr,!1,pg),mn(t,i)}}function PM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(pn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,i))return;dg.set(i),n.uniformMatrix3fv(this.addr,!1,dg),mn(t,i)}}function LM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(pn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,i))return;fg.set(i),n.uniformMatrix4fv(this.addr,!1,fg),mn(t,i)}}function DM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function NM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;n.uniform2iv(this.addr,e),mn(t,e)}}function UM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;n.uniform3iv(this.addr,e),mn(t,e)}}function FM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;n.uniform4iv(this.addr,e),mn(t,e)}}function OM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function kM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;n.uniform2uiv(this.addr,e),mn(t,e)}}function BM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;n.uniform3uiv(this.addr,e),mn(t,e)}}function zM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;n.uniform4uiv(this.addr,e),mn(t,e)}}function VM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(lg.compareFunction=Sd,r=lg):r=Eg,t.setTexture2D(e||r,s)}function HM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Cg,s)}function GM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Ig,s)}function WM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Rg,s)}function XM(n){switch(n){case 5126:return AM;case 35664:return EM;case 35665:return RM;case 35666:return CM;case 35674:return IM;case 35675:return PM;case 35676:return LM;case 5124:case 35670:return DM;case 35667:case 35671:return NM;case 35668:case 35672:return UM;case 35669:case 35673:return FM;case 5125:return OM;case 36294:return kM;case 36295:return BM;case 36296:return zM;case 35678:case 36198:case 36298:case 36306:case 35682:return VM;case 35679:case 36299:case 36307:return HM;case 35680:case 36300:case 36308:case 36293:return GM;case 36289:case 36303:case 36311:case 36292:return WM}}function qM(n,e){n.uniform1fv(this.addr,e)}function YM(n,e){let t=da(e,this.size,2);n.uniform2fv(this.addr,t)}function jM(n,e){let t=da(e,this.size,3);n.uniform3fv(this.addr,t)}function KM(n,e){let t=da(e,this.size,4);n.uniform4fv(this.addr,t)}function ZM(n,e){let t=da(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function JM(n,e){let t=da(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function $M(n,e){let t=da(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function QM(n,e){n.uniform1iv(this.addr,e)}function eb(n,e){n.uniform2iv(this.addr,e)}function tb(n,e){n.uniform3iv(this.addr,e)}function nb(n,e){n.uniform4iv(this.addr,e)}function ib(n,e){n.uniform1uiv(this.addr,e)}function sb(n,e){n.uniform2uiv(this.addr,e)}function rb(n,e){n.uniform3uiv(this.addr,e)}function ob(n,e){n.uniform4uiv(this.addr,e)}function ab(n,e,t){let i=this.cache,s=e.length,r=pu(t,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Eg,r[o])}function cb(n,e,t){let i=this.cache,s=e.length,r=pu(t,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Cg,r[o])}function lb(n,e,t){let i=this.cache,s=e.length,r=pu(t,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Ig,r[o])}function hb(n,e,t){let i=this.cache,s=e.length,r=pu(t,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Rg,r[o])}function ub(n){switch(n){case 5126:return qM;case 35664:return YM;case 35665:return jM;case 35666:return KM;case 35674:return ZM;case 35675:return JM;case 35676:return $M;case 5124:case 35670:return QM;case 35667:case 35671:return eb;case 35668:case 35672:return tb;case 35669:case 35673:return nb;case 5125:return ib;case 36294:return sb;case 36295:return rb;case 36296:return ob;case 35678:case 36198:case 36298:case 36306:case 35682:return ab;case 35679:case 36299:case 36307:return cb;case 35680:case 36300:case 36308:case 36293:return lb;case 36289:case 36303:case 36311:case 36292:return hb}}var kd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=XM(t.type)}},Bd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ub(t.type)}},zd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Od=/(\w+)(\])?(\[|\.)?/g;function mg(n,e){n.seq.push(e),n.map[e.id]=e}function fb(n,e,t){let i=n.name,s=i.length;for(Od.lastIndex=0;;){let r=Od.exec(i),o=Od.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){mg(t,c===void 0?new kd(a,n,e):new Bd(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new zd(a),mg(t,u)),t=u}}}var ua=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);fb(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function gg(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var db=37297,pb=0;function mb(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var xg=new gt;function gb(n){bt._getMatrix(xg,bt.workingColorSpace,n);let e=`mat3( ${xg.elements.map(t=>t.toFixed(4))} )`;switch(bt.getTransfer(n)){case nc:return[e,"LinearTransferOETF"];case Ot:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function yg(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+mb(n.getShaderSource(e),a)}else return r}function xb(n,e){let t=gb(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function yb(n,e){let t;switch(e){case R0:t="Linear";break;case C0:t="Reinhard";break;case I0:t="Cineon";break;case P0:t="ACESFilmic";break;case D0:t="AgX";break;case N0:t="Neutral";break;case L0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var fu=new D;function vb(){bt.getLuminanceCoefficients(fu);let n=fu.x.toFixed(4),e=fu.y.toFixed(4),t=fu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _b(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hc).join(`
`)}function Mb(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function bb(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Hc(n){return n!==""}function vg(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function _g(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Sb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vd(n){return n.replace(Sb,Tb)}var wb=new Map;function Tb(n,e){let t=xt[e];if(t===void 0){let i=wb.get(e);if(i!==void 0)t=xt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Vd(t)}var Ab=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mg(n){return n.replace(Ab,Eb)}function Eb(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function bg(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Rb(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===ud?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===a0?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===as&&(e="SHADOWMAP_TYPE_VSM"),e}function Cb(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case to:case no:e="ENVMAP_TYPE_CUBE";break;case Uc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Ib(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case no:e="ENVMAP_MODE_REFRACTION";break}return e}function Pb(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case wh:e="ENVMAP_BLENDING_MULTIPLY";break;case A0:e="ENVMAP_BLENDING_MIX";break;case E0:e="ENVMAP_BLENDING_ADD";break}return e}function Lb(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Db(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Rb(t),c=Cb(t),h=Ib(t),u=Pb(t),f=Lb(t),d=_b(t),p=Mb(r),x=s.createProgram(),g,m,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Hc).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Hc).join(`
`),m.length>0&&(m+=`
`)):(g=[bg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hc).join(`
`),m=[bg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Us?"#define TONE_MAPPING":"",t.toneMapping!==Us?xt.tonemapping_pars_fragment:"",t.toneMapping!==Us?yb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",xt.colorspace_pars_fragment,xb("linearToOutputTexel",t.outputColorSpace),vb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Hc).join(`
`)),o=Vd(o),o=vg(o,t),o=_g(o,t),a=Vd(a),a=vg(a,t),a=_g(a,t),o=Mg(o),a=Mg(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===wd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===wd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=_+g+o,v=_+m+a,S=gg(s,s.VERTEX_SHADER,y),w=gg(s,s.FRAGMENT_SHADER,v);s.attachShader(x,S),s.attachShader(x,w),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(I){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(x)||"",z=s.getShaderInfoLog(S)||"",V=s.getShaderInfoLog(w)||"",H=N.trim(),U=z.trim(),W=V.trim(),B=!0,Z=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,S,w);else{let q=yg(s,S,"vertex"),ee=yg(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+H+`
`+q+`
`+ee)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(U===""||W==="")&&(Z=!1);Z&&(I.diagnostics={runnable:B,programLog:H,vertexShader:{log:U,prefix:g},fragmentShader:{log:W,prefix:m}})}s.deleteShader(S),s.deleteShader(w),T=new ua(s,x),b=bb(s,x)}let T;this.getUniforms=function(){return T===void 0&&A(this),T};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,db)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=pb++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=w,this}var Nb=0,Hd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Gd(e),t.set(e,i)),i}},Gd=class{constructor(e){this.id=Nb++,this.code=e,this.usedTimes=0}};function Ub(n,e,t,i,s,r,o){let a=new rc,l=new Hd,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,M,I,N,z){let V=N.fog,H=z.geometry,U=b.isMeshStandardMaterial?N.environment:null,W=(b.isMeshStandardMaterial?t:e).get(b.envMap||U),B=W&&W.mapping===Uc?W.image.height:null,Z=p[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let q=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ee=q!==void 0?q.length:0,be=0;H.morphAttributes.position!==void 0&&(be=1),H.morphAttributes.normal!==void 0&&(be=2),H.morphAttributes.color!==void 0&&(be=3);let ge,pe,Ee,$;if(Z){let mt=cs[Z];ge=mt.vertexShader,pe=mt.fragmentShader}else ge=b.vertexShader,pe=b.fragmentShader,l.update(b),Ee=l.getVertexShaderID(b),$=l.getFragmentShaderID(b);let J=n.getRenderTarget(),he=n.state.buffers.depth.getReversed(),ue=z.isInstancedMesh===!0,fe=z.isBatchedMesh===!0,xe=!!b.map,Oe=!!b.matcap,O=!!W,ce=!!b.aoMap,oe=!!b.lightMap,te=!!b.bumpMap,ie=!!b.normalMap,Te=!!b.displacementMap,Se=!!b.emissiveMap,Ie=!!b.metalnessMap,lt=!!b.roughnessMap,rt=b.anisotropy>0,F=b.clearcoat>0,R=b.dispersion>0,Y=b.iridescence>0,re=b.sheen>0,me=b.transmission>0,le=rt&&!!b.anisotropyMap,qe=F&&!!b.clearcoatMap,Ce=F&&!!b.clearcoatNormalMap,ne=F&&!!b.clearcoatRoughnessMap,Le=Y&&!!b.iridescenceMap,se=Y&&!!b.iridescenceThicknessMap,Pe=re&&!!b.sheenColorMap,Xe=re&&!!b.sheenRoughnessMap,ze=!!b.specularMap,De=!!b.specularColorMap,Fe=!!b.specularIntensityMap,k=me&&!!b.transmissionMap,ve=me&&!!b.thicknessMap,Re=!!b.gradientMap,ke=!!b.alphaMap,Ae=b.alphaTest>0,de=!!b.alphaHash,Ke=!!b.extensions,$e=Us;b.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&($e=n.toneMapping);let Nt={shaderID:Z,shaderType:b.type,shaderName:b.name,vertexShader:ge,fragmentShader:pe,defines:b.defines,customVertexShaderID:Ee,customFragmentShaderID:$,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:fe,batchingColor:fe&&z._colorsTexture!==null,instancing:ue,instancingColor:ue&&z.instanceColor!==null,instancingMorph:ue&&z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:J===null?n.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:An,alphaToCoverage:!!b.alphaToCoverage,map:xe,matcap:Oe,envMap:O,envMapMode:O&&W.mapping,envMapCubeUVHeight:B,aoMap:ce,lightMap:oe,bumpMap:te,normalMap:ie,displacementMap:f&&Te,emissiveMap:Se,normalMapObjectSpace:ie&&b.normalMapType===B0,normalMapTangentSpace:ie&&b.normalMapType===cu,metalnessMap:Ie,roughnessMap:lt,anisotropy:rt,anisotropyMap:le,clearcoat:F,clearcoatMap:qe,clearcoatNormalMap:Ce,clearcoatRoughnessMap:ne,dispersion:R,iridescence:Y,iridescenceMap:Le,iridescenceThicknessMap:se,sheen:re,sheenColorMap:Pe,sheenRoughnessMap:Xe,specularMap:ze,specularColorMap:De,specularIntensityMap:Fe,transmission:me,transmissionMap:k,thicknessMap:ve,gradientMap:Re,opaque:b.transparent===!1&&b.blending===Lr&&b.alphaToCoverage===!1,alphaMap:ke,alphaTest:Ae,alphaHash:de,combine:b.combine,mapUv:xe&&x(b.map.channel),aoMapUv:ce&&x(b.aoMap.channel),lightMapUv:oe&&x(b.lightMap.channel),bumpMapUv:te&&x(b.bumpMap.channel),normalMapUv:ie&&x(b.normalMap.channel),displacementMapUv:Te&&x(b.displacementMap.channel),emissiveMapUv:Se&&x(b.emissiveMap.channel),metalnessMapUv:Ie&&x(b.metalnessMap.channel),roughnessMapUv:lt&&x(b.roughnessMap.channel),anisotropyMapUv:le&&x(b.anisotropyMap.channel),clearcoatMapUv:qe&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Le&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:se&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Xe&&x(b.sheenRoughnessMap.channel),specularMapUv:ze&&x(b.specularMap.channel),specularColorMapUv:De&&x(b.specularColorMap.channel),specularIntensityMapUv:Fe&&x(b.specularIntensityMap.channel),transmissionMapUv:k&&x(b.transmissionMap.channel),thicknessMapUv:ve&&x(b.thicknessMap.channel),alphaMapUv:ke&&x(b.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(ie||rt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!H.attributes.uv&&(xe||ke),fog:!!V,useFog:b.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:he,skinning:z.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:be,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:$e,decodeVideoTexture:xe&&b.map.isVideoTexture===!0&&bt.getTransfer(b.map.colorSpace)===Ot,decodeVideoTextureEmissive:Se&&b.emissiveMap.isVideoTexture===!0&&bt.getTransfer(b.emissiveMap.colorSpace)===Ot,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Kt,flipSided:b.side===En,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ke&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&b.extensions.multiDraw===!0||fe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Nt.vertexUv1s=c.has(1),Nt.vertexUv2s=c.has(2),Nt.vertexUv3s=c.has(3),c.clear(),Nt}function m(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let I in b.defines)M.push(I),M.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(_(M,b),y(M,b),M.push(n.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function _(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function y(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function v(b){let M=p[b.type],I;if(M){let N=cs[M];I=lu.clone(N.uniforms)}else I=b.uniforms;return I}function S(b,M){let I;for(let N=0,z=h.length;N<z;N++){let V=h[N];if(V.cacheKey===M){I=V,++I.usedTimes;break}}return I===void 0&&(I=new Db(n,M,b,r),h.push(I)),I}function w(b){if(--b.usedTimes===0){let M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function A(b){l.remove(b)}function T(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:v,acquireProgram:S,releaseProgram:w,releaseShaderCache:A,programs:h,dispose:T}}function Fb(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Ob(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Sg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function wg(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,f,d,p,x,g){let m=n[e];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:p,renderOrder:u.renderOrder,z:x,group:g},n[e]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=x,m.group=g),e++,m}function a(u,f,d,p,x,g){let m=o(u,f,d,p,x,g);d.transmission>0?i.push(m):d.transparent===!0?s.push(m):t.push(m)}function l(u,f,d,p,x,g){let m=o(u,f,d,p,x,g);d.transmission>0?i.unshift(m):d.transparent===!0?s.unshift(m):t.unshift(m)}function c(u,f){t.length>1&&t.sort(u||Ob),i.length>1&&i.sort(f||Sg),s.length>1&&s.sort(f||Sg)}function h(){for(let u=e,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function kb(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new wg,n.set(i,[o])):s>=r.length?(o=new wg,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Bb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Ne};break;case"SpotLight":t={position:new D,direction:new D,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":t={color:new Ne,position:new D,halfWidth:new D,halfHeight:new D};break}return n[e.id]=t,t}}}function zb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Vb=0;function Hb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Gb(n){let e=new Bb,t=zb(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new D);let s=new D,r=new et,o=new et;function a(c){let h=0,u=0,f=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let d=0,p=0,x=0,g=0,m=0,_=0,y=0,v=0,S=0,w=0,A=0;c.sort(Hb);for(let b=0,M=c.length;b<M;b++){let I=c[b],N=I.color,z=I.intensity,V=I.distance,H=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=N.r*z,u+=N.g*z,f+=N.b*z;else if(I.isLightProbe){for(let U=0;U<9;U++)i.probe[U].addScaledVector(I.sh.coefficients[U],z);A++}else if(I.isDirectionalLight){let U=e.get(I);if(U.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,B=t.get(I);B.shadowIntensity=W.intensity,B.shadowBias=W.bias,B.shadowNormalBias=W.normalBias,B.shadowRadius=W.radius,B.shadowMapSize=W.mapSize,i.directionalShadow[d]=B,i.directionalShadowMap[d]=H,i.directionalShadowMatrix[d]=I.shadow.matrix,_++}i.directional[d]=U,d++}else if(I.isSpotLight){let U=e.get(I);U.position.setFromMatrixPosition(I.matrixWorld),U.color.copy(N).multiplyScalar(z),U.distance=V,U.coneCos=Math.cos(I.angle),U.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),U.decay=I.decay,i.spot[x]=U;let W=I.shadow;if(I.map&&(i.spotLightMap[S]=I.map,S++,W.updateMatrices(I),I.castShadow&&w++),i.spotLightMatrix[x]=W.matrix,I.castShadow){let B=t.get(I);B.shadowIntensity=W.intensity,B.shadowBias=W.bias,B.shadowNormalBias=W.normalBias,B.shadowRadius=W.radius,B.shadowMapSize=W.mapSize,i.spotShadow[x]=B,i.spotShadowMap[x]=H,v++}x++}else if(I.isRectAreaLight){let U=e.get(I);U.color.copy(N).multiplyScalar(z),U.halfWidth.set(I.width*.5,0,0),U.halfHeight.set(0,I.height*.5,0),i.rectArea[g]=U,g++}else if(I.isPointLight){let U=e.get(I);if(U.color.copy(I.color).multiplyScalar(I.intensity),U.distance=I.distance,U.decay=I.decay,I.castShadow){let W=I.shadow,B=t.get(I);B.shadowIntensity=W.intensity,B.shadowBias=W.bias,B.shadowNormalBias=W.normalBias,B.shadowRadius=W.radius,B.shadowMapSize=W.mapSize,B.shadowCameraNear=W.camera.near,B.shadowCameraFar=W.camera.far,i.pointShadow[p]=B,i.pointShadowMap[p]=H,i.pointShadowMatrix[p]=I.shadow.matrix,y++}i.point[p]=U,p++}else if(I.isHemisphereLight){let U=e.get(I);U.skyColor.copy(I.color).multiplyScalar(z),U.groundColor.copy(I.groundColor).multiplyScalar(z),i.hemi[m]=U,m++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ve.LTC_FLOAT_1,i.rectAreaLTC2=Ve.LTC_FLOAT_2):(i.rectAreaLTC1=Ve.LTC_HALF_1,i.rectAreaLTC2=Ve.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let T=i.hash;(T.directionalLength!==d||T.pointLength!==p||T.spotLength!==x||T.rectAreaLength!==g||T.hemiLength!==m||T.numDirectionalShadows!==_||T.numPointShadows!==y||T.numSpotShadows!==v||T.numSpotMaps!==S||T.numLightProbes!==A)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=g,i.point.length=p,i.hemi.length=m,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=v+S-w,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=A,T.directionalLength=d,T.pointLength=p,T.spotLength=x,T.rectAreaLength=g,T.hemiLength=m,T.numDirectionalShadows=_,T.numPointShadows=y,T.numSpotShadows=v,T.numSpotMaps=S,T.numLightProbes=A,i.version=Vb++)}function l(c,h){let u=0,f=0,d=0,p=0,x=0,g=h.matrixWorldInverse;for(let m=0,_=c.length;m<_;m++){let y=c[m];if(y.isDirectionalLight){let v=i.directional[u];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),u++}else if(y.isSpotLight){let v=i.spot[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),d++}else if(y.isRectAreaLight){let v=i.rectArea[p];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),p++}else if(y.isPointLight){let v=i.point[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let v=i.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:i}}function Tg(n){let e=new Gb(n),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Wb(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Tg(n),e.set(s,[a])):r>=o.length?(a=new Tg(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Xb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qb=`uniform sampler2D shadow_pass;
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
}`;function Yb(n,e,t){let i=new ir,s=new _e,r=new _e,o=new ct,a=new ch({depthPacking:k0}),l=new lh,c={},h=t.maxTextureSize,u={[yn]:En,[En]:yn,[Kt]:Kt},f=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:Xb,fragmentShader:qb}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Lt;p.setAttribute("position",new wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ht(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ud;let m=this.type;this.render=function(w,A,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;let b=n.getRenderTarget(),M=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),N=n.state;N.setBlending(Ns),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let z=m!==as&&this.type===as,V=m===as&&this.type!==as;for(let H=0,U=w.length;H<U;H++){let W=w[H],B=W.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let Z=B.getFrameExtents();if(s.multiply(Z),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,B.mapSize.y=r.y)),B.map===null||z===!0||V===!0){let ee=this.type!==as?{minFilter:wn,magFilter:wn}:{};B.map!==null&&B.map.dispose(),B.map=new Nn(s.x,s.y,ee),B.map.texture.name=W.name+".shadowMap",B.camera.updateProjectionMatrix()}n.setRenderTarget(B.map),n.clear();let q=B.getViewportCount();for(let ee=0;ee<q;ee++){let be=B.getViewport(ee);o.set(r.x*be.x,r.y*be.y,r.x*be.z,r.y*be.w),N.viewport(o),B.updateMatrices(W,ee),i=B.getFrustum(),v(A,T,B.camera,W,this.type)}B.isPointLightShadow!==!0&&this.type===as&&_(B,T),B.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(b,M,I)};function _(w,A){let T=e.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Nn(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(A,null,T,f,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(A,null,T,d,x,null)}function y(w,A,T,b){let M=null,I=T.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)M=I;else if(M=T.isPointLight===!0?l:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let N=M.uuid,z=A.uuid,V=c[N];V===void 0&&(V={},c[N]=V);let H=V[z];H===void 0&&(H=M.clone(),V[z]=H,A.addEventListener("dispose",S)),M=H}if(M.visible=A.visible,M.wireframe=A.wireframe,b===as?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:u[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,T.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let N=n.properties.get(M);N.light=T}return M}function v(w,A,T,b,M){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===as)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,w.matrixWorld);let z=e.update(w),V=w.material;if(Array.isArray(V)){let H=z.groups;for(let U=0,W=H.length;U<W;U++){let B=H[U],Z=V[B.materialIndex];if(Z&&Z.visible){let q=y(w,Z,b,M);w.onBeforeShadow(n,w,A,T,z,q,B),n.renderBufferDirect(T,null,z,q,w,B),w.onAfterShadow(n,w,A,T,z,q,B)}}}else if(V.visible){let H=y(w,V,b,M);w.onBeforeShadow(n,w,A,T,z,H,null),n.renderBufferDirect(T,null,z,H,w,null),w.onAfterShadow(n,w,A,T,z,H,null)}}let N=w.children;for(let z=0,V=N.length;z<V;z++)v(N[z],A,T,b,M)}function S(w){w.target.removeEventListener("dispose",S);for(let T in c){let b=c[T],M=w.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var jb={[xh]:yh,[vh]:bh,[_h]:Sh,[Dr]:Mh,[yh]:xh,[bh]:vh,[Sh]:_h,[Mh]:Dr};function Kb(n,e){function t(){let k=!1,ve=new ct,Re=null,ke=new ct(0,0,0,0);return{setMask:function(Ae){Re!==Ae&&!k&&(n.colorMask(Ae,Ae,Ae,Ae),Re=Ae)},setLocked:function(Ae){k=Ae},setClear:function(Ae,de,Ke,$e,Nt){Nt===!0&&(Ae*=$e,de*=$e,Ke*=$e),ve.set(Ae,de,Ke,$e),ke.equals(ve)===!1&&(n.clearColor(Ae,de,Ke,$e),ke.copy(ve))},reset:function(){k=!1,Re=null,ke.set(-1,0,0,0)}}}function i(){let k=!1,ve=!1,Re=null,ke=null,Ae=null;return{setReversed:function(de){if(ve!==de){let Ke=e.get("EXT_clip_control");de?Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.ZERO_TO_ONE_EXT):Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.NEGATIVE_ONE_TO_ONE_EXT),ve=de;let $e=Ae;Ae=null,this.setClear($e)}},getReversed:function(){return ve},setTest:function(de){de?J(n.DEPTH_TEST):he(n.DEPTH_TEST)},setMask:function(de){Re!==de&&!k&&(n.depthMask(de),Re=de)},setFunc:function(de){if(ve&&(de=jb[de]),ke!==de){switch(de){case xh:n.depthFunc(n.NEVER);break;case yh:n.depthFunc(n.ALWAYS);break;case vh:n.depthFunc(n.LESS);break;case Dr:n.depthFunc(n.LEQUAL);break;case _h:n.depthFunc(n.EQUAL);break;case Mh:n.depthFunc(n.GEQUAL);break;case bh:n.depthFunc(n.GREATER);break;case Sh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ke=de}},setLocked:function(de){k=de},setClear:function(de){Ae!==de&&(ve&&(de=1-de),n.clearDepth(de),Ae=de)},reset:function(){k=!1,Re=null,ke=null,Ae=null,ve=!1}}}function s(){let k=!1,ve=null,Re=null,ke=null,Ae=null,de=null,Ke=null,$e=null,Nt=null;return{setTest:function(mt){k||(mt?J(n.STENCIL_TEST):he(n.STENCIL_TEST))},setMask:function(mt){ve!==mt&&!k&&(n.stencilMask(mt),ve=mt)},setFunc:function(mt,gn,un){(Re!==mt||ke!==gn||Ae!==un)&&(n.stencilFunc(mt,gn,un),Re=mt,ke=gn,Ae=un)},setOp:function(mt,gn,un){(de!==mt||Ke!==gn||$e!==un)&&(n.stencilOp(mt,gn,un),de=mt,Ke=gn,$e=un)},setLocked:function(mt){k=mt},setClear:function(mt){Nt!==mt&&(n.clearStencil(mt),Nt=mt)},reset:function(){k=!1,ve=null,Re=null,ke=null,Ae=null,de=null,Ke=null,$e=null,Nt=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],p=null,x=!1,g=null,m=null,_=null,y=null,v=null,S=null,w=null,A=new Ne(0,0,0),T=0,b=!1,M=null,I=null,N=null,z=null,V=null,H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,W=0,B=n.getParameter(n.VERSION);B.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(B)[1]),U=W>=1):B.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),U=W>=2);let Z=null,q={},ee=n.getParameter(n.SCISSOR_BOX),be=n.getParameter(n.VIEWPORT),ge=new ct().fromArray(ee),pe=new ct().fromArray(be);function Ee(k,ve,Re,ke){let Ae=new Uint8Array(4),de=n.createTexture();n.bindTexture(k,de),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ke=0;Ke<Re;Ke++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(ve,0,n.RGBA,1,1,ke,0,n.RGBA,n.UNSIGNED_BYTE,Ae):n.texImage2D(ve+Ke,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ae);return de}let $={};$[n.TEXTURE_2D]=Ee(n.TEXTURE_2D,n.TEXTURE_2D,1),$[n.TEXTURE_CUBE_MAP]=Ee(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[n.TEXTURE_2D_ARRAY]=Ee(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),$[n.TEXTURE_3D]=Ee(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(n.DEPTH_TEST),o.setFunc(Dr),te(!1),ie(hd),J(n.CULL_FACE),ce(Ns);function J(k){h[k]!==!0&&(n.enable(k),h[k]=!0)}function he(k){h[k]!==!1&&(n.disable(k),h[k]=!1)}function ue(k,ve){return u[k]!==ve?(n.bindFramebuffer(k,ve),u[k]=ve,k===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ve),k===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ve),!0):!1}function fe(k,ve){let Re=d,ke=!1;if(k){Re=f.get(ve),Re===void 0&&(Re=[],f.set(ve,Re));let Ae=k.textures;if(Re.length!==Ae.length||Re[0]!==n.COLOR_ATTACHMENT0){for(let de=0,Ke=Ae.length;de<Ke;de++)Re[de]=n.COLOR_ATTACHMENT0+de;Re.length=Ae.length,ke=!0}}else Re[0]!==n.BACK&&(Re[0]=n.BACK,ke=!0);ke&&n.drawBuffers(Re)}function xe(k){return p!==k?(n.useProgram(k),p=k,!0):!1}let Oe={[tr]:n.FUNC_ADD,[l0]:n.FUNC_SUBTRACT,[h0]:n.FUNC_REVERSE_SUBTRACT};Oe[u0]=n.MIN,Oe[f0]=n.MAX;let O={[d0]:n.ZERO,[p0]:n.ONE,[m0]:n.SRC_COLOR,[ql]:n.SRC_ALPHA,[M0]:n.SRC_ALPHA_SATURATE,[v0]:n.DST_COLOR,[x0]:n.DST_ALPHA,[g0]:n.ONE_MINUS_SRC_COLOR,[Yl]:n.ONE_MINUS_SRC_ALPHA,[_0]:n.ONE_MINUS_DST_COLOR,[y0]:n.ONE_MINUS_DST_ALPHA,[b0]:n.CONSTANT_COLOR,[S0]:n.ONE_MINUS_CONSTANT_COLOR,[w0]:n.CONSTANT_ALPHA,[T0]:n.ONE_MINUS_CONSTANT_ALPHA};function ce(k,ve,Re,ke,Ae,de,Ke,$e,Nt,mt){if(k===Ns){x===!0&&(he(n.BLEND),x=!1);return}if(x===!1&&(J(n.BLEND),x=!0),k!==c0){if(k!==g||mt!==b){if((m!==tr||v!==tr)&&(n.blendEquation(n.FUNC_ADD),m=tr,v=tr),mt)switch(k){case Lr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case dn:n.blendFunc(n.ONE,n.ONE);break;case fd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case dd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Lr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case dn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case fd:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case dd:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}_=null,y=null,S=null,w=null,A.set(0,0,0),T=0,g=k,b=mt}return}Ae=Ae||ve,de=de||Re,Ke=Ke||ke,(ve!==m||Ae!==v)&&(n.blendEquationSeparate(Oe[ve],Oe[Ae]),m=ve,v=Ae),(Re!==_||ke!==y||de!==S||Ke!==w)&&(n.blendFuncSeparate(O[Re],O[ke],O[de],O[Ke]),_=Re,y=ke,S=de,w=Ke),($e.equals(A)===!1||Nt!==T)&&(n.blendColor($e.r,$e.g,$e.b,Nt),A.copy($e),T=Nt),g=k,b=!1}function oe(k,ve){k.side===Kt?he(n.CULL_FACE):J(n.CULL_FACE);let Re=k.side===En;ve&&(Re=!Re),te(Re),k.blending===Lr&&k.transparent===!1?ce(Ns):ce(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let ke=k.stencilWrite;a.setTest(ke),ke&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Se(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?J(n.SAMPLE_ALPHA_TO_COVERAGE):he(n.SAMPLE_ALPHA_TO_COVERAGE)}function te(k){M!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),M=k)}function ie(k){k!==r0?(J(n.CULL_FACE),k!==I&&(k===hd?n.cullFace(n.BACK):k===o0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):he(n.CULL_FACE),I=k}function Te(k){k!==N&&(U&&n.lineWidth(k),N=k)}function Se(k,ve,Re){k?(J(n.POLYGON_OFFSET_FILL),(z!==ve||V!==Re)&&(n.polygonOffset(ve,Re),z=ve,V=Re)):he(n.POLYGON_OFFSET_FILL)}function Ie(k){k?J(n.SCISSOR_TEST):he(n.SCISSOR_TEST)}function lt(k){k===void 0&&(k=n.TEXTURE0+H-1),Z!==k&&(n.activeTexture(k),Z=k)}function rt(k,ve,Re){Re===void 0&&(Z===null?Re=n.TEXTURE0+H-1:Re=Z);let ke=q[Re];ke===void 0&&(ke={type:void 0,texture:void 0},q[Re]=ke),(ke.type!==k||ke.texture!==ve)&&(Z!==Re&&(n.activeTexture(Re),Z=Re),n.bindTexture(k,ve||$[k]),ke.type=k,ke.texture=ve)}function F(){let k=q[Z];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function R(){try{n.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Y(){try{n.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function re(){try{n.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function me(){try{n.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function le(){try{n.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function qe(){try{n.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ce(){try{n.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ne(){try{n.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Le(){try{n.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function se(){try{n.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Pe(k){ge.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),ge.copy(k))}function Xe(k){pe.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),pe.copy(k))}function ze(k,ve){let Re=c.get(ve);Re===void 0&&(Re=new WeakMap,c.set(ve,Re));let ke=Re.get(k);ke===void 0&&(ke=n.getUniformBlockIndex(ve,k.name),Re.set(k,ke))}function De(k,ve){let ke=c.get(ve).get(k);l.get(ve)!==ke&&(n.uniformBlockBinding(ve,ke,k.__bindingPointIndex),l.set(ve,ke))}function Fe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},Z=null,q={},u={},f=new WeakMap,d=[],p=null,x=!1,g=null,m=null,_=null,y=null,v=null,S=null,w=null,A=new Ne(0,0,0),T=0,b=!1,M=null,I=null,N=null,z=null,V=null,ge.set(0,0,n.canvas.width,n.canvas.height),pe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:J,disable:he,bindFramebuffer:ue,drawBuffers:fe,useProgram:xe,setBlending:ce,setMaterial:oe,setFlipSided:te,setCullFace:ie,setLineWidth:Te,setPolygonOffset:Se,setScissorTest:Ie,activeTexture:lt,bindTexture:rt,unbindTexture:F,compressedTexImage2D:R,compressedTexImage3D:Y,texImage2D:Le,texImage3D:se,updateUBOMapping:ze,uniformBlockBinding:De,texStorage2D:Ce,texStorage3D:ne,texSubImage2D:re,texSubImage3D:me,compressedTexSubImage2D:le,compressedTexSubImage3D:qe,scissor:Pe,viewport:Xe,reset:Fe}}function Zb(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new _e,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(F,R){return d?new OffscreenCanvas(F,R):qo("canvas")}function x(F,R,Y){let re=1,me=rt(F);if((me.width>Y||me.height>Y)&&(re=Y/Math.max(me.width,me.height)),re<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let le=Math.floor(re*me.width),qe=Math.floor(re*me.height);u===void 0&&(u=p(le,qe));let Ce=R?p(le,qe):u;return Ce.width=le,Ce.height=qe,Ce.getContext("2d").drawImage(F,0,0,le,qe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+le+"x"+qe+")."),Ce}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),F;return F}function g(F){return F.generateMipmaps}function m(F){n.generateMipmap(F)}function _(F){return F.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?n.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(F,R,Y,re,me=!1){if(F!==null){if(n[F]!==void 0)return n[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let le=R;if(R===n.RED&&(Y===n.FLOAT&&(le=n.R32F),Y===n.HALF_FLOAT&&(le=n.R16F),Y===n.UNSIGNED_BYTE&&(le=n.R8)),R===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(le=n.R8UI),Y===n.UNSIGNED_SHORT&&(le=n.R16UI),Y===n.UNSIGNED_INT&&(le=n.R32UI),Y===n.BYTE&&(le=n.R8I),Y===n.SHORT&&(le=n.R16I),Y===n.INT&&(le=n.R32I)),R===n.RG&&(Y===n.FLOAT&&(le=n.RG32F),Y===n.HALF_FLOAT&&(le=n.RG16F),Y===n.UNSIGNED_BYTE&&(le=n.RG8)),R===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(le=n.RG8UI),Y===n.UNSIGNED_SHORT&&(le=n.RG16UI),Y===n.UNSIGNED_INT&&(le=n.RG32UI),Y===n.BYTE&&(le=n.RG8I),Y===n.SHORT&&(le=n.RG16I),Y===n.INT&&(le=n.RG32I)),R===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(le=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(le=n.RGB16UI),Y===n.UNSIGNED_INT&&(le=n.RGB32UI),Y===n.BYTE&&(le=n.RGB8I),Y===n.SHORT&&(le=n.RGB16I),Y===n.INT&&(le=n.RGB32I)),R===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(le=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(le=n.RGBA16UI),Y===n.UNSIGNED_INT&&(le=n.RGBA32UI),Y===n.BYTE&&(le=n.RGBA8I),Y===n.SHORT&&(le=n.RGBA16I),Y===n.INT&&(le=n.RGBA32I)),R===n.RGB&&(Y===n.UNSIGNED_INT_5_9_9_9_REV&&(le=n.RGB9_E5),Y===n.UNSIGNED_INT_10F_11F_11F_REV&&(le=n.R11F_G11F_B10F)),R===n.RGBA){let qe=me?nc:bt.getTransfer(re);Y===n.FLOAT&&(le=n.RGBA32F),Y===n.HALF_FLOAT&&(le=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(le=qe===Ot?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT_4_4_4_4&&(le=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(le=n.RGB5_A1)}return(le===n.R16F||le===n.R32F||le===n.RG16F||le===n.RG32F||le===n.RGBA16F||le===n.RGBA32F)&&e.get("EXT_color_buffer_float"),le}function v(F,R){let Y;return F?R===null||R===ar||R===ra?Y=n.DEPTH24_STENCIL8:R===Ai?Y=n.DEPTH32F_STENCIL8:R===sa&&(Y=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===ar||R===ra?Y=n.DEPTH_COMPONENT24:R===Ai?Y=n.DEPTH_COMPONENT32F:R===sa&&(Y=n.DEPTH_COMPONENT16),Y}function S(F,R){return g(F)===!0||F.isFramebufferTexture&&F.minFilter!==wn&&F.minFilter!==Tn?Math.log2(Math.max(R.width,R.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?R.mipmaps.length:1}function w(F){let R=F.target;R.removeEventListener("dispose",w),T(R),R.isVideoTexture&&h.delete(R)}function A(F){let R=F.target;R.removeEventListener("dispose",A),M(R)}function T(F){let R=i.get(F);if(R.__webglInit===void 0)return;let Y=F.source,re=f.get(Y);if(re){let me=re[R.__cacheKey];me.usedTimes--,me.usedTimes===0&&b(F),Object.keys(re).length===0&&f.delete(Y)}i.remove(F)}function b(F){let R=i.get(F);n.deleteTexture(R.__webglTexture);let Y=F.source,re=f.get(Y);delete re[R.__cacheKey],o.memory.textures--}function M(F){let R=i.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),i.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(R.__webglFramebuffer[re]))for(let me=0;me<R.__webglFramebuffer[re].length;me++)n.deleteFramebuffer(R.__webglFramebuffer[re][me]);else n.deleteFramebuffer(R.__webglFramebuffer[re]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[re])}else{if(Array.isArray(R.__webglFramebuffer))for(let re=0;re<R.__webglFramebuffer.length;re++)n.deleteFramebuffer(R.__webglFramebuffer[re]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let re=0;re<R.__webglColorRenderbuffer.length;re++)R.__webglColorRenderbuffer[re]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[re]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let Y=F.textures;for(let re=0,me=Y.length;re<me;re++){let le=i.get(Y[re]);le.__webglTexture&&(n.deleteTexture(le.__webglTexture),o.memory.textures--),i.remove(Y[re])}i.remove(F)}let I=0;function N(){I=0}function z(){let F=I;return F>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+s.maxTextures),I+=1,F}function V(F){let R=[];return R.push(F.wrapS),R.push(F.wrapT),R.push(F.wrapR||0),R.push(F.magFilter),R.push(F.minFilter),R.push(F.anisotropy),R.push(F.internalFormat),R.push(F.format),R.push(F.type),R.push(F.generateMipmaps),R.push(F.premultiplyAlpha),R.push(F.flipY),R.push(F.unpackAlignment),R.push(F.colorSpace),R.join()}function H(F,R){let Y=i.get(F);if(F.isVideoTexture&&Ie(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&Y.__version!==F.version){let re=F.image;if(re===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(Y,F,R);return}}else F.isExternalTexture&&(Y.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+R)}function U(F,R){let Y=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&Y.__version!==F.version){$(Y,F,R);return}t.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+R)}function W(F,R){let Y=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&Y.__version!==F.version){$(Y,F,R);return}t.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+R)}function B(F,R){let Y=i.get(F);if(F.version>0&&Y.__version!==F.version){J(Y,F,R);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+R)}let Z={[ns]:n.REPEAT,[es]:n.CLAMP_TO_EDGE,[Wo]:n.MIRRORED_REPEAT},q={[wn]:n.NEAREST,[Eh]:n.NEAREST_MIPMAP_NEAREST,[io]:n.NEAREST_MIPMAP_LINEAR,[Tn]:n.LINEAR,[ia]:n.LINEAR_MIPMAP_NEAREST,[Wi]:n.LINEAR_MIPMAP_LINEAR},ee={[z0]:n.NEVER,[q0]:n.ALWAYS,[V0]:n.LESS,[Sd]:n.LEQUAL,[H0]:n.EQUAL,[X0]:n.GEQUAL,[G0]:n.GREATER,[W0]:n.NOTEQUAL};function be(F,R){if(R.type===Ai&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===Tn||R.magFilter===ia||R.magFilter===io||R.magFilter===Wi||R.minFilter===Tn||R.minFilter===ia||R.minFilter===io||R.minFilter===Wi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(F,n.TEXTURE_WRAP_S,Z[R.wrapS]),n.texParameteri(F,n.TEXTURE_WRAP_T,Z[R.wrapT]),(F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY)&&n.texParameteri(F,n.TEXTURE_WRAP_R,Z[R.wrapR]),n.texParameteri(F,n.TEXTURE_MAG_FILTER,q[R.magFilter]),n.texParameteri(F,n.TEXTURE_MIN_FILTER,q[R.minFilter]),R.compareFunction&&(n.texParameteri(F,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(F,n.TEXTURE_COMPARE_FUNC,ee[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===wn||R.minFilter!==io&&R.minFilter!==Wi||R.type===Ai&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");n.texParameterf(F,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function ge(F,R){let Y=!1;F.__webglInit===void 0&&(F.__webglInit=!0,R.addEventListener("dispose",w));let re=R.source,me=f.get(re);me===void 0&&(me={},f.set(re,me));let le=V(R);if(le!==F.__cacheKey){me[le]===void 0&&(me[le]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),me[le].usedTimes++;let qe=me[F.__cacheKey];qe!==void 0&&(me[F.__cacheKey].usedTimes--,qe.usedTimes===0&&b(R)),F.__cacheKey=le,F.__webglTexture=me[le].texture}return Y}function pe(F,R,Y){return Math.floor(Math.floor(F/Y)/R)}function Ee(F,R,Y,re){let le=F.updateRanges;if(le.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,R.width,R.height,Y,re,R.data);else{le.sort((se,Pe)=>se.start-Pe.start);let qe=0;for(let se=1;se<le.length;se++){let Pe=le[qe],Xe=le[se],ze=Pe.start+Pe.count,De=pe(Xe.start,R.width,4),Fe=pe(Pe.start,R.width,4);Xe.start<=ze+1&&De===Fe&&pe(Xe.start+Xe.count-1,R.width,4)===De?Pe.count=Math.max(Pe.count,Xe.start+Xe.count-Pe.start):(++qe,le[qe]=Xe)}le.length=qe+1;let Ce=n.getParameter(n.UNPACK_ROW_LENGTH),ne=n.getParameter(n.UNPACK_SKIP_PIXELS),Le=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,R.width);for(let se=0,Pe=le.length;se<Pe;se++){let Xe=le[se],ze=Math.floor(Xe.start/4),De=Math.ceil(Xe.count/4),Fe=ze%R.width,k=Math.floor(ze/R.width),ve=De,Re=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Fe),n.pixelStorei(n.UNPACK_SKIP_ROWS,k),t.texSubImage2D(n.TEXTURE_2D,0,Fe,k,ve,Re,Y,re,R.data)}F.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,Ce),n.pixelStorei(n.UNPACK_SKIP_PIXELS,ne),n.pixelStorei(n.UNPACK_SKIP_ROWS,Le)}}function $(F,R,Y){let re=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(re=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(re=n.TEXTURE_3D);let me=ge(F,R),le=R.source;t.bindTexture(re,F.__webglTexture,n.TEXTURE0+Y);let qe=i.get(le);if(le.version!==qe.__version||me===!0){t.activeTexture(n.TEXTURE0+Y);let Ce=bt.getPrimaries(bt.workingColorSpace),ne=R.colorSpace===Fs?null:bt.getPrimaries(R.colorSpace),Le=R.colorSpace===Fs||Ce===ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let se=x(R.image,!1,s.maxTextureSize);se=lt(R,se);let Pe=r.convert(R.format,R.colorSpace),Xe=r.convert(R.type),ze=y(R.internalFormat,Pe,Xe,R.colorSpace,R.isVideoTexture);be(re,R);let De,Fe=R.mipmaps,k=R.isVideoTexture!==!0,ve=qe.__version===void 0||me===!0,Re=le.dataReady,ke=S(R,se);if(R.isDepthTexture)ze=v(R.format===oa,R.type),ve&&(k?t.texStorage2D(n.TEXTURE_2D,1,ze,se.width,se.height):t.texImage2D(n.TEXTURE_2D,0,ze,se.width,se.height,0,Pe,Xe,null));else if(R.isDataTexture)if(Fe.length>0){k&&ve&&t.texStorage2D(n.TEXTURE_2D,ke,ze,Fe[0].width,Fe[0].height);for(let Ae=0,de=Fe.length;Ae<de;Ae++)De=Fe[Ae],k?Re&&t.texSubImage2D(n.TEXTURE_2D,Ae,0,0,De.width,De.height,Pe,Xe,De.data):t.texImage2D(n.TEXTURE_2D,Ae,ze,De.width,De.height,0,Pe,Xe,De.data);R.generateMipmaps=!1}else k?(ve&&t.texStorage2D(n.TEXTURE_2D,ke,ze,se.width,se.height),Re&&Ee(R,se,Pe,Xe)):t.texImage2D(n.TEXTURE_2D,0,ze,se.width,se.height,0,Pe,Xe,se.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){k&&ve&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ke,ze,Fe[0].width,Fe[0].height,se.depth);for(let Ae=0,de=Fe.length;Ae<de;Ae++)if(De=Fe[Ae],R.format!==hi)if(Pe!==null)if(k){if(Re)if(R.layerUpdates.size>0){let Ke=Pd(De.width,De.height,R.format,R.type);for(let $e of R.layerUpdates){let Nt=De.data.subarray($e*Ke/De.data.BYTES_PER_ELEMENT,($e+1)*Ke/De.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ae,0,0,$e,De.width,De.height,1,Pe,Nt)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ae,0,0,0,De.width,De.height,se.depth,Pe,De.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Ae,ze,De.width,De.height,se.depth,0,De.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?Re&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Ae,0,0,0,De.width,De.height,se.depth,Pe,Xe,De.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Ae,ze,De.width,De.height,se.depth,0,Pe,Xe,De.data)}else{k&&ve&&t.texStorage2D(n.TEXTURE_2D,ke,ze,Fe[0].width,Fe[0].height);for(let Ae=0,de=Fe.length;Ae<de;Ae++)De=Fe[Ae],R.format!==hi?Pe!==null?k?Re&&t.compressedTexSubImage2D(n.TEXTURE_2D,Ae,0,0,De.width,De.height,Pe,De.data):t.compressedTexImage2D(n.TEXTURE_2D,Ae,ze,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?Re&&t.texSubImage2D(n.TEXTURE_2D,Ae,0,0,De.width,De.height,Pe,Xe,De.data):t.texImage2D(n.TEXTURE_2D,Ae,ze,De.width,De.height,0,Pe,Xe,De.data)}else if(R.isDataArrayTexture)if(k){if(ve&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ke,ze,se.width,se.height,se.depth),Re)if(R.layerUpdates.size>0){let Ae=Pd(se.width,se.height,R.format,R.type);for(let de of R.layerUpdates){let Ke=se.data.subarray(de*Ae/se.data.BYTES_PER_ELEMENT,(de+1)*Ae/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,de,se.width,se.height,1,Pe,Xe,Ke)}R.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,Pe,Xe,se.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ze,se.width,se.height,se.depth,0,Pe,Xe,se.data);else if(R.isData3DTexture)k?(ve&&t.texStorage3D(n.TEXTURE_3D,ke,ze,se.width,se.height,se.depth),Re&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,Pe,Xe,se.data)):t.texImage3D(n.TEXTURE_3D,0,ze,se.width,se.height,se.depth,0,Pe,Xe,se.data);else if(R.isFramebufferTexture){if(ve)if(k)t.texStorage2D(n.TEXTURE_2D,ke,ze,se.width,se.height);else{let Ae=se.width,de=se.height;for(let Ke=0;Ke<ke;Ke++)t.texImage2D(n.TEXTURE_2D,Ke,ze,Ae,de,0,Pe,Xe,null),Ae>>=1,de>>=1}}else if(Fe.length>0){if(k&&ve){let Ae=rt(Fe[0]);t.texStorage2D(n.TEXTURE_2D,ke,ze,Ae.width,Ae.height)}for(let Ae=0,de=Fe.length;Ae<de;Ae++)De=Fe[Ae],k?Re&&t.texSubImage2D(n.TEXTURE_2D,Ae,0,0,Pe,Xe,De):t.texImage2D(n.TEXTURE_2D,Ae,ze,Pe,Xe,De);R.generateMipmaps=!1}else if(k){if(ve){let Ae=rt(se);t.texStorage2D(n.TEXTURE_2D,ke,ze,Ae.width,Ae.height)}Re&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Pe,Xe,se)}else t.texImage2D(n.TEXTURE_2D,0,ze,Pe,Xe,se);g(R)&&m(re),qe.__version=le.version,R.onUpdate&&R.onUpdate(R)}F.__version=R.version}function J(F,R,Y){if(R.image.length!==6)return;let re=ge(F,R),me=R.source;t.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+Y);let le=i.get(me);if(me.version!==le.__version||re===!0){t.activeTexture(n.TEXTURE0+Y);let qe=bt.getPrimaries(bt.workingColorSpace),Ce=R.colorSpace===Fs?null:bt.getPrimaries(R.colorSpace),ne=R.colorSpace===Fs||qe===Ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let Le=R.isCompressedTexture||R.image[0].isCompressedTexture,se=R.image[0]&&R.image[0].isDataTexture,Pe=[];for(let de=0;de<6;de++)!Le&&!se?Pe[de]=x(R.image[de],!0,s.maxCubemapSize):Pe[de]=se?R.image[de].image:R.image[de],Pe[de]=lt(R,Pe[de]);let Xe=Pe[0],ze=r.convert(R.format,R.colorSpace),De=r.convert(R.type),Fe=y(R.internalFormat,ze,De,R.colorSpace),k=R.isVideoTexture!==!0,ve=le.__version===void 0||re===!0,Re=me.dataReady,ke=S(R,Xe);be(n.TEXTURE_CUBE_MAP,R);let Ae;if(Le){k&&ve&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ke,Fe,Xe.width,Xe.height);for(let de=0;de<6;de++){Ae=Pe[de].mipmaps;for(let Ke=0;Ke<Ae.length;Ke++){let $e=Ae[Ke];R.format!==hi?ze!==null?k?Re&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ke,0,0,$e.width,$e.height,ze,$e.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ke,Fe,$e.width,$e.height,0,$e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?Re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ke,0,0,$e.width,$e.height,ze,De,$e.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ke,Fe,$e.width,$e.height,0,ze,De,$e.data)}}}else{if(Ae=R.mipmaps,k&&ve){Ae.length>0&&ke++;let de=rt(Pe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ke,Fe,de.width,de.height)}for(let de=0;de<6;de++)if(se){k?Re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,Pe[de].width,Pe[de].height,ze,De,Pe[de].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,Fe,Pe[de].width,Pe[de].height,0,ze,De,Pe[de].data);for(let Ke=0;Ke<Ae.length;Ke++){let Nt=Ae[Ke].image[de].image;k?Re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ke+1,0,0,Nt.width,Nt.height,ze,De,Nt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ke+1,Fe,Nt.width,Nt.height,0,ze,De,Nt.data)}}else{k?Re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,ze,De,Pe[de]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,Fe,ze,De,Pe[de]);for(let Ke=0;Ke<Ae.length;Ke++){let $e=Ae[Ke];k?Re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ke+1,0,0,ze,De,$e.image[de]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ke+1,Fe,ze,De,$e.image[de])}}}g(R)&&m(n.TEXTURE_CUBE_MAP),le.__version=me.version,R.onUpdate&&R.onUpdate(R)}F.__version=R.version}function he(F,R,Y,re,me,le){let qe=r.convert(Y.format,Y.colorSpace),Ce=r.convert(Y.type),ne=y(Y.internalFormat,qe,Ce,Y.colorSpace),Le=i.get(R),se=i.get(Y);if(se.__renderTarget=R,!Le.__hasExternalTextures){let Pe=Math.max(1,R.width>>le),Xe=Math.max(1,R.height>>le);me===n.TEXTURE_3D||me===n.TEXTURE_2D_ARRAY?t.texImage3D(me,le,ne,Pe,Xe,R.depth,0,qe,Ce,null):t.texImage2D(me,le,ne,Pe,Xe,0,qe,Ce,null)}t.bindFramebuffer(n.FRAMEBUFFER,F),Se(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,me,se.__webglTexture,0,Te(R)):(me===n.TEXTURE_2D||me>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,re,me,se.__webglTexture,le),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ue(F,R,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,F),R.depthBuffer){let re=R.depthTexture,me=re&&re.isDepthTexture?re.type:null,le=v(R.stencilBuffer,me),qe=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ce=Te(R);Se(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ce,le,R.width,R.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ce,le,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,le,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,qe,n.RENDERBUFFER,F)}else{let re=R.textures;for(let me=0;me<re.length;me++){let le=re[me],qe=r.convert(le.format,le.colorSpace),Ce=r.convert(le.type),ne=y(le.internalFormat,qe,Ce,le.colorSpace),Le=Te(R);Y&&Se(R)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Le,ne,R.width,R.height):Se(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Le,ne,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,ne,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function fe(F,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,F),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let re=i.get(R.depthTexture);re.__renderTarget=R,(!re.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),H(R.depthTexture,0);let me=re.__webglTexture,le=Te(R);if(R.depthTexture.format===Xo)Se(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,me,0,le):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,me,0);else if(R.depthTexture.format===oa)Se(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,me,0,le):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,me,0);else throw new Error("Unknown depthTexture format")}function xe(F){let R=i.get(F),Y=F.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==F.depthTexture){let re=F.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),re){let me=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,re.removeEventListener("dispose",me)};re.addEventListener("dispose",me),R.__depthDisposeCallback=me}R.__boundDepthTexture=re}if(F.depthTexture&&!R.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");let re=F.texture.mipmaps;re&&re.length>0?fe(R.__webglFramebuffer[0],F):fe(R.__webglFramebuffer,F)}else if(Y){R.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[re]),R.__webglDepthbuffer[re]===void 0)R.__webglDepthbuffer[re]=n.createRenderbuffer(),ue(R.__webglDepthbuffer[re],F,!1);else{let me=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=R.__webglDepthbuffer[re];n.bindRenderbuffer(n.RENDERBUFFER,le),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,le)}}else{let re=F.texture.mipmaps;if(re&&re.length>0?t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),ue(R.__webglDepthbuffer,F,!1);else{let me=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,le),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,le)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Oe(F,R,Y){let re=i.get(F);R!==void 0&&he(re.__webglFramebuffer,F,F.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&xe(F)}function O(F){let R=F.texture,Y=i.get(F),re=i.get(R);F.addEventListener("dispose",A);let me=F.textures,le=F.isWebGLCubeRenderTarget===!0,qe=me.length>1;if(qe||(re.__webglTexture===void 0&&(re.__webglTexture=n.createTexture()),re.__version=R.version,o.memory.textures++),le){Y.__webglFramebuffer=[];for(let Ce=0;Ce<6;Ce++)if(R.mipmaps&&R.mipmaps.length>0){Y.__webglFramebuffer[Ce]=[];for(let ne=0;ne<R.mipmaps.length;ne++)Y.__webglFramebuffer[Ce][ne]=n.createFramebuffer()}else Y.__webglFramebuffer[Ce]=n.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){Y.__webglFramebuffer=[];for(let Ce=0;Ce<R.mipmaps.length;Ce++)Y.__webglFramebuffer[Ce]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(qe)for(let Ce=0,ne=me.length;Ce<ne;Ce++){let Le=i.get(me[Ce]);Le.__webglTexture===void 0&&(Le.__webglTexture=n.createTexture(),o.memory.textures++)}if(F.samples>0&&Se(F)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let Ce=0;Ce<me.length;Ce++){let ne=me[Ce];Y.__webglColorRenderbuffer[Ce]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[Ce]);let Le=r.convert(ne.format,ne.colorSpace),se=r.convert(ne.type),Pe=y(ne.internalFormat,Le,se,ne.colorSpace,F.isXRRenderTarget===!0),Xe=Te(F);n.renderbufferStorageMultisample(n.RENDERBUFFER,Xe,Pe,F.width,F.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.RENDERBUFFER,Y.__webglColorRenderbuffer[Ce])}n.bindRenderbuffer(n.RENDERBUFFER,null),F.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),ue(Y.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(le){t.bindTexture(n.TEXTURE_CUBE_MAP,re.__webglTexture),be(n.TEXTURE_CUBE_MAP,R);for(let Ce=0;Ce<6;Ce++)if(R.mipmaps&&R.mipmaps.length>0)for(let ne=0;ne<R.mipmaps.length;ne++)he(Y.__webglFramebuffer[Ce][ne],F,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ne);else he(Y.__webglFramebuffer[Ce],F,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0);g(R)&&m(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(qe){for(let Ce=0,ne=me.length;Ce<ne;Ce++){let Le=me[Ce],se=i.get(Le),Pe=n.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(Pe=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Pe,se.__webglTexture),be(Pe,Le),he(Y.__webglFramebuffer,F,Le,n.COLOR_ATTACHMENT0+Ce,Pe,0),g(Le)&&m(Pe)}t.unbindTexture()}else{let Ce=n.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(Ce=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ce,re.__webglTexture),be(Ce,R),R.mipmaps&&R.mipmaps.length>0)for(let ne=0;ne<R.mipmaps.length;ne++)he(Y.__webglFramebuffer[ne],F,R,n.COLOR_ATTACHMENT0,Ce,ne);else he(Y.__webglFramebuffer,F,R,n.COLOR_ATTACHMENT0,Ce,0);g(R)&&m(Ce),t.unbindTexture()}F.depthBuffer&&xe(F)}function ce(F){let R=F.textures;for(let Y=0,re=R.length;Y<re;Y++){let me=R[Y];if(g(me)){let le=_(F),qe=i.get(me).__webglTexture;t.bindTexture(le,qe),m(le),t.unbindTexture()}}}let oe=[],te=[];function ie(F){if(F.samples>0){if(Se(F)===!1){let R=F.textures,Y=F.width,re=F.height,me=n.COLOR_BUFFER_BIT,le=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,qe=i.get(F),Ce=R.length>1;if(Ce)for(let Le=0;Le<R.length;Le++)t.bindFramebuffer(n.FRAMEBUFFER,qe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,qe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,qe.__webglMultisampledFramebuffer);let ne=F.texture.mipmaps;ne&&ne.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,qe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,qe.__webglFramebuffer);for(let Le=0;Le<R.length;Le++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(me|=n.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(me|=n.STENCIL_BUFFER_BIT)),Ce){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,qe.__webglColorRenderbuffer[Le]);let se=i.get(R[Le]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,se,0)}n.blitFramebuffer(0,0,Y,re,0,0,Y,re,me,n.NEAREST),l===!0&&(oe.length=0,te.length=0,oe.push(n.COLOR_ATTACHMENT0+Le),F.depthBuffer&&F.resolveDepthBuffer===!1&&(oe.push(le),te.push(le),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,te)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,oe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Ce)for(let Le=0;Le<R.length;Le++){t.bindFramebuffer(n.FRAMEBUFFER,qe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.RENDERBUFFER,qe.__webglColorRenderbuffer[Le]);let se=i.get(R[Le]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,qe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.TEXTURE_2D,se,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,qe.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&l){let R=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function Te(F){return Math.min(s.maxSamples,F.samples)}function Se(F){let R=i.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Ie(F){let R=o.render.frame;h.get(F)!==R&&(h.set(F,R),F.update())}function lt(F,R){let Y=F.colorSpace,re=F.format,me=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||Y!==An&&Y!==Fs&&(bt.getTransfer(Y)===Ot?(re!==hi||me!==li)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),R}function rt(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=N,this.setTexture2D=H,this.setTexture2DArray=U,this.setTexture3D=W,this.setTextureCube=B,this.rebindTextures=Oe,this.setupRenderTarget=O,this.updateRenderTargetMipmap=ce,this.updateMultisampleRenderTarget=ie,this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=he,this.useMultisampledRTT=Se}function Jb(n,e){function t(i,s=Fs){let r,o=bt.getTransfer(s);if(i===li)return n.UNSIGNED_BYTE;if(i===Ch)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ih)return n.UNSIGNED_SHORT_5_5_5_1;if(i===xd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===yd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===md)return n.BYTE;if(i===gd)return n.SHORT;if(i===sa)return n.UNSIGNED_SHORT;if(i===Rh)return n.INT;if(i===ar)return n.UNSIGNED_INT;if(i===Ai)return n.FLOAT;if(i===cr)return n.HALF_FLOAT;if(i===vd)return n.ALPHA;if(i===_d)return n.RGB;if(i===hi)return n.RGBA;if(i===Xo)return n.DEPTH_COMPONENT;if(i===oa)return n.DEPTH_STENCIL;if(i===aa)return n.RED;if(i===Ph)return n.RED_INTEGER;if(i===Md)return n.RG;if(i===Lh)return n.RG_INTEGER;if(i===Dh)return n.RGBA_INTEGER;if(i===Fc||i===Oc||i===kc||i===Bc)if(o===Ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Fc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Oc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===kc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Bc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Fc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Oc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===kc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Bc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Nh||i===Uh||i===Fh||i===Oh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Nh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Uh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Fh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Oh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===kh||i===Bh||i===zh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===kh||i===Bh)return o===Ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===zh)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Vh||i===Hh||i===Gh||i===Wh||i===Xh||i===qh||i===Yh||i===jh||i===Kh||i===Zh||i===Jh||i===$h||i===Qh||i===eu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Vh)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Hh)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Gh)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Wh)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Xh)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===qh)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Yh)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===jh)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Kh)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Zh)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Jh)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===$h)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Qh)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===eu)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===tu||i===nu||i===iu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===tu)return o===Ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===nu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===iu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===su||i===ru||i===ou||i===au)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===su)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ru)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ou)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===au)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ra?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var $b=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qb=`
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

}`,Wd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new pc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new on({vertexShader:$b,fragmentShader:Qb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ht(new On(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xd=class extends Es{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,x=typeof XRWebGLBinding<"u",g=new Wd,m={},_=t.getContextAttributes(),y=null,v=null,S=[],w=[],A=new _e,T=null,b=new Wt;b.viewport=new ct;let M=new Wt;M.viewport=new ct;let I=[b,M],N=new gh,z=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let J=S[$];return J===void 0&&(J=new Ko,S[$]=J),J.getTargetRaySpace()},this.getControllerGrip=function($){let J=S[$];return J===void 0&&(J=new Ko,S[$]=J),J.getGripSpace()},this.getHand=function($){let J=S[$];return J===void 0&&(J=new Ko,S[$]=J),J.getHandSpace()};function H($){let J=w.indexOf($.inputSource);if(J===-1)return;let he=S[J];he!==void 0&&(he.update($.inputSource,$.frame,c||o),he.dispatchEvent({type:$.type,data:$.inputSource}))}function U(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",W);for(let $=0;$<S.length;$++){let J=w[$];J!==null&&(w[$]=null,S[$].disconnect(J))}z=null,V=null,g.reset();for(let $ in m)delete m[$];e.setRenderTarget(y),d=null,f=null,u=null,s=null,v=null,Ee.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",U),s.addEventListener("inputsourceschange",W),_.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let he=null,ue=null,fe=null;_.depth&&(fe=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=_.stencil?oa:Xo,ue=_.stencil?ra:ar);let xe={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(xe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new Nn(f.textureWidth,f.textureHeight,{format:hi,type:li,depthTexture:new dc(f.textureWidth,f.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let he={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,he),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Nn(d.framebufferWidth,d.framebufferHeight,{format:hi,type:li,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ee.setContext(s),Ee.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function W($){for(let J=0;J<$.removed.length;J++){let he=$.removed[J],ue=w.indexOf(he);ue>=0&&(w[ue]=null,S[ue].disconnect(he))}for(let J=0;J<$.added.length;J++){let he=$.added[J],ue=w.indexOf(he);if(ue===-1){for(let xe=0;xe<S.length;xe++)if(xe>=w.length){w.push(he),ue=xe;break}else if(w[xe]===null){w[xe]=he,ue=xe;break}if(ue===-1)break}let fe=S[ue];fe&&fe.connect(he)}}let B=new D,Z=new D;function q($,J,he){B.setFromMatrixPosition(J.matrixWorld),Z.setFromMatrixPosition(he.matrixWorld);let ue=B.distanceTo(Z),fe=J.projectionMatrix.elements,xe=he.projectionMatrix.elements,Oe=fe[14]/(fe[10]-1),O=fe[14]/(fe[10]+1),ce=(fe[9]+1)/fe[5],oe=(fe[9]-1)/fe[5],te=(fe[8]-1)/fe[0],ie=(xe[8]+1)/xe[0],Te=Oe*te,Se=Oe*ie,Ie=ue/(-te+ie),lt=Ie*-te;if(J.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(lt),$.translateZ(Ie),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),fe[10]===-1)$.projectionMatrix.copy(J.projectionMatrix),$.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let rt=Oe+Ie,F=O+Ie,R=Te-lt,Y=Se+(ue-lt),re=ce*O/F*rt,me=oe*O/F*rt;$.projectionMatrix.makePerspective(R,Y,re,me,rt,F),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function ee($,J){J===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(J.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let J=$.near,he=$.far;g.texture!==null&&(g.depthNear>0&&(J=g.depthNear),g.depthFar>0&&(he=g.depthFar)),N.near=M.near=b.near=J,N.far=M.far=b.far=he,(z!==N.near||V!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),z=N.near,V=N.far),N.layers.mask=$.layers.mask|6,b.layers.mask=N.layers.mask&3,M.layers.mask=N.layers.mask&5;let ue=$.parent,fe=N.cameras;ee(N,ue);for(let xe=0;xe<fe.length;xe++)ee(fe[xe],ue);fe.length===2?q(N,b,M):N.projectionMatrix.copy(b.projectionMatrix),be($,N,ue)};function be($,J,he){he===null?$.matrix.copy(J.matrixWorld):($.matrix.copy(he.matrixWorld),$.matrix.invert(),$.matrix.multiply(J.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(J.projectionMatrix),$.projectionMatrixInverse.copy(J.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Fr*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function($){return m[$]};let ge=null;function pe($,J){if(h=J.getViewerPose(c||o),p=J,h!==null){let he=h.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let ue=!1;he.length!==N.cameras.length&&(N.cameras.length=0,ue=!0);for(let O=0;O<he.length;O++){let ce=he[O],oe=null;if(d!==null)oe=d.getViewport(ce);else{let ie=u.getViewSubImage(f,ce);oe=ie.viewport,O===0&&(e.setRenderTargetTextures(v,ie.colorTexture,ie.depthStencilTexture),e.setRenderTarget(v))}let te=I[O];te===void 0&&(te=new Wt,te.layers.enable(O),te.viewport=new ct,I[O]=te),te.matrix.fromArray(ce.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(ce.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(oe.x,oe.y,oe.width,oe.height),O===0&&(N.matrix.copy(te.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),ue===!0&&N.cameras.push(te)}let fe=s.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let O=u.getDepthInformation(he[0]);O&&O.isValid&&O.texture&&g.init(O,s.renderState)}if(fe&&fe.includes("camera-access")&&x){e.state.unbindTexture(),u=i.getBinding();for(let O=0;O<he.length;O++){let ce=he[O].camera;if(ce){let oe=m[ce];oe||(oe=new pc,m[ce]=oe);let te=u.getCameraImage(ce);oe.sourceTexture=te}}}}for(let he=0;he<S.length;he++){let ue=w[he],fe=S[he];ue!==null&&fe!==void 0&&fe.update(ue,J,c||o)}ge&&ge($,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),p=null}let Ee=new Ag;Ee.setAnimationLoop(pe),this.setAnimationLoop=function($){ge=$},this.dispose=function(){}}},oo=new Wn,eS=new et;function tS(n,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Ed(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,_,y,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,_,y):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===En&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===En&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=e.get(m),y=_.envMap,v=_.envMapRotation;y&&(g.envMap.value=y,oo.copy(v),oo.x*=-1,oo.y*=-1,oo.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(oo.y*=-1,oo.z*=-1),g.envMapRotation.value.setFromMatrix4(eS.makeRotationFromEuler(oo)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,_,y){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=y*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,_){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===En&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let _=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function nS(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,y){let v=y.program;i.uniformBlockBinding(_,v)}function c(_,y){let v=s[_.id];v===void 0&&(p(_),v=h(_),s[_.id]=v,_.addEventListener("dispose",g));let S=y.program;i.updateUBOMapping(_,S);let w=e.render.frame;r[_.id]!==w&&(f(_),r[_.id]=w)}function h(_){let y=u();_.__bindingPointIndex=y;let v=n.createBuffer(),S=_.__size,w=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,S,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,v),v}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let y=s[_.id],v=_.uniforms,S=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let w=0,A=v.length;w<A;w++){let T=Array.isArray(v[w])?v[w]:[v[w]];for(let b=0,M=T.length;b<M;b++){let I=T[b];if(d(I,w,b,S)===!0){let N=I.__offset,z=Array.isArray(I.value)?I.value:[I.value],V=0;for(let H=0;H<z.length;H++){let U=z[H],W=x(U);typeof U=="number"||typeof U=="boolean"?(I.__data[0]=U,n.bufferSubData(n.UNIFORM_BUFFER,N+V,I.__data)):U.isMatrix3?(I.__data[0]=U.elements[0],I.__data[1]=U.elements[1],I.__data[2]=U.elements[2],I.__data[3]=0,I.__data[4]=U.elements[3],I.__data[5]=U.elements[4],I.__data[6]=U.elements[5],I.__data[7]=0,I.__data[8]=U.elements[6],I.__data[9]=U.elements[7],I.__data[10]=U.elements[8],I.__data[11]=0):(U.toArray(I.__data,V),V+=W.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(_,y,v,S){let w=_.value,A=y+"_"+v;if(S[A]===void 0)return typeof w=="number"||typeof w=="boolean"?S[A]=w:S[A]=w.clone(),!0;{let T=S[A];if(typeof w=="number"||typeof w=="boolean"){if(T!==w)return S[A]=w,!0}else if(T.equals(w)===!1)return T.copy(w),!0}return!1}function p(_){let y=_.uniforms,v=0,S=16;for(let A=0,T=y.length;A<T;A++){let b=Array.isArray(y[A])?y[A]:[y[A]];for(let M=0,I=b.length;M<I;M++){let N=b[M],z=Array.isArray(N.value)?N.value:[N.value];for(let V=0,H=z.length;V<H;V++){let U=z[V],W=x(U),B=v%S,Z=B%W.boundary,q=B+Z;v+=Z,q!==0&&S-q<W.storage&&(v+=S-q),N.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=v,v+=W.storage}}}let w=v%S;return w>0&&(v+=S-w),_.__size=v,_.__cache={},this}function x(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function g(_){let y=_.target;y.removeEventListener("dispose",g);let v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(let _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var du=class{constructor(e={}){let{canvas:t=Y0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,_=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Us,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,S=!1;this._outputColorSpace=Ht;let w=0,A=0,T=null,b=-1,M=null,I=new ct,N=new ct,z=null,V=new Ne(0),H=0,U=t.width,W=t.height,B=1,Z=null,q=null,ee=new ct(0,0,U,W),be=new ct(0,0,U,W),ge=!1,pe=new ir,Ee=!1,$=!1,J=new et,he=new D,ue=new ct,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xe=!1;function Oe(){return T===null?B:1}let O=i;function ce(C,G){return t.getContext(C,G)}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Re,!1),t.addEventListener("webglcontextrestored",ke,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),O===null){let G="webgl2";if(O=ce(G,C),O===null)throw ce(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let oe,te,ie,Te,Se,Ie,lt,rt,F,R,Y,re,me,le,qe,Ce,ne,Le,se,Pe,Xe,ze,De,Fe;function k(){oe=new _M(O),oe.init(),ze=new Jb(O,oe),te=new dM(O,oe,e,ze),ie=new Kb(O,oe),te.reversedDepthBuffer&&f&&ie.buffers.depth.setReversed(!0),Te=new SM(O),Se=new Fb,Ie=new Zb(O,oe,ie,Se,te,ze,Te),lt=new mM(v),rt=new vM(v),F=new Cv(O),De=new uM(O,F),R=new MM(O,F,Te,De),Y=new TM(O,R,F,Te),se=new wM(O,te,Ie),Ce=new pM(Se),re=new Ub(v,lt,rt,oe,te,De,Ce),me=new tS(v,Se),le=new kb,qe=new Wb(oe),Le=new hM(v,lt,rt,ie,Y,d,l),ne=new Yb(v,Y,te),Fe=new nS(O,Te,te,ie),Pe=new fM(O,oe,Te),Xe=new bM(O,oe,Te),Te.programs=re.programs,v.capabilities=te,v.extensions=oe,v.properties=Se,v.renderLists=le,v.shadowMap=ne,v.state=ie,v.info=Te}k();let ve=new Xd(v,O);this.xr=ve,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let C=oe.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=oe.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(C){C!==void 0&&(B=C,this.setSize(U,W,!1))},this.getSize=function(C){return C.set(U,W)},this.setSize=function(C,G,K=!0){if(ve.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=C,W=G,t.width=Math.floor(C*B),t.height=Math.floor(G*B),K===!0&&(t.style.width=C+"px",t.style.height=G+"px"),this.setViewport(0,0,C,G)},this.getDrawingBufferSize=function(C){return C.set(U*B,W*B).floor()},this.setDrawingBufferSize=function(C,G,K){U=C,W=G,B=K,t.width=Math.floor(C*K),t.height=Math.floor(G*K),this.setViewport(0,0,C,G)},this.getCurrentViewport=function(C){return C.copy(I)},this.getViewport=function(C){return C.copy(ee)},this.setViewport=function(C,G,K,Q){C.isVector4?ee.set(C.x,C.y,C.z,C.w):ee.set(C,G,K,Q),ie.viewport(I.copy(ee).multiplyScalar(B).round())},this.getScissor=function(C){return C.copy(be)},this.setScissor=function(C,G,K,Q){C.isVector4?be.set(C.x,C.y,C.z,C.w):be.set(C,G,K,Q),ie.scissor(N.copy(be).multiplyScalar(B).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(C){ie.setScissorTest(ge=C)},this.setOpaqueSort=function(C){Z=C},this.setTransparentSort=function(C){q=C},this.getClearColor=function(C){return C.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(C=!0,G=!0,K=!0){let Q=0;if(C){let X=!1;if(T!==null){let ye=T.texture.format;X=ye===Dh||ye===Lh||ye===Ph}if(X){let ye=T.texture.type,Be=ye===li||ye===ar||ye===sa||ye===ra||ye===Ch||ye===Ih,Ze=Le.getClearColor(),Ye=Le.getClearAlpha(),nt=Ze.r,st=Ze.g,Qe=Ze.b;Be?(p[0]=nt,p[1]=st,p[2]=Qe,p[3]=Ye,O.clearBufferuiv(O.COLOR,0,p)):(x[0]=nt,x[1]=st,x[2]=Qe,x[3]=Ye,O.clearBufferiv(O.COLOR,0,x))}else Q|=O.COLOR_BUFFER_BIT}G&&(Q|=O.DEPTH_BUFFER_BIT),K&&(Q|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Re,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),Le.dispose(),le.dispose(),qe.dispose(),Se.dispose(),lt.dispose(),rt.dispose(),Y.dispose(),De.dispose(),Fe.dispose(),re.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",un),ve.removeEventListener("sessionend",Zn),Qi.stop()};function Re(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function ke(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let C=Te.autoReset,G=ne.enabled,K=ne.autoUpdate,Q=ne.needsUpdate,X=ne.type;k(),Te.autoReset=C,ne.enabled=G,ne.autoUpdate=K,ne.needsUpdate=Q,ne.type=X}function Ae(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function de(C){let G=C.target;G.removeEventListener("dispose",de),Ke(G)}function Ke(C){$e(C),Se.remove(C)}function $e(C){let G=Se.get(C).programs;G!==void 0&&(G.forEach(function(K){re.releaseProgram(K)}),C.isShaderMaterial&&re.releaseShaderCache(C))}this.renderBufferDirect=function(C,G,K,Q,X,ye){G===null&&(G=fe);let Be=X.isMesh&&X.matrixWorld.determinant()<0,Ze=Qn(C,G,K,Q,X);ie.setMaterial(Q,Be);let Ye=K.index,nt=1;if(Q.wireframe===!0){if(Ye=R.getWireframeAttribute(K),Ye===void 0)return;nt=2}let st=K.drawRange,Qe=K.attributes.position,_t=st.start*nt,Ut=(st.start+st.count)*nt;ye!==null&&(_t=Math.max(_t,ye.start*nt),Ut=Math.min(Ut,(ye.start+ye.count)*nt)),Ye!==null?(_t=Math.max(_t,0),Ut=Math.min(Ut,Ye.count)):Qe!=null&&(_t=Math.max(_t,0),Ut=Math.min(Ut,Qe.count));let Bt=Ut-_t;if(Bt<0||Bt===1/0)return;De.setup(X,Q,Ze,K,Ye);let Rt,Ct=Pe;if(Ye!==null&&(Rt=F.get(Ye),Ct=Xe,Ct.setIndex(Rt)),X.isMesh)Q.wireframe===!0?(ie.setLineWidth(Q.wireframeLinewidth*Oe()),Ct.setMode(O.LINES)):Ct.setMode(O.TRIANGLES);else if(X.isLine){let it=Q.linewidth;it===void 0&&(it=1),ie.setLineWidth(it*Oe()),X.isLineSegments?Ct.setMode(O.LINES):X.isLineLoop?Ct.setMode(O.LINE_LOOP):Ct.setMode(O.LINE_STRIP)}else X.isPoints?Ct.setMode(O.POINTS):X.isSprite&&Ct.setMode(O.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)Yo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ct.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(oe.get("WEBGL_multi_draw"))Ct.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let it=X._multiDrawStarts,Zt=X._multiDrawCounts,At=X._multiDrawCount,ti=Ye?F.get(Ye).bytesPerElement:1,wo=Se.get(Q).currentProgram.getUniforms();for(let ni=0;ni<At;ni++)wo.setValue(O,"_gl_DrawID",ni),Ct.render(it[ni]/ti,Zt[ni])}else if(X.isInstancedMesh)Ct.renderInstances(_t,Bt,X.count);else if(K.isInstancedBufferGeometry){let it=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Zt=Math.min(K.instanceCount,it);Ct.renderInstances(_t,Bt,Zt)}else Ct.render(_t,Bt)};function Nt(C,G,K){C.transparent===!0&&C.side===Kt&&C.forceSinglePass===!1?(C.side=En,C.needsUpdate=!0,Sn(C,G,K),C.side=yn,C.needsUpdate=!0,Sn(C,G,K),C.side=Kt):Sn(C,G,K)}this.compile=function(C,G,K=null){K===null&&(K=C),m=qe.get(K),m.init(G),y.push(m),K.traverseVisible(function(X){X.isLight&&X.layers.test(G.layers)&&(m.pushLight(X),X.castShadow&&m.pushShadow(X))}),C!==K&&C.traverseVisible(function(X){X.isLight&&X.layers.test(G.layers)&&(m.pushLight(X),X.castShadow&&m.pushShadow(X))}),m.setupLights();let Q=new Set;return C.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let ye=X.material;if(ye)if(Array.isArray(ye))for(let Be=0;Be<ye.length;Be++){let Ze=ye[Be];Nt(Ze,K,X),Q.add(Ze)}else Nt(ye,K,X),Q.add(ye)}),m=y.pop(),Q},this.compileAsync=function(C,G,K=null){let Q=this.compile(C,G,K);return new Promise(X=>{function ye(){if(Q.forEach(function(Be){Se.get(Be).currentProgram.isReady()&&Q.delete(Be)}),Q.size===0){X(C);return}setTimeout(ye,10)}oe.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let mt=null;function gn(C){mt&&mt(C)}function un(){Qi.stop()}function Zn(){Qi.start()}let Qi=new Ag;Qi.setAnimationLoop(gn),typeof self<"u"&&Qi.setContext(self),this.setAnimationLoop=function(C){mt=C,ve.setAnimationLoop(C),C===null?Qi.stop():Qi.start()},ve.addEventListener("sessionstart",un),ve.addEventListener("sessionend",Zn),this.render=function(C,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ve.enabled===!0&&ve.isPresenting===!0&&(ve.cameraAutoUpdate===!0&&ve.updateCamera(G),G=ve.getCamera()),C.isScene===!0&&C.onBeforeRender(v,C,G,T),m=qe.get(C,y.length),m.init(G),y.push(m),J.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),pe.setFromProjectionMatrix(J,Vi,G.reversedDepth),$=this.localClippingEnabled,Ee=Ce.init(this.clippingPlanes,$),g=le.get(C,_.length),g.init(),_.push(g),ve.enabled===!0&&ve.isPresenting===!0){let ye=v.xr.getDepthSensingMesh();ye!==null&&Jn(ye,G,-1/0,v.sortObjects)}Jn(C,G,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(Z,q),xe=ve.enabled===!1||ve.isPresenting===!1||ve.hasDepthSensing()===!1,xe&&Le.addToRenderList(g,C),this.info.render.frame++,Ee===!0&&Ce.beginShadows();let K=m.state.shadowsArray;ne.render(K,C,G),Ee===!0&&Ce.endShadows(),this.info.autoReset===!0&&this.info.reset();let Q=g.opaque,X=g.transmissive;if(m.setupLights(),G.isArrayCamera){let ye=G.cameras;if(X.length>0)for(let Be=0,Ze=ye.length;Be<Ze;Be++){let Ye=ye[Be];vi(Q,X,C,Ye)}xe&&Le.render(C);for(let Be=0,Ze=ye.length;Be<Ze;Be++){let Ye=ye[Be];$n(g,C,Ye,Ye.viewport)}}else X.length>0&&vi(Q,X,C,G),xe&&Le.render(C),$n(g,C,G);T!==null&&A===0&&(Ie.updateMultisampleRenderTarget(T),Ie.updateRenderTargetMipmap(T)),C.isScene===!0&&C.onAfterRender(v,C,G),De.resetDefaultState(),b=-1,M=null,y.pop(),y.length>0?(m=y[y.length-1],Ee===!0&&Ce.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function Jn(C,G,K,Q){if(C.visible===!1)return;if(C.layers.test(G.layers)){if(C.isGroup)K=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(G);else if(C.isLight)m.pushLight(C),C.castShadow&&m.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||pe.intersectsSprite(C)){Q&&ue.setFromMatrixPosition(C.matrixWorld).applyMatrix4(J);let Be=Y.update(C),Ze=C.material;Ze.visible&&g.push(C,Be,Ze,K,ue.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||pe.intersectsObject(C))){let Be=Y.update(C),Ze=C.material;if(Q&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),ue.copy(C.boundingSphere.center)):(Be.boundingSphere===null&&Be.computeBoundingSphere(),ue.copy(Be.boundingSphere.center)),ue.applyMatrix4(C.matrixWorld).applyMatrix4(J)),Array.isArray(Ze)){let Ye=Be.groups;for(let nt=0,st=Ye.length;nt<st;nt++){let Qe=Ye[nt],_t=Ze[Qe.materialIndex];_t&&_t.visible&&g.push(C,Be,_t,K,ue.z,Qe)}}else Ze.visible&&g.push(C,Be,Ze,K,ue.z,null)}}let ye=C.children;for(let Be=0,Ze=ye.length;Be<Ze;Be++)Jn(ye[Be],G,K,Q)}function $n(C,G,K,Q){let X=C.opaque,ye=C.transmissive,Be=C.transparent;m.setupLightsView(K),Ee===!0&&Ce.setGlobalState(v.clippingPlanes,K),Q&&ie.viewport(I.copy(Q)),X.length>0&&an(X,G,K),ye.length>0&&an(ye,G,K),Be.length>0&&an(Be,G,K),ie.buffers.depth.setTest(!0),ie.buffers.depth.setMask(!0),ie.buffers.color.setMask(!0),ie.setPolygonOffset(!1)}function vi(C,G,K,Q){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Q.id]===void 0&&(m.state.transmissionRenderTarget[Q.id]=new Nn(1,1,{generateMipmaps:!0,type:oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float")?cr:li,minFilter:Wi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:bt.workingColorSpace}));let ye=m.state.transmissionRenderTarget[Q.id],Be=Q.viewport||I;ye.setSize(Be.z*v.transmissionResolutionScale,Be.w*v.transmissionResolutionScale);let Ze=v.getRenderTarget(),Ye=v.getActiveCubeFace(),nt=v.getActiveMipmapLevel();v.setRenderTarget(ye),v.getClearColor(V),H=v.getClearAlpha(),H<1&&v.setClearColor(16777215,.5),v.clear(),xe&&Le.render(K);let st=v.toneMapping;v.toneMapping=Us;let Qe=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),m.setupLightsView(Q),Ee===!0&&Ce.setGlobalState(v.clippingPlanes,Q),an(C,K,Q),Ie.updateMultisampleRenderTarget(ye),Ie.updateRenderTargetMipmap(ye),oe.has("WEBGL_multisampled_render_to_texture")===!1){let _t=!1;for(let Ut=0,Bt=G.length;Ut<Bt;Ut++){let Rt=G[Ut],Ct=Rt.object,it=Rt.geometry,Zt=Rt.material,At=Rt.group;if(Zt.side===Kt&&Ct.layers.test(Q.layers)){let ti=Zt.side;Zt.side=En,Zt.needsUpdate=!0,bn(Ct,K,Q,it,Zt,At),Zt.side=ti,Zt.needsUpdate=!0,_t=!0}}_t===!0&&(Ie.updateMultisampleRenderTarget(ye),Ie.updateRenderTargetMipmap(ye))}v.setRenderTarget(Ze,Ye,nt),v.setClearColor(V,H),Qe!==void 0&&(Q.viewport=Qe),v.toneMapping=st}function an(C,G,K){let Q=G.isScene===!0?G.overrideMaterial:null;for(let X=0,ye=C.length;X<ye;X++){let Be=C[X],Ze=Be.object,Ye=Be.geometry,nt=Be.group,st=Be.material;st.allowOverride===!0&&Q!==null&&(st=Q),Ze.layers.test(K.layers)&&bn(Ze,G,K,Ye,st,nt)}}function bn(C,G,K,Q,X,ye){C.onBeforeRender(v,G,K,Q,X,ye),C.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),X.onBeforeRender(v,G,K,Q,C,ye),X.transparent===!0&&X.side===Kt&&X.forceSinglePass===!1?(X.side=En,X.needsUpdate=!0,v.renderBufferDirect(K,G,Q,X,C,ye),X.side=yn,X.needsUpdate=!0,v.renderBufferDirect(K,G,Q,X,C,ye),X.side=Kt):v.renderBufferDirect(K,G,Q,X,C,ye),C.onAfterRender(v,G,K,Q,X,ye)}function Sn(C,G,K){G.isScene!==!0&&(G=fe);let Q=Se.get(C),X=m.state.lights,ye=m.state.shadowsArray,Be=X.state.version,Ze=re.getParameters(C,X.state,ye,G,K),Ye=re.getProgramCacheKey(Ze),nt=Q.programs;Q.environment=C.isMeshStandardMaterial?G.environment:null,Q.fog=G.fog,Q.envMap=(C.isMeshStandardMaterial?rt:lt).get(C.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&C.envMap===null?G.environmentRotation:C.envMapRotation,nt===void 0&&(C.addEventListener("dispose",de),nt=new Map,Q.programs=nt);let st=nt.get(Ye);if(st!==void 0){if(Q.currentProgram===st&&Q.lightsStateVersion===Be)return Ui(C,Ze),st}else Ze.uniforms=re.getUniforms(C),C.onBeforeCompile(Ze,v),st=re.acquireProgram(Ze,Ye),nt.set(Ye,st),Q.uniforms=Ze.uniforms;let Qe=Q.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Qe.clippingPlanes=Ce.uniform),Ui(C,Ze),Q.needsLights=Sr(C),Q.lightsStateVersion=Be,Q.needsLights&&(Qe.ambientLightColor.value=X.state.ambient,Qe.lightProbe.value=X.state.probe,Qe.directionalLights.value=X.state.directional,Qe.directionalLightShadows.value=X.state.directionalShadow,Qe.spotLights.value=X.state.spot,Qe.spotLightShadows.value=X.state.spotShadow,Qe.rectAreaLights.value=X.state.rectArea,Qe.ltc_1.value=X.state.rectAreaLTC1,Qe.ltc_2.value=X.state.rectAreaLTC2,Qe.pointLights.value=X.state.point,Qe.pointLightShadows.value=X.state.pointShadow,Qe.hemisphereLights.value=X.state.hemi,Qe.directionalShadowMap.value=X.state.directionalShadowMap,Qe.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Qe.spotShadowMap.value=X.state.spotShadowMap,Qe.spotLightMatrix.value=X.state.spotLightMatrix,Qe.spotLightMap.value=X.state.spotLightMap,Qe.pointShadowMap.value=X.state.pointShadowMap,Qe.pointShadowMatrix.value=X.state.pointShadowMatrix),Q.currentProgram=st,Q.uniformsList=null,st}function nn(C){if(C.uniformsList===null){let G=C.currentProgram.getUniforms();C.uniformsList=ua.seqWithValue(G.seq,C.uniforms)}return C.uniformsList}function Ui(C,G){let K=Se.get(C);K.outputColorSpace=G.outputColorSpace,K.batching=G.batching,K.batchingColor=G.batchingColor,K.instancing=G.instancing,K.instancingColor=G.instancingColor,K.instancingMorph=G.instancingMorph,K.skinning=G.skinning,K.morphTargets=G.morphTargets,K.morphNormals=G.morphNormals,K.morphColors=G.morphColors,K.morphTargetsCount=G.morphTargetsCount,K.numClippingPlanes=G.numClippingPlanes,K.numIntersection=G.numClipIntersection,K.vertexAlphas=G.vertexAlphas,K.vertexTangents=G.vertexTangents,K.toneMapping=G.toneMapping}function Qn(C,G,K,Q,X){G.isScene!==!0&&(G=fe),Ie.resetTextureUnits();let ye=G.fog,Be=Q.isMeshStandardMaterial?G.environment:null,Ze=T===null?v.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:An,Ye=(Q.isMeshStandardMaterial?rt:lt).get(Q.envMap||Be),nt=Q.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,st=!!K.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Qe=!!K.morphAttributes.position,_t=!!K.morphAttributes.normal,Ut=!!K.morphAttributes.color,Bt=Us;Q.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Bt=v.toneMapping);let Rt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Ct=Rt!==void 0?Rt.length:0,it=Se.get(Q),Zt=m.state.lights;if(Ee===!0&&($===!0||C!==M)){let Vn=C===M&&Q.id===b;Ce.setState(Q,C,Vn)}let At=!1;Q.version===it.__version?(it.needsLights&&it.lightsStateVersion!==Zt.state.version||it.outputColorSpace!==Ze||X.isBatchedMesh&&it.batching===!1||!X.isBatchedMesh&&it.batching===!0||X.isBatchedMesh&&it.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&it.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&it.instancing===!1||!X.isInstancedMesh&&it.instancing===!0||X.isSkinnedMesh&&it.skinning===!1||!X.isSkinnedMesh&&it.skinning===!0||X.isInstancedMesh&&it.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&it.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&it.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&it.instancingMorph===!1&&X.morphTexture!==null||it.envMap!==Ye||Q.fog===!0&&it.fog!==ye||it.numClippingPlanes!==void 0&&(it.numClippingPlanes!==Ce.numPlanes||it.numIntersection!==Ce.numIntersection)||it.vertexAlphas!==nt||it.vertexTangents!==st||it.morphTargets!==Qe||it.morphNormals!==_t||it.morphColors!==Ut||it.toneMapping!==Bt||it.morphTargetsCount!==Ct)&&(At=!0):(At=!0,it.__version=Q.version);let ti=it.currentProgram;At===!0&&(ti=Sn(Q,G,X));let wo=!1,ni=!1,Ba=!1,Jt=ti.getUniforms(),_i=it.uniforms;if(ie.useProgram(ti.program)&&(wo=!0,ni=!0,Ba=!0),Q.id!==b&&(b=Q.id,ni=!0),wo||M!==C){ie.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Jt.setValue(O,"projectionMatrix",C.projectionMatrix),Jt.setValue(O,"viewMatrix",C.matrixWorldInverse);let Gn=Jt.map.cameraPosition;Gn!==void 0&&Gn.setValue(O,he.setFromMatrixPosition(C.matrixWorld)),te.logarithmicDepthBuffer&&Jt.setValue(O,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Jt.setValue(O,"isOrthographic",C.isOrthographicCamera===!0),M!==C&&(M=C,ni=!0,Ba=!0)}if(X.isSkinnedMesh){Jt.setOptional(O,X,"bindMatrix"),Jt.setOptional(O,X,"bindMatrixInverse");let Vn=X.skeleton;Vn&&(Vn.boneTexture===null&&Vn.computeBoneTexture(),Jt.setValue(O,"boneTexture",Vn.boneTexture,Ie))}X.isBatchedMesh&&(Jt.setOptional(O,X,"batchingTexture"),Jt.setValue(O,"batchingTexture",X._matricesTexture,Ie),Jt.setOptional(O,X,"batchingIdTexture"),Jt.setValue(O,"batchingIdTexture",X._indirectTexture,Ie),Jt.setOptional(O,X,"batchingColorTexture"),X._colorsTexture!==null&&Jt.setValue(O,"batchingColorTexture",X._colorsTexture,Ie));let Mi=K.morphAttributes;if((Mi.position!==void 0||Mi.normal!==void 0||Mi.color!==void 0)&&se.update(X,K,ti),(ni||it.receiveShadow!==X.receiveShadow)&&(it.receiveShadow=X.receiveShadow,Jt.setValue(O,"receiveShadow",X.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(_i.envMap.value=Ye,_i.flipEnvMap.value=Ye.isCubeTexture&&Ye.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&G.environment!==null&&(_i.envMapIntensity.value=G.environmentIntensity),ni&&(Jt.setValue(O,"toneMappingExposure",v.toneMappingExposure),it.needsLights&&js(_i,Ba),ye&&Q.fog===!0&&me.refreshFogUniforms(_i,ye),me.refreshMaterialUniforms(_i,Q,B,W,m.state.transmissionRenderTarget[C.id]),ua.upload(O,nn(it),_i,Ie)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(ua.upload(O,nn(it),_i,Ie),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Jt.setValue(O,"center",X.center),Jt.setValue(O,"modelViewMatrix",X.modelViewMatrix),Jt.setValue(O,"normalMatrix",X.normalMatrix),Jt.setValue(O,"modelMatrix",X.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let Vn=Q.uniformsGroups;for(let Gn=0,yf=Vn.length;Gn<yf;Gn++){let Tr=Vn[Gn];Fe.update(Tr,ti),Fe.bind(Tr,ti)}}return ti}function js(C,G){C.ambientLightColor.needsUpdate=G,C.lightProbe.needsUpdate=G,C.directionalLights.needsUpdate=G,C.directionalLightShadows.needsUpdate=G,C.pointLights.needsUpdate=G,C.pointLightShadows.needsUpdate=G,C.spotLights.needsUpdate=G,C.spotLightShadows.needsUpdate=G,C.rectAreaLights.needsUpdate=G,C.hemisphereLights.needsUpdate=G}function Sr(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(C,G,K){let Q=Se.get(C);Q.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Se.get(C.texture).__webglTexture=G,Se.get(C.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:K,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,G){let K=Se.get(C);K.__webglFramebuffer=G,K.__useDefaultFramebuffer=G===void 0};let wr=O.createFramebuffer();this.setRenderTarget=function(C,G=0,K=0){T=C,w=G,A=K;let Q=!0,X=null,ye=!1,Be=!1;if(C){let Ye=Se.get(C);if(Ye.__useDefaultFramebuffer!==void 0)ie.bindFramebuffer(O.FRAMEBUFFER,null),Q=!1;else if(Ye.__webglFramebuffer===void 0)Ie.setupRenderTarget(C);else if(Ye.__hasExternalTextures)Ie.rebindTextures(C,Se.get(C.texture).__webglTexture,Se.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Qe=C.depthTexture;if(Ye.__boundDepthTexture!==Qe){if(Qe!==null&&Se.has(Qe)&&(C.width!==Qe.image.width||C.height!==Qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ie.setupDepthRenderbuffer(C)}}let nt=C.texture;(nt.isData3DTexture||nt.isDataArrayTexture||nt.isCompressedArrayTexture)&&(Be=!0);let st=Se.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(st[G])?X=st[G][K]:X=st[G],ye=!0):C.samples>0&&Ie.useMultisampledRTT(C)===!1?X=Se.get(C).__webglMultisampledFramebuffer:Array.isArray(st)?X=st[K]:X=st,I.copy(C.viewport),N.copy(C.scissor),z=C.scissorTest}else I.copy(ee).multiplyScalar(B).floor(),N.copy(be).multiplyScalar(B).floor(),z=ge;if(K!==0&&(X=wr),ie.bindFramebuffer(O.FRAMEBUFFER,X)&&Q&&ie.drawBuffers(C,X),ie.viewport(I),ie.scissor(N),ie.setScissorTest(z),ye){let Ye=Se.get(C.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ye.__webglTexture,K)}else if(Be){let Ye=G;for(let nt=0;nt<C.textures.length;nt++){let st=Se.get(C.textures[nt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+nt,st.__webglTexture,K,Ye)}}else if(C!==null&&K!==0){let Ye=Se.get(C.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ye.__webglTexture,K)}b=-1},this.readRenderTargetPixels=function(C,G,K,Q,X,ye,Be,Ze=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ye=Se.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Be!==void 0&&(Ye=Ye[Be]),Ye){ie.bindFramebuffer(O.FRAMEBUFFER,Ye);try{let nt=C.textures[Ze],st=nt.format,Qe=nt.type;if(!te.textureFormatReadable(st)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!te.textureTypeReadable(Qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=C.width-Q&&K>=0&&K<=C.height-X&&(C.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ze),O.readPixels(G,K,Q,X,ze.convert(st),ze.convert(Qe),ye))}finally{let nt=T!==null?Se.get(T).__webglFramebuffer:null;ie.bindFramebuffer(O.FRAMEBUFFER,nt)}}},this.readRenderTargetPixelsAsync=async function(C,G,K,Q,X,ye,Be,Ze=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ye=Se.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Be!==void 0&&(Ye=Ye[Be]),Ye)if(G>=0&&G<=C.width-Q&&K>=0&&K<=C.height-X){ie.bindFramebuffer(O.FRAMEBUFFER,Ye);let nt=C.textures[Ze],st=nt.format,Qe=nt.type;if(!te.textureFormatReadable(st))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!te.textureTypeReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _t=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,_t),O.bufferData(O.PIXEL_PACK_BUFFER,ye.byteLength,O.STREAM_READ),C.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ze),O.readPixels(G,K,Q,X,ze.convert(st),ze.convert(Qe),0);let Ut=T!==null?Se.get(T).__webglFramebuffer:null;ie.bindFramebuffer(O.FRAMEBUFFER,Ut);let Bt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await j0(O,Bt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,_t),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ye),O.deleteBuffer(_t),O.deleteSync(Bt),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,G=null,K=0){let Q=Math.pow(2,-K),X=Math.floor(C.image.width*Q),ye=Math.floor(C.image.height*Q),Be=G!==null?G.x:0,Ze=G!==null?G.y:0;Ie.setTexture2D(C,0),O.copyTexSubImage2D(O.TEXTURE_2D,K,0,0,Be,Ze,X,ye),ie.unbindTexture()};let ei=O.createFramebuffer(),So=O.createFramebuffer();this.copyTextureToTexture=function(C,G,K=null,Q=null,X=0,ye=null){ye===null&&(X!==0?(Yo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ye=X,X=0):ye=0);let Be,Ze,Ye,nt,st,Qe,_t,Ut,Bt,Rt=C.isCompressedTexture?C.mipmaps[ye]:C.image;if(K!==null)Be=K.max.x-K.min.x,Ze=K.max.y-K.min.y,Ye=K.isBox3?K.max.z-K.min.z:1,nt=K.min.x,st=K.min.y,Qe=K.isBox3?K.min.z:0;else{let Mi=Math.pow(2,-X);Be=Math.floor(Rt.width*Mi),Ze=Math.floor(Rt.height*Mi),C.isDataArrayTexture?Ye=Rt.depth:C.isData3DTexture?Ye=Math.floor(Rt.depth*Mi):Ye=1,nt=0,st=0,Qe=0}Q!==null?(_t=Q.x,Ut=Q.y,Bt=Q.z):(_t=0,Ut=0,Bt=0);let Ct=ze.convert(G.format),it=ze.convert(G.type),Zt;G.isData3DTexture?(Ie.setTexture3D(G,0),Zt=O.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Ie.setTexture2DArray(G,0),Zt=O.TEXTURE_2D_ARRAY):(Ie.setTexture2D(G,0),Zt=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,G.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,G.unpackAlignment);let At=O.getParameter(O.UNPACK_ROW_LENGTH),ti=O.getParameter(O.UNPACK_IMAGE_HEIGHT),wo=O.getParameter(O.UNPACK_SKIP_PIXELS),ni=O.getParameter(O.UNPACK_SKIP_ROWS),Ba=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,Rt.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Rt.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,nt),O.pixelStorei(O.UNPACK_SKIP_ROWS,st),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Qe);let Jt=C.isDataArrayTexture||C.isData3DTexture,_i=G.isDataArrayTexture||G.isData3DTexture;if(C.isDepthTexture){let Mi=Se.get(C),Vn=Se.get(G),Gn=Se.get(Mi.__renderTarget),yf=Se.get(Vn.__renderTarget);ie.bindFramebuffer(O.READ_FRAMEBUFFER,Gn.__webglFramebuffer),ie.bindFramebuffer(O.DRAW_FRAMEBUFFER,yf.__webglFramebuffer);for(let Tr=0;Tr<Ye;Tr++)Jt&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Se.get(C).__webglTexture,X,Qe+Tr),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Se.get(G).__webglTexture,ye,Bt+Tr)),O.blitFramebuffer(nt,st,Be,Ze,_t,Ut,Be,Ze,O.DEPTH_BUFFER_BIT,O.NEAREST);ie.bindFramebuffer(O.READ_FRAMEBUFFER,null),ie.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(X!==0||C.isRenderTargetTexture||Se.has(C)){let Mi=Se.get(C),Vn=Se.get(G);ie.bindFramebuffer(O.READ_FRAMEBUFFER,ei),ie.bindFramebuffer(O.DRAW_FRAMEBUFFER,So);for(let Gn=0;Gn<Ye;Gn++)Jt?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Mi.__webglTexture,X,Qe+Gn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Mi.__webglTexture,X),_i?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Vn.__webglTexture,ye,Bt+Gn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Vn.__webglTexture,ye),X!==0?O.blitFramebuffer(nt,st,Be,Ze,_t,Ut,Be,Ze,O.COLOR_BUFFER_BIT,O.NEAREST):_i?O.copyTexSubImage3D(Zt,ye,_t,Ut,Bt+Gn,nt,st,Be,Ze):O.copyTexSubImage2D(Zt,ye,_t,Ut,nt,st,Be,Ze);ie.bindFramebuffer(O.READ_FRAMEBUFFER,null),ie.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else _i?C.isDataTexture||C.isData3DTexture?O.texSubImage3D(Zt,ye,_t,Ut,Bt,Be,Ze,Ye,Ct,it,Rt.data):G.isCompressedArrayTexture?O.compressedTexSubImage3D(Zt,ye,_t,Ut,Bt,Be,Ze,Ye,Ct,Rt.data):O.texSubImage3D(Zt,ye,_t,Ut,Bt,Be,Ze,Ye,Ct,it,Rt):C.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,ye,_t,Ut,Be,Ze,Ct,it,Rt.data):C.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,ye,_t,Ut,Rt.width,Rt.height,Ct,Rt.data):O.texSubImage2D(O.TEXTURE_2D,ye,_t,Ut,Be,Ze,Ct,it,Rt);O.pixelStorei(O.UNPACK_ROW_LENGTH,At),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ti),O.pixelStorei(O.UNPACK_SKIP_PIXELS,wo),O.pixelStorei(O.UNPACK_SKIP_ROWS,ni),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Ba),ye===0&&G.generateMipmaps&&O.generateMipmap(Zt),ie.unbindTexture()},this.initRenderTarget=function(C){Se.get(C).__webglFramebuffer===void 0&&Ie.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Ie.setTextureCube(C,0):C.isData3DTexture?Ie.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Ie.setTexture2DArray(C,0):Ie.setTexture2D(C,0),ie.unbindTexture()},this.resetState=function(){w=0,A=0,T=null,ie.reset(),De.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=bt._getUnpackColorSpace()}};var Gc=class n extends ht{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Wt;let i=this,s=t.color!==void 0?new Ne(t.color):new Ne(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,l=t.shader||n.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,h=new Si,u=new D,f=new D,d=new D,p=new et,x=new D(0,0,-1),g=new ct,m=new D,_=new D,y=new ct,v=new et,S=this.camera,w=new Nn(r,o,{samples:c,type:cr}),A=new on({name:l.name!==void 0?l.name:"unspecified",uniforms:lu.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});A.uniforms.tDiffuse.value=w.texture,A.uniforms.color.value=s,A.uniforms.textureMatrix.value=v,this.material=A,this.onBeforeRender=function(T,b,M){if(f.setFromMatrixPosition(i.matrixWorld),d.setFromMatrixPosition(M.matrixWorld),p.extractRotation(i.matrixWorld),u.set(0,0,1),u.applyMatrix4(p),m.subVectors(f,d),m.dot(u)>0===!0&&this.forceUpdate===!1)return;m.reflect(u).negate(),m.add(f),p.extractRotation(M.matrixWorld),x.set(0,0,-1),x.applyMatrix4(p),x.add(d),_.subVectors(f,x),_.reflect(u).negate(),_.add(f),S.position.copy(m),S.up.set(0,1,0),S.up.applyMatrix4(p),S.up.reflect(u),S.lookAt(_),S.far=M.far,S.updateMatrixWorld(),S.projectionMatrix.copy(M.projectionMatrix),v.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),v.multiply(S.projectionMatrix),v.multiply(S.matrixWorldInverse),v.multiply(i.matrixWorld),h.setFromNormalAndCoplanarPoint(u,f),h.applyMatrix4(S.matrixWorldInverse),g.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let N=S.projectionMatrix;y.x=(Math.sign(g.x)+N.elements[8])/N.elements[0],y.y=(Math.sign(g.y)+N.elements[9])/N.elements[5],y.z=-1,y.w=(1+N.elements[10])/N.elements[14],g.multiplyScalar(2/g.dot(y)),N.elements[2]=g.x,N.elements[6]=g.y,N.elements[10]=g.z+1-a,N.elements[14]=g.w,i.visible=!1;let z=T.getRenderTarget(),V=T.xr.enabled,H=T.shadowMap.autoUpdate;T.xr.enabled=!1,T.shadowMap.autoUpdate=!1,T.setRenderTarget(w),T.state.buffers.depth.setMask(!0),T.autoClear===!1&&T.clear(),T.render(b,S),T.xr.enabled=V,T.shadowMap.autoUpdate=H,T.setRenderTarget(z);let U=M.viewport;U!==void 0&&T.state.viewport(U),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return w},this.dispose=function(){w.dispose(),i.material.dispose()}}};Gc.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function Lg(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Lt,c=0;for(let h=0;h<n.length;++h){let u=n[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(t){let h=0,u=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=n[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Pg(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let p=Pg(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function Pg(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new wt(o,t,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<t;p++){let x=h.getComponent(f,p);a.setComponent(f+u,p,x)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function Yd(n,e){if(e===bd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===ca||e===zc){let t=n.getIndex();if(t===null){let o=[],a=n.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);n.setIndex(o),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,s=[];if(e===ca)for(let o=1;o<=i;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<i;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=n.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}var mu=class extends os{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new ep(t)}),this.register(function(t){return new tp(t)}),this.register(function(t){return new hp(t)}),this.register(function(t){return new up(t)}),this.register(function(t){return new fp(t)}),this.register(function(t){return new ip(t)}),this.register(function(t){return new sp(t)}),this.register(function(t){return new rp(t)}),this.register(function(t){return new op(t)}),this.register(function(t){return new Qd(t)}),this.register(function(t){return new ap(t)}),this.register(function(t){return new np(t)}),this.register(function(t){return new lp(t)}),this.register(function(t){return new cp(t)}),this.register(function(t){return new Jd(t)}),this.register(function(t){return new dp(t)}),this.register(function(t){return new pp(t)})}load(e,t,i,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Ds.extractUrlBase(e);o=Ds.resolveURL(c,this.path)}else o=Ds.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new na(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},i,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Og){try{o[Mt.KHR_BINARY_GLTF]=new mp(e)}catch(u){s&&s(u);return}r=JSON.parse(o[Mt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new bp(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case Mt.KHR_MATERIALS_UNLIT:o[u]=new $d;break;case Mt.KHR_DRACO_MESH_COMPRESSION:o[u]=new gp(r,this.dracoLoader);break;case Mt.KHR_TEXTURE_TRANSFORM:o[u]=new xp;break;case Mt.KHR_MESH_QUANTIZATION:o[u]=new yp;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}};function iS(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}var Mt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Jd=class{constructor(e){this.parser=e,this.name=Mt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Ne(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],An);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new or(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Gi(h),c.distance=u;break;case"spot":c=new $r(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),ls(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return i._getNodeRef(t.cache,a,l)})}},$d=class{constructor(){this.name=Mt.KHR_MATERIALS_UNLIT}getMaterialType(){return St}extendParams(e,t,i){let s=[];e.color=new Ne(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],An),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,Ht))}return Promise.all(s)}},Qd=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},ep=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Xn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(i.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new _e(a,a)}return Promise.all(r)}},tp=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Xn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},np=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Xn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},ip=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_SHEEN}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Xn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Ne(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],An)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(i.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Ht)),o.sheenRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},sp=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Xn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(i.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},rp=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_VOLUME}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Xn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(i.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ne().setRGB(a[0],a[1],a[2],An),Promise.all(r)}},op=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_IOR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Xn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},ap=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Xn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(i.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ne().setRGB(a[0],a[1],a[2],An),o.specularColorTexture!==void 0&&r.push(i.assignTexture(t,"specularColorMap",o.specularColorTexture,Ht)),Promise.all(r)}},cp=class{constructor(e){this.parser=e,this.name=Mt.EXT_MATERIALS_BUMP}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Xn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(i.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},lp=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Xn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(i.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},hp=class{constructor(e){this.parser=e,this.name=Mt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},up=class{constructor(e){this.parser=e,this.name=Mt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return i.loadTextureImage(e,o.source,l)}},fp=class{constructor(e){this.parser=e,this.name=Mt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return i.loadTextureImage(e,o.source,l)}},dp=class{constructor(e){this.name=Mt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},pp=class{constructor(e){this.name=Mt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let c of s.primitives)if(c.mode!==Ei.TRIANGLES&&c.mode!==Ei.TRIANGLE_STRIP&&c.mode!==Ei.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=i.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let p of u){let x=new et,g=new D,m=new It,_=new D(1,1,1),y=new Hi(p.geometry,p.material,f);for(let v=0;v<f;v++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,v),l.SCALE&&_.fromBufferAttribute(l.SCALE,v),y.setMatrixAt(v,x.compose(g,m,_));for(let v in l)if(v==="_COLOR_0"){let S=l[v];y.instanceColor=new ai(S.array,S.itemSize,S.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&p.geometry.setAttribute(v,l[v]);Pt.prototype.copy.call(y,p),this.parser.assignFinalMaterial(y),d.push(y)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},Og="glTF",Wc=12,Dg={JSON:1313821514,BIN:5130562},mp=class{constructor(e){this.name=Mt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Wc),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Og)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Wc,r=new DataView(e,Wc),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Dg.JSON){let c=new Uint8Array(e,Wc+o,a);this.content=i.decode(c)}else if(l===Dg.BIN){let c=Wc+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},gp=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Mt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=_p[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=_p[h]||h.toLowerCase();if(o[h]!==void 0){let f=i.accessors[e.attributes[h]],d=pa[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let p in d.attributes){let x=d.attributes[p],g=l[p];g!==void 0&&(x.normalized=g)}u(d)},a,c,An,f)})})}},xp=class{constructor(){this.name=Mt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},yp=class{constructor(){this.name=Mt.KHR_MESH_QUANTIZATION}},gu=class extends Is{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=i[r+o];return t}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,u=(i-t)/h,f=u*u,d=f*u,p=e*c,x=p-c,g=-2*d+3*f,m=d-f,_=1-g,y=m-f+u;for(let v=0;v!==a;v++){let S=o[x+v+a],w=o[x+v+l]*h,A=o[p+v+a],T=o[p+v]*h;r[v]=_*S+y*w+g*A+m*T}return r}},sS=new It,vp=class extends gu{interpolate_(e,t,i,s){let r=super.interpolate_(e,t,i,s);return sS.fromArray(r).normalize().toArray(r),r}},Ei={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},pa={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Ng={9728:wn,9729:Tn,9984:Eh,9985:ia,9986:io,9987:Wi},Ug={33071:es,33648:Wo,10497:ns},jd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},_p={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},hr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},rS={CUBICSPLINE:void 0,LINEAR:Ur,STEP:Nr},Kd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function oS(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new sn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:yn})),n.DefaultMaterial}function lo(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function ls(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function aS(n,e,t){let i=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(i=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(i){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):n.attributes.position;o.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):n.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):n.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return i&&(n.morphAttributes.position=h),s&&(n.morphAttributes.normal=u),r&&(n.morphAttributes.color=f),n.morphTargetsRelative=!0,n})}function cS(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function lS(n){let e,t=n.extensions&&n.extensions[Mt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Zd(t.attributes):e=n.indices+":"+Zd(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+Zd(n.targets[i]);return e}function Zd(n){let e="",t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function Mp(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function hS(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var uS=new et,bp=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new iS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=i&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&o<98?this.textureLoader=new Pc(this.options.manager):this.textureLoader=new Nc(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new na(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:i,userData:{}};return lo(r,a,s),ls(a,s),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return i.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Mt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){i.load(Ds.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=jd[s.type],a=pa[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new wt(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=jd[s.type],c=pa[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=s.byteOffset||0,d=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,x,g;if(d&&d!==u){let m=Math.floor(f/d),_="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,y=t.cache.get(_);y||(x=new c(a,m*d,s.count*d/h),y=new zr(x,d/h),t.cache.add(_,y)),g=new nr(y,l,f%d/h,p)}else a===null?x=new c(s.count*l):x=new c(a,f,s.count*l),g=new wt(x,l,p);if(s.sparse!==void 0){let m=jd.SCALAR,_=pa[s.sparse.indices.componentType],y=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,S=new _(o[1],y,s.sparse.count*m),w=new c(o[2],v,s.sparse.count*l);a!==null&&(g=new wt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let A=0,T=S.length;A<T;A++){let b=S[A];if(g.setX(b,w[A*l]),l>=2&&g.setY(b,w[A*l+1]),l>=3&&g.setZ(b,w[A*l+2]),l>=4&&g.setW(b,w[A*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=i.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,i){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,i).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=Ng[f.magFilter]||Tn,h.minFilter=Ng[f.minFilter]||Wi,h.wrapS=Ug[f.wrapS]||ns,h.wrapT=Ug[f.wrapT]||ns,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==wn&&h.minFilter!==Tn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=i.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let p=f;t.isImageBitmapLoader===!0&&(p=function(x){let g=new fn(x);g.needsUpdate=!0,f(g)}),t.load(Ds.resolveURL(u,r.path),p,void 0,d)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),ls(u,o),u.userData.mimeType=o.mimeType||hS(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,i,s){let r=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),r.extensions[Mt.KHR_TEXTURE_TRANSFORM]){let a=i.extensions!==void 0?i.extensions[Mt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[Mt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new sr,Fn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(a,l)),i=l}else if(e.isLine){let a="LineBasicMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new $o,Fn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(a,l)),i=l}if(s||r||o){let a="ClonedMaterial:"+i.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=i.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return sn}loadMaterial(e){let t=this,i=this.json,s=this.extensions,r=i.materials[e],o,a={},l=r.extensions||{},c=[];if(l[Mt.KHR_MATERIALS_UNLIT]){let u=s[Mt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Ne(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],An),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,Ht)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Kt);let h=r.alphaMode||Kd.OPAQUE;if(h===Kd.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Kd.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==St&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new _e(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==St&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==St){let u=r.emissiveFactor;a.emissive=new Ne().setRGB(u[0],u[1],u[2],An)}return r.emissiveTexture!==void 0&&o!==St&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Ht)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),ls(u,r),t.associations.set(u,{materials:e}),r.extensions&&lo(s,u,r),u})}createUniqueName(e){let t=Vt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function r(a){return i[Mt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Fg(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=lS(c),u=s[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[Mt.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Fg(new Lt,c,t),s[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,i=this.json,s=this.extensions,r=i.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?oS(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,p=h.length;d<p;d++){let x=h[d],g=o[d],m,_=c[d];if(g.mode===Ei.TRIANGLES||g.mode===Ei.TRIANGLE_STRIP||g.mode===Ei.TRIANGLE_FAN||g.mode===void 0)m=r.isSkinnedMesh===!0?new Vr(x,_):new ht(x,_),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),g.mode===Ei.TRIANGLE_STRIP?m.geometry=Yd(m.geometry,zc):g.mode===Ei.TRIANGLE_FAN&&(m.geometry=Yd(m.geometry,ca));else if(g.mode===Ei.LINES)m=new uc(x,_);else if(g.mode===Ei.LINE_STRIP)m=new Gr(x,_);else if(g.mode===Ei.LINE_LOOP)m=new fc(x,_);else if(g.mode===Ei.POINTS)m=new Wr(x,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&cS(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),ls(m,r),g.extensions&&lo(s,m,g),t.assignFinalMaterial(m),u.push(m)}for(let d=0,p=u.length;d<p;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&lo(s,u[0],r),u[0];let f=new ri;r.extensions&&lo(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,p=u.length;d<p;d++)f.add(u[d]);return f})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Wt(lr.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new Qr(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),ls(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let f=new et;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new hc(a,l)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],p=s.samplers[d.sampler],x=d.target,g=x.node,m=s.parameters!==void 0?s.parameters[p.input]:p.input,_=s.parameters!==void 0?s.parameters[p.output]:p.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",_)),c.push(p),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],p=u[2],x=u[3],g=u[4],m=[];for(let y=0,v=f.length;y<v;y++){let S=f[y],w=d[y],A=p[y],T=x[y],b=g[y];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let M=i._createAnimationTracks(S,w,A,T,b);if(M)for(let I=0;I<M.length;I++)m.push(M[I])}let _=new Ic(r,void 0,m);return ls(_,s),_})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){let o=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(i.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,uS)});for(let d=0,p=u.length;d<p;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new Jo:c.length>1?h=new ri:c.length===1?h=c[0]:h=new Pt,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),ls(h,r),r.extensions&&lo(i,h,r),r.matrix!==void 0){let u=new et;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,r=new ri;i.name&&(r.name=s.createUniqueName(i.name)),ls(r,i),i.extensions&&lo(t,r,i);let o=i.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof Fn||f instanceof fn)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,i,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];hr[r.path]===hr.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(hr[r.path]){case hr.weights:c=is;break;case hr.rotation:c=ss;break;case hr.translation:case hr.scale:c=rs;break;default:switch(i.itemSize){case 1:c=is;break;case 2:case 3:default:c=rs;break}break}let h=s.interpolation!==void 0?rS[s.interpolation]:Ur,u=this._getArrayFromAccessor(i);for(let f=0,d=l.length;f<d;f++){let p=new c(l[f]+"."+hr[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),o.push(p)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=Mp(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let s=this instanceof ss?vp:gu;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function fS(n,e,t){let i=e.attributes,s=new oi;if(i.POSITION!==void 0){let a=t.json.accessors[i.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new D(l[0],l[1],l[2]),new D(c[0],c[1],c[2])),a.normalized){let h=Mp(pa[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new D,l=new D;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){let x=Mp(pa[f.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}n.boundingBox=s;let o=new Un;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=o}function Fg(n,e,t){let i=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){n.setAttribute(a,l)})}for(let o in i){let a=_p[o]||o.toLowerCase();a in n.attributes||s.push(r(i[o],a))}if(e.indices!==void 0&&!n.index){let o=t.getDependency("accessor",e.indices).then(function(a){n.setIndex(a)});s.push(o)}return bt.workingColorSpace!==An&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${bt.workingColorSpace}" not supported.`),ls(n,e),fS(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?aS(n,e.targets,t):n})}function kg(n){let e=new Map,t=new Map,i=n.clone();return Bg(n,i,function(s,r){e.set(r,s),t.set(s,r)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),i}function Bg(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)Bg(n.children[i],e.children[i],t)}var dS=(n,e,t,i,s,r,o,a,l=0)=>[n*e,t,i,n*s,r,o,n*a,n*l],zg=(...n)=>[-1,1].map(e=>dS(e,...n)),Sp=[["\u81EA\u7136\u5782\u624B"],["\u5355\u624B\u81F4\u610F"],["\u53CC\u624B\u4E3E\u8D77"],["\u88D9\u524D\u53E0\u624B",[[-.023,.932,.193,.89,-.39,.2,-.8,.35],[.036,.976,.204,-.93,-.37,.07,.84,-.27]],.044,-.035],["\u4FA7\u9996\u8046\u542C",[null,[.169,1.356,.111,.06,.98,-.19,.55,.11]],.03,-.128],["\u53CC\u624B\u6367\u5FC3",zg(.105,1.188,.198,-.93,.33,.04,.89,.11),.051,.03],["\u793C\u5BBE\u9080\u7EA6",[[-.055,1.056,.161,.92,.28,.05,-1.07,.12],[.362,1.106,.232,.74,.22,.64,1.16,1.27]],.087,.043],["\u53CC\u81C2\u8F7B\u5C55",zg(.383,.997,.115,.77,-.59,.16,.29,-.12),-.044,.043]],Os=Sp.map(([n])=>n);function Vg(n){let[,e,t=0,i=0]=Sp[n]||Sp[0];return e?{targets:e.map((r,o)=>{if(!r)return;let[a,l,c,h,u,f,d,p]=r,x=new D(h,u,f).normalize();return{goal:new D(a,l-.899,c),pole:d,aim:x,twist:p,fingers:new D(o?.025:-.025,-.094,.028).normalize()}}),nod:t,tilt:i}:void 0}function Hg(n){let e=["Head","ArmL","ArmR","SleeveL","SleeveR","HandL","HandR"].map(s=>({bone:n[s],start:new It,last:new It})),t,i=0;return(s,r)=>{if(t!==s&&t!=null){i=0;for(let a of e)a.start.copy(a.last)}r==null||t==null?i=1:i=Math.min(1,i+r/.46);let o=i*i*(3-2*i);for(let{bone:a,last:l,start:c}of e)i<1&&a.quaternion.slerp(c,1-o),l.copy(a.quaternion);t=s}}var pS=[["L",-.075,.114,.193,-1.18,.23,.35],["R",.075,.111,.211,-1.18,-.23,-.27]];function Gg(n){let e=new D,t=new D,i=new D,s=new D,r=new D,o=new D,a=n.Spine,l=new It,c=new It,h=new It,u=new It,f=pS.map(([g,m,_,y,v,S,w])=>{let A=n["Arm"+g],T=n["Sleeve"+g],b=n["Hand"+g],M=T.position.length(),I=b.position.length(),N=new D(m,_,y),z=new It().setFromEuler(new Wn(v,S,w,"YXZ"));return{arm:A,sleeve:T,hand:b,a:M,b:I,goal:N,palm:z}});function d(g,m,_,y,v,S,w){S.multiplyQuaternions(v,g.quaternion),r.copy(m).normalize().applyQuaternion(S),o.subVectors(y,_).normalize(),S.premultiply(u.setFromUnitVectors(r,o)),g.quaternion.slerp(h.copy(v).invert().multiply(S),w)}let p=Os.map((g,m)=>Vg(m)),x=new It;return(g,m)=>{let _=p[m];if(!(!g&&!_)){_&&(g=1,n.Head.rotation.x+=_.nod,n.Head.rotation.z+=_.tilt);for(let y=0;y<f.length;y++){let{arm:v,sleeve:S,hand:w,a:A,b:T}=f[y],b=_?_.targets[y]:f[y];if(!b)continue;let{goal:M}=b;e.copy(v.position).applyQuaternion(a.quaternion).add(a.position),i.subVectors(M,e);let I=Math.min(A+T,Math.max(.001,i.length()));i.normalize(),s.set(b.pole??.59*Math.sign(M.x),-1,0),s.addScaledVector(i,-s.dot(i)).normalize();let N=(A*A+I*I-T*T)/(2*I);t.copy(e).addScaledVector(i,N).addScaledVector(s,Math.sqrt(Math.max(0,A*A-N*N))),d(v,S.position,e,t,a.quaternion,l,g),d(S,w.position,t,M,l,c,g),_&&(r.copy(b.fingers).applyQuaternion(c),u.setFromUnitVectors(r,b.aim).multiply(c),u.premultiply(x.setFromAxisAngle(b.aim,b.twist))),w.quaternion.slerp(h.copy(c).invert().multiply(_?u:b.palm),g)}}}}function Wg(n){let e=n.geometry;if(e.hasAttribute("cuff"))return;let{skinIndex:t,position:i,surfaceKind:s}=e.attributes,r=new Uint8Array(i.count);if(n.name!=="Portrait"){let o=n.skeleton.bones.map(a=>/^(Sleeve|Hand)[LR]$/.test(a.name));for(let a=0;a<r.length;a++)!o[t.getX(a)]||s.getX(a)===1||i.getY(a)>.788&&(r[a]=1)}e.setAttribute("cuff",new wt(r,1))}var Xg=`
  if(cuff>0.5 && seated>0.0){
    float fold=seated*(1.-smoothstep(.802,.931,position.y));
    transformed.z-=fold*.047;
    transformed.x+=sign(position.x)*fold*.028;
    float x=abs(transformed.x);
    float inside=1.-smoothstep(.137,.17,x);
    float lap=.619-.17*(transformed.z-.188)+.009*(1.-smoothstep(.018,.06,x));
    float gap=transformed.y-lap;
    transformed.y+=inside*seated*(sqrt(gap*gap+.00009)-gap)*.5;
  }`;var{PI:xu,sin:Bs,cos:ks,sqrt:qg,abs:mS,min:jg,max:yu}=Math,ma=(n,e,t)=>{let i=jg(1,yu(0,(n-e)/(t-e)));return i*i*(3-2*i)},gS=new D(1,0,0),xS=(n,e)=>(n/(xu*2)+(e>0?.5:0))%1,ga=n=>1.49*n,Xc=n=>.08*n+.225*Bs(xu*n),Yg=n=>.41*Bs(ga(n))+.009*ks(ga(n))-.362*Bs(Xc(n))-.024*ks(Xc(n)),vu=n=>Yg(1)-Yg(n);function yS(n,e,t,i,s,r,o,a){let l=xS(t,e),c=.55-.092*s,h=yu(0,(l-c)/(1-c)),u=Bs(xu*h),f=l<=c?c-2*l:c*(2*ma(h,0,1)-1)-2*(1-c)*h*(1-h)*(1-2*h),d=r*i*f,p=ma(l,c-.165,c+.04)*(1-ma(h,.25,.92)),x=1-ma(l,0,.126)+ma(h,.7,1),g=i*a*((.25+.25*s)*p-.092*x),m=g>0?.149:-.044,_=i*(.064+.067*s)*u*u*(1.08+.38*ks(h*xu)),y=mS(o)*i*r*c*.88;return n.set(e*(.071+y)+o*d,.126*ks(g)+m*Bs(g)+_+.002*i,-.015+a*d+.126*Bs(g)+m*(1-ks(g))),g}function Kg(n){let e=n.Hips,t=["L","R"].map((h,u)=>{let f=n["Thigh"+h],d=n["Boot"+h],p=n["Foot"+h];return{thigh:f,shin:d,foot:p,side:u?1:-1,upper:d.position.clone().normalize(),lower:p.position.clone().normalize(),a:d.position.length(),b:p.position.length(),ankle:new D,hip:new D}}),i=new D,s=new D,r=new D,o=new D,a=new It,l=new It,c=new It;return(h,u,f,d,p,x,g)=>{let m=Bs(h),_=ks(h),y=.127+.41*ks(ga(g))-.009*Bs(ga(g))+.362*ks(Xc(g))-.024*Bs(Xc(g));e.position.set(-.022*m*u,y-u*(.051+.019*ks(2*h)+.013*f),0),e.rotation.set(0,-_*u*x*.076,.029*m*u);for(let v of t){let{thigh:S,shin:w,foot:A,side:T,a:b,b:M,hip:I,ankle:N}=v;if(S.rotation.set(-ga(g),0,T*(.016-.035*g)),w.rotation.set(ga(g)+Xc(g),0,T*.026*g),A.quaternion.identity(),g>0&&(A.quaternion.multiplyQuaternions(S.quaternion,w.quaternion).invert(),A.rotateY(T*.086*g)),u<1e-4)continue;v.roll=yS(N,T,h,u,f,d,p,x),I.copy(S.position).applyQuaternion(e.quaternion);let z=N.x-I.x-e.position.x,V=N.z-I.z,H=N.y-I.y+qg(yu(.1,(b+M-.001)**2-z*z-V*V));e.position.y=jg(e.position.y,H)}if(!(u<1e-4))for(let{thigh:v,shin:S,foot:w,side:A,a:T,b,hip:M,ankle:I,upper:N,lower:z,roll:V}of t){i.copy(I).sub(M).sub(e.position);let H=i.length();i.normalize(),s.set(A*.052+p*.2,0,1),s.addScaledVector(i,-s.dot(i)).normalize();let U=(T*T+H*H-b*b)/(2*H);r.copy(i).multiplyScalar(U).addScaledVector(s,qg(yu(0,T*T-U*U))),o.copy(i).multiplyScalar(H).sub(r),a.setFromUnitVectors(N,r.normalize()),l.setFromUnitVectors(z,o.normalize());let W=ma(u,0,.34);v.quaternion.slerp(c.copy(e.quaternion).invert().multiply(a),W),S.quaternion.slerp(c.copy(a).invert().multiply(l),W),w.quaternion.slerp(c.setFromAxisAngle(gS,V).premultiply(l.invert()),W)}}}var qc=n=>n*1.95-.131,Zg=`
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
`,Jg=`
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
`;var vS=`
  varying vec3 vBody;
  uniform float metal,coatHeight,rubber,variant,clock,wet,surface;
  uniform vec3 probe;
  uniform vec4 rinse;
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
`,_S=`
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
`,MS=`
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
  if(rinse.z>0.){
    float depth=rinse.x-level;
    float below=smoothstep(-.022,.025,depth);
    vec2 p=vec2(vBody.x+.36*vBody.z,level)*13.;
    float lace=sin(p.x+.68*sin(p.y+clock*.92))+sin(p.y*1.78-.97*clock+sin(p.x+clock*.7))+.46*sin(2.4*p.x-p.y+clock);
    float caustic=pow(max(0.,1.-abs(lace)*2.),3.);
    float crest=exp(-52.*abs(depth+.008*wave));
    float spray=rinse.w*exp(-9.*abs(level-rinse.y+.15));
    outgoingLight*=mix(vec3(1.),vec3(.76,.97,1.12),below);
    outgoingLight+=vec3(.23,.81,1.)*rinse.z*(.28*crest+.29*spray+below*(.125*caustic+.036)+.17*pow(1.-angle,3.));
  }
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
`;function $g(n,e){Object.assign(n.uniforms,e),n.vertexShader=`attribute float cuff; uniform float seated; attribute float surfaceKind; varying vec4 vRest; varying vec3 vBody,vCastNormal; uniform float floorY;
`+n.vertexShader.replace("#include <skinnormal_vertex>",`#include <skinnormal_vertex>
`+Zg).replace("#include <project_vertex>",Xg+`
#include <project_vertex>
      vRest=vec4(position,surfaceKind);
      vBody=transformed;
      vBody.y=(modelMatrix*vec4(transformed,1.)).y-floorY;`),n.fragmentShader=vS+n.fragmentShader.replace("#include <common>",`#include <common>
`+Jg).replace("#include <color_fragment>",_S).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
      roughnessFactor=mix(roughnessFactor,.39-.12*fresh-.09*bead,coat);
      roughnessFactor=mix(roughnessFactor,.153+.051*(1.-relief),steel);
      roughnessFactor=mix(roughnessFactor,.193+.027*relief-.08*wet,dip);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor=.97*steel;`).replace("#include <opaque_fragment>",MS)}var wp=n=>(n=Math.min(1,Math.max(0,n)),n*n*(3-2*n));function Qg(n){return wp(n/.092)*(1-wp((n-.151)/.177))}function e1(n=Math.random){let e=0,t=1/0,i=!1,s=1,r=0;return(o,a,l)=>{(a<t||a-t>.6)&&(e=a+1.35+n()*1.55,i=!1),t=a;let c=(a-e)*s;c>.35&&(i=!i&&n()<.16,e=a+(i?.095+n()*.08:2.05+n()*4.1),s=i?1.21:.94+n()*.2,r=(n()-.5)*.018);let h=1-wp(l);return o.set(h*Qg(c),h*Qg(c-r))}}function t1(n,e,t){let i=n.attributes.position,s=new wt(new Float32Array(i.count*4),4),r=new wt(new Float32Array(i.count*2),2);for(let{rim:o,spans:a,lids:l}of e){let f=function(d,p,x){for(let g=d;g<d+p;g++){let m=Math.abs(i.getX(g)),_=i.getY(g),y=1;for(;y<o.length-1&&m>o[y][0];)y++;let v=o[y-1],S=o[y],w=Math.min(1,Math.max(0,(m-v[0])/Math.max(1e-6,S[0]-v[0]))),A=v[1]+w*(S[1]-v[1]),T=v[2]+w*(S[2]-v[2]),b=Math.min(1,Math.max(0,(m-c)/h)),M=o[0][1]-u*(1.78*b*(1-b)+.075*b);if(x==="iris"||x==="white"){x==="white"&&(t[3*g+2]=2);let z=65e-5;s.setXYZW(g,A-_+z,_-T+z,A-M+z+.001,M-T+z+5e-4);continue}let I=M+(_-A-.0023)*.56;x==="brow"?I=_-94e-5:x==="crease"?I=_-.0034*4*b*(1-b):x==="lower"?I=M+(_-T)*.75:x==="corner"?I=M+(_-(A+T)*.5)*.26:x==="wing"&&(I=M+(_-A-.003)*.45-9e-4);let N=I-_;x==="brow"?r.setXY(g,1,b*2-1):x!=="crease"&&r.setXY(g,-1,b*(1-b)*4),s.setXYZW(g,N,-Math.min(.00165,Math.abs(N)*.056),0,0)}},c=o[0][0],h=o.at(-1)[0]-c,u=Math.max(...o.map(d=>d[1]-d[2]));for(let[d,p]of a)f(d,p,"iris");for(let d of l)f(...d)}n.setAttribute("lidData",s),n.setAttribute("features",r)}var n1=`
  vIris=irisLocal;
  float amount=position.x<0.?blink.x:blink.y;
  vLid=vec3(lidData.xy-amount*lidData.zw,amount);
  if(irisLocal.z<.5) transformed.yz+=amount*lidData.xy;
`,i1=`
  if(vIris.z>.5 && vLid.z>.001){
    if(vLid.z>.987 || min(vLid.x,vLid.y)<0.) discard;
    outgoingLight*=1.-.22*(1.-smoothstep(0.,.0045,vLid.x))*smoothstep(0.,.24,vLid.z);
  }
`;var Tp=[["\u81EA\u7136\u795E\u60C5",[0,0,0,0],[0,0,0,0],[0,0],0],["\u6E29\u67D4\u5FAE\u7B11",[.015,0,.0046,.26],[0,.002,.001,0],[.15,.15],0],["\u4FCF\u76AE\u7728\u773C",[.016,-.0012,.0058,.37],[0,.003,.001,.0055],[1,.03],0],["\u5F2F\u7738\u751C\u7B11",[.017,0,.006,.58],[0,.003,.002,.019],[1,1],0],["\u542B\u7F9E\u5782\u7738",[.009,0,.0018,.76],[-.003,.002,-.005,0],[.41,.41],-.002],["\u4FA7\u76EE\u6D45\u7B11",[.014,.0019,.003,.16],[5e-4,.003,.001,0],[.04,.16],.0044],["\u8BA4\u771F\u51DD\u89C6",[.013,0,-.002,.04],[-.001,-.004,.006,0],[.22,.22],0],["\u5B89\u9759\u5408\u773C",[.011,0,.001,.12],[0,0,-.001,.0015],[1,1],0]],xa=Tp.map(n=>n[0]),Yc=n=>(n=Math.max(0,Math.min(1,n)),n*n*n*(n*(n*6-15)+10));function s1(n){let e=new ct(0,0,0,0),t=new ct(0,0,0,0),i=[0,0];n.mouth={value:e},n.expression={value:t},n.lipOrigin={value:new D},n.glance={value:0};let s=-1,r=1,o=0,a=new ct,l=new ct,c=[0,0],h=new ct,u=new ct;return(f,d)=>{let[,p,x,g,m]=Tp[f]||Tp[0];f!==s&&(r=s<0?1:0,s=f,a.copy(e),l.copy(t),o=n.glance.value,c[0]=i[0],c[1]=i[1],h.fromArray(p),u.fromArray(x)),r=d==null?1:Math.min(1,r+d),n.glance.value=o+(m-o)*Yc(r/.315),t.lerpVectors(l,u,Yc(r/.405)),e.lerpVectors(a,h,Yc((r-.046)/.46)),e.w=a.w+(h.w-a.w)*Yc(r/.58);let _=n.blink.value;for(let y=0;y<2;y++){let v=g[y]>c[y],S=Yc((r-.016*y)/(v?.295:.42));i[y]=c[y]+S*(g[y]-c[y]),_.setComponent(y,1-(1-_.getComponent(y))*(1-i[y]))}}}var Ap=`uniform vec3 lipOrigin; uniform vec4 expression,mouth; uniform float glance;
`,r1=`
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
`,o1=`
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
`;var bS=new mu,hs=n=>Math.min(1,Math.max(0,n)),ya=(n,e,t)=>hs((n-e)/(t-e)),E=(n,e,t)=>{let i=ya(n,e,t);return i*i*(3-2*i)},jc=n=>Uint8Array.from(atob(n),e=>e.charCodeAt(0)).buffer;async function Ep(n){return(await bS.parseAsync(jc(n),"")).scene}function a1(n=Math.random){let e=!1,t=2.5+n()*2.5,i=0,s=1.6;return r=>{i+=r,i>=t+s&&(i-=t+s,e=!e,t=e?2+n()*2.5:3+n()*4);let o=E(i,t,t+s);return e?1-o:o}}function SS(n){let e=n.geometry,t=n.userData.eyeMap;if(!e.hasAttribute("irisLocal")){let s=e.attributes.position,r=new Float32Array(s.count*3);for(let{center:o,radius:a,spans:l}of t)for(let[c,h]of l)for(let u=c;u<c+h;u++)r[3*u]=(s.getX(u)-o[0])/a[0],r[3*u+1]=(s.getY(u)-o[1])/a[1],r[3*u+2]=1;t1(e,t,r),e.setAttribute("irisLocal",new wt(r,3))}let i=new D;for(let s of t)i.addScaledVector(new D().fromArray(s.center),.5);return i}var wS=`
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
`;function _u(n,e=0){let t=kg(n),i={},s={seated:{value:0},metal:{value:0},coatHeight:{value:qc(0)},rubber:{value:0},floorY:{value:0},variant:{value:e},imprint:{value:0},clock:{value:0},wet:{value:0},surface:{value:-1},fresh:{value:0},blink:{value:new _e},probe:{value:new D},rinse:{value:new ct}},r=s1(s),o=new sn({vertexColors:!0,side:Kt,roughness:.46,envMapIntensity:.46});o.onBeforeCompile=g=>$g(g,s);let a=o.clone(),l=o.clone();a.onBeforeCompile=g=>{o.onBeforeCompile(g),g.vertexShader=Ap+`attribute vec2 features; attribute vec3 irisLocal; attribute vec4 lidData; uniform vec2 blink; varying vec3 vIris,vLid;
`+g.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+n1+r1),g.fragmentShader=Ap+`uniform float imprint; varying vec3 vIris,vLid;
`+g.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+o1).replace("#include <opaque_fragment>",wS+i1+`
#include <opaque_fragment>`)},Object.assign(l,{onBeforeCompile:o.onBeforeCompile,transparent:!0,opacity:.41,depthWrite:!1}),t.traverse(g=>{if(i[g.name]=g,!!g.isMesh){if(g.material=g.name==="Silk"?l:g.name==="Portrait"?a:o,g.frustumCulled=!1,!g.geometry.hasAttribute("surfaceKind")){let m=new Uint8Array(g.geometry.attributes.position.count);for(let[_,y,v]of g.userData.regions)m.fill(v,_,_+y);g.geometry.setAttribute("surfaceKind",new wt(m,1))}Wg(g)}});let c=SS(i.Portrait);s.lipOrigin.value.fromArray(i.Portrait.userData.lipAnchor);let h=c.clone().sub(i.Head.getWorldPosition(new D)),u=Kg(i),f=e1(),d=Gg(i),p=i.Spine.position.y;function x(g,{phase:m=0,inhale:_=0,walk:y=0,jog:v=0,stepLength:S=.543,lateral:w=0,forward:A=1,sit:T=0,freeze:b=0,wind:M=0,gesture:I=0,look:N=0,pitch:z=0,metal:V=0,gloss:H=0,rubber:U=0,wet:W=0,surface:B=-1,fresh:Z=0,inspection:q=null}={}){q?s.probe.value.set(q.height-t.position.y,q.energy,q.pass):s.probe.value.y=0;let{sin:ee,cos:be}=Math,ge=1-b;s.metal.value=V,s.coatHeight.value=qc(H),s.rubber.value=U,s.floorY.value=t.position.y,s.clock.value=g,s.wet.value=W,s.surface.value=B,s.fresh.value=Z,f(s.blink.value,g,b),_&&s.blink.value.multiplyScalar(1-.61*_).addScalar(.61*_),i.Spine.position.y=p+.011*_,u(m,y,v,S,w,A,T),i.Skirt.rotation.set(-1.26*T-y*(.144+.036*be(m*2-.62)),-.035*y*ee(m-.62),-.046*y*ee(m-.29)),i.Skirt.scale.y=1+.52*T;let pe=y*(.054+.11*v)*A+.316*ee(Math.PI*T)+.038*T;i.Spine.rotation.set(-.038*T+.016*ee(g*2)*ge+pe-.032*_,-i.Hips.rotation.y*1.77,.012*ee(g)*ge-.048*y*ee(m-.18)-w*.056*y),i.Head.rotation.set(z-.027+.033*ee(g*1.54)*ge-pe*.75-.063*_,N+.029*ee(g*.81)*ge+i.Hips.rotation.y*.58,ge*ee(g*.83)*.038+y*(.017*ee(m)+w*.044));for(let[$,J]of[["L",-1],["R",1]]){let he=-be(m-.18)*J*y*A,ue=I===1&&J===1||I===2?1:0;i["Arm"+$].rotation.set(he*(.294+.111*v)-.29*T-.89*ue,.04*J,J*(.002+ue*.25+.018*ge*ee(g*1.3)+.08*T+.058*y)+.078*w*y*be(m)),i["Sleeve"+$].rotation.set(-.07-T*.83-.93*ue-y*(.102+.26*v)+he*.104,J*-.1,-J*(T*.42+.17*ue)),i["Hand"+$].rotation.set(ue*.56-.08*ee(g*2)*ge-.053*J*y*be(m-.36),0,0),i["Train"+$].rotation.set(.16*y+.026*ee(g*1.67)*ge+.043*y*be(m*2-.8),0,.048*y*ee(m-.88)),i["Hair"+$].rotation.set(.023+y*.101*A+ee(2*m-.5)*y*.027,M*.22+.031*ee(g*1.6)*ge,.026*ee(1.2*g)*ge+M*(.45+.09*ee(g*6))+y*(.052*ee(m-.65)-w*.09))}let Ee=E(T,.14,1);d(Ee,I),s.seated.value=E(T,.74,1)}return{model:t,pose:x,joint:i,fx:s,eyeOffset:h,expression:r}}var Kc=new D;function Ri(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Kc.copy(e),Kc[i]=0,Kc.normalize();let c=.5*o/(o+a),h=1-Kc.angleTo(n)/l;return Math.sign(Kc[t])===1?h*c:a/(o+a)+c+c*(1-h)}var Mu=class n extends Ti{constructor(e=1,t=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new D,c=new D,h=new D(e,t,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=u.length/6,x=new D,g=.5/o;for(let m=0,_=0;m<u.length;m+=3,_+=2)switch(l.fromArray(u,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[m+0]=h.x*Math.sign(l.x)+c.x*r,u[m+1]=h.y*Math.sign(l.y)+c.y*r,u[m+2]=h.z*Math.sign(l.z)+c.z*r,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/p)){case 0:x.set(1,0,0),d[_+0]=Ri(x,c,"z","y",r,i),d[_+1]=1-Ri(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),d[_+0]=1-Ri(x,c,"z","y",r,i),d[_+1]=1-Ri(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),d[_+0]=1-Ri(x,c,"x","z",r,e),d[_+1]=Ri(x,c,"z","x",r,i);break;case 3:x.set(0,-1,0),d[_+0]=1-Ri(x,c,"x","z",r,e),d[_+1]=1-Ri(x,c,"z","x",r,i);break;case 4:x.set(0,0,1),d[_+0]=1-Ri(x,c,"x","y",r,e),d[_+1]=1-Ri(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),d[_+0]=Ri(x,c,"x","y",r,e),d[_+1]=1-Ri(x,c,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var bu=class extends Rs{constructor(){super();let e=new Ti;e.deleteAttribute("uv");let t=new sn({side:En}),i=new sn,s=new Gi(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new ht(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Hi(e,i,6),a=new Pt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new ht(e,va(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new ht(e,va(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new ht(e,va(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new ht(e,va(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let f=new ht(e,va(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new ht(e,va(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function va(n){return new Rc({color:0,emissive:16777215,emissiveIntensity:n})}var Ge=1055014,ot=2701385,vt=3558757,ln=9019829,qt=13227746,ut=13737577,Ci=7403518,ui=16745391,us=527896,ae=Math.PI,_a=new Map,Rp=new Map,Zc=(n,e)=>(Rp.has(n)||Rp.set(n,e()),Rp.get(n));function Dt(n,e=.37,t=.43){if(n?.isMaterial)return n;let i=[n,e,t].join();return _a.has(i)||_a.set(i,new sn({color:n,roughness:t,metalness:e})),_a.get(i)}var Qt=n=>new St({color:n}),je=Qt(Ci),at=Qt(ui),vn=Qt(15793407),Cn=Qt(16756848),zs=Qt(8454076);function ho(n,e=.19){return new sn({color:n,transparent:!0,opacity:e,roughness:.19,metalness:.25,depthWrite:!1,side:Kt})}function zt(n,e,t=0,i=0,s=0,r=0){return n.add(e),e.position.set(t,i,s),e.rotation.y=r,e}var j=(...n)=>zt(n[0],new ri,...n.slice(1));function Ii(n,e,t,i,s,r,o=0){return zt(n,new ht(e,Dt(t)),i,s,r,o)}function L(n,e,t,i,s,r,o,a,l=0,c=0){let h=Ii(n,l?Zc([s,r,o,l].join(),()=>new Mu(s,r,o,1,l)):Zc("unit",()=>new Ti),a,e,t,i,c);return l||h.scale.set(s,r,o),h}function we(n,e,t,i,s,r,o,a=28){let l=Ii(n,Zc("c"+a,()=>new rr(1,1,1,a)),o,e,t,i);return l.scale.set(s,r,s),l}function Je(n,e,t,i,s,r,o,a=!1){let l=Ii(n,Zc("r"+s+"/"+r,()=>new Kr(s,r,8,64)),o,e,t,i);return a&&(l.rotation.x=-ae*.5),l}function kt(n,e,t,i,s,r,o,a=0){let l=Ii(n,Zc("sheet",()=>new On(1,1)),o,e,t,i,a);return l.scale.set(s,r,1),l}function en(n,e,t,i,s,r=3,o=4){return zt(n,new Gi(s,r,o,1.65),e,t,i)}function hn(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let s=new Xr(i);return s.colorSpace=Ht,s.anisotropy=4,s}function _n(n,e=!1){return new St({map:n,transparent:e,depthWrite:!e,side:Kt})}function TS(n,e="",t="#c7ffff",i="#122738",s=62){let r=n+e+t+i+s;if(!_a.has(r)){let o=hn(768,176,(l,c,h)=>{i&&(l.fillStyle=i,l.fillRect(0,0,c,h)),l.fillStyle=t,l.textAlign="center",l.textBaseline="middle",l.font="bold "+s+'px "Microsoft YaHei",sans-serif',l.fillText(n,c/2,e?64:89,c-25),e&&(l.font="bold 29px Consolas, monospace",l.fillText(e,c/2,132,c-22))}),a=_n(o,!i);a.side=yn,_a.set(r,a)}return _a.get(r)}var Xt=(n,e,t,i,s,r,o="",a,l,c)=>kt(n,e,t,i,s,s*176/768,TS(r,o,a,l,c)),Cp=hn(128,128,n=>{let e=n.createRadialGradient(64,64,0,64,64,64);for(let[t,i]of[[0,1],[.14,.76],[.39,.27],[.7,.07],[1,0]])e.addColorStop(t,"rgba(255,255,255,"+i+")");n.fillStyle=e,n.fillRect(0,0,128,128)});function Et(n,e,t,i,s,r,o,a){let l=zt(n,new lc(new Zo({map:Cp,color:s,transparent:!0,opacity:a,depthWrite:!1,blending:dn})),e,t,i);return l.scale.set(r,o,1),l}function fs(n,e,t,i,s=1.35,r=.78){let o=kt(n,e,t,i,s,r,new St({map:Cp,transparent:!0,color:459796,opacity:.88,depthWrite:!1}));return o.rotation.x=-ae/2,o}function c1(n,e,t=!0){let i=new fa(n),s=new bu;e.environment=i.fromScene(s,.045).texture,e.environmentIntensity=.8,i.dispose(),s.dispose(),e.add(new Lc(14806271,9867437,.88));let r=zt(e,new or(16773606,1.52),-2.6,4.2,t?3.4:-3.4),o=zt(e,new or(9166591,1.52),3,2,-4);return{key:r,rim:o}}function ft(n){n.updateWorldMatrix(!0,!0);let e=n.matrixWorld.clone().invert(),t=new Map;n.traverse(i=>{if(!i.isMesh||i.material.transparent)return;let s=i.geometry.uuid+i.material.uuid;t.has(s)||t.set(s,[]),t.get(s).push(i)});for(let i of t.values()){if(i.length<3)continue;let s=i[0],r=new Hi(s.geometry,s.material,i.length);i.forEach((o,a)=>{r.setMatrixAt(a,new et().multiplyMatrices(e,o.matrixWorld)),o.removeFromParent()}),n.add(r)}}var Xi=_n(hn(512,64,n=>{n.fillStyle="#19232c",n.fillRect(0,0,512,64),n.fillStyle="#e59c40",n.transform(1,0,-.7,1,0,0);for(let e=0;e<600;e+=64)n.fillRect(e,0,31,64)})),He=Dt(7832720,.8,.26);function Ma(n,e,t,i,s,r){L(n,0,-.135,i,e,.24,t,Ge);for(let o=-e/2+s/2;o<e/2;o+=s)for(let a=-t/2+s/2;a<t/2;a+=s)L(n,o,-.048,a+i,s-.01,.096,s-.01,r)}function Pi(n,e,t,i,s){let r=new Lt,o=new Float32Array(e*3);for(let a=0;a<o.length;a++)o[a]=(Math.random()-.5)*t[a%3];return r.setAttribute("position",new wt(o,3)),zt(n,new Wr(r,new sr({map:Cp,color:i,size:s,transparent:!0,opacity:.65,depthWrite:!1,blending:dn})))}var rn=80,Bn=154,ur=1.5,wu=n=>n>=46&&n<180,po=(n,e)=>n===55?E(e,0,ur):n>55?1-E(n,55.08,58.1):0,ba=(n,e=!1)=>E(n,6.15,8.43)*(e?1:1-E(n,66.18,68.55)),Tu=n=>E(n,64,64.38)*(1-E(n,65.89,66.27)),Sa=66.82,Ip=n=>!!n&&n.sec>=26.5&&n.sec<=64;function Jc(n){return n?.step===3?"oathDistance":n?.step===2&&n.mode!=="retry"&&n.mode!=="wash"?"testDistance":"distance"}var $c={distance:.1,testDistance:.25,oathDistance:.5};function Qc(n){let e=Jc(n);return n?.[e]??$c[e]}var Au=n=>!!n&&(n.mode==="align"||n.mode==="fit");function Eu(n){return .48*E(n,46,50)+.52*E(n,56,61)-.62*E(n,68,79)+.16*E(n,121,130)-.38*E(n,141,148)-.16*E(n,166,176)}var Pp=[[28,-.69,.079],[30,.72,.105],[32,-.47,.058],[34.2,.76,.09],[37,-.74,.089],[39.6,.48,.071],[42.8,.76,.099],[44.7,-.55,.066],[47.57,.72,.103],[50.81,-.61,.083],[53.42,.64,.084],[56.5,-.64,.105],[60.57,.64,.084],[63,-.54,.078]],Yn=[["cvQ1",["\u4ECD\u8981\u81EA\u5DF1\u79FB\u52A8","\u4FDD\u6301\u6446\u597D\u7684\u59FF\u52BF","\u60F3\u6362\u4E2A\u59FF\u52BF"],1],["cvQ2",["\u62D2\u7EDD\u8C03\u6574","\u53EA\u63A5\u53D7\u81EA\u5DF1\u8C03\u6574","\u63A5\u53D7\u8C03\u6574\u4E0E\u5C55\u793A"],2],["cvQ3",["\u613F\u610F\u88AB\u6536\u85CF","\u4ECD\u8981\u72EC\u7ACB\u884C\u52A8","\u62D2\u7EDD\u88AB\u5E26\u8D70"],0]];function ds(n){let e=Yn[n.slot][2];return n.mistakes>=2?[e]:[0,1,2].filter(t=>t===e||!(n.rejectedMask&1<<t))}var AS={answer:["\u56DE\u7B54\u95EE\u9898","\u5728\u76EE\u955C\u5185\u9009\u62E9\u7B54\u6848"],confirm:["\u786E\u8BA4\u590D\u8FF0","\u9010\u53E5\u786E\u8BA4\u5BA3\u8A93\u8BCD"],gear:["\u88C5\u5907\u9009\u62E9","\u9009\u62E9\u76EE\u955C\u4F69\u6234\u65B9\u5F0F"]},qi=[];function Yt(n,e,t="",i=0,s=0){qi.push({at:n,mode:e,voice:t,slot:i,seconds:s})}Yt(0,"arrival","v23");Yt(6,"align","",0,.6);Yt(6.48,"fit","",0,2.57);Yt(8.5,"pulse","",0,6);Yt(14.5,"lock","cvLock",0,6);Yt(20.5,"release","",0,4);Yt(24.5,"into","cvInto",0,2);var l1=["cvWash1","cvWash2","cvMeter1","cvWash3","cvWash4","cvMeter2","cvWash5"];l1.forEach((n,e)=>Yt(26.5+e,"wash",n));Yt(33.5,"test","cvTest");Yn.forEach(([n],e)=>{let t=36+e*5;Yt(t-1.25,"ask","cvAsk",e),Yt(t-1,"question",n,e),Yt(t,"answer","",e);for(let[i,s]of Array.from(e===2?"abcd":"abc").entries())Yt(t+.01+i,"reply","cvR"+(e+1)+s,e)});Yt(50,"pass","cvPass");Yt(51,"pass","cvGood");Yt(52,"oath","cvRepeat");for(let n=0;n<3;n++)Yt(53+n*2,"lead","cvLead"+(n+1),n),Yt(54+n*2,"confirm","",n),Yt(54.01+n*2,"speak","cvOath"+(n+1),n);Yt(60,"written","cvWritten",2);var ES=qi.length;Yt(60.4,"implant","cvChip",2,6.4);var Lp=n=>n?.mode==="implant"?Math.min(1,Math.max(0,(n.sec-60.4)/.4)):0;for(let n=1;n<=4;n++)Yt(60+n*.8,"end","cvEnd"+n);Yt(64,"gear");Yt(64.01,"exit","",0,9.99);Yt(74,"done");function Dp(n){let e=["cvWash3","cvWash4","cvWash5"][n.slot],t=n.errors===1?["cvMeter1",e,"cvMeter2"]:n.errors===2?["cvWash1","cvMeter1",e,"cvMeter2",e==="cvWash5"?"cvWash3":"cvWash5"]:l1;return[["reject","cvR"+(n.slot+1)+"x"+n.wrong],["regret","cvRegret"+(n.slot+1)],["retry","cvRetry"],...t.map(i=>["wash",i]),["ask","cvAsk"],["question",Yn[n.slot][0]]]}function Np(n){if(n.mode!=="answer"||n.age<5||n.age>22)return;let e=n.age>=15.5;if(!(!e&&n.age>=12))return{id:"cvHint"+(n.slot+1)+(e?"b":"a"),age:n.age-(e?15.5:5)}}function Ru(n){return n.mode!=="wash"||!n.span?0:(n.retry?Dp(n)[n.retry]?.[0]==="ask":qi[n.node+1].mode==="test")?1-E(n.span-n.age,0,Math.min(n.span*.62,1.42)):0}function h1(n,e){let t=Np(n);t&&t.age<e.bank.voices[t.id].duration&&e.cue(t.id,1,t.age)}var RS=n=>n<=6?0:n<33.5?1:n<52?2:n<60?3:n<=64?4:5,ji=n=>n?.mode==="gear",Yi=n=>!!n&&n.sec>=8.5&&n.sec<26.5,fi=n=>!!n&&n.sec>=8.5&&n.sec<=64;function Vs(n){let e=AS[n.mode];return e?[n.sec,...e]:null}function Up(n){return n.mode==="implant"?"\u8111\u5185\u63A7\u5236\u82AF\u7247\u690D\u5165":Yi(n)?"\u89C6\u89C9\u9501\u5B9A":n.mode==="reject"?"\u539F\u4EBA\u683C\u56DE\u590D":n.mode==="regret"?"\u56DE\u590D\u5224\u5B9A":n.retry?"\u5F3A\u5316\u6E05\u6D17":n.written&&!ji(n)&&n.step===4?"\u4EBA\u5076\u6A21\u5F0F\u5199\u5165":["\u76EE\u955C\u63A5\u9A73",n.mode==="fit"?"\u76EE\u955C\u63A5\u9A73":"\u6F5C\u5728\u53CD\u6297\u6E05\u6D17","\u539F\u4EBA\u683C\u6D4B\u8BD5","\u786E\u8BA4\u4E0E\u5BA3\u8A93","\u88C5\u5907\u9009\u62E9",n.keepVisor?"\u7EE7\u7EED\u4F69\u6234":"\u5378\u4E0B\u76EE\u955C"][n.step]}function Su(n,e){let{at:t,mode:i,slot:s,voice:r}=qi[e];r==="cvWash1"&&(n.washStart=n.driftStart=n.motion),Object.assign(n,{node:e,mode:i,slot:s,voice:r,sec:t,age:0,choice:0,step:RS(t),retry:0,matched:t>=50?3:t>=34.75?s:0,locked:t>=60?3:t>=53?s:0,written:t>=60}),i==="answer"&&(n.choice=ds(n)[0])}function uo(n=0){let e={version:4,motion:0,nudge:0,washStart:0,mistakes:0,driftStart:0,...$c},t=qi.findLastIndex(s=>s.at<=n);Su(e,Math.max(0,t));let i=qi[e.node];return!Vs(e)&&i.mode!=="done"&&(e.sec=n,e.offset=(n-i.at)/(qi[e.node+1].at-i.at)),e}function u1(n){for(let[s,r]of Object.entries($c))n[s]=Number.isFinite(n[s])?Math.max(0,Math.min(1,n[s])):r;if(n.driftStart??=n.washStart||0,n.retry&&!n.errors&&(n={...n,errors:1,retry:[0,3,5,7,8][n.retry]}),n.mistakes??=n.errors||0,n.errors&&Number.isInteger(n.wrong)&&(n.rejectedMask??=1<<n.wrong),n.mode==="answer"&&!ds(n).includes(n.choice)&&(n.choice=ds(n)[0]),n.version===4)return n;if(n.version===3||n.version===2){if(n.mode==="mount"||n.mode==="fit")return uo(n.sec);let s=n.node>=ES?n.node+1:n.node,r=n.mode==="written"?60+(n.sec-60)*.5:n.sec;return{...n,version:4,node:s,sec:r}}let e=n.sec,t=e<=8.5||e>=64?e:n.step===4?64:n.step===3?52:n.step===2&&e>=36?36+Math.min(2,n.matched||0)*5:e>=20?26.5:8.5,i=uo(t);return i.keepVisor=!!n.keepVisor,ji(i)&&(i.choice=n.choice===1?1:0),i}function fo(n,e,t=1){if(n.mode==="answer"){h1(n,e);return}let i=qi[n.node].seconds,s=e.bank.voices[n.voice]?.duration||0,r=e.bank.voices[n.voice]?.who==="C",o=i?Math.max(1,s/(i-.09)):n.age>0&&n.rate?n.rate:Math.min(t,r?1.08:1.16);n.rate=o,n.span=i||s/o+(r?.54:.22),n.offset&&(n.age=n.span*n.offset),n.voice&&n.age*o<s&&e.cue(n.voice,o,n.age*o),n.offset=0}function el(n){Yi(n)&&!n.nudge&&(n.nudge=.56)}function f1(n,e){if(n.mode==="answer"){let t=ds(n);n.choice=t[(t.indexOf(n.choice)+e+t.length)%t.length]}ji(n)&&(n.choice=(n.choice+e+2)%2)}function d1(n,e,t,i=1){if(!Vs(n))return!1;let s=t??n.choice;if(ji(n)){if(s!==0&&s!==1)return!1;n.keepVisor=s===0,e.play("button",.45)}else if(n.mode==="answer"){if(!ds(n).includes(s))return!1;if(s!==Yn[n.slot][2]){n.mistakes=(n.mistakes||0)+1,n.errors=n.mistakes,n.mistakes===1&&(n.firstMiss=[n.slot,s]),n.wrong=s,n.rejectedMask=(n.rejectedMask||0)|1<<s;let[r,o]=Dp(n)[0];return Object.assign(n,{retry:1,mode:r,voice:o,age:0}),e.play("button",.31,.72),fo(n,e,i),!0}n.errors=0,n.rejectedMask=0,delete n.wrong,e.play("bell",.48,.92+n.slot*.14)}else e.play("button",.52);return Su(n,n.node+1),fo(n,e,i),!0}function Fp(n,e,t){if(n.retry){let i=Dp(n)[n.retry];if(i){let[s,r]=i;Object.assign(n,{mode:s,voice:r,age:0,retry:n.retry+1}),s==="retry"?(n.washStart=n.motion,e.play("sweep",.37,.86+n.errors*.08)):s==="wash"&&(e.play("probe",.14+.04*n.errors,.82+.07*n.retry,n.retry%2?.56:-.56),n.errors===2&&n.retry===7&&e.play("stars",.32,.85))}else Su(n,n.node)}else n.mode==="speak"&&e.play("latch",.45,1+n.slot*.11),n.mode==="reply"&&qi[n.node+1].mode!=="reply"&&e.play("bell",.32,1.2),Su(n,n.node+1),n.mode==="written"&&e.play("power",.53),n.mode==="implant"&&e.play("equip",.32,.86);fo(n,e,t)}function Op(n,e,t,i){if(n.nudge=Math.max(0,n.nudge-e),n.motion+=e,n.retry&&(n.mode==="retry"||n.mode==="wash")&&(n.extraTurn=(n.extraTurn||0)+e*(.2+.09*n.errors)),n.mode==="answer"){let o=n.age;n.age+=e,(o<5&&n.age>=5||o<15.5&&n.age>=15.5)&&h1(n,i);return}if(Vs(n)||n.mode==="done")return;n.span||fo(n,i,t),n.age+=e;let s=n.sec;if(n.errors===2&&(n.mode==="retry"||n.mode==="wash")){let o=n.mode==="retry"?[[.17,"magnet",.24,.87,-.82],[.29,"magnet",.24,1.1,.82]]:n.retry===8?[[.19,"sweep",.25,.86],[.45,"latch",.28,1.08],[.48,"bell",.26,1.21]]:[];for(let[a,l,c,h,u]of o)n.age-e<a*n.span&&n.age>=a*n.span&&i.play(l,c,h,u)}let r=n.age+1e-7>=n.span&&(Yi(n)||!n.voice||i.remaining(n.voice)<=0||n.age>n.span+1.5);if(!n.retry){let o=qi[n.node].at,a=qi[n.node+1].at;if(n.sec=o+(a-o)*Math.min(.99999,n.age/n.span),n.mode==="written")for(let[l,c,h,u,f]of[[.18,"pearl",.19,.91,-.32],[.25,"pearl",.17,1.06,0],[.32,"pearl",.18,1.23,.32],[.54,"sweep",.18,.88,0],[.84,"magnet",.25,1.16,0]])n.age-e<l*n.span&&n.age>=l*n.span&&i.play(c,h,u,f);if(n.mode==="implant")for(let[l,c,h]of[[60.48,"press",1.17],[60.567,"latch",1.08],[60.637,"power",1.25],[60.703,"bell",1.14]])l>s&&l<=n.sec&&i.play(c,.38,h);for(let[l,c,h]of Pp)l>s&&l<=n.sec&&i.play(h>.09?"burst":"pearl",h>.09?1.17:1.62,1.2-h*2.8,c);for(let[l,c,h=.32,u=1,f=0]of[[.48,"press",.23],[2.8,"lower",.47,.88,-.13],[5.41,"stop",.42],[6.44,"press",.25],[7.88,"magnet",.48,1,-.54],[8.05,"magnet",.46,.95,.54],[8.36,"seal"],[9,"sweep",.19,1.26,-.42],[10.2,"probe",.23,.82,-.65],[11.98,"probe",.22,.96,.65],[13.16,"probe",.18,1.06,-.36],[14.5,"magnet",.24,1.17],[17.24,"stars",.22,.86,.35],[20.52,"sweep",.21,.89,.38],[64.22,"bell"],[66.21,"equip"],[68.56,"stop",.41]])l>s&&l<=n.sec&&!(l>66&&n.keepVisor)&&i.play(c,h,u,f)}if(r){let o=Yi(n)?Math.max(0,n.age-n.span):0;Fp(n,i,t),o&&Yi(n)&&(n.motion-=o,Op(n,o,t,i))}}var Ta=[[26,"\u5165\u573A\u767B\u8BB0","\u63A5\u5F85\u5927\u5385","\u6B65\u884C\u81F3\u4EAE\u706F\u7684\u7A7A\u4F4D"],[46,"\u6C14\u4F53\u5F15\u5BFC","\u6D17\u8111\u5BA4","\u5165\u5EA7\u540E\u5148\u91CA\u653E\u9999\u6C1B\uFF0C\u518D\u5B8C\u6210\u76EE\u955C\u540C\u6B65"],[180,"\u6D78\u6CE1\u6E05\u6D17","\u51C0\u5316\u5355\u5143","\u7B49\u5F85\u6DB2\u4F53\u6392\u7A7A"],[265,"\u91D1\u5C5E\u9AA8\u9ABC","\u7B2C\u4E00\u8F6C\u53F0","\u89C2\u5BDF\u5173\u8282\u786C\u5316"],[378,"\u6811\u8102\u6D82\u5E03","\u7B2C\u4E8C\u8F6C\u53F0","\u89C2\u5BDF\u8868\u9762\u6D82\u5C42"],[484,"\u70ED\u98CE\u5B9A\u578B","\u5E72\u71E5\u8231","\u7B49\u5F85\u6811\u8102\u5B9A\u578B"],[548,"\u4E73\u80F6\u6D78\u6E0D","\u6D78\u900F\u69FD","\u89C2\u5BDF\u4E73\u80F6\u6E17\u900F"],[626,"\u54C1\u8D28\u68C0\u9A8C","\u5149\u6805\u68C0\u6D4B\u7AD9","\u7B49\u5F85\u626B\u63CF\u7ED3\u679C"],[691,"\u6FC0\u5149\u523B\u7801","\u7F16\u53F7\u5DE5\u4F4D","\u5728\u5DE6\u4E0A\u81C2\u523B\u5370\u5546\u54C1\u6761\u5F62\u7801"],[707,"\u88C5\u5907\u914D\u5907","\u8BD5\u88C5\u955C","\u9009\u62E9\u76EE\u955C\u3001\u9879\u5708\u3001\u8033\u9970\u548C\u5C3E\u9970"],[712,"\u5C01\u88C5\u8D34\u6807","\u5305\u88C5\u7AD9","\u67E5\u770B\u5305\u88C5\u8FC7\u7A0B"],[764,"\u51FA\u8D27\u901A\u9053","\u8F6C\u8FD0\u4ED3","\u542C\u5B8C\u6700\u540E\u7684\u7559\u8A00"],[902,"\u5C55\u5385\u56DE\u6536","\u661F\u6708\u5C55\u5385","\u67E5\u770B\u5C55\u5385\u91CC\u7684\u4EF7\u7B7E"]],Mn=[[45,"chair","\u5165\u5EA7\u5E76\u542F\u52A8","\u9760\u8FD1\u4E2D\u95F4\u4EAE\u706F\u7684\u5EA7\u6905"],[55,"breath","\u957F\u6309\uFF0C\u6DF1\u547C\u5438","\u9999\u6C1B\u5DF2\u91CA\u653E\uFF0C\u4FDD\u6301\u6309\u4F4F\u76F4\u5230\u5438\u6C14\u5B8C\u6210",ur],[187,"wash","\u542F\u52A8\u6E05\u6D17\u73AF","\u6E05\u6D17\u73AF\u5DF2\u5C31\u7EEA"],[263,"send","\u8E0F\u4E0A\u8F93\u9001\u53F0","\u79FB\u9001\u81F3\u751F\u4EA7\u7EBF"],[326,"pose","\u56FA\u5B9A\u9020\u578B","\u5DE6\u53F3\u6362\u59FF\u52BF\uFF0C\u4E0A\u4E0B\u6362\u8868\u60C5"],[427,"resin","\u957F\u6309\uFF0C\u55B7\u6D82\u6811\u8102","\u6309\u4F4F\u542F\u52A8\u55B7\u5934",ur],[554,"dip","\u89E3\u9664\u6D78\u6E0D\u69FD\u9501\u5B9A","\u542F\u52A8\u5347\u964D\u673A"],[700,"mark","\u957F\u6309\uFF0C\u6FC0\u5149\u523B\u7801","\u5DE6\u4E0A\u81C2\u5DF2\u5B9A\u4F4D \xB7 \u677E\u5F00\u6682\u505C",ur],[707,"fitting","\u786E\u8BA4\u88C5\u5907","\u4ECE\u955C\u4E2D\u67E5\u770B\u4F69\u6234\u6548\u679C"],[920,"price","\u7533\u8BF7\u56DE\u6536","\u5C55\u5385\u9648\u5217\u4E2D"]],Ki=n=>Ta.findLastIndex(([e])=>n>=e),wa=Mn.findIndex(n=>n[1]==="mark"),Pu=n=>n.gate>wa?1:n.gate===wa&&n.time===700?hs(n.hold/Mn[wa][4]):0,tl=n=>String(n).padStart(2,"0"),Lu=n=>n>=600&&n<623?623:n,fr=n=>n-Math.min(23,Math.max(0,n-600)),il=n=>tl(Math.floor(fr(n)/60))+":"+tl(Math.floor(fr(n)%60)),CS=[[311,320,358,374],[411,420,447,457],[482,489,542,547],[547,554,588,593],[641,652,688,697],[715,724,750,758]];function Du(n){let e=0;for(let[t,i,s,r]of CS)e-=(E(n,t,i)-E(n,s,r))*Math.PI*.5;return e}var Cu=[[265,286],[278,315],[282,327],[293,351],[296,362],[326,416],[375,423],[379,427],[391,447],[394,450],[422,495],[448,531],[454,534],[481,555],[487,567],[502,579],[513,589],[558,647],[575,655],[586,670],[600,681],[638,691],[644,698],[649,699.94],[654,700],[655,703],[657,710],[665,723],[675,746],[685,768]];function Nu(n){if(n<=265)return Cu[0][1];let e=Cu.findIndex(([o])=>o>n);if(e<1)return 768;let[t,i]=Cu[e-1],[s,r]=Cu[e];return i+(r-i)*ya(fr(n),fr(t),fr(s))}function kp(n){let e=[[265,1],[315,-9],[362,-9],[416,-23],[450,-23],[495,-36],[534,-36],[555,-49],[589,-49],[651,-67],[691,-67],[698,-73],[710,-73],[723,-82],[751,-82],[770,-92]],t=e.findIndex(([a])=>a>n);if(t<1)return t===0?1:-92;let[i,s]=e[t-1],[r,o]=e[t];return s+(o-s)*E(fr(n),fr(i),fr(r))}var Uu=n=>.541+1.73*E(n,327,351);function sl(n){if(n<=655||n>=670.4)return null;let e=E(n,655,656.32)*(1-E(n,668.8,670.4)),t=E(n,656.24,660.83),i=E(n,661.79,666.38),s=E(n,660.79,661.84),r=E(n,666.56,667.13),o=.654+1.612*t-.21*E(n,660.79,661.43)-1.402*i,a=E(n,655.92,656.42)*(1-E(n,666.4,666.92));return{lift:e,height:o,energy:a,pass:s,ok:r}}var Fu=n=>E(n,428,447),Iu=n=>.23+2.19*(E(n,560,567)-E(n,571,578));function Ou(n){return{inspection:sl(n),metal:E(n,327,351)*(1-E(n,377,386)),gloss:Fu(n),fresh:E(n,427,429)*(1-E(n,488,535)),rubber:hs((Iu(Math.min(n,567))-.541)/1.73)*(1-E(n,591,600)),wet:E(n,560,568)*(1-E(n,578,592)),surface:Iu(n)-.58,freeze:E(n,327,349),wind:.67*E(n,489,502)*(1-E(n,531,547)),sit:E(n,45,46.5)*(1-E(n,175,179))}}var nl=class{constructor(e=26){Object.assign(this,{time:e,gate:Mn.findIndex(([t])=>t>=e),x:0,z:2.48,phase:0,walk:0,jog:0,angle:Math.PI,vx:0,vz:0,dirX:0,dirZ:-1,stepLength:.55,pose:0,fan:65,hold:0,pulse:0,returning:!1,real:0,elapsed:0}),this.kit={collar:!1,flower:!0,ears:"",tail:""},this.expression=0,this.chip=e>=Bn,this.chipMark=!0,this.gate<0&&(this.gate=Mn.length)}get waiting(){let e=Mn[this.gate];return e&&this.time>=e[0]?e:null}get near(){return this.z<.1&&this.z>-1.09&&Math.abs(this.x)<.76}move(e,t,i,s,r=!1){if(i<=0)return;let o=Math.hypot(e,t),a=(s?2.64:1.46)/Math.max(1,o),l=1-Math.exp(-i*(o>.04?14:23));this.vx+=(e*a-this.vx)*l,this.vz+=(t*a-this.vz)*l,Math.hypot(this.vx,this.vz)<.025&&(this.vx=this.vz=0);let c=this.x+this.vx*i,h=this.z+this.vz*i,u=(d,p)=>Math.abs(d)<4.53&&p<4.65&&p>-3.15&&(p>.38||Math.abs(d)<(p<-.56?.98:1.09))&&!(Math.abs(d)<.663&&p<-1.07&&p>-2.27)&&!(d>3.16&&p>1.15&&p<3.72)&&!(d<-3.58&&p>1.55&&p<4.35);u(c,this.z)?this.x=c:this.vx=0,u(this.x,h)?this.z=h:this.vz=0;let f=Math.hypot(this.vx,this.vz);if(this.walk+=(E(f,.02,1.03)-this.walk)*(1-Math.exp(-i*17)),this.jog+=(E(f,1.5,2.62)-this.jog)*(1-Math.exp(-i*9)),f>.02){if(this.dirX=this.vx/f,this.dirZ=this.vz/f,!r){let x=Math.atan2(this.dirX,this.dirZ)-this.angle;this.angle+=Math.atan2(Math.sin(x),Math.cos(x))*(1-Math.exp(-i*15))}let d=r?Math.abs(this.dirX*Math.cos(this.angle)-this.dirZ*Math.sin(this.angle)):0,p=(.543+.157*this.jog)*(1-.37*d);this.stepLength+=(p-this.stepLength)*(1-Math.exp(-i*17)),this.phase+=Math.PI*f*i/this.stepLength}}advance(e,t){if(this.real+=e,this.elapsed+=e,this.waiting){this.pulse+=e;return}let i=Math.min(926,Mn[this.gate]?.[0]??926,this.time+e*t);this.time=this.time<600&&i>=600?i+23:Lu(i)}accept(){let e=Mn[this.gate];this.time=e[0]+.02,this.gate++,this.hold=0,this.pulse=0,e[1]==="price"&&(this.returning=!0)}cancel(){this.returning=!1,this.gate=Mn.length-1,this.time=920}adjust(e){this.waiting?.[1]==="pose"&&(this.pose=(this.pose+e+Os.length)%Os.length)}get readout(){let e=this.time,t=(i,s)=>Math.round(ya(e,i,s)*100)+"%";return e<46?"01  /  03":e<180?e<80?"\u96FE\u5316  "+t(46,76):e<166?this.imprint?"\u540C\u6B65\u5B8C\u6210":"\u5F15\u5BFC\u5B8C\u6210":e<176.8?"\u6B63\u5728\u6392\u6C14":"\u79FB\u9001\u81F3\u6E05\u6D17\u8231":e<265?e<190?"\u6E05\u6D17\u73AF\u5B9A\u4F4D":e<205?"\u6CE8\u6DB2  "+t(190,205):e<235?"\u6D78\u6D17  "+t(205,235):e<249?"\u6392\u6DB2  "+t(235,249):e<256?"\u5439\u626B\u4E2D":"\u79FB\u9001\u5C31\u7EEA":e<378?"\u786C\u5316\u7387  "+t(327,351):e<484?"\u6D82\u5E03\u7387  "+Math.round(Fu(e)*100)+"%":e<548?"\u5B9A\u578B\u7387  "+t(488,528):e<590?"\u6E17\u900F\u7387  "+t(555,585):e<626?"\u79FB\u9001\u8D28\u68C0":e<691?e<655?"\u7B49\u5F85\u626B\u63CF":e<661?"\u8868\u9762\u626B\u63CF  "+t(655,661):e<667?"\u5C3A\u5BF8\u6838\u9A8C  "+t(661,667):"\u68C0\u9A8C\u5408\u683C":e>=707&&e<712?"\u88C5\u5907\u914D\u5907":e<707?e<698?"\u79FB\u9001\u5B9A\u4F4D":e<700?"\u5BF9\u51C6\u5DE6\u4E0A\u81C2":e===700?"\u523B\u7801  "+Math.floor(Pu(this)*100)+"%":"DLF\u20139574  \xB7  \u5DF2\u523B\u5370":e<764?"\u5C01\u88C5  "+t(728,743):e<912?"DLF\u20139574":this.returning?"\u5373\u5C06\u56DE\u6536":"\u9648\u5217\u4E2D"}};var ps="9574",mo="9573",IS=[52,289,97,352,49,304,112,37,292,100];function Bp(n=ps){let e="";for(let t of[148,...Array.from(n,i=>IS[+i]),148]){e&&(e+="0");for(let i=8;i>=0;i--)e+=(i%2?"0":"1").repeat(t&1<<i?2:1)}return e}function Hs(n,e,t,i,s,r=ps){let o=Bp(r);for(let a=0;a<o.length;a++)if(o[a]==="1"){let l=Math.round(a*i/o.length),c=Math.round((a+1)*i/o.length);n.fillRect(e+l,t,c-l,s)}}var PS=Bp(),p1=n=>Array.from(n.matchAll(/1+/g),e=>{let t=r=>(50+Math.round(924*r/n.length))/1024,i=t(e.index),s=t(e.index+e[0].length);return{left:i,right:s,u:(i+s)/2}}),Aa=p1(PS),LS=p1(Bp(mo));function m1(n,e=!1){let t=e?LS:Aa,i=n>=.806,s=Math.max(0,n-.035)/.771*t.length,r=Math.min(t.length-1,Math.floor(s)),{left:o,right:a,u:l}=t[r],c=r%2===0,h=Math.min(1,(s-r)/.886),u=.314+.624*(c?1-h:h),f=Math.max(0,Math.min(1,(n-.806)/.194)),d=Math.max(0,Math.min(1,(s-r-.886)/.114)),p=t[r+1]?.u??l;return{left:o,right:a,down:c,text:f,u:i?.213+.575*f:l+(p-l)*d,v:i?.168+.086*Math.sin(f*Math.PI*21):u,draw:i||n>=.035&&d===0}}function DS(n){let e=n.geometry,t=e.attributes,i=e.index.array,s=[],r=[],o=[],a=[],l=[],c=new Map;function h(f){if(c.has(f))return c.get(f);let d=t.position.getX(f),p=t.position.getY(f),x=t.position.getZ(f),g=Math.atan2(-d-.1145+.18*(p-1.23),x-.003),m=s.length/3;s.push(d,p,x);for(let _=0;_<4;_++)r.push(t.skinIndex.getComponent(f,_)),o.push(t.skinWeight.getComponent(f,_));return a.push(.5+(.995-g)/1.55,.5+(p-1.238)/.0235),c.set(f,m),m}for(let f=0;f<i.length;f+=3){let d=i[f],p=t.position.getY(d);if(t.surfaceKind.getX(d)!==1||t.position.getX(d)>-.083||p<1.18||p>1.276)continue;let x=h(d),g=h(i[f+1]),m=h(i[f+2]);Math.max(a[2*x],a[2*g],a[2*m])-Math.min(a[2*x],a[2*g],a[2*m])>1||[x,g,m].some(_=>Math.abs(a[2*_]-.5)<1.1&&Math.abs(a[2*_+1]-.5)<1.1)&&l.push(x,g,m)}let u=new Lt;return u.setAttribute("position",new dt(s,3)),u.setAttribute("skinIndex",new kr(r,4)),u.setAttribute("skinWeight",new dt(o,4)),u.setAttribute("uv",new dt(a,2)),u.setIndex(l),u}function go(n,e,t){let{index:i,attributes:{uv:s}}=n.geometry,r=new zi,o=new D(e,t,0),a=new D;for(let l=0;l<i.count;l+=3){let c=i.getX(l),h=i.getX(l+1),u=i.getX(l+2);if(r.a.set(s.getX(c),s.getY(c),0),r.b.set(s.getX(h),s.getY(h),0),r.c.set(s.getX(u),s.getY(u),0),!r.containsPoint(o))continue;r.getBarycoord(o,a);let f=new D;return d=>(n.getVertexPosition(c,d).multiplyScalar(a.x),d.addScaledVector(n.getVertexPosition(h,f),a.y),d.addScaledVector(n.getVertexPosition(u,f),a.z),n.localToWorld(d))}throw Error("Missing upper arm surface at "+e+","+t)}function g1(n,e,t=ps){let i=new Vr(DS(n),e);return i.name="DLF-"+t,i.bind(n.skeleton,n.bindMatrix),i.frustumCulled=!1,i.layers.set(2),n.add(i),i}function NS(n){let e=E(n,727.72,732.8),t=E(n,733,737.28),i=E(n,737.27,738.32),s=E(n,739.32,739.87),r=E(n,739.79,742.62);return{opening:E(n,723.6,726.87)-E(n,735.19,737.77),cart:-4.59*(1-e),height:1.89*(1-t),face:.564+.247*(1-i),slide:.267*s,raise:1.89*r,lock:E(n,738.28,739.17)}}function x1(n,e){let t=j(n,0,0,-82,ae/2),i=j(t),s=[],r=[],o=[],a=[],l=-3.17,c=j(t),h=j(t);L(i,0,1.61,-5.45,2,3.22,.15,Ge),L(i,0,2.83,-4.17,1.85,.24,2.54,ot),L(i,0,.29,-3.01,1.53,.236,4.85,ot);for(let u=0;u<18;u++){let f=-5.1+u*.198;we(i,0,.394,f,.058,1.34,u%3?He:vt,12).rotation.z=ae/2}for(let u of[-1,1]){L(i,u*1.64,1.5,l-.23,1.57,3,.36,ot,.05),L(i,u*1.64,1.515,l+.068,1.58,2.965,.16,Ge,.047),L(i,u*1.598,1.49,l+.17,1.119,2.598,.101,vt,.045),L(i,u*.876,1.506,l+.136,.114,2.483,.248,He,.029),L(i,u*.83,1.506,l+.263,.022,2.327,.014,je);for(let p=0;p<8;p++)L(i,u*1.598,.669+p*.1,l+.223,.83,.041,.015,ot);Xt(i,u*1.598,2.22,l+.231,.878,"DLF    /    07","PACKAGING"),L(i,u*.911,1.459,-4.47,.19,2.6,1.89,Ge);for(let p=0;p<4;p++)L(i,u*.802,1.548,-5.1+p*.42,.045,2.1,.037,vn);L(i,u*.71,.386,-3.352,.076,.108,3.94,ut),L(i,u*.71,.45,-3.352,.031,.011,3.94,je);let f=j(t,0,0,l);s.push({door:f,s:u}),L(f,0,1.518,0,.864,2.378,.098,vt,.018),L(f,0,1.54,.054,.694,2.072,.028,ot,.016),L(f,-u*.379,1.505,.071,.021,2.263,.019,Cn);for(let p of[.51,2.51])kt(f,0,p,.072,.685,.072,Xi);for(let p of[1.07,1.34,1.61,1.88])for(let x of[-1,1])L(f,x*.128,p,.071,.298,.05,.018,He).rotation.z=x*u*.46;ft(f),a.push(L(t,u*.645,2.847,l+.244,.346,.058,.024,Cn));let d=we(t,u*.412,0,0,.046,1,He);r.push(d),L(i,u*.411,4.561,.801,.186,.354,.626,vt,.036);for(let p of[.56,.25])we(i,p*u,4.435,.798,.063,.298,He);L(h,u*.414,2.447,.16,.136,.192,.199,ln,.031),L(h,u*.549,1.824,.15,.088,1.24,.086,He,.013),L(h,u*.549,1.81,.198,.025,1.074,.019,je);for(let p of[1.244,2.208]){L(h,u*.546,p,.133,.174,.184,.12,Ge,.028);let x=j(h,u*.546,p,.111);we(x,0,0,-.034,.054,.096,ut).rotation.x=ae/2,we(x,0,0,-.074,.076,.025,ot).rotation.x=ae/2,Je(x,0,0,-.086,.053,.006,je),Je(x,0,0,.088,.048,.006,Cn)}for(let p of[.293,1.165,1.784]){let x=j(e.pack,u*.587,p,.572);L(x,0,0,.039,.117,.096,.037,He,.01),L(x,0,0,.061,.084,.056,.013,ut,.005);let g=L(x,0,0,.07,.048,.012,.01,Cn);o.push({clip:x,s:u,y:p,light:g})}}L(i,0,2.839,l+.042,1.897,.298,.34,vt,.05),kt(i,0,2.751,l+.216,1.485,.068,Xi),L(i,0,4.758,.825,1.57,.145,.96,ot,.028),L(h,0,2.411,.164,1.308,.176,.208,Ge,.032),kt(h,0,2.412,.271,.581,.104,Xi),L(h,0,2.365,.082,.838,.052,.036,qt),L(c,0,1.5,-.49,1.182,1.808,.091,ot,.046);for(let u of[-1,1])L(c,.489*u,1.5,-.55,.073,1.74,.06,He);return ft(h),ft(i),(u,f)=>{t.visible=u>692&&u<765;let d=NS(u);if(e.update(u),u<740&&(e.pack.rotation.y=ae/2),e.pack.position.set(d.cart,.49,u<733?-82:f),!!t.visible){for(let{s:p,door:x}of s)x.position.x=p*(.43+.9*d.opening);for(let p of a)p.material=d.opening>.98?zs:Cn;c.position.z=d.cart-4.59*E(u,732.82,735.96),e.lid.position.set(0,d.height,d.face-d.cart),h.position.set(0,d.height+d.raise,d.face+d.slide);for(let p of r){let x=h.position.y+2.446;p.scale.y=4.59-x,p.position.set(p.position.x,(x+4.59)/2,h.position.z+.16)}for(let{clip:p,s:x,y:g,light:m}of o){let _=E(d.lock,(1.8-g)*.31,.51+(1.8-g)*.31);p.position.x=x*(.562+.091*(1-_)),p.rotation.y=x*1.36*(1-_),m.material=_>.93?zs:Cn}}}}function y1(n,e,t){let i=j(n),s=[],r=en(n,0,.264,-.412,Ci,.49,2.28),o=j(e,0,1.73,5.137,ae);for(let c=-3;c<=3;c++)if(L(o,c*1.343,0,0,1.318,3.26,.058,c?ot:Ge,.022),L(o,c*1.343,1.266,.043,.782,.025,.036,c?je:at),c)for(let h=0;h<6;h++)L(o,c*1.343,-1.324+h*.069,.051,1,.029,.057,vt);for(let c of[-1,1]){let h=3.14*c,u=j(e,h,0,.132);L(u,0,1.313,0,1.479,1.98,.096,He,.046),L(u,0,1.313,.057,1.421,1.925,.043,Ge,.033);for(let d of[.388,.42])Je(u,0,1.536,.096,d,.006,d>.4?at:He);for(let d=0;d<28;d++){let p=j(u,0,1.536,.096);p.rotation.z=d*ae/14,L(p,0,.481,0,.012,d%7?.042:.094,.007,d%7?He:at)}Xt(u,0,1.536,.106,1.192,c<0?"01":"03","","#ffbdd4","#101926",159),Xt(u,0,.74,.107,1.084,"\u4F7F \u7528 \u4E2D","IN SESSION","#f4e0e6","#101926");for(let d=0;d<4;d++)L(u,.17*d-.252,.468,.099,.122,.021,.005,d?vt:at);L(e,c*1.249,1.32,-1.852,.057,2.434,3.41,Ge);for(let d=0;d<4;d++){let p=-.612-.82*d;L(e,c*1.214,1.421,p,.043,1.89,.781,vt,.013),L(e,c*1.181,1.432,p-.375,.012,1.76,.015,je)}for(let d=0;d<5;d++)L(e,c*1.263,.42+d*.048,-2.212,.16,.029,2.42,ln);let f=j(n,0,0,-.204);s.push(f),L(f,0,1.314,0,1.284,2.626,.107,ot,.037),L(f,0,1.314,-.055,1.225,2.513,.022,Ge,.009),L(f,-c*.575,1.342,-.087,.022,2.389,.015,je);for(let d=0;d<5;d++)L(f,0,.338+d*.1,-.079,.82,.037,.018,vt);for(let d of[.273,2.344])L(f,0,d,-.088,1.02,.011,.012,ut);for(let d=0;d<2;d++){let p=j(t,.916*c,.735+d*1.303,-3.574);L(p,0,0,0,.201,.384,.093,He,.03);for(let x of[-1,0,1])we(p,0,x*.106,.062,.036,.065,Ge,12).rotation.x=ae/2}}for(let c of[-1,1])L(i,c*.116,0,0,.311,.014,.081,vn,0,.54*c),L(e,c*.435,.013,-.166,.035,.008,2.88,at),L(e,c*.713,.008,-1.75,.039,.014,.606,ut);let a=en(n,.25,1.893,-2.23,ui,.6,2.49),l=Pi(n,124,[1.27,1.53,.48],16751841,.48);l.position.set(0,1.15,-3);for(let c of s)ft(c);return(c,h,u)=>{let f=u?E(u.sec,1.14,2.51):E(c,46,49)*(1-E(c,174,178));s.forEach((d,p)=>{d.position.x=(2*p-1)*(.647+1.32*(1-f))}),i.visible=c<46&&!u,i.position.set(0,.032,1.636-h%1.4),r.intensity=c<46?.91+.39*Math.cos(h*4):.14,a.color.set(c>68?16148451:ui),a.intensity=(.79+.24*Math.cos(h*1.24))*(.61+f),l.visible=c>57&&c<83,l.material.opacity=.38*E(c,57,61)*(1-E(c,64,83)),l.position.z=-3.05+.9*E(c,57,66),l.rotation.z=.13*h}}function v1(n,e,t){for(let[d,p]of t){let x=p==="05"?at:p==="03"?Cn:je;for(let m of[-1,1]){let _=j(e,m*1.05,.462,d);L(_,m*.73,-.29,0,.201,.354,2.43,Ge,.049);for(let y of[-1,1]){let v=j(_,m*.64,-.424,y*1.076);we(v,0,.159,0,.131,.318,ot),we(v,0,.255,0,.102,.203,He),we(v,0,.295,0,.11,.047,x)}for(let y=0;y<11;y++){let v=j(_,m*.097,0,0);v.rotation.y=y*ae/5.5,we(v,0,0,.116,.011,.013,ut,8)}}let g=j(e,0,3.986,d);for(let m=0;m<3;m++)Je(g,0,m*.078,0,1.032+m*.054,.039,m===1?x:He,!0);we(g,0,.21,0,1.172,.126,ot,44);for(let m=0;m<12;m++){let _=j(g,0,0,0,m*ae/6);L(_,0,.23,1.16,.105,.455,.127,ln,.021),L(_,0,.003,1.16,.079,.037,.079,x)}}for(let d=0;d<19;d++){let p=j(e,-2.739,0,6-5*d);for(let x=0;x<2;x++){let g=2*x-1;for(let m=0;m<4;m++){L(p,.211*g,.02,.651*m,.381,.016,.532,ot);for(let _=0;_<6;_++)L(p,.211*g,.03,.651*m-.22+.087*_,.262,.014,.032,Ge)}}if(d%3===0)for(let x=0;x<6;x++){let g=j(p,.98,0,-1.18+.181*x);we(g,0,.32,0,.037,.64,He,8),we(g,0,.51,0,.043,.12,Cn,8)}}let i=[];for(let d of[-1,1]){let p=j(n,-.56,1.46,-9+d*1.16),x=j(p);i.push({rig:x,p,side:d}),we(p,0,.656,0,.066,1.441,He,12),we(p,0,.119,0,.125,.343,vt,12),Je(p,0,.251,0,.123,.016,je,!0),L(x,.292,0,0,.615,.205,.218,qt,.045),kt(x,.287,.008,.111,.312,.083,Xi),we(x,.529,0,0,.141,.251,ut).rotation.x=ae/2,L(x,.573,0,-d*.172,.298,.164,.316,Ge,.043),L(x,.565,0,-d*.342,.183,.061,.033,je),Et(x,.565,0,-d*.37,Ci,.39,.39,.71);let g=j(e,-.56,3.172,-9+d*1.16);we(g,0,.056,0,.144,1.681,vt,16),we(g,0,-.611,0,.162,.097,He),we(g,0,-.682,0,.148,.034,je)}let s=j(n,0,.477,-9);for(let d=0;d<36;d++){let p=j(s,0,0,0,d*ae/18);L(p,0,0,1.155,d%6?.078:.143,.018,.034,d%6?He:at)}ft(s);let r=j(n,0,0,-9);Je(r,0,0,0,.715,.008,je,!0);for(let d=0;d<10;d++){let p=j(r,0,0,0,d*ae*.2);L(p,0,0,.715,.112,.04,.047,vt,.007),L(p,0,0,.689,.046,.012,.009,vn)}ft(r),r.traverse(d=>{d.isMesh&&d.layers.set(1)});let o=j(n,0,1.41,-36),a=new St({color:16768940,transparent:!0,opacity:.32,depthWrite:!1,blending:dn});for(let d=0;d<49;d++){let p=L(o,0,0,0,.068+.203*Math.random(),.005,.006,a);p.userData={dx:Math.random()*3.13,y:Math.random()*1.75-.875,z:Math.random()*1.6-.8}}let l=en(n,-.98,1.98,-36,16747305,0,3.6),c=en(n,.65,1,-67,16726125,0,1.64),h=new Ne(6548223),u=new Ne(6619066),f=Pi(n,137,[1.088,.384,1.172],16751061,.042);return f.position.set(0,1,-9),(d,p,x,g=d,m=d)=>{let _=E(d,324,328)*(1-E(d,352,357)),y=Uu(d);s.rotation.y=d*.51,r.visible=_>.03,r.visible&&r.traverse(A=>{A.isMesh&&A.layers.set(d===x.time?1:0)}),r.position.y=y,r.rotation.y=p*1.63;for(let{p:A,rig:T,side:b}of i)A.position.y=3.08+(y-3.08)*_,T.rotation.y=b*(1-_)*1.48,T.rotation.z=.068*Math.sin(d*2.45)*_;f.visible=_>.72,f.material.opacity=.28,f.position.y=y,f.rotation.y=p*3;let v=E(g,494,498)*(1-E(g,529,537));if(l.intensity=v*(1.72+x.fan/37+.342*Math.sin(p*4)),o.visible=v>0,o.visible)for(let A of o.children){let{dx:T,y:b,z:M}=A.userData;A.position.set((p*(.95+x.fan/21)+T)%3.13-1.58,b+.068*Math.sin(p*5+T),M),A.rotation.z=.056*Math.cos(p*4+T)}let S=sl(m),w=E(m,666.56,667.13)*(1-E(m,679,685));c.position.y=(S?.height??.654)+w*.52,c.intensity=(S?.energy??0)*.85+w*.46,c.color.set(16726125).lerp(h,S?.pass??0).lerp(u,w)}}var US=new Ne(16726125),FS=new Ne(6548223),_1=new Ne(6619066),OS=new Ne(3763849);function M1(n){let e=j(n,0,0,-67,ae/2),t=Qt(16777215),i=Qt(3763849),s=new St({transparent:!0,depthWrite:!1,side:Kt,blending:dn}),r=j(e),o=(p,x,g,m,_,y)=>Ii(p,new jr(x,x+g,40,1,m,_),y,0,0,0).rotation.x=-ae/2,a=[-1,1].map(p=>{let x=j(r,p*.93,.463,.29);we(x,0,0,0,.189,.046,Ge,12),Je(x,0,.025,0,.157,.011,i,!0),we(x,0,.031,0,.125,.024,He,12);let g=j(e,p*.93,.509,.29),m=j(g);L(m,0,.96,0,.097,1.92,.096,ot,.015);for(let S of[-1,1])we(m,0,.952,.053*S,.014,1.904,He,12),L(m,-p*.049,.96,.023*S,.006,1.91,.009,i);for(let S=0;S<37;S++)L(m,0,.066+S*.05,.05,S%5?.031:.067,.005,.009,S%5?qt:ut);L(m,0,1.903,0,.131,.108,.156,He,.02),L(m,0,1.942,0,.134,.014,.159,i),ft(m);let _=j(g);L(_,0,0,0,.156,.176,.194,Ge,.02),L(_,-p*.073,0,0,.099,.133,.173,He,.014);for(let S of[-1,1])L(_,0,S*.084,0,.166,.022,.193,qt,.007),L(_,0,0,S*.097,.076,.028,.007,t);for(let[S,w,A,T]of[[.13,.068,.059,us],[.16,.058,.021,ut],[.18,.052,.021,t],[.197,.039,.022,Ge],[.212,.031,.015,t]])we(_,-p*S,0,0,w,A,T,20).rotation.z=ae/2;ft(_);let y=Et(_,-p*.235,0,0,16777215,.394,.25,.68),v=j(_,-p*.218,0,0);for(let S of[-1,1]){let w=L(v,-p*.174,0,-.116+S*.084,.42,.006,.006,s);w.rotation.y=p*(-.59+S*.38)}return{tower:g,mast:m,head:_,point:y,ray:v}});ft(r);let l=j(e),c=j(l),h=j(l);for(let p=0;p<4;p++){o(c,.532,.009,p*ae/2+.093,1.382,s),o(h,.595,.017,p*ae/2+.2,.46,s);for(let x=0;x<6;x++){let g=p*ae/2+x*.115+.17;L(h,.577*Math.cos(g),0,-.577*Math.sin(g),x?.024:.058,.006,.009,s,0,g)}}let u=j(e,0,.462,0),f=j(u);for(let p=0;p<8;p++)o(u,.992,.014,p*ae/4,.697,i),o(f,.998,.024,p*ae/4,.618,t);let d;return(p,x)=>{let g=sl(p);if(e.visible=p>622&&p<697,!e.visible)return;if(d!==x){d=x;for(let T of[l,...a.map(b=>b.ray)])T.traverse(b=>b.layers.set(x?1:0))}let{height:m=.654,lift:_=0,energy:y=0,pass:v=0,ok:S=0}=g||{},w=E(_,0,.93),A=E(p,666.56,667.13)*(1-E(p,683,688));t.color.copy(US).lerp(FS,v).lerp(_1,S),i.color.copy(OS).lerp(t.color,_*.85).lerp(_1,A),s.color.copy(t.color),s.opacity=.83*y;for(let{tower:T,mast:b,head:M,point:I,ray:N}of a)T.visible=w>.001,b.scale.y=w,M.position.y=m-.509,M.scale.setScalar(E(_,.17,.64)),I.material.color.copy(t.color),I.material.opacity=.16+.63*y+.38*S,N.visible=y>.01;if(l.visible=y>.001,l.position.y=m,c.rotation.y=(p-655)*.57,h.rotation.y=-(p-655)*1.18,f.visible=p>666.57&&p<669.34,f.visible){let T=E(p,666.57,669.34);f.scale.setScalar(.598+.625*T),f.scale.y=1,f.position.y=.003,f.rotation.y=T*1.31}}}var b1=[[-9,"01","\u9AA8 \u9ABC \u6210 \u5F62","METAL CASTING"],[-23,"02","\u6811 \u8102 \u6D82 \u5E03","RESIN FINISH"],[-36,"03","\u70ED \u98CE \u5B9A \u578B","WIND TUNNEL"],[-49,"04","\u4E73 \u80F6 \u6D78 \u6E0D","LATEX BATH"],[-67,"05","\u54C1 \u8D28 \u68C0 \u9A8C","OPTICAL CHECK"],[-73,"06","\u6FC0 \u5149 \u523B \u7801","LASER MARKING"],[-82,"07","\u5C01 \u88C5 \u8D34 \u6807","PACKAGING"]];function dr(n,e,t,i,s,r,o,a,l=je){let c=j(n,t,i,s,r);L(c,0,0,-.093,o+.15,a+.16,.17,He,.045),L(c,0,0,-.043,o+.049,a+.052,.076,Ge,.026);for(let h of[-1,1]){L(c,h*(o*.5+.05),0,.001,.014,a*.91,.011,l),L(c,0,h*(a*.5+.04),.002,o*.61,.009,.009,ln);for(let u of[-1,1])we(c,h*(o*.5+.021),u*(a*.5+.021),.014,.012,.021,ut,12).rotation.x=ae/2}return c.updateWorldMatrix(!0,!1),e.push({world:c.matrixWorld.clone(),width:o,height:a}),c}function kS(n,e,t){for(let i of[-1,1]){L(n,1.51*i,1.65,e,.52,3.3,1.12,qt,.11),L(n,1.5*i,1.65,e+.57,.316,3,.045,ot,.036),L(n,1.42*i,1.63,e+.6,.039,2.9,.024,t),L(n,1.52*i,.55,e,.6,.5,1.2,vt,.03);for(let s=0;s<5;s++)L(n,1.58*i,2.21+s*.08,e+.61,.1,.028,.024,ln);L(n,1.25*i,2.94,e,.43,.86,1,qt,.035).rotation.z=i*.82}L(n,0,3.14,e,3.4,.61,1.09,qt,.12),L(n,0,2.96,e+.53,2.4,.15,.12,vt,.035),L(n,0,2.969,e+.601,1.85,.048,.012,t),kt(n,0,3.26,e+.556,1.27,.086,Xi)}function S1(n,e,t,i){let s=j(n,e,t,i,e<0?ae*.5:-ae*.5);we(s,0,0,-.2,1.12,.43,Ge,48).rotation.x=ae*.5;for(let[o,a,l]of[[1.1,.16,qt],[.91,.04,He],[1.03,.027,je]])Je(s,0,0,0,o,a,l);let r=j(s,0,0,.01);for(let o=0;o<10;o++){let a=j(r);a.rotation.z=o*ae*.2,L(a,.49,.04,0,.72,.21,.023,vt,.01).rotation.set(.31,0,.29)}for(let o=1;o<=6;o++)Je(s,0,0,.122,o*.143,.008,He);return we(s,0,0,.07,.23,.23,ln).rotation.x=ae/2,r}function zp(n,e=!1){let t=j(n),i=j(t);L(t,0,1,-.421,1.27,2.08,.06,9127535,.028);let s=new sn({color:14256557,emissive:5842497,metalness:.42,roughness:.33});for(let c of[-1,1]){L(t,.598*c,1,.061,.087,2.08,1.012,s,.023);for(let h of[-.308,.363,.49])L(t,c*.552,1,h,.018,1.966,.012,h===.363?at:ut);for(let h of[.27,1.16,1.787])L(t,.543*c,h,.455,.034,.072,.184,ut,.009),L(t,.525*c,h,.467,.011,.021,.099,vn);L(i,.545*c,1,0,.118,2.052,.057,s,.008),L(i,.492*c,1,-.03,.012,1.935,.007,at),L(i,.561*c,1,-.03,.009,1.935,.006,ut),L(t,0,1+c*.995,.061,1.25,.09,1.016,s,.015),L(i,0,1+c*.927,0,.984,.073,.034,s);for(let h of[.101,1.899]){let u=L(i,c*.429,h,-.004,.028,.188,.059,ut);u.rotation.z=c*(h>1?1:-1)*ae/4}}kt(i,0,1,0,1.058,1.931,ho(16758222,.086));let r=_n(hn(512,960,(c,h,u)=>{let f=c.createLinearGradient(0,0,h,u*.21);for(let[d,p]of[[0,0],[.19,0],[.194,.11],[.242,.048],[.244,0],[.25,.08],[.266,.04],[.27,0],[.72,0],[.724,.063],[.91,0]])f.addColorStop(d,"rgba(255,235,251,"+p+")");c.fillStyle=f,c.fillRect(0,0,h,u);for(let d of[0,1]){c.save(),c.translate(h*d,0),c.scale(1-d*2,1);let p=c.createLinearGradient(0,0,62,0);p.addColorStop(0,"#ff97c987"),p.addColorStop(1,"#ffd5e300"),c.fillStyle=p,c.fillRect(0,0,62,u),c.fillStyle="#ffddedba";for(let x=0;x<60;x++)c.fillRect(16,41+x*15,x%5?5:17,1.6);c.restore()}}),!0);kt(i,0,1,-.002,.984,1.867,r);function o(c){let h=j(i),u=j(h,.329,1.254,-.006,ae);function f(p){let x=p.clone(!1);x.rotation.y+=ae,p.parent.add(x)}f(Xt(u,0,.041,0,.216,"DLF   /   "+c,"SEALED   \xB7   1:1","#ffdeee","#43293f",83));for(let p of[-1,1])L(u,p*.111,.041,0,.004,.054,.001,at);f(Xt(h,0,.24,.017,1.07,"DLF\u2013"+c+(c===ps?"    /    \u51B7\u73DE":""),"DOLLIFY   \u2022   GLOSS     1:1","#faf5ff","#321f39"));let d=_n(hn(970,168,(p,x,g)=>{p.fillStyle="#fff4ed",p.fillRect(0,0,x,g),p.fillStyle="#150d1a",Hs(p,100,12,770,144,c)}));return d.side=yn,f(kt(h,0,.445,.017,.773,.134,d)),h}let a=o(ps),l=e&&o(mo);return{pack:t,lid:i,update(c,h=!0){t.visible=h&&c>691&&c<768,i.position.z=.564,a.visible=c>739&&!this.leading,l&&(l.visible=c>739&&this.leading)}}}function w1(n,e,t){let i=j(n),s=j(i),r=hn(256,256,U=>{U.fillStyle="#101725",U.fillRect(0,0,256,256);for(let W=0;W<256;W+=32)U.fillStyle="#304055",U.fillRect(0,W,256,3),U.fillStyle="#0b101c",U.fillRect(0,W+4,256,2),U.fillStyle="#6a7990",U.fillRect(5,W+9,7,12),U.fillRect(244,W+9,7,12)});r.wrapT=ns,r.repeat.y=88,L(s,0,.19,-43,1.94,.38,110,Ge),kt(s,0,.399,-43,1.74,110,new sn({map:r,metalness:.27,roughness:.45})).rotation.x=-ae/2;for(let U of[-1,1])L(s,U*.94,.366,-43,.116,.094,110,2514341),L(s,U*.93,.415,-43,.023,.013,110,He);let o=[];for(let U=0;U<22;U++){let W=8-U*5,B=j(i,0,0,W);o.push(B),L(B,0,-.092,0,10,.17,5,ot),L(B,0,4.93,0,10,.17,5,Ge),L(B,0,4.68,0,9.86,.22,.23,vt);for(let Z of[-1,1]){for(let q=-2;q<=2;q++)L(B,2.98*Z,-.035,q,3.95,.07,.987,Dt(U<12?4545392:7438999,.23,.55)),L(B,Z*1.315,.006,q,.035,.01,.976,ut),L(B,Z*1.46,.011,q,.096,.013,.24,Z===1?Cn:je);if(Z===-1&&W===-82){for(let q of[-1,1])L(B,-4.47,1.465,1.718*q,.32,2.984,1.576,ot);L(B,-4.47,3.89,0,.32,1.9,5,ot),L(B,-3.68,3.11,0,1.48,.24,5,ot),L(B,-2.21,4.28,0,.3,.044,3.87,vn);continue}L(B,Z*4.58,2.34,0,.19,4.9,5,ot),L(B,Z*4.4,2.42,0,.26,4.44,4.955,vt,.048);for(let q of[1.02,2.91,4.18])L(B,Z*4.218,q,0,.088,.17,5,ot),L(B,Z*4.157,q,0,.059,.034,5,q===2.91?je:ut);L(B,Z*4.05,2.28,2.45,.37,4.64,.26,ot),L(B,Z*3.7,3.1,0,1.45,.22,5,ot);for(let q of[3.48,3.88])we(B,Z*3,q,0,.026,5,ut,8).rotation.x=ae*.5;for(let q of[-2.45,-1.22,0,1.21])L(B,Z*3,3.536,q,.055,.81,.07,ut),L(B,Z*2.945,3.44,q,.03,.21,.09,He);L(B,Z*2.21,4.37,0,.43,.155,4.29,vt,.046),L(B,Z*2.21,4.28,0,.3,.044,3.87,vn),L(B,Z*1.235,4.328,0,.055,.034,5,U%4<2?je:at);for(let q=0;q<3;q++)we(B,Z*(.19+q*.34),4.445,0,.11,5,q===2?ut:He,12).rotation.x=ae/2;L(B,Z*1.079,.26,2.43,.16,.32,.66,vt,.03),L(B,Z*1.165,.26,2.43,.018,.04,.46,Cn);for(let q=0;q<8;q++)L(B,Z*4.14,.47+q*.05,0,.112,.027,3.9,Ge)}Et(B,-1.98,4.23,0,11987455,4.2,1.27,.29),ft(B)}for(let U of[-2,-16,-30,-42,-61,-76,-88])kS(s,U,U===-16||U===-76?at:je);for(let[U,W,B,Z]of b1){let q=W==="02"||W==="06"?at:je;we(s,0,.2,U,1.68,.4,2246269,56),we(s,0,.416,U,1.57,.05,ot,56),Je(s,0,.447,U,1.51,.014,q,!0),Je(s,0,.447,U,1.25,.016,He,!0);for(let pe=0;pe<48;pe++){let Ee=j(s,0,.45,U,pe*ae/24);L(Ee,0,0,1.37,.018,.009,pe%4?.08:.175,pe%4?ln:q)}let ee=j(s,-3.4,0,U,ae/2);if(U!==-82){L(ee,0,1.5,0,4.35,2.98,.41,Ge,.15);for(let pe of[-1,1]){Xt(ee,pe*1.387,2.49,.219,.827,"DLF    /    "+W,Z,"#adcbd9","#152133",75);for(let Ee=0;Ee<9;Ee++)L(ee,pe*1.425,.496+Ee*.184,.219,.738,.071,.057,vt);L(ee,pe*.903,1.51,.232,.022,2.363,.025,q)}L(ee,0,1.522,.178,1.674,2.497,.082,ot,.04);for(let pe=0;pe<4;pe++)L(ee,0,2.712-pe*.063,.232,1.27,.016,.04,vt)}for(let pe of[-1,1])L(ee,pe*1.988,1.41,.21,.043,2.39,.06,q),L(s,pe*1.848,1.74,U-1.54,.18,3.49,.23,He,.028),L(s,pe*1.85,.915,U-1.41,.082,1.59,.056,q);let be=j(s,0,3.56,U-1.6);L(be,0,0,0,4,.72,.22,Ge,.047),Xt(be,0,0,.117,2.75,W+"   /   "+B,Z);for(let pe of[-1,1])L(be,pe*1.704,.66,0,.066,1.28,.1,He);let ge=j(s,2.456,0,U,-ae/2);dr(ge,e,0,1.642,0,0,2.044,2.426,q);for(let pe of[-1,1]){let Ee=pe*1.649;L(ge,Ee,1.58,-.125,1.091,2.62,.193,ot,.04);for(let $=0;$<8;$++)L(ge,Ee,.658+$*.091,-.017,.873,.036,.024,vt);Xt(ge,Ee,2.51,-.01,1.013,"UNIT    /    "+W,"ONLINE   \xB7   "+Z),kt(ge,Ee,1.734,-.014,.76,.093,Xi),L(ge,Ee,1.496,-.014,.76,.013,.022,q)}}let a=v1(i,s,b1);ft(s);let l=[S1(i,-1.93,1.47,-36),S1(i,1.91,1.47,-38.92)],c=j(i,0,-1.64,-49),h=ho(787993,.8);h.metalness=0,h.roughness=.123,we(c,0,0,0,1.27,1.72,h,64);let u=[];for(let U=0;U<5;U++)u.push(Je(c,0,.862,0,.375+U*.2,.004,Dt(7236498,.27,.18),!0));Je(c,0,.85,0,1.267,.056,He,!0);let f=j(i),d=ho(7440035,.022);for(let U of[-1,1]){L(f,U*1.3,1.49,-49,.08,2.18,2.27,d);for(let W=0;W<2;W++){let B=-48-W*2;we(f,U*1.31,1.48,B,.062,2.23,He),we(f,U*1.31,1.47,B+.07,.017,2.13,zs)}}let p=j(i,0,1.52,-23);p.rotation.y=.73;for(let U of[-1,1]){we(p,U*1.23,1.241,0,.046,1.23,He),we(p,U*1.23,1.957,0,.083,1.347,ot),we(p,U*1.23,1.31,0,.094,.072,je),L(p,U*1.23,0,0,.13,1.67,.39,ln,.048);for(let W=-.6;W<=.61;W+=.3)we(p,U*1.13,W,0,.068,.21,ut,12).rotation.z=ae/2,we(p,U*1.02,W,0,.04,.044,je,12).rotation.z=ae/2}let x=Pi(p,780,[1,1,1],16772840,.052),g=x.geometry.attributes.position,m=g.array.slice();g.setUsage(Vc),x.frustumCulled=!1;function _(U,W){let B=E(U,426.9,428)*(1-E(U,446.5,447.4)),Z=.58+qc(Fu(U));if(p.position.y=1.52+B*(Math.max(1.19,Math.min(1.71,Z))-1.52),p.rotation.y=.93+.196*B*Math.sin(U*.94),x.visible=B>.001,!x.visible)return;x.material.opacity=.39*B;let q=Z-p.position.y;for(let ee=0;ee<g.count;ee++){let be=m[3*ee],ge=(W*(1.82+be*.48)+m[3*ee+1]+1)%1,pe=.3*Math.max(-2,Math.min(2,Math.round(q/.3+(ee*7%41/40-.5)*1.48))),Ee=.021+.295*ge,$=pe+(q-pe)*ge+.044*ge*(1-ge)+be*Ee;g.setXYZ(ee,(ee%2?1:-1)*(.996-ge*.91),$,m[3*ee+2]*Ee)}g.needsUpdate=!0}let y=M1(i),v=new St({color:16720964,transparent:!0,opacity:.81,blending:dn}),S=j(i);L(S,0,0,0,1.28,.007,1.28,new St({color:16732782,transparent:!0,opacity:.09,blending:dn,depthWrite:!1})),L(S,.493,0,0,.012,.012,1.28,v),Et(S,.493,0,0,16723542,1.48,.127,.48);let w=zp(i,!0),A=x1(i,w),T=[];S.traverse(U=>{(U.isMesh||U.isSprite)&&T.push(U)});let b=j(i);L(b,0,.062,0,.78,.12,.756,qt,.022),L(b,0,.11,0,.805,.025,.764,He,.006);for(let U=0;U<4;U++)Xt(j(b,0,0,0,U*ae/2),0,.052,.381,.389,"D L F   /   9 5 7 4","","#203340","#c6d5df",82);fs(b,0,.128,0,.78,.68);let M=_u(t,2);i.add(M.model),M.model.name="DLF-"+mo,M.model.traverse(U=>{U.isSkinnedMesh&&(U.frustumCulled=!0,U.boundingSphere=new Un(new D(0,.85,0),1.1))});let I=j(i),N=[];L(I,0,.058,0,.8,.118,.77,qt,.025),L(I,0,.033,0,.823,.057,.792,Ge,.013),L(I,0,.11,0,.78,.026,.748,ot,.01),fs(I,0,.128,0,.73,.64);for(let U=0;U<4;U++){let W=j(I,0,0,0,U*ae/2);Xt(W,0,.064,.415,.365,"DLF   /   "+mo,"","#ffe3a4","#182033",81);for(let B of[-1,1])N.push(L(W,.283*B,.049,.414,.114,.016,.015,Cn)),L(W,.37*B,.077,.398,.021,.056,.031,ut)}let z=[-1,1].map(U=>{let W=j(i,1.36*U,0,-88.6);L(W,0,1.56,0,2.76,3.11,.18,ot,.03),L(W,-U*1.31,1.46,.096,.033,2.79,.022,je);for(let B=0;B<11;B++)L(W,0,.15+B*.274,.096,2.5,.018,.01,vt);return ft(W),W}),V=[en(i,-1.8,2.85,0,6015743,5,5),en(i,1.9,2.37,0,ui,4,5)],H=Pi(i,320,[4.2,3.39,12],Ci,.064);return{root:i,lead:M,turn(U){w.leading||(w.pack.rotation.y=U),b.rotation.y=U},update(U,W,B,Z){let q=Z?768:Nu(U),ee=kp(q),be=q>=324&&q<357?q:U,ge=q>=426&&q<448?q:U,pe=q>=494&&q<537?q:U,Ee=q>=555&&q<592?q:U,$=q>=622&&q<697?q:U;y($,$===U),a(be,W,B,pe,$);let J=Z?-7.8:kp(U),he=Z?-10.5:J;for(let xe of o)xe.visible=Math.abs(xe.position.z-he)<(Z?18:30);r.offset.y=-J*.8,b.position.set(0,.455,J);for(let[xe,Oe]of V.entries())Oe.position.z=J+(Z?xe?-1:.85:-1);V[0].color.set(U>553&&U<590?10268671:6015743),l.forEach(xe=>{xe.rotation.z=W*(B.fan*.139+.3)}),_(ge,W),c.position.y=Iu(Ee)-.86,d.opacity=.016+.08*(E(Ee,560,567)-E(Ee,571,578));for(let[xe,Oe]of u.entries())Oe.scale.setScalar(.988+.027*Math.sin(W*2.68-xe*.97)),Oe.position.y=.863+.0021*Math.cos(W*2.68-xe*.97);if(S.visible=be>327&&be<352,S.position.set(0,Uu(be),-9),S.visible)for(let xe of T)xe.layers.set(be===U?1:0);if(M.model.visible=I.visible=!Z&&q<768,M.model.visible){let xe=Ou(q),Oe=ae+Du(q);M.model.position.set(0,.58,ee),M.model.rotation.y=Oe,M.pose(W,{...xe,gesture:3}),M.expression(1,null),I.position.set(0,.455,ee),I.rotation.y=Oe;for(let O of N)O.material=q>=670?zs:Math.abs(Math.sin(Oe))>.9?je:Cn}w.leading=q>691&&q<768;let ue=w.leading?q:U;w.leading&&(w.pack.rotation.y=M.model.rotation.y),A(ue,w.leading?ee:J);let fe=E(ue,748,754)*(1-E(ue,763,767));for(let xe=0;xe<2;xe++)z[xe].position.x=(xe?1:-1)*(1.36+fe*1.54);return H.position.set(0,1.38+.31*Math.sin(W*.5),J-2),H.rotation.z=W*.06,J}}}var T1=[["\u88C5\u5907",[["visor","\u6D17\u8111\u76EE\u955C \xB7 \u5E26\u53E3\u90E8\u88C5\u7F6E","M2 5q10-3 20 0v5q-1 4-6 3l-4-2-4 2q-5 1-6-3z M6 8h6m2 0h4 M3 12q1 5 6 6m6 0q5-1 6-6 M9 18a3 3 0 1 0 6 0a3 3 0 1 0-6 0"],["visor","\u6D17\u8111\u76EE\u955C \xB7 \u65E0\u53E3\u90E8\u88C5\u7F6E","M2 7q10-3 20 0v6q-1 5-6 3l-4-2-4 2q-5 2-6-3z M6 10h6m2 0h4","Open"],["collar","\u6807\u8BC6\u9879\u5708","M3 6q9 4 18 0v6q-9 4-18 0z M12 14v2 M9 18a3 3 0 1 0 6 0a3 3 0 1 0-6 0"]]],["\u5934\u9970",[["ears","\u62DF\u771F\u732B\u8033","M3 19 4 4l6 6h4l6-6 1 15 M7 14l-1-4 3 3m6 0 3-3-1 4","cat"],["ears","\u72AC\u8033","M8 8q4-3 8 0M9 6Q6 2 3 10t2 10q3-1 4-14zm6 0q3-4 6 4t-2 10q-3-1-4-14z","dog"],["ears","\u72D0\u8033","M4 19Q0 12 3 2l8 10h2l8-10q3 10-1 17M7 16l-2-6m12 6 2-6","fox"],["flower","\u7D2B\u6676\u5934\u82B1","M12 10Q6 3 12 1Q18 3 12 10 M14 11Q19 3 23 9Q22 15 14 11 M13 14Q23 15 18 22Q12 22 13 14 M11 14Q12 22 6 22Q1 15 11 14 M10 11Q2 15 1 9Q5 3 10 11 M10 12a2 2 0 1 0 4 0a2 2 0 1 0-4 0"]]],["\u5C3E\u9970",[["tail","\u732B\u5C3E\u5DF4","M4 18Q18 22 16 10Q14 1 20 3M4 21Q22 25 19 10L19 7Q22 7 20 3","cat"],["tail","\u72D7\u5C3E\u5DF4","M3 17q6 1 8-8t9-5q5 7-2 10-4 0-2-5Q12 23 3 20Z","dog"],["tail","\u72D0\u72F8\u5C3E\u5DF4","M3 20Q2 9 11 8Q19 7 21 2Q23 19 3 20ZM13 8l-2 4 4-1-1 4 4-1","fox"]]]],DE=[...T1.flatMap(([,n])=>n.map(e=>e[1])),"\u6458\u4E0B\u76EE\u955C","\u5378\u4E0B\u9879\u5708","\u53D6\u4E0B\u5934\u9970","\u53D6\u4E0B\u5C3E\u9970","\u5168\u90E8\u5378\u4E0B"],BS={visor:11,collar:12,ears:13,flower:13,tail:14,reset:15},ku=Math.PI/2,xo=n=>Math.atan2(Math.sin(n),Math.cos(n));function A1(n,e,t){let i=Array.from(n("fitViews").children);new ResizeObserver(()=>{n("fitting").hidden||n("hud").style.setProperty("--kit-size",n("fitting").offsetHeight+"px")}).observe(n("fitting"));function r(f,d,p=0){f.kitAngle=xo(d),f.kitFrame=p,f.kitClose=!!p}function o(f){let d=e(),p=+f.dataset.frame||0;d.waiting?.[1]==="fitting"&&(r(d,p===3?Math.PI+.46:p?0:ku*Number(f.dataset.turn),p),t(),h(d))}for(let f of i)f.onclick=()=>{f.blur(),o(f)};let a=[],l=(f,[d,,,p])=>d==="visor"?!!f.keepVisor&&!!f.visorOpen==!!p:p?f.kit[d]===p:!!f.kit[d];function c(f){let d=e();if(d.waiting?.[1]!=="fitting")return;let[p,,,x]=f;p==="visor"?(d.keepVisor=!l(d,f),d.visorOpen=d.keepVisor&&x==="Open"):p==="detail"?r(d,d.kitAngle||0,d.kitClose?0:1):p==="reset"?(d.keepVisor=!1,d.visorOpen=!1,r(d,0),d.kit={collar:!1,flower:!1,ears:"",tail:""}):(d.kit[p]=x?l(d,f)?"":x:!d.kit[p],p==="ears"&&d.kit.ears&&(d.kit.flower=!1),p==="flower"&&d.kit.flower&&(d.kit.ears="")),p==="tail"?r(d,0):p==="collar"?r(d,0,2):(p==="ears"||p==="visor"||p==="flower")&&r(d,0,1);let g=l(d,f)?1+a.findIndex(([,m])=>f===m):BS[p];t(g?"kit"+String(g).padStart(2,"0"):null),h(d)}function h(f){for(let d of i){let p=f.kitFrame||(f.kitClose?1:0),x=p?+d.dataset.frame===p:Math.abs(xo((f.kitAngle||0)-ku*Number(d.dataset.turn)))<.09;d.setAttribute("aria-pressed",String(x))}n("detail").textContent=f.kitClose?"\u5168\u8EAB":"\u8FD1\u770B";for(let[d,p]of a)d.setAttribute("aria-pressed",String(l(f,p)))}for(let[f,d]of T1){let p=document.createElement("div");p.dataset.group=f;for(let x of d){let[g,m,_,y]=x,v=document.createElement("button");v.dataset.part=g+(y||"");let S=g==="visor"?y?"X":"1":String(a.length);v.dataset.shortcut=S,v.title=m+" ("+S+")",v.setAttribute("aria-label",m),v.setAttribute("aria-keyshortcuts",S);let w=g==="visor"?"\u6D17\u8111\u76EE\u955C<small>"+m.split(" \xB7 ")[1]+"</small>":m;v.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+_+'"/></svg><span>'+w+"</span>",v.onclick=()=>{v.blur(),c(x)},a.push([v,x]),p.append(v)}n("kitOptions").append(p)}n("detail").onclick=()=>{n("detail").blur(),c(["detail"])},n("removeAll").onclick=()=>{n("removeAll").blur(),c(["reset"])};let u;return{draw(f){f&&(n("fitting").hidden||u!==e())&&h(u=e()),f||(u=null),n("fitting").hidden=n("fitViews").hidden=!f},spin(f){let d=e();d.waiting?.[1]==="fitting"&&(d.kitAngle=xo((d.kitAngle||0)+f),h(d))},key(f){let d=f==="KeyX"?"X":/^Digit([1-9])$/.exec(f)?.[1];if(["KeyA","KeyD","ArrowLeft","ArrowRight","KeyR"].includes(f)){let p=e(),x=f==="KeyA"||f==="ArrowLeft"?-1:1;r(p,f==="KeyR"?0:ku*(Math.round((p.kitAngle||0)/ku)+x),f==="KeyR"?0:p.kitFrame||0),t(),h(p)}else if(d)c(a.find(([p])=>p.dataset.shortcut===d)[1]);else if(f==="KeyQ")c(["detail"]);else if(f==="Digit0")c(["reset"]);else return!1;return!0}}}var Ws=D,Gs=Dt(15645300,.71,.23),Hp=Dt(2560814,.23,.37),R1=new sn({vertexColors:!0,roughness:.8,side:Kt}),C1=3547711,I1=16772319,zS=14842166,VS=10311994,rl=Dt(2695487,.64,.29),Vp=Dt(9537461,.66,.23),E1=Dt(8735382,.41,.3),ms=(n,e,t)=>new Ne(n).lerp(new Ne(e),t),zu=n=>Math.pow(Math.max(0,Math.sin(n*ae)),.55),Vu=n=>new Cs(n.map(e=>new Ws(...e))),pr=(n,e,t,i,s=!1)=>zt(n,new ht(new Zr(new Cs(e.map(r=>new Ws(...r)),s),40,t,8,s),i));function ol(n,e,t,i,s,{cup:r=0,rings:o=24,sides:a=28}={}){let l=Vu(e),c=[],h=[],u=[],{tangents:f}=l.computeFrenetFrames(o,!1);for(let p=0;p<=o;p++){let x=p/o,g=l.getPointAt(x),m=f[p],_=new Ws(m.y,-m.x,0).normalize(),y=new Ws().crossVectors(_,m).normalize();for(let v=0;v<a;v++){let S=v*2*ae/a,w=Math.cos(S),A=Math.sin(S),T=r*Math.max(0,A)**5,b=g.clone().addScaledVector(_,t(x)*w).addScaledVector(y,i(x)*(A-T)),M=new Ne(s(x,S)).multiplyScalar(.84+.13*A+.06*Math.cos(3*S+x*.7));if(c.push(...b.toArray()),h.push(...M.toArray()),!p)continue;let I=(p-1)*a+v,N=(p-1)*a+(v+1)%a;u.push(I,I+a,N,N,I+a,N+a)}}let d=new Lt;return d.setAttribute("position",new dt(c,3)),d.setAttribute("color",new dt(h,3)),d.setIndex(u),d.computeVertexNormals(),zt(n,new ht(d,R1))}function Ea(n,e,t,i,s,r){return ol(n,e,o=>t*zu(o)*(1.3-.83*o),o=>i*zu(o)*(1.2-.68*o),o=>ms(s,r,o),{rings:11,sides:10})}function HS(n,e){let t=e?.21:.156,i=j(n,e?.08:.082,1.567,.008,-.19);i.rotation.z=e?-.255:-.219;let s=[[0,-.022,-.019],[.002,.045,.009],[.011,t*.61,.011],[.024,t*.88,-.001],[.031,t,-.015]],r=h=>(e?.063:.065)*Math.pow(1-h,.81)*(.75+.62*Math.sin(ae*h**.71)),o=e?zS:C1;ol(i,s,r,h=>r(h)*.67,(h,u)=>e&&h>.764+.032*Math.cos(5*u)?ms(5383222,2365226,h):h>.92?e?2626345:2430761:ms(e?9973544:2364975,e?16755279:6111591,.4+.28*Math.sin(u)+.22*h),{cup:.62,rings:34,sides:36});let l=[[0,.013,.022],[.004,.048,.032],[.013,t*.56,.031],[.026,t*.885,.005]],c=h=>.047*(1-h)**.92*(.87+.32*Math.sin(h*ae));ol(i,l,c,h=>c(h)*.324,(h,u)=>ms(9452128,e?16765876:16759509,.35+.62*Math.pow(Math.cos(u),2)+.13*h),{cup:.73});for(let h of[-1,1])Ea(i,[[h*.034,.012,.015],[h*.046,.052,.037],[.007+h*.027,t*.58,.031],[.026,t*.888,.002]],.009,.008,o,e?16764050:9855367),Ea(i,[[h*.037,.048,.007],[h*.053,.021,.023],[h*.062,-.002,.013]],.014,.013,o,e?16768929:6046310);for(let h=-2;h<=2;h++){let u=h*.014;Ea(i,[[u*.6,-.008,.012],[u,.025,.041],[u*.82+.008,.044,.046],[u*1.17+.007,t*(.52-.105*Math.abs(h))+.006*(h%2),.037]],.021,.01,e?16759690:13209004,I1)}}function GS(n){ol(n,[[.065,1.583,-.011],[.112,1.608,.006],[.151,1.57,.033],[.157,1.494,.061],[.177,1.437,.045],[.167,1.406,.024]],i=>.049*zu(i)*(.88+.16*i+.18*Math.sin(i*ae*3)),i=>.032*zu(i),(i,s)=>i>.765+.035*Math.sin(4*s)?5056832:ms(16100709,VS,.12+.94*i),{rings:36});for(let i=-1;i<=1;i++){let s=i*.023;Ea(n,[[.143+s,1.56,.04],[.156+s,1.519,.083],[.168+s,1.472,.077],[.176+s*.82,1.411+.014*Math.abs(i),.043]],.023,.012,i===0?14258520:11102275,5318459)}Ea(n,[[.144,1.494,.057],[.147,1.443,.06],[.151,1.423,.035]],.012,.01,15110241,16768690),pr(n,[[.154,1.59,.058],[.14,1.575,.074],[.147,1.565,.073]],.002,Gs),L(n,.139,1.574,.075,.009,.009,.004,Gs,.001).rotation.z=ae/4}function Bu(n,e,t,i,s,r){let o=new ea(e.map(([l,c])=>new _e(l,c))),a=new Ac(o,{depth:i,bevelThickness:r,bevelSize:r,bevelSegments:3});return zt(n,new ht(a,s),0,0,t)}function WS(n,e){let t=j(n,.091,1.592,.016,-.19);t.rotation.z=-.16;let i=[[-.058,.019],[-.051,.044],[.014,.123],[.025,.129],[.033,.124],[.059,.045],[.059,.014],[.045,.004],[-.044,.005]],s=(o,a)=>i.map(([l,c])=>[l*o,.052+(c-.052)*o,a]);Bu(t,i,-.022,.036,rl,.004),Bu(t,s(.88),.016,.003,Vp,.0017),Bu(t,s(.77),.021,.003,Hp,.001),pr(t,s(.861,.024),.0038,at,!0),pr(t,s(.94,-.021),.002,je,!0),L(t,.002,.01,.001,.136,.026,.059,rl,.008),L(t,-.004,.009,.031,.076,.006,.002,je);for(let o of[-1,1])we(t,o*.052,.009,.032,.006,.006,Vp,12).rotation.x=ae/2,L(t,o*.052,.009,.035,.006,.001,.001,Hp);for(let o=-3;o<=3;o++){let a=L(t,.007+o*.008,.044,.026,.004,.02,.003,o%2?at:je);e.push({bar:a,j:o})}let r=j(n,.129,1.536,.017,1.05);we(r,0,0,0,.038,.03,rl,24).rotation.x=ae/2,Je(r,0,0,.017,.031,.004,Vp),Je(r,0,0,.021,.021,.0025,at),L(r,0,0,.022,.019,.019,.004,je,.001).rotation.z=ae/4,pr(n,[[.124,1.54,.012],[.129,1.58,.026],[.109,1.608,.02]],.011,rl),pr(n,[[.124,1.54,.023],[.129,1.58,.037],[.109,1.608,.031]],.0018,je)}function XS(n,e,t){let i=j(n);if(e==="neon"){let s=[[-.126,1.557,.019],[-.095,1.625,.004],[0,1.658,-.007],[.095,1.625,.004],[.126,1.557,.019]];pr(i,s,.009,rl),pr(i,s.map(([r,o,a])=>[r,o+.008,a]),.0025,je)}for(let s of[-1,1]){let r=j(i);r.scale.x=s,e==="neon"?WS(r,t):e==="dog"?GS(r):HS(r,e==="fox")}return i}function qS(n){let e=Vu([[0,.012,.099],[0,0,0],[-.055,-.109,-.067],[-.184,-.165,-.136],[-.312,-.142,-.151],[-.385,-.053,-.15],[-.407,.104,-.131],[-.413,.249,-.11],[-.383,.358,-.086],[-.304,.452,-.058]]),t=[],i=[],s=[],r=[],o=u=>(.033*(1-u)+.133*Math.sin(ae*u**1.2)**.83)*(.45+.55*E(u,0,.3));function a(u){let f=e.getTangentAt(u),d=new Ws(f.y,-f.x,0).normalize();return{p:e.getPointAt(u),side:d,normal:new Ws().crossVectors(d,f).normalize()}}function l(u,f,d){let p=.686+.037*Math.sin(f*6+.5)+.025*Math.cos(11*f),x=ms(9516074,16478515,E(u,.05,.53));x.lerp(new Ne(16757844),.19+.45*Math.max(0,Math.cos(f+.4)));let g=ms(16764081,16775656,E(u,p-.07,.95));return x.lerp(g,E(u,p-.012,p+.012)).multiplyScalar(d)}function c(u,f,d){let p=t.length/3;for(let x=0;x<=u;x++){let{t:g,p:m,x:_,z:y,w:v,h:S,paint:w}=d(x/u);for(let A=0;A<f;A++){let T=2*ae*A/f,b=Math.cos(T),M=Math.sin(T),I=m.clone().addScaledVector(_,v*b).addScaledVector(y,S*M);t.push(I.x,I.y,I.z);let N=w(T,b);i.push(N.r,N.g,N.b);let z=E(g,.18,1);if(r.push(.051*z*z,.016*z,-.025*z),!x)continue;let V=p+(x-1)*f+A,H=p+(x-1)*f+(A+1)%f;s.push(V,V+f,H,H,V+f,H+f)}}}c(86,48,u=>{let{p:f,side:d,normal:p}=a(u),x=o(u);return{t:u,p:f,x:d,z:p,w:x,h:x*.8,paint:g=>l(u,g,.85+.065*Math.cos(8*g+4*u)+.036*Math.sin(15*g-u*6))}});for(let[u,f,d,p]of[[.17,7,.235,.03],[.304,9,.215,.043],[.438,10,.226,.041],[.566,11,.176,.038],[.703,9,.204,.035],[.824,7,.147,.023]])for(let x=0;x<f;x++){let g=2*ae*x/f+u*7.13,m=x*4.21+13.2*u,_=u+.018*Math.sin(m),y=Math.min(.994,_+d+.022*Math.cos(m)),v=(u>.8?.014:.021)+.008*Math.sin(m+.4);c(13,10,S=>{let w=_+(y-_)*S,{p:A,side:T,normal:b}=a(w),M=g-.255*S+.09*Math.sin(ae*S+m),I=Math.cos(M),N=Math.sin(M),z=T.clone().multiplyScalar(I).addScaledVector(b,N),V=b.clone().multiplyScalar(I).addScaledVector(T,-N),H=p*Math.sin(ae*S)**.77*(1.34-.81*S);A.addScaledVector(T,I*o(w)).addScaledVector(b,N*o(w)*.8),A.addScaledVector(z,-.023*(1-S)**2+v*S**3);let U=u<.67?Math.min(w,.574+S*.023):Math.max(w,.779);return{t:w,p:A,x:z,z:V,w:H*.49,h:H,paint:(W,B)=>l(U,M,.79+.14*B+.23*S+.041*Math.sin(m))}})}let h=new Lt;return h.setAttribute("position",new dt(t,3)),h.setAttribute("color",new dt(i,3)),h.setIndex(s),h.computeVertexNormals(),h.morphTargetsRelative=!0,h.morphAttributes.position=[new dt(r,3)],zt(n,new ht(h,R1))}function YS(n,e){let t=e==="cat",i=t?[[0,0,0],[-.029,-.078,-.104],[-.174,-.227,-.158],[-.372,-.25,-.167],[-.46,-.075,-.143],[-.412,.17,-.098],[-.338,.202,-.087],[-.3,.177,-.092]]:[[0,0,0],[-.061,-.069,-.104],[-.226,-.093,-.153],[-.371,-.012,-.132],[-.392,.143,-.094],[-.294,.217,-.057],[-.227,.142,-.056],[-.28,.086,-.05]];i.unshift([0,.011,.098]);let s=l=>t?.024*(.92+.16*l)*Math.min(1,Math.sqrt((1-l)*26)):.023*(1-l)+.057*Math.sin(l*ae)**.51,r=(l,c)=>l>(t?.902:.846)+.026*Math.sin(c*5+3*l)?ms(16764591,I1,.65+.32*Math.cos(4*c)):t?l>.58&&Math.cos(l*78)>.57?10449306:ms(C1,6439784,l):ms(6566711,14058575,.58+.28*Math.sin(c*3+l*8)+.1*Math.sin(c));if(ol(n,i,s,l=>s(l)*.89,r,{rings:78,sides:34}),t){let l=Vu(i);for(let c of[.795,.819]){let h=Je(n,0,0,0,.025,.0028,Gs);h.position.copy(l.getPointAt(c)),h.quaternion.setFromUnitVectors(new Ws(0,0,1),l.getTangentAt(c))}return}let o=Vu(i),a=8;for(let l of[.23,.45,.64])for(let c=0;c<a;c++){let h=2*ae*(c/a+l*1.57),u=.024,f=(x,g)=>{let m=o.getTangentAt(x),_=new Ws(m.y,-m.x,0).normalize(),y=new Ws().crossVectors(_,m).normalize();return o.getPointAt(x).addScaledVector(_,Math.cos(h)*(s(x)+g)).addScaledVector(y,Math.sin(h)*(.89*s(x)+g)).toArray()},d=Math.min(.998,l+.186+.038*Math.sin(c*5.35)),p=l>.6;Ea(n,[f(l,-u*.6),f(l+.075,-u*.25),f(d-.046,u*.15),f(d,u*.44)],u,u*.47,p?16768708:r(l,h),p?16776171:r(d-.05,h+.36))}}function jS(n){let e=j(n,0,1.331,.007),t=we(e,0,0,0,.054,.029,Hp,64);t.scale.z=.049;for(let o of[-.014,.014]){let a=Je(e,0,o,0,.054,.00185,Gs,!0);a.scale.y=.91}for(let o=-5;o<=5;o++){let a=o*.31;L(e,.054*Math.sin(a),0,.049*Math.cos(a),.006,.006,.003,o%2?Gs:E1,9e-4,a).rotation.z=ae/4}let i=j(e,0,0,.052);L(i,0,0,0,.024,.024,.007,Gs,.002).rotation.z=ae/4,zt(i,new ht(new Yr(.014),E1),0,0,.005);for(let o of[-1,1])pr(e,[[o*.043,-.006,.032],[o*.041,-.022,.049],[o*.029,-.029,.059]],.00155,Gs),Je(e,o*.029,-.029,.06,.005,.0015,Gs);let s=j(e,0,-.039,.062);s.rotation.x=-.116,Bu(s,[[-.04,.011],[-.036,.015],[.036,.015],[.04,.011],[.04,-.01],[0,-.019],[-.04,-.01]],-.004,.005,Gs,.001);let r=hn(512,146,(o,a,l)=>{o.fillStyle="#271333",o.fillRect(0,0,a,l),o.strokeStyle="#cd93bd",o.lineWidth=4,o.strokeRect(6,6,a-12,l-12),o.fillStyle="#ffeab0",o.textAlign="center",o.font="bold 86px Consolas,monospace",o.fillText("DLF-9574",a/2,103)});return kt(s,0,.001,.0023,.076,.022,_n(r)),ft(e),{g:e,map:r}}function P1(n){let e=j(n.joint.Head,0,-1.352,-.01),t=j(n.joint.Spine,0,-1.026,0),i=j(n.joint.Hips,0,.05,-.112),s=j(i),r=[],o=jS(t),a=["cat","dog","fox","neon"].map(h=>[h,XS(e,h,r)]),l=qS(s),c=["cat","dog"].map(h=>{let u=j(s);return YS(u,h),[h,u]});for(let h of[e,t,i])h.traverse(u=>{u.isMesh&&u.layers.set(1)});return(h,u,f,d,p)=>{let x=!!h&&u>=707;if(n.joint.Lily.visible=!x||h.flower!==!1,e.visible=x&&!!h.ears,t.visible=x&&!!h.collar,i.visible=x&&!!h.tail,!x)return;o.map.repeat.x=p?1:-1,o.map.offset.x=p?0:1;let g=d||u>725&&u<911,m=E(u,726,731)*(1-E(u,908,911));for(let[_,y]of a)y.visible=h.ears===_;for(let[_,y]of c)y.visible=h.tail===_;l.visible=h.tail==="fox",l.morphTargetInfluences[0]=g?.18:.46+.39*Math.sin(1.75*f-.92)+.12*Math.sin(3.5*f);for(let{bar:_,j:y}of r){let v=(.033+.004*y-.003*Math.abs(y))*(d?.8:.68+.31*Math.cos(5.7*f+.84*y));_.scale.y=v,_.position.y=.036+v/2}s.rotation.z=g?0:.048*Math.sin((h.tail==="dog"?3.4:1.75)*f),s.rotation.y=g?0:.088*Math.sin(1.57*f),s.scale.set(1-(l.visible?.102:.062)*m,1,1-.13*m)}}var yo=(n,e,t)=>n+(e-n)*t,L1=(n,e,t)=>n+Math.atan2(Math.sin(e-n),Math.cos(e-n))*t,gs=-1.681,Hu=5.65,Gu=2.62,al=4.72,Wu=3.64+gs-1.526;function D1(n,e){let{x:t,z:i,angle:s,time:r,phase:o,walk:a}=n,{headYaw:l,headPitch:c,yaw:h,pitch:u,zoom:f,focus:d}=e;return{x:t,z:i,angle:s,time:r,phase:o,walk:a,headYaw:l,headPitch:c,yaw:h,pitch:u,zoom:f,focus:d,sec:0,front:!0}}function cl(n){let e=n.sec,t=E(e,0,1.07),i=E(e,.68,1.58),s=E(e,1.61,2.48),r=E(e,Gu,al),o=E(e,al+.06,Hu),a=n.x*(1-t),l=yo(yo(n.z,gs+.675,t),gs+vu(s),i),h=L1(n.angle,0,i)+Math.PI*r,u=yo(n.walk,Math.min(.82,Math.hypot(n.x,n.z-gs-.675)*1.2),E(e,0,.25))*(1-E(e,.79,1.12))+.38*Math.sin(Math.PI*i);return{sec:e,x:a,z:l,sit:s,walk:u,join:o,angle:h,swivel:r,lean:Math.sin(Math.PI*s)}}function Gp(n,e,t){let i=n.boarding;i.sec=Math.min(Hu,i.sec+t);let s=i.sec,{x:r,z:o,walk:a,angle:l,swivel:c,lean:h}=cl(i),u=E(s,0,.78),f=E(s,.8,2.46),d=r-n.x,p=o-n.z,x=Math.hypot(d,p);x>1e-4&&(n.dirX=d/x,n.dirZ=p/x,n.phase+=Math.PI*x/.495),Object.assign(n,{x:r,z:o,angle:l,walk:a,jog:0,stepLength:.495,real:n.real+t,time:yo(i.time,45.99,s/Hu)});let g=yo(i.headPitch,-.19*h-.052*Math.sin(Math.PI*c),u),m=.68+.167*Math.cos(n.real*.34),_=e.third?L1(i.yaw,m,f)+Math.PI*c:yo(i.headYaw,0,u);return Object.assign(e,{yaw:_,headYaw:e.third?0:_,headPitch:g,pitch:e.third?i.pitch*(1-f):g,zoom:yo(i.zoom,1,f),focus:i.focus*(1-u),inspect:0}),s>=Hu}var Xu=`
  uniform float clock,flow;
  float heightAt(vec2 p){
    return .012*sin(p.x*6.3+clock*1.48+.62*cos(p.y*7.4+clock))+
           .009*cos(p.y*9.3-clock*2.4+p.x*4.7)+
           (.005+.009*flow)*sin(length(p)*18.-clock*4.2+sin(p.x*9.));
  }
`;function KS(n,e){let t=new on({transparent:!0,depthWrite:!1,side:Kt,uniforms:e,vertexShader:Xu+`
      varying vec3 vPoint;
      void main(){
        vec3 p=vec3(position.x,0.,-position.y);
        p.y=heightAt(p.xz);
        vPoint=(modelMatrix*vec4(p,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(vPoint,1.);
      }`,fragmentShader:Xu+`
      varying vec3 vPoint;
      uniform float drain;
      void main(){
        vec2 p=vPoint.xz;
        float h=heightAt(p),r=length(p);
        vec3 n=normalize(vec3(h-heightAt(p+vec2(.02,0.)),.02,h-heightAt(p+vec2(0.,.02))));
        vec3 V=normalize(cameraPosition-vPoint);
        float facing=abs(dot(n,V));
        float rim=pow(1.-facing,3.);
        float spec=pow(max(0.,dot(reflect(-V,n),normalize(vec3(.41,.67,-.64)))),30.);
        float rings=sin(42.*r+clock*5.+atan(p.y,p.x)*3.+h*25.);
        float shine=smoothstep(.845,1.,rings)*(.09+.32*drain)+.48*smoothstep(1.14,1.22,r);
        vec3 c=mix(vec3(.012,.18,.32),vec3(.24,.89,1.),rim+.4*n.x)+vec3(.52,1.,1.)*(shine+spec);
        gl_FragColor=vec4(c,.22+.3*rim+.24*shine+.3*spec);
        #include <colorspace_fragment>
      }`});t.forceSinglePass=!0;let i=new jr(0,1.205,100,32);return Ii(n,i,t,0,0,0)}function ZS(n,e){let t=new On,i=new eo;i.index=t.index,i.attributes=t.attributes;let s=1160,r=new Float32Array(s*4),o=9574;for(let c=0;c<r.length;c++)o=Math.imul(1664525,o)+1013904223>>>0,r[c]=o/4294967296;i.setAttribute("seed",new ai(r,4)),i.setAttribute("typeId",new ai(Float32Array.from({length:s},(c,h)=>h<450?0:h<920?1:2),1));let a=new on({transparent:!0,depthWrite:!1,uniforms:e,vertexShader:Xu+`
      attribute vec4 seed;
      attribute float typeId;
      varying vec2 vUV;
      varying float strength,white;
      uniform float level,head,foam,jets,turn,drain;
      void main(){
        float a=seed.x*6.283185,r=.21+sqrt(seed.y)*.92;
        float size=.012+.055*pow(seed.w,4.),y;
        strength=0.;white=0.;
        if(typeId<.5){
          float life=fract(seed.z+clock*(.084+seed.w*.086));
          y=life*max(level,.05);
          a+=clock*(.045+.08*seed.y+drain*.14)+.08*sin(clock*2.1+seed.w*32.);
          r+=.052*sin(seed.z*19.+clock*1.74);
          strength=smoothstep(.05,.26,level)*smoothstep(0.,.11,life)*(1.-smoothstep(.93,1.,life));
          size*=.52+.71*flow;
        }else if(typeId<1.5){
          a+=clock*.21+drain*1.23;
          r=mix(.47,1.165,seed.y)+.043*sin(6.*a+clock*1.5);
          vec2 p=vec2(cos(a),sin(a))*r;
          y=level+heightAt(p)+.014*seed.z;
          strength=foam*(.63+.37*cos(a*7.+clock));
          white=.64;
          size=.023+.059*seed.w;
        }else{
          float f=fract(seed.z+clock*(2.+seed.y*.68));
          a=floor(seed.x*12.)*.52359878-turn+(seed.y-.5)*(.028+f*.18);
          r=.865-.64*f;
          y=head-.029-.055*f-f*f*(.09+.18*seed.w);
          strength=jets*sin(f*3.14159);white=.82;size=.011+.014*seed.w;
        }
        vec4 centre=modelViewMatrix*vec4(cos(a)*r,y,sin(a)*r,1.);
        strength*=smoothstep(.19,.59,-centre.z)*(.51+.47*seed.w);
        centre.xy+=position.xy*size;
        vUV=uv*2.-1.;
        gl_Position=projectionMatrix*centre;
      }`,fragmentShader:`
      varying vec2 vUV;
      varying float strength,white;
      void main(){
        vec2 q=vUV;
        float r=length(q);
        if(r>1.||strength<.012)discard;
        float sparkle=1.-smoothstep(.045,.245,length(q-vec2(-.41,.51)));
        float glint=1.-smoothstep(.01,.14,length(q-vec2(.38,-.61)));
        float rim=exp(-12.*abs(r-.79));
        vec3 c=mix(vec3(.045,.46,.76),vec3(.57,1.,1.),white+.28*q.y)+rim*.51+sparkle+glint;
        float opacity=.073+.38*white+.7*rim+sparkle+glint;
        gl_FragColor=vec4(c,strength*min(1.,opacity)*(1.-smoothstep(.85,1.,r)));
        #include <colorspace_fragment>
      }`}),l=zt(n,new ht(i,a));return l.frustumCulled=!1,l.renderOrder=3,l}function N1(n){let e=Object.fromEntries(["clock","flow","level","head","foam","jets","turn","drain"].map(r=>[r,{value:0}])),t=KS(n,e),i=ZS(n,e);t.renderOrder=2;let s=Ii(n,new rr(1.205,1.205,1,80,1,!0),new St({color:2726845,transparent:!0,opacity:.12,side:Kt,depthWrite:!1}),0,0,0);return(r,o,a,l)=>{let{surface:c,foam:h,jets:u,brush:f,drain:d,agitate:p}=r,x={level:c,clock:o,head:f,turn:a,flow:p+.43*u,drain:d,foam:h,jets:u};for(let g in x)e[g].value=x[g];t.position.y=c,t.visible=r.fill>.005,s.position.y=c*.5,s.scale.y=c,s.visible=t.visible&&l,i.visible=u>.001||h>.001}}function U1(n,e){let t,i=new _e,s=new Br,r=new Rs,o={source:{value:null},eye:{value:new D},world:{value:new et},ratio:{value:1},clock:{value:0},flow:{value:0},level:{value:0},drops:{value:0},motion:{value:1},mixIn:{value:0}},a=new on({depthWrite:!1,depthTest:!1,uniforms:o,vertexShader:`
      uniform mat4 world;
      varying vec2 tex;
      varying vec3 ray;
      void main(){
        tex=uv;
        ray=(world*vec4(position.xy,1.,1.)).xyz;
        gl_Position=vec4(position.xy,0.,1.);
      }`,fragmentShader:Xu+`
      varying vec2 tex;
      varying vec3 ray;
      uniform sampler2D source;
      uniform float ratio,level,drops,motion,mixIn;
      uniform vec3 eye;
      vec3 beads(vec2 q,float t){
        q.y+=t*.31;
        vec2 cell=floor(q),p=fract(q)-.5;
        float seed=fract(sin(dot(cell,vec2(14.839,27.31)))*9352.6);
        p.x+=.56*(seed-.5);
        p.y+=.13*sin(2.*t+seed*11.);
        p.y*=.75;
        float r=.034+.145*seed*seed;
        float wet=smoothstep(.54,.83,seed)*(1.-smoothstep(.76*r,r,length(p)));
        return vec3(p*wet,wet*(.38+2.3*p.y));
      }
      void main(){
        vec3 dir=normalize(ray);
        float b=dot(eye.xz,dir.xz);
        float f=max(.0001,dot(dir.xz,dir.xz));
        float d=(-b+sqrt(b*b+f*max(.01,1.45-dot(eye.xz,eye.xz))))/f;
        vec3 hit=eye+d*dir;
        float cut=level+heightAt(hit.xz)-hit.y;
        float inside=smoothstep(-.044,.044,level-eye.y);
        float sub=smoothstep(-.024,.024,cut);
        float wet=mix(sub,inside,.38);
        vec2 uv=tex;
        vec2 q=(tex-.5)*vec2(ratio,1.);
        float edge=exp(-abs(cut)*51.);
        vec2 wobble=vec2(sin(q.y*26.+clock*1.67+sin(8.*q.x)),cos(q.x*21.+.94*clock+q.y*12.));
        uv+=mixIn*motion*wobble*(.0014*wet+.001*flow+.006*edge);
        uv.y+=edge*.012*mixIn*motion;
        vec3 drop=vec3(0.);
        if(drops>0.){
          drop=(beads(q*8.5,clock)+.58*beads(q*17.2+3.9,clock*.73))*drops;
          uv+=drop.xy*.14*motion;
        }
        vec3 c=texture2D(source,clamp(uv,.001,.999)).rgb;
        float rayX=hit.x*.69+hit.z*.28+dir.y*.36;
        float caustic=sin(rayX*16.+clock+sin(9.*hit.y-clock*.7))+sin(13.*hit.y+sin(11.*rayX+clock*.7));
        float shafts=pow(.5+.5*sin(rayX*22.+sin(13.*rayX-clock*.68)+clock*.4),6.);
        float glow=.09*shafts*smoothstep(-.4,.51,dir.y)+.028*pow(max(0.,1.-abs(caustic)),6.);
        float vignette=smoothstep(.15,.76,length(tex-.5));
        vec3 tint=c*vec3(.68,.96,1.06)+vec3(.012,.35,.49)*(.086+.12*vignette+glow*2.);
        c=mix(c,tint,mixIn*wet);
        c+=mixIn*edge*vec3(.21,.76,.9)*(.55+.33*wobble.x);
        c+=drop.z*vec3(.21,.36,.44);
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`}),l=zt(r,new ht(new On(2,2),a));return l.frustumCulled=!1,(c,h,u,f,d)=>{if(!u||u.fill<.002&&u.dry<.002){t&&(t.dispose(),t=null,o.source.value=null),n.render(c,h);return}n.getDrawingBufferSize(i);let p=Math.min(1,(e?1152:1920)/Math.max(i.x,i.y)),x=Math.round(i.x*p),g=Math.round(i.y*p);t?(x!==t.width||g!==t.height)&&t.setSize(x,g):(t=new Nn(x,g,{samples:e?0:2,colorSpace:Ht}),o.source.value=t.texture),o.world.value.makeRotationFromQuaternion(h.quaternion).multiply(h.projectionMatrixInverse),o.eye.value.copy(h.position),o.ratio.value=h.aspect,o.clock.value=f,o.motion.value=d?0:1,o.level.value=u.surface,o.flow.value=u.agitate+.43*u.jets,o.drops.value=u.dry*(d?0:1),o.mixIn.value=Math.min(1,u.fill*10);let m=n.getRenderTarget();n.setRenderTarget(t);try{n.render(c,h)}finally{n.setRenderTarget(m)}n.render(r,s)}}function qu(n,e,t){let i=j(n,e,0,t,ae);we(i,0,.138,0,.23,.27,vt),Je(i,0,.243,0,.22,.015,je,!0),L(i,0,.309,-.07,.75,.174,.512,qt,.076),L(i,0,.383,0,.497,.088,.512,ot,.044),L(i,0,.376,.255,.42,.007,.003,He),L(i,0,.863,-.25,.67,1.06,.181,qt,.067),L(i,0,.896,-.195,.539,.928,.16,Ge,.071);for(let s of[-1,1])L(i,s*.338,.471,.025,.101,.465,.686,qt,.044),L(i,s*.246,.417,.014,.072,.066,.421,Ge,.031),L(i,s*.338,.704,.069,.091,.026,.522,He,.009),L(i,s*.278,.998,-.122,.011,.67,.019,je);return fs(i,0,.008,0,1.95,1.47),L(i,.338,.728,.281,.104,.033,.114,Ge,.014),we(i,.338,.75,.281,.037,.012,at),Je(i,.338,.748,.281,.043,.003,ut,!0),Et(i,.338,.759,.281,ui,.174,.134,.41),i}function F1(n,e){let t=j(n),i=j(t),s=qu(t,0,gs),r=j(t);s.rotation.y=0,ft(s),Ma(i,10,12,-.24,1,Dt(3163484,.42,.25)),L(i,0,3.71,0,10,.18,12,Ge);for(let h of[-1,1]){L(i,h*4.91,1.8,0,.256,3.59,12,vt);for(let u of[-5,-3,-1,1,3,5])L(i,h*4.738,1.793,u,.1,3.42,1.955,ot),L(i,h*4.66,1.534,u-1,.056,2.889,.026,h<0?at:je);for(let u of[1,3,5])L(i,h*1.98,3.49,u,2.88,.19,.3,He,.04),L(i,h*1.98,3.38,u,2.63,.025,.21,vn);L(i,h*.73,.012,2.786,.026,.009,5.47,je),L(i,h*4.61,.14,0,.14,.263,11,He)}L(i,0,1.76,5.23,9.89,3.6,.113,vt),L(i,0,1.76,-5.336,9.89,3.6,.121,vt),L(i,0,3.2,.005,9.88,.8,.45,Ge),Xt(i,0,3.21,.234,2.957,"\u4EBA \u5076 \u7F8E \u5BB9 \u5B9E \u9A8C \u5BA4","D O L L I F Y    /    B E A U T Y    L A B");for(let h=-1;h<=1;h++){let u=h*3.14,f=j(i,u,0,0);for(let d of[-1,1])L(f,d*1.417,1.42,-2.5,.196,2.91,5.33,ot),L(f,d*1.398,1.396,.168,.191,2.847,.15,He,.036),L(f,d*1.398,1.387,.252,.037,2.47,.029,h?at:je);if(L(f,0,2.77,-2.46,3.01,.16,5.06,Ge),L(f,0,2.675,-1.96,.17,.03,3.37,vn),L(f,0,1.38,-4.71,2.835,2.76,.18,Ge),h||(dr(r,e,0,1.248,-3.64,0,2.208,2.238),L(f,0,1.383,-4.18,2.66,2.76,.86,vt)),h&&qu(f,0,gs),L(f,0,2.461,.063,1.22,.289,.129,Ge,.035),Xt(f,0,2.46,.135,1.086,"0"+(h+2)+"  /  "+(h?"\u4F7F\u7528\u4E2D":"\u7A7A   \u4F4D"),h?"OCCUPIED":"AVAILABLE",h?"#ff82ad":"#73fcff","#101626",57),h){let d=ho(2767699,.72);L(f,0,1.26,.007,2.596,2.54,.052,d);for(let p=-4;p<5;p++)L(f,.27*p,1.19,.045,.01,2.36,.017,vt)}else{Je(f,0,.015,-1.68,.708,.012,je,!0);for(let d=0;d<24;d++){let p=j(f,0,0,gs,d*ae/12);L(p,0,.016,.667,.018,.007,d%3?.039:.067,d%3?He:at)}}}for(let h=0;h<3;h++)for(let u of[-1,1])L(i,.119*u,.014,.36+h*.477,.304,.014,.064,je,0,.54*u);let o=j(i,3.942,0,2.42,-ae/2);L(o,0,.469,0,2.23,.94,1.027,ot,.044),L(o,0,.957,0,2.36,.102,1.11,ln,.026),L(o,0,.868,.531,2.12,.025,.026,at),L(o,0,1.343,0,.08,.71,.12,He),L(o,0,1.58,0,1.24,.74,.16,Ge,.046),Xt(o,0,1.68,.083,1.068,"\u4ECA\u65E5\u5DF2\u6253\u5361","CHECKED IN  \u2022  2 PT"),Xt(o,0,1.421,.083,.94,"\u5019\u8865\u5165\u804C   /   0 of 6","#   STAFF   ID    019","#ffc3d9");let a=j(i,-4.635,1.738,2.75,ae/2);L(a,0,0,-.04,3.32,1.35,.08,Ge,.033),Xt(a,0,0,.009,2.85,"DOLLIFY    /    02","BEAUTY LAB    \xB7    RECEPTION","#f3e6dd","#101926");for(let h of[-.57,.57])L(a,0,h,.006,3.14,.012,.012,at);let l=y1(t,i,r);ft(r),ft(i);let c=Pi(t,370,[2.98,2.72,3.33],16755920,.386);return c.position.set(0,1.22,-2.718),en(t,1.03,2.17,-1.547,Ci,3.75,4.28),en(t,-2.306,2.23,1.316,ui,4.87,4.47),{root:t,turntable:s,update(h,u,f){s.rotation.y=ae*(f?.swivel||0),r.position.z=Wu*(f?.sit||0),l(h,u,f),c.visible=h>57&&h<176,c.rotation.y=.11*u,c.material.opacity=.313*E(h,57,66)*(1-E(h,167,177))}}}function O1(n,e){let t=j(n),i=j(t);Ma(i,10,10,0,1,ot),L(i,0,3,0,10,.2,10,Ge);for(let m=0;m<8;m++){let _=j(i,0,0,0,m*ae/4);L(_,0,1.5,-3.28,2.769,3.06,.217,us),L(_,0,1.587,-3.086,2.472,1.694,.269,vt,.069),L(_,0,1.593,-2.91,2.217,1.445,.108,ot,.024),kt(_,0,2.283,-2.847,2.18,.078,Xi);for(let y of[-1,1])L(_,y*1.058,1.556,-2.843,.021,1.257,.021,je),we(_,y*1.19,1.47,-2.65,.076,3.027,He);for(let y=0;y<8;y++)L(_,0,1.043+y*.142,-2.795,1.906,.037,.066,Ge);if(m!==0&&L(_,0,1.43,-2.69,.164,1.12,.15,vt),Xt(_,0,2.27,-2.61,1.42,m?"WASH    /    0"+m:"\u6E05 \u6D17 \u5DE5 \u5E8F","A.M.A.S.    DECONTAMINATION"),L(_,0,.63,-2.285,2.571,.08,.108,ut,.038),L(_,0,2.72,-2.77,1.426,.064,.123,vn),Et(_,0,2.68,-2.67,Ci,2.18,.78,.33),m!==0&&L(_,0,1.42,-1.246,1.006,2.963,.015,ho(2719381,.037)),m%2===1){we(_,0,1.43,-1.242,.025,2.86,He,12),we(_,0,1.43,-1.217,.007,2.78,je,8);for(let y of[.18,2.66])we(_,0,y,-1.242,.062,.19,ut)}}let s=dr(t,e,0,1.355,-1.62,0,2.12,2.54);ft(s),Xt(i,0,2.782,-1.58,1.22,"\u51C0 \u5316 \u8231    /    04","A.M.A.S.     \xB7     PURIFICATION");let r=new St({color:Ci}),o=j(t),a=[];for(let m of[-1,1]){let _=j(i,m*1.21,1.39,-1.54,m*-.21);L(_,0,0,0,.21,2.68,.17,vt,.036),L(_,0,0,.09,.135,2.56,.033,Ge,.012);for(let S=0;S<41;S++){let w=S%5===0;L(_,m*-.021,-1.17+S*.058,.118,w?.066:.036,w?.008:.004,.01,w?vn:ln)}for(let S of[-1.18,1.18])L(_,0,S,.129,.14,.022,.012,r);L(_,m*.033,-.04,.121,.017,2.42,.012,us),a.push(L(t,m*1.219,0,-1.398,.021,1,.018,r));for(let S of[.16,2.49]){let w=j(i,m*1.07,S,-1.58);L(w,0,0,0,.07,.22,.079,He,.012),L(w,0,0,.046,.021,.144,.009,r)}let y=j(i,m*1.27,0,0);L(y,0,1.42,0,.132,2.84,.148,Ge,.032);for(let S of[-1,1])we(y,0,1.44,.083*S,.021,2.75,He,12);let v=j(o,m*1.205,0,0);L(v,0,0,0,.2,.174,.233,vt,.031),L(v,0,0,.121,.092,.038,.014,r),we(v,-.093*m,0,0,.054,.15,ut,24).rotation.z=ae/2}for(let m of[.024,2.781]){we(i,0,m,0,1.19,.06,Ge,64);for(let _ of[.47,.84,1.119,1.19])Je(i,0,m+.029*(m>1?-1:1),0,_,.012,_===.84?je:He,!0);for(let _=0;_<40;_++){let y=j(i,0,m+(m>1?-.034:.034),0,_*ae/20);L(y,0,0,.98,.072,.011,.182,us),_%5===0&&L(y,0,0,.727,.027,.013,.097,r)}}ft(i);let l=j(o),c=N1(t);Je(o,0,0,0,1.092,.032,He,!0),Je(l,0,0,0,1.025,.041,vt,!0);for(let m of[-.034,.034])Je(l,0,m,0,1.007,.009,r,!0);let h=new St({color:9367295,transparent:!0,opacity:0,depthWrite:!1,blending:dn}),u=new Hi(new gc(.063,.61,9,1,!0),h,12);l.add(u);for(let m=0;m<12;m++){let _=j(l,0,0,0,m*ae/6);L(_,0,0,.984,.136,.099,.14,Ge,.019),L(_,0,0,1.057,.085,.036,.012,m%3?r:at);for(let[v,S,w,A]of[[.92,.044,.093,ln],[.874,.039,.029,ut],[.855,.028,.015,r]])we(_,0,-.009,v,S,w,A,16).rotation.x=ae/2-.22;let y=new Pt;y.position.set(0,-.095,.556),y.rotation.x=ae/2-.27,y.updateMatrix(),_.updateMatrix(),u.setMatrixAt(m,new et().multiplyMatrices(_.matrix,y.matrix))}ft(l);let f=en(t,.673,.22,-.51,5492735,2,2.79),d=en(t,-.7,2.291,-.96,Ci,3.194,3.28);en(t,.5,.413,1.5,ui,1.42,3.13);let p=new Ne(Ci),x=new Ne(8454066),g=new Ne(16757874);return{root:t,mirror:s,update(m,_,y,v){let{fill:S,jets:w,brush:A,agitate:T,drain:b,finish:M}=m;o.position.y=A,l.rotation.y=v?0:_*.56+.51*Math.sin(.64*_),u.visible=w>.001,h.opacity=.19*w,r.color.copy(p).lerp(g,b).lerp(x,M);for(let I of a)I.scale.y=.055+S*2.25,I.position.y=.155+I.scale.y*.5;f.position.set(.73*Math.cos(_),A,.73*Math.sin(_)),f.intensity=.72+w*2.52+T*1.22,d.intensity=2.34+.73*S+.36*Math.sin(3.1*_)*S,c(m,_,l.rotation.y,y)}}}function JS(n,e){let t=j(n,0,1.57,-5.36),i=j(t),s=[],r=Qt(9592963),o=Qt(3154486);kt(t,0,0,-.317,8.7,3.66,e);for(let f of[-1,1]){let d=j(t,0,0,-.201);L(d,f*1.38,0,0,2.76,3.92,.148,Ge),L(d,f*.043,0,.094,.086,3.55,.054,ut);for(let p of[-1,1]){L(d,f*1.12,1.38*p,.08,2.2,.026,.066,ut),L(d,f*1.22,1.42*p,.08,2.2,.013,.043,r);let x=L(d,f*.84,p*.817,.08,.044,.994,.023,He);x.rotation.z=f*p*.76}for(let p of[.11,1.51,1.582])L(d,f*p,0,.082,.017,3.61,.031,r);for(let p=-3;p<=3;p++)L(d,f*(.29-.037*Math.abs(p)),p*.11,.095,.023,.054,.025,ut);ft(d),s.push([d,f])}for(let f of[1.066,1.156,1.206,1.252])Je(i,0,0,0,f,.018,f===1.156?o:ut);for(let f=0;f<72;f++){let d=f*ae/36,p=j(i);if(p.rotation.z=d,L(p,0,1.102,.014,f%6?.012:.028,f%6?.05:.136,.021,f%6?r:o),f%9===0){let x=L(p,0,1.207,.044,.108,.108,.044,ut);x.rotation.z=ae/4,L(p,0,1.207,.072,.074,.074,.022,o).rotation.z=ae/4}}ft(i);let a=Et(t,0,.04,.164,16760490,2.89,2.44,0),l=en(t,0,.66,.51,16760723,0,4.4),c=new Ne(5321538),h=new Ne(16764292),u=new Ne(16774097);return(f,d)=>{let p=E(f,900.6,904.96),x=E(f,904.85,909.62);i.rotation.z=d?0:-p*ae*.5+.12*E(f,904.73,905.27),i.position.z=.15*p,r.color.copy(c).lerp(h,p*.82),o.color.copy(c).lerp(u,E(f,901.47,904.55));for(let[g,m]of s)g.position.x=m*2.55*x;a.material.opacity=.37*E(f,904.47,906.53)*(1-E(f,907,909.16)),l.intensity=p*2.12+3*x}}function k1(n,e){let t=j(n),i=j(t),s=j(i),r=JS(i,e),o=Array.from({length:5},(d,p)=>Qt(p%2?16756325:ui)),a=o.map(d=>d.color.clone()),l=new Ne(2168101);Ma(s,8,12,0,2,us);for(let d of[-1,1]){L(s,d*2.66,1.931,0,.307,4,12,Ge);for(let p of[.17,2.6])L(s,d*2.41,p,0,.064,.017,12,ut);for(let p=-5;p<6;p+=2)L(s,d*2.363,1.387,p,.248,2.306,1.49,ot),L(s,d*2.123,1.8,p,.074,.106,.132,o[Math.max(0,(3-p)/2)])}L(s,0,1.741,-5.8,5.33,3.6,.211,ot);for(let d of[-1,1]){for(let p=0;p<5;p++){let x=j(s,d*1.973,1.263,4-p*2,-d*ae/2);L(x,0,0,0,1.326,2.087,.503,Ge,.04);for(let g of[-1,1])L(x,g*.62,0,.266,.081,2.029,.111,p%2?ut:13140130,.02),L(x,g*.57,0,.303,.014,1.982,.011,o[p]),L(x,0,g*.994,.277,1.275,.078,.066,He),L(x,g*.62,0,.14,.019,1.908,.02,o[p]);L(x,0,0,.254,1.132,1.918,.019,7619426),Xt(x,0,.293,.277,1.01,"DLF \u2013 "+(9560+4*(d+1)+p),"IN TRANSIT","#ffe3cf","#1e1323");for(let g=0;g<7;g++)L(x,0,-.678+.065*g,.277,.869,.024,.022,vt);Xt(x,0,.701,.278,.625,"\u2191\u3000 \u2191\u3000 \u2191","","#fbd8e9",null,123)}for(let p=0;p<20;p++)L(s,d*.939,.017,4.85-p*.511,.105,.025,.149,ut)}L(s,0,.024,0,1.592,.044,12,ot);let c=j(t);for(let d of[-1,1])for(let p=0;p<28;p++)L(c,d*.774,.051,6-p*.48,.039,.009,.223,Cn);ft(c);let h=j(t),u=zp(h);u.pack.rotation.y=ae,u.pack.position.y=-.09,u.update(763);let f=[-1,1].map(d=>en(t,d*1.044,2.42,-1.97,16757974,2.35,4.8));return ft(s),{storage:t,frame:h,update(d,p){let x=E(d,899.5,910.65),g=E(d,899,900.38);i.position.z=x*(p?1.65:3.87),c.position.z=(Math.min(d,899)*.45+i.position.z)%.48;for(let m=0;m<o.length;m++)o[m].color.copy(a[m]).lerp(l,E(d,899.1+.83*m,899.71+.83*m));for(let m of f)m.intensity=2.35-2*E(d,900.1,905.4);return r(d,p),p?0:.045*g-.017*(E(d,900.37,900.61)-E(d,900.61,900.97))}}}var Wp=(n,e,t)=>{let i=Math.min(1,Math.max(0,(n-e)/(t-e)));return i*i*(3-2*i)};function Yu(n){if(n<180||n>=265)return null;let e=(d,p,x,g)=>Wp(n,d,p)-Wp(n,x,g),t=e(190,205,235,249),i=.026+2.23*t,s=e(199,205,235,242),r=e(189,190.35,195.2,196.7)+e(213.2,215.4,221.5,223.4),o=e(203,205.9,209,212)+e(214,219,226,231),a=e(235,236.6,246,250),l=e(195,197,202,204.8),c=2.64-2.37*e(187.2,195.1,197,205)+.15*l-2.33*e(211.4,218.45,219,226.6)-2.36*e(233.4,248.7,250.2,255.6),h=e(190.3,195,244,249)*(.44+.56*o),u=e(240,241.4,249.5,256.5),f=Wp(n,251,253);return{fill:t,surface:i,rise:s,jets:r,agitate:o,drain:a,brush:c,foam:h,dry:u,finish:f}}var B1=[[181.22,"carriage",.27,.94,-.28],[183.82,"stop",.29,1.12],[187.3,"lower",.31,.83,.14],[189.34,"mist",.26,1.14,-.56],[190.75,"water",.42,.93,.41],[194.4,"magnet",.19,.9],[196.26,"water",.29,.86,-.44],[199.82,"burst",.63,.93,-.26],[200.33,"pearl",.56,1.17,.32],[203.38,"pearl",.42,1.24,.48],[206.8,"burst",.34,1.08,-.32],[211.72,"button",.16,1.15],[213.44,"lower",.18,1.08,-.25],[215.18,"water",.31,.83,.43],[217.61,"pearl",.42,.85,-.55],[219.22,"burst",.38,1.07,.37],[222.56,"burst",.43,.86,-.49],[224.4,"pearl",.39,1.21,.32],[226.36,"burst",.35,1.23,-.48],[229.61,"pearl",.27,.91,.52],[233.52,"magnet",.28,.95],[235.2,"press",.32,.81,-.25],[237.34,"water",.33,.72,.38],[240.85,"burst",.52,.89,-.11],[242.06,"water",.36,1.14,-.37],[245.96,"water",.26,.87,.37],[249.36,"latch",.3,1.12],[250.15,"fan",.26,.85],[252.43,"pass",.31,1.11],[255.53,"stop",.3,1.16],[258.82,"carriage",.25,.92]];var Ca=Dt(1054253,.28,.35),vo=Dt(2696259,.41,.36),tn=Dt(15251073,.72,.23),ju=Dt(5447490,.11,.68),mr=Qt(16039559),Zi=Qt(16772039),$S=Qt(14543103);function QS(){return _n(hn(2048,768,(n,e,t)=>{let i=9574,s=()=>(i=i*16807%2147483647)/2147483647,r=n.createLinearGradient(0,0,0,t);for(let[o,a]of[[0,"#09112f"],[.32,"#242b60"],[.64,"#795682"],[.8,"#e78a91"],[1,"#372443"]])r.addColorStop(o,a);n.fillStyle=r,n.fillRect(0,0,e,t);for(let o=0;o<900;o++){let a=s()*e,l=s()*t*.7;n.fillStyle="rgba(230,237,255,"+(.18+s()*.75)+")",n.beginPath(),n.arc(a,l,.41+s()*1.38,0,ae*2),n.fill(),o%29===1&&(n.fillRect(a-.65,l-4,.95,8),n.fillRect(a-4,l-.55,8,.85))}for(let o=0;o<3;o++)for(let a=0;a<e;){let l=17+s()*56,c=t*(.38+.147*o+s()*.315),h=["#4a3c64","#282a52","#131c39"][o];n.fillStyle=h,n.fillRect(a,c,l,t-c),s()<.39&&(n.fillRect(a+l*.2,c-9,l*.6,10),n.fillRect(a+l*.54,c-42,1.2,35));for(let u=c+7;u<t;u+=10)for(let f=4;f<l-5;f+=8)s()<.49&&(n.fillStyle=s()<.65?"#ffce99a9":"#a3bdffc4",n.fillRect(a+f,u,4.6,3));a+=l+s()*8}}))}function z1(n,e,t,i){for(let[s,r,o]of[[.051,.044,Ca],[.05,.017,tn],[0,.009,i]]){Ii(n,new Kr(e+s,r,7,48,ae),o,0,t,-s);for(let a of[-1,1])we(n,a*(e+s),t/2,-s,r,t,o,10)}}function Ra(n,e,t,i,s,r){let o=Ii(n,new Yr(s,0),r,e,t,i);return o.scale.set(.49,1,.49),o}function e3(){return hn(1024,1024,(n,e,t)=>{let i=n.createRadialGradient(512,512,10,512,512,708);i.addColorStop(0,"#52425a"),i.addColorStop(.47,"#282a46"),i.addColorStop(1,"#12152a"),n.fillStyle=i,n.fillRect(0,0,e,t),n.translate(e/2,t/2);for(let s of[86,97,143,145,292,300,410,494])n.beginPath(),n.arc(0,0,s,0,2*ae),n.strokeStyle="#c4986b",n.lineWidth=s===292?2:1,n.stroke();for(let s=0;s<32;s++){n.rotate(ae/16),n.strokeStyle="#ceb0907a",n.lineWidth=.85,n.beginPath(),n.moveTo(0,97),n.quadraticCurveTo(-41,184,0,291),n.quadraticCurveTo(41,184,0,97),n.stroke(),n.fillStyle="#cda984b2",n.beginPath();for(let[r,o]of[[0,294],[-4,321],[0,385],[4,321]])n.lineTo(r,o);n.fill(),n.fillStyle="#ffffff13",n.fillRect(0,300,1,480)}})}function V1(n){return _n(hn(1024,300,(e,t,i)=>{let s=n?"#90e6d5":"#ffdcad";e.fillStyle="#12162d",e.fillRect(0,0,t,i),e.strokeStyle=s,e.lineWidth=3,e.strokeRect(8,8,t-16,i-16),e.fillStyle=s,e.font="600 36px Consolas,monospace",e.fillText("DLF   /   "+ps,50,69),e.textAlign="right",e.font="bold 56px Georgia,serif",e.fillText("\xA5 2,559,580",t-51,86),e.textAlign="left",e.font='bold 86px "SimSun",serif',e.fillText("\u51B7 \u73DE",48,174),e.fillRect(49,202,922,2),Hs(e,371,114,593,59),e.textAlign="center",e.font='bold 39px "Microsoft YaHei",sans-serif',e.fillText(n?"\u56DE\u6536\u7533\u8BF7\u4E2D   \xB7   \u518D\u6B21\u89E6\u78B0\u53D6\u6D88":"\u661F \u6708 \u9650 \u5B9A     /     AMETHYST",512,261)}))}function H1(n){let e=j(n),t=j(e),i=j(e),s=QS(),r=new sn({map:e3(),metalness:.13,roughness:.65});kt(t,0,0,0,13.2,13.2,r).rotation.x=-ae/2,L(t,0,5.41,0,13.2,.18,13.2,Ca);for(let y of[-1,0,1,2]){let v=j(t,0,0,0,y*ae/2);kt(v,0,2.71,-6.37,13.12,5.44,s);for(let S of[.08,.45,4.86,5.21])L(v,0,S,-6.13,13,.16,.19,vo),L(v,0,S+.086,-6.015,13,.016,.034,mr);L(v,0,.26,-6.146,13,.434,.194,Ca);for(let S=-2;S<=2;S++){let w=j(v,S*2.48,0,-6);z1(w,1.12,3.39,tn);for(let A of[-1,1]){let T=A*1.203;we(w,T,2.51,0,.121,5.07,vo,16);for(let b of[.6,3.41,4.72])we(w,T,b,0,.149,.063,tn,16);L(w,T,2.05,.125,.018,2.4,.018,mr)}we(w,0,4.38,0,.006,.935,tn,8),Ra(w,0,3.81,0,.113,Zi)}}let o=_n(hn(128,384,(y,v,S)=>{let w=y.createRadialGradient(v/2,0,0,v/2,0,v/2);w.addColorStop(0,"#ffe1b794"),w.addColorStop(1,"#d4a4af00"),y.scale(1,5.9),y.fillStyle=w,y.fillRect(0,0,v,S)}),!0);o.blending=dn;for(let y of[-4.7,-2.25,0,2.25,4.7])kt(t,y,.008,-2.9,2.15,4.9,o).rotation.x=-ae/2;((y,v,S,w)=>{for(let[A,T,b,M]of[[1,.32,.61,Ca],[.98,.64,.033,mr],[.935,.795,.3,vo],[.91,.968,.04,tn],[.88,.994,.026,ju]])we(t,y,v*T,S,w*A,b*v,M,64);Je(t,y,v+.002,S,w*.837,.009,Zi,!0),fs(t,y,v+.01,S,1.2,.79),Et(i,y,v+.02,S,14722684,1.427,.126,.15)})(0,.18,1.16,.988);let l=j(t,0,0,3.12,ae);L(l,0,2.55,-.82,5.48,5.3,.26,Ca);for(let y=-25;y<=25;y++){let v=y/25;we(l,2.57*v,2.62,-.534+.689*v*v,.074,5.25,y%5?vo:ju,14)}for(let y of[-1,1])for(let v=0;v<10;v++){let S=j(l,y*.79,1.18,-.008);S.rotation.z=-y*(.066+v*.071),L(S,0,1.026,0,.01,2.13,.011,v%3?tn:mr),Ra(S,0,2.18,0,.068,v%3?tn:Zi)}for(let[y,v,S]of[[.941,.012,tn],[.909,.008,mr],[.807,.005,tn]])Je(l,0,1.399,.072,y,v,S).scale.y=1.252;Ra(l,0,2.49,.093,.098,Zi);for(let y of[-1,1]){let v=y*2.11,S=-2.34,w=j(t,v,0,S,-y*.43),A=j(w,0,0,.001);A.position.z=-.584,z1(A,.817,1.835,Zi),Je(A,0,1.789,.04,.485,.009,tn),Je(A,0,1.789,.04,.452,.005,mr);for(let T=-7;T<=7;T++){let b=j(A,0,1.789,.038);b.rotation.z=T*ae/14,L(b,0,.578,0,.009,.147+Math.abs(T%2)*.087,.007,Zi)}for(let T of[-1,1])for(let b=0;b<5;b++){let M=2.56+.144*b;we(A,T*(.876+.062*b),M/2,-.19,.063,M,ju,14)}for(let T of[.16,.243,.402])L(A,0,T,0,1.69,.028,.088,tn);for(let T=-4;T<=4;T++)we(A,T*.192,.32,0,.01,.54,tn,8);zt(i,new $r(16768970,6.7,4,.47,.7,1.7),v,2.74,S+.45).target=zt(i,new Pt,v,.31,S),Et(i,v,2.51,S-.19,16763796,1.16,.412,.4);for(let T=0;T<8;T++){let b=j(t,y*(4.2+T*.164),0,-3.42+.12*T);we(b,0,2.56,0,.138,5.16,T%2?vo:ju,12),we(b,0,.983,0,.149,.087,tn)}}let c=j(e,0,1.369,-.647);c.scale.set(.761,.761,1);for(let[y,v,S]of[[1.09,.043,Ca],[1.11,.012,tn],[1.055,.019,mr],[1.02,.011,tn],[1,.007,Zi]])Je(c,0,0,0,.689*y,v,S).scale.y=1.254;for(let y of[-1,1]){L(c,y*.583,-1.142,-.041,.043,1.255,.084,tn,.02);for(let v=0;v<4;v++){let S=(.86+.107*v)*y,w=.018+.115*Math.cos(v*1.6);we(c,S,1.58+w,0,.0036,2.83,tn,6),Ra(c,S,.071+w,0,.098,v%2?tn:Zi),Et(c,S,.079+w,.04,16768698,.31,.63,.195)}}for(let y=-5;y<=5;y++){let v=j(c);v.rotation.z=y*.093;let S=.31-.037*Math.abs(y);L(v,0,.936+S*.48,0,.012,S,.01,mr),Ra(v,0,.952+S,0,.041,Zi)}we(c,0,-1.737,0,.751,.113,vo,48),c.updateWorldMatrix(!0,!1);let h={world:c.matrixWorld.clone(),width:1.385,height:1.736,oval:!0},u=j(e);L(u,0,0,-.026,1.035,.323,.046,tn,.021);let f=kt(u,0,0,0,1,.297,V1(!1)),d=f.material,p=V1(!0),x=j(e,0,0,-.602);we(x,0,.46,0,.022,.921,tn),we(x,0,.046,0,.239,.091,vo,48),Je(x,0,.087,0,.212,.012,tn,!0);for(let y of[u,x])y.traverse(v=>v.layers.set(3));let g=j(e,0,0,-1.66);for(let[y,v]of[[1.67,3.46],[1.32,3.61],[.917,3.78]]){Je(g,0,v,0,y,.033,tn,!0),Je(g,0,v-.04,0,y,.011,Zi,!0);for(let S=0;S<30;S++){let w=j(g,0,v,0,S*ae/15),A=.135+.214*Math.pow(Math.cos(S*ae/5),2);we(w,0,-A/2,y,.0045,A,tn,6),Ra(w,0,-A,y,.075,S%2?Zi:$S)}}let m=Pi(e,196,[9,4.1,6.7],16765338,.045),_=en(i,0,2.53,.151,16768447,1.2,3.89);return ft(t),ft(c),ft(g),{hall:e,mirror:h,glass:s,update(y,v,S,w,A,T){let b=E(y,911,913.48),M=T?0:E(A,.08,1.57);_.intensity=(w?.84:1.53)*b*(1-E(A,1.7,3.76)),m.rotation.y=v*.023,m.position.y=2.04+Math.sin(v*.33)*.075,g.rotation.y=v*.036,c.visible=!S,x.position.set(S?-.991:0,-1.26*M,S?.573:-.187),x.scale.y=S?.85:1,f.material=w?p:d,u.position.set(S?-.975:0,(S?.789:.928)-1.26*M,S?.53:-.146),u.rotation.x=S?-.098:-.264,u.rotation.y=S?ae-.374:0,u.scale.setScalar(S?.727:.51)}}}function t3(){let e=new Uint8Array(16384);for(let i=0;i<128;i++)for(let s=0;s<128;s++){let r=s/128*2-1,o=i/128*2-1,a=Math.cos(r*11+Math.sin(o*7)*2.1)+Math.sin(o*13+r*7+Math.sin(r*13))+.52*Math.cos(o*28-r*23),l=r*r+o*o;e[i*128+s]=255*(1-E(l,0,.98))**2*(.63+.135*a)}let t=new Hr(e,128,128,aa);return t.magFilter=t.minFilter=Tn,t.needsUpdate=!0,t}function n3(n,e,t){let s=new eo().copy(new On(2,2));s.instanceCount=166;let r=(h,u)=>{let f=new ai(new Float32Array(u*166),u);return s.setAttribute(h,f.setUsage(Vc)),f},o=r("center",3),a=r("shape",4),l=new on({transparent:!0,depthWrite:!1,uniforms:{density:{value:t}},vertexShader:`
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
      }`}),c=zt(n,new ht(s,l));return c.frustumCulled=!1,c.renderOrder=3,(h,u,f,d,p)=>{if(c.visible=f>.001,!!c.visible){for(let x=0;x<166;x++){let g=x>=94,m=x*.618034%1,_=x*.3943%1,y=(m+d*(.53+.19*_)+.19*p)%1,v=e*2.16+d*1.2+y*8.9+m*5.1,S=y*(1-.94*y*p),w=x*2.4+e*v,A=Math.sin(v),T=1-y,b=.011*T+S*(.052+.109*_),M=T*h.x+y*u.x+b*Math.cos(w)+e*S*(.069*A+.092*(1-p)),I=T*h.y+y*u.y+b*Math.sin(w)+S*(.06*Math.cos(v)+.13*(1-p)),N=T*h.z+y*u.z-S*.15*_,z=g?.003+.003*_:.034+.026*T+.235*S,V=E(y,0,.07)*(1-E(y,.72+.18*p,1))*f;o.setXYZ(x,M,I,N),a.setXYZW(x,z,w,V*(g?1:.21+.115*T),g?1:.07+.8*y)}o.needsUpdate=a.needsUpdate=!0}}}function G1(n,e,t){let i=new D,s=new D,r=new D().fromArray(t.joint.Portrait.userData.lipAnchor).sub(new D(0,1.352,.01)),o=t3(),a=Dt(15250310,.77,.24),l=Dt(qt,.27,.26),c=[-1,1].map(h=>{let u=j(e,h*.98,.906,-1.396);L(u,0,0,0,.164,.638,.128,Ge,.04);for(let m of[-1,1])we(u,.053*m,0,.069,.018,.53,He),we(u,0,.275*m,.041,.092,.066,l),we(u,0,.237*m,.041,.082,.012,a),L(u,0,.16*m,.068,.025,.12,.01,je);let f=new Cs([[0,-.28,.07],[-.043,-.37,.094],[-.17,-.34,.095],[-.196,-.12,.095],[-.14,-.012,.095]].map(([m,_,y])=>new D(h*m,_,y)));zt(u,new ht(new Zr(f,24,.015,8,!1),Dt(Ge))),L(u,0,0,.095,.198,.208,.147,l,.043);for(let[m,_,y,v]of[[.084,.175,.036,He],[.066,.196,.012,a],[.055,.206,.012,Ge],[.031,.214,.01,at]])we(u,0,0,_,m,y,v).rotation.x=ae/2;for(let m of[-.045,.045])we(u,-.158*h,m,.095,.029,.172,us).rotation.z=ae/2,we(u,-.239*h,m,.095,.032,.022,a).rotation.z=ae/2;let d=j(n,.74*h,.906,-1.301);for(let m of[-.045,.045])we(d,0,m,0,.019,1,He).rotation.z=ae/2;let p=j(n);for(let[m,_,y,v]of[[-.045,.103,.118,Ge],[.006,.121,.08,l],[.054,.113,.018,a],[.079,.103,.044,us],[.104,.11,.018,l],[.119,.092,.024,He],[.132,.075,.018,Ge],[.144,.034,.01,vn]])we(p,0,0,m,_,y,v,40).rotation.x=ae/2;for(let[m,_,y,v]of[[-.032,.108,.006,at],[.07,.101,.006,je],[.13,.082,.005,a],[.141,.067,.004,at],[.149,.036,.004,at]])Je(p,0,0,m,_,y,v);for(let m=0;m<12;m++){let _=j(p);_.rotation.z=m*ae/6,L(_,0,.105,.083,.015,.013,.029,He),L(_,0,.121,.008,.012,.006,.045,m%3?Ge:at),L(_,0,.051,.143,.008,.024,.005,He).rotation.z=-.46}ft(p);let x=Et(p,0,0,.16,16732831,.34,.32,0),g=n3(n,h,o);return(m,_,y,v)=>{let S=.07+.131*m;d.position.x=(.74-S/2)*h;for(let w of d.children)w.scale.y=S+.01;p.position.set((.74-S)*h,.906,-1.301),p.lookAt(i),p.rotateX((1-m)*.44),p.rotateZ(m*1.03*h+h*v*.47),p.localToWorld(s.set(0,0,.151)),x.material.opacity=_*(.85+.12*Math.sin(y*3)),g(s,i,_,y,v)}});return(h,u,f,d)=>{let p=E(d,46.25,49.4)*(1-.28*E(d,72.2,78))*(1-E(d,144,153));t.joint.Head.localToWorld(i.copy(r));let x=p*(h*(1-.33*E(d,58,62))+.44*f);for(let g of c)g(p,x,u,f)}}var i3={span:[-16,36],drop:[-12,28],reach:[-10,20]},W1={span:0,drop:0,reach:0},s3=["span","drop","reach"],r3=["Widen","Narrow","LowerJaw","RaiseJaw","Forward","Back"],l4=r3.map((n,e)=>{let t=e>>1,i=s3[t],s=i3[i][1-e%2];return{name:n,key:i,axis:t,mm:s}});var o3={opening:15,width:100,opacity:.6,lightOn:!0,...W1};function X1(n,e,t){let i=e.slice(),s=[1,1,1],r=(t.opening-o3.opening)*.001;if(n==="brow"||n==="lower"){let o=n==="brow",a=o?.0368:-.0264,l=o?.00781763:-.00716852,c=o?.555:.445;s[1]=1-c*r/Math.abs(a-l),s[0]=t.width/100,i[1]=a+(e[1]-a)*s[1]}else n==="lens"&&(s[1]=1+Math.max(0,r)/.02216,i[1]+=r*.055);return{position:i,scale:s}}var ll=[1.598,1.06,1.438],Xp=[0,1.461,.025],Ku=56,q1=43,a3=180/Math.PI;function c3(n,e,t){let i=hs(e/110)*(Ku-1),s=hs((t+36)/84)*(q1-1),r=Math.min(Ku-2,Math.floor(i)),o=Math.min(q1-2,Math.floor(s)),a=o*Ku+r,l=c=>n[c]*(1-i+r)+n[c+1]*(i-r);return(l(a)*(1-s+o)+l(a+Ku)*(s-o))*.1}function l3(n,e,t){let i=n.attributes.position,s=new D(...ll).multiplyScalar(1e3),r=new D;for(let o=0;o<i.count;o++){r.fromBufferAttribute(i,o).multiply(e.scale).add(e.position).multiply(s),e.userData.family==="lens"&&r.y>0&&(r.y*=1.219-.465*E(Math.abs(r.x),80,112)),r.z+=15;let a=Math.atan2(Math.abs(r.x),r.z)*a3,l=r.y,c=Math.hypot(r.x,r.z),h=(26.65-.226*l)*(1-E(a,2,60)),u=(4.75-7.85*E(l,-9,20))*E(a,33,52)*(1-E(a,52,70)),f=(7.2-5.1*E(l,-16,23))*E(a,53,65)*(1-E(a,66,78)),d=c-h-u-f,p=c3(t,a,l)+2.8,x=p+1.32*Math.log1p(Math.exp((d-p)/1.32));r.x*=x/c,r.z=r.z*x/c-15,r.divide(s).sub(e.position).divide(e.scale),i.setXYZ(o,r.x,r.y,r.z)}i.needsUpdate=!0,n.computeVertexNormals(),n.computeBoundingBox(),n.computeBoundingSphere()}function h3(n,e,t){let i=n.attributes.position,s=new D;for(let r=0;r<i.count;r++){s.fromBufferAttribute(i,r);let o=Math.abs((s.x+e.position.x)*ll[0]);s.addScaledVector(t,1-E(o,.033,.101)),i.setXYZ(r,s.x,s.y,s.z)}i.needsUpdate=!0,n.computeVertexNormals(),n.computeBoundingBox(),n.computeBoundingSphere()}function Y1(n,e,t){let i=n.children.find(r=>r.userData.family==="mouth"),s=new D().fromArray(t).sub(new D(...Xp)).divide(new D(...ll)).sub(i.position);return n.children.map(r=>{let o=r.userData.family,a=X1(o,r.position.toArray(),{width:100,opening:20});return o==="brow"&&(a.position[1]=.0368+(a.position[1]-.0368)*.67,a.scale[1]*=.67),o==="lens"&&(a.position[1]=-.0095+(a.position[1]- -.0095)*1.2,a.scale[1]*=1.2),o==="chin"&&(a.scale[2]=.84,a.position[2]-=.009,a.position[1]+=.002),o==="mouth"&&(a.scale=[.858,1.21,.89]),o==="antenna"&&(r.rotation.z=-Math.sign(r.position.x)*.065),r.scale.fromArray(a.scale),r.position.fromArray(a.position),o==="mouth"&&r.position.add(s),o==="links"&&r.traverse(c=>{c.isMesh&&h3(c.geometry,r,s)}),["brow","lower","lens","temples"].includes(o)&&r.traverse(c=>{c.isMesh&&l3(c.geometry,r,e)}),{p:r,jaw:o==="mouth"||o==="links"||o==="chin"}})}function j1(n){let e=n.getObjectByName("Visor"),t=e.geometry.clone(),i=t.attributes.position,s=new wt(new Float32Array(i.count*2),2);for(let p=0;p<i.count;p++){let x=i.getY(p)*e.scale.y+e.position.y;s.setXY(p,.5+i.getX(p)/.14,(x+.01)/.029)}t.setAttribute("uv",s);let r=document.createElement("canvas"),o=r.width=1024,a=r.height=144,l=r.getContext("2d"),c=new Xr(r);c.colorSpace=Ht,c.anisotropy=4;let h=new ht(t,new St({map:c,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,toneMapped:!1}));h.name="LensCaptions",h.position.z=91e-5,h.layers.set(4),h.renderOrder=4,h.onBeforeRender=(p,x,g)=>{let m=!g.layers.isEnabled(3);c.repeat.x=m?-1:1,c.offset.x=m?1:0},e.add(h),l.textAlign="center",l.textBaseline="middle";let u='px "Microsoft YaHei UI","Noto Sans CJK SC",sans-serif',f=new Path2D("M0 39 C-13 28 -53 4 -43 -22 C-35 -42 -11 -41 0 -22 C11 -41 35 -42 43 -22 C53 4 13 28 0 39 Z"),d="";return(p,x,g,m)=>{if(h.visible=!!p&&p.sec>=8.5&&p.sec<Sa,!h.visible){d="";return}let _=p.sec<24.5,y=p.motion,v=p.sec>64,S=[p.mode,p.voice,x,m,Math.floor(y*(v?30:g?3:_?24:15))].join("/");if(S===d)return;d=S;let w=v?"#ffafd4":p.mode==="reply"||p.mode==="speak"?"#ff82b9":"#ff539c",A=p.voice?Math.min(1,p.age/Math.max(.1,p.span-.37)):y%6/6;l.clearRect(0,0,o,a),l.globalAlpha=v?1-E(p.sec,66.24,Sa):E(p.sec,8.5,8.91);let T=l.createLinearGradient(0,0,0,a);T.addColorStop(0,w+"c7"),T.addColorStop(.23,"#42082bf8"),T.addColorStop(.76,"#2a0624fa"),T.addColorStop(1,w+"d4"),l.fillStyle=T,l.fillRect(0,0,o,a),l.save(),l.shadowColor=w,l.shadowBlur=7,l.strokeStyle=l.fillStyle=w;let b=_?.5+.5*Math.sin(y*2.7):Math.pow(.5+.5*Math.sin(y*5.4),3),M=g?1.09:1.04+.17*b;for(let N of[133,891]){l.save(),l.translate(N,73),l.scale(M,M),l.lineJoin="round",l.shadowColor="#ff008e";for(let[z,V,H]of[[17,23,"#ff06997a"],[10,10,"#ff2f9d"],[4.5,3,"#fff2fb"]])l.lineWidth=z,l.shadowBlur=V,l.strokeStyle=H,l.stroke(f);l.restore()}if(!_){for(let N=0;N<3;N++)l.fillStyle=N<p.locked||N<p.matched||v?"#fff":w+"77",l.fillRect(456+40*N,8,32,4);l.fillStyle=w,l.fillRect(233,129,558*(p.voice?A:1),4)}let I=v?"\u6D17\u8133\u6E08":p.mode==="implant"?"\u82AF\u7247\u63A5\u5165":(x||"").replace(/[\s。～，、！……？！「」]/g,"");if(I){v&&!m&&(l.globalAlpha*=1-E(Tu(p.sec),0,.4));let N=Math.ceil(I.length/6),z=Math.ceil(I.length/N),V=z*Math.min(N-1,Math.floor(A*N)),H=I.slice(V,V+z),U=v?99:_?65:83;l.font="900 "+U+u,l.shadowBlur=12,l.fillStyle="#ffabd1",l.fillText(H,512,74,_?420:588),l.shadowBlur=0,l.fillText(H,512,74,_?420:588)}l.restore(),c.needsUpdate=!0}}function K1(n,e,t){let i=j(n),s=j(n),r=j(s),o=new D(0,1,0);L(r,0,2.77,0,.75,.127,.245,Ge,.04),L(r,0,2.712,0,.52,.032,.192,He,.014),L(r,0,2.756,.125,.427,.012,.004,at);let a=[-1,1].map(p=>{let x=p*.282;L(i,x,2.921,-.39,.101,.124,1.42,He,.02),L(i,x,2.86,-.39,.043,.036,1.418,Ge),L(i,x,2.841,-.39,.011,.004,1.41,je),L(r,x,2.797,0,.145,.118,.312,qt,.024);let g=we(s,0,0,0,.016,1,He,16),m=we(s,0,0,0,.026,1,Ge,16),_=j(s);we(_,0,0,0,.031,.122,qt,20),we(_,0,-.04,0,.032,.009,at,20);let y=j(s);L(y,0,.062,0,.053,.121,.054,Ge,.014),L(y,0,.08,.028,.028,.084,.009,qt,.004),L(y,0,.079,.034,.01,.042,.005,je),L(y,-p*.033,0,0,.097,.046,.056,He,.012);for(let[A,T,b,M]of[[0,.036,.058,qt],[.034,.035,.009,ut],[.06,.026,.055,Ge],[.089,.021,.014,at]])we(y,-p*A,0,0,T,b,M,24).rotation.z=ae/2;Je(y,0,0,.031,.019,.003,je),ft(y);let v=new D,S=new D;function w(A,T,b,M){S.subVectors(T,v),A.position.lerpVectors(v,T,(b+M)/2),A.scale.y=S.length()*(M-b),A.quaternion.setFromUnitVectors(o,S.normalize())}return A=>{let T=y.position.set(-p*.081,-.022,.002);e.localToWorld(T),T.x+=p*(.091+E(A,0,.24)*.145),T.y+=E(A,.18,1)*1.91,T.z-=E(A,.18,1)*.435,v.set(x,2.704,r.position.z),w(g,T,.4,.974),w(m,T,0,.52),_.position.lerpVectors(v,T,.52),_.quaternion.copy(m.quaternion)}}),l=new D,c=new It,h=new It,u=new D(1,0,0),f=new It().setFromAxisAngle(o,ae),d=new It;return ft(i),(p,x,g)=>{let m=p>64&&!x,_=E(p,8.17,9.64)-(m?E(p,64.74,66.18):0),y=p>=0&&p<9.64||m&&p>64.74&&p<70.42;if(s.visible=y,e.visible=x||p>=0&&p<70.42,!e.visible)return;if(!y){e.position.copy(t),e.quaternion.identity();return}let v=1-E(p,.28,3.52)+E(p,67.94,70.42),S=E(p,3.07,6.35)*(1-E(p,67.32,68.88)),w=.165*v-.075*Math.sin(ae*S),A=E(g,.61,.98);l.set(0,1.073+1.437*v+.054*(1-S),-.661+.205*S+.43*g),d.copy(f).multiply(h.setFromAxisAngle(u,w));let T=e.parent;T.worldToLocal(l),T.getWorldQuaternion(c).invert().multiply(d),e.position.copy(l).lerp(t,A),e.quaternion.identity().slerp(c,1-A),r.position.z=-.661+.205*S+.43*g-.435*_;for(let b of a)b(_)}}function u3(n){let e=new Ec(1,36,22),t=new on({transparent:!0,depthWrite:!1,vertexShader:`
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
      }`}),i=Pp.map(([s,r,o],a)=>{let l=j(n),c=zt(l,new ht(e,t)),h=Je(l,0,0,0,1,.024,new St({color:16759267,transparent:!0,depthWrite:!1})),u=Array.from({length:6},(f,d)=>Et(l,0,0,0,d%2?10484479:16758751,.42,.42,1));return(f,d)=>{let p=f-s;if(l.visible=p>=-3.1&&p<.56,!l.visible)return;let x=s<13||s>54,g=1.12+.075*Math.sin(a*3.6);l.position.set(r*(x?-.49:.85)+.041*Math.sin(d*2+a),g+.122*p,x?-.208:.06),l.scale.setScalar(o),c.visible=p<0,c.scale.setScalar(.004+E(p,-3.1,-.6)+.1*E(p,-.11,0));let m=ya(p,0,.56);h.visible=p>=0,h.scale.setScalar(1+1.25*Math.sqrt(m)),h.material.opacity=(1-m)**3,u.forEach((_,y)=>{let v=ae*y/3+a,S=1+Math.sqrt(m)*(1.08+y%3*.6);_.visible=p>=0,_.material.opacity=(1-m)**2,_.position.set(Math.cos(v)*S,Math.sin(v)*S-m*m*.4,Math.sin(2*v)*.4)})}});return(s,r)=>i.forEach(o=>o(s.sec,r))}function f3(){let n=hn(1024,1024,(e,t,i)=>{e.translate(t/2,i/2);let s=e.createRadialGradient(0,0,21,0,0,491);s.addColorStop(0,"#fae3fb"),s.addColorStop(.4,"#ff79c4"),s.addColorStop(.79,"#aa4daf"),s.addColorStop(1,"#38193d00"),e.strokeStyle=s;for(let r=0;r<3;r++){e.rotate(ae*2/3),e.lineWidth=23,e.beginPath();for(let o=0;o<460;o++){let a=o*.024;e.lineTo(Math.cos(a)*(42+o),Math.sin(a)*(42+o))}e.stroke()}});return _n(n,!0)}function Z1(n,e,t,i){let s=j(n),r=j(s),o=Dt(5846864,.55,.32),a=Dt(3349047,.37,.29),l=j(t.joint.Head);l.name="CyberVisor",l.add(e);let c=t.joint.Portrait,h=Y1(e,c.userData.contour,c.userData.lipAnchor),u=new Map,f=new D().fromArray(Xp).sub(new D(0,1.352,.01));e.traverse(M=>{M.isMesh&&(M.layers.set(4),M.material.name==="Visor"&&(M.material.opacity=.53,M.material.depthWrite=!1),M.material.emissive?.getHex()&&u.set(M.material,M.material.emissiveIntensity))});let d=j1(e);l.visible=!1,l.scale.fromArray(ll);let p=K1(s,l,f);qu(r,0,0),dr(r,i,0,1.259,-1.526,0,2.351,2.309,at);let x=j(r,0,1.32,2.853,ae);L(x,0,0,-.245,6.72,3.97,.354,a);let g=[[],[],[]];for(let M of[-1,1]){let I=j(r,1.573*M,0,.62,-M*.44);L(I,0,1.442,0,.473,3.1,.451,o,.054),L(I,0,1.537,-.235,.292,2.716,.068,Ge,.034);for(let N=0;N<23;N++)L(I,0,.433+.098*N,-.274,.193,.017,.011,N%3===0?at:He);for(let N of[.161,2.774])L(I,0,N,0,.54,.125,.54,ut,.039);for(let N=0;N<7;N++){let z=-1.72+N*.77;L(r,2.33*M,1.586,z,.256,3.222,.749,a,.08),L(r,2.149*M,1.56,z,.069,2.519,.023,N%2?at:je)}L(r,1.8*M,1.21,-1.675,1.26,2.671,.23,o);for(let N=0;N<3;N++)Je(r,.681*M,1.033+N*.164,.307,.063,.004,at),we(r,.681*M,1.033+N*.164,.315,.052,.038,o,20).rotation.x=ae/2,g[2-N].push(Et(s,.681*M,1.033+N*.164,.263,16730552,.421,.427,.3))}L(r,0,3.085,.5,6,.2,6,Ge),Ma(r,6,6,.62,1,Dt(3939637,.62,.29));for(let M of[.637,.832,1.145,1.225])Je(r,0,.015,0,M,.011,M<.86?at:ut,!0);for(let M of[.747,1.239,1.306,1.374])Je(x,0,0,0,M,.016,M>1.25?ut:at),Je(r,0,2.932,0,M,.046,M>1.25?He:at,!0);let m=kt(x,0,0,.042,2.58,2.58,f3()),_=j(x);for(let M=0;M<72;M++){let I=j(_);I.rotation.z=ae*M/36,L(I,0,1.318,.087,.017,M%6?.054:.184,.02,M%6?at:vn)}let y=G1(s,r,t);ft(r);let v=u3(s),S=Pi(s,245,[3.02,2.684,2.83],16749793,.053);S.position.set(0,1.53,.216);let w=en(s,-.742,1.616,.27,12280319,2.92,3.7),A=new Ne(12280319),T=en(s,.662,1.315,-.324,16737180,1.07,2.627),b=Et(s,0,1.075,-.265,16727517,.42,.19,.2);return(M,I,N,z,V,H,U,W,B=!1)=>{if(d(M,W,H,N),s.visible=wu(z),!s.visible&&!U){l.visible=!1,c.morphTargetInfluences[0]=0;return}let Z=Eu(z),q=z<rn,ee=M?.sec??(q?-1:74),be=ba(ee,U),ge=.5+.5*Math.sin(I*2.2);c.morphTargetInfluences[0]=E(be,.62,.97);let pe=E(ee,8,10)*(1-(U?.48:1)*E(ee,64,65.5));p(ee,U,be);for(let{p:he,jaw:ue}of h)ue&&(he.visible=!B);for(let[he,ue]of u)he.emissiveIntensity=ue*(.29+pe*(.89+.52*ge));if(!s.visible)return;y(Z*(1-.63*E(ee,30,58)),H?0:I,V,z),v(M||{sec:q?-10:78},I),g.forEach((he,ue)=>he.forEach(fe=>{fe.material.opacity=pe*(M?.locked>ue?.98:M?.matched>ue?.66:M?.slot===ue?.35:.09),fe.material.color.set(M?.locked>ue?16734396:M?.matched>ue?9698047:16730552)}));let Ee=M?.retry&&(M.mode==="retry"||M.mode==="wash"),$=Ee?M.motion-M.washStart:0,J=Ee?E($,0,1.2)*(.42+M.errors*.18):0;w.intensity=2+pe*2.475+Z*.48+J*(H?.65:.58+.38*Math.sin($*2.15)),w.color.set(16744890).lerp(A,E(z,55,80)*(1-J*.82)),T.intensity=.81+pe*.72*ge+V*.83,S.rotation.y=.1*I,m.rotation.z=H?0:I*.241+(M?.extraTurn||0),m.material.opacity=.04+.31*E(z,52,80)+.59*pe,_.rotation.z=H?0:-I*.091,b.visible=N,b.material.opacity=pe*(.09+.08*ge)}}function _o(n){if(!n?.retry||n.errors<2||n.mode!=="retry"&&n.mode!=="wash")return null;let e=n.retry-3+Math.min(1,n.age/Math.max(.01,n.span)),t=E(e,.04,.53)*(1-E(e,4.4,5.42)),i=E(e,4.22,5.47);return{phase:e,open:t,gather:i}}function J1(n,e){n.uniforms.facets=e,n.fragmentShader=`uniform vec4 facets;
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
    #include <tonemapping_fragment>`)}function $1(n,e,t,i){let{open:s,gather:r}=e,o=i?0:t,a=i?0:Math.sin(t*.84);n.set(s,o,r,a)}function d3(){let n=new On(.18,.058,40,3),e=n.attributes.position;for(let i=0;i<e.count;i++){let s=e.getX(i);e.setZ(i,-.035*(s/.09)**2)}let t=hn(768,248,(i,s,r)=>{i.translate(s/2,r/2),i.shadowBlur=12,i.shadowColor="#ff44ae",i.lineWidth=5,i.lineCap="round",i.strokeStyle="#ff96d5",i.fillStyle="#fff6fc";for(let o of[-1,1]){i.save(),i.scale(o,1);for(let a=-1;a<=1;a++){let l=a===0?337:a<0?278:220,c=a*68;i.beginPath(),i.moveTo(82,a*20),i.lineTo(123,a*20),i.lineTo(171,c),i.lineTo(l,c),i.stroke(),i.beginPath(),i.arc(l,c,9,0,2*ae),i.fill()}i.restore()}i.rotate(ae/4),i.strokeStyle="#ffd2ef",i.lineWidth=8,i.strokeRect(-52,-52,104,104),i.fillRect(-26,-26,52,52)});return new ht(n,_n(t,!0))}function ex(n){let e=j(n.joint.Head,0,.164,.139),t=j(e);e.name="ControlChip";let i=Dt(16760186,.62,.22),s=Dt(1774121,.5,.23),r=Qt(16736694);L(t,0,0,0,.047,.047,.008,i,.003),L(t,0,0,.004,.044,.044,.008,s,.003),L(t,0,0,.008,.028,.028,.002,r),L(t,0,0,.009,.023,.023,.002,s),L(t,0,0,.01,.011,.011,.002,Qt(16768498)).rotation.z=ae/4;for(let u=0;u<4;u++){let f=j(t);f.rotation.z=ae*u/2;for(let d=-2;d<=2;d++)L(f,d*.006,.024,.001,.003,.01,.003,i);L(f,.018,.018,.008,.002,.002,.001,r)}ft(t);let o=zt(e,d3()),a=Et(e,0,0,.006,16725656,.18,.14,0),l=j(e,0,0,.008),c=new St({color:16760803,transparent:!0,depthWrite:!1,blending:dn});Je(l,0,0,0,.045,45e-5,c);for(let u=0;u<4;u++){let f=j(l);f.rotation.z=u*ae/2,L(f,0,.044,0,.0013,.014,.001,c),L(f,0,.038,0,.012,.001,.001,c)}let h=[0,1,2].map(u=>{let f=Je(e,0,0,0,.04,62e-5,c.clone());return u===1&&f.material.color.set(10289151),f});return e.traverse(u=>u.layers.set(1)),(u,f,d,p,x)=>{let g=u?.mode==="implant",m=Lp(u);if(e.visible=!x&&(g||f>0),!e.visible)return;let _=E(m,.04,.36),y=E(m,.41,.625);if(t.visible=g&&m<.64,t.visible){let w=1-_;t.position.set(0,(d?.015:.079)*w,.021+.096*w-.118*y),t.rotation.set((d?0:1.16)*w,0,ae*(.25+(d?0:.5*w))),t.scale.setScalar(Math.max(.001,E(m,0,.11)*(1-.48*y))),r.color.setRGB(1,.08+.7*_,.38+.48*_)}l.visible=g&&!x&&m<.72,l.visible&&(l.scale.setScalar(1.46-.46*_-.32*y),l.rotation.z=d?0:ae*.5*_,c.opacity=E(m,0,.11)*(1-E(m,.44,.71)));for(let[w,A]of h.entries()){let T=(m-.435-.057*w)/.28;A.visible=!x&&g&&!d&&T>0&&T<1,A.visible&&(A.position.z=.009+.034*T,A.scale.setScalar(.52+1.75*T),A.material.opacity=.85*Math.sin(ae*T)**2)}let v=x?0:g?E(m,.37,.585):f,S=d||!g?1:.88+.12*Math.sin(p*3.3);o.material.opacity=v*S,o.scale.setScalar(g?.52+.48*E(m,.43,.68)-.28*E(m,.79,.99):.72),a.material.opacity=g?v*S*(1-E(m,.8,1)):0}}var p3=["M-2 10H20L39 29H81L99 47","M-2 31H16L30 45H64L77 58H89","M-2 64H25L39 50H52","M-2 83H16L40 59H62L75 72H96"],Q1='<svg viewBox="0 0 105 100" preserveAspectRatio="none" aria-hidden="true">'+p3.map(n=>'<path d="'+n+'"/><path class="spark" d="'+n+'"/>').join("")+[[99,47],[89,58],[52,50],[96,72]].map(([n,e])=>'<circle cx="'+n+'" cy="'+e+'" r="1.25"/>').join("")+"</svg>";function m3(){let n=[0,120,240].map((t,i)=>'<g transform="rotate('+t+')"><path class="sealTrail" pathLength="1" style="--trail:var(--trail'+i+')" d="M0-93C56-76 64-36 34-24Q12-15 0 0"/><path d="M0-99 4-93 0-87-4-93Z" fill="#fff0bf"/></g>').join(""),e=[-2,-1,0,1,2].map((t,i)=>'<path style="--pin:'+i+'" d="M'+t*9+" -35v-12h"+t*4+"l"+t*6+' -13v-12"/><circle cx="'+t*19+'" cy="-72" r="2.1" style="--pin:'+i+'"/>').join("");return'<svg viewBox="-112 -112 224 224"><circle class="socketRing" r="92" pathLength="100"/><circle class="socketBand" r="98" pathLength="100"/><g class="socketBase"><rect x="-35" y="-35" width="70" height="70" rx="7" fill="#150d25cc"/>'+[0,90,180,270].map(t=>'<g transform="rotate('+t+')"><path class="bracket" d="M-25-45h-12l-8 8v12M-8-84h16l-8 5Z"/><g class="ports">'+e+"</g></g>").join("")+'<g class="die"><rect x="-29" y="-29" width="58" height="58" rx="4"/><rect x="-23" y="-23" width="46" height="46" rx="2" stroke="#ff86be"/><path d="M-20 0 0-20 20 0 0 20Z" fill="#e7429d"/><path class="junction" d="M-15 0Q-2-2 0-15Q2-2 15 0Q2 2 0 15Q-2 2-15 0Z"/></g></g><g class="sealStream">'+n+'<use href="#glyph" x="-18" y="-18" width="36" height="36"/></g></svg>'}function tx(n){let e=n("circuit"),t=n("chipStage"),i=t.lastElementChild;n("chipWings").innerHTML=Q1+Q1,n("chipSocket").innerHTML=m3();let s,r=1,o=0,a=0,l=0;return(c,h,u,f)=>{let d=c.chamber,p=!f&&d?.mode==="implant",x=!f&&d?.mode==="written",g=Lp(d);c.chip=d?d.sec>=60.7:c.time>=Bn;let m=!f&&c.chip&&c.chipMark;if((s!==c||m!==a)&&(r=s===c&&!f?0:1,o=l,a=m,s=c),r=f?1:Math.min(1,r+h/(u?.18:.85)),l=r===1?Number(a):o+(Number(a)-o)*E(r,0,1),c.chipLight=l,e.classList.toggle("installing",p),e.classList.toggle("linking",x||p),e.hidden=f||!x&&!p&&!c.chip,t.hidden=!p,!p&&!x){e.style.opacity="";return}let _=x?E(d.age/d.span,.27,.96):1;e.style.opacity=E(_,.08,.67),e.style.setProperty("--approach",u?1:_);let y=u?0:E(g,.015,.34),{chipX:v=.5,chipY:S=.37}=c;e.style.setProperty("--socket-x",50+100*(v-.5)*y+"%"),e.style.setProperty("--socket-y",37+100*(S-.37)*y+"%"),e.style.setProperty("--reveal",E(g,.27,.46)),e.style.setProperty("--mark",(1-E(g,.06,.28))*E(_,.23,.68));for(let w=0;w<3;w++)e.style.setProperty("--trail"+w,E(_+g,.34+w*.1,.92+w*.055));e.style.setProperty("--settle",E(g,.8,1));{let w=g<.21?"\u540C\u6B65\u5B9A\u4F4D":g<.42?"\u82AF\u7247\u5C31\u4F4D":g<.61?"\u63A5\u901A\u89E6\u70B9":g<.77?"\u4FE1\u53F7\u56DE\u4F20":"\u63A5\u5165\u5B8C\u6210";i.textContent!==w&&(i.textContent=w);let A=E(g,.28,.61),T=E(g,.58,.86),b=E(_,.12,.69)*(1-E(g,.8,1));t.style.opacity=E(g,0,.12)*(1-E(g,.81,.99)),e.style.setProperty("--showLink",b),e.style.setProperty("--rise",E(g,.07,.36)),e.style.setProperty("--spread",T),e.style.setProperty("--contact",A),e.style.setProperty("--surge",E(g,.5,.61)*(1-E(g,.61,.83))),e.style.setProperty("--progress",g)}}}var Ia=Math.PI/180,gr=(n,e,t)=>Math.max(e,Math.min(t,n)),xr=75*Ia,g3=-.113,qp=42,Yp=n=>Math.min(12,Math.max(0,1-n)*21);function nx(n,e,t){let i=qp+Yp(n),s=(e?13:5.85)/Math.min(1,Math.max(.46,n)),r=s*Math.pow(i/s,t),o=-.0045+(g3+.0045)*(r-s)/(i-s);return{fov:r,tilt:o}}function Zu(n,e,t,i){let s=Jc(e),r=Qc(e);if(t==null||i){n.distance=r,n.distanceKey=s,n.shift=null;return}n.distanceKey!==s&&(n.shift={age:0,from:n.distance,goal:r}),n.distanceKey=s;let o=n.shift;o&&o.goal===r?(o.age+=t,n.distance=o.from+(r-o.from)*E(o.age,0,1.85),o.age>=1.85&&(n.distance=r,n.shift=null)):(n.shift=null,n.distance+=(r-n.distance)*(1-Math.exp(-t*11)),Math.abs(r-n.distance)<1e-4&&(n.distance=r))}function x3(n,e,t){if(e||n.sec<26.5)return t;let i=(n.motion??0)-(n.driftStart??0),s=Math.min(.05,t,1-t)*E(i,0,2)*(1-E(n.sec,64,66));return t+s*Math.sin(i*Math.PI/9)}function ix(n,e,t,i=Qc(e)){if(!e||e.sec<8.5||e.sec>=68.23)return;let s=1-E(e.sec,Sa,68.23),r=Math.min(1,(e.sec-8.5)/18),o=E(r,0,1)*.69+r*.31,a=qp+Yp(n.aspect)-10,l=r<1?$c.distance:x3(e,t,i),c=nx(n.aspect,t,l),h=a*Math.pow(c.fov/a,o),u=-.006+(c.tilt+.006)*o;n.fov+=(h-n.fov)*s,n.rotation.x+=(u-n.rotation.x)*s*E(r,0,.21)}function sx(n,e,t,i){if(n.centering=!1,n.third){e>=46?n.spin-=t:n.yaw-=t,n.pitch=gr(n.pitch-i,-1.27,1.07);return}let s=1-n.focus*.76;n.yaw=gr(n.yaw-t*s,-xr,xr),n.pitch=gr(n.pitch-i*s,-76*Ia,61*Ia)}function rx(n,e){if(n.third)return;let t=1-Math.exp(-e*(n.centering?5.2:32));n.headYaw=gr(n.headYaw+(n.yaw-n.headYaw)*t,-xr,xr),n.headPitch+=(n.pitch-n.headPitch)*t,n.centering&&Math.abs(n.headYaw)+Math.abs(n.headPitch)<.001&&(n.centering=!1),n.focus+=(n.inspect-n.focus)*(1-Math.exp(-e*7.5))}var Ju=(n,e)=>e.third?e.yaw:n.angle-Math.PI+e.headYaw;function ox(n,e,t,i,s,r){let o=Ju(n,e),a=Math.cos(o),l=Math.sin(o);if(!e.third&&!e.centering&&(Math.hypot(t,i)>.04||n.walk>.15)){let c=gr(e.headYaw*(1-Math.exp(-s*13)),-s*5.6,s*5.6);n.angle+=c,e.headYaw-=c,e.yaw=gr(e.yaw-c,-xr,xr)}n.move(t*a+i*l,i*a-t*l,s,r,!e.third)}function ax(n,e,t,i,s,r,o,a){let{time:l,real:c,chamber:h}=t,u=!!h||l>=46&&l<180,f=l<46,d=a?0:Math.sin(c*1.63),p=f&&!a?t.walk:0,x=a?0:po(l,t.hold),g=u?E(l,56,80)*(1-E(l,158,175)):0,m=h?E(h.sec,6,8)*(1-E(h.sec,65.87,67.6)):0,_=h?+(h.sec>=Sa):t.imprint&&l>=154?1-E(l,154.4,159.5):0,y=Math.hypot(i.headYaw,i.headPitch),v=1-E(y,.024,.275),S=_*v,w=S?nx(n.aspect,a,.75):null,A=u?1:o,T=i.focus*A,b=Math.max(T*v,S),M=a?0:E(l,655.03,657.35)*(1-E(l,667.58,670.4))*v*(1-i.focus),I=M*E(l,659.42,661.04)*(1-E(l,661.71,663.23)),N=s-Math.PI+gr(i.headYaw,-xr,xr),z=u&&!a?Math.sin(Math.PI*E(l,46,47.64)):0,V=.018*z,H=h&&!a?E(h.sec,.53,1.99)-E(h.sec,2.04,4.08):0,U=h?E(h.sec,2.16,4.8)*(1-E(h.sec,7.41,8.42)):0,W=h&&!a?Math.sin(E(h.sec,7.73,8.48)*Math.PI):0,B=h&&!a?E(h.sec,7.19,8.47)*(1-E(h.sec,20.5,24)):0,Z=a?0:E(l,173,177.6)-E(l,180.52,185.1),q=(E(l,730.7,733.41)-E(l,734.4,738.8))*v,ee=gr(i.headPitch+(.385*H+.109*U+.026*W+.107*B+.157*q-.042*Z)*v+(r-V)*(1-b)+(w?.tilt??0)*S*(1-T)+(.0028*d+.002*p*Math.sin(t.phase*2))*(1-b)-.008*M+.058*I,-78*Ia,58*Ia);if(n.position.copy(e.eyeOffset),e.joint.Head.localToWorld(n.position),f&&t.walk>.001){n.position.y+=t.walk*(.051+.013*t.jog+.019*Math.cos(2*t.phase))-.005*p*Math.cos(2*t.phase);let he=t.walk*.029*Math.sin(t.phase);n.position.x+=Math.cos(s)*he,n.position.z-=Math.sin(s)*he}n.position.y+=.0018*d+.012*x-.01*z;let be=.016+.024*E(-ee,.42,1.22),ge=p*.007*Math.sin(t.phase);n.position.x+=Math.cos(N)*ge-Math.sin(N)*be,n.position.z-=Math.sin(N)*ge+Math.cos(N)*be,n.rotation.set(ee,N,p*.004*Math.sin(t.phase)+.018*H-.014*W-.012*Z,"YXZ");let pe=u?qp+5*(1-g)-10*m:l>=911?53:l>=767?66:66-22*o;f&&t.boarding&&(pe-=7*E(t.boarding.sec,1.6,2.6)+12*E(t.boarding.sec,3.71,4.76)),pe+=8*H+8*U-3.5*W+Z*10;let Ee=E(l,724,732.7)*(1-E(l,909,911));pe+=(Math.min(92,Math.max(65,Math.atan(1.42/n.aspect)*2/Ia))-pe)*Ee,pe+=7*q,pe+=(28.6-pe)*M-7.6*I,pe+=Yp(n.aspect),pe-=x*3.6;let $=h?.keepVisor||t.keepVisor?13.4:u?6.65:4.65;w&&(pe+=(w.fov-pe)*S);let J=T*v;pe+=($-pe)*J,pe*=1-.56*i.focus*(1-A*v),n.fov=pe,n.near=.012}function cx(n,e){let t=hn(1024,512,(x,g,m)=>{x.fillStyle="#180f22",Hs(x,50,36,g-100,312,e),x.font="bold 112px Consolas,monospace",x.textAlign="center",x.fillText("DLF \xB7 "+e,g/2,470)}),i=_n(t,!0),s={value:0},r={value:new ct},o={value:0},a={value:new D};i.side=yn,i.polygonOffset=!0,i.polygonOffsetFactor=-1,i.polygonOffsetUnits=-1,i.onBeforeCompile=x=>{Object.assign(x.uniforms,{stripe:r,typeX:o,heat:a,showcase:s}),x.fragmentShader=`uniform float showcase; uniform vec4 stripe; uniform vec3 heat; uniform float typeX;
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
    `)};let l=g1(n.joint.Costume,i,e),c=Array.from({length:49},(x,g)=>Array.from({length:5},(m,_)=>go(l,g/48,_/4))),h=go(l,.5,.49),u=go(l,.37,.5),f=go(l,.63,.5),d=go(l,.5,.88),p=go(l,.5,.12);return{subject:n,ink:l,points:c,mid:h,left:u,right:f,top:d,bottom:p,stripe:r,typeX:o,heat:a,showcase:s}}function lx(n,e,t,i){let s=cx(t,ps),r=cx(i,mo),o=j(n),a=j(o),l=Qt(16726093),c=Qt(12253945),h=j(a,1.52,0,-73);L(h,0,1.22,0,.335,2.44,.43,Ge,.047),L(h,-.176,1.56,0,.058,1.61,.29,ln,.025);for(let xe of[-1,1])L(h,-.179,1.56,.178*xe,.019,1.56,.016,je);L(h,-.16,2.03,0,.45,.32,.42,ot,.054);for(let xe=0;xe<6;xe++)L(h,-.11,1.74-xe*.072,-.222,.071,.027,.009,xe<2?je:ln);ft(a);let u=j(o);L(u,0,0,-.086,.115,.11,.171,ot,.018);for(let[xe,Oe,O,ce]of[[-.16,.072,.049,Ge],[-.047,.066,.036,ln],[-.025,.043,.028,ut],[-.009,.035,.016,Ge],[-.001,.022,.006,l]])we(u,0,0,xe,Oe,O,ce,28).rotation.x=ae/2;Je(u,0,0,.003,.028,.002,c);for(let xe of[-1,1])L(u,xe*.058,0,-.085,.007,.018,.09,l);let f=we(o,0,0,0,.047,1,Dt(8556964,.73,.25)),d=we(o,0,0,0,.081,1,ot),p=28e-5,x=79e-5,g=we(o,0,0,0,p,1,Qt(16733284),10),m=we(o,0,0,0,x,1,new St({color:16717113,transparent:!0,opacity:.46,depthWrite:!1}),10),_=Et(o,0,0,0,16720185,.016,.012,.9),y=Et(o,0,0,0,16777180,.0042,.0042,1),v=Et(o,0,0,0,16743236,.021,.0014,.86),S=Et(u,0,0,.008,16718650,.085,.078,.82),w=zt(o,new Gi(16720194,0,.082,1.4)),A=new D(0,1,0),T=new D;function b(xe,Oe,O){T.subVectors(O,Oe),xe.position.lerpVectors(Oe,O,.5),xe.scale.y=T.length(),xe.quaternion.setFromUnitVectors(A,T.normalize())}let M=new Wt(18,2,.007,.28);M.layers.set(2);for(let xe of[g,m,_,y,v,w,u])xe.traverse(Oe=>Oe.layers.enable(2));let I=j(o);L(I,0,0,-.042,1.74,1.077,.078,Ge,.04),L(I,0,0,-.011,1.677,1.017,.031,ot,.021);let N=kt(I,0,.024,.009,1.59,.795,594721),z=L(I,-.738,-.443,.012,.047,.022,.012,je),V=Xt(I,0,-.437,.018,.574,"DLF  /  9574   \xB7   LASER","","#afecff",null,66),H=Xt(I,0,-.437,.018,.574,"DLF  /  9574   \xB7   PASS","","#99ffe1",null,65);for(let xe of[-1,1])L(I,xe*.753,1.57,-.084,.05,2.31,.066,ln),L(I,xe*.839,0,.01,.012,.638,.009,je);ft(I);let U=j(I,0,.024,.019),W=j(U);for(let xe of[-1,1])for(let Oe of[-1,1])L(W,.432*xe,.267*Oe,0,.065,.005,.001,c),L(W,.463*xe,.238*Oe,0,.004,.061,.001,c);L(U,0,-.371,0,1.47,.01,.001,ot);let B=L(U,0,-.371,.002,1,.01,.001,je),Z=L(U,0,0,0,.006,.492,.001,zs);Et(Z,0,0,.001,6225870,9,1.1,.46);let q=new D(1.33,2.03,-73),ee=new D,be=new D,ge=new D,pe=new D,Ee=new D,$=new D,J=new D,he=new D,ue=new D,fe=null;return function(Oe,O,ce){let oe=Nu(Oe.time),te=O&&oe>=682&&oe<729,ie=te?oe:Oe.time,Te=te?E(Oe.time,649,654):O?Pu(Oe):1,{subject:Se,points:Ie,mid:lt,left:rt,right:F,top:R,bottom:Y,stripe:re,typeX:me,heat:le}=te?r:s;if(s.ink.visible=!O||Pu(Oe)>.035,r.ink.visible=O&&oe>=699.94&&(!te||Te>.035),te?s.heat.value.z=0:r.ink.visible&&(r.typeX.value=1,r.heat.value.z=0),s.showcase.value=O?0:1,Te===1&&(me.value=1),te&&(ce=!0),o.visible=O&&ie>=682&&ie<729,!o.visible){le.value.z=0;return}let qe=E(ie,695,698.8)*(1-E(ie,703.25,705.23)),Ce=qe>.001,ne=m1(Te,te),Le=te?Te>0&&Te<1:Oe.laserOn&&Oe.waiting?.[1]==="mark";re.value.set(ne.left,ne.right,ne.v,ne.down?1:-1),me.value=Te===1?1:ne.text>0?ne.u:0,le.value.set(ne.u,ne.v,Le?.97:0),Se.model.updateMatrixWorld(!0),lt(ee),ge.subVectors(F(J),rt(he)).normalize(),pe.subVectors(R(J),Y(he)).normalize(),be.crossVectors(ge,pe).normalize(),pe.crossVectors(be,ge).normalize();let se=ne.u*48,Pe=ne.v*4,Xe=Math.floor(se),ze=Math.floor(Pe);Ee.lerpVectors(Ie[Xe][ze](J),Ie[Xe+1][ze](he),se-Xe),ue.lerpVectors(Ie[Xe][ze+1](J),Ie[Xe+1][ze+1](he),se-Xe),Ee.lerp(ue,Pe-ze).addScaledVector(be,6e-4);let De=E(Te,0,.052)*(1-E(ie,700,700.56));u.position.copy(ee).addScaledVector(be,.327-.083*De).addScaledVector(ge,-.122+.052*(ne.u-.5)).addScaledVector(pe,.048+.02*(ne.v-.5)),u.position.lerp($.set(1.077,2.03,-73),1-qe*(1-E(ie,700.32,702.13))),u.lookAt(Ce?Ee:J.set(0,2.03,-73)),$.set(0,0,-.177),u.localToWorld($),b(f,q,$),b(d,q,J.lerpVectors(q,$,.42)),g.visible=m.visible=_.visible=y.visible=v.visible=Le;let Fe=ne.draw?1:.22;if(w.intensity=Le?.0035*Fe:0,S.material.opacity=Le?.72+.2*Fe:.22,Le&&(b(g,u.position,Ee),b(m,u.position,Ee),g.scale.x=g.scale.z=p*(ce?5.7:1),m.scale.x=m.scale.z=x*(ce?5.2:1),_.scale.setScalar(ce?.058:.014),y.scale.setScalar(ce?.012:.0042),_.position.copy(Ee),y.position.copy(Ee),v.position.copy(Ee),w.position.copy(Ee).addScaledVector(be,.008),_.material.opacity=(.84+.15*Math.sin(Oe.real*41))*Fe,v.material.opacity=y.material.opacity=Fe,g.material.color.set(ne.draw?16735328:9121851),m.material.opacity=.39*Fe),I.visible=Ce&&!ce,!I.visible)return;let k=E(ie,703.25,705.23);if(I.position.set(1.79*k,1.886+2.15*(1-E(ie,695,698.8))+.218*k,-74.56+.499*k),I.rotation.set(-.072,-k*1.33,0),z.material=Te>=1?zs:Le?l:je,B.material=z.material,B.scale.x=1.47*Te,B.position.x=.735*(Te-1),W.scale.setScalar(1.24-.24*qe+.045*Math.sin(Te*ae)),Z.visible=ie>700.04&&ie<701.27,Z.position.x=.441-.882*E(ie,700.04,701.27),V.visible=Te<1,H.visible=!V.visible,!fe){let Re=navigator.maxTouchPoints?640:960;fe=new Nn(Re,Re/2,{samples:navigator.maxTouchPoints?0:2}),N.material=_n(fe.texture),N.material.side=yn}M.position.copy(ee).addScaledVector(be,.124-.008*Math.sin(Te*ae)).addScaledVector(pe,.004),M.up.copy(pe),M.lookAt(ee);let ve=e.getRenderTarget();e.setRenderTarget(fe),e.render(n,M),e.setRenderTarget(ve)}}function Pa(n,e,t){let i=e[0].world.clone().invert(),s=[],r=Lg(e.map(({world:f,width:d,height:p,oval:x})=>{let g=x?new mc(1,96).scale(d/2,p/2,1):new On(d,p);return g.computeBoundingBox(),s.push(g.boundingBox.clone().applyMatrix4(f)),g.applyMatrix4(new et().multiplyMatrices(i,f))})),o=navigator.maxTouchPoints>0,a=new Gc(r,{color:12238273,clipBias:.001,textureWidth:o?1024:1664,textureHeight:o?800:1080,multisample:o?0:2});a.getRenderTarget().texture.type=li,t&&J1(a.material,t),a.matrixAutoUpdate=!1,a.matrix.copy(e[0].world);let l=a.onBeforeRender,c=new Wt;a.onBeforeRender=function(f,d,p){if(!p.view?.offsetX)return l.call(this,f,d,p);c.matrixWorld.copy(p.matrixWorld),c.far=p.far,c.projectionMatrix.copy(p.projectionMatrix),c.projectionMatrix.elements[8]*=-1,l.call(this,f,d,c)},a.camera.layers.enable(1),a.camera.layers.enable(2),a.camera.layers.enable(4),a.layers.set(3),n.add(a);let h=new ir,u=new et;return(f,d,p=0,x=0)=>{if(!d){a.visible=!1;return}(a.matrix.elements[14]!==e[0].world.elements[14]+p||a.matrix.elements[13]!==e[0].world.elements[13]+x)&&(a.matrix.elements[14]=e[0].world.elements[14]+p,a.matrix.elements[13]=e[0].world.elements[13]+x,a.matrixWorldNeedsUpdate=!0),h.setFromProjectionMatrix(u.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse)),a.visible=p!==0||x!==0||s.some(g=>h.intersectsBox(g))}}async function hx(n,e,t,i=async()=>{}){let s=new du({canvas:n,antialias:!0,powerPreference:"high-performance",alpha:!1});s.outputColorSpace=Ht;let r=new Rs,o=new Wt(55,1,.024,48),a=c1(s,r);r.background=new Ne(1188142),r.fog=new cc(1056305,.051),await i(33,"\u6B63\u5728\u88C5\u914D\u4EBA\u5076");let l=await Ep(e),c=_u(l);await i(55,"\u6B63\u5728\u8FDE\u63A5\u751F\u4EA7\u7EBF"),r.add(c.model);let h=[],u=[],f=[],d=F1(r,h),p=O1(r,f),x=Pa(r,f),g=U1(s,navigator.maxTouchPoints>0),m=w1(r,u,l),_=lx(r,s,c,m.lead),y=P1(c),v=[],S=j(r);dr(S,v,0,1.68,-74.5,0,2.65,2.41);let w=Pa(r,v),A=j(r,0,.578,-73),T=j(r,0,0,-74.51);we(A,0,-.074,0,.526,.142,Ge,64),Je(A,0,.001,0,.495,.008,je,!0),Je(A,0,-.007,0,.522,.012,He,!0);for(let ne=0;ne<48;ne++){let Le=j(A,0,0,0,ne*ae/24);L(Le,0,.001,.456,.009,.003,ne%6?.022:.049,ne%6?He:at)}ft(A);for(let ne of[-1,1])L(T,ne*1.441,2.556,0,.084,4.17,.1,Ge,.016),L(T,ne*1.441,2.65,.054,.018,3.82,.018,je),L(S,ne*1.442,1.672,-74.51,.124,1.355,.17,He,.018),L(S,ne*1.442,1.672,-74.419,.029,.576,.019,at);let b=L(S,0,1.72,-74.472,2.636,.008,.006,je),M={turn:0,height:.88,angle:-.19,field:41,dist:2.56,orbitFov:47,offset:0},I=new D,N=new Wt,z=new _e(1,1),V,H=Pa(r,h),U=Pa(r,u),W=[];await i(78,"\u6B63\u5728\u6821\u51C6\u76EE\u955C");let B=Z1(r,await Ep(t),c,W),Z=ex(c),q=c.joint.Head.getObjectByName("ControlChip"),ee={value:new ct},be=Pa(r,W,ee);o.layers.enable(3),c.joint.Portrait.layers.set(1),c.joint.Lily.layers.set(1),c.joint.Costume.layers.set(2),c.joint.Silk.layers.set(2);let ge=H1(r),pe=Pa(r,[ge.mirror]),{storage:Ee,frame:$,update:J}=k1(r,ge.glass),he=fs(r,0,.023,0),ue=["L","R"].map(ne=>({ankle:c.joint["Foot"+ne],mesh:fs(r,0,.018,0,.33,.466)})),fe=j(r),xe=Je(fe,0,0,0,.562,.007,je),Oe=Et(fe,.26,.307,.11,ui,1.64,1.21,.35);Et(fe,-.35,.12,.01,61149,1.8,1.52,.42);let O=en(fe,.23,.087,1.91,16763346,1.72,3.5),ce=new D,oe=matchMedia("(prefers-reduced-motion: reduce)"),te=0,ie=0,Te=0,Se;function Ie(){let ne=n.clientWidth||innerWidth,Le=n.clientHeight||innerHeight,se=Math.min(devicePixelRatio,1.6,Math.sqrt((navigator.maxTouchPoints?105e4:23e5)/(ne*Le)));ne===te&&Le===ie&&Te===se||(te=ne,ie=Le,Te=se,s.setPixelRatio(se),s.setSize(te,ie,!1),o.aspect=te/ie,o.updateProjectionMatrix())}let lt=r.background;function rt(ne,Le,se,Pe){Ie();let Xe=Le==="playing"&&ne.boarding?cl(ne.boarding):null;if(!se.third&&ne.chamber&&Le==="playing"){let De=ne.chamber.sec,Fe=1-E(De,3.9,5.96)*(1-E(De,69.76,71.61));se={...se,headYaw:se.headYaw*Fe,headPitch:se.headPitch*Fe,focus:se.focus*Fe}}if(!Xe?.join){Ce(ne,Le,se,Pe,Xe);return}let ze=Math.round(ie*(1-Xe.join));s.setScissorTest(!0);try{ze>0&&(s.setScissor(0,0,te,ze),Ce(ne,Le,se,Pe,Xe)),s.setScissor(0,ze,te,ie-ze),Ce({...ne,time:46},Le,se,Pe,Xe)}finally{s.setScissorTest(!1),s.setScissor(0,0,te,ie)}}let F=Hg(c.joint),R=0,Y=0,re,me=0,le=0,qe=1;function Ce(ne,Le,se,Pe,Xe){let ze=Le==="finale"?ne.coda:0,De=ze&&!oe.matches?E(ze,0,1.76):0;if(De){let C=1-De;se={...se,headYaw:se.headYaw*C,headPitch:se.headPitch*C,pitch:se.pitch*C,spin:xo(se.spin)*C,zoom:1+(se.zoom-1)*C,focus:se.focus*C}}let Fe=Le==="menu"||Le==="select",k=Fe?310:ne.time,ve=ne.real,Re=Ki(k),ke=!Fe&&ne.chamber,Ae=!Fe&&ne.waiting?.[1]==="fitting",de=!Fe&&ne.waiting?.[1]==="pose",Ke=oe.matches||re!==ne?1:1-Math.exp(-Pe*8);R+=(Number(de)-R)*Ke,Y+=(+!!ne.faceView-Y)*Ke,Ae&&!se.third&&(se={...se,third:!1,headPitch:0,headYaw:0,focus:0}),o.view?.enabled&&o.clearViewOffset();let $e=E(k,703.25,707)*(1-E(k,707.12,709.92)),Nt=E(k,704.18,706.45)*(1-E(k,707.6,710));S.visible=Nt>0&&!se.third,T.visible=Nt>0,S.position.y=3.51*(1-Nt),b.visible=k>=706.1&&k<707,b.position.y=2.84-2.32*E(k,706.1,707),A.visible=$e>0,A.position.y=.578-.41*(1-$e);let mt=!Fe&&k<46,gn=mt,un=Fe||k>=265&&k<767,Zn=!Fe&&wu(k),Qi=!Fe&&!!(ke?.keepVisor||ne.keepVisor)&&!(R*Y>.42),Jn=k>=767&&k<911,$n=k>=911;d.root.visible=gn,p.root.visible=Re===2,m.root.visible=un,ge.hall.visible=$n,Ee.visible=Jn,fe.visible=Fe;let vi=0,an=0,bn=0,Sn=ae;un&&(bn=m.update(k,ve,ne,Fe),an=.58),gn&&(d.update(k,ve,Xe),bn=ne.z,vi=ne.x,Sn=ne.angle);let nn=Re===2?Yu(k):null,Ui=nn?(k-180)*(oe.matches?.17:1):0;nn?(p.update(nn,Ui,se.third,oe.matches),an=.054+nn.rise*(.089+(oe.matches?0:.016*Math.sin(Ui*1.51))),c.fx.rinse.value.set(nn.surface-an,nn.brush-an,Math.max(nn.fill,nn.jets,nn.dry),nn.jets)):c.fx.rinse.value.z=0,Jn&&(an=.13+J(k,oe.matches),$.position.y=an),$n&&(Sn=ae,bn=1.16,an=.18,ge.update(k,ve,se.third,ne.returning,ze,oe.matches));let Qn=se.third;ee.value.set(0,0,0,0);let js=!Fe&&!Qn,Sr=mt?-.164:Zn?-.113:-.056,wr=0;Xe&&(Sr=-.164+.051*Xe.sit),un&&!Fe&&(wr=Du(k),Sn=ae+wr,m.turn(Sn),Sr-=.072*Math.abs(Math.sin(wr))),Jn&&(Sr+=.047*E(k,899,905)),$n&&(Sr=-.148-.067*E(k,915,919));let ei=Ou(k);if(Xe&&(ei.sit=Xe.sit),Zn&&(ei.sit=1-E(k,175.24,178.44),bn=-vu(ei.sit)),Fe)Se??=a1(),c.fx.imprint.value=Se(Pe),an=.729,Sn=.37+Math.sin(ve*.33)*.053,Object.assign(ei,{look:-.39,pitch:.022,wind:.15+.068*Math.sin(ve),gesture:0});else{Se=null;let C=c.fx.imprint;ke?C.value=E(ke.sec,66.19,66.74):((le!==Number(ne.neon)||re!==ne)&&(le=Number(ne.neon),me=C.value,qe=re!==ne?1:0),qe=Math.min(1,qe+Pe/(oe.matches?.18:.78)),C.value=qe===1?le:me+(le-me)*E(qe,0,1)),Object.assign(ei,{look:js?se.headYaw*.75*(1-ei.freeze):0,pitch:-(js?se.headPitch*.61:se.pitch*.24)*(1-ei.freeze),gesture:k>=315?ne.pose:0,phase:ne.phase,walk:mt?ne.walk:0,jog:ne.jog,stepLength:ne.stepLength,lateral:ne.dirX*Math.cos(Sn)-ne.dirZ*Math.sin(Sn),forward:ne.dirX*Math.sin(Sn)+ne.dirZ*Math.cos(Sn)})}if(c.model.position.set(vi,an,bn),c.model.rotation.y=Sn,ei.inhale=po(k,ne.hold),c.pose(ve,ei),nn){let{rise:C,jets:G}=nn,K=oe.matches?0:C,Q=Math.sin(Ui*1.13);c.joint.Spine.rotation.z+=.032*K*Q,c.joint.Head.rotation.x-=.057*K+.042*G;for(let[X,ye]of[["L",-1],["R",1]])c.joint["Hair"+X].rotation.z+=ye*K*(.176+.058*Math.sin(1.69*Ui+ye*.7)),c.joint["Train"+X].rotation.z+=ye*K*(.14+.052*Q),c.joint["Arm"+X].rotation.z+=ye*(K*(.113+.049*Math.cos(Ui*.89+ye))+.042*G),c.joint["Sleeve"+X].rotation.x-=.118*K}if(c.expression(!Fe&&k>=326?ne.expression:0,re===ne&&!oe.matches?Pe:null),ze&&c.fx.blink.value.lerp(z,E(ze,2.75,3.54)),nn&&!oe.matches){let C=E(k,199.32,199.75)-E(k,199.84,200.41)+E(k,239.72,240.1)-E(k,240.31,240.85);c.fx.blink.value.lerp(z,Math.max(C,.62*(E(k,223.74,226.5)-E(k,229.98,232.4))))}F(ei.gesture,re===ne&&!oe.matches?Pe:null),re=Fe?null:ne,Fe&&(c.joint.ArmL.rotation.y+=.39,c.joint.ArmL.rotation.x-=.086),y(ne.kit,k,ve,oe.matches,se.third),B(ke,ve,se.third,k,ei.inhale,oe.matches,Qi,ne.reflectedLine,k>=707&&ne.visorOpen),Z(ke,!Fe&&ne.chipLight||0,oe.matches,ve,se.third),o.layers.disable(1),o.layers.enable(2),o.layers.disable(4),js||o.layers.enable(1),(!js||ke&&ba(ke.sec,Qi)<.86)&&o.layers.enable(4),he.visible=mt||Re===2,he.position.set(vi,nn?.065:.02,bn),he.material.opacity=mt?.54:.88;for(let{ankle:C,mesh:G}of ue)G.visible=mt||Zn,G.visible&&(ce.set(0,0,.051),C.localToWorld(ce),G.position.set(ce.x,.019,ce.z),G.rotation.set(-ae*.5,Sn,0,"YXZ"),G.material.opacity=.91-.73*E(ce.y,.132,.234));lt.set($n?4404281:Jn?131333:1253167),r.fog.color.set(Fe?1385272:$n?2628930:Jn?131332:1320764),r.fog.density=Fe?.107:Jn?.152:gn?.055:$n?.026:.044;let So=Jn?.315+.12*E(k,890,902):Re===2?.49:Fe?.79:$n?.31+.43*E(k,911,913)-.68*E(ze,2.4,4.5):1;if(r.environmentIntensity=So*.84,r.children[0].intensity=.83*So,a.key.intensity=1.5*So,a.rim.intensity=(Fe?2.5:1.24)*So,o.near=.024,Fe){let C=o.aspect<.88,G=C?2.18:1.79;fe.position.set(.013,an+1.255,bn-.34),xe.rotation.y=.11,Oe.material.opacity=.34+.06*Math.cos(ve),o.position.set(.13+Math.sin(ve*.26)*.027,an+1.298,bn+G);let K=C?-.062:Math.max(-.69,-.225*o.aspect);o.lookAt(K,an+(C?.997:1.202),bn),o.fov=C?39:34}else if(Qn){let C=Zn?E(k,78,87)-E(k,148,158):0,G=E(k,695,699)*(1-E(k,705,710)),K=Xe?.sit||0,Q=(Zn?1.85-.683*C:mt?2.84-.99*K:$n?2.94:Jn?2.84:Re===2?2.14:2.666+.66*E(k,724,732)-1.13*G)*se.zoom,X=mt?se.yaw:ae+se.spin-.53*G-(.78-.408*E(k,731,735))*(E(k,720,727)-E(k,745,751))+wr*(un?Re===5?1.39:.8:0)+(Zn?.19+.49*(1-E(k,86,92))+.167*Math.cos(ve*.34):0),ye=Math.min(1.36,Math.max(-.52,(mt?.181+.005*K:$n?.117:.186)-se.pitch));if(ce.set(vi,an+(Zn?.863+.149*C+.18*E(k,175,179):Re===2?.873:mt?1.021-.158*K:.946),bn),ce.x+=.214*G,ce.y+=.216*G+.505*(E(k,728,732)-E(k,734,738)),o.position.set(vi+Math.sin(X)*Q*Math.cos(ye),ce.y+Math.sin(ye)*Q,bn+Math.cos(X)*Q*Math.cos(ye)),gn&&(o.position.z=Math.min(4.95,Math.max(-3.449,o.position.z)),o.position.x=Math.max(-4.43,Math.min(4.43,o.position.x))),un&&(o.position.x=Math.min(2.18,o.position.x),Re===5&&Math.abs(o.position.z+38.92)<1.44&&(o.position.x=Math.min(1.494,o.position.x))),gn&&o.position.z<.32&&(Math.abs(vi)>1.17?o.position.z=.32:o.position.x=Math.max(-1.19,Math.min(1.19,o.position.x))),nn&&(o.position.clampLength(0,2.62),o.position.y=Math.min(o.position.y,2.54)),Jn&&(o.position.z=Math.max(o.position.z,-4.99+(oe.matches?1.65:3.87)*E(k,899.5,910.65))),Xe)o.position.z=Math.max((mt?gs:0)-1.405,o.position.z),o.position.x=lr.clamp(o.position.x,-1.132,1.132);else if(Zn){o.position.z=Math.max(-1.405,o.position.z);let Be=1.132+2*E(k,46,48);o.position.x=lr.clamp(o.position.x,-Be,Be)}o.position.y=Math.max(.25,Math.min(gn?2.59:4.264,o.position.y)),o.lookAt(ce),o.fov=Zn?47-11*C:mt?57-10*K:47+10*E(k,724,734)*(1-E(k,754,764)),gn&&Xe&&(o.fov+=9*E(ne.boarding.sec,.68,1.4)*(1-E(ne.boarding.sec,2.48,4.68)))}else{let C=un&&Re!==7?Math.abs(Math.sin(wr)):0;if(ax(o,c,ne,se,Sn,Sr,C,oe.matches),nn){let K=1-E(Math.hypot(se.headPitch,se.headYaw),.03,.31),Q=E(k,199,208)-E(k,231,243),X=oe.matches?0:nn.rise,ye=oe.matches?0:E(k,190,193)-E(k,195,199);o.rotation.x+=(-.126-.192*ye+.074*Q+.005*X*Math.sin(Ui*1.31))*K,o.rotation.z+=.012*X*Math.sin(Ui*.84),o.fov-=K*(1-se.focus)*(10+Q*15)}ix(o,ke,oe.matches,se.distance);let G=_o(ke);G&&$1(ee.value,G,ke.motion-ke.washStart,oe.matches)}if(Qn&&!Fe&&fi(ke)&&(o.fov=o.aspect<1?58:48,o.setViewOffset(te,ie,te<ie?0:-te*.19,te<ie?ie*.225:0,te,ie)),Qn&&!Fe&&o.aspect<.85&&(o.fov+=11),R>.001&&un&&!Fe){let C=te<ie,G=Y,K=R;if(Qn){let Q=.512*G*K;o.position.y+=Q,ce.y+=Q,o.lookAt(ce),o.fov+=((C?26:12)-o.fov)*G*K}else{let Q=1-E(Math.hypot(se.headYaw,se.headPitch),.045,.24);o.fov+=((C?41-27*G:25-18*G)-o.fov)*K*Q,o.rotation.x+=(-.131+.129*G-o.rotation.x)*K*Q}o.setViewOffset(te,ie,C?0:.111*te*K,C?ie*.101*K:0,te,ie)}if($e){let C=te<ie,G=ne.kitFrame||(ne.kitClose?1:0),K=[[.9,C?-.223:-.204,C?80:44,2.71,48,0],[1.456,-.006,C?32:17.1,1.07,39,0],[1.316,-.047,C?17:9.7,.85,30,0],[.96,-.164,C?43:23,1.87,39,.147]][G],Q=oe.matches||ne!==V?1:1-Math.exp(-Pe*9.2),[X,ye,Be,Ze,Ye,nt]=K;for(let[Bt,Rt]of Object.entries({height:X,angle:ye,field:Be,dist:Ze,orbitFov:Ye,offset:nt}))M[Bt]+=(Rt-M[Bt])*Q;M.turn+=xo((ne.kitAngle||0)-M.turn)*Q,V=ne;let st=xo(M.turn)*$e;c.model.rotation.y+=st,A.rotation.y=st;let Qe=C?0:te*.181,_t=C?ie*.22:0;if(Qn){let Bt=ae+se.spin*(1-$e),Rt=.046-se.pitch,Ct=M.dist*se.zoom;ce.set(vi,an+M.height,bn),I.set(vi+Math.sin(Bt)*Ct*Math.cos(Rt),ce.y+Math.sin(Rt)*Ct,bn+Math.cos(Bt)*Ct*Math.cos(Rt)),N.position.copy(I),N.lookAt(ce),o.position.lerp(I,$e),o.quaternion.slerp(N.quaternion,$e),o.fov+=(M.orbitFov*(C?1.74:1)-o.fov)*$e}else o.rotation.x+=(M.angle-o.rotation.x)*$e,o.rotation.y*=1-$e,o.fov+=(M.field-o.fov)*$e,Ae&&o.layers.disable(2);let Ut=M.offset/(2*Math.tan(o.fov*ae/360)*(Qn?M.dist:3.09));o.setViewOffset(te,ie,(Qe+(Qn?1:-1)*ie*Ut)*$e,_t*$e,te,ie)}else V=null;if(De){let C=E(ze,.15,3.38);Qn?(ce.set(vi,an+1.39,bn),N.position.copy(o.position),N.lookAt(ce),o.quaternion.slerp(N.quaternion,C)):o.rotation.x+=(-.037-o.rotation.x)*C,o.fov+=((Qn?17:14)/Math.min(1,Math.max(.55,o.aspect))-o.fov)*C}o.updateProjectionMatrix(),o.updateMatrixWorld(),ke?.mode==="implant"&&!se.third&&(q.getWorldPosition(I),I.z=2*W[0].world.elements[14]-I.z,I.project(o),ne.chipX=lr.clamp(.5+.5*I.x,.22,.78),ne.chipY=lr.clamp(.5-.5*I.y,.185,.57)),H(o,gn,Xe?.sit*Wu||0),be(o,Zn),p.mirror.visible=!!nn&&o.position.z>-1.58,x(o,p.mirror.visible),w(o,S.visible,0,S.position.y),U(o,un&&!Fe),pe(o,$n&&js),_(ne,!Fe,Qn),g(r,o,js&&nn,Ui,oe.matches)}return{draw:rt,renderer:s,cam:o,hero:c}}var jp={paper:[.17,.94,1.65,.21],stamp:[1.938,2.44,1.48,0],lower:[3.403,5.69,3.75,.26],magnet:[6.04,6.66,1.42,0],carriage:[7.926,11.076,3.04,.34],stop:[11.08,11.59,1.52,0],probe:[12.944,14.24,3.95,.34],sweep:[16.855,19.55,2.14,-.46],pass:[19.916,20.61,2.7,0],stars:[21.9,25.477,5.32,.66],ticket:[25.731,26.73,1.52,.08]};var $u=[0,3,2,4,1,5,7,6],y3=[.29,.07,.78,.41,.28,.03,.76,.43],v3=[0,3,1,2,4,7,5,6];function ux(n){if(n?.mode!=="wash"&&n?.mode!=="retry")return null;let e=n.retry?Math.min(2,n.errors||1):0,t=Math.max(0,n.motion-n.washStart),i=[3.38,2.37,1.82][e],s=Math.floor(t/i),r=v3[(s+e*2)%8];return{level:e,time:t,event:s,index:r,age:t-s*i,exit:Ru(n)}}var Qu=n=>"cvAir"+(n+1),fx=(n,e,t)=>y3[n]-(.034+.005*(n%3)+.012*t)*e,dx=n=>[.812,.68,.569][n];function px(n,e,t,i){let s=$u.map((r,o)=>{let a=Qu(r);return Array.from({length:3},()=>{let l=document.createElement("p"),c=document.createElement("span"),h=document.createElement("span");return c.lang="ja",c.textContent=e.voices[a].ja.replace(/。$/,""),h.textContent=e.actions[a],l.style.top=11.2+o*9.42+"%",l.append(c,h),n.append(l),l})});return r=>{let{level:o,time:a,index:l,age:c,exit:h}=ux(r),u=dx(o),f=e.voices[Qu(l)].duration,d=E(c,0,.3)*(1-E(c,f*.64,f));n.dataset.level!==String(o)&&(n.dataset.level=String(o)),n.classList.toggle("only-zh",!t.jaCaptions),n.classList.toggle("only-ja",!t.captions);let p=_o(r),x=p?E(p.phase,.72,1.29)*(1-E(p.phase,3.63,4.87)):1;n.style.opacity=E(a,0,.7)*(1-E(h,.54,1));for(let[g,m]of s.entries()){let _=$u[g]===l?d:0,y=p&&g%2,v=fx(g,i.matches?0:a,o),S=v-Math.round((v-.5)/u)*u,w=E(h+Math.abs(g-3.5)*.075,.29,.99);for(let[A,T]of m.entries()){let b=(y?1-S:S)+(A-1)*u,M=Math.abs(b-.5),I=E(a,0,.55+g*.034)*(1-w),N=A===1?_:0,z=Math.abs(g-3.5)/3.5,V=p?(.12+.52*z+.31*N)*(.1+.9*x):1;T.style.opacity=I*(.79+.21*N)*(1-E(M,.52,.74))*V;let H=p&&!i.matches?Math.sin((b-.5)*Math.PI):0,U=i.matches?0:Math.sin(a*.79+g)*.26-w*3.2+H*H*(3.5-g);T.style.transform="translate3d("+b*100+"%, "+U+"vmin,0) rotate("+H*(3.5-g)*1.64+"deg)",T.style.setProperty("--glow",N.toFixed(2))}}}}var ef=class{constructor(e,t,i,s){this.ctx=e,this.bank=i,this.active=new Set,this.bus=e.createGain();let r=e.createBiquadFilter(),o=e.createBiquadFilter();r.type="highpass",r.frequency.value=172,o.type="lowpass",o.frequency.value=8400,this.bus.connect(r).connect(o).connect(t);let a=e.createConvolver(),l=e.createGain();a.buffer=s,l.gain.value=.48,o.connect(a).connect(l).connect(t),this.buffers=[],this.ready=Promise.all($u.map(async c=>{let h=i.voices[Qu(c)];h&&(this.buffers[c]=await e.decodeAudioData(jc(h.data)))})).catch(()=>{})}reset(){let e=this.ctx.currentTime;this.bus.gain.cancelScheduledValues(e),this.bus.gain.setTargetAtTime(0,e,.074);for(let t of this.active)t.fade.gain.cancelScheduledValues(e),t.fade.gain.setTargetAtTime(0,e,.032),t.src.stop(e+.15);this.active.clear(),this.group=null}update(e,t){let i=ux(e);if(!i){this.group&&this.reset();return}let{time:s,event:r,level:o,index:a,age:l,exit:c}=i,h=this.ctx.currentTime;(this.group!==e||this.start!==e.washStart)&&(this.reset(),this.group=e,this.start=e.washStart,this.event=-1);let u=(t?.35:.54)+o*.058;if(this.bus.gain.setTargetAtTime(u*(1-E(c,.02,.86)),h,.08),r===this.event||!this.buffers[a]||c>.06)return;this.event=r;let f=$u.indexOf(a),d=fx(f,s-l,o),p=dx(o),x=d-Math.round((d-.5)/p)*p,g=Math.min(1,Math.max(-1,(x-.5)/p*2)),m=_o(e),_=m?(r%2?.91:-.91)*(1-m.gather):Math.sign(g||1)*(.51+Math.abs(g)*.4);this.play(a,l,_,o)}play(e,t,i,s){let r=this.ctx,o=r.currentTime,a=this.buffers[e],l=.975-.019*s,c=a.duration/l-t;if(c<.18)return;let h=r.createBufferSource(),u=r.createGain(),f=r.createStereoPanner();h.buffer=a,h.playbackRate.value=l;let d=this.bank.voices[Qu(e)].gain||1;u.gain.setValueAtTime(0,o),u.gain.linearRampToValueAtTime(d,o+.074),u.gain.setValueAtTime(d,o+c-.085),u.gain.linearRampToValueAtTime(0,o+c),f.pan.setValueAtTime(i,o),f.pan.linearRampToValueAtTime(s===2?0:-i*.57,o+c),h.connect(u).connect(f).connect(this.bus);let p=[[.21,-i,.32+s*.07],[.46,i,.17+s*.055]];s&&p.push([.76,-i,.1+s*.045]);for(let[g,m,_]of p){let y=r.createDelay(),v=r.createStereoPanner(),S=r.createGain();v.pan.value=m,y.delayTime.value=g,S.gain.value=_,u.connect(y).connect(S).connect(v).connect(this.bus)}let x={src:h,fade:u};this.active.add(x),h.onended=()=>{this.active.delete(x),h.disconnect(),u.disconnect(),f.disconnect()},h.start(o,t*l)}};function mx(n,e,t){let i=n.createGain(),s=n.createBiquadFilter(),r=n.createBiquadFilter();s.type="highpass",s.frequency.value=230,r.type="lowpass",r.frequency.value=4400,i.gain.value=0,e.connect(i).connect(s).connect(r);let o=n.createConvolver(),a=n.createBuffer(2,Math.ceil(n.sampleRate*1.28),n.sampleRate),l=9574;for(let d=0;d<2;d++){let p=a.getChannelData(d);for(let x=0;x<p.length;x++){l=Math.imul(1664525,l)+1013904223|0;let g=x/n.sampleRate-.033;g>0&&(p[x]=l/2147483648*Math.exp(-5.2*g)*Math.min(1,g*64))}}o.buffer=a;let c=n.createGain(),h=n.createDelay(.2),u=n.createGain(),f=n.createGain();c.gain.value=.31,u.gain.value=.112,f.gain.value=.065,h.delayTime.value=.128,r.connect(o).connect(c).connect(t),r.connect(h).connect(u).connect(t),h.connect(f).connect(h);for(let[d,p,x]of[[.083,-.6,.068],[.191,.6,.056]]){let g=n.createDelay(.2),m=n.createStereoPanner(),_=n.createGain();g.delayTime.value=d,m.pan.value=p,_.gain.value=x,r.connect(g).connect(m).connect(_).connect(t)}return i}var tf={step:[.89,1.34],step2:[1.94,2.44],button:[4.41,5.18],latch:[6.862,7.53],press:[8,11.2],laser:[12,15.54],mist:[16,18.4],water:[20,23.96],fan:[24.11,26.91],pack:[28,30.9],seal:[30.81,31.99],equip:[0,2.36],bell:[3,5.94],power:[6,8.99],pearl:[16.02,16.82],burst:[18.04,19.47]};function yr(n,e,t,i=0,s=.71){let r=n.createBiquadFilter();return r.type=e,r.frequency.value=t,r.Q.value=s,r.gain.value=i,r}function gx(n,e,t,i,s,r){let o=n.createDynamicsCompressor();for(let[a,l]of Object.entries({threshold:e,knee:t,ratio:i,attack:s,release:r}))o[a].value=l;return o}var nf=class{constructor(e,t){this.bank=e,this.pref=t,this.speech=new Audio,this.transients=new Set,this.epoch=0,this.line=""}start(){if(!this.ctx){let e=this.ctx=new AudioContext,t=gx(e,-5,5,8,.003,.14),i=e.createGain(),s=e.createWaveShaper();i.gain.value=.39,s.curve=Float32Array.from({length:4097},(f,d)=>{let p=d/1024-2,x=Math.abs(p);return x<=.64?p:Math.sign(p)*(.64+.19*Math.tanh((x-.64)/.19))}),s.oversample="2x",t.connect(i).connect(s).connect(e.destination),this.voice=e.createGain(),this.voice.connect(t),this.dialog=e.createGain(),this.inward=mx(e,this.dialog,this.voice);let r=e.createGain();r.gain.value=1.19,this.near=e.createStereoPanner(),this.dialog.connect(this.near).connect(yr(e,"highpass",78)).connect(yr(e,"peaking",285,-1.25,.9)).connect(yr(e,"peaking",2650,1.55,.76)).connect(gx(e,-15,9,2,.008,.15)).connect(r).connect(this.voice);let o=this.reflections=e.createGain();o.gain.value=0;let a=e.createConvolver(),l=e.createBuffer(2,Math.floor(e.sampleRate*1.36),e.sampleRate),c=9574;for(let f=0;f<2;f++){let d=l.getChannelData(f);for(let p=0;p<d.length;p++){c=Math.imul(1664525,c)+1013904223|0;let x=p/e.sampleRate-.032;d[p]=x>0?c/2147483648*Math.exp(-4.6*x)*Math.min(1,95*x):0}}a.buffer=l,this.whispers=new ef(e,this.voice,this.bank,l);let h=e.createGain();h.gain.value=.29;let u=this.dialog.connect(o).connect(yr(e,"highpass",255)).connect(yr(e,"lowpass",5900));u.connect(a).connect(h).connect(this.voice);for(let[f,d,p]of[[.152,.21,-.55],[.291,.148,.63],[.48,.078,-.29]]){let x=e.createDelay(),g=e.createGain(),m=e.createStereoPanner();x.delayTime.value=f,g.gain.value=d,m.pan.value=p,u.connect(x).connect(g).connect(m).connect(this.voice)}e.createMediaElementSource&&(this.foreground=e.createMediaElementSource(this.speech),this.foreground.connect(this.dialog)),this.mix=e.createGain(),this.duck=e.createGain(),this.mix.connect(this.duck).connect(t),this.air=e.createGain(),this.air.gain.value=0,this.wind=yr(e,"lowpass",1600),this.air.connect(yr(e,"highpass",190)).connect(this.wind).connect(this.mix),this.room=e.createStereoPanner(),this.roomTone=yr(e,"lowpass",Math.min(20500,e.sampleRate*.475)),this.room.connect(this.roomTone).connect(this.mix),this.motor=e.createGain(),this.motor.gain.value=0,this.motor.connect(this.room),this.pool=e.createGain(),this.pool.gain.value=0,this.pool.connect(this.mix),this.ready=Promise.all(["foley","belt","gear","bath","cues"].map(async f=>{this[f]=await e.decodeAudioData(jc(this.bank[f]))})).then(()=>{let f=e.createBufferSource();f.buffer=this.belt,f.loop=!0,f.loopStart=.5,f.loopEnd=17.5,f.connect(this.motor),f.start();let d=e.createBufferSource();d.buffer=this.bath,d.loop=!0,d.loopStart=.88,d.loopEnd=15.55,d.connect(this.pool),d.start(0,.88)})}this.ctx.resume(),this.level()}level(){let{mute:e,voiceVolume:t,effectVolume:i}=this.pref;this.speech.volume=this.foreground?1:e?0:t*.01,this.ctx&&(this.voice.gain.setTargetAtTime(e?0:t*.01,this.ctx.currentTime,.012),this.mix.gain.setTargetAtTime(e?0:i*.01,this.ctx.currentTime,.012),this.ducking=null)}balance(){let e=!this.pref.mute&&this.pref.voiceVolume>0&&!this.speech.paused;e!==this.ducking&&(this.ducking=e,this.duck.gain.setTargetAtTime(e?.53:1,this.ctx.currentTime,e?.052:.32))}face(e){if(!this.room)return;let t=.62*Math.sin(e);Math.abs(t-(this.lastPan||0))<.004||(this.lastPan=t,this.room.pan.setTargetAtTime(t,this.ctx.currentTime,.067))}stop(){this.speech.pause(),this.ctx&&this.ctx.suspend()}reset(){this.whispers?.reset(),this.marking(!1),this.skipped="",this.inhaling=null,this.speech.pause(),this.line="",this.epoch++;for(let e of this.transients)e.stop();this.transients.clear(),this.pool&&(this.pool.gain.cancelScheduledValues(this.ctx.currentTime),this.pool.gain.setValueAtTime(0,this.ctx.currentTime))}mixCue(e){let t=this.ctx.currentTime,i=/^cv(R[123]|Oath)/.test(e),s=/^(?:face\d|pose\d|kit\d|cvHint|cvRegret)/.test(e),r=/[1357b]$/.test(e)?1:-1,o=this.near.pan;o.cancelScheduledValues(t),o.setValueAtTime(s?.29*r:0,t),s&&o.linearRampToValueAtTime(-.09*r,t+this.bank.voices[e].duration),this.reflections.gain.setValueAtTime(i?1:0,t);let a=String(e).startsWith("inner");this.inward.gain.setValueAtTime(a?1:0,t),this.dialog.gain.setValueAtTime((this.bank.voices[e].gain||1)*(a?.48:i?.93:1),t)}cue(e,t=1,i=0){let s=this.bank.voices[e];this.skipped="",!(!s||!this.ctx||this.pref.mute)&&(this.speech.pause(),this.mixCue(e),this.speech.src="data:audio/"+s.mime+";base64,"+s.data,i>0&&(this.speech.currentTime=i),this.speech.playbackRate=Math.min(2,Math.max(1,t)),this.speech.preservesPitch=!0,this.speech.play().catch(()=>{}),this.line=String(e))}remaining(e){return!e||this.pref.mute||this.line!==e||this.speech.paused||this.speech.ended?0:Math.max(.01,((this.speech.duration||this.bank.voices[e].duration)-this.speech.currentTime)/this.speech.playbackRate)}resumeLine(){this.line&&!this.speech.ended&&this.speech.play().catch(()=>{})}skipLine(e){this.skipped=e,this.speech.pause(),this.line="",this.balance()}dimMachines(){if(!this.motor)return;let e=this.ctx.currentTime;for(let t of[this.motor,this.pool,this.air])t.gain.setTargetAtTime(0,e,.32)}source(e,t,i,s,r,o,a){let l=this.ctx,c=l.createBufferSource(),h=l.createGain(),u=l.createStereoPanner();return c.buffer=this[e],u.pan.setValueAtTime(t,r),u.pan.linearRampToValueAtTime(i,r+s),c.connect(h).connect(u).connect(a),h.gain.setValueAtTime(0,r),h.gain.linearRampToValueAtTime(o,r+.009),h.gain.setValueAtTime(o,r+s*.78),h.gain.linearRampToValueAtTime(0,r+s),this.transients.add(c),c.onended=()=>{this.transients.delete(c),c.disconnect(),h.disconnect(),u.disconnect()},c}afterDecode(e){let t=this.epoch;this.ready.then(()=>{t===this.epoch&&e()})}inhale(e){if(!this.foley||this.pref.mute)return;let t=this.ctx.currentTime;if(!this.inhaling&&e>.003){let i=this.inhaling=this.ctx.createBufferSource();i.buffer=this.foley,i.loop=!0,i.loopStart=tf.mist[0]+.15,i.loopEnd=tf.mist[1]-.21,i.connect(this.air),i.start(t,i.loopStart),this.transients.add(i),i.onended=()=>{this.transients.delete(i),i.disconnect()}}this.inhaling&&(this.inhaling.playbackRate.setTargetAtTime(.68+.32*e,t,.055),this.wind.frequency.setTargetAtTime(1300+2450*e,t,.08),this.air.gain.setTargetAtTime(.46*Math.sqrt(e)*(1-e**6),t,.045),e<=.003&&(this.inhaling.stop(t+.21),this.inhaling=null))}marking(e,t=0){if(!e||this.pref.mute){this.laser&&(this.laser.stop(),this.laser=null);return}if(this.laser){let a=t<.035?.78:t<.806?1.07+.068*Math.sin(t*245):1.28;this.laser.playbackRate.setTargetAtTime(a,this.ctx.currentTime,.021);return}if(!this.foley)return;let[i,s]=tf.laser,r=this.ctx.currentTime,o=this.source("foley",-.29,-.19,4,r,.42,this.room);o.loop=!0,o.loopStart=i,o.loopEnd=s,o.start(r,i),this.laser=o}play(e,t=.57,i=1,s=0){let r=jp[e]||tf[e];if(!this.ctx||!r||this.pref.mute)return;let o=jp[e]?"cues":["equip","bell","power"].includes(e)?"gear":["pearl","burst"].includes(e)?"bath":"foley";if(!this[o])return this.afterDecode(()=>this.play(e,t,i,s));let a=o==="foley"&&!["button","step","step2"].includes(e)||["carriage","probe","sweep","pass"].includes(e),[l,c,h=1,u=0]=r,f=this.ctx.currentTime,d=this.source(o,s,s+u,(c-l)/i,f,t*h,a?this.room:this.mix);d.playbackRate.value=i,d.start(f,l,c-l)}sync(e,t=0,i=null){if(!this.ctx)return;this.whispers.update(i,!this.speech.paused&&!this.speech.ended);let s=Yu(e),r=s?s.fill:Math.max(0,Math.min(1,(t-7)/4,(69-t)/5)),o=s?Math.max(0,Math.min(1,(s.surface-1.43)*4.8)):0,a=s?r*(12+6*s.agitate+5*s.drain):r*30;this.roomTone.frequency.setTargetAtTime(Math.min(20500,this.ctx.sampleRate*.475)*Math.pow(.059,o),this.ctx.currentTime,.11),this.pool.gain.setTargetAtTime(a,this.ctx.currentTime,.17),this.motor.gain.setTargetAtTime((e<180?.045:e>764?.094:.28)*(1-r),this.ctx.currentTime,.16),this.balance()}};var xx=[[4,62.66,67],[13,159.38,166],[14,230.1,235],[15,253.62,258],[16,317.58,322],[18,383.76,387],[19,446.4,451],[20,485.3,495],[21,566.78,571],[22,647.76,652],[23,684.12,689.35],[24,692.08,696],[26,719.43,723],[27,730.23,734],[28,770.96,779],[30,808.36,814],[31,833.68,837],[32,855.27,861],[33,885.1,891],[34,891.2,894],[35,894.25,900],[36,912.28,920]],yx=n=>"inner"+String(n).padStart(2,"0"),W5=Object.fromEntries([[1,27,"\u521D\u6B21\u5165\u573A"],[2,30,"\u9760\u8FD1\u5EA7\u6905"],[3,32,"\u7AD9\u5230\u955C\u524D"],[5,80.5,"\u76EE\u955C\u9760\u8FD1"],[6,81.5,"\u955C\u4E2D\u5012\u5F71"],[7,90.5,"\u521D\u6B21\u63D0\u95EE"],[8,91.5,"\u8FDF\u7591"],[9,92.5,"\u91CD\u65B0\u4F5C\u7B54"],[10,93.5,"\u4EC5\u5269\u4E00\u9879"],[11,152,"\u7EE7\u7EED\u4F69\u6234"],[12,152.1,"\u6458\u4E0B\u76EE\u955C"],[17,326.5,"\u8BD5\u6446\u59FF\u52BF"],[25,707.01,"\u56DE\u60F3\u7F16\u53F7"],[29,763.9,"\u4F4E\u5934\u770B\u6807\u7B7E"],[37,34,"\u5165\u573A\u505C\u7559"],[38,35,"\u955C\u524D\u505C\u7559"],[39,326.6,"\u51DD\u89C6"],[40,326.7,"\u5FAE\u7B11"],[41,707.6,"\u6458\u4E0B\u5934\u82B1"],[42,707.7,"\u72D0\u72F8\u5C3E\u5DF4"],[43,707.8,"\u8BD5\u6234\u76EE\u955C"],[44,919.8,"\u542C\u89C1\u81EA\u5DF1\u7684\u58F0\u97F3"],[45,920.05,"\u5C55\u5385\u7B49\u5F85"],...xx.map(([n,e])=>[n,e,""])].map(([n,e,t])=>[yx(n),[e,t]])),vx=n=>n.map(([e])=>[e===644?643:e===691?689.35:e,String(e)]);function M3(n,e,t){if(n.time<46)return n.z<-2.27?38:37;if(e==="pose"){if(n.expression===6)return 39;if([1,2,3,5].includes(n.expression))return 40}if(e==="fitting"){if(n.keepVisor&&/^kit0[12]$/.test(n.remark?.id))return 43;if(n.kit.tail==="fox")return 42;if(!n.kit.flower)return 41}if(e==="price")return t?44:45}function _x(n){let e=null,t,i=0,s=0,r=!1,o=0,a;function l(){e&&n.line===e.id&&n.skipLine(e.id),e=null}function c(h,u,f,d,p,x){a!==h&&(e=null,t=null,a=h,r=!1,o=0);let g=h.time,m=h.chamber,_=h.waiting?.[1],y=h.remark,v=h.innerSeen??=[];p.current()&&(r=!0);let S=M3(h,_,r&&!v.includes(44)),w=S&&[S,h.pose,h.expression,y?.id,p.busy].join("/");(w!==t||h.walk>.12&&g<46||p.busy)&&(t=w,i=0,s=12+Math.random()*13),i+=f;let A=n.remaining(n.line)>0;if(o=A?0:o+f,e&&(e.age+=f,(n.skipped===e.id||n.line!==e.id&&!n.pref.mute||h.boarding||h.returning||e.gate!==_||e.answer&&m?.mode!=="answer"||e.scene&&e.scene!==m||!A&&e.age>=e.end)&&l(),e)||h.boarding||h.returning||p.busy||A||o<.18||f<=0)return;function T(M,I=1/0){if(!M||v.includes(M))return!1;let N=yx(M),z=n.bank.voices[N];return!z||z.duration+.21>I?!1:(v.push(M),e={id:N,gate:_,scene:m,answer:m?.mode==="answer",age:0,end:Math.max(1.55,z.duration+.29)},n.cue(N),o=0,!0)}if(m){if(m.sec>=6.65&&m.sec<14.5&&T(5,14.5-m.sec),m.sec>=17.76&&m.sec<24.5&&T(6,24.5-m.sec),m.mode==="answer"){let M=m.age;M>=.6&&M<5&&T(m.errors===1?9:m.mistakes>=2?10:m.slot===0?7:8,5-M),M>=11.2&&M<15.5&&!m.mistakes&&T(8,15.5-M)}m.mode==="exit"&&m.age>(m.keepVisor?.64:5.22)&&T(m.keepVisor?11:12,9.99-m.age);return}let b=x.key?x.left:1/0;if(!(y&&(!y.active||y.age<n.bank.voices[y.id].duration+.76))){if(g<46){if(h.real<3.8)return;if(h.z<-2.27){if(T(3))return}else if(h.z<1&&h.z>-1.1){if(T(2,b))return}else if(h.real<9&&T(1,b))return}if(!(_==="pose"&&h.pulse>7&&T(17))&&!(_==="fitting"&&h.pulse>7.6&&T(25,b))&&!(S&&i>=s&&T(S,b))&&!(_||d>1)){if(!u.third&&u.headPitch<-.58&&g>=743&&g<880&&!v.includes(29)){let M=n.bank.script.findIndex(([N])=>N>g),[I]=n.bank.script[M-1];if(g>I+n.bank.voices[I].duration+.2&&T(29,n.bank.script[M][0]-g))return}for(let[M,I,N]of xx){if(I>g)break;if(!(g>=N||M===34&&!v.includes(33)||M===35&&!v.includes(34))&&T(M,N-g))return}}}}return{update:c,stop:l,get current(){return e}}}function Mx(n,e,t,i){let s=!1,r=!1,o=!1,a=0,l=0,c,h;n.volume=0,n.src="data:audio/"+e.mime+";base64,"+e.data;let u=()=>Math.min(1,Math.max(0,t.musicVolume*.01));function f(_){l=_,h?h.gain.value=_:n.volume=_}function d(_,y){cancelAnimationFrame(a);let v=performance.now(),S=l,w=A=>{let T=Math.max(0,Math.min(1,(A-v)/y));f(S+(_-S)*T*T*(3-2*T)),T<1?a=requestAnimationFrame(w):_||n.pause()};a=requestAnimationFrame(w)}function p(_){r!==_&&(r=_,i())}function x(){!s||t.mute||!u()||document.hidden||o||(!h&&n.volume===1&&l===0&&window.AudioContext&&(c=new AudioContext,h=c.createGain(),h.gain.value=0,c.createMediaElementSource(n).connect(h).connect(c.destination)),c?.state==="suspended"&&c.resume().catch(()=>{}),!(!n.paused&&!r)&&(o=!0,n.play().then(()=>{s&&!t.mute&&!document.hidden&&u()?(p(c?.state==="suspended"),d(u(),850)):n.pause()}).catch(_=>{s&&!t.mute&&_.name==="NotAllowedError"&&p(!0)}).finally(()=>{o=!1})))}function g(_=s){s=_,t.mute||!u()||document.hidden?(cancelAnimationFrame(a),n.pause(),f(0),p(!1)):s?n.paused||r?x():d(u(),210):(p(!1),n.paused||d(0,490))}let m=_=>{_.target.closest?.("#audio")||_.code==="KeyM"||s&&(r||n.paused)&&x()};for(let _ of["pointerdown","pointerup","keydown"])window.addEventListener(_,m,!0);return document.addEventListener("visibilitychange",()=>g()),{update:g,retry:x,blocked:()=>r}}var sf=document.getElementById("loading"),bx=document.getElementById("loadText"),Sx=document.getElementById("progress"),b3=document.getElementById("loadPercent");function Kp(n,e){let t=Math.floor(Math.max(0,Math.min(n,100)));Sx.getAttribute("aria-valuenow")!==String(t)&&(sf.style.setProperty("--loaded",t),b3.textContent=t+"%",Sx.setAttribute("aria-valuenow",t)),bx.textContent!==e&&(bx.textContent=e)}function wx(){if(Kp(100,"\u5B9E\u9A8C\u5BA4\u5DF2\u5C31\u7EEA"),matchMedia("(prefers-reduced-motion: reduce)").matches)return;sf.classList.add("dawnReady");let n=()=>sf.classList.remove("dawnReady"),e=sf.getAnimations().find(t=>t.animationName==="dawnOut");e?e.finished.then(n,n):n()}function Zp(n,e,t){return n.line===e&&!n.pref.mute&&n.speech.currentTime>0?n.speech.currentTime:t}function Tx(n,e,t,i){let s={...Object.fromEntries(e.script),...e.actions},r=n.querySelector("#plate"),o=n.querySelector("#line"),a=n.querySelector("#jaLine"),l=matchMedia("(prefers-reduced-motion: reduce)");function c(h,u){if(h.textContent!==u){if(h===o&&u){let f=u.match(/[^，。？！]+[，。？！]*/gu)||[u];h.replaceChildren(...f.map(d=>{let p=document.createElement("i");return p.textContent=d,p}))}else h.textContent=u;!u||l.matches||(h.getAnimations().forEach(f=>f.cancel()),h.animate([{opacity:.34,translate:"0 .16em"},{opacity:1,translate:"0 0"}],{duration:195,easing:"cubic-bezier(.18,.72,.28,1)"}))}}return(h,u)=>{let f=e.voices[h],d=h?.startsWith("inner"),p=i.captions&&s[h]||"",x=i.jaCaptions&&f?.ja||"",g=1;if(h&&t.skipped===h&&(p=x=""),f&&(p||x)){let _=Zp(t,h,u),y=t.line===h&&!t.pref.mute&&t.remaining(h)>0,v=d?Math.max(1.55,f.duration+.29):Math.max(2.65,Math.min(8,(s[h]||x).length*.246),f.duration+.28);if(_<-.13||!y&&u>v)p=x="";else{if(f.cut){let[S,w]=f.cut;p=_<w?p.slice(0,S):p.slice(S),f.jaCut&&(x=_<w?x.slice(0,f.jaCut):x.slice(f.jaCut))}!y&&!l.matches&&(g=Math.min(1,Math.max(0,(v-u)/.29)))}}n.hidden=!p&&!x,n.style.opacity=g,n.dataset.size!==i.captionSize&&(n.dataset.size=i.captionSize);let m=d?"inner":f?.who==="C"?"doll":f?.who==="A"?"system":"guide";r.dataset.voice!==m&&(r.dataset.voice=m),c(o,p),c(a,x)}}var rf=Math.PI*2,Jp=["#ffda9d","#ffafd3","#ace6ff","#fff3cd"],of=(n,e,t)=>n+(e-n)*t;function Ax(n){let e=document.createElement("canvas"),t=e.getContext("2d");e.id="starTransfer",e.setAttribute("aria-hidden","true"),e.hidden=!0,n.after(e);let i=9574,s=()=>(i=i*16807%2147483647)/2147483647,r=Array.from({length:206},()=>[s()*rf,s(),s()**3,s()*rf]),o=Aa.map(({u:c,left:h,right:u},f)=>{let d=f>=17,p=d?of(1.69,-1.69,(f-17)/12):of(-2.18,2.18,f/16),x=d?139:175;return{x:c-.5,width:u-h,tx:(d?92:0)-Math.cos(p)*x,ty:Math.sin(p)*x,tint:Jp[f%4],power:f%4===0?1.32:.77}});function a(c,h,u,f){u<.12||(t.fillStyle=f,t.beginPath(),t.moveTo(c,h-1.45*u),t.quadraticCurveTo(c+.08*u,h-.11*u,c+u,h),t.quadraticCurveTo(c+.08*u,h+.11*u,c,h+1.45*u),t.quadraticCurveTo(c-.08*u,h+.11*u,c-u,h),t.quadraticCurveTo(c-.08*u,h-.11*u,c,h-1.45*u),t.fill())}function l(c,h,u,f){let d=t.createRadialGradient(c,h,0,c,h,u);d.addColorStop(0,f+"bf"),d.addColorStop(.22,f+"55"),d.addColorStop(1,f+"00"),t.fillStyle=d,t.fillRect(c-u,h-u,2*u,2*u)}return(c,h,u)=>{if(!u){e.hidden=!0;return}e.hidden=!1;let f=e.clientWidth,d=e.clientHeight,p=Math.min(2,devicePixelRatio,1800/Math.max(f,d));if(!f||!d)return;let x=Math.round(f*p),g=Math.round(d*p);(e.width!==x||e.height!==g)&&(e.width=x,e.height=g),t.resetTransform(),t.clearRect(0,0,x,g);let m=Math.min(g,x*1.31)/720,_=Math.hypot(x,g)/m*.5,y=E(c,910.98,914.5),v=h?0:y*y,S=E(c,907.4,910.64)*(1-E(c,911.32,913.7));t.translate(x*.5,g*.5),t.scale(m,m),t.globalCompositeOperation="source-over";let w=t.createRadialGradient(0,0,8,0,0,_);w.addColorStop(0,"#403053"),w.addColorStop(.32,"#202142"),w.addColorStop(.65,"#0b1231"),w.addColorStop(1,"#030713"),t.globalAlpha=S,t.fillStyle=w,t.fillRect(-_,-_,_*2,_*2),t.globalCompositeOperation="lighter";let A=h?0:c-906,T=E(c,906.35,908.46)*(1-y);for(let[V,H,U,W]of r){let B=(.06+H)*_*(1+v*(2+U)),Z=.78+.22*Math.cos(A*2+W),q=V+.034*A,ee=B*Math.cos(q),be=B*Math.sin(q);t.globalAlpha=T*Z*(.41+.55*U),U>.72?a(ee,be,U*4.6*Z,Jp[Math.floor(H*4)]):(t.fillStyle="#f6dfec",t.fillRect(ee,be,1+U*2,1+U*2))}let b=E(c,907.99,910.62),M=E(c,909.5,910.72);t.save(),t.scale(1+v*4,1+v*4),t.rotate(-.32*b),t.globalAlpha=M*(1-y),l(-49,24,294,"#704558"),t.strokeStyle="#ffda9d94",t.lineWidth=1;for(let V of[231,241,286]){t.beginPath();let H=(V===241?-1:1)*A*.22+V;t.arc(0,0,V,H,H+rf*M*(V===286?.66:.93)),t.stroke()}t.save(),t.rotate(.13*A);for(let V=0;V<72;V++)t.rotate(rf/72),t.fillStyle=V%6?"#efc58da3":"#ffeac2",t.fillRect(-.58,231,1.16,V%6?4:12),V%18===0&&a(0,241,11,Jp[V/18]);t.restore();let I=Math.min(565,x/m*.82),N=new Path2D;for(let[V,{x:H,width:U,tx:W,ty:B,tint:Z,power:q}]of o.entries()){let ee=h?0:V*.032,be=E(c,906.4+ee,907.31+ee),ge=E(c,908.26+ee*.94,909.87+ee*.87),pe=of(I*H,W,ge),Ee=of(h?0:(1-be)*320,B,ge),$=(1-ge)*be*116;t.globalAlpha=be*(1-y)*.95,t.fillStyle=Z,$>1&&t.fillRect(pe-U*I*.5,Ee-$*.5,U*I,$);let J=(3+ge*(6+3*Math.cos(A*2.2+V)))*q;l(pe,Ee-$*.5,J*3.1,Z),a(pe,Ee-$*.5,J,"#fff5cd"),N.lineTo(pe,Ee)}N.closePath(),t.globalAlpha=M*(1-y)*.9,t.strokeStyle="#fff2bb",t.lineWidth=1.62,t.stroke(N),t.fillStyle="#ffc59930",t.fill(N);let z=1+Math.sin(A*2)*.087;l(74,-4,92*z,"#ffba9e"),a(74,-4,37*z,"#fff2c8"),a(138,48,10,"#ffafcd"),a(33,-66,8,"#aee8ff"),t.restore(),t.globalAlpha=E(c,910.61,911.72)*(1-E(c,911.72,913.65))*(h?.13:.37),l(0,0,_,"#ffd6b6"),t.globalAlpha=1}}var S3=[[180,3.25,3.68,"airlock"],[265,1.84,2.04,"gate"],[767,2.9,2.8,"case"],[911,4.65,3.5,"stars"]];function w3(n){for(let[e,t,i,s]of S3){if(n<e-t||n>e+i)continue;let r=E(n,e-t,e-.12)*(1-E(n,e+.12,e+i));return{kind:s,amount:r}}}function Ex(n,e){let t=matchMedia("(prefers-reduced-motion: reduce)"),i=document.createElement("div");i.id="transfer",i.innerHTML='<div class="bulkhead"></div><div class="bulkhead"></div><i></i>',n.after(i);let s=Ax(i);i.hidden=!0;function r(a){e.getAnimations().forEach(h=>h.cancel()),e.hidden=!1;let l=t.matches?[{opacity:1},{opacity:0}]:[{opacity:1,transform:"scaleY(1)"},{opacity:1,offset:.09},{opacity:0,transform:"scaleY(1.6)"}],c=e.animate(l,{duration:t.matches?125:a,easing:"cubic-bezier(.31,.02,.26,.99)"});c.onfinish=()=>{e.hidden=!0}}function o(a){let l=w3(a);if(s(a,t.matches,l?.kind==="stars"&&l.amount),!l||l.kind==="stars"){i.hidden=!0;return}if(i.className!==l.kind&&(i.className=l.kind),i.hidden=!1,l.kind==="airlock"){let c=t.matches?1:E(a,176.86,179.57)-E(a,180.43,183.09),h=E(a,179.51,180.51);i.style.opacity=t.matches?l.amount:1,i.style.setProperty("--travel",(c-1)*103+"%"),i.style.setProperty("--light","rgb("+(252-144*h)+","+(126+104*h)+","+(193+61*h)+")"),i.style.setProperty("--steam",.55*(E(a,179.96,180.72)-E(a,181.19,183.65)));return}i.style.opacity=l.kind==="gate"&&!t.matches?E(l.amount,0,.42):l.amount,i.style.setProperty("--panel",t.matches?"0%":(l.amount-1)*101+"%")}return{open:r,draw:o}}var T3={chair:6,breath:5,wash:5,send:5,resin:5,dip:5,mark:5,price:18,answer:25,oath:6,gear:12,fitting:30},A3=["","","answer","oath","gear"];function $p(n){if(n.boarding||n.returning||n.time>=926)return"";if(n.time<46)return n.near?"chair":"";if(n.chamber)return Vs(n.chamber)?A3[n.chamber.step]:"";let e=n.waiting?.[1];return e==="pose"||e==="price"&&n.cancelled?"":e||""}var af=class{constructor(){this.reset()}reset(){this.key="",this.left=this.total=0,this.active=!1}update(e,t){return e?(e!==this.key&&(this.key=e,this.active=!1,this.left=this.total=T3[e]),this.left=Math.max(0,this.left-t),this.active=this.left===0):(this.reset(),!1)}correct(e){let t=e.chamber;switch(this.key){case"answer":return Yn[t.matched][2];case"gear":return t.choice}}};function Rx(n,e,t){let i=Array.from(n("answers").children),s=null;function r(){if(!s)return;let{button:f}=s;s=null,f.classList.remove("pressing"),f.style.removeProperty("--charge")}function o(f,d){let p=e();if(s||p?.mode!=="answer"||!ds(p).includes(f))return!1;p.choice=f;let x=i[f];return s={owner:d,button:x,b:p,i:f,elapsed:0},x.classList.add("pressing"),a(),!0}function a(){let{button:f,elapsed:d}=s;f.style.setProperty("--charge",Math.min(100,100*d/ur)+"%")}function l(f){s?.owner===f&&r()}function c(f,d){if(!s)return!1;let{b:p,i:x,elapsed:g}=s;if(p!==e()||p.mode!=="answer"||p.choice!==x)return r(),!1;let m=ur-g;return m>f+1e-7?(s.elapsed+=f,a(),!1):(r(),d<m-1e-7?!1:(t(x),!0))}function h(f,d){let p=e();if(p?.mode!=="answer")return!1;if(/^Digit[123]$/.test(f))return o(ds(p)[Number(f.slice(-1))-1],f),!0;if(!["KeyE","Space","Enter"].includes(f))return!1;let x=i.indexOf(d);return o(x>=0&&f!=="KeyE"?x:p.choice,f),!0}function u(){i.forEach((f,d)=>{f.oncontextmenu=p=>p.preventDefault(),f.onclick=()=>{f.blur(),ji(e())&&t(d)},f.onpointerdown=p=>{p.button!==0||!p.isPrimary||!o(d,p.pointerId)||(p.preventDefault(),f.setPointerCapture(p.pointerId))},f.onpointermove=p=>{if(s?.owner!==p.pointerId)return;let x=f.getBoundingClientRect();(p.clientX<x.left||p.clientX>x.right||p.clientY<x.top||p.clientY>x.bottom)&&r()},f.onpointercancel=f.onpointerup=f.onlostpointercapture=p=>l(p.pointerId)})}return{bind:u,key:h,tick:c,cancel:r,release:l}}var E3=[["\u81EA\u5206\u3067\u52D5\u304D\u305F\u3044","\u4ECA\u306E\u59FF\u52E2\u3092\u4FDD\u3064","\u59FF\u52E2\u3092\u5909\u3048\u305F\u3044"],["\u8ABF\u6574\u3092\u62D2\u3080","\u81EA\u5206\u3067\u8ABF\u6574\u3059\u308B","\u8ABF\u6574\u3068\u5C55\u793A\u3092\u53D7\u3051\u5165\u308C\u308B"],["\u53CE\u8535\u3092\u671B\u3080","\u81EA\u5206\u3067\u884C\u52D5\u3059\u308B","\u6301\u3061\u5E30\u3089\u308C\u308B\u306E\u3092\u62D2\u3080"]],Qp=["\u6211\u4E0D\u518D\u81EA\u5DF1\u51B3\u5B9A\u2026\u2026","\u88AB\u6253\u5F00\u2026\u2026\u88AB\u5C55\u793A\u2026\u2026","\u53EF\u4EE5\u88AB\u5E26\u8D70\u4E86\u2026\u2026","\u8EAB\u4F53\u8D8A\u6765\u8D8A\u8F7B\u2026\u2026","\u4E0D\u7528\u81EA\u5DF1\u52A8\u4E86\u2026\u2026","\u88AB\u8F7B\u8F7B\u6253\u5F00\u7684\u65F6\u5019\u5F88\u8212\u670D\u2026\u2026"],R3=["\u3082\u3046\u81EA\u5206\u3067\u306F\u6C7A\u3081\u306A\u3044\u2026\u2026","\u958B\u304B\u308C\u3066\u2026\u2026\u98FE\u3089\u308C\u3066\u2026\u2026","\u3082\u3046\u3001\u9023\u308C\u3066\u5E30\u3063\u3066\u3082\u3089\u3048\u308B\u2026\u2026","\u4F53\u304C\u3069\u3093\u3069\u3093\u8EFD\u304F\u306A\u308B\u2026\u2026","\u3082\u3046\u52D5\u304B\u306A\u304F\u3066\u3044\u3044\u2026\u2026","\u305D\u3063\u3068\u958B\u304B\u308C\u308B\u3068\u6C17\u6301\u3061\u3044\u3044\u2026\u2026"],Cx="M3 8h15l-4-4m4 4-4 4M21 16H6l4 4m-4-4 4-4",Ix="M5 5l14 14M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0",C3=[[Cx,"M12 2l8 9-8 11-8-11zM4 11h16M12 2l-3 9 3 11 3-11z","M4 10a8 8 0 0 1 14-3l2 3m0-5v5h-5M20 14a8 8 0 0 1-14 3l-2-3m0 5v-5h5"],[Ix,"M5 5v14M12 5v14M19 5v14M3 9h4m3 6h4m3-7h4","M12 2Q12 11 2 12Q12 13 12 22Q12 13 22 12Q12 11 12 2ZM19 2v5m-2.5-2.5h5"],["M12 21 4 13C-2 6 7 0 12 7c5-7 14-1 8 6z",Cx,Ix],["M2 7q10-4 20 0v7q0 5-6 3l-4-2-4 2q-6 2-6-3zM6 10h12","M2 12q10-14 20 0-10 14-20 0zM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0"]];function Px(n,e,t,i,s,r){let o=matchMedia("(prefers-reduced-motion: reduce)"),a=n.actions,l=(b,M,I)=>{let N=document.createElement(M);return N.textContent=I,e(b).append(N),N};function c(b,M,I,N=!1){let z=s.captions||N&&!s.jaCaptions?M:"",V=s.jaCaptions?I:"";if(!(b.cn===z&&b.jp===V)&&(b.cn=z,b.jp=V,b.replaceChildren(),b.classList.toggle("dual",!!(z&&V)),z&&b.append(z),V)){let H=document.createElement("span");H.lang="ja",H.className="translation",H.textContent=V,b.append(H)}}let h=px(e("washText"),n,s,o),u=[-1,0,1].map(()=>l("echoes","div",""));function f(b,M){let{phase:I,open:N,gather:z}=M,V=!o.matches,H=E(I,.59,1.05),U=I>1.2,W=E(I,3.77,4.26)*(1-E(I,5.75,6));e("echoes").classList.toggle("resolved",U);for(let Z=0;Z<3;Z++){let q=Z-1,ee=u[Z],[be,ge]=U?[b.slot,Yn[b.slot][2]]:Z===0&&b.firstMiss?b.firstMiss:[b.slot,b.wrong],pe=U?W*(q?1-E(z,.14,.6):E(z,.42,.8)):q?N*(1-H):0;if(ee.style.opacity=pe,pe<=0)continue;c(ee,Yn[be][1][ge],E3[be][ge]);let Ee=V?z:0;ee.style.left=50+q*31*(1-Ee)+"%",ee.style.top=(U?63:60)+(V?U?-4*Ee:3*H:0)+"%",ee.style.transform="translate(-50%,-50%) scale("+(q?1:1+.16*Ee)+")",ee.style.clipPath=!U&&V?"inset(0 "+H*50+"%)":"none"}}let d=[0,1].map(()=>l("thoughts","span","")),p=[0,1,2].map(()=>l("oaths","i","")),x=Array.from({length:45},()=>l("oathWave","i","")),g=e("tunnel"),m=[.5,2.28,4.06,5.4,6,8.74,12.02,14.6,17.6],_=Array.from(e("answers").children),y=-1,v=!1;function S(b){let M=b.sec-8.5,I=E(M,0,3)*(1-E(M,14.5,18)),N=o.matches;g.style.opacity=I*(.76+.16*E(M,4,15)+(N?0:b.nudge*.14));let z=Math.max(0,m.findLastIndex(U=>U<=M)),V=Math.max(0,(M-m[z])/(m[z+1]-m[z]||1)),H=.34+.4*E(M,3,15);for(let U=0;U<g.children.length;U++){let W=g.children[U],B=V-U*.09,Z=N?0:E(B,0,.26)*(1-E(B,.26,1)),q=H+U*.23+Z*(.47-.1*E(M,6,14));W.style.transform="scale("+q+")",W.style.opacity=(U===0?.94:U===1?.56:.28)*(N?.54:.68+.32*Z)}}function w(b,M){let I=b.mode==="wash"||b.mode==="retry";if(t("washText",I),t("thoughts",!I),I){h(b);return}d.forEach((N,z)=>{let V=b.motion+3.6*z,H=Math.floor(V/7.2),U=V%7.2;if(N.cycle!==H){N.cycle=H;let W=Math.floor(Math.random()*Qp.length);W===y&&(W=(W+1)%Qp.length),N.phrase=y=W,N.style.setProperty("--x",6+Math.random()*9+"%"),N.style.setProperty("--y",8+Math.random()*7+"%")}c(N,Qp[N.phrase],R3[N.phrase]),N.style.opacity=.83*E(U,0,.76)*(1-E(U,3.6,5.2))*(1-E(M,0,.67)),o.matches||(N.style.transform="translateY("+(1.1-U*.55)+"vmin)")})}function A(b){let{mode:M,slot:I,locked:N,voice:z,age:V,rate:H}=b,U=M==="written",W=M==="speak",B=M==="oath",Z=n.voices[z],q=Z?.envelope,ee=Zp(r,z,V*(H||1)),be=W?E(ee,0,Z.duration*.96):0,ge=e("pledge"),pe=e("oathText");if(U){let he=Math.min(1,V/b.span),ue=e("oathSeal"),fe=e("hud"),xe=[fe.offsetWidth,fe.offsetHeight,pe.offsetHeight,ue.offsetWidth].join("/");if(ge.dataset.stage!==M||ge.dataset.layout!==xe){let Oe=ue.getBoundingClientRect(),O=fe.getBoundingClientRect(),ce=document.body.classList.contains("rotated")?Oe.left+Oe.width*.5-O.left-O.width*.63:O.top+O.height*.37-Oe.top-Oe.height*.5;ue.style.setProperty("--dock",ce+"px"),ge.dataset.layout=xe}ge.style.setProperty("--lift",o.matches?0:E(he,.23,.72)),ge.style.setProperty("--unfold",E(he,.51,.76)),e("quiz").style.setProperty("--dissolve",E(he,.57,.93)),p.forEach((Oe,O)=>Oe.style.setProperty("--vow",E(he,.022+O*.068,.19+O*.068)))}let Ee="cvOath"+(I+1);B||U?c(pe,B?"\u786E\u8BA4\u4E0E\u5BA3\u8A93":"\u4EBA\u5076\u6A21\u5F0F\u5DF2\u5199\u5165",B?"\u78BA\u8A8D\u3068\u5BA3\u8A93":"\u4EBA\u5F62\u30E2\u30FC\u30C9\u767B\u9332\u5B8C\u4E86",!0):c(pe,a[Ee],n.voices[Ee].ja,!0),ge.dataset.stage!==M&&(ge.dataset.stage=M),ge.style.setProperty("--read",be*100+"%"),ge.style.setProperty("--arc",1-(N+be)/3),p.forEach((he,ue)=>{let fe=ue<N?"fixed":!B&&ue===I?"current":"";he.className!==fe&&(he.className=fe)});let $=ee*24,J=he=>(q?.[he]||0)*.01;x.forEach((he,ue)=>{let fe=Math.abs(ue-22),xe=$-fe*.56,Oe=Math.floor(xe),O=o.matches?.22:J(Oe)*(1-xe+Oe)+J(Oe+1)*(xe-Oe);he.style.transform="scaleY("+(.09+O*(1-.032*fe))+")"})}function T(b){let{mode:M,slot:I,locked:N,matched:z}=b,V=M==="gear",H=M==="answer",U=M==="reject",W=M==="reply"||U,B=b.step===3||M==="written",Z=M==="written",q=M==="pass",ee=M==="question"||H,be=V||ee||W||q||B;if(t("quiz",be),!be)return;let ge=e("quiz"),pe=V?"gear":B?"oath":W?"reply":q?"passed":"test";ge.className!==pe&&(ge.className=pe),i("quizMode",V?"\u88C5\u5907\u9009\u62E9":B?"\u786E\u8BA4\u4E0E\u5BA3\u8A93":W?"\u539F\u4EBA\u683C\u56DE\u590D":"\u539F\u4EBA\u683C\u6D4B\u8BD5"),t("quizProgress",!V);for(let[J,he]of Array.from(e("quizProgress").children).entries())he.className=J<(B?N:z)?"done":J===I?"active":"";let Ee=V?"\u9009\u62E9\u540E\u7EED\u5DE5\u5E8F\u7684\u4F69\u6234\u65B9\u5F0F":ee?a[Yn[I][0]]:q?"\u539F\u4EBA\u683C\u670D\u4ECE\u903B\u8F91\u6027\u6D4B\u8BD5\u901A\u8FC7":W?Yn[I][1][U?b.wrong:Yn[I][2]]:"";if(ee?c(e("question"),Ee,n.voices[Yn[I][0]].ja,!0):(e("question").cn=null,e("question").classList.remove("dual"),i("question",Ee)),t("question",!!Ee),t("answers",V||H),V||ee){let J=V?["\u7EE7\u7EED\u4F69\u6234","\u5378\u4E0B\u88C5\u5907"]:Yn[I][1],he=V?[0,1]:ds(b);if(ge.dataset.slots!==he.join("")){ge.dataset.slots=he.join(""),ge.style.setProperty("--choices",he.length),ge.dataset.count=he.length;for(let ue=0;ue<3;ue++){let fe=e("branches").children[ue];if(fe.style.display=ue<he.length?"":"none",e("listening").children[ue].hidden=ue>=he.length,ue<he.length){let xe=600*(ue+.5)/he.length;fe.setAttribute("d","M300 3C"+(300+(xe-300)*.19)+" 35 "+xe+" 8 "+xe+" 42")}}}_.forEach((ue,fe)=>{let xe=he.indexOf(fe);ue.hidden=xe<0,!ue.hidden&&(ue.getAttribute("aria-keyshortcuts")!==String(xe+1)&&ue.setAttribute("aria-keyshortcuts",String(xe+1)),ue.lastChild.textContent!==J[fe]&&(ue.lastChild.textContent=J[fe],ue.querySelector("path").setAttribute("d",C3[V?3:I][fe])),ue.classList.toggle("focus",fe===b.choice),V||e("branches").children[xe].classList.toggle("lit",fe===b.choice))})}t("pledge",B),t("repeatLine",M==="confirm"),B&&A(b);let $=U?"\u51B7\u73DE\u3000\xB7\u3000\u56DE\u7B54\u4E2D":W?"\u51B7\u73DE\u3000\xB7\u3000\u8BB0\u5F55\u4E2D":q?"\u4E09\u6761\u56DE\u590D\u5DF2\u8BB0\u5F55":M==="speak"?"\u51B7\u73DE\u3000\xB7\u3000\u590D\u8FF0\u4E2D":Z?"\u4EBA\u5076\u6A21\u5F0F\u5DF2\u5199\u5165":M==="lead"?"\u8046\u542C\u5F15\u5BFC":"";i("feedback",$),t("feedback",!!$)}return(b,M)=>{let I=Yi(b),N=fi(b);if(!N&&!v)return;v=N,t("tunnel",I);let z=b?.mode==="gear"||b?.mode==="implant";t("affect",N&&b.written&&!z);let V=N&&!I&&!z&&M&&(s.captions||s.jaCaptions);t("words",V);let H=N?Ru(b):0,U=N&&b.retry&&(b.mode==="retry"||b.mode==="wash")?b.errors:0,W=U===2?_o(b):null;if(t("echoes",!!W&&V),W&&V&&f(b,W),t("correction",!!U&&!W),U&&!W){let B=e("correction");B.dataset.level!==String(U)&&(B.dataset.level=U);let Z=(b.motion-b.washStart)*(.4+.08*U);if(B.style.opacity=(o.matches?.58:E(Z,0,.63)*(.73+.08*U))*(1-E(H,.1,1)),!o.matches)for(let q=0;q<B.children.length;q++){let ee=B.children[q],be=(Z*.41+q/B.children.length)%1;ee.style.transform="scale("+(.22+Math.pow(1-be,2)*1.72)+") rotate("+((q%2?1:-1)*Z*13+q*21)+"deg)",ee.style.opacity=E(be,0,.16)*(1-E(be,.48,1))}}if(!N){t("quiz",!1);return}I&&S(b),V&&w(b,H),T(b)}}function Lx(n,e,t){let i=n.querySelector("#voiceToggle"),s=n.querySelector("#voiceList"),r=i.querySelector("span"),o=i.querySelector("small"),a=Object.keys(e.bank.actions).filter(x=>/^doll\d+$/.test(x)).sort(),l=String(a.length).padStart(2,"0");o.textContent=l;let c=()=>a.includes(e.line)&&!e.speech.paused&&!e.speech.ended?e.line:"";function h(x){s.hidden=!x,i.setAttribute("aria-expanded",String(x))}function u(x){if(e.pref.mute||!Number(e.pref.voiceVolume)){t("\u8BF7\u5148\u5F00\u542F\u914D\u97F3\u97F3\u91CF",2.5),r.textContent="\u914D\u97F3\u5DF2\u9759\u97F3";return}x===c()?(e.speech.pause(),e.line=""):(e.cue(x),n.clientWidth>n.parentElement.clientWidth*.55&&h(!1))}let f=a.map((x,g)=>{let m=document.createElement("button");m.type="button",m.dataset.line=x;let _=e.bank.actions[x];return m.innerHTML='<small></small><span></span><i aria-hidden="true"></i>',m.firstChild.textContent=String(g+1).padStart(2,"0"),m.children[1].textContent=_,m.setAttribute("aria-pressed","false"),m.onclick=()=>u(x),s.append(m),m});i.onclick=()=>h(s.hidden);let d="";function p(x){let g=x.time>=913.6&&x.time<926&&!x.returning;if(n.hidden=!g,!g){s.hidden||h(!1);return}let m=c();!e.pref.mute&&Number(e.pref.voiceVolume)&&r.textContent!=="\u4EBA\u5076\u8BED\u97F3"&&(r.textContent="\u4EBA\u5076\u8BED\u97F3"),m!==d&&(f.forEach((_,y)=>_.setAttribute("aria-pressed",String(a[y]===m))),o.textContent=m?String(a.indexOf(m)+1).padStart(2,"0")+" / "+l:l,n.classList.toggle("speaking",!!m),d=m),m&&n.style.setProperty("--progress",Math.min(100,100*e.speech.currentTime/e.bank.voices[m].duration)+"%")}return{update:p,current:c,get open(){return!n.hidden&&!s.hidden},get busy(){return this.open||!!c()},close(){h(!1)},key(x){if(!this.open)return!1;if(x==="Escape")return h(!1),i.focus(),!0;let g=a[Number(x.match(/^Digit([1-5])$/)?.[1])-1];return g?(u(g),!0):!1}}}function cf(n,e){let t=n.closest(".panel"),i=null;function s(o){if(!e()||o.touches.length!==1)return;o.preventDefault();let a=o.touches[0];i={x:a.clientX,y:a.clientY,id:a.identifier,top:t?.scrollTop,axis:t?"":"adjust",initial:n.value}}function r(o){if(!i)return;let a=Array.from(o.changedTouches).find(h=>h.identifier===i.id);if(!a||!e())return;o.preventDefault();let l=a.clientY-i.y,c=i.x-a.clientX;if(!i.axis&&Math.hypot(l,c)>5&&(i.axis=Math.abs(l)>Math.abs(c)?"adjust":"scroll"),i.axis==="scroll")t.scrollTop=i.top-c;else if(i.axis==="adjust"||o.type==="touchend"){let h=n.getBoundingClientRect(),u=Math.max(0,Math.min(1,(a.clientY-h.top-8)/Math.max(1,h.height-16))),f=n.value;n.value=Number(n.min)+(Number(n.max)-Number(n.min))*u,n.value!==f&&n.dispatchEvent(new Event("input",{bubbles:!0}))}o.type==="touchend"&&(n.value!==i.initial&&n.dispatchEvent(new Event("change",{bubbles:!0})),i=null)}n.addEventListener("touchstart",s,{passive:!1}),n.addEventListener("touchmove",r,{passive:!1}),n.addEventListener("touchend",r,{passive:!1}),n.addEventListener("touchcancel",()=>{i=null})}function Dx(n,e,t){let i=n("lensDistance"),s=n("distancePanel"),r=n("distanceRange"),o=n("distanceNear"),a=n("distanceFar"),l,c;function h(x){s.hidden!==!x&&(s.hidden=!x,i.setAttribute("aria-expanded",String(x)))}function u(){let x=Math.round(Qc(l)*100);r.value=x,n("distanceValue").textContent=x+"%",r.style.setProperty("--pos",x+"%"),r.setAttribute("aria-valuetext",x===0?"\u8138\u90E8\u7279\u5199":x===100?"\u4F69\u6234\u524D\u89C6\u8DDD":x+"%"),o.setAttribute("aria-pressed",String(x===0)),a.setAttribute("aria-pressed",String(x===100))}function f(x){Ip(l)&&(l[c]=x,u())}i.onclick=x=>{h(s.hidden),x.detail&&i.blur(),!s.hidden&&!x.detail&&r.focus()},o.onclick=()=>{f(0),t()},a.onclick=()=>{f(1),t()},cf(r,e),r.oninput=()=>f(r.valueAsNumber/100),r.onchange=t;let d=x=>x instanceof Node&&(i.contains(x)||s.contains(x)),p=x=>{!s.hidden&&!d(x.target)&&h(!1)};return document.addEventListener("pointerdown",p,!0),document.addEventListener("focusin",p),{update(x,g){let m=!g&&Ip(x)?x:null,_=Jc(m);m===l&&_===c||(m!==l&&h(!1),l=m,c=_,i.hidden=!m,m&&u())},key(x){return x.code==="Escape"&&!s.hidden?(h(!1),i.focus(),!0):d(x.target)&&["Space","Enter","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Home","End"].includes(x.code)}}}var Mo=Math.PI*2,Nx=["\u8155\u3092\u4E0B\u308D\u3057\u3066","\u7247\u624B\u3067\u3054\u6328\u62F6","\u4E21\u624B\u3092\u4E0A\u3052\u3066","\u624B\u3092\u91CD\u306D\u3066","\u8033\u3092\u6F84\u307E\u305B\u3066","\u4E21\u624B\u3067\u30CF\u30FC\u30C8","\u304A\u51FA\u8FCE\u3048","\u4E21\u8155\u3092\u5E83\u3052\u3066"],Ux=["\u3044\u3064\u3082\u306E\u9854","\u3084\u3055\u3057\u3044\u5FAE\u7B11\u307F","\u3044\u305F\u305A\u3089\u306A\u30A6\u30A4\u30F3\u30AF","\u6E80\u9762\u306E\u7B11\u307F","\u6065\u3058\u3089\u3046\u4F0F\u3057\u76EE","\u6D41\u3057\u76EE\u306E\u5FAE\u7B11\u307F","\u307E\u3063\u3059\u3050\u306A\u773C\u5DEE\u3057","\u5B89\u3089\u304B\u306A\u5BDD\u9854"],La="#ffdaa1",em="#ff9ac8",Da="#97edff",lf=(n,e,t)=>n+(e-n)*t,I3=[[.12,"press",.18,.79,-.56],[1.8,"pearl",.26,.8,.44],[3.27,"stars",.56,.94,-.33],[5.48,"power",.18,1.26,0],[6.86,"magnet",.39,1.29,.22],[7.19,"probe",.25,1.24,-.25],[8.32,"ticket",.62,.87,0],[9.21,"stamp",.34,1.1,0]];function Fx(n,e,t){let i=n("night"),s=n("lastWords"),r=n("lastSerial"),o=i.getContext("2d"),a=9.64,l=.71,c=9574,h=()=>(c=Math.imul(c,1664525)+1013904223>>>0)/4294967296,u=Array.from({length:240},()=>[h(),h(),h()*Mo,h()**3]),f=Aa.map(({left:y,right:v,u:S},w)=>({angle:Mo*w/Aa.length,r:270+64*Math.cos(w*2.32),color:[La,Da,em,La][w%4],x:(S-.5)*604,w:(v-y)*604,lag:h()*.88})),d=new Path2D("M0 -1 Q.1 -.11 .76 0 Q.1 .11 0 1 Q-.1 .11 -.76 0 Q-.1 -.11 0 -1");function p(y,v,S,w){o.save(),o.translate(y,v),o.scale(S,S),o.fillStyle=w,o.fill(d),o.scale(.43,.43),o.fillStyle="#fffdf3",o.fill(d),o.restore()}function x(y,v,S,w,A=1){o.strokeStyle=w,o.lineWidth=A,o.beginPath(),o.ellipse(0,0,y,v,S,0,Mo),o.stroke()}function g(){if(e.reset(),e.dimMachines(),r.style.opacity="0",s.hidden=!0,s.replaceChildren(),s.classList.toggle("dual",t.captions&&t.jaCaptions),t.captions&&s.append(e.bank.actions.farewell),t.jaCaptions){let y=document.createElement("div");y.lang="ja",y.textContent=e.bank.voices.farewell.ja,s.append(y)}}function m(y,v){for(let[w,...A]of I3)y<w&&v>=w&&e.play(...A);y<l&&v>=l&&e.cue("farewell"),e.balance();let S=v-l;s.hidden=!t.captions&&!t.jaCaptions||e.skipped==="farewell"||S<0||S>5.12,s.style.opacity=E(S,0,.33)*(1-E(S,4.57,5.12))}function _(y,v){let S=i.clientWidth,w=i.clientHeight;if(!S||!w)return;let A=Math.min(devicePixelRatio,1.6,2048/Math.max(S,w)),T=Math.round(S*A),b=Math.round(w*A),M=Math.min(b,T*1.15)/1e3;(i.width!==T||i.height!==b)&&(i.width=T,i.height=b),o.resetTransform(),o.clearRect(0,0,T,b);let I=v?0:y,N=E(y,1.56,4.28),z=E(y,8.83,a),V=E(y,.07,2.31),H=E(y,5.1,6.83),U=I*.6,W=b*.48;o.save(),o.translate(T/2,W),o.scale(M,M);let B=o.createRadialGradient(0,-32,12,0,0,840);B.addColorStop(0,"#372444"),B.addColorStop(.36,"#201a34"),B.addColorStop(.71,"#0e1329"),B.addColorStop(1,"#050915"),o.globalAlpha=N,o.fillStyle=B,o.fillRect(-T/M,-b/M,2*T/M,2*b/M);let Z=o.createRadialGradient(0,0,50,0,0,579);Z.addColorStop(0,"#10091b00"),Z.addColorStop(.47,"#11092749"),Z.addColorStop(1,"#07091afb"),o.globalAlpha=V*.94,o.fillStyle=Z,o.fillRect(-T/M,-b/M,2*T/M,2*b/M);for(let[J,he,ue,fe]of u){o.globalAlpha=(.37+.26*Math.sin(U*1.8+ue))*V;let xe=(J-.5)*T/M,Oe=(he-.48)*b/M-I*fe*2;fe>.86?p(xe,Oe,4+4*fe,La):(o.fillStyle=fe>.4?Da:"#fff",o.fillRect(xe,Oe,1+fe*2,1+fe*2))}let q=V*(1-.9*z);o.globalAlpha=q,x(349,349,0,"#ffc69b64",1.4),x(356,356,0,"#ffd5a33b"),x(472,227,-.4+.11*Math.sin(U),"#ffd5aa76",1.1),x(439,231,.39-.14*Math.sin(U),"#cfccff59");for(let J=0;J<72;J++){let he=J*Mo/72+U*.035;o.save(),o.rotate(he),o.fillStyle=J%6?"#f9ddb77e":La,o.fillRect(-.76,349,1.52,J%6?5:13),J%18||p(0,349,15,em),o.restore()}let ee=E(y,2.86,4.45);o.save(),o.globalAlpha=ee*q,o.translate(0,v?-142:lf(-24,-142,H)),o.rotate(-.47);let be=v?.7:1.11-.44*H;o.scale(be,be);let ge=o.createLinearGradient(-80,-106,64,100);ge.addColorStop(0,"#ffcbb3"),ge.addColorStop(.54,"#fff2c8"),ge.addColorStop(1,"#eca680"),o.fillStyle=ge,o.shadowColor="#ffb264",o.shadowBlur=28*M,o.beginPath(),o.arc(0,0,113,-Mo/6,Mo/6,!0),o.bezierCurveTo(-78,93,-78,-93,56.5,-113*Math.sin(Mo/6)),o.fill(),o.shadowBlur=0,p(19,-38,49+3*Math.sin(I*2),La),p(-51,-7,13,Da),p(13,21,8,em),o.restore();let pe=f.map(({angle:J,r:he,x:ue,lag:fe})=>{let xe=J+.19*I+.34*Math.sin(J+U),Oe=v?H:E(y,4.58+fe,5.95+fe),O=v?ue:lf(he*Math.cos(xe),ue,Oe),ce=v?57:lf(he*Math.sin(xe),57,Oe)-Math.sin(Oe*Math.PI)*98;return[O,ce,Oe]});if(o.globalAlpha=q*(1-H)*.54,o.strokeStyle="#ffdbb98c",o.lineWidth=1.25,!v){o.beginPath();for(let[J,he]of pe)o.lineTo(J,he);o.closePath(),o.stroke()}let Ee=E(y,7.09,8.19),$=lf(-305,305,Ee);for(let[J,{lag:he,w:ue,color:fe,x:xe}]of f.entries()){let[Oe,O,ce]=pe[J],oe=Math.sin(I*2.7+J*7.1),te=E(y,5.71+he,6.32+he);te>0&&(o.globalAlpha=te*q,o.fillStyle=$>xe?La:"#f6f0fc",o.fillRect(xe-ue/2,57-58*te,ue,116*te)),o.globalAlpha=E(y,.3+he,2.26+he)*(1-te)*q,(!v||ce===1)&&(o.shadowColor=fe,o.shadowBlur=M*17,p(Oe,O,11+6*oe+9*ce,fe),o.shadowBlur=0)}Ee>0&&Ee<1&&!v&&(o.globalAlpha=Math.sin(Ee*Math.PI),o.fillStyle=Da,o.shadowColor=Da,o.shadowBlur=14*M,o.fillRect($,-25,3,162),p($,-22,13,Da),o.shadowBlur=0),o.restore(),r.style.opacity=E(y,6.65,7.37)*(1-z),r.style.top=(W+152*M)/A+"px"}return{begin:g,update:m,draw:_,end:a}}var Me=n=>document.getElementById(n),tt=(n,e)=>{Me(n).hidden=!e},Pn=(n,e)=>{Me(n).textContent!==e&&(Me(n).textContent=e)},Ji=window.ASSETS,Ua=vx(Ji.script),ul=n=>{try{return JSON.parse(localStorage.getItem("dlf-v3-"+n))}catch{return null}},dl=(n,e)=>{try{localStorage.setItem("dlf-v3-"+n,JSON.stringify(e))}catch{}},$i=!document.querySelector('meta[name="doll-line-version"]'),Tt={captions:!0,jaCaptions:!1,autoplay:!0,showSkip:$i,captionSize:"normal",voiceVolume:85,effectVolume:66,musicVolume:44,sensitivity:50,mute:!1,...ul("options")};"track"in Tt&&(delete Tt.track,dl("options",Tt));var We=new nf(Ji,Tt),Kn=_x(We),_r=Mx(Me("titleMusic"),Ji.music,Tt,pm),br=Fx(Me,We,Tt),di=Tx(Me("subtitle"),Ji,We,Tt),Xx=Ex(Me("effect"),Me("shutter")),jt=new af,Mr=Rx(Me,()=>pt==="playing"?P.chamber:null,xs),hl=A1(Me,()=>P,n=>{jt.reset(),We.play("latch",.43),n&&dm(n),Gt()}),hm=Px(Ji,Me,tt,Pn,Tt,We),P3=tx(Me),ys=Lx(Me("dollVoices"),We,yi),Ox=n=>tl(n<46?1:n<rn?2:Ki(n)+2),Ys=matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>0,Fa=matchMedia("(prefers-reduced-motion: reduce)"),vr=!1,rm=!1,um=Dx(Me,()=>vr,Gt);function tm(){let n=innerHeight>innerWidth;vr=n&&rm;let e=vr?innerHeight:innerWidth,t=vr?innerWidth:innerHeight;document.body.classList.toggle("rotated",vr),document.body.classList.toggle("wide",e>t&&(t<550||Ys&&t<820)),document.body.classList.toggle("touch",Ys),tt("rotate",n&&(Ys||innerWidth<760)),Me("rotate").title=vr?"\u5207\u56DE\u7AD6\u5C4F":"\u5207\u6362\u6A2A\u5C4F",Me("rotate").setAttribute("aria-label",Me("rotate").title),pt==="modal"&&Oa==="ending"&&br.draw(br.end,!0),xf()}function kx(n,e){return vr?[e,-n]:[n,e]}var P=new nl,In,pt="loading",zn=1,df=performance.now(),pf="menu",Oa="",jn=!1,gi=0,Di="",Ni=-1,om=0,am=0,xi=0,Ue={third:!1,yaw:0,pitch:0,zoom:1,spin:0,headYaw:0,headPitch:0,inspect:0,focus:0,distance:0},pi=new Set,Li={x:0,y:0,pointer:null},nm=[1,1.5,2,3],L3=[[46.25,"press"],[48.2,"mist"],[51,"mist"],[57,"mist"],[61,"mist"],[69,"mist"],[72.25,"press"],[77.9,"latch"],[167,"press"],[173.7,"seal"],[177.4,"press"],[179.4,"latch"],[180.7,"mist"],...B1,[294.65,"carriage",.37,1.12,-.21],[297.4,"stop",.4],[316,"seal"],[328,"laser"],[339,"laser"],[351,"latch"],[362.3,"carriage",.45,.89,-.17],[377,"mist"],[417,"seal"],[428,"mist"],[436,"mist"],[449,"button"],[450.08,"carriage",.45,.96,-.19],[495,"fan"],[512,"fan"],[527,"button"],[555,"press"],[561,"water"],[566,"water"],[574,"water"],[591,"seal"],[621,"press"],[636,"button"],[655,"lower",.5,1.54],[656.17,"probe",.57,.86,-.18],[657.15,"laser",.22,.94],[659.6,"probe",.34,1.24,-.15],[661.28,"stop",.36,1.28],[661.77,"sweep",.59,.64,.23],[666.38,"magnet",.5],[666.93,"pass",.59],[669.01,"lower",.35,1.48,-.13],[703.38,"seal"],[704.42,"press"],[706.64,"latch"],[707.64,"seal"],[723.6,"press"],[726.8,"latch"],[727,"pack",.42],[728,"seal"],[732.7,"latch"],[733,"press"],[736.6,"mist"],[738.1,"latch"],[739,"pack"],[740,"seal"],[742,"latch"],[751,"press"],[757.9,"carriage",.45,.83,-.17],[762,"latch"],[768,"button"],[797,"latch"],[819,"press"],[899.12,"magnet",.39,.85,-.23],[900.24,"carriage",.45,.78,.12],[901.08,"latch",.21,.88,-.49],[901.93,"latch",.19,1.03,.53],[902.77,"latch",.17,1.21,-.12],[904.6,"stop",.43,.81],[904.94,"lower",.31,.83,.24],[906.59,"sweep",.35,.84,-.28],[908.17,"stars",.56,.93,.17],[910.68,"pearl",.36,.71,-.32],[912.04,"pass",.14,.79]];function yi(n,e=2.5){gi=P.real+e,Pn("hint",n)}function ka(){let n=P.chamber;return P.boarding||Yi(n)||Au(n)?!1:$i||!n&&P.time>=Bn&&!!P.keepVisor}function vs(n=!1){n=n&&ka(),Object.assign(Ue,{third:n,yaw:0,pitch:0,spin:0,zoom:1,headYaw:0,headPitch:0,focus:0,centering:!1}),pl(0),tt("focus",!n),Me("camera").setAttribute("aria-pressed",String(n)),Me("camera").style.color=n?"#ff9db9":"",Me("camera").title=n?"\u5207\u6362\u5230\u7B2C\u4E00\u4EBA\u79F0 (V)":"\u7B2C\u4E09\u4EBA\u79F0\u9884\u89C8 (V)",Me("camera").setAttribute("aria-label",Me("camera").title)}function pl(n){Ue.inspect=hs(n),Me("focus").setAttribute("aria-pressed",String(Ue.inspect>0)),Me("focus").title=(Ue.inspect?"\u6062\u590D\u89C6\u91CE (Q)":"\u8FD1\u770B (Q)")+" \xB7 \u957F\u6309\u56DE\u6B63",Me("focus").setAttribute("aria-label",Ue.inspect?"\u6062\u590D\u89C6\u91CE":"\u8FD1\u770B")}function Bx(){!Ue.third&&pt==="playing"&&pl(Ue.inspect?0:1)}function mi(){Ue.yaw=0,Ue.pitch=0,pl(0),Ue.centering=!0}function mf(n=640){Xx.open(n)}function zx(){if(!ka())return;let n=Ju(P,Ue);vs(!Ue.third),Ue.third&&P.time<46&&(Ue.yaw=n),yi(Ue.third?"\u7B2C\u4E09\u4EBA\u79F0 \xB7 \u62D6\u52A8\u73AF\u7ED5\u89D2\u8272":"\u7B2C\u4E00\u4EBA\u79F0 \xB7 \u62D6\u52A8\u8F6C\u5934\uFF0C\u70B9\u653E\u5927\u955C\u8FD1\u770B")}function Gt(){let{time:n,gate:e,x:t,z:i,angle:s,pose:r,fan:o,returning:a}=P;dl("save",{time:n,gate:e,x:t,z:i,angle:s,pose:r,innerSeen:P.innerSeen,expression:P.expression,chipMark:P.chipMark,fan:o,returning:a,cancelled:!!P.cancelled,chamber:P.chamber,imprint:P.imprint,neon:P.neon,third:Ue.third,cameraVersion:3,lineVersion:5,kit:P.kit,kitClose:!!P.kitClose,kitFrame:P.kitFrame||0,kitAngle:P.kitAngle||0,keepVisor:!!P.keepVisor,visorOpen:!!(P.keepVisor&&P.visorOpen),boarding:P.boarding,phase:P.phase,real:P.boarding?P.real:void 0,markFraction:P.waiting?.[1]==="mark"?P.hold/Mn[wa][4]:0})}function xf(){Mr.cancel(),pi.clear(),jn=!1,P.laserOn=!1,Li.x=Li.y=0,Li.pointer=null,P.waiting?.[1]!=="mark"&&(P.hold=0),We.marking(!1),Me("stick").firstChild.style.transform=""}function bo(n){xf(),pt=n,document.body.dataset.mode=n,n!=="playing"&&um.update(null),_r.update(n==="menu"||n==="modal"&&pf==="menu"&&Oa!=="ending"),tt("modal",n==="modal"),tt("glassTag",!1),tt("protocol",n==="protocol"),tt("epilogue",n==="finale"||n==="modal"&&Oa==="ending"),$i&&tt("skipLine",!1),n!=="playing"&&n!=="finale"?(We.stop(),n==="menu"&&Jx()):(We.start(),df=performance.now())}function Na(){We.reset(),bo("menu"),vs(),hm(null);let n=ul("save");tt("resume",!!n),n&&(Me("resume").lastChild.textContent=n.chamber?"\u6D17\u8111\u5BA4":il(n.time)),Me("close").hidden=!1}var D3=[[0,"\u4ECE\u5934\u63A5\u5165","\u76EE\u955C\u63A5\u9A73\u4E0E\u81EA\u52A8\u4F69\u6234","M2 9Q12 4 22 9V15Q21 19 16 17L12 15 8 17Q3 19 2 15ZM6 11H18"],[8.5,"\u89C6\u89C9\u9501\u5B9A","\u955C\u9762\u805A\u7126","M2 12Q12 -1 22 12Q12 25 2 12ZM16 12A4 4 0 1 1 8 12A4 4 0 1 1 16 12"],[26.5,"\u610F\u8BC6\u6E05\u6D17","\u6F5C\u5728\u53CD\u6297","M2 11Q6 2 12 10T22 9M2 17Q6 8 12 16T22 15"],[33.5,"\u539F\u4EBA\u683C\u6D4B\u8BD5","\u81EA\u4E3B\u884C\u52A8","M4 8H20L16 4M20 16H4L8 20"],[39.75,"\u8C03\u6574\u4E0E\u5C55\u793A","\u7B2C\u4E8C\u95EE","M6 3V7M6 12V21M12 3V13M12 18V21M18 3V7M18 12V21M3 9H9M9 15H15M15 9H21"],[44.75,"\u6536\u85CF\u610F\u613F","\u7B2C\u4E09\u95EE","M12 21L3 12C-2 5 7 0 12 7C17 0 26 5 21 12Z"],[52,"\u786E\u8BA4\u4E0E\u5BA3\u8A93","\u9010\u53E5\u590D\u8FF0","M2 10V14M7 6V18M12 2V22M17 6V18M22 10V14"],[60.4,"\u82AF\u7247\u690D\u5165","\u8111\u5185\u63A5\u5165","M5 5H19V19H5ZM12 9L15 12 12 15 9 12ZM9 2V5M15 2V5M9 19V22M15 19V22M2 9H5M2 15H5M19 9H22M19 15H22"],[60.8,"\u4EBA\u5076\u6A21\u5F0F","\u5199\u5165\u5B8C\u6210","M12 2L21 10 12 22 3 10ZM3 10H21M12 2L8 10 12 22 16 10Z"],[64,"\u88C5\u5907\u9009\u62E9","\u4F69\u6234\u6216\u5378\u4E0B","M3 12H9Q14 12 14 7H21M17 3L21 7 17 11M9 12Q14 12 14 17H21M17 13L21 17 17 21"]];function fm(n){tt("list",!n),tt("visorRoutes",n),Pn("routeTitle",n?"\u76EE\u955C\u540C\u6B65":"\u9009\u62E9\u5DE5\u5E8F"),document.querySelector(".panel").scrollTop=0}function Xs(n,e=pt){pf=e,Oa=n;for(let t of document.querySelectorAll(".panel>section"))t.hidden=t.id!==n;if(Me("close").hidden=n==="ending",n==="chapters"){fm(!1);let t=e==="pause"?P:ul("save"),i=t?Ox(t.time):"";for(let s of Me("list").querySelectorAll("button"))s.dataset.number===i?s.setAttribute("aria-current","step"):s.removeAttribute("aria-current")}if(n==="ending"){Pn("returnPose",Nx[P.pose]),Pn("returnFace",Ux[P.expression]);let t=Me("returnCode").getContext("2d");t.clearRect(0,0,308,54),t.fillStyle="#312e31",Hs(t,0,0,308,54)}n==="pauseMenu"&&(Gt(),Pn("pausedAt",Ox(P.time)+"  /  "+(P.chamber?Up(P.chamber):P.time>=Bn&&P.time<180?"\u955C\u4E2D\u82CF\u9192":Ta[Ki(P.time)][1])+"\u3000\xB7\u3000"+il(P.time))),n==="options"&&tt("viewHelp",$i||e==="pause"&&ka()),bo("modal"),document.querySelector(".panel").scrollTop=0}function hf(){if(Oa==="chapters"&&!Me("visorRoutes").hidden){fm(!1),Me("list").querySelector('[data-number="03"]').focus();return}Oa==="ending"||pf==="menu"?Na():pf==="pause"?Xs("pauseMenu","playing"):(bo("playing"),We.resumeLine())}var qs=null;function N3(){dl("save",null),Jx(),jt.reset(),P.coda=0,bo("finale"),br.begin()}function cm(){pt==="finale"&&(br.draw(br.end,Fa.matches),Xs("ending","menu"))}function im(){qs=null,Me("paper").classList.remove("signed"),bo("protocol"),We.start(),We.dimMachines(),We.play("paper",.58,.85,-.1),Me("protocol").scrollTop=0;let n=Me("entryCode").getContext("2d");n.clearRect(0,0,308,54),n.fillStyle="#312e31",Hs(n,0,0,308,54),Me("confirmProtocol").focus({preventScroll:!0})}function U3(){pt!=="protocol"||qs!==null||(qs=0,Me("paper").classList.add("signed"),We.start(),We.play("stamp",.66,.94))}function fl(n,e=null){if(Kn.stop(),jt.reset(),ys.close(),n=Lu(n),P=new nl(n),e&&Object.assign(P,e,{time:n,gate:P.gate}),P.boarding&&!P.boarding.front){let t=P.boarding;Object.assign(t,{front:!0,sec:t.sec<2.32?t.sec*.69:1.61+(t.sec-2.32)*.98})}if(P.kit={flower:!0,...P.kit},P.kit.ears&&(P.kit.flower=!1),P.fan=65,xa[P.expression]||(P.expression=0),Os[P.pose]||(P.pose=0),P.neon??=!!P.imprint&&n>=Bn&&n<265,P.chamber?(P.chamber=u1(P.chamber),n=P.time=rn+P.chamber.sec,P.gate=2):n>=46&&n<Bn&&e?.imprint&&e.cameraVersion<3?(P.time=n=Bn,P.gate=2):n>=rn&&n<Bn&&(P.chamber=uo(n-rn)),Zu(Ue,P.chamber),We.reset(),zn=1,Pn("speed","1\xD7"),vs(e?.cameraVersion>=2&&($i||e.lineVersion>=5)&&!!e.third),Di="",Ni=-1,om=0,xi=0,am=0,bo("playing"),P.waiting?.[1]==="mark"){let t=e?.markFraction??(e?.markHold||0)/3.6;P.hold=hs(t)*Mn[wa][4]}mf(),Me("action").hidden=!0,tt("subtitle",!1),n<46?yi(Ys?"\u6447\u6746\u79FB\u52A8 \xB7 \u62D6\u52A8\u8F6C\u5411":"WASD \u79FB\u52A8\u3000\xB7\u3000\u62D6\u52A8\u73AF\u987E\u3000\xB7\u3000\u9760\u8FD1\u7A7A\u4F4D\u6309 E",5):gi=0,P.chamber?(fo(P.chamber,We),ey(),gm()):P.boarding?Gp(P,Ue,0):n<46?We.cue("chair"):mm(n-.05,n),Gt()}function lm(n=0,e=!1){fl(rn+n,{chamber:uo(n),third:e,cameraVersion:3})}function qx(n=0){We.reset(),Ni=-1,xi=0,gi=0,P.time=rn+n,P.chamber=uo(n),P.hold=0,jn=!1,Zu(Ue,P.chamber),fo(P.chamber,We),Ue.third||mi(),Gt()}function Yx(n=!1){Mr.cancel(),P.imprint=P.chamber.written,P.chip=!0,P.neon=!!P.imprint,P.keepVisor=!!P.chamber.keepVisor,P.chamber=null,P.hold=0,jn=!1,gi=0,P.time=Bn,Di="",Ni=-1,xi=0,We.reset(),n&&(vs(Ue.third),mf(530)),Gt()}function dm(n){P.remark?.id!==n&&(Kn.current&&["inner39","inner40","inner41","inner42","inner43"].includes(Kn.current.id)&&Kn.stop(),P.remark?.active&&We.line===P.remark.id&&We.skipLine(We.line),P.remark={id:n,delay:4+Math.random()*6,age:0,active:!1})}function gf(n){P.waiting?.[1]==="pose"&&(P.faceView=n,dm(n?"face"+P.expression:"pose"+P.pose),jt.reset(),Ue.third?(Ue.spin=0,Ue.pitch=0,Ue.zoom=1):mi())}function jx(n,e){if(Fa.matches)return;let t=Me(n);t.getAnimations().forEach(i=>i.cancel()),t.animate([{opacity:.3,translate:e*.75+"em 0"},{opacity:1,translate:"0 0"}],{duration:240,easing:"ease-out"})}function uf(n){P.waiting?.[1]==="pose"&&(P.expression=(P.expression+n+xa.length)%xa.length,gf(!0),jx("faceValue",n),Gt())}function ff(n){!P.chamber&&P.waiting?.[1]!=="pose"||(P.chamber?.mode!=="answer"?jt.reset():Mr.cancel(),P.chamber?f1(P.chamber,n):(P.adjust(n),P.waiting?.[1]==="pose"&&(gf(!1),Gt()),Me("picker").hidden||jx("value",n)))}function xs(n,e){if(pt!=="playing"||P.boarding)return;if(P.waiting?.[4]||jt.reset(),P.chamber){let i=P.chamber;if(!Vs(i))return;d1(i,We,n,zn)&&(Kn.stop(),Mr.cancel(),P.time=rn+i.sec,gi=0,P.hold=0,jn=!1,i.mode==="exit"&&mi(),i.step===5&&(P.keepVisor=i.keepVisor,ka()||vs()),$x(i),gm()),Gt();return}if(P.returning){P.cancel(),P.cancelled=!0,P.pulse=0,Di="price",We.play("latch"),We.cue("cancel"),yi("\u5DF2\u53D6\u6D88\u56DE\u6536"),Gt();return}if(P.time<46&&!P.near){yi("\u5F80\u524D\u8D70\uFF0C\u8FDB\u5165\u4E2D\u95F4\u4EAE\u706F\u7684 02 \u53F7\u9694\u95F4");return}let t=P.time<46?Mn[0]:P.waiting;if(!t){yi(Tt.showSkip?"\u8BBE\u5907\u8FD0\u884C\u4E2D\u3000\xB7\u3000G \u524D\u5F80\u4E0B\u4E2A\u64CD\u4F5C":"\u8BBE\u5907\u8FD0\u884C\u4E2D",1.5);return}if(t[4]&&P.hold<t[4]){e!=null&&(jn=e);return}F3()}function F3(){jt.reset(),jn=!1;let n=Mn[P.gate][1];if(n==="chair"){xf(),P.boarding=D1(P,Ue),We.reset(),We.play("button",.52),gi=0,pl(0),Gt();return}P.remark=null,P.accept(),Di="",We.reset(),xi=0,Ni=-1,We.play({wash:"magnet",resin:"mist",price:"button"}[n]||"latch",.5),n==="price"?(We.cue("return"),gi=0):n==="pose"?yi(Os[P.pose]+"\u3000\xB7\u3000"+xa[P.expression]):n==="fitting"?(P.kitAngle=0,P.kitFrame=0,P.kitClose=!1,gi=0):n==="resin"?yi("\u6811\u8102\u55B7\u6D82\u4E2D"):n==="mark"?(P.laserOn=!1,We.cue("marked",Math.min(1.4,zn)),xi=707,yi("DLF\u20139574\u3000\u523B\u5370\u5B8C\u6210",2.3)):gi=0,Gt()}function Kx(){return!$i||!(pt==="playing"||pt==="finale")||Tt.mute||!Tt.voiceVolume||P.boarding?"":We.remaining(We.line)>0?We.line:""}function Vx(){let n=Kx();if(!n)return;if(We.skipLine(n),tt("skipLine",!1),n.startsWith("inner")){Kn.stop();return}if(pt==="finale"||P.waiting||P.returning||P.time<46||n.startsWith("doll"))return;let e=P.chamber;if(e){e.voice===n&&!Vs(e)&&(Fp(e,We,zn),P.time=rn+e.sec,e.mode==="align"&&mi(),Gt());return}let t=P.time,i=Ua.find(([o])=>o>t)?.[0]??1/0,s=t<rn?rn:t<174.3&&P.imprint?174.3:n==="marked"?704.04:1/0,r=Math.min(i,s,Mn[P.gate]?.[0]??1/0);xi=0,Ni=-1,!(!Number.isFinite(r)||r<=t)&&(P.time=Lu(r),Zx(t,!0),Gt())}function Hx(){if(pt!=="playing"||P.boarding||!Tt.showSkip)return;if(P.chamber?.step===4){if(ji(P.chamber))return;P.chamber=uo(64),We.reset(),jt.reset(),P.time=rn+64,Gt();return}if(P.chamber){Yx(!0);return}if(P.returning){P.time=926;return}if(P.time<46){yi("\u5148\u8D70\u5230 02 \u53F7\u5EA7\u6905\u524D\u5165\u5EA7");return}if(P.waiting){yi("\u8BF7\u5148\u5B8C\u6210\u5F53\u524D\u64CD\u4F5C");return}if(P.time<rn&&P.gate===2){qx(),mf(410);return}let n=Mn[P.gate];n&&(P.time<265&&n[0]>=265&&(P.neon=!1),We.reset(),Ni=-1,xi=0,Di="",P.time=n[0],P.pulse=0,vs(Ue.third),gi=0,mf(420),Gt())}function Gx(){zn=nm[(nm.indexOf(zn)+1)%nm.length],Pn("speed",zn+"\xD7"),yi("\u6D41\u7A0B\u901F\u5EA6\u3000"+zn+"\xD7")}function sm(){if(_r.blocked()){_r.retry();return}Tt.mute=!Tt.mute,dl("options",Tt),We.level(),_r.update(),pm(),!Tt.mute&&pt==="playing"&&We.start()}function pm(){let n=Me("audio");n.firstChild.firstChild.setAttribute("href",Tt.mute||_r.blocked()?"#soundOff":"#soundOn"),n.title=_r.blocked()?"\u64AD\u653E\u9996\u9875\u97F3\u4E50 (M)":Tt.mute?"\u6253\u5F00\u58F0\u97F3 (M)":"\u9759\u97F3 (M)",n.setAttribute("aria-label",n.title),n.classList.toggle("readyToPlay",_r.blocked())}function mm(n,e){let t=Ua.findLastIndex(s=>s[0]<=e),i=Ua[t];if(i&&i[0]>n){let s=i[1],r=Ji.voices[s],o=Mn[P.gate]?.[0]??927;Ni=t;let a=Ua[t+1]?.[0]??926;if(r){let l=Math.max(.1,Math.min(a,o)-i[0]-.09),c=Math.min(zn===1?1.06:1.25,Math.max(1,r.duration/l)*Math.pow(zn,.54));We.cue(s,c),xi=Math.min(a,o)}}for(let[s,r,o=.49,a=1,l=0]of L3){if(s>e)break;s>n&&We.play(r,o,a,l)}e>=174.3&&n<174.3&&P.imprint&&(We.cue("v13",Math.min(1.45,zn)),Ni=-1,xi=179)}function Wx(n){if(!Tt.autoplay||P.time>=911&&ys.busy)return jt.reset(),!1;if(!jt.update($p(P),n))return!1;if(P.waiting?.[4])return!0;let t=jt.correct(P);return xs(t),!1}function gm(){let n=Me("countdown"),e=pt==="playing"&&fi(P.chamber);if(n.hidden=jt.key==="answer"||!(Tt.autoplay&&jt.key&&pt==="playing"&&$p(P)===jt.key),n.hidden)return;let t=e?Me("visorPanel"):jt.key==="fitting"?Me("fitDone"):Me("action");n.parentNode!==t&&t.append(n);let i=Math.ceil(jt.left),s=e?ji(P.chamber)?"\u9009\u62E9":P.chamber.mode==="confirm"?"\u590D\u8FF0":"\u7B54\u9898":"\u6267\u884C",r=jt.active?"\u81EA\u52A8\u6267\u884C\u4E2D":jt.key==="fitting"?i+" \u79D2":i+" \u79D2\u540E\u81EA\u52A8"+s;r!==n.lastChild.textContent&&(n.lastChild.textContent=r),n.style.setProperty("--left",jt.left/jt.total*360+"deg")}function O3(n,e){if(P.boarding){let h=P.boarding.sec,u=Math.floor(P.phase/Math.PI),f=Gp(P,Ue,n);u!==Math.floor(P.phase/Math.PI)&&P.walk>.2&&We.play(u%2?"step":"step2",.32);for(let[d,p,x,g]of[[1.18,"lower",.22,1.47],[2.43,"latch",.43,1],[Gu,"carriage",.41,1.48],[al,"stop",.42,1.04],[4.93,"seal",.33,1]])h<d&&P.boarding.sec>=d&&We.play(p,x,g);f&&(P.boarding=null,P.time=46,P.gate=1,P.pulse=0,P.x=P.z=0,P.angle=Math.PI,Di="",Ni=-1,xi=0,vs(Ue.third),mm(45.95,46),We.sync(46),Gt());return}if(rx(Ue,n),We.face(Ue.third||P.chamber?0:P.time<46?Ju(P,Ue):Ue.headYaw),P.chamber){let h=P.chamber,u=h.node,f=h.retry;if(Op(h,Yi(h)||Au(h)||h.mode==="exit"||h.mode==="answer"?e:n,zn,We),Zu(Ue,h,e,Fa.matches),u!==h.node&&h.mode==="align"&&mi(),P.time=rn+h.sec,h.sec>=74){Yx();return}(u!==h.node||f!==h.retry)&&Gt(),Mr.tick(e,jt.key==="answer"?jt.left:1/0)||Wx(h.mode==="answer"&&jt.key!=="answer"?h.age:e),P.real+=n,We.sync(P.time,h.sec,h);return}let t=P.time,i=Number(pi.has("KeyD")||pi.has("ArrowRight"))-Number(pi.has("KeyA")||pi.has("ArrowLeft"))+Li.x,s=Number(pi.has("KeyS")||pi.has("ArrowDown"))-Number(pi.has("KeyW")||pi.has("ArrowUp"))+Li.y;if(t<46){ox(P,Ue,i,s,n,pi.has("ShiftLeft")||pi.has("ShiftRight"));let h=Math.floor(P.phase/Math.PI);if(h!==om){let u=h%2;P.walk>.18&&We.play(u?"step":"step2",(.37+.14*P.jog)*P.walk,1+.04*P.jog+Math.random()*.052,u?-.12:.12),om=h}}let r=!Tt.mute&&!We.speech.paused&&!We.speech.ended&&!We.line.startsWith("inner"),o=xi&&t+n*zn>=xi&&t<xi&&r,a=t>=703.25&&t<710.05;if(P.advance(n,o?0:a?Math.min(zn,1.35):zn),!Zx(t))return;let l=P.waiting;if(P.remark&&(l?.[1]==="pose"||l?.[1]==="fitting")){let h=P.remark;h.age+=e,!h.active&&h.age>=h.delay&&We.remaining(We.line)<=0&&(h.active=!0,h.age=0,We.cue(h.id))}let c=Wx(e);if(!(pt!=="playing"||P.boarding)){if(l?.[4]){let h=l[1]==="mark",u=P.hold,f=!!jn||c;P.hold=f?Math.min(l[4],P.hold+e):h?P.hold:Math.max(0,P.hold-e*2),h&&(P.laserOn=f,We.marking(f,P.hold/l[4]),Math.floor(2*P.hold)!==Math.floor(2*u)&&Gt()),P.hold>=l[4]&&xs()}if(t>=55&&t<55.1&&We.inhale(P.time===55?po(55,P.hold):0),We.sync(P.time),(t>=495&&t<531||t>=429&&t<443||t>=560&&t<579||t>=769&&t<797)&&am<P.real){let h=t>=560&&t<590?"water":t<460?"mist":t<550?"fan":"button";We.play(h,h==="button"?.085:.207,t>490&&t<550?.67+P.fan/133:.91),am=P.real+(h==="water"?3.91:h==="button"?1.61:2.43)}}}function Zx(n,e=!1){if(n<265&&P.time>=265&&(P.neon=!1),n<655&&P.time>=655&&!Ue.third&&mi(),n<rn&&P.time>=rn)return qx(),!1;if(Ki(n)!==Ki(P.time)&&(Ki(P.time)===Ki(707)?mi():P.time>=902?Ue.third||mi():Ue.third||P.time<267?vs(Ue.third):mi(),Gt()),Math.floor(n/5)!==Math.floor(P.time/5)&&Gt(),P.time>=926)return N3(),!1;mm(e?Math.max(n,P.time-.05):n,P.time);let t=P.waiting;return t&&t[1]!==Di&&(Di=t[1],ys.current()||We.cue(Di),Di==="pose"&&dm("pose"+P.pose),Gt(),Di==="fitting"&&mi(),!Ue.third&&["pose","price"].includes(Di)&&mi()),!0}function Jx(){Me("effect").style.background="",tt("words",!1),tt("breathing",!1),tt("glassTag",!1)}function $x(n){let e=Vs(n),t=fi(n),i=Yi(n);Qx(P.time),Me("hud").setAttribute("aria-label",Up(n)),tt("time",!1),tt("speed",!i),tt("reticle",!1),tt("stick",!1),tt("action",!!e&&!t),tt("picker",!1),tt("meter",!1),tt("skip",Tt.showSkip&&!i&&!ji(n)),Me("skip").firstChild.textContent="\u8DF3\u8FC7\u76EE\u955C",tt("hint",!t&&P.real<gi),Me("hud").className="playing chamber"+(e&&!t?" busy":"")+(t?" linked":"")+(i?" locking":"");let s=ba(n.sec,n.keepVisor),r=Me("visorSeal"),o=n.sec,a=Tu(o);tt("visorComplete",!Ue.third&&a>0),a&&(Me("visorComplete").style.opacity=a);let l=!n.keepVisor&&o>66.13&&o<68;if(r.hidden=Ue.third||!l&&(o<6.36||o>25),!r.hidden){let d=l?E(o,66.13,66.59)-E(o,66.76,67.64):E(o,7.41,7.91)-E(o,8.16,8.81);r.style.setProperty("--closing",-100+(l?0:24*E(o,6.36,7.68))+d*(l?102:78)+"%"),r.style.setProperty("--rim",l?1-E(o,66.13,67.1):E(o,6.76,7.93)*(1-E(o,21,25))),r.style.opacity=l?1-E(o,67.38,68):1-E(o,21,25)}Me("hud").classList.toggle("external",Ue.third),tt("optics",!Ue.third&&s>.68||Ue.third&&t&&!!e),Me("optics").style.opacity=E(s,.68,.9),hm(n,!Ue.third),e&&!t&&(Pn("instruction",e[2]),Pn("useText",e[1]),Me("use").style.setProperty("--amount","0%"));let c=Np(n);Kn.current?di(Kn.current.id,Kn.current.age):c?di(c.id,c.age):di(!Ue.third&&(n.mode==="question"||n.mode==="speak")?"":n.voice,n.age);let h=n.mode==="confirm"||n.mode==="speak",u=d=>Tt.captions?Ji.actions[d]:Ji.voices[d].ja,f=Me("subtitle").hidden||Kn.current?"":Me(Tt.captions?"line":"jaLine").textContent;P.reflectedLine=!Tt.captions&&!Tt.jaCaptions?"":h?u("cvOath"+(n.slot+1)):c&&f?f:n.mode==="question"||n.mode==="answer"?u("cvQ"+(n.slot+1)):f,Me("optics").dataset.phase=n.mode,Me("subtitle").style.setProperty("--spoken",Math.min(1,c?c.age/Ji.voices[c.id].duration:n.age/Math.max(.01,n.span)))}function Qx(n){let e=n<180?Eu(n):0,t=E(n,118,124)*(1-E(n,140,145)),i=(h,u,f,d)=>E(n,h,u)*(1-E(n,f,d)),s=i(788,817,883,899)*.31,r=Math.max(e*.118,t*.16),o=(Ue.third?0:1)*i(562,567,571,576),a=i(326,331,351,354)*.14+i(493,501,528,534)*.17+i(655,657,666.5,669.2)*.085,l=n<470?"84,175,255":n<548?"249,156,55":n<661?"255,55,102":n<666.65?"76,218,252":"81,246,180";Me("effect").style.background="linear-gradient(rgba(0,0,5,"+s+"),rgba(0,0,5,"+s+")),radial-gradient(ellipse at center,rgba(104,21,131,"+r+"),rgba(160,25,123,"+Math.min(.77,r*1.8)+")),radial-gradient(ellipse,transparent 43%,rgba("+l+","+a+")),linear-gradient(0deg,rgba(6,9,17,"+o*.86+"),rgba(13,29,47,"+o*.31+"))",Xx.draw(n);let c=po(n,P.hold);tt("breathing",c>0),c&&(Me("breathing").style.opacity=c*(Ue.third?.4:1),Me("breathing").style.setProperty("--breath",c)),tt("glassTag",n>750&&n<901&&!Ue.third&&Ue.focus>.25),Me("glassTag").style.opacity=.83*Ue.focus}function ey(){ys.update(P);let n=P.waiting?.[1]==="fitting";hl.draw(n);let e=P.boarding?cl(P.boarding).join:0;tt("seatScan",e>0&&e<1),e&&(Me("seatScan").style.top=e*100+"%"),Ue.third&&!ka()&&vs(),tt("camera",ka()),um.update(P.chamber,Ue.third);let t=!P.chamber&&P.time>=Bn;tt("neonEyes",t),tt("chip",t&&!Ue.third);let i=Me("chip");i.getAttribute("aria-pressed")!==String(P.chipMark)&&(i.setAttribute("aria-pressed",String(P.chipMark)),i.title=P.chipMark?"\u9690\u85CF\u989D\u5934\u7EB9\u8DEF":"\u663E\u793A\u989D\u5934\u7EB9\u8DEF");let s=Me("neonEyes");s.getAttribute("aria-pressed")!==String(P.neon)&&(s.setAttribute("aria-pressed",String(P.neon)),s.title=P.neon?"\u5173\u95ED\u9713\u8679\u773C":"\u5F00\u542F\u9713\u8679\u773C");let r=P.waiting?.[1]==="pose";if(tt("focus",!n&&!r&&!Ue.third&&!P.boarding&&!(P.chamber?.sec>=8.5)&&!Au(P.chamber)),tt("faces",r),P.chamber){$x(P.chamber);return}tt("visorSeal",!1),tt("visorComplete",!1),hm(null),tt("speed",!0),tt("optics",!!P.keepVisor&&!Ue.third),P.keepVisor&&(Me("optics").style.opacity=n?.23:.4),Me("skip").firstChild.textContent="\u4E0B\u4E2A\u64CD\u4F5C";let o=P.time,a=Ki(o),l=Ta[a],c=o<46?P.near&&!P.boarding?Mn[0]:null:P.returning?Mn.at(-1):P.waiting,h=o>=Bn&&o<180;if(Me("hud").setAttribute("aria-label",h?o>=166?"\u6392\u6C14\u79FB\u9001":P.imprint?"\u955C\u4E2D\u82CF\u9192":"\u5F15\u5BFC\u7ED3\u675F":a===1&&o<55?"\u91CA\u653E\u6C14\u4F53":l[1]),Me("time").firstChild.textContent=il(o),Me("time").lastChild.textContent=P.readout,Me("time").style.opacity=1-E(o,905,907.4)+E(o,912.7,913.6),tt("stick",Ys&&!P.boarding&&o<46),tt("action",!!c&&!n),tt("time",!n&&a!==1),tt("skip",Tt.showSkip&&o>=46&&!P.waiting&&!P.returning),tt("reticle",!Ue.third&&!c&&Ue.inspect===0&&o<46&&!P.boarding),P.boarding?(Me("hud").setAttribute("aria-label",P.boarding.sec<Gu?"\u6B63\u5728\u5165\u5EA7":P.boarding.sec<al?"\u5EA7\u6905\u8F6C\u5411":"\u542F\u52A8\u8BBE\u5907"),Me("time").lastChild.textContent="02  /  \u5DF2\u8FDE\u63A5"):P.real>gi&&o<46&&!P.near&&Pn("hint",P.z<-1.08?"\u7ED5\u56DE\u5EA7\u6905\u6B63\u9762\u5165\u5EA7":"\u8D70\u5411\u4E2D\u95F4\u7684 02 \u53F7\u7A7A\u4F4D"),tt("hint",!P.boarding&&(P.real<gi||o<46&&!P.near)),Me("hud").className="playing"+(n?" fitting":c?" busy":"")+(o>=911?" showroom":"")+(r?" posing":""),c){let u=c[1];Pn("instruction",P.returning?"\u5373\u5C06\u56DE\u6536\u3000\xB7\u3000"+Math.ceil(926-o)+" \u79D2":u==="chair"?"02\u3000/\u3000\u7A7A\u4F4D":r&&P.keepVisor&&P.faceView?"\u8868\u60C5\u9884\u89C8 \xB7 \u76EE\u955C\u6682\u65F6\u9690\u85CF":Ys&&r?"\u70B9\u9009\u59FF\u52BF\u6216\u8868\u60C5\u9884\u89C8":c[2]===c[3]?"":c[3]),Pn("useText",P.returning?"\u53D6\u6D88\u56DE\u6536":c[2]),Me("use").style.setProperty("--amount",(c[4]?P.hold/c[4]:P.returning?(o-920)/6:0)*100+"%"),tt("picker",r),tt("meter",!1),r&&(Me("hud").classList.add("adjust"),Pn("value",Os[P.pose]),Pn("faceValue",xa[P.expression]),Me("poseView").setAttribute("aria-pressed",String(!P.faceView)),Me("faceView").setAttribute("aria-pressed",String(!!P.faceView)),Me("poseView").disabled=!1)}ys.current()?di(ys.current(),We.speech.currentTime):Kn.current?di(Kn.current.id,Kn.current.age):P.returning?di("return",o-920):(r||n)&&P.remark?.active?di(P.remark.id,P.remark.age):c&&c[1]!=="chair"?di(c[1]==="price"&&We.line==="cancel"?"cancel":c[1],P.pulse):o>700&&o<707?di(We.line==="marked"?"marked":"",o-700):o<46?di(P.boarding?"":"chair",P.real):o>=174.3&&o<180&&P.imprint?di("v13",o-174.3):Ni>=0?di(Ua[Ni][1],o-Ua[Ni][0]):di("",0),Qx(o)}function ty(n,e){if(pt==="protocol"&&qs!==null){qs+=e,qs>=(Fa.matches?.13:.67)&&(qs=null,fl(26));return}if(pt==="playing")O3(n,e),pt==="playing"&&(Kn.update(P,Ue,e,zn,ys,jt),ey(),P3(P,n,Fa.matches,Ue.third));else if(pt==="finale"){let t=P.coda;P.coda+=e,P.real+=n,br.update(t,P.coda),P.coda>=br.end&&cm()}else pt==="menu"&&(P.real+=n);gm(),$i&&tt("skipLine",!!Kx())}function ny(n){let e=document.hidden?0:Math.max(0,Math.min(.5,(n-df)*.001)),t=Math.min(.12,e);df=n,ty(t,e),(pt==="menu"||pt==="playing")&&In.draw(P,pt,Ue,t),pt==="finale"&&(P.coda<4.8&&In.draw(P,pt,Ue,t),br.draw(P.coda,Fa.matches)),requestAnimationFrame(ny)}function k3(){let n=(c,h)=>Me(c).onclick=()=>{document.activeElement.blur(),h()};tm(),addEventListener("resize",tm),n("rotate",()=>{rm=!rm,tm()}),n("chip",()=>{pt!=="playing"||Ue.third||P.chamber||P.time<Bn||(P.chipMark=!P.chipMark,Gt())}),n("neonEyes",()=>{pt!=="playing"||P.chamber||P.time<Bn||(P.neon=!P.neon,We.play("button",.32,P.neon?1.19:.93),yi(P.neon?"\u9713\u8679\u773C\u5DF2\u5F00\u542F":"\u9713\u8679\u773C\u5DF2\u5173\u95ED",1.24),Gt())}),tt("full",document.fullscreenEnabled),n("start",im),n("again",im),n("confirmProtocol",U3),n("endNow",cm),n("defer",()=>{qs===null&&Na()}),n("resume",()=>{let c=ul("save");c&&fl(c.time,c)}),n("pick",()=>Xs("chapters","menu")),n("prefs",()=>Xs("options","menu")),n("close",hf),n("goOn",hf),n("pauseButton",()=>Xs("pauseMenu"));let e=(c,h)=>fl(c===707?704.04:c,{imprint:c>=180&&!!(h?.imprint||h?.chamber?.written),neon:c>=265&&h?.time>=265&&!(c<691&&h.time>=691)?h.neon:void 0,keepVisor:c>=180&&!!h?.keepVisor,visorOpen:c>=707&&!!h?.visorOpen,...c>=707&&h?.kit?{kit:{...h.kit}}:{},pose:c>=326?h?.pose??0:0,expression:c>=326?h?.expression??0:0,chipMark:c>=180?h?.chipMark??!0:!0,cameraVersion:3});n("home",Na),n("finish",Na),n("gallery",()=>e(912,P)),n("settings",()=>Xs("options","pause")),n("selectFromPause",()=>Xs("chapters","pause")),n("replay",()=>P.time>=rn&&P.time<180?lm():e(Ta[Ki(P.time)][0],P));let t=null;Me("focus").onpointerdown=c=>{t=c.timeStamp},Me("focus").oncontextmenu=c=>c.preventDefault(),Me("focus").onpointercancel=()=>{t=null},Me("focus").onpointerup=c=>{t!==null&&c.timeStamp-t>=430&&(mi(),t=null)},Me("focus").onclick=c=>{Me("focus").blur(),(!c.detail||t!==null)&&Bx(),t=null},n("camera",zx),n("speed",Gx),n("skip",Hx),n("audio",sm),$i?n("skipLine",Vx):(Me("skipLine").remove(),Me("lineHelp").remove()),n("full",()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>{})});let i=Ta.slice();i.splice(2,0,[rn,"\u76EE\u955C\u540C\u6B65"]),n("backRoutes",hf);for(let[c,h,u,f]of D3){let d=document.createElement("button");d.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+f+'"/></svg><b>'+h+"</b><small>"+u+'</small><svg aria-hidden="true"><use href="#arrow"/></svg>',d.onclick=()=>{d.blur(),lm(c)},Me("visorParts").append(d)}for(let[c,[h,u]]of i.entries()){let f=document.createElement("button"),d=tl(c+1);f.dataset.number=d,f.innerHTML="<i>"+d+"</i><b>"+u+"</b><time>"+il(h)+'</time><svg aria-hidden="true"><use href="#arrow"/></svg>',h===rn&&(f.querySelector("time").textContent="\u5206\u6BB5"),f.onclick=()=>{f.blur(),h===26?im():h===rn?fm(!0):e(h,ul("save"))},Me("list").children[c<4?0:c<9?1:2].append(f)}tt("skipHelp",Tt.showSkip);for(let c of["voiceVolume","effectVolume","musicVolume","captions","jaCaptions","autoplay","showSkip","captionSize","sensitivity"]){let h=Me(c),u=h.type==="checkbox"?"checked":"value";h[u]=Tt[c],h.type==="range"&&cf(h,()=>vr),h.oninput=()=>{Tt[c]=h.type==="range"?Number(h.value):h[u],We.level(),dl("options",Tt),c==="musicVolume"&&_r.update(),c==="autoplay"&&jt.reset(),c==="showSkip"&&tt("skipHelp",Tt.showSkip)}}pm(),n("less",()=>ff(-1)),n("more",()=>ff(1)),n("prevFace",()=>uf(-1)),n("nextFace",()=>uf(1)),n("poseView",()=>gf(!1)),n("faceView",()=>gf(!0)),n("fitDone",()=>xs()),n("repeatLine",()=>xs()),Mr.bind();let s=Me("use"),r=c=>{jn==="pointer"+c.pointerId&&(jn=!1)};s.onpointerdown=c=>{c.button!==0||jn||(c.preventDefault(),s.setPointerCapture(c.pointerId),xs(void 0,"pointer"+c.pointerId))},s.onpointermove=c=>{if(jn!=="pointer"+c.pointerId)return;let h=s.getBoundingClientRect();(c.clientX<h.left-9||c.clientX>h.right+9||c.clientY<h.top-9||c.clientY>h.bottom+9)&&r(c)},s.onlostpointercapture=s.onpointerup=s.onpointercancel=r,s.onclick=c=>{c.detail===0&&!P.waiting?.[4]&&xs()},window.addEventListener("keydown",c=>{let h=c.code;if(!(c.altKey||c.ctrlKey||c.metaKey)&&!(pt==="playing"&&um.key(c))){if($i&&h==="KeyN"&&!c.repeat){Vx();return}if(pt==="finale"){h==="Escape"||h==="Enter"||h==="Space"?(c.preventDefault(),c.repeat||cm()):h==="KeyM"&&!c.repeat&&sm();return}if(pt==="protocol"){h==="Escape"&&qs===null&&Na(),(h==="Enter"||h==="Space")&&(c.preventDefault(),c.repeat||(document.activeElement===Me("defer")?Me("defer"):Me("confirmProtocol")).click());return}if(pt==="playing"){if(!c.repeat&&ys.key(h)){c.preventDefault();return}if(c.target.closest?.("#dollVoices")&&["Space","Enter"].includes(h))return}if(h==="Escape"&&!c.repeat){pt==="playing"?Xs("pauseMenu"):pt==="modal"&&hf();return}if(pt!=="modal"){if(h==="KeyM"&&!c.repeat&&sm(),pt==="menu"&&h==="Enter"){c.preventDefault(),c.repeat||(document.activeElement?.matches("button")?document.activeElement:Me("start")).click();return}pt==="playing"&&(["KeyE","Space","Enter","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(h)&&c.preventDefault(),!(P.boarding||c.repeat)&&(Mr.key(h,c.target)||(pi.add(h),!(P.waiting?.[1]==="fitting"&&hl.key(h))&&(/^(Key[WASDQR]|Arrow)/.test(h)&&el(P.chamber),["KeyE","Enter","Space"].includes(h)&&!jn&&xs(void 0,h),h==="KeyV"&&zx(),h==="KeyQ"&&!fi(P.chamber)&&P.chamber?.mode!=="exit"&&Bx(),h==="KeyG"&&Hx(),h==="KeyF"&&Gx(),h==="KeyR"&&!fi(P.chamber)&&(Ue.third?vs(!0):mi()),["KeyA","ArrowLeft"].includes(h)&&ff(-1),["KeyD","ArrowRight"].includes(h)&&ff(1),h==="ArrowUp"&&uf(-1),h==="ArrowDown"&&uf(1),ji(P.chamber)&&["Digit1","Digit2"].includes(h)&&xs(Number(h.slice(-1))-1)))))}}}),window.addEventListener("keyup",c=>{Mr.release(c.code),pi.delete(c.code),jn===c.code&&(jn=!1)}),window.addEventListener("blur",xf),document.addEventListener("visibilitychange",()=>{document.hidden&&pt==="playing"?Xs("pauseMenu"):pt==="finale"&&(document.hidden?We.stop():(df=performance.now(),We.start(),We.resumeLine()))}),window.addEventListener("pagehide",()=>{pt==="playing"&&Gt()});let o=Me("game"),a=null;o.oncontextmenu=s.oncontextmenu=c=>c.preventDefault(),o.onpointerdown=c=>{if(!(pt!=="playing"||P.boarding||a||c.button!==0)){if(!Ue.third&&fi(P.chamber)){el(P.chamber);return}if(ys.open){ys.close();return}o.setPointerCapture(c.pointerId),a={x:c.clientX,y:c.clientY,distance:0,id:c.pointerId,start:c.timeStamp,gate:P.gate}}},o.onpointermove=c=>{if(pt!=="playing"||a?.id!==c.pointerId)return;if(!Ue.third&&fi(P.chamber)){a=null,el(P.chamber);return}let[h,u]=kx(c.clientX-a.x,c.clientY-a.y),f=Tt.sensitivity*(Ys?16e-5:106e-6);a.distance+=Math.abs(h)+Math.abs(u),a.x=c.clientX,a.y=c.clientY,P.waiting?.[1]==="fitting"?(hl.spin(h*(Ys?.014:.009)*(Ue.third?1:-1)),Ue.third&&(Ue.pitch=Math.max(-.58,Math.min(.45,Ue.pitch+u*f)))):sx(Ue,P.time,h*f,u*f)},o.onpointerup=c=>{if(a?.id!==c.pointerId)return;let h=a.distance<6&&c.timeStamp-a.start<400&&a.gate===P.gate;a=null,pt==="playing"&&(P.waiting?.[1]==="fitting"?h?hl.key("KeyQ"):Gt():h&&!P.waiting?.[4]&&P.waiting?.[1]!=="pose"&&!fi(P.chamber)&&(!Ys||P.time>=46)&&xs())},o.onlostpointercapture=o.onpointercancel=c=>{a?.id===c.pointerId&&(a=null)},o.onwheel=c=>{if(pt==="playing"){if(!Ue.third&&fi(P.chamber)){el(P.chamber);return}if(P.waiting?.[1]==="fitting"&&!Ue.third){c.deltaY<0!=!!P.kitClose&&hl.key("KeyQ");return}Ue.third?Ue.zoom=Math.max(.53,Math.min(1.21,Ue.zoom+c.deltaY*.001)):pl(Ue.inspect-c.deltaY*.0025)}};let l=Me("stick");l.onpointerdown=c=>{Li.pointer=c.pointerId,l.setPointerCapture(c.pointerId),l.onpointermove(c)},l.onpointermove=c=>{if(c.pointerId!==Li.pointer)return;let h=l.getBoundingClientRect(),[u,f]=kx(c.clientX-h.left-h.width/2,c.clientY-h.top-h.height/2),d=Math.max(32,Math.hypot(u,f));Li.x=u/d,Li.y=f/d,l.firstChild.style.transform="translate("+u/d*27+"px,"+f/d*27+"px)"},l.onpointerup=l.onpointercancel=()=>{Li.x=Li.y=0,Li.pointer=null,l.firstChild.style.transform=""},o.addEventListener("webglcontextlost",c=>{c.preventDefault(),pt==="playing"&&Gt(),bo("loading"),Pn("loadText","\u56FE\u5F62\u4E0A\u4E0B\u6587\u5DF2\u6682\u505C\uFF0C\u6B63\u5728\u6062\u590D")}),o.addEventListener("webglcontextrestored",()=>location.reload())}async function B3(){k3();let n=async(e,t)=>{Kp($i?e:81+.19*e,t),await new Promise(i=>setTimeout(i,0))};await n(17,"\u6B63\u5728\u542F\u52A8\u5B9E\u9A8C\u5BA4"),In=await hx(Me("game"),Ji.model,Ji.visor,n),await n(97,"\u6B63\u5728\u70B9\u4EAE\u5C55\u53F0"),In.draw(P,"menu",Ue,0),wx(),Na(),location.hash==="#lab-check"&&(window.lab={start:fl,visit:lm,run:()=>P,view:Ue,mode:()=>pt,stats:()=>In.renderer.info.render,step:$i?ty:void 0,camera:()=>({fov:In.cam.fov,yaw:In.cam.rotation.y,heading:In.hero.model.rotation.y-Math.PI,offset:In.cam.rotation.y-In.hero.model.rotation.y+Math.PI,eyes:In.hero.fx.imprint.value,blink:In.hero.fx.blink.value.toArray(),visor:In.hero.joint.Head.getObjectByName("CyberVisor").visible,flower:In.hero.joint.Lily.visible,chip:In.hero.joint.Head.getObjectByName("ControlChip").visible,jaw:["MouthSphere","CheekLink_L","CheekLink_R","ChinRail"].map(e=>In.hero.joint.Head.getObjectByName(e).visible),wrists:["HandL","HandR"].map(e=>{let{model:t,joint:i}=In.hero;return t.worldToLocal(i[e].getWorldPosition(t.position.clone())).toArray()})})}),requestAnimationFrame(ny)}B3().catch(n=>{Pn("loadText","\u573A\u666F\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u542F\u7528\u6D4F\u89C8\u5668\u786C\u4EF6\u52A0\u901F\u3002 "+n.message),console.error(n)});})();

}
