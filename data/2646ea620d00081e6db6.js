function launchDollLine(){
(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var op=0,bu=1,ap=2;var Su=1,cp=2,Ni=3,rn=0,un=1,Kt=2,is=0,qs=1,Vn=2,Tu=3,wu=4,lp=5,Ss=100,hp=101,up=102,fp=103,dp=104,pp=200,mp=201,gp=202,xp=203,Cc=204,Ic=205,_p=206,yp=207,vp=208,Mp=209,bp=210,Sp=211,Tp=212,wp=213,Ap=214,nl=0,il=1,sl=2,Ys=3,rl=4,ol=5,al=6,cl=7,ll=0,Ep=1,Rp=2,ss=0,Cp=1,Ip=2,Pp=3,Lp=4,Dp=5,Np=6,Up=7,uu="attached",Fp="detached",Au=300,ur=301,fr=302,hl=303,ul=304,Aa=306,Ri=1e3,Ai=1001,$r=1002,an=1003,fl=1004;var dr=1005;var cn=1006,co=1007;var yi=1008;var Hn=1009,Eu=1010,Ru=1011,lo=1012,dl=1013,Rs=1014,ni=1015,Cs=1016,pl=1017,ml=1018,ho=1020,Cu=35902,Iu=35899,Pu=1021,Lu=1022,Gn=1023,Qr=1026,uo=1027,fo=1028,gl=1029,Du=1030,xl=1031;var _l=1033,Ea=33776,Ra=33777,Ca=33778,Ia=33779,yl=35840,vl=35841,Ml=35842,bl=35843,Sl=36196,Tl=37492,wl=37496,Al=37808,El=37809,Rl=37810,Cl=37811,Il=37812,Pl=37813,Ll=37814,Dl=37815,Nl=37816,Ul=37817,Fl=37818,Ol=37819,Bl=37820,kl=37821,zl=36492,Vl=36494,Hl=36495,Gl=36283,Wl=36284,Xl=36285,ql=36286;var Ks=2300,Zs=2301,Rc=2302,fu=2400,du=2401,pu=2402,Op=2500;var Nu=0,Pa=1,po=2,Bp=3200,kp=3201;var Yl=0,zp=1,rs="",Ut="srgb",ln="srgb-linear",$o="linear",Tt="srgb";var Xs=7680;var mu=519,Vp=512,Hp=513,Gp=514,Uu=515,Wp=516,Xp=517,qp=518,Yp=519,Pc=35044,La=35048;var Fu="300 es",mi=2e3,Qo=2001;var Ji=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Md=1234567,Ko=Math.PI/180,Js=180/Math.PI;function gi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]+"-"+pn[e&255]+pn[e>>8&255]+"-"+pn[e>>16&15|64]+pn[e>>24&255]+"-"+pn[t&63|128]+pn[t>>8&255]+"-"+pn[t>>16&255]+pn[t>>24&255]+pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]).toLowerCase()}function ct(i,e,t){return Math.max(e,Math.min(t,i))}function Ou(i,e){return(i%e+e)%e}function ug(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function fg(i,e,t){return i!==e?(t-i)/(e-i):0}function Zo(i,e,t){return(1-t)*i+t*e}function dg(i,e,t,n){return Zo(i,e,1-Math.exp(-t*n))}function pg(i,e=1){return e-Math.abs(Ou(i,e*2)-e)}function mg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function gg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function xg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function _g(i,e){return i+Math.random()*(e-i)}function yg(i){return i*(.5-Math.random())}function vg(i){i!==void 0&&(Md=i);let e=Md+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Mg(i){return i*Ko}function bg(i){return i*Js}function Sg(i){return(i&i-1)===0&&i!==0}function Tg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function wg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ag(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*m,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*m,a*l);break;case"ZYZ":i.set(c*m,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function di(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function St(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var mo={DEG2RAD:Ko,RAD2DEG:Js,generateUUID:gi,clamp:ct,euclideanModulo:Ou,mapLinear:ug,inverseLerp:fg,lerp:Zo,damp:dg,pingpong:pg,smoothstep:mg,smootherstep:gg,randInt:xg,randFloat:_g,randFloatSpread:yg,seededRandom:vg,degToRad:Mg,radToDeg:bg,isPowerOfTwo:Sg,ceilPowerOfTwo:Tg,floorPowerOfTwo:wg,setQuaternionFromProperEuler:Ag,normalize:St,denormalize:di},Ce=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},gn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],m=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=x;return}if(u!==x||c!==f||l!==d||h!==m){let g=1-a,p=c*f+l*d+h*m+u*x,v=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let S=Math.sqrt(y),w=Math.atan2(S,p*v);g=Math.sin(g*w)/S,a=Math.sin(a*w)/S}let _=a*v;if(c=c*g+f*_,l=l*g+d*_,h=h*g+m*_,u=u*g+x*_,g===1-a){let S=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=S,l*=S,h*=S,u*=S}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+h*u+c*d-l*f,e[t+1]=c*m+h*f+l*u-a*d,e[t+2]=l*m+h*d+a*f-c*u,e[t+3]=h*m-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"YZX":this._x=f*h*u+l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u-f*d*m;break;case"XZY":this._x=f*h*u-l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Nh.copy(this).projectOnVector(e),this.sub(Nh)}reflect(e){return this.sub(Nh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Nh=new C,bd=new gn,st=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],x=s[0],g=s[3],p=s[6],v=s[1],y=s[4],_=s[7],S=s[2],w=s[5],E=s[8];return r[0]=o*x+a*v+c*S,r[3]=o*g+a*y+c*w,r[6]=o*p+a*_+c*E,r[1]=l*x+h*v+u*S,r[4]=l*g+h*y+u*w,r[7]=l*p+h*_+u*E,r[2]=f*x+d*v+m*S,r[5]=f*g+d*y+m*w,r[8]=f*p+d*_+m*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,m=t*u+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=u*x,e[1]=(s*l-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=f*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Uh.makeScale(e,t)),this}rotate(e){return this.premultiply(Uh.makeRotation(-e)),this}translate(e,t){return this.premultiply(Uh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Uh=new st;function Bu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function eo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Kp(){let i=eo("canvas");return i.style.display="block",i}var Sd={};function to(i){i in Sd||(Sd[i]=!0,console.warn(i))}function Zp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Td=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wd=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Eg(){let i={enabled:!0,workingColorSpace:ln,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Tt&&(s.r=Zi(s.r),s.g=Zi(s.g),s.b=Zi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Tt&&(s.r=jr(s.r),s.g=jr(s.g),s.b=jr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===rs?$o:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return to("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return to("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ln]:{primaries:e,whitePoint:n,transfer:$o,toXYZ:Td,fromXYZ:wd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ut},outputColorSpaceConfig:{drawingBufferColorSpace:Ut}},[Ut]:{primaries:e,whitePoint:n,transfer:Tt,toXYZ:Td,fromXYZ:wd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ut}}}),i}var gt=Eg();function Zi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function jr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Dr,Lc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Dr===void 0&&(Dr=eo("canvas")),Dr.width=e.width,Dr.height=e.height;let s=Dr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Dr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=eo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Zi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Zi(t[n]/255)*255):t[n]=Zi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Rg=0,no=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Rg++}),this.uuid=gi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Fh(s[o].image)):r.push(Fh(s[o]))}else r=Fh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Fh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Lc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Cg=0,Oh=new C,Qt=class i extends Ji{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ai,s=Ai,r=cn,o=yi,a=Gn,c=Hn,l=i.DEFAULT_ANISOTROPY,h=rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cg++}),this.uuid=gi(),this.name="",this.source=new no(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ce(0,0),this.repeat=new Ce(1,1),this.center=new Ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Oh).x}get height(){return this.source.getSize(Oh).y}get depth(){return this.source.getSize(Oh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Au)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ri:e.x=e.x-Math.floor(e.x);break;case Ai:e.x=e.x<0?0:1;break;case $r:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ri:e.y=e.y-Math.floor(e.y);break;case Ai:e.y=e.y<0?0:1;break;case $r:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Qt.DEFAULT_IMAGE=null;Qt.DEFAULT_MAPPING=Au;Qt.DEFAULT_ANISOTROPY=1;var dt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,_=(d+1)/2,S=(p+1)/2,w=(h+f)/4,E=(u+x)/4,R=(m+g)/4;return y>_&&y>S?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=w/n,r=E/n):_>S?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=w/s,r=R/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=E/r,s=R/r),this.set(n,s,r,t),this}let v=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Dc=class extends Ji{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Qt(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:cn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new no(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rn=class extends Dc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ea=class extends Qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Nc=class extends Qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zn=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(hi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(hi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=hi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,hi):hi.fromBufferAttribute(r,o),hi.applyMatrix4(e.matrixWorld),this.expandByPoint(hi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ec.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ec.copy(n.boundingBox)),ec.applyMatrix4(e.matrixWorld),this.union(ec)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,hi),hi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Oo),tc.subVectors(this.max,Oo),Nr.subVectors(e.a,Oo),Ur.subVectors(e.b,Oo),Fr.subVectors(e.c,Oo),xs.subVectors(Ur,Nr),_s.subVectors(Fr,Ur),Vs.subVectors(Nr,Fr);let t=[0,-xs.z,xs.y,0,-_s.z,_s.y,0,-Vs.z,Vs.y,xs.z,0,-xs.x,_s.z,0,-_s.x,Vs.z,0,-Vs.x,-xs.y,xs.x,0,-_s.y,_s.x,0,-Vs.y,Vs.x,0];return!Bh(t,Nr,Ur,Fr,tc)||(t=[1,0,0,0,1,0,0,0,1],!Bh(t,Nr,Ur,Fr,tc))?!1:(nc.crossVectors(xs,_s),t=[nc.x,nc.y,nc.z],Bh(t,Nr,Ur,Fr,tc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(hi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Gi=[new C,new C,new C,new C,new C,new C,new C,new C],hi=new C,ec=new zn,Nr=new C,Ur=new C,Fr=new C,xs=new C,_s=new C,Vs=new C,Oo=new C,tc=new C,nc=new C,Hs=new C;function Bh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Hs.fromArray(i,r);let a=s.x*Math.abs(Hs.x)+s.y*Math.abs(Hs.y)+s.z*Math.abs(Hs.z),c=e.dot(Hs),l=t.dot(Hs),h=n.dot(Hs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Ig=new zn,Bo=new C,kh=new C,Cn=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ig.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Bo.subVectors(e,this.center);let t=Bo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Bo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(kh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Bo.copy(e.center).add(kh)),this.expandByPoint(Bo.copy(e.center).sub(kh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Wi=new C,zh=new C,ic=new C,ys=new C,Vh=new C,sc=new C,Hh=new C,js=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wi.copy(this.origin).addScaledVector(this.direction,t),Wi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){zh.copy(e).add(t).multiplyScalar(.5),ic.copy(t).sub(e).normalize(),ys.copy(this.origin).sub(zh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ic),a=ys.dot(this.direction),c=-ys.dot(ic),l=ys.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*c-a,f=o*a-c,m=r*h,u>=0)if(f>=-m)if(f<=m){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=m?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(zh).addScaledVector(ic,f),d}intersectSphere(e,t){Wi.subVectors(e.center,this.origin);let n=Wi.dot(this.direction),s=Wi.dot(Wi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Wi)!==null}intersectTriangle(e,t,n,s,r){Vh.subVectors(t,e),sc.subVectors(n,e),Hh.crossVectors(Vh,sc);let o=this.direction.dot(Hh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ys.subVectors(this.origin,e);let c=a*this.direction.dot(sc.crossVectors(ys,sc));if(c<0)return null;let l=a*this.direction.dot(Vh.cross(ys));if(l<0||c+l>o)return null;let h=-a*ys.dot(Hh);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},We=class i{constructor(e,t,n,s,r,o,a,c,l,h,u,f,d,m,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,f,d,m,x,g)}set(e,t,n,s,r,o,a,c,l,h,u,f,d,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Or.setFromMatrixColumn(e,0).length(),r=1/Or.setFromMatrixColumn(e,1).length(),o=1/Or.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,m=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+m*l,t[5]=f-x*l,t[9]=-a*c,t[2]=x-f*l,t[6]=m+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,m=l*h,x=l*u;t[0]=f+x*a,t[4]=m*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-m,t[6]=x+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,m=l*h,x=l*u;t[0]=f-x*a,t[4]=-o*u,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,d=o*u,m=a*h,x=a*u;t[0]=c*h,t[4]=m*l-d,t[8]=f*l+x,t[1]=c*u,t[5]=x*l+f,t[9]=d*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,m=a*c,x=a*l;t[0]=c*h,t[4]=x-f*u,t[8]=m*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+m,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*c,d=o*l,m=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-m,t[2]=m*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Pg,e,Lg)}lookAt(e,t,n){let s=this.elements;return On.subVectors(e,t),On.lengthSq()===0&&(On.z=1),On.normalize(),vs.crossVectors(n,On),vs.lengthSq()===0&&(Math.abs(n.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),vs.crossVectors(n,On)),vs.normalize(),rc.crossVectors(On,vs),s[0]=vs.x,s[4]=rc.x,s[8]=On.x,s[1]=vs.y,s[5]=rc.y,s[9]=On.y,s[2]=vs.z,s[6]=rc.z,s[10]=On.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],x=n[6],g=n[10],p=n[14],v=n[3],y=n[7],_=n[11],S=n[15],w=s[0],E=s[4],R=s[8],M=s[12],b=s[1],P=s[5],F=s[9],X=s[13],L=s[2],H=s[6],k=s[10],Y=s[14],O=s[3],Q=s[7],j=s[11],he=s[15];return r[0]=o*w+a*b+c*L+l*O,r[4]=o*E+a*P+c*H+l*Q,r[8]=o*R+a*F+c*k+l*j,r[12]=o*M+a*X+c*Y+l*he,r[1]=h*w+u*b+f*L+d*O,r[5]=h*E+u*P+f*H+d*Q,r[9]=h*R+u*F+f*k+d*j,r[13]=h*M+u*X+f*Y+d*he,r[2]=m*w+x*b+g*L+p*O,r[6]=m*E+x*P+g*H+p*Q,r[10]=m*R+x*F+g*k+p*j,r[14]=m*M+x*X+g*Y+p*he,r[3]=v*w+y*b+_*L+S*O,r[7]=v*E+y*P+_*H+S*Q,r[11]=v*R+y*F+_*k+S*j,r[15]=v*M+y*X+_*Y+S*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*d-n*c*d)+x*(+t*c*d-t*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+g*(+t*l*u-t*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+p*(-s*a*h-t*c*u+t*a*f+s*o*u-n*o*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],m=e[12],x=e[13],g=e[14],p=e[15],v=u*g*l-x*f*l+x*c*d-a*g*d-u*c*p+a*f*p,y=m*f*l-h*g*l-m*c*d+o*g*d+h*c*p-o*f*p,_=h*x*l-m*u*l+m*a*d-o*x*d-h*a*p+o*u*p,S=m*u*c-h*x*c-m*a*f+o*x*f+h*a*g-o*u*g,w=t*v+n*y+s*_+r*S;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/w;return e[0]=v*E,e[1]=(x*f*r-u*g*r-x*s*d+n*g*d+u*s*p-n*f*p)*E,e[2]=(a*g*r-x*c*r+x*s*l-n*g*l-a*s*p+n*c*p)*E,e[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*d-n*c*d)*E,e[4]=y*E,e[5]=(h*g*r-m*f*r+m*s*d-t*g*d-h*s*p+t*f*p)*E,e[6]=(m*c*r-o*g*r-m*s*l+t*g*l+o*s*p-t*c*p)*E,e[7]=(o*f*r-h*c*r+h*s*l-t*f*l-o*s*d+t*c*d)*E,e[8]=_*E,e[9]=(m*u*r-h*x*r-m*n*d+t*x*d+h*n*p-t*u*p)*E,e[10]=(o*x*r-m*a*r+m*n*l-t*x*l-o*n*p+t*a*p)*E,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*d-t*a*d)*E,e[12]=S*E,e[13]=(h*x*s-m*u*s+m*n*f-t*x*f-h*n*g+t*u*g)*E,e[14]=(m*a*s-o*x*s-m*n*c+t*x*c+o*n*g-t*a*g)*E,e[15]=(o*u*s-h*a*s+h*n*c-t*u*c-o*n*f+t*a*f)*E,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,m=r*u,x=o*h,g=o*u,p=a*u,v=c*l,y=c*h,_=c*u,S=n.x,w=n.y,E=n.z;return s[0]=(1-(x+p))*S,s[1]=(d+_)*S,s[2]=(m-y)*S,s[3]=0,s[4]=(d-_)*w,s[5]=(1-(f+p))*w,s[6]=(g+v)*w,s[7]=0,s[8]=(m+y)*E,s[9]=(g-v)*E,s[10]=(1-(f+x))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Or.set(s[0],s[1],s[2]).length(),o=Or.set(s[4],s[5],s[6]).length(),a=Or.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ui.copy(this);let l=1/r,h=1/o,u=1/a;return ui.elements[0]*=l,ui.elements[1]*=l,ui.elements[2]*=l,ui.elements[4]*=h,ui.elements[5]*=h,ui.elements[6]*=h,ui.elements[8]*=u,ui.elements[9]*=u,ui.elements[10]*=u,t.setFromRotationMatrix(ui),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=mi,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),m,x;if(c)m=r/(o-r),x=o*r/(o-r);else if(a===mi)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Qo)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=mi,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),m,x;if(c)m=1/(o-r),x=o/(o-r);else if(a===mi)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===Qo)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Or=new C,ui=new We,Pg=new C(0,0,0),Lg=new C(1,1,1),vs=new C,rc=new C,On=new C,Ad=new We,Ed=new gn,Qn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ct(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ct(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ct(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ad.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ad,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ed.setFromEuler(this),this.setFromQuaternion(Ed,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qn.DEFAULT_ORDER="XYZ";var ta=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Dg=0,Rd=new C,Br=new gn,Xi=new We,oc=new C,ko=new C,Ng=new C,Ug=new gn,Cd=new C(1,0,0),Id=new C(0,1,0),Pd=new C(0,0,1),Ld={type:"added"},Fg={type:"removed"},kr={type:"childadded",child:null},Gh={type:"childremoved",child:null},wt=class i extends Ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dg++}),this.uuid=gi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new C,t=new Qn,n=new gn,s=new C(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new We},normalMatrix:{value:new st}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ta,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Br.setFromAxisAngle(e,t),this.quaternion.multiply(Br),this}rotateOnWorldAxis(e,t){return Br.setFromAxisAngle(e,t),this.quaternion.premultiply(Br),this}rotateX(e){return this.rotateOnAxis(Cd,e)}rotateY(e){return this.rotateOnAxis(Id,e)}rotateZ(e){return this.rotateOnAxis(Pd,e)}translateOnAxis(e,t){return Rd.copy(e).applyQuaternion(this.quaternion),this.position.add(Rd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cd,e)}translateY(e){return this.translateOnAxis(Id,e)}translateZ(e){return this.translateOnAxis(Pd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?oc.copy(e):oc.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ko.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xi.lookAt(ko,oc,this.up):Xi.lookAt(oc,ko,this.up),this.quaternion.setFromRotationMatrix(Xi),s&&(Xi.extractRotation(s.matrixWorld),Br.setFromRotationMatrix(Xi),this.quaternion.premultiply(Br.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ld),kr.child=e,this.dispatchEvent(kr),kr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Fg),Gh.child=e,this.dispatchEvent(Gh),Gh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ld),kr.child=e,this.dispatchEvent(kr),kr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ko,e,Ng),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ko,Ug,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};wt.DEFAULT_UP=new C(0,1,0);wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var fi=new C,qi=new C,Wh=new C,Yi=new C,zr=new C,Vr=new C,Dd=new C,Xh=new C,qh=new C,Yh=new C,Kh=new dt,Zh=new dt,Jh=new dt,pi=class i{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),fi.subVectors(e,t),s.cross(fi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){fi.subVectors(s,t),qi.subVectors(n,t),Wh.subVectors(e,t);let o=fi.dot(fi),a=fi.dot(qi),c=fi.dot(Wh),l=qi.dot(qi),h=qi.dot(Wh),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,m=(o*h-a*c)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Yi)===null?!1:Yi.x>=0&&Yi.y>=0&&Yi.x+Yi.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Yi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Yi.x),c.addScaledVector(o,Yi.y),c.addScaledVector(a,Yi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Kh.setScalar(0),Zh.setScalar(0),Jh.setScalar(0),Kh.fromBufferAttribute(e,t),Zh.fromBufferAttribute(e,n),Jh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Kh,r.x),o.addScaledVector(Zh,r.y),o.addScaledVector(Jh,r.z),o}static isFrontFacing(e,t,n,s){return fi.subVectors(n,t),qi.subVectors(e,t),fi.cross(qi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fi.subVectors(this.c,this.b),qi.subVectors(this.a,this.b),fi.cross(qi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;zr.subVectors(s,n),Vr.subVectors(r,n),Xh.subVectors(e,n);let c=zr.dot(Xh),l=Vr.dot(Xh);if(c<=0&&l<=0)return t.copy(n);qh.subVectors(e,s);let h=zr.dot(qh),u=Vr.dot(qh);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(zr,o);Yh.subVectors(e,r);let d=zr.dot(Yh),m=Vr.dot(Yh);if(m>=0&&d<=m)return t.copy(r);let x=d*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(Vr,a);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return Dd.subVectors(r,s),a=(u-h)/(u-h+(d-m)),t.copy(s).addScaledVector(Dd,a);let p=1/(g+x+f);return o=x*p,a=f*p,t.copy(n).addScaledVector(zr,o).addScaledVector(Vr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Jp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ms={h:0,s:0,l:0},ac={h:0,s:0,l:0};function jh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ue=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=gt.workingColorSpace){return this.r=e,this.g=t,this.b=n,gt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=gt.workingColorSpace){if(e=Ou(e,1),t=ct(t,0,1),n=ct(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=jh(o,r,e+1/3),this.g=jh(o,r,e),this.b=jh(o,r,e-1/3)}return gt.colorSpaceToWorking(this,s),this}setStyle(e,t=Ut){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ut){let n=Jp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zi(e.r),this.g=Zi(e.g),this.b=Zi(e.b),this}copyLinearToSRGB(e){return this.r=jr(e.r),this.g=jr(e.g),this.b=jr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ut){return gt.workingToColorSpace(mn.copy(this),e),Math.round(ct(mn.r*255,0,255))*65536+Math.round(ct(mn.g*255,0,255))*256+Math.round(ct(mn.b*255,0,255))}getHexString(e=Ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.workingToColorSpace(mn.copy(this),t);let n=mn.r,s=mn.g,r=mn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=gt.workingColorSpace){return gt.workingToColorSpace(mn.copy(this),t),e.r=mn.r,e.g=mn.g,e.b=mn.b,e}getStyle(e=Ut){gt.workingToColorSpace(mn.copy(this),e);let t=mn.r,n=mn.g,s=mn.b;return e!==Ut?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ms),this.setHSL(Ms.h+e,Ms.s+t,Ms.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ms),e.getHSL(ac);let n=Zo(Ms.h,ac.h,t),s=Zo(Ms.s,ac.s,t),r=Zo(Ms.l,ac.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new Ue;Ue.NAMES=Jp;var Og=0,xn=class extends Ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Og++}),this.uuid=gi(),this.name="",this.type="Material",this.blending=qs,this.side=rn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cc,this.blendDst=Ic,this.blendEquation=Ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=Ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xs,this.stencilZFail=Xs,this.stencilZPass=Xs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==qs&&(n.blending=this.blending),this.side!==rn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Cc&&(n.blendSrc=this.blendSrc),this.blendDst!==Ic&&(n.blendDst=this.blendDst),this.blendEquation!==Ss&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ys&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==mu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Xs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Xs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Dt=class extends xn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=ll,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Zt=new C,cc=new Ce,Bg=0,bt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Pc,this.updateRanges=[],this.gpuType=ni,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)cc.fromBufferAttribute(this,t),cc.applyMatrix3(e),this.setXY(t,cc.x,cc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix3(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=di(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=St(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=di(t,this.array)),t}setX(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=di(t,this.array)),t}setY(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=di(t,this.array)),t}setZ(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=di(t,this.array)),t}setW(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array),s=St(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array),s=St(s,this.array),r=St(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Pc&&(e.usage=this.usage),e}};var $s=class extends bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var na=class extends bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ut=class extends bt{constructor(e,t,n){super(new Float32Array(e),t,n)}},kg=0,jn=new We,$h=new wt,Hr=new C,Bn=new zn,zo=new zn,sn=new C,Et=class i extends Ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kg++}),this.uuid=gi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Bu(e)?na:$s)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new st().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return jn.makeRotationFromQuaternion(e),this.applyMatrix4(jn),this}rotateX(e){return jn.makeRotationX(e),this.applyMatrix4(jn),this}rotateY(e){return jn.makeRotationY(e),this.applyMatrix4(jn),this}rotateZ(e){return jn.makeRotationZ(e),this.applyMatrix4(jn),this}translate(e,t,n){return jn.makeTranslation(e,t,n),this.applyMatrix4(jn),this}scale(e,t,n){return jn.makeScale(e,t,n),this.applyMatrix4(jn),this}lookAt(e){return $h.lookAt(e),$h.updateMatrix(),this.applyMatrix4($h.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hr).negate(),this.translate(Hr.x,Hr.y,Hr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ut(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Bn.setFromBufferAttribute(r),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,Bn.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let n=this.boundingSphere.center;if(Bn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];zo.setFromBufferAttribute(a),this.morphTargetsRelative?(sn.addVectors(Bn.min,zo.min),Bn.expandByPoint(sn),sn.addVectors(Bn.max,zo.max),Bn.expandByPoint(sn)):(Bn.expandByPoint(zo.min),Bn.expandByPoint(zo.max))}Bn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)sn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(sn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)sn.fromBufferAttribute(a,l),c&&(Hr.fromBufferAttribute(e,l),sn.add(Hr)),s=Math.max(s,n.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new bt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new C,c[R]=new C;let l=new C,h=new C,u=new C,f=new Ce,d=new Ce,m=new Ce,x=new C,g=new C;function p(R,M,b){l.fromBufferAttribute(n,R),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,b),f.fromBufferAttribute(r,R),d.fromBufferAttribute(r,M),m.fromBufferAttribute(r,b),h.sub(l),u.sub(l),d.sub(f),m.sub(f);let P=1/(d.x*m.y-m.x*d.y);isFinite(P)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(P),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(P),a[R].add(x),a[M].add(x),a[b].add(x),c[R].add(g),c[M].add(g),c[b].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let R=0,M=v.length;R<M;++R){let b=v[R],P=b.start,F=b.count;for(let X=P,L=P+F;X<L;X+=3)p(e.getX(X+0),e.getX(X+1),e.getX(X+2))}let y=new C,_=new C,S=new C,w=new C;function E(R){S.fromBufferAttribute(s,R),w.copy(S);let M=a[R];y.copy(M),y.sub(S.multiplyScalar(S.dot(M))).normalize(),_.crossVectors(w,M);let P=_.dot(c[R])<0?-1:1;o.setXYZW(R,y.x,y.y,y.z,P)}for(let R=0,M=v.length;R<M;++R){let b=v[R],P=b.start,F=b.count;for(let X=P,L=P+F;X<L;X+=3)E(e.getX(X+0)),E(e.getX(X+1)),E(e.getX(X+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new C,r=new C,o=new C,a=new C,c=new C,l=new C,h=new C,u=new C;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)sn.fromBufferAttribute(e,t),sn.normalize(),e.setXYZ(t,sn.x,sn.y,sn.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,m=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let p=0;p<h;p++)f[m++]=l[d++]}return new bt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nd=new We,Gs=new js,lc=new Cn,Ud=new C,hc=new C,uc=new C,fc=new C,Qh=new C,dc=new C,Fd=new C,pc=new C,lt=class extends wt{constructor(e=new Et,t=new Dt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){dc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Qh.fromBufferAttribute(u,e),o?dc.addScaledVector(Qh,h):dc.addScaledVector(Qh.sub(t),h))}t.add(dc)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),lc.copy(n.boundingSphere),lc.applyMatrix4(r),Gs.copy(e.ray).recast(e.near),!(lc.containsPoint(Gs.origin)===!1&&(Gs.intersectSphere(lc,Ud)===null||Gs.origin.distanceToSquared(Ud)>(e.far-e.near)**2))&&(Nd.copy(r).invert(),Gs.copy(e.ray).applyMatrix4(Nd),!(n.boundingBox!==null&&Gs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Gs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],v=Math.max(g.start,d.start),y=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let _=v,S=y;_<S;_+=3){let w=a.getX(_),E=a.getX(_+1),R=a.getX(_+2);s=mc(this,p,e,n,l,h,u,w,E,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let v=a.getX(g),y=a.getX(g+1),_=a.getX(g+2);s=mc(this,o,e,n,l,h,u,v,y,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],v=Math.max(g.start,d.start),y=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let _=v,S=y;_<S;_+=3){let w=_,E=_+1,R=_+2;s=mc(this,p,e,n,l,h,u,w,E,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let v=g,y=g+1,_=g+2;s=mc(this,o,e,n,l,h,u,v,y,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function zg(i,e,t,n,s,r,o,a){let c;if(e.side===un?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===rn,a),c===null)return null;pc.copy(a),pc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(pc);return l<t.near||l>t.far?null:{distance:l,point:pc.clone(),object:i}}function mc(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,hc),i.getVertexPosition(c,uc),i.getVertexPosition(l,fc);let h=zg(i,e,t,n,hc,uc,fc,Fd);if(h){let u=new C;pi.getBarycoord(Fd,hc,uc,fc,u),s&&(h.uv=pi.getInterpolatedAttribute(s,a,c,l,u,new Ce)),r&&(h.uv1=pi.getInterpolatedAttribute(r,a,c,l,u,new Ce)),o&&(h.normal=pi.getInterpolatedAttribute(o,a,c,l,u,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new C,materialIndex:0};pi.getNormal(hc,uc,fc,f.normal),h.face=f,h.barycoord=u}return h}var ei=class i extends Et{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ut(l,3)),this.setAttribute("normal",new ut(h,3)),this.setAttribute("uv",new ut(u,2));function m(x,g,p,v,y,_,S,w,E,R,M){let b=_/E,P=S/R,F=_/2,X=S/2,L=w/2,H=E+1,k=R+1,Y=0,O=0,Q=new C;for(let j=0;j<k;j++){let he=j*P-X;for(let le=0;le<H;le++){let Pe=le*b-F;Q[x]=Pe*v,Q[g]=he*y,Q[p]=L,l.push(Q.x,Q.y,Q.z),Q[x]=0,Q[g]=0,Q[p]=w>0?1:-1,h.push(Q.x,Q.y,Q.z),u.push(le/E),u.push(1-j/R),Y+=1}}for(let j=0;j<R;j++)for(let he=0;he<E;he++){let le=f+he+H*j,Pe=f+he+H*(j+1),nt=f+(he+1)+H*(j+1),Be=f+(he+1)+H*j;c.push(le,Pe,Be),c.push(Pe,nt,Be),O+=6}a.addGroup(d,O,M),d+=O,f+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function pr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function _n(i){let e={};for(let t=0;t<i.length;t++){let n=pr(i[t]);for(let s in n)e[s]=n[s]}return e}function Vg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ku(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}var Kl={clone:pr,merge:_n},Hg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hn=class extends xn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hg,this.fragmentShader=Gg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=pr(e.uniforms),this.uniformsGroups=Vg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ia=class extends wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},bs=new C,Od=new Ce,Bd=new Ce,Bt=class extends ia{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Js*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ko*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Js*2*Math.atan(Math.tan(Ko*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(bs.x,bs.y).multiplyScalar(-e/bs.z),bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bs.x,bs.y).multiplyScalar(-e/bs.z)}getViewSize(e,t){return this.getViewBounds(e,Od,Bd),t.subVectors(Bd,Od)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ko*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Gr=-90,Wr=1,Uc=class extends wt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Bt(Gr,Wr,e,t);s.layers=this.layers,this.add(s);let r=new Bt(Gr,Wr,e,t);r.layers=this.layers,this.add(r);let o=new Bt(Gr,Wr,e,t);o.layers=this.layers,this.add(o);let a=new Bt(Gr,Wr,e,t);a.layers=this.layers,this.add(a);let c=new Bt(Gr,Wr,e,t);c.layers=this.layers,this.add(c);let l=new Bt(Gr,Wr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===mi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Qo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},sa=class extends Qt{constructor(e=[],t=ur,n,s,r,o,a,c,l,h){super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Fc=class extends Rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new sa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ei(5,5,5),r=new hn({name:"CubemapFromEquirect",uniforms:pr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:un,blending:is});r.uniforms.tEquirect.value=t;let o=new lt(s,r),a=t.minFilter;return t.minFilter===yi&&(t.minFilter=cn),new Uc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},kn=class extends wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Wg={type:"move"},io=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Wg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new kn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ra=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ue(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Qs=class extends wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qn,this.environmentIntensity=1,this.environmentRotation=new Qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},er=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Pc,this.updateRanges=[],this.version=0,this.uuid=gi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=gi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=gi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Tn=new C,Ts=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix4(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyNormalMatrix(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.transformDirection(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=di(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=St(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=di(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=di(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=di(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=di(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),n=St(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),n=St(n,this.array),s=St(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),n=St(n,this.array),s=St(s,this.array),r=St(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new bt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},so=class extends xn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Xr,Vo=new C,qr=new C,Yr=new C,Kr=new Ce,Ho=new Ce,jp=new We,gc=new C,Go=new C,xc=new C,kd=new Ce,eu=new Ce,zd=new Ce,oa=class extends wt{constructor(e=new so){if(super(),this.isSprite=!0,this.type="Sprite",Xr===void 0){Xr=new Et;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new er(t,5);Xr.setIndex([0,1,2,0,2,3]),Xr.setAttribute("position",new Ts(n,3,0,!1)),Xr.setAttribute("uv",new Ts(n,2,3,!1))}this.geometry=Xr,this.material=e,this.center=new Ce(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),qr.setFromMatrixScale(this.matrixWorld),jp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Yr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&qr.multiplyScalar(-Yr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;_c(gc.set(-.5,-.5,0),Yr,o,qr,s,r),_c(Go.set(.5,-.5,0),Yr,o,qr,s,r),_c(xc.set(.5,.5,0),Yr,o,qr,s,r),kd.set(0,0),eu.set(1,0),zd.set(1,1);let a=e.ray.intersectTriangle(gc,Go,xc,!1,Vo);if(a===null&&(_c(Go.set(-.5,.5,0),Yr,o,qr,s,r),eu.set(0,1),a=e.ray.intersectTriangle(gc,xc,Go,!1,Vo),a===null))return;let c=e.ray.origin.distanceTo(Vo);c<e.near||c>e.far||t.push({distance:c,point:Vo.clone(),uv:pi.getInterpolation(Vo,gc,Go,xc,kd,eu,zd,new Ce),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function _c(i,e,t,n,s,r){Kr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Ho.x=r*Kr.x-s*Kr.y,Ho.y=s*Kr.x+r*Kr.y):Ho.copy(Kr),i.copy(e),i.x+=Ho.x,i.y+=Ho.y,i.applyMatrix4(jp)}var Vd=new C,Hd=new dt,Gd=new dt,Xg=new C,Wd=new We,yc=new C,tu=new Cn,Xd=new We,nu=new js,tr=class extends lt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=uu,this.bindMatrix=new We,this.bindMatrixInverse=new We,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new zn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,yc),this.boundingBox.expandByPoint(yc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Cn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,yc),this.boundingSphere.expandByPoint(yc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),tu.copy(this.boundingSphere),tu.applyMatrix4(s),e.ray.intersectsSphere(tu)!==!1&&(Xd.copy(s).invert(),nu.copy(e.ray).applyMatrix4(Xd),!(this.boundingBox!==null&&nu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,nu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new dt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===uu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Fp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Hd.fromBufferAttribute(s.attributes.skinIndex,e),Gd.fromBufferAttribute(s.attributes.skinWeight,e),Vd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Gd.getComponent(r);if(o!==0){let a=Hd.getComponent(r);Wd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Xg.copy(Vd).applyMatrix4(Wd),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},ro=class extends wt{constructor(){super(),this.isBone=!0,this.type="Bone"}},nr=class extends Qt{constructor(e=null,t=1,n=1,s,r,o,a,c,l=an,h=an,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},qd=new We,qg=new We,aa=class i{constructor(e=[],t=[]){this.uuid=gi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new We)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new We;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:qg;qd.multiplyMatrices(a,t[r]),qd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new nr(t,e,e,Gn,ni);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new ro),this.bones.push(o),this.boneInverses.push(new We().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Ci=class extends bt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Zr=new We,Yd=new We,vc=[],Kd=new zn,Yg=new We,Wo=new lt,Xo=new Cn,ji=class extends lt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ci(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Yg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new zn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zr),Kd.copy(e.boundingBox).applyMatrix4(Zr),this.boundingBox.union(Kd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Cn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zr),Xo.copy(e.boundingSphere).applyMatrix4(Zr),this.boundingSphere.union(Xo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Wo.geometry=this.geometry,Wo.material=this.material,Wo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xo.copy(this.boundingSphere),Xo.applyMatrix4(n),e.ray.intersectsSphere(Xo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Zr),Yd.multiplyMatrices(n,Zr),Wo.matrixWorld=Yd,Wo.raycast(e,vc);for(let o=0,a=vc.length;o<a;o++){let c=vc[o];c.instanceId=r,c.object=this,t.push(c)}vc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ci(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new nr(new Float32Array(s*this.count),s,this.count,fo,ni));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},iu=new C,Kg=new C,Zg=new st,$n=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=iu.subVectors(n,t).cross(Kg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(iu),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Zg.getNormalMatrix(e),s=this.coplanarPoint(iu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ws=new Cn,Jg=new Ce(.5,.5),Mc=new C,ws=class{constructor(e=new $n,t=new $n,n=new $n,s=new $n,r=new $n,o=new $n){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=mi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],x=r[9],g=r[10],p=r[11],v=r[12],y=r[13],_=r[14],S=r[15];if(s[0].setComponents(l-o,d-h,p-m,S-v).normalize(),s[1].setComponents(l+o,d+h,p+m,S+v).normalize(),s[2].setComponents(l+a,d+u,p+x,S+y).normalize(),s[3].setComponents(l-a,d-u,p-x,S-y).normalize(),n)s[4].setComponents(c,f,g,_).normalize(),s[5].setComponents(l-c,d-f,p-g,S-_).normalize();else if(s[4].setComponents(l-c,d-f,p-g,S-_).normalize(),t===mi)s[5].setComponents(l+c,d+f,p+g,S+_).normalize();else if(t===Qo)s[5].setComponents(c,f,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ws.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ws.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ws)}intersectsSprite(e){Ws.center.set(0,0,0);let t=Jg.distanceTo(e.center);return Ws.radius=.7071067811865476+t,Ws.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ws)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Mc.x=s.normal.x>0?e.max.x:e.min.x,Mc.y=s.normal.y>0?e.max.y:e.min.y,Mc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Mc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var oo=class extends xn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Oc=new C,Bc=new C,Zd=new We,qo=new js,bc=new Cn,su=new C,Jd=new C,ir=class extends wt{constructor(e=new Et,t=new oo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Oc.fromBufferAttribute(t,s-1),Bc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Oc.distanceTo(Bc);e.setAttribute("lineDistance",new ut(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bc.copy(n.boundingSphere),bc.applyMatrix4(s),bc.radius+=r,e.ray.intersectsSphere(bc)===!1)return;Zd.copy(s).invert(),qo.copy(e.ray).applyMatrix4(Zd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=l){let p=h.getX(x),v=h.getX(x+1),y=Sc(this,e,qo,c,p,v,x);y&&t.push(y)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(d),p=Sc(this,e,qo,c,x,g,m-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=l){let p=Sc(this,e,qo,c,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=Sc(this,e,qo,c,m-1,d,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Sc(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Oc.fromBufferAttribute(a,s),Bc.fromBufferAttribute(a,r),t.distanceSqToSegment(Oc,Bc,su,Jd)>n)return;su.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(su);if(!(l<e.near||l>e.far))return{distance:l,point:Jd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var jd=new C,$d=new C,ca=class extends ir{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)jd.fromBufferAttribute(t,s),$d.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+jd.distanceTo($d);e.setAttribute("lineDistance",new ut(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},la=class extends ir{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},As=class extends xn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Qd=new We,gu=new js,Tc=new Cn,wc=new C,sr=class extends wt{constructor(e=new Et,t=new As){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Tc.copy(n.boundingSphere),Tc.applyMatrix4(s),Tc.radius+=r,e.ray.intersectsSphere(Tc)===!1)return;Qd.copy(s).invert(),gu.copy(e.ray).applyMatrix4(Qd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let m=f,x=d;m<x;m++){let g=l.getX(m);wc.fromBufferAttribute(u,g),ep(wc,g,c,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,x=d;m<x;m++)wc.fromBufferAttribute(u,m),ep(wc,m,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ep(i,e,t,n,s,r,o){let a=gu.distanceSqToPoint(i);if(a<t){let c=new C;gu.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var rr=class extends Qt{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ha=class extends Qt{constructor(e,t,n=Rs,s,r,o,a=an,c=an,l,h=Qr,u=1){if(h!==Qr&&h!==uo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new no(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ua=class extends Qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var fa=class i extends Et{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new C,h=new Ce;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ut(o,3)),this.setAttribute("normal",new ut(a,3)),this.setAttribute("uv",new ut(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},da=class i extends Et{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,x=[],g=n/2,p=0;v(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ut(u,3)),this.setAttribute("normal",new ut(f,3)),this.setAttribute("uv",new ut(d,2));function v(){let _=new C,S=new C,w=0,E=(t-e)/n;for(let R=0;R<=r;R++){let M=[],b=R/r,P=b*(t-e)+e;for(let F=0;F<=s;F++){let X=F/s,L=X*c+a,H=Math.sin(L),k=Math.cos(L);S.x=P*H,S.y=-b*n+g,S.z=P*k,u.push(S.x,S.y,S.z),_.set(H,E,k).normalize(),f.push(_.x,_.y,_.z),d.push(X,1-b),M.push(m++)}x.push(M)}for(let R=0;R<s;R++)for(let M=0;M<r;M++){let b=x[M][R],P=x[M+1][R],F=x[M+1][R+1],X=x[M][R+1];(e>0||M!==0)&&(h.push(b,P,X),w+=3),(t>0||M!==r-1)&&(h.push(P,F,X),w+=3)}l.addGroup(p,w,0),p+=w}function y(_){let S=m,w=new Ce,E=new C,R=0,M=_===!0?e:t,b=_===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,g*b,0),f.push(0,b,0),d.push(.5,.5),m++;let P=m;for(let F=0;F<=s;F++){let L=F/s*c+a,H=Math.cos(L),k=Math.sin(L);E.x=M*k,E.y=g*b,E.z=M*H,u.push(E.x,E.y,E.z),f.push(0,b,0),w.x=H*.5+.5,w.y=k*.5*b+.5,d.push(w.x,w.y),m++}for(let F=0;F<s;F++){let X=S+F,L=P+F;_===!0?h.push(L,L+1,X):h.push(L+1,L,X),R+=3}l.addGroup(p,R,_===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var kc=class i extends Et{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new ut(r,3)),this.setAttribute("normal",new ut(r.slice(),3)),this.setAttribute("uv",new ut(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let y=new C,_=new C,S=new C;for(let w=0;w<t.length;w+=3)d(t[w+0],y),d(t[w+1],_),d(t[w+2],S),c(y,_,S,v)}function c(v,y,_,S){let w=S+1,E=[];for(let R=0;R<=w;R++){E[R]=[];let M=v.clone().lerp(_,R/w),b=y.clone().lerp(_,R/w),P=w-R;for(let F=0;F<=P;F++)F===0&&R===w?E[R][F]=M:E[R][F]=M.clone().lerp(b,F/P)}for(let R=0;R<w;R++)for(let M=0;M<2*(w-R)-1;M++){let b=Math.floor(M/2);M%2===0?(f(E[R][b+1]),f(E[R+1][b]),f(E[R][b])):(f(E[R][b+1]),f(E[R+1][b+1]),f(E[R+1][b]))}}function l(v){let y=new C;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(v),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function h(){let v=new C;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let _=g(v)/2/Math.PI+.5,S=p(v)/Math.PI+.5;o.push(_,1-S)}m(),u()}function u(){for(let v=0;v<o.length;v+=6){let y=o[v+0],_=o[v+2],S=o[v+4],w=Math.max(y,_,S),E=Math.min(y,_,S);w>.9&&E<.1&&(y<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),S<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,y){let _=v*3;y.x=e[_+0],y.y=e[_+1],y.z=e[_+2]}function m(){let v=new C,y=new C,_=new C,S=new C,w=new Ce,E=new Ce,R=new Ce;for(let M=0,b=0;M<r.length;M+=9,b+=6){v.set(r[M+0],r[M+1],r[M+2]),y.set(r[M+3],r[M+4],r[M+5]),_.set(r[M+6],r[M+7],r[M+8]),w.set(o[b+0],o[b+1]),E.set(o[b+2],o[b+3]),R.set(o[b+4],o[b+5]),S.copy(v).add(y).add(_).divideScalar(3);let P=g(S);x(w,b+0,v,P),x(E,b+2,y,P),x(R,b+4,_,P)}}function x(v,y,_,S){S<0&&v.x===1&&(o[y]=v.x-1),_.x===0&&_.z===0&&(o[y]=S/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var ti=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Ce:new C);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new C,s=[],r=[],o=[],a=new C,c=new We;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new C)}r[0]=new C,o[0]=new C;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(ct(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(ct(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},pa=class extends ti{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Ce){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},zc=class extends pa{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function zu(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Ac=new C,ru=new zu,ou=new zu,au=new zu,$i=class extends ti{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new C){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Ac.subVectors(s[0],s[1]).add(s[0]),l=Ac);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ac.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ac),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),ru.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,m,x,g),ou.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,m,x,g),au.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(ru.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),ou.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),au.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(ru.calc(c),ou.calc(c),au.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new C().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function tp(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function jg(i,e){let t=1-i;return t*t*e}function $g(i,e){return 2*(1-i)*i*e}function Qg(i,e){return i*i*e}function Jo(i,e,t,n){return jg(i,e)+$g(i,t)+Qg(i,n)}function ex(i,e){let t=1-i;return t*t*t*e}function tx(i,e){let t=1-i;return 3*t*t*i*e}function nx(i,e){return 3*(1-i)*i*i*e}function ix(i,e){return i*i*i*e}function jo(i,e,t,n,s){return ex(i,e)+tx(i,t)+nx(i,n)+ix(i,s)}var Vc=class extends ti{constructor(e=new Ce,t=new Ce,n=new Ce,s=new Ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ce){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(jo(e,s.x,r.x,o.x,a.x),jo(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Hc=class extends ti{constructor(e=new C,t=new C,n=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new C){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(jo(e,s.x,r.x,o.x,a.x),jo(e,s.y,r.y,o.y,a.y),jo(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Gc=class extends ti{constructor(e=new Ce,t=new Ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ce){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wc=class extends ti{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xc=class extends ti{constructor(e=new Ce,t=new Ce,n=new Ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ce){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Jo(e,s.x,r.x,o.x),Jo(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ma=class extends ti{constructor(e=new C,t=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new C){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Jo(e,s.x,r.x,o.x),Jo(e,s.y,r.y,o.y),Jo(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qc=class extends ti{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ce){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(tp(a,c.x,l.x,h.x,u.x),tp(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ce().fromArray(s))}return this}},sx=Object.freeze({__proto__:null,ArcCurve:zc,CatmullRomCurve3:$i,CubicBezierCurve:Vc,CubicBezierCurve3:Hc,EllipseCurve:pa,LineCurve:Gc,LineCurve3:Wc,QuadraticBezierCurve:Xc,QuadraticBezierCurve3:ma,SplineCurve:qc});var ga=class i extends kc{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},xi=class i extends Et{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,f=t/c,d=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let v=p*f-o;for(let y=0;y<l;y++){let _=y*u-r;m.push(_,-v,0),x.push(0,0,1),g.push(y/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<a;v++){let y=v+l*p,_=v+l*(p+1),S=v+1+l*(p+1),w=v+1+l*p;d.push(y,_,w),d.push(_,S,w)}this.setIndex(d),this.setAttribute("position",new ut(m,3)),this.setAttribute("normal",new ut(x,3)),this.setAttribute("uv",new ut(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var xa=class i extends Et{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new C,f=new C,d=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let v=[],y=p/n,_=0;p===0&&o===0?_=.5/t:p===n&&c===Math.PI&&(_=-.5/t);for(let S=0;S<=t;S++){let w=S/t;u.x=-e*Math.cos(s+w*r)*Math.sin(o+y*a),u.y=e*Math.cos(o+y*a),u.z=e*Math.sin(s+w*r)*Math.sin(o+y*a),m.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(w+_,1-y),v.push(l++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){let y=h[p][v+1],_=h[p][v],S=h[p+1][v],w=h[p+1][v+1];(p!==0||o>0)&&d.push(y,_,w),(p!==n-1||c<Math.PI)&&d.push(_,S,w)}this.setIndex(d),this.setAttribute("position",new ut(m,3)),this.setAttribute("normal",new ut(x,3)),this.setAttribute("uv",new ut(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var or=class i extends Et{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new C,u=new C,f=new C;for(let d=0;d<=n;d++)for(let m=0;m<=s;m++){let x=m/s*r,g=d/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(x),u.y=(e+t*Math.cos(g))*Math.sin(x),u.z=t*Math.sin(g),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(m/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=s;m++){let x=(s+1)*d+m-1,g=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,v=(s+1)*d+m;o.push(x,g,v),o.push(g,p,v)}this.setIndex(o),this.setAttribute("position",new ut(a,3)),this.setAttribute("normal",new ut(c,3)),this.setAttribute("uv",new ut(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var ar=class i extends Et{constructor(e=new ma(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new C,c=new C,l=new Ce,h=new C,u=[],f=[],d=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new ut(u,3)),this.setAttribute("normal",new ut(f,3)),this.setAttribute("uv",new ut(d,2));function x(){for(let y=0;y<t;y++)g(y);g(r===!1?t:0),v(),p()}function g(y){h=e.getPointAt(y/t,h);let _=o.normals[y],S=o.binormals[y];for(let w=0;w<=s;w++){let E=w/s*Math.PI*2,R=Math.sin(E),M=-Math.cos(E);c.x=M*_.x+R*S.x,c.y=M*_.y+R*S.y,c.z=M*_.z+R*S.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=t;y++)for(let _=1;_<=s;_++){let S=(s+1)*(y-1)+(_-1),w=(s+1)*y+(_-1),E=(s+1)*y+_,R=(s+1)*(y-1)+_;m.push(S,w,R),m.push(w,E,R)}}function v(){for(let y=0;y<=t;y++)for(let _=0;_<=s;_++)l.x=y/t,l.y=_/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new sx[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Yt=class extends xn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yl,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},In=class extends Yt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ce(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ct(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var _a=class extends xn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yl,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=ll,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Yc=class extends xn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Kc=class extends xn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ec(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function rx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ox(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function np(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function $p(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Qi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Zc=class extends Qi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fu,endingEnd:fu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case du:r=e,a=2*t-n;break;case pu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case du:o=e,c=2*n-t;break;case pu:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(s-t),x=m*m,g=x*m,p=-f*g+2*f*x-f*m,v=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,y=(-1-d)*g+(1.5+d)*x+.5*m,_=d*g-d*x;for(let S=0;S!==a;++S)r[S]=p*o[h+S]+v*o[l+S]+y*o[c+S]+_*o[u+S];return r}},Jc=class extends Qi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},jc=class extends Qi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Pn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ec(t,this.TimeBufferType),this.values=Ec(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ec(e.times,Array),values:Ec(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new jc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Jc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Zc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ks:t=this.InterpolantFactoryMethodDiscrete;break;case Zs:t=this.InterpolantFactoryMethodLinear;break;case Rc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ks;case this.InterpolantFactoryMethodLinear:return Zs;case this.InterpolantFactoryMethodSmooth:return Rc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&rx(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Rc,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let x=t[u+m];if(x!==t[f+m]||x!==t[d+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Pn.prototype.ValueTypeName="";Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=Zs;var es=class extends Pn{constructor(e,t,n){super(e,t,n)}};es.prototype.ValueTypeName="bool";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=Ks;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var ya=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}};ya.prototype.ValueTypeName="color";var Ii=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}};Ii.prototype.ValueTypeName="number";var $c=class extends Qi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)gn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Pi=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new $c(this.times,this.values,this.getValueSize(),e)}};Pi.prototype.ValueTypeName="quaternion";Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var ts=class extends Pn{constructor(e,t,n){super(e,t,n)}};ts.prototype.ValueTypeName="string";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=Ks;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Li=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}};Li.prototype.ValueTypeName="vector";var va=class{constructor(e="",t=-1,n=[],s=Op){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=gi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(cx(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Pn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=ox(c);c=np(c,1,h),l=np(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Ii(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,m,x){if(d.length!==0){let g=[],p=[];$p(d,g,p,m),g.length!==0&&x.push(new u(f,g,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let x=0;x<f[m].morphTargets.length;x++)d[f[m].morphTargets[x]]=-1;for(let x in d){let g=[],p=[];for(let v=0;v!==f[m].morphTargets.length;++v){let y=f[m];g.push(y.time),p.push(y.morphTarget===x?1:0)}s.push(new Ii(".morphTargetInfluence["+x+"]",g,p))}c=d.length*o}else{let d=".bones["+t[u].name+"]";n(Li,d+".position",f,"pos",s),n(Pi,d+".quaternion",f,"rot",s),n(Li,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function ax(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ii;case"vector":case"vector2":case"vector3":case"vector4":return Li;case"color":return ya;case"quaternion":return Pi;case"bool":case"boolean":return es;case"string":return ts}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function cx(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=ax(i.type);if(i.times===void 0){let t=[],n=[];$p(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var Ei={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Qc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],m=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Qp=new Qc,Di=class{constructor(e){this.manager=e!==void 0?e:Qp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Di.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ki={},xu=class extends Error{constructor(e,t){super(e),this.response=t}},ao=class extends Di{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ei.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ki[e]!==void 0){Ki[e].push({onLoad:t,onProgress:n,onError:s});return}Ki[e]=[],Ki[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Ki[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0,x=0,g=new ReadableStream({start(p){v();function v(){u.read().then(({done:y,value:_})=>{if(y)p.close();else{x+=_.byteLength;let S=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:d});for(let w=0,E=h.length;w<E;w++){let R=h[w];R.onProgress&&R.onProgress(S)}p.enqueue(_),v()}},y=>{p.error(y)})}}});return new Response(g)}else throw new xu(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(m=>d.decode(m))}}}).then(l=>{Ei.add(`file:${e}`,l);let h=Ki[e];delete Ki[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=Ki[e];if(h===void 0)throw this.manager.itemError(e),l;delete Ki[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Jr=new WeakMap,el=class extends Di{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ei.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Jr.get(o);u===void 0&&(u=[],Jr.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=eo("img");function c(){h(),t&&t(this);let u=Jr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Jr.delete(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),Ei.remove(`image:${e}`);let f=Jr.get(this)||[];for(let d=0;d<f.length;d++){let m=f[d];m.onError&&m.onError(u)}Jr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ei.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Ma=class extends Di{constructor(e){super(e)}load(e,t,n,s){let r=new Qt,o=new el(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},cr=class extends wt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ba=class extends cr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},cu=new We,ip=new C,sp=new C,Sa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ce(512,512),this.mapType=Hn,this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ws,this._frameExtents=new Ce(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;ip.setFromMatrixPosition(e.matrixWorld),t.position.copy(ip),sp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(sp),t.updateMatrixWorld(),cu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(cu,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(cu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},_u=class extends Sa{constructor(){super(new Bt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Js*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},lr=class extends cr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new _u}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},rp=new We,Yo=new C,lu=new C,yu=class extends Sa{constructor(){super(new Bt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ce(4,2),this._viewportCount=6,this._viewports=[new dt(2,1,1,1),new dt(0,1,1,1),new dt(3,1,1,1),new dt(1,1,1,1),new dt(3,0,1,1),new dt(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Yo.setFromMatrixPosition(e.matrixWorld),n.position.copy(Yo),lu.copy(n.position),lu.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(lu),n.updateMatrixWorld(),s.makeTranslation(-Yo.x,-Yo.y,-Yo.z),rp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rp,n.coordinateSystem,n.reversedDepth)}},_i=class extends cr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new yu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},hr=class extends ia{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},vu=class extends Sa{constructor(){super(new hr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Es=class extends cr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.shadow=new vu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ns=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Ta=class extends Et{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var hu=new WeakMap,wa=class extends Di{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ei.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(hu.has(o)===!0)s&&s(hu.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Ei.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),hu.set(c,l),Ei.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ei.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var tl=class extends Bt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Vu="\\[\\]\\.:\\/",lx=new RegExp("["+Vu+"]","g"),Hu="[^"+Vu+"]",hx="[^"+Vu.replace("\\.","")+"]",ux=/((?:WC+[\/:])*)/.source.replace("WC",Hu),fx=/(WCOD+)?/.source.replace("WCOD",hx),dx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hu),px=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hu),mx=new RegExp("^"+ux+fx+dx+px+"$"),gx=["material","materials","bones","map"],Mu=class{constructor(e,t,n){let s=n||Pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Pt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(lx,"")}static parseTrackName(e){let t=mx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);gx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pt.Composite=Mu;Pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pt.prototype.GetterByBindingType=[Pt.prototype._getValue_direct,Pt.prototype._getValue_array,Pt.prototype._getValue_arrayElement,Pt.prototype._getValue_toArray];Pt.prototype.SetterByBindingTypeAndVersioning=[[Pt.prototype._setValue_direct,Pt.prototype._setValue_direct_setNeedsUpdate,Pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_array,Pt.prototype._setValue_array_setNeedsUpdate,Pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_arrayElement,Pt.prototype._setValue_arrayElement_setNeedsUpdate,Pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_fromArray,Pt.prototype._setValue_fromArray_setNeedsUpdate,Pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var QM=new Float32Array(1);function Gu(i,e,t,n){let s=xx(n);switch(t){case Pu:return i*e;case fo:return i*e/s.components*s.byteLength;case gl:return i*e/s.components*s.byteLength;case Du:return i*e*2/s.components*s.byteLength;case xl:return i*e*2/s.components*s.byteLength;case Lu:return i*e*3/s.components*s.byteLength;case Gn:return i*e*4/s.components*s.byteLength;case _l:return i*e*4/s.components*s.byteLength;case Ea:case Ra:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ca:case Ia:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case vl:case bl:return Math.max(i,16)*Math.max(e,8)/4;case yl:case Ml:return Math.max(i,8)*Math.max(e,8)/2;case Sl:case Tl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case wl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Al:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case El:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Rl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Cl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Il:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Pl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ll:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Dl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Nl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Bl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case kl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case zl:case Vl:case Hl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Gl:case Wl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Xl:case ql:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function xx(i){switch(i){case Hn:case Eu:return{byteLength:1,components:1};case lo:case Ru:case Cs:return{byteLength:2,components:1};case pl:case ml:return{byteLength:2,components:4};case Rs:case dl:case ni:return{byteLength:4,components:1};case Cu:case Iu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Sm(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function yx(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],x=u[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let x=u[d];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var vx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mx=`#ifdef USE_ALPHAHASH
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
#endif`,bx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ax=`#ifdef USE_AOMAP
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
#endif`,Ex=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rx=`#ifdef USE_BATCHING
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
#endif`,Cx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ix=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Px=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dx=`#ifdef USE_IRIDESCENCE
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
#endif`,Nx=`#ifdef USE_BUMPMAP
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
#endif`,Ux=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ox=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,zx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Vx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Hx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Gx=`#define PI 3.141592653589793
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
} // validated`,Wx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Xx=`vec3 transformedNormal = objectNormal;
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
#endif`,qx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Kx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jx="gl_FragColor = linearToOutputTexel( gl_FragColor );",jx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$x=`#ifdef USE_ENVMAP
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
#endif`,Qx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,e1=`#ifdef USE_ENVMAP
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
#endif`,t1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,n1=`#ifdef USE_ENVMAP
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
#endif`,i1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,s1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,r1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,o1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,a1=`#ifdef USE_GRADIENTMAP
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
}`,c1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,l1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,h1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,u1=`uniform bool receiveShadow;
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
#endif`,f1=`#ifdef USE_ENVMAP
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
#endif`,d1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,p1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,m1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,g1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,x1=`PhysicalMaterial material;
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
#endif`,_1=`struct PhysicalMaterial {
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
}`,y1=`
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
#endif`,v1=`#if defined( RE_IndirectDiffuse )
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
#endif`,M1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,b1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,S1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,T1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,A1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,E1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,R1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,C1=`#if defined( USE_POINTS_UV )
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
#endif`,I1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,P1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,L1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,D1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,N1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U1=`#ifdef USE_MORPHTARGETS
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
#endif`,F1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,B1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,k1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,H1=`#ifdef USE_NORMALMAP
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
#endif`,G1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,W1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,X1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,q1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Y1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,K1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Z1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,J1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,j1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Q1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,e_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,t_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,n_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,i_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,s_=`float getShadowMask() {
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
}`,r_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,o_=`#ifdef USE_SKINNING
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
#endif`,a_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,c_=`#ifdef USE_SKINNING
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
#endif`,l_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,h_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,u_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,f_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,d_=`#ifdef USE_TRANSMISSION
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
#endif`,p_=`#ifdef USE_TRANSMISSION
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
#endif`,m_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,__=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,y_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,v_=`uniform sampler2D t2D;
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
}`,M_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,b_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,S_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w_=`#include <common>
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
}`,A_=`#if DEPTH_PACKING == 3200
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
}`,E_=`#define DISTANCE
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
}`,R_=`#define DISTANCE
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
}`,C_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,I_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P_=`uniform float scale;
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
}`,L_=`uniform vec3 diffuse;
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
}`,D_=`#include <common>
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
}`,N_=`uniform vec3 diffuse;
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
}`,U_=`#define LAMBERT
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
}`,F_=`#define LAMBERT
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
}`,O_=`#define MATCAP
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
}`,B_=`#define MATCAP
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
}`,k_=`#define NORMAL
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
}`,z_=`#define NORMAL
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
}`,V_=`#define PHONG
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
}`,H_=`#define PHONG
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
}`,G_=`#define STANDARD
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
}`,W_=`#define STANDARD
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
}`,X_=`#define TOON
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
}`,q_=`#define TOON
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
}`,Y_=`uniform float size;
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
}`,K_=`uniform vec3 diffuse;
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
}`,Z_=`#include <common>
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
}`,J_=`uniform vec3 color;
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
}`,j_=`uniform float rotation;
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
}`,$_=`uniform vec3 diffuse;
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
}`,at={alphahash_fragment:vx,alphahash_pars_fragment:Mx,alphamap_fragment:bx,alphamap_pars_fragment:Sx,alphatest_fragment:Tx,alphatest_pars_fragment:wx,aomap_fragment:Ax,aomap_pars_fragment:Ex,batching_pars_vertex:Rx,batching_vertex:Cx,begin_vertex:Ix,beginnormal_vertex:Px,bsdfs:Lx,iridescence_fragment:Dx,bumpmap_pars_fragment:Nx,clipping_planes_fragment:Ux,clipping_planes_pars_fragment:Fx,clipping_planes_pars_vertex:Ox,clipping_planes_vertex:Bx,color_fragment:kx,color_pars_fragment:zx,color_pars_vertex:Vx,color_vertex:Hx,common:Gx,cube_uv_reflection_fragment:Wx,defaultnormal_vertex:Xx,displacementmap_pars_vertex:qx,displacementmap_vertex:Yx,emissivemap_fragment:Kx,emissivemap_pars_fragment:Zx,colorspace_fragment:Jx,colorspace_pars_fragment:jx,envmap_fragment:$x,envmap_common_pars_fragment:Qx,envmap_pars_fragment:e1,envmap_pars_vertex:t1,envmap_physical_pars_fragment:f1,envmap_vertex:n1,fog_vertex:i1,fog_pars_vertex:s1,fog_fragment:r1,fog_pars_fragment:o1,gradientmap_pars_fragment:a1,lightmap_pars_fragment:c1,lights_lambert_fragment:l1,lights_lambert_pars_fragment:h1,lights_pars_begin:u1,lights_toon_fragment:d1,lights_toon_pars_fragment:p1,lights_phong_fragment:m1,lights_phong_pars_fragment:g1,lights_physical_fragment:x1,lights_physical_pars_fragment:_1,lights_fragment_begin:y1,lights_fragment_maps:v1,lights_fragment_end:M1,logdepthbuf_fragment:b1,logdepthbuf_pars_fragment:S1,logdepthbuf_pars_vertex:T1,logdepthbuf_vertex:w1,map_fragment:A1,map_pars_fragment:E1,map_particle_fragment:R1,map_particle_pars_fragment:C1,metalnessmap_fragment:I1,metalnessmap_pars_fragment:P1,morphinstance_vertex:L1,morphcolor_vertex:D1,morphnormal_vertex:N1,morphtarget_pars_vertex:U1,morphtarget_vertex:F1,normal_fragment_begin:O1,normal_fragment_maps:B1,normal_pars_fragment:k1,normal_pars_vertex:z1,normal_vertex:V1,normalmap_pars_fragment:H1,clearcoat_normal_fragment_begin:G1,clearcoat_normal_fragment_maps:W1,clearcoat_pars_fragment:X1,iridescence_pars_fragment:q1,opaque_fragment:Y1,packing:K1,premultiplied_alpha_fragment:Z1,project_vertex:J1,dithering_fragment:j1,dithering_pars_fragment:$1,roughnessmap_fragment:Q1,roughnessmap_pars_fragment:e_,shadowmap_pars_fragment:t_,shadowmap_pars_vertex:n_,shadowmap_vertex:i_,shadowmask_pars_fragment:s_,skinbase_vertex:r_,skinning_pars_vertex:o_,skinning_vertex:a_,skinnormal_vertex:c_,specularmap_fragment:l_,specularmap_pars_fragment:h_,tonemapping_fragment:u_,tonemapping_pars_fragment:f_,transmission_fragment:d_,transmission_pars_fragment:p_,uv_pars_fragment:m_,uv_pars_vertex:g_,uv_vertex:x_,worldpos_vertex:__,background_vert:y_,background_frag:v_,backgroundCube_vert:M_,backgroundCube_frag:b_,cube_vert:S_,cube_frag:T_,depth_vert:w_,depth_frag:A_,distanceRGBA_vert:E_,distanceRGBA_frag:R_,equirect_vert:C_,equirect_frag:I_,linedashed_vert:P_,linedashed_frag:L_,meshbasic_vert:D_,meshbasic_frag:N_,meshlambert_vert:U_,meshlambert_frag:F_,meshmatcap_vert:O_,meshmatcap_frag:B_,meshnormal_vert:k_,meshnormal_frag:z_,meshphong_vert:V_,meshphong_frag:H_,meshphysical_vert:G_,meshphysical_frag:W_,meshtoon_vert:X_,meshtoon_frag:q_,points_vert:Y_,points_frag:K_,shadow_vert:Z_,shadow_frag:J_,sprite_vert:j_,sprite_frag:$_},Me={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new Ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},Ui={basic:{uniforms:_n([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:_n([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Ue(0)}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:_n([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:_n([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:_n([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new Ue(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:_n([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:_n([Me.points,Me.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:_n([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:_n([Me.common,Me.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:_n([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:_n([Me.sprite,Me.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distanceRGBA:{uniforms:_n([Me.common,Me.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distanceRGBA_vert,fragmentShader:at.distanceRGBA_frag},shadow:{uniforms:_n([Me.lights,Me.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};Ui.physical={uniforms:_n([Ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};var Zl={r:0,b:0,g:0},mr=new Qn,Q_=new We;function ey(i,e,t,n,s,r,o){let a=new Ue(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function m(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?t:e).get(_)),_}function x(y){let _=!1,S=m(y);S===null?p(a,c):S&&S.isColor&&(p(S,1),_=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(y,_){let S=m(_);S&&(S.isCubeTexture||S.mapping===Aa)?(h===void 0&&(h=new lt(new ei(1,1,1),new hn({name:"BackgroundCubeMaterial",uniforms:pr(Ui.backgroundCube.uniforms),vertexShader:Ui.backgroundCube.vertexShader,fragmentShader:Ui.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),mr.copy(_.backgroundRotation),mr.x*=-1,mr.y*=-1,mr.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(mr.y*=-1,mr.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Q_.makeRotationFromEuler(mr)),h.material.toneMapped=gt.getTransfer(S.colorSpace)!==Tt,(u!==S||f!==S.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=S,f=S.version,d=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new lt(new xi(2,2),new hn({name:"BackgroundMaterial",uniforms:pr(Ui.background.uniforms),vertexShader:Ui.background.vertexShader,fragmentShader:Ui.background.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=gt.getTransfer(S.colorSpace)!==Tt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||f!==S.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=S,f=S.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,_){y.getRGB(Zl,ku(i)),n.buffers.color.setClear(Zl.r,Zl.g,Zl.b,_,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:x,addToRenderList:g,dispose:v}}function ty(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(b,P,F,X,L){let H=!1,k=u(X,F,P);r!==k&&(r=k,l(r.object)),H=d(b,X,F,L),H&&m(b,X,F,L),L!==null&&e.update(L,i.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,_(b,P,F,X),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,P,F){let X=F.wireframe===!0,L=n[b.id];L===void 0&&(L={},n[b.id]=L);let H=L[P.id];H===void 0&&(H={},L[P.id]=H);let k=H[X];return k===void 0&&(k=f(c()),H[X]=k),k}function f(b){let P=[],F=[],X=[];for(let L=0;L<t;L++)P[L]=0,F[L]=0,X[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:F,attributeDivisors:X,object:b,attributes:{},index:null}}function d(b,P,F,X){let L=r.attributes,H=P.attributes,k=0,Y=F.getAttributes();for(let O in Y)if(Y[O].location>=0){let j=L[O],he=H[O];if(he===void 0&&(O==="instanceMatrix"&&b.instanceMatrix&&(he=b.instanceMatrix),O==="instanceColor"&&b.instanceColor&&(he=b.instanceColor)),j===void 0||j.attribute!==he||he&&j.data!==he.data)return!0;k++}return r.attributesNum!==k||r.index!==X}function m(b,P,F,X){let L={},H=P.attributes,k=0,Y=F.getAttributes();for(let O in Y)if(Y[O].location>=0){let j=H[O];j===void 0&&(O==="instanceMatrix"&&b.instanceMatrix&&(j=b.instanceMatrix),O==="instanceColor"&&b.instanceColor&&(j=b.instanceColor));let he={};he.attribute=j,j&&j.data&&(he.data=j.data),L[O]=he,k++}r.attributes=L,r.attributesNum=k,r.index=X}function x(){let b=r.newAttributes;for(let P=0,F=b.length;P<F;P++)b[P]=0}function g(b){p(b,0)}function p(b,P){let F=r.newAttributes,X=r.enabledAttributes,L=r.attributeDivisors;F[b]=1,X[b]===0&&(i.enableVertexAttribArray(b),X[b]=1),L[b]!==P&&(i.vertexAttribDivisor(b,P),L[b]=P)}function v(){let b=r.newAttributes,P=r.enabledAttributes;for(let F=0,X=P.length;F<X;F++)P[F]!==b[F]&&(i.disableVertexAttribArray(F),P[F]=0)}function y(b,P,F,X,L,H,k){k===!0?i.vertexAttribIPointer(b,P,F,L,H):i.vertexAttribPointer(b,P,F,X,L,H)}function _(b,P,F,X){x();let L=X.attributes,H=F.getAttributes(),k=P.defaultAttributeValues;for(let Y in H){let O=H[Y];if(O.location>=0){let Q=L[Y];if(Q===void 0&&(Y==="instanceMatrix"&&b.instanceMatrix&&(Q=b.instanceMatrix),Y==="instanceColor"&&b.instanceColor&&(Q=b.instanceColor)),Q!==void 0){let j=Q.normalized,he=Q.itemSize,le=e.get(Q);if(le===void 0)continue;let Pe=le.buffer,nt=le.type,Be=le.bytesPerElement,$=nt===i.INT||nt===i.UNSIGNED_INT||Q.gpuType===dl;if(Q.isInterleavedBufferAttribute){let re=Q.data,Ie=re.stride,Ve=Q.offset;if(re.isInstancedInterleavedBuffer){for(let se=0;se<O.locationSize;se++)p(O.location+se,re.meshPerAttribute);b.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let se=0;se<O.locationSize;se++)g(O.location+se);i.bindBuffer(i.ARRAY_BUFFER,Pe);for(let se=0;se<O.locationSize;se++)y(O.location+se,he/O.locationSize,nt,j,Ie*Be,(Ve+he/O.locationSize*se)*Be,$)}else{if(Q.isInstancedBufferAttribute){for(let re=0;re<O.locationSize;re++)p(O.location+re,Q.meshPerAttribute);b.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let re=0;re<O.locationSize;re++)g(O.location+re);i.bindBuffer(i.ARRAY_BUFFER,Pe);for(let re=0;re<O.locationSize;re++)y(O.location+re,he/O.locationSize,nt,j,he*Be,he/O.locationSize*re*Be,$)}}else if(k!==void 0){let j=k[Y];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(O.location,j);break;case 3:i.vertexAttrib3fv(O.location,j);break;case 4:i.vertexAttrib4fv(O.location,j);break;default:i.vertexAttrib1fv(O.location,j)}}}}v()}function S(){R();for(let b in n){let P=n[b];for(let F in P){let X=P[F];for(let L in X)h(X[L].object),delete X[L];delete P[F]}delete n[b]}}function w(b){if(n[b.id]===void 0)return;let P=n[b.id];for(let F in P){let X=P[F];for(let L in X)h(X[L].object),delete X[L];delete P[F]}delete n[b.id]}function E(b){for(let P in n){let F=n[P];if(F[b.id]===void 0)continue;let X=F[b.id];for(let L in X)h(X[L].object),delete X[L];delete F[b.id]}}function R(){M(),o=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:M,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function ny(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];t.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)o(l[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*f[x];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function iy(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==Gn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let R=E===Cs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==Hn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==ni&&!R)}function c(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=m>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:S,maxSamples:w}}function sy(i){let e=this,t=null,n=0,s=!1,r=!1,o=new $n,a=new st,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{let v=r?0:n,y=v*4,_=p.clippingState||null;c.value=_,_=h(m,f,y,d);for(let S=0;S!==y;++S)_[S]=t[S];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=d+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,_=d;y!==x;++y,_+=4)o.copy(u[y]).applyMatrix4(v,a),o.normal.toArray(g,_),g[_+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function ry(i){let e=new WeakMap;function t(o,a){return a===hl?o.mapping=ur:a===ul&&(o.mapping=fr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===hl||a===ul)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Fc(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var xo=4,em=[.125,.215,.35,.446,.526,.582],_r=20,Wu=new hr,tm=new Ue,Xu=null,qu=0,Yu=0,Ku=!1,xr=(1+Math.sqrt(5))/2,go=1/xr,nm=[new C(-xr,go,0),new C(xr,go,0),new C(-go,0,xr),new C(go,0,xr),new C(0,xr,-go),new C(0,xr,go),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)],oy=new C,yo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=oy}=r;Xu=this._renderer.getRenderTarget(),qu=this._renderer.getActiveCubeFace(),Yu=this._renderer.getActiveMipmapLevel(),Ku=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Xu,qu,Yu),this._renderer.xr.enabled=Ku,e.scissorTest=!1,Jl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ur||e.mapping===fr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Xu=this._renderer.getRenderTarget(),qu=this._renderer.getActiveCubeFace(),Yu=this._renderer.getActiveMipmapLevel(),Ku=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:cn,minFilter:cn,generateMipmaps:!1,type:Cs,format:Gn,colorSpace:ln,depthBuffer:!1},s=im(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=im(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ay(r)),this._blurMaterial=cy(r,e,t)}return s}_compileMaterial(e){let t=new lt(this._lodPlanes[0],e);this._renderer.compile(t,Wu)}_sceneToCubeUV(e,t,n,s,r){let c=new Bt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(tm),u.toneMapping=ss,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new Dt({name:"PMREM.Background",side:un,depthWrite:!1,depthTest:!1}),g=new lt(new ei,x),p=!1,v=e.background;v?v.isColor&&(x.color.copy(v),e.background=null,p=!0):(x.color.copy(tm),p=!0);for(let y=0;y<6;y++){let _=y%3;_===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[y],r.y,r.z)):_===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[y]));let S=this._cubeSize;Jl(s,_*S,y>2?S:0,S,S),u.setRenderTarget(s),p&&u.render(g,c),u.render(e,c)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ur||e.mapping===fr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=rm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=sm());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new lt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Jl(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Wu)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=nm[(s-r-1)%nm.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new lt(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*_r-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):_r;g>_r&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${_r}`);let p=[],v=0;for(let E=0;E<_r;++E){let R=E/x,M=Math.exp(-R*R/2);p.push(M),E===0?v+=M:E<g&&(v+=2*M)}for(let E=0;E<p.length;E++)p[E]=p[E]/v;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=m,f.mipInt.value=y-n;let _=this._sizeLods[s],S=3*_*(s>y-xo?s-y+xo:0),w=4*(this._cubeSize-_);Jl(t,S,w,3*_,2*_),c.setRenderTarget(t),c.render(u,Wu)}};function ay(i){let e=[],t=[],n=[],s=i,r=i-xo+1+em.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-xo?c=em[o-i+xo-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,x=3,g=2,p=1,v=new Float32Array(x*m*d),y=new Float32Array(g*m*d),_=new Float32Array(p*m*d);for(let w=0;w<d;w++){let E=w%3*2/3-1,R=w>2?0:-1,M=[E,R,0,E+2/3,R,0,E+2/3,R+1,0,E,R,0,E+2/3,R+1,0,E,R+1,0];v.set(M,x*m*w),y.set(f,g*m*w);let b=[w,w,w,w,w,w];_.set(b,p*m*w)}let S=new Et;S.setAttribute("position",new bt(v,x)),S.setAttribute("uv",new bt(y,g)),S.setAttribute("faceIndex",new bt(_,p)),e.push(S),s>xo&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function im(i,e,t){let n=new Rn(i,e,t);return n.texture.mapping=Aa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Jl(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function cy(i,e,t){let n=new Float32Array(_r),s=new C(0,1,0);return new hn({name:"SphericalGaussianBlur",defines:{n:_r,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:rf(),fragmentShader:`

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
		`,blending:is,depthTest:!1,depthWrite:!1})}function sm(){return new hn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:rf(),fragmentShader:`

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
		`,blending:is,depthTest:!1,depthWrite:!1})}function rm(){return new hn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:rf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:is,depthTest:!1,depthWrite:!1})}function rf(){return`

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
	`}function ly(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===hl||c===ul,h=c===ur||c===fr;if(l||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new yo(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new yo(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function hy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&to("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function uy(i,e,t,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,m=u.attributes.position,x=0;if(d!==null){let v=d.array;x=d.version;for(let y=0,_=v.length;y<_;y+=3){let S=v[y+0],w=v[y+1],E=v[y+2];f.push(S,w,w,E,E,S)}}else if(m!==void 0){let v=m.array;x=m.version;for(let y=0,_=v.length/3-1;y<_;y+=3){let S=y+0,w=y+1,E=y+2;f.push(S,w,w,E,E,S)}}else return;let g=new(Bu(f)?na:$s)(f,1);g.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function fy(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function l(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,f*o,m),t.update(d,n,m))}function h(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,n,1)}function u(f,d,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,m);let p=0;for(let v=0;v<m;v++)p+=d[v]*x[v];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function dy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function py(i,e,t){let n=new WeakMap,s=new dt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let M=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;d===!0&&(y=1),m===!0&&(y=2),x===!0&&(y=3);let _=a.attributes.position.count*y,S=1;_>e.maxTextureSize&&(S=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let w=new Float32Array(_*S*4*u),E=new ea(w,_,S,u);E.type=ni,E.needsUpdate=!0;let R=y*4;for(let b=0;b<u;b++){let P=g[b],F=p[b],X=v[b],L=_*S*4*b;for(let H=0;H<P.count;H++){let k=H*R;d===!0&&(s.fromBufferAttribute(P,H),w[L+k+0]=s.x,w[L+k+1]=s.y,w[L+k+2]=s.z,w[L+k+3]=0),m===!0&&(s.fromBufferAttribute(F,H),w[L+k+4]=s.x,w[L+k+5]=s.y,w[L+k+6]=s.z,w[L+k+7]=0),x===!0&&(s.fromBufferAttribute(X,H),w[L+k+8]=s.x,w[L+k+9]=s.y,w[L+k+10]=s.z,w[L+k+11]=X.itemSize===4?s.w:1)}}f={count:u,texture:E,size:new Ce(_,S)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let m=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function my(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Tm=new Qt,om=new ha(1,1),wm=new ea,Am=new Nc,Em=new sa,am=[],cm=[],lm=new Float32Array(16),hm=new Float32Array(9),um=new Float32Array(4);function vo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=am[s];if(r===void 0&&(r=new Float32Array(s),am[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function en(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function tn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ql(i,e){let t=cm[e];t===void 0&&(t=new Int32Array(e),cm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function gy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function xy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2fv(this.addr,e),tn(t,e)}}function _y(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(en(t,e))return;i.uniform3fv(this.addr,e),tn(t,e)}}function yy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4fv(this.addr,e),tn(t,e)}}function vy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;um.set(n),i.uniformMatrix2fv(this.addr,!1,um),tn(t,n)}}function My(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;hm.set(n),i.uniformMatrix3fv(this.addr,!1,hm),tn(t,n)}}function by(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;lm.set(n),i.uniformMatrix4fv(this.addr,!1,lm),tn(t,n)}}function Sy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ty(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2iv(this.addr,e),tn(t,e)}}function wy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;i.uniform3iv(this.addr,e),tn(t,e)}}function Ay(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4iv(this.addr,e),tn(t,e)}}function Ey(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Ry(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2uiv(this.addr,e),tn(t,e)}}function Cy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;i.uniform3uiv(this.addr,e),tn(t,e)}}function Iy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4uiv(this.addr,e),tn(t,e)}}function Py(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(om.compareFunction=Uu,r=om):r=Tm,t.setTexture2D(e||r,s)}function Ly(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Am,s)}function Dy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Em,s)}function Ny(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||wm,s)}function Uy(i){switch(i){case 5126:return gy;case 35664:return xy;case 35665:return _y;case 35666:return yy;case 35674:return vy;case 35675:return My;case 35676:return by;case 5124:case 35670:return Sy;case 35667:case 35671:return Ty;case 35668:case 35672:return wy;case 35669:case 35673:return Ay;case 5125:return Ey;case 36294:return Ry;case 36295:return Cy;case 36296:return Iy;case 35678:case 36198:case 36298:case 36306:case 35682:return Py;case 35679:case 36299:case 36307:return Ly;case 35680:case 36300:case 36308:case 36293:return Dy;case 36289:case 36303:case 36311:case 36292:return Ny}}function Fy(i,e){i.uniform1fv(this.addr,e)}function Oy(i,e){let t=vo(e,this.size,2);i.uniform2fv(this.addr,t)}function By(i,e){let t=vo(e,this.size,3);i.uniform3fv(this.addr,t)}function ky(i,e){let t=vo(e,this.size,4);i.uniform4fv(this.addr,t)}function zy(i,e){let t=vo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Vy(i,e){let t=vo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Hy(i,e){let t=vo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Gy(i,e){i.uniform1iv(this.addr,e)}function Wy(i,e){i.uniform2iv(this.addr,e)}function Xy(i,e){i.uniform3iv(this.addr,e)}function qy(i,e){i.uniform4iv(this.addr,e)}function Yy(i,e){i.uniform1uiv(this.addr,e)}function Ky(i,e){i.uniform2uiv(this.addr,e)}function Zy(i,e){i.uniform3uiv(this.addr,e)}function Jy(i,e){i.uniform4uiv(this.addr,e)}function jy(i,e,t){let n=this.cache,s=e.length,r=Ql(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Tm,r[o])}function $y(i,e,t){let n=this.cache,s=e.length,r=Ql(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Am,r[o])}function Qy(i,e,t){let n=this.cache,s=e.length,r=Ql(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Em,r[o])}function ev(i,e,t){let n=this.cache,s=e.length,r=Ql(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||wm,r[o])}function tv(i){switch(i){case 5126:return Fy;case 35664:return Oy;case 35665:return By;case 35666:return ky;case 35674:return zy;case 35675:return Vy;case 35676:return Hy;case 5124:case 35670:return Gy;case 35667:case 35671:return Wy;case 35668:case 35672:return Xy;case 35669:case 35673:return qy;case 5125:return Yy;case 36294:return Ky;case 36295:return Zy;case 36296:return Jy;case 35678:case 36198:case 36298:case 36306:case 35682:return jy;case 35679:case 36299:case 36307:return $y;case 35680:case 36300:case 36308:case 36293:return Qy;case 36289:case 36303:case 36311:case 36292:return ev}}var Ju=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Uy(t.type)}},ju=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=tv(t.type)}},$u=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Zu=/(\w+)(\])?(\[|\.)?/g;function fm(i,e){i.seq.push(e),i.map[e.id]=e}function nv(i,e,t){let n=i.name,s=n.length;for(Zu.lastIndex=0;;){let r=Zu.exec(n),o=Zu.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){fm(t,l===void 0?new Ju(a,i,e):new ju(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new $u(a),fm(t,u)),t=u}}}var _o=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);nv(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function dm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var iv=37297,sv=0;function rv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var pm=new st;function ov(i){gt._getMatrix(pm,gt.workingColorSpace,i);let e=`mat3( ${pm.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(i)){case $o:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function mm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+rv(i.getShaderSource(e),a)}else return r}function av(i,e){let t=ov(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function cv(i,e){let t;switch(e){case Cp:t="Linear";break;case Ip:t="Reinhard";break;case Pp:t="Cineon";break;case Lp:t="ACESFilmic";break;case Np:t="AgX";break;case Up:t="Neutral";break;case Dp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var jl=new C;function lv(){gt.getLuminanceCoefficients(jl);let i=jl.x.toFixed(4),e=jl.y.toFixed(4),t=jl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Da).join(`
`)}function uv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function fv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Da(i){return i!==""}function gm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function xm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var dv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qu(i){return i.replace(dv,mv)}var pv=new Map;function mv(i,e){let t=at[e];if(t===void 0){let n=pv.get(e);if(n!==void 0)t=at[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Qu(t)}var gv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _m(i){return i.replace(gv,xv)}function xv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ym(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function _v(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Su?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===cp?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ni&&(e="SHADOWMAP_TYPE_VSM"),e}function yv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ur:case fr:e="ENVMAP_TYPE_CUBE";break;case Aa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function vv(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case fr:e="ENVMAP_MODE_REFRACTION";break}return e}function Mv(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ll:e="ENVMAP_BLENDING_MULTIPLY";break;case Ep:e="ENVMAP_BLENDING_MIX";break;case Rp:e="ENVMAP_BLENDING_ADD";break}return e}function bv(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Sv(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=_v(t),l=yv(t),h=vv(t),u=Mv(t),f=bv(t),d=hv(t),m=uv(r),x=s.createProgram(),g,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Da).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Da).join(`
`),p.length>0&&(p+=`
`)):(g=[ym(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Da).join(`
`),p=[ym(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ss?"#define TONE_MAPPING":"",t.toneMapping!==ss?at.tonemapping_pars_fragment:"",t.toneMapping!==ss?cv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,av("linearToOutputTexel",t.outputColorSpace),lv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Da).join(`
`)),o=Qu(o),o=gm(o,t),o=xm(o,t),a=Qu(a),a=gm(a,t),a=xm(a,t),o=_m(o),a=_m(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Fu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Fu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=v+g+o,_=v+p+a,S=dm(s,s.VERTEX_SHADER,y),w=dm(s,s.FRAGMENT_SHADER,_);s.attachShader(x,S),s.attachShader(x,w),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(P){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(x)||"",X=s.getShaderInfoLog(S)||"",L=s.getShaderInfoLog(w)||"",H=F.trim(),k=X.trim(),Y=L.trim(),O=!0,Q=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,S,w);else{let j=mm(s,S,"vertex"),he=mm(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+H+`
`+j+`
`+he)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(k===""||Y==="")&&(Q=!1);Q&&(P.diagnostics={runnable:O,programLog:H,vertexShader:{log:k,prefix:g},fragmentShader:{log:Y,prefix:p}})}s.deleteShader(S),s.deleteShader(w),R=new _o(s,x),M=fv(s,x)}let R;this.getUniforms=function(){return R===void 0&&E(this),R};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,iv)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=sv++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=w,this}var Tv=0,ef=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new tf(e),t.set(e,n)),n}},tf=class{constructor(e){this.id=Tv++,this.code=e,this.usedTimes=0}};function wv(i,e,t,n,s,r,o){let a=new ta,c=new ef,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return l.add(M),M===0?"uv":`uv${M}`}function g(M,b,P,F,X){let L=F.fog,H=X.geometry,k=M.isMeshStandardMaterial?F.environment:null,Y=(M.isMeshStandardMaterial?t:e).get(M.envMap||k),O=Y&&Y.mapping===Aa?Y.image.height:null,Q=m[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let j=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,he=j!==void 0?j.length:0,le=0;H.morphAttributes.position!==void 0&&(le=1),H.morphAttributes.normal!==void 0&&(le=2),H.morphAttributes.color!==void 0&&(le=3);let Pe,nt,Be,$;if(Q){let Mt=Ui[Q];Pe=Mt.vertexShader,nt=Mt.fragmentShader}else Pe=M.vertexShader,nt=M.fragmentShader,c.update(M),Be=c.getVertexShaderID(M),$=c.getFragmentShaderID(M);let re=i.getRenderTarget(),Ie=i.state.buffers.depth.getReversed(),Ve=X.isInstancedMesh===!0,se=X.isBatchedMesh===!0,ke=!!M.map,tt=!!M.matcap,N=!!Y,qe=!!M.aoMap,Se=!!M.lightMap,ue=!!M.bumpMap,ye=!!M.normalMap,ht=!!M.displacementMap,ge=!!M.emissiveMap,ve=!!M.metalnessMap,Je=!!M.roughnessMap,Ze=M.anisotropy>0,I=M.clearcoat>0,T=M.dispersion>0,V=M.iridescence>0,J=M.sheen>0,ne=M.transmission>0,q=Ze&&!!M.anisotropyMap,Re=I&&!!M.clearcoatMap,ae=I&&!!M.clearcoatNormalMap,we=I&&!!M.clearcoatRoughnessMap,_e=V&&!!M.iridescenceMap,oe=V&&!!M.iridescenceThicknessMap,xe=J&&!!M.sheenColorMap,Oe=J&&!!M.sheenRoughnessMap,Le=!!M.specularMap,pe=!!M.specularColorMap,Qe=!!M.specularIntensityMap,B=ne&&!!M.transmissionMap,ie=ne&&!!M.thicknessMap,fe=!!M.gradientMap,Ae=!!M.alphaMap,ce=M.alphaTest>0,te=!!M.alphaHash,Ne=!!M.extensions,it=ss;M.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(it=i.toneMapping);let Lt={shaderID:Q,shaderType:M.type,shaderName:M.name,vertexShader:Pe,fragmentShader:nt,defines:M.defines,customVertexShaderID:Be,customFragmentShaderID:$,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:se,batchingColor:se&&X._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&X.instanceColor!==null,instancingMorph:Ve&&X.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:re===null?i.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:ln,alphaToCoverage:!!M.alphaToCoverage,map:ke,matcap:tt,envMap:N,envMapMode:N&&Y.mapping,envMapCubeUVHeight:O,aoMap:qe,lightMap:Se,bumpMap:ue,normalMap:ye,displacementMap:f&&ht,emissiveMap:ge,normalMapObjectSpace:ye&&M.normalMapType===zp,normalMapTangentSpace:ye&&M.normalMapType===Yl,metalnessMap:ve,roughnessMap:Je,anisotropy:Ze,anisotropyMap:q,clearcoat:I,clearcoatMap:Re,clearcoatNormalMap:ae,clearcoatRoughnessMap:we,dispersion:T,iridescence:V,iridescenceMap:_e,iridescenceThicknessMap:oe,sheen:J,sheenColorMap:xe,sheenRoughnessMap:Oe,specularMap:Le,specularColorMap:pe,specularIntensityMap:Qe,transmission:ne,transmissionMap:B,thicknessMap:ie,gradientMap:fe,opaque:M.transparent===!1&&M.blending===qs&&M.alphaToCoverage===!1,alphaMap:Ae,alphaTest:ce,alphaHash:te,combine:M.combine,mapUv:ke&&x(M.map.channel),aoMapUv:qe&&x(M.aoMap.channel),lightMapUv:Se&&x(M.lightMap.channel),bumpMapUv:ue&&x(M.bumpMap.channel),normalMapUv:ye&&x(M.normalMap.channel),displacementMapUv:ht&&x(M.displacementMap.channel),emissiveMapUv:ge&&x(M.emissiveMap.channel),metalnessMapUv:ve&&x(M.metalnessMap.channel),roughnessMapUv:Je&&x(M.roughnessMap.channel),anisotropyMapUv:q&&x(M.anisotropyMap.channel),clearcoatMapUv:Re&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:ae&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&x(M.sheenRoughnessMap.channel),specularMapUv:Le&&x(M.specularMap.channel),specularColorMapUv:pe&&x(M.specularColorMap.channel),specularIntensityMapUv:Qe&&x(M.specularIntensityMap.channel),transmissionMapUv:B&&x(M.transmissionMap.channel),thicknessMapUv:ie&&x(M.thicknessMap.channel),alphaMapUv:Ae&&x(M.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(ye||Ze),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!H.attributes.uv&&(ke||Ae),fog:!!L,useFog:M.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Ie,skinning:X.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:le,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:it,decodeVideoTexture:ke&&M.map.isVideoTexture===!0&&gt.getTransfer(M.map.colorSpace)===Tt,decodeVideoTextureEmissive:ge&&M.emissiveMap.isVideoTexture===!0&&gt.getTransfer(M.emissiveMap.colorSpace)===Tt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Kt,flipSided:M.side===un,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ne&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ne&&M.extensions.multiDraw===!0||se)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Lt.vertexUv1s=l.has(1),Lt.vertexUv2s=l.has(2),Lt.vertexUv3s=l.has(3),l.clear(),Lt}function p(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let P in M.defines)b.push(P),b.push(M.defines[P]);return M.isRawShaderMaterial===!1&&(v(b,M),y(b,M),b.push(i.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function v(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function y(M,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),M.push(a.mask)}function _(M){let b=m[M.type],P;if(b){let F=Ui[b];P=Kl.clone(F.uniforms)}else P=M.uniforms;return P}function S(M,b){let P;for(let F=0,X=h.length;F<X;F++){let L=h[F];if(L.cacheKey===b){P=L,++P.usedTimes;break}}return P===void 0&&(P=new Sv(i,b,M,r),h.push(P)),P}function w(M){if(--M.usedTimes===0){let b=h.indexOf(M);h[b]=h[h.length-1],h.pop(),M.destroy()}}function E(M){c.remove(M)}function R(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:S,releaseProgram:w,releaseShaderCache:E,programs:h,dispose:R}}function Av(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Ev(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function vm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Mm(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,d,m,x,g){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),e++,p}function a(u,f,d,m,x,g){let p=o(u,f,d,m,x,g);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(u,f,d,m,x,g){let p=o(u,f,d,m,x,g);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||Ev),n.length>1&&n.sort(f||vm),s.length>1&&s.sort(f||vm)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Rv(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Mm,i.set(n,[o])):s>=r.length?(o=new Mm,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Cv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new C,color:new Ue};break;case"SpotLight":t={position:new C,direction:new C,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new C,halfWidth:new C,halfHeight:new C};break}return i[e.id]=t,t}}}function Iv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Pv=0;function Lv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Dv(i){let e=new Cv,t=Iv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new C);let s=new C,r=new We,o=new We;function a(l){let h=0,u=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,v=0,y=0,_=0,S=0,w=0,E=0;l.sort(Lv);for(let M=0,b=l.length;M<b;M++){let P=l[M],F=P.color,X=P.intensity,L=P.distance,H=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=F.r*X,u+=F.g*X,f+=F.b*X;else if(P.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(P.sh.coefficients[k],X);E++}else if(P.isDirectionalLight){let k=e.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Y=P.shadow,O=t.get(P);O.shadowIntensity=Y.intensity,O.shadowBias=Y.bias,O.shadowNormalBias=Y.normalBias,O.shadowRadius=Y.radius,O.shadowMapSize=Y.mapSize,n.directionalShadow[d]=O,n.directionalShadowMap[d]=H,n.directionalShadowMatrix[d]=P.shadow.matrix,v++}n.directional[d]=k,d++}else if(P.isSpotLight){let k=e.get(P);k.position.setFromMatrixPosition(P.matrixWorld),k.color.copy(F).multiplyScalar(X),k.distance=L,k.coneCos=Math.cos(P.angle),k.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),k.decay=P.decay,n.spot[x]=k;let Y=P.shadow;if(P.map&&(n.spotLightMap[S]=P.map,S++,Y.updateMatrices(P),P.castShadow&&w++),n.spotLightMatrix[x]=Y.matrix,P.castShadow){let O=t.get(P);O.shadowIntensity=Y.intensity,O.shadowBias=Y.bias,O.shadowNormalBias=Y.normalBias,O.shadowRadius=Y.radius,O.shadowMapSize=Y.mapSize,n.spotShadow[x]=O,n.spotShadowMap[x]=H,_++}x++}else if(P.isRectAreaLight){let k=e.get(P);k.color.copy(F).multiplyScalar(X),k.halfWidth.set(P.width*.5,0,0),k.halfHeight.set(0,P.height*.5,0),n.rectArea[g]=k,g++}else if(P.isPointLight){let k=e.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),k.distance=P.distance,k.decay=P.decay,P.castShadow){let Y=P.shadow,O=t.get(P);O.shadowIntensity=Y.intensity,O.shadowBias=Y.bias,O.shadowNormalBias=Y.normalBias,O.shadowRadius=Y.radius,O.shadowMapSize=Y.mapSize,O.shadowCameraNear=Y.camera.near,O.shadowCameraFar=Y.camera.far,n.pointShadow[m]=O,n.pointShadowMap[m]=H,n.pointShadowMatrix[m]=P.shadow.matrix,y++}n.point[m]=k,m++}else if(P.isHemisphereLight){let k=e.get(P);k.skyColor.copy(P.color).multiplyScalar(X),k.groundColor.copy(P.groundColor).multiplyScalar(X),n.hemi[p]=k,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Me.LTC_FLOAT_1,n.rectAreaLTC2=Me.LTC_FLOAT_2):(n.rectAreaLTC1=Me.LTC_HALF_1,n.rectAreaLTC2=Me.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let R=n.hash;(R.directionalLength!==d||R.pointLength!==m||R.spotLength!==x||R.rectAreaLength!==g||R.hemiLength!==p||R.numDirectionalShadows!==v||R.numPointShadows!==y||R.numSpotShadows!==_||R.numSpotMaps!==S||R.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+S-w,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=E,R.directionalLength=d,R.pointLength=m,R.spotLength=x,R.rectAreaLength=g,R.hemiLength=p,R.numDirectionalShadows=v,R.numPointShadows=y,R.numSpotShadows=_,R.numSpotMaps=S,R.numLightProbes=E,n.version=Pv++)}function c(l,h){let u=0,f=0,d=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,v=l.length;p<v;p++){let y=l[p];if(y.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),u++}else if(y.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),d++}else if(y.isRectAreaLight){let _=n.rectArea[m];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:n}}function bm(i){let e=new Dv(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Nv(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new bm(i),e.set(s,[a])):r>=o.length?(a=new bm(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Uv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Fv=`uniform sampler2D shadow_pass;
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
}`;function Ov(i,e,t){let n=new ws,s=new Ce,r=new Ce,o=new dt,a=new Yc({depthPacking:kp}),c=new Kc,l={},h=t.maxTextureSize,u={[rn]:un,[un]:rn,[Kt]:Kt},f=new hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:Uv,fragmentShader:Fv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Et;m.setAttribute("position",new bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new lt(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Su;let p=this.type;this.render=function(w,E,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;let M=i.getRenderTarget(),b=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),F=i.state;F.setBlending(is),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let X=p!==Ni&&this.type===Ni,L=p===Ni&&this.type!==Ni;for(let H=0,k=w.length;H<k;H++){let Y=w[H],O=Y.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let Q=O.getFrameExtents();if(s.multiply(Q),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,O.mapSize.y=r.y)),O.map===null||X===!0||L===!0){let he=this.type!==Ni?{minFilter:an,magFilter:an}:{};O.map!==null&&O.map.dispose(),O.map=new Rn(s.x,s.y,he),O.map.texture.name=Y.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();let j=O.getViewportCount();for(let he=0;he<j;he++){let le=O.getViewport(he);o.set(r.x*le.x,r.y*le.y,r.x*le.z,r.y*le.w),F.viewport(o),O.updateMatrices(Y,he),n=O.getFrustum(),_(E,R,O.camera,Y,this.type)}O.isPointLightShadow!==!0&&this.type===Ni&&v(O,R),O.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(M,b,P)};function v(w,E){let R=e.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Rn(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(E,null,R,f,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(E,null,R,d,x,null)}function y(w,E,R,M){let b=null,P=R.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)b=P;else if(b=R.isPointLight===!0?c:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let F=b.uuid,X=E.uuid,L=l[F];L===void 0&&(L={},l[F]=L);let H=L[X];H===void 0&&(H=b.clone(),L[X]=H,E.addEventListener("dispose",S)),b=H}if(b.visible=E.visible,b.wireframe=E.wireframe,M===Ni?b.side=E.shadowSide!==null?E.shadowSide:E.side:b.side=E.shadowSide!==null?E.shadowSide:u[E.side],b.alphaMap=E.alphaMap,b.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,b.map=E.map,b.clipShadows=E.clipShadows,b.clippingPlanes=E.clippingPlanes,b.clipIntersection=E.clipIntersection,b.displacementMap=E.displacementMap,b.displacementScale=E.displacementScale,b.displacementBias=E.displacementBias,b.wireframeLinewidth=E.wireframeLinewidth,b.linewidth=E.linewidth,R.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let F=i.properties.get(b);F.light=R}return b}function _(w,E,R,M,b){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&b===Ni)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,w.matrixWorld);let X=e.update(w),L=w.material;if(Array.isArray(L)){let H=X.groups;for(let k=0,Y=H.length;k<Y;k++){let O=H[k],Q=L[O.materialIndex];if(Q&&Q.visible){let j=y(w,Q,M,b);w.onBeforeShadow(i,w,E,R,X,j,O),i.renderBufferDirect(R,null,X,j,w,O),w.onAfterShadow(i,w,E,R,X,j,O)}}}else if(L.visible){let H=y(w,L,M,b);w.onBeforeShadow(i,w,E,R,X,H,null),i.renderBufferDirect(R,null,X,H,w,null),w.onAfterShadow(i,w,E,R,X,H,null)}}let F=w.children;for(let X=0,L=F.length;X<L;X++)_(F[X],E,R,M,b)}function S(w){w.target.removeEventListener("dispose",S);for(let R in l){let M=l[R],b=w.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}var Bv={[nl]:il,[sl]:al,[rl]:cl,[Ys]:ol,[il]:nl,[al]:sl,[cl]:rl,[ol]:Ys};function kv(i,e){function t(){let B=!1,ie=new dt,fe=null,Ae=new dt(0,0,0,0);return{setMask:function(ce){fe!==ce&&!B&&(i.colorMask(ce,ce,ce,ce),fe=ce)},setLocked:function(ce){B=ce},setClear:function(ce,te,Ne,it,Lt){Lt===!0&&(ce*=it,te*=it,Ne*=it),ie.set(ce,te,Ne,it),Ae.equals(ie)===!1&&(i.clearColor(ce,te,Ne,it),Ae.copy(ie))},reset:function(){B=!1,fe=null,Ae.set(-1,0,0,0)}}}function n(){let B=!1,ie=!1,fe=null,Ae=null,ce=null;return{setReversed:function(te){if(ie!==te){let Ne=e.get("EXT_clip_control");te?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),ie=te;let it=ce;ce=null,this.setClear(it)}},getReversed:function(){return ie},setTest:function(te){te?re(i.DEPTH_TEST):Ie(i.DEPTH_TEST)},setMask:function(te){fe!==te&&!B&&(i.depthMask(te),fe=te)},setFunc:function(te){if(ie&&(te=Bv[te]),Ae!==te){switch(te){case nl:i.depthFunc(i.NEVER);break;case il:i.depthFunc(i.ALWAYS);break;case sl:i.depthFunc(i.LESS);break;case Ys:i.depthFunc(i.LEQUAL);break;case rl:i.depthFunc(i.EQUAL);break;case ol:i.depthFunc(i.GEQUAL);break;case al:i.depthFunc(i.GREATER);break;case cl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ae=te}},setLocked:function(te){B=te},setClear:function(te){ce!==te&&(ie&&(te=1-te),i.clearDepth(te),ce=te)},reset:function(){B=!1,fe=null,Ae=null,ce=null,ie=!1}}}function s(){let B=!1,ie=null,fe=null,Ae=null,ce=null,te=null,Ne=null,it=null,Lt=null;return{setTest:function(Mt){B||(Mt?re(i.STENCIL_TEST):Ie(i.STENCIL_TEST))},setMask:function(Mt){ie!==Mt&&!B&&(i.stencilMask(Mt),ie=Mt)},setFunc:function(Mt,Hi,wi){(fe!==Mt||Ae!==Hi||ce!==wi)&&(i.stencilFunc(Mt,Hi,wi),fe=Mt,Ae=Hi,ce=wi)},setOp:function(Mt,Hi,wi){(te!==Mt||Ne!==Hi||it!==wi)&&(i.stencilOp(Mt,Hi,wi),te=Mt,Ne=Hi,it=wi)},setLocked:function(Mt){B=Mt},setClear:function(Mt){Lt!==Mt&&(i.clearStencil(Mt),Lt=Mt)},reset:function(){B=!1,ie=null,fe=null,Ae=null,ce=null,te=null,Ne=null,it=null,Lt=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,v=null,y=null,_=null,S=null,w=null,E=new Ue(0,0,0),R=0,M=!1,b=null,P=null,F=null,X=null,L=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,Y=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(O)[1]),k=Y>=1):O.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),k=Y>=2);let Q=null,j={},he=i.getParameter(i.SCISSOR_BOX),le=i.getParameter(i.VIEWPORT),Pe=new dt().fromArray(he),nt=new dt().fromArray(le);function Be(B,ie,fe,Ae){let ce=new Uint8Array(4),te=i.createTexture();i.bindTexture(B,te),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ne=0;Ne<fe;Ne++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(ie,0,i.RGBA,1,1,Ae,0,i.RGBA,i.UNSIGNED_BYTE,ce):i.texImage2D(ie+Ne,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ce);return te}let $={};$[i.TEXTURE_2D]=Be(i.TEXTURE_2D,i.TEXTURE_2D,1),$[i.TEXTURE_CUBE_MAP]=Be(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[i.TEXTURE_2D_ARRAY]=Be(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$[i.TEXTURE_3D]=Be(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),re(i.DEPTH_TEST),o.setFunc(Ys),ue(!1),ye(bu),re(i.CULL_FACE),qe(is);function re(B){h[B]!==!0&&(i.enable(B),h[B]=!0)}function Ie(B){h[B]!==!1&&(i.disable(B),h[B]=!1)}function Ve(B,ie){return u[B]!==ie?(i.bindFramebuffer(B,ie),u[B]=ie,B===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ie),B===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ie),!0):!1}function se(B,ie){let fe=d,Ae=!1;if(B){fe=f.get(ie),fe===void 0&&(fe=[],f.set(ie,fe));let ce=B.textures;if(fe.length!==ce.length||fe[0]!==i.COLOR_ATTACHMENT0){for(let te=0,Ne=ce.length;te<Ne;te++)fe[te]=i.COLOR_ATTACHMENT0+te;fe.length=ce.length,Ae=!0}}else fe[0]!==i.BACK&&(fe[0]=i.BACK,Ae=!0);Ae&&i.drawBuffers(fe)}function ke(B){return m!==B?(i.useProgram(B),m=B,!0):!1}let tt={[Ss]:i.FUNC_ADD,[hp]:i.FUNC_SUBTRACT,[up]:i.FUNC_REVERSE_SUBTRACT};tt[fp]=i.MIN,tt[dp]=i.MAX;let N={[pp]:i.ZERO,[mp]:i.ONE,[gp]:i.SRC_COLOR,[Cc]:i.SRC_ALPHA,[bp]:i.SRC_ALPHA_SATURATE,[vp]:i.DST_COLOR,[_p]:i.DST_ALPHA,[xp]:i.ONE_MINUS_SRC_COLOR,[Ic]:i.ONE_MINUS_SRC_ALPHA,[Mp]:i.ONE_MINUS_DST_COLOR,[yp]:i.ONE_MINUS_DST_ALPHA,[Sp]:i.CONSTANT_COLOR,[Tp]:i.ONE_MINUS_CONSTANT_COLOR,[wp]:i.CONSTANT_ALPHA,[Ap]:i.ONE_MINUS_CONSTANT_ALPHA};function qe(B,ie,fe,Ae,ce,te,Ne,it,Lt,Mt){if(B===is){x===!0&&(Ie(i.BLEND),x=!1);return}if(x===!1&&(re(i.BLEND),x=!0),B!==lp){if(B!==g||Mt!==M){if((p!==Ss||_!==Ss)&&(i.blendEquation(i.FUNC_ADD),p=Ss,_=Ss),Mt)switch(B){case qs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vn:i.blendFunc(i.ONE,i.ONE);break;case Tu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case wu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case qs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Tu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}v=null,y=null,S=null,w=null,E.set(0,0,0),R=0,g=B,M=Mt}return}ce=ce||ie,te=te||fe,Ne=Ne||Ae,(ie!==p||ce!==_)&&(i.blendEquationSeparate(tt[ie],tt[ce]),p=ie,_=ce),(fe!==v||Ae!==y||te!==S||Ne!==w)&&(i.blendFuncSeparate(N[fe],N[Ae],N[te],N[Ne]),v=fe,y=Ae,S=te,w=Ne),(it.equals(E)===!1||Lt!==R)&&(i.blendColor(it.r,it.g,it.b,Lt),E.copy(it),R=Lt),g=B,M=!1}function Se(B,ie){B.side===Kt?Ie(i.CULL_FACE):re(i.CULL_FACE);let fe=B.side===un;ie&&(fe=!fe),ue(fe),B.blending===qs&&B.transparent===!1?qe(is):qe(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let Ae=B.stencilWrite;a.setTest(Ae),Ae&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),ge(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?re(i.SAMPLE_ALPHA_TO_COVERAGE):Ie(i.SAMPLE_ALPHA_TO_COVERAGE)}function ue(B){b!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),b=B)}function ye(B){B!==op?(re(i.CULL_FACE),B!==P&&(B===bu?i.cullFace(i.BACK):B===ap?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ie(i.CULL_FACE),P=B}function ht(B){B!==F&&(k&&i.lineWidth(B),F=B)}function ge(B,ie,fe){B?(re(i.POLYGON_OFFSET_FILL),(X!==ie||L!==fe)&&(i.polygonOffset(ie,fe),X=ie,L=fe)):Ie(i.POLYGON_OFFSET_FILL)}function ve(B){B?re(i.SCISSOR_TEST):Ie(i.SCISSOR_TEST)}function Je(B){B===void 0&&(B=i.TEXTURE0+H-1),Q!==B&&(i.activeTexture(B),Q=B)}function Ze(B,ie,fe){fe===void 0&&(Q===null?fe=i.TEXTURE0+H-1:fe=Q);let Ae=j[fe];Ae===void 0&&(Ae={type:void 0,texture:void 0},j[fe]=Ae),(Ae.type!==B||Ae.texture!==ie)&&(Q!==fe&&(i.activeTexture(fe),Q=fe),i.bindTexture(B,ie||$[B]),Ae.type=B,Ae.texture=ie)}function I(){let B=j[Q];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function T(){try{i.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function V(){try{i.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function J(){try{i.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ne(){try{i.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function q(){try{i.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Re(){try{i.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ae(){try{i.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function we(){try{i.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function _e(){try{i.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function oe(){try{i.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function xe(B){Pe.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),Pe.copy(B))}function Oe(B){nt.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),nt.copy(B))}function Le(B,ie){let fe=l.get(ie);fe===void 0&&(fe=new WeakMap,l.set(ie,fe));let Ae=fe.get(B);Ae===void 0&&(Ae=i.getUniformBlockIndex(ie,B.name),fe.set(B,Ae))}function pe(B,ie){let Ae=l.get(ie).get(B);c.get(ie)!==Ae&&(i.uniformBlockBinding(ie,Ae,B.__bindingPointIndex),c.set(ie,Ae))}function Qe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Q=null,j={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,v=null,y=null,_=null,S=null,w=null,E=new Ue(0,0,0),R=0,M=!1,b=null,P=null,F=null,X=null,L=null,Pe.set(0,0,i.canvas.width,i.canvas.height),nt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:re,disable:Ie,bindFramebuffer:Ve,drawBuffers:se,useProgram:ke,setBlending:qe,setMaterial:Se,setFlipSided:ue,setCullFace:ye,setLineWidth:ht,setPolygonOffset:ge,setScissorTest:ve,activeTexture:Je,bindTexture:Ze,unbindTexture:I,compressedTexImage2D:T,compressedTexImage3D:V,texImage2D:_e,texImage3D:oe,updateUBOMapping:Le,uniformBlockBinding:pe,texStorage2D:ae,texStorage3D:we,texSubImage2D:J,texSubImage3D:ne,compressedTexSubImage2D:q,compressedTexSubImage3D:Re,scissor:xe,viewport:Oe,reset:Qe}}function zv(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ce,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,T){return d?new OffscreenCanvas(I,T):eo("canvas")}function x(I,T,V){let J=1,ne=Ze(I);if((ne.width>V||ne.height>V)&&(J=V/Math.max(ne.width,ne.height)),J<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let q=Math.floor(J*ne.width),Re=Math.floor(J*ne.height);u===void 0&&(u=m(q,Re));let ae=T?m(q,Re):u;return ae.width=q,ae.height=Re,ae.getContext("2d").drawImage(I,0,0,q,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+q+"x"+Re+")."),ae}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),I;return I}function g(I){return I.generateMipmaps}function p(I){i.generateMipmap(I)}function v(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(I,T,V,J,ne=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let q=T;if(T===i.RED&&(V===i.FLOAT&&(q=i.R32F),V===i.HALF_FLOAT&&(q=i.R16F),V===i.UNSIGNED_BYTE&&(q=i.R8)),T===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(q=i.R8UI),V===i.UNSIGNED_SHORT&&(q=i.R16UI),V===i.UNSIGNED_INT&&(q=i.R32UI),V===i.BYTE&&(q=i.R8I),V===i.SHORT&&(q=i.R16I),V===i.INT&&(q=i.R32I)),T===i.RG&&(V===i.FLOAT&&(q=i.RG32F),V===i.HALF_FLOAT&&(q=i.RG16F),V===i.UNSIGNED_BYTE&&(q=i.RG8)),T===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(q=i.RG8UI),V===i.UNSIGNED_SHORT&&(q=i.RG16UI),V===i.UNSIGNED_INT&&(q=i.RG32UI),V===i.BYTE&&(q=i.RG8I),V===i.SHORT&&(q=i.RG16I),V===i.INT&&(q=i.RG32I)),T===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(q=i.RGB8UI),V===i.UNSIGNED_SHORT&&(q=i.RGB16UI),V===i.UNSIGNED_INT&&(q=i.RGB32UI),V===i.BYTE&&(q=i.RGB8I),V===i.SHORT&&(q=i.RGB16I),V===i.INT&&(q=i.RGB32I)),T===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),V===i.UNSIGNED_INT&&(q=i.RGBA32UI),V===i.BYTE&&(q=i.RGBA8I),V===i.SHORT&&(q=i.RGBA16I),V===i.INT&&(q=i.RGBA32I)),T===i.RGB&&(V===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),T===i.RGBA){let Re=ne?$o:gt.getTransfer(J);V===i.FLOAT&&(q=i.RGBA32F),V===i.HALF_FLOAT&&(q=i.RGBA16F),V===i.UNSIGNED_BYTE&&(q=Re===Tt?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function _(I,T){let V;return I?T===null||T===Rs||T===ho?V=i.DEPTH24_STENCIL8:T===ni?V=i.DEPTH32F_STENCIL8:T===lo&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Rs||T===ho?V=i.DEPTH_COMPONENT24:T===ni?V=i.DEPTH_COMPONENT32F:T===lo&&(V=i.DEPTH_COMPONENT16),V}function S(I,T){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==an&&I.minFilter!==cn?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function w(I){let T=I.target;T.removeEventListener("dispose",w),R(T),T.isVideoTexture&&h.delete(T)}function E(I){let T=I.target;T.removeEventListener("dispose",E),b(T)}function R(I){let T=n.get(I);if(T.__webglInit===void 0)return;let V=I.source,J=f.get(V);if(J){let ne=J[T.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&M(I),Object.keys(J).length===0&&f.delete(V)}n.remove(I)}function M(I){let T=n.get(I);i.deleteTexture(T.__webglTexture);let V=I.source,J=f.get(V);delete J[T.__cacheKey],o.memory.textures--}function b(I){let T=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(T.__webglFramebuffer[J]))for(let ne=0;ne<T.__webglFramebuffer[J].length;ne++)i.deleteFramebuffer(T.__webglFramebuffer[J][ne]);else i.deleteFramebuffer(T.__webglFramebuffer[J]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[J])}else{if(Array.isArray(T.__webglFramebuffer))for(let J=0;J<T.__webglFramebuffer.length;J++)i.deleteFramebuffer(T.__webglFramebuffer[J]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let J=0;J<T.__webglColorRenderbuffer.length;J++)T.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[J]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let V=I.textures;for(let J=0,ne=V.length;J<ne;J++){let q=n.get(V[J]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),o.memory.textures--),n.remove(V[J])}n.remove(I)}let P=0;function F(){P=0}function X(){let I=P;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),P+=1,I}function L(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function H(I,T){let V=n.get(I);if(I.isVideoTexture&&ve(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&V.__version!==I.version){let J=I.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(V,I,T);return}}else I.isExternalTexture&&(V.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+T)}function k(I,T){let V=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){$(V,I,T);return}t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+T)}function Y(I,T){let V=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){$(V,I,T);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+T)}function O(I,T){let V=n.get(I);if(I.version>0&&V.__version!==I.version){re(V,I,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+T)}let Q={[Ri]:i.REPEAT,[Ai]:i.CLAMP_TO_EDGE,[$r]:i.MIRRORED_REPEAT},j={[an]:i.NEAREST,[fl]:i.NEAREST_MIPMAP_NEAREST,[dr]:i.NEAREST_MIPMAP_LINEAR,[cn]:i.LINEAR,[co]:i.LINEAR_MIPMAP_NEAREST,[yi]:i.LINEAR_MIPMAP_LINEAR},he={[Vp]:i.NEVER,[Yp]:i.ALWAYS,[Hp]:i.LESS,[Uu]:i.LEQUAL,[Gp]:i.EQUAL,[qp]:i.GEQUAL,[Wp]:i.GREATER,[Xp]:i.NOTEQUAL};function le(I,T){if(T.type===ni&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===cn||T.magFilter===co||T.magFilter===dr||T.magFilter===yi||T.minFilter===cn||T.minFilter===co||T.minFilter===dr||T.minFilter===yi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,Q[T.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Q[T.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Q[T.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,j[T.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,j[T.minFilter]),T.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,he[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===an||T.minFilter!==dr&&T.minFilter!==yi||T.type===ni&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Pe(I,T){let V=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",w));let J=T.source,ne=f.get(J);ne===void 0&&(ne={},f.set(J,ne));let q=L(T);if(q!==I.__cacheKey){ne[q]===void 0&&(ne[q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),ne[q].usedTimes++;let Re=ne[I.__cacheKey];Re!==void 0&&(ne[I.__cacheKey].usedTimes--,Re.usedTimes===0&&M(T)),I.__cacheKey=q,I.__webglTexture=ne[q].texture}return V}function nt(I,T,V){return Math.floor(Math.floor(I/V)/T)}function Be(I,T,V,J){let q=I.updateRanges;if(q.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,V,J,T.data);else{q.sort((oe,xe)=>oe.start-xe.start);let Re=0;for(let oe=1;oe<q.length;oe++){let xe=q[Re],Oe=q[oe],Le=xe.start+xe.count,pe=nt(Oe.start,T.width,4),Qe=nt(xe.start,T.width,4);Oe.start<=Le+1&&pe===Qe&&nt(Oe.start+Oe.count-1,T.width,4)===pe?xe.count=Math.max(xe.count,Oe.start+Oe.count-xe.start):(++Re,q[Re]=Oe)}q.length=Re+1;let ae=i.getParameter(i.UNPACK_ROW_LENGTH),we=i.getParameter(i.UNPACK_SKIP_PIXELS),_e=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let oe=0,xe=q.length;oe<xe;oe++){let Oe=q[oe],Le=Math.floor(Oe.start/4),pe=Math.ceil(Oe.count/4),Qe=Le%T.width,B=Math.floor(Le/T.width),ie=pe,fe=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Qe),i.pixelStorei(i.UNPACK_SKIP_ROWS,B),t.texSubImage2D(i.TEXTURE_2D,0,Qe,B,ie,fe,V,J,T.data)}I.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ae),i.pixelStorei(i.UNPACK_SKIP_PIXELS,we),i.pixelStorei(i.UNPACK_SKIP_ROWS,_e)}}function $(I,T,V){let J=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(J=i.TEXTURE_3D);let ne=Pe(I,T),q=T.source;t.bindTexture(J,I.__webglTexture,i.TEXTURE0+V);let Re=n.get(q);if(q.version!==Re.__version||ne===!0){t.activeTexture(i.TEXTURE0+V);let ae=gt.getPrimaries(gt.workingColorSpace),we=T.colorSpace===rs?null:gt.getPrimaries(T.colorSpace),_e=T.colorSpace===rs||ae===we?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);let oe=x(T.image,!1,s.maxTextureSize);oe=Je(T,oe);let xe=r.convert(T.format,T.colorSpace),Oe=r.convert(T.type),Le=y(T.internalFormat,xe,Oe,T.colorSpace,T.isVideoTexture);le(J,T);let pe,Qe=T.mipmaps,B=T.isVideoTexture!==!0,ie=Re.__version===void 0||ne===!0,fe=q.dataReady,Ae=S(T,oe);if(T.isDepthTexture)Le=_(T.format===uo,T.type),ie&&(B?t.texStorage2D(i.TEXTURE_2D,1,Le,oe.width,oe.height):t.texImage2D(i.TEXTURE_2D,0,Le,oe.width,oe.height,0,xe,Oe,null));else if(T.isDataTexture)if(Qe.length>0){B&&ie&&t.texStorage2D(i.TEXTURE_2D,Ae,Le,Qe[0].width,Qe[0].height);for(let ce=0,te=Qe.length;ce<te;ce++)pe=Qe[ce],B?fe&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,pe.width,pe.height,xe,Oe,pe.data):t.texImage2D(i.TEXTURE_2D,ce,Le,pe.width,pe.height,0,xe,Oe,pe.data);T.generateMipmaps=!1}else B?(ie&&t.texStorage2D(i.TEXTURE_2D,Ae,Le,oe.width,oe.height),fe&&Be(T,oe,xe,Oe)):t.texImage2D(i.TEXTURE_2D,0,Le,oe.width,oe.height,0,xe,Oe,oe.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){B&&ie&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ae,Le,Qe[0].width,Qe[0].height,oe.depth);for(let ce=0,te=Qe.length;ce<te;ce++)if(pe=Qe[ce],T.format!==Gn)if(xe!==null)if(B){if(fe)if(T.layerUpdates.size>0){let Ne=Gu(pe.width,pe.height,T.format,T.type);for(let it of T.layerUpdates){let Lt=pe.data.subarray(it*Ne/pe.data.BYTES_PER_ELEMENT,(it+1)*Ne/pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,it,pe.width,pe.height,1,xe,Lt)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,pe.width,pe.height,oe.depth,xe,pe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ce,Le,pe.width,pe.height,oe.depth,0,pe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?fe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,pe.width,pe.height,oe.depth,xe,Oe,pe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ce,Le,pe.width,pe.height,oe.depth,0,xe,Oe,pe.data)}else{B&&ie&&t.texStorage2D(i.TEXTURE_2D,Ae,Le,Qe[0].width,Qe[0].height);for(let ce=0,te=Qe.length;ce<te;ce++)pe=Qe[ce],T.format!==Gn?xe!==null?B?fe&&t.compressedTexSubImage2D(i.TEXTURE_2D,ce,0,0,pe.width,pe.height,xe,pe.data):t.compressedTexImage2D(i.TEXTURE_2D,ce,Le,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?fe&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,pe.width,pe.height,xe,Oe,pe.data):t.texImage2D(i.TEXTURE_2D,ce,Le,pe.width,pe.height,0,xe,Oe,pe.data)}else if(T.isDataArrayTexture)if(B){if(ie&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ae,Le,oe.width,oe.height,oe.depth),fe)if(T.layerUpdates.size>0){let ce=Gu(oe.width,oe.height,T.format,T.type);for(let te of T.layerUpdates){let Ne=oe.data.subarray(te*ce/oe.data.BYTES_PER_ELEMENT,(te+1)*ce/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,te,oe.width,oe.height,1,xe,Oe,Ne)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,xe,Oe,oe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Le,oe.width,oe.height,oe.depth,0,xe,Oe,oe.data);else if(T.isData3DTexture)B?(ie&&t.texStorage3D(i.TEXTURE_3D,Ae,Le,oe.width,oe.height,oe.depth),fe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,xe,Oe,oe.data)):t.texImage3D(i.TEXTURE_3D,0,Le,oe.width,oe.height,oe.depth,0,xe,Oe,oe.data);else if(T.isFramebufferTexture){if(ie)if(B)t.texStorage2D(i.TEXTURE_2D,Ae,Le,oe.width,oe.height);else{let ce=oe.width,te=oe.height;for(let Ne=0;Ne<Ae;Ne++)t.texImage2D(i.TEXTURE_2D,Ne,Le,ce,te,0,xe,Oe,null),ce>>=1,te>>=1}}else if(Qe.length>0){if(B&&ie){let ce=Ze(Qe[0]);t.texStorage2D(i.TEXTURE_2D,Ae,Le,ce.width,ce.height)}for(let ce=0,te=Qe.length;ce<te;ce++)pe=Qe[ce],B?fe&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,xe,Oe,pe):t.texImage2D(i.TEXTURE_2D,ce,Le,xe,Oe,pe);T.generateMipmaps=!1}else if(B){if(ie){let ce=Ze(oe);t.texStorage2D(i.TEXTURE_2D,Ae,Le,ce.width,ce.height)}fe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,xe,Oe,oe)}else t.texImage2D(i.TEXTURE_2D,0,Le,xe,Oe,oe);g(T)&&p(J),Re.__version=q.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function re(I,T,V){if(T.image.length!==6)return;let J=Pe(I,T),ne=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+V);let q=n.get(ne);if(ne.version!==q.__version||J===!0){t.activeTexture(i.TEXTURE0+V);let Re=gt.getPrimaries(gt.workingColorSpace),ae=T.colorSpace===rs?null:gt.getPrimaries(T.colorSpace),we=T.colorSpace===rs||Re===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let _e=T.isCompressedTexture||T.image[0].isCompressedTexture,oe=T.image[0]&&T.image[0].isDataTexture,xe=[];for(let te=0;te<6;te++)!_e&&!oe?xe[te]=x(T.image[te],!0,s.maxCubemapSize):xe[te]=oe?T.image[te].image:T.image[te],xe[te]=Je(T,xe[te]);let Oe=xe[0],Le=r.convert(T.format,T.colorSpace),pe=r.convert(T.type),Qe=y(T.internalFormat,Le,pe,T.colorSpace),B=T.isVideoTexture!==!0,ie=q.__version===void 0||J===!0,fe=ne.dataReady,Ae=S(T,Oe);le(i.TEXTURE_CUBE_MAP,T);let ce;if(_e){B&&ie&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ae,Qe,Oe.width,Oe.height);for(let te=0;te<6;te++){ce=xe[te].mipmaps;for(let Ne=0;Ne<ce.length;Ne++){let it=ce[Ne];T.format!==Gn?Le!==null?B?fe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ne,0,0,it.width,it.height,Le,it.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ne,Qe,it.width,it.height,0,it.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ne,0,0,it.width,it.height,Le,pe,it.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ne,Qe,it.width,it.height,0,Le,pe,it.data)}}}else{if(ce=T.mipmaps,B&&ie){ce.length>0&&Ae++;let te=Ze(xe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ae,Qe,te.width,te.height)}for(let te=0;te<6;te++)if(oe){B?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,xe[te].width,xe[te].height,Le,pe,xe[te].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Qe,xe[te].width,xe[te].height,0,Le,pe,xe[te].data);for(let Ne=0;Ne<ce.length;Ne++){let Lt=ce[Ne].image[te].image;B?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ne+1,0,0,Lt.width,Lt.height,Le,pe,Lt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ne+1,Qe,Lt.width,Lt.height,0,Le,pe,Lt.data)}}else{B?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Le,pe,xe[te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Qe,Le,pe,xe[te]);for(let Ne=0;Ne<ce.length;Ne++){let it=ce[Ne];B?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ne+1,0,0,Le,pe,it.image[te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ne+1,Qe,Le,pe,it.image[te])}}}g(T)&&p(i.TEXTURE_CUBE_MAP),q.__version=ne.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function Ie(I,T,V,J,ne,q){let Re=r.convert(V.format,V.colorSpace),ae=r.convert(V.type),we=y(V.internalFormat,Re,ae,V.colorSpace),_e=n.get(T),oe=n.get(V);if(oe.__renderTarget=T,!_e.__hasExternalTextures){let xe=Math.max(1,T.width>>q),Oe=Math.max(1,T.height>>q);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?t.texImage3D(ne,q,we,xe,Oe,T.depth,0,Re,ae,null):t.texImage2D(ne,q,we,xe,Oe,0,Re,ae,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),ge(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,ne,oe.__webglTexture,0,ht(T)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,ne,oe.__webglTexture,q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ve(I,T,V){if(i.bindRenderbuffer(i.RENDERBUFFER,I),T.depthBuffer){let J=T.depthTexture,ne=J&&J.isDepthTexture?J.type:null,q=_(T.stencilBuffer,ne),Re=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=ht(T);ge(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae,q,T.width,T.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae,q,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,q,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Re,i.RENDERBUFFER,I)}else{let J=T.textures;for(let ne=0;ne<J.length;ne++){let q=J[ne],Re=r.convert(q.format,q.colorSpace),ae=r.convert(q.type),we=y(q.internalFormat,Re,ae,q.colorSpace),_e=ht(T);V&&ge(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e,we,T.width,T.height):ge(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e,we,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,we,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function se(I,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(T.depthTexture);J.__renderTarget=T,(!J.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),H(T.depthTexture,0);let ne=J.__webglTexture,q=ht(T);if(T.depthTexture.format===Qr)ge(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ne,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ne,0);else if(T.depthTexture.format===uo)ge(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ne,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function ke(I){let T=n.get(I),V=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let J=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),J){let ne=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,J.removeEventListener("dispose",ne)};J.addEventListener("dispose",ne),T.__depthDisposeCallback=ne}T.__boundDepthTexture=J}if(I.depthTexture&&!T.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let J=I.texture.mipmaps;J&&J.length>0?se(T.__webglFramebuffer[0],I):se(T.__webglFramebuffer,I)}else if(V){T.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[J]),T.__webglDepthbuffer[J]===void 0)T.__webglDepthbuffer[J]=i.createRenderbuffer(),Ve(T.__webglDepthbuffer[J],I,!1);else{let ne=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=T.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,q)}}else{let J=I.texture.mipmaps;if(J&&J.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Ve(T.__webglDepthbuffer,I,!1);else{let ne=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,q)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function tt(I,T,V){let J=n.get(I);T!==void 0&&Ie(J.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&ke(I)}function N(I){let T=I.texture,V=n.get(I),J=n.get(T);I.addEventListener("dispose",E);let ne=I.textures,q=I.isWebGLCubeRenderTarget===!0,Re=ne.length>1;if(Re||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=T.version,o.memory.textures++),q){V.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(T.mipmaps&&T.mipmaps.length>0){V.__webglFramebuffer[ae]=[];for(let we=0;we<T.mipmaps.length;we++)V.__webglFramebuffer[ae][we]=i.createFramebuffer()}else V.__webglFramebuffer[ae]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){V.__webglFramebuffer=[];for(let ae=0;ae<T.mipmaps.length;ae++)V.__webglFramebuffer[ae]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Re)for(let ae=0,we=ne.length;ae<we;ae++){let _e=n.get(ne[ae]);_e.__webglTexture===void 0&&(_e.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&ge(I)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ae=0;ae<ne.length;ae++){let we=ne[ae];V.__webglColorRenderbuffer[ae]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[ae]);let _e=r.convert(we.format,we.colorSpace),oe=r.convert(we.type),xe=y(we.internalFormat,_e,oe,we.colorSpace,I.isXRRenderTarget===!0),Oe=ht(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe,xe,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,V.__webglColorRenderbuffer[ae])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Ve(V.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),le(i.TEXTURE_CUBE_MAP,T);for(let ae=0;ae<6;ae++)if(T.mipmaps&&T.mipmaps.length>0)for(let we=0;we<T.mipmaps.length;we++)Ie(V.__webglFramebuffer[ae][we],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,we);else Ie(V.__webglFramebuffer[ae],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);g(T)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let ae=0,we=ne.length;ae<we;ae++){let _e=ne[ae],oe=n.get(_e),xe=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(xe=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(xe,oe.__webglTexture),le(xe,_e),Ie(V.__webglFramebuffer,I,_e,i.COLOR_ATTACHMENT0+ae,xe,0),g(_e)&&p(xe)}t.unbindTexture()}else{let ae=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ae=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ae,J.__webglTexture),le(ae,T),T.mipmaps&&T.mipmaps.length>0)for(let we=0;we<T.mipmaps.length;we++)Ie(V.__webglFramebuffer[we],I,T,i.COLOR_ATTACHMENT0,ae,we);else Ie(V.__webglFramebuffer,I,T,i.COLOR_ATTACHMENT0,ae,0);g(T)&&p(ae),t.unbindTexture()}I.depthBuffer&&ke(I)}function qe(I){let T=I.textures;for(let V=0,J=T.length;V<J;V++){let ne=T[V];if(g(ne)){let q=v(I),Re=n.get(ne).__webglTexture;t.bindTexture(q,Re),p(q),t.unbindTexture()}}}let Se=[],ue=[];function ye(I){if(I.samples>0){if(ge(I)===!1){let T=I.textures,V=I.width,J=I.height,ne=i.COLOR_BUFFER_BIT,q=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=n.get(I),ae=T.length>1;if(ae)for(let _e=0;_e<T.length;_e++)t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer);let we=I.texture.mipmaps;we&&we.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let _e=0;_e<T.length;_e++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),ae){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Re.__webglColorRenderbuffer[_e]);let oe=n.get(T[_e]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,oe,0)}i.blitFramebuffer(0,0,V,J,0,0,V,J,ne,i.NEAREST),c===!0&&(Se.length=0,ue.length=0,Se.push(i.COLOR_ATTACHMENT0+_e),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Se.push(q),ue.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ue)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Se))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ae)for(let _e=0;_e<T.length;_e++){t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,Re.__webglColorRenderbuffer[_e]);let oe=n.get(T[_e]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,oe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let T=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function ht(I){return Math.min(s.maxSamples,I.samples)}function ge(I){let T=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ve(I){let T=o.render.frame;h.get(I)!==T&&(h.set(I,T),I.update())}function Je(I,T){let V=I.colorSpace,J=I.format,ne=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||V!==ln&&V!==rs&&(gt.getTransfer(V)===Tt?(J!==Gn||ne!==Hn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),T}function Ze(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=X,this.resetTextureUnits=F,this.setTexture2D=H,this.setTexture2DArray=k,this.setTexture3D=Y,this.setTextureCube=O,this.rebindTextures=tt,this.setupRenderTarget=N,this.updateRenderTargetMipmap=qe,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=ke,this.setupFrameBufferTexture=Ie,this.useMultisampledRTT=ge}function Vv(i,e){function t(n,s=rs){let r,o=gt.getTransfer(s);if(n===Hn)return i.UNSIGNED_BYTE;if(n===pl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ml)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Cu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Iu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Eu)return i.BYTE;if(n===Ru)return i.SHORT;if(n===lo)return i.UNSIGNED_SHORT;if(n===dl)return i.INT;if(n===Rs)return i.UNSIGNED_INT;if(n===ni)return i.FLOAT;if(n===Cs)return i.HALF_FLOAT;if(n===Pu)return i.ALPHA;if(n===Lu)return i.RGB;if(n===Gn)return i.RGBA;if(n===Qr)return i.DEPTH_COMPONENT;if(n===uo)return i.DEPTH_STENCIL;if(n===fo)return i.RED;if(n===gl)return i.RED_INTEGER;if(n===Du)return i.RG;if(n===xl)return i.RG_INTEGER;if(n===_l)return i.RGBA_INTEGER;if(n===Ea||n===Ra||n===Ca||n===Ia)if(o===Tt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ea)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ea)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ia)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yl||n===vl||n===Ml||n===bl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ml)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Sl||n===Tl||n===wl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Sl||n===Tl)return o===Tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===wl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Al||n===El||n===Rl||n===Cl||n===Il||n===Pl||n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===Bl||n===kl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Al)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===El)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Rl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Cl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Il)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Pl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ll)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Dl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Nl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ul)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ol)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Bl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===kl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===zl||n===Vl||n===Hl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===zl)return o===Tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Hl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Gl||n===Wl||n===Xl||n===ql)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Gl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Wl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Xl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ql)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ho?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Hv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Gv=`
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

}`,nf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ua(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new hn({vertexShader:Hv,fragmentShader:Gv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new lt(new xi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},sf=class extends Ji{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,m=null,x=typeof XRWebGLBinding<"u",g=new nf,p={},v=t.getContextAttributes(),y=null,_=null,S=[],w=[],E=new Ce,R=null,M=new Bt;M.viewport=new dt;let b=new Bt;b.viewport=new dt;let P=[M,b],F=new tl,X=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let re=S[$];return re===void 0&&(re=new io,S[$]=re),re.getTargetRaySpace()},this.getControllerGrip=function($){let re=S[$];return re===void 0&&(re=new io,S[$]=re),re.getGripSpace()},this.getHand=function($){let re=S[$];return re===void 0&&(re=new io,S[$]=re),re.getHandSpace()};function H($){let re=w.indexOf($.inputSource);if(re===-1)return;let Ie=S[re];Ie!==void 0&&(Ie.update($.inputSource,$.frame,l||o),Ie.dispatchEvent({type:$.type,data:$.inputSource}))}function k(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",Y);for(let $=0;$<S.length;$++){let re=w[$];re!==null&&(w[$]=null,S[$].disconnect(re))}X=null,L=null,g.reset();for(let $ in p)delete p[$];e.setRenderTarget(y),d=null,f=null,u=null,s=null,_=null,Be.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",k),s.addEventListener("inputsourceschange",Y),v.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ie=null,Ve=null,se=null;v.depth&&(se=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ie=v.stencil?uo:Qr,Ve=v.stencil?ho:Rs);let ke={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(ke),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new Rn(f.textureWidth,f.textureHeight,{format:Gn,type:Hn,depthTexture:new ha(f.textureWidth,f.textureHeight,Ve,void 0,void 0,void 0,void 0,void 0,void 0,Ie),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Ie={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Ie),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Rn(d.framebufferWidth,d.framebufferHeight,{format:Gn,type:Hn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Be.setContext(s),Be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Y($){for(let re=0;re<$.removed.length;re++){let Ie=$.removed[re],Ve=w.indexOf(Ie);Ve>=0&&(w[Ve]=null,S[Ve].disconnect(Ie))}for(let re=0;re<$.added.length;re++){let Ie=$.added[re],Ve=w.indexOf(Ie);if(Ve===-1){for(let ke=0;ke<S.length;ke++)if(ke>=w.length){w.push(Ie),Ve=ke;break}else if(w[ke]===null){w[ke]=Ie,Ve=ke;break}if(Ve===-1)break}let se=S[Ve];se&&se.connect(Ie)}}let O=new C,Q=new C;function j($,re,Ie){O.setFromMatrixPosition(re.matrixWorld),Q.setFromMatrixPosition(Ie.matrixWorld);let Ve=O.distanceTo(Q),se=re.projectionMatrix.elements,ke=Ie.projectionMatrix.elements,tt=se[14]/(se[10]-1),N=se[14]/(se[10]+1),qe=(se[9]+1)/se[5],Se=(se[9]-1)/se[5],ue=(se[8]-1)/se[0],ye=(ke[8]+1)/ke[0],ht=tt*ue,ge=tt*ye,ve=Ve/(-ue+ye),Je=ve*-ue;if(re.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Je),$.translateZ(ve),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),se[10]===-1)$.projectionMatrix.copy(re.projectionMatrix),$.projectionMatrixInverse.copy(re.projectionMatrixInverse);else{let Ze=tt+ve,I=N+ve,T=ht-Je,V=ge+(Ve-Je),J=qe*N/I*Ze,ne=Se*N/I*Ze;$.projectionMatrix.makePerspective(T,V,J,ne,Ze,I),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function he($,re){re===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(re.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let re=$.near,Ie=$.far;g.texture!==null&&(g.depthNear>0&&(re=g.depthNear),g.depthFar>0&&(Ie=g.depthFar)),F.near=b.near=M.near=re,F.far=b.far=M.far=Ie,(X!==F.near||L!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),X=F.near,L=F.far),F.layers.mask=$.layers.mask|6,M.layers.mask=F.layers.mask&3,b.layers.mask=F.layers.mask&5;let Ve=$.parent,se=F.cameras;he(F,Ve);for(let ke=0;ke<se.length;ke++)he(se[ke],Ve);se.length===2?j(F,M,b):F.projectionMatrix.copy(M.projectionMatrix),le($,F,Ve)};function le($,re,Ie){Ie===null?$.matrix.copy(re.matrixWorld):($.matrix.copy(Ie.matrixWorld),$.matrix.invert(),$.matrix.multiply(re.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(re.projectionMatrix),$.projectionMatrixInverse.copy(re.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Js*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function($){c=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function($){return p[$]};let Pe=null;function nt($,re){if(h=re.getViewerPose(l||o),m=re,h!==null){let Ie=h.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let Ve=!1;Ie.length!==F.cameras.length&&(F.cameras.length=0,Ve=!0);for(let N=0;N<Ie.length;N++){let qe=Ie[N],Se=null;if(d!==null)Se=d.getViewport(qe);else{let ye=u.getViewSubImage(f,qe);Se=ye.viewport,N===0&&(e.setRenderTargetTextures(_,ye.colorTexture,ye.depthStencilTexture),e.setRenderTarget(_))}let ue=P[N];ue===void 0&&(ue=new Bt,ue.layers.enable(N),ue.viewport=new dt,P[N]=ue),ue.matrix.fromArray(qe.transform.matrix),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.projectionMatrix.fromArray(qe.projectionMatrix),ue.projectionMatrixInverse.copy(ue.projectionMatrix).invert(),ue.viewport.set(Se.x,Se.y,Se.width,Se.height),N===0&&(F.matrix.copy(ue.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Ve===!0&&F.cameras.push(ue)}let se=s.enabledFeatures;if(se&&se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let N=u.getDepthInformation(Ie[0]);N&&N.isValid&&N.texture&&g.init(N,s.renderState)}if(se&&se.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let N=0;N<Ie.length;N++){let qe=Ie[N].camera;if(qe){let Se=p[qe];Se||(Se=new ua,p[qe]=Se);let ue=u.getCameraImage(qe);Se.sourceTexture=ue}}}}for(let Ie=0;Ie<S.length;Ie++){let Ve=w[Ie],se=S[Ie];Ve!==null&&se!==void 0&&se.update(Ve,re,l||o)}Pe&&Pe($,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),m=null}let Be=new Sm;Be.setAnimationLoop(nt),this.setAnimationLoop=function($){Pe=$},this.dispose=function(){}}},gr=new Qn,Wv=new We;function Xv(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,ku(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,v,y,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,v,y):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===un&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===un&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let v=e.get(p),y=v.envMap,_=v.envMapRotation;y&&(g.envMap.value=y,gr.copy(_),gr.x*=-1,gr.y*=-1,gr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(gr.y*=-1,gr.z*=-1),g.envMapRotation.value.setFromMatrix4(Wv.makeRotationFromEuler(gr)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,v,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=y*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,v){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===un&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let v=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function qv(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,y){let _=y.program;n.uniformBlockBinding(v,_)}function l(v,y){let _=s[v.id];_===void 0&&(m(v),_=h(v),s[v.id]=_,v.addEventListener("dispose",g));let S=y.program;n.updateUBOMapping(v,S);let w=e.render.frame;r[v.id]!==w&&(f(v),r[v.id]=w)}function h(v){let y=u();v.__bindingPointIndex=y;let _=i.createBuffer(),S=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,S,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,_),_}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let y=s[v.id],_=v.uniforms,S=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let w=0,E=_.length;w<E;w++){let R=Array.isArray(_[w])?_[w]:[_[w]];for(let M=0,b=R.length;M<b;M++){let P=R[M];if(d(P,w,M,S)===!0){let F=P.__offset,X=Array.isArray(P.value)?P.value:[P.value],L=0;for(let H=0;H<X.length;H++){let k=X[H],Y=x(k);typeof k=="number"||typeof k=="boolean"?(P.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,F+L,P.__data)):k.isMatrix3?(P.__data[0]=k.elements[0],P.__data[1]=k.elements[1],P.__data[2]=k.elements[2],P.__data[3]=0,P.__data[4]=k.elements[3],P.__data[5]=k.elements[4],P.__data[6]=k.elements[5],P.__data[7]=0,P.__data[8]=k.elements[6],P.__data[9]=k.elements[7],P.__data[10]=k.elements[8],P.__data[11]=0):(k.toArray(P.__data,L),L+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,y,_,S){let w=v.value,E=y+"_"+_;if(S[E]===void 0)return typeof w=="number"||typeof w=="boolean"?S[E]=w:S[E]=w.clone(),!0;{let R=S[E];if(typeof w=="number"||typeof w=="boolean"){if(R!==w)return S[E]=w,!0}else if(R.equals(w)===!1)return R.copy(w),!0}return!1}function m(v){let y=v.uniforms,_=0,S=16;for(let E=0,R=y.length;E<R;E++){let M=Array.isArray(y[E])?y[E]:[y[E]];for(let b=0,P=M.length;b<P;b++){let F=M[b],X=Array.isArray(F.value)?F.value:[F.value];for(let L=0,H=X.length;L<H;L++){let k=X[L],Y=x(k),O=_%S,Q=O%Y.boundary,j=O+Q;_+=Q,j!==0&&S-j<Y.storage&&(_+=S-j),F.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=_,_+=Y.storage}}}let w=_%S;return w>0&&(_+=S-w),v.__size=_,v.__cache={},this}function x(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function g(v){let y=v.target;y.removeEventListener("dispose",g);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var $l=class{constructor(e={}){let{canvas:t=Kp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,v=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ss,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,S=!1;this._outputColorSpace=Ut;let w=0,E=0,R=null,M=-1,b=null,P=new dt,F=new dt,X=null,L=new Ue(0),H=0,k=t.width,Y=t.height,O=1,Q=null,j=null,he=new dt(0,0,k,Y),le=new dt(0,0,k,Y),Pe=!1,nt=new ws,Be=!1,$=!1,re=new We,Ie=new C,Ve=new dt,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ke=!1;function tt(){return R===null?O:1}let N=n;function qe(A,G){return t.getContext(A,G)}try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",fe,!1),t.addEventListener("webglcontextrestored",Ae,!1),t.addEventListener("webglcontextcreationerror",ce,!1),N===null){let G="webgl2";if(N=qe(G,A),N===null)throw qe(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Se,ue,ye,ht,ge,ve,Je,Ze,I,T,V,J,ne,q,Re,ae,we,_e,oe,xe,Oe,Le,pe,Qe;function B(){Se=new hy(N),Se.init(),Le=new Vv(N,Se),ue=new iy(N,Se,e,Le),ye=new kv(N,Se),ue.reversedDepthBuffer&&f&&ye.buffers.depth.setReversed(!0),ht=new dy(N),ge=new Av,ve=new zv(N,Se,ye,ge,ue,Le,ht),Je=new ry(_),Ze=new ly(_),I=new yx(N),pe=new ty(N,I),T=new uy(N,I,ht,pe),V=new my(N,T,I,ht),oe=new py(N,ue,ve),ae=new sy(ge),J=new wv(_,Je,Ze,Se,ue,pe,ae),ne=new Xv(_,ge),q=new Rv,Re=new Nv(Se),_e=new ey(_,Je,Ze,ye,V,d,c),we=new Ov(_,V,ue),Qe=new qv(N,ht,ue,ye),xe=new ny(N,Se,ht),Oe=new fy(N,Se,ht),ht.programs=J.programs,_.capabilities=ue,_.extensions=Se,_.properties=ge,_.renderLists=q,_.shadowMap=we,_.state=ye,_.info=ht}B();let ie=new sf(_,N);this.xr=ie,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let A=Se.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Se.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(A){A!==void 0&&(O=A,this.setSize(k,Y,!1))},this.getSize=function(A){return A.set(k,Y)},this.setSize=function(A,G,K=!0){if(ie.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=A,Y=G,t.width=Math.floor(A*O),t.height=Math.floor(G*O),K===!0&&(t.style.width=A+"px",t.style.height=G+"px"),this.setViewport(0,0,A,G)},this.getDrawingBufferSize=function(A){return A.set(k*O,Y*O).floor()},this.setDrawingBufferSize=function(A,G,K){k=A,Y=G,O=K,t.width=Math.floor(A*K),t.height=Math.floor(G*K),this.setViewport(0,0,A,G)},this.getCurrentViewport=function(A){return A.copy(P)},this.getViewport=function(A){return A.copy(he)},this.setViewport=function(A,G,K,Z){A.isVector4?he.set(A.x,A.y,A.z,A.w):he.set(A,G,K,Z),ye.viewport(P.copy(he).multiplyScalar(O).round())},this.getScissor=function(A){return A.copy(le)},this.setScissor=function(A,G,K,Z){A.isVector4?le.set(A.x,A.y,A.z,A.w):le.set(A,G,K,Z),ye.scissor(F.copy(le).multiplyScalar(O).round())},this.getScissorTest=function(){return Pe},this.setScissorTest=function(A){ye.setScissorTest(Pe=A)},this.setOpaqueSort=function(A){Q=A},this.setTransparentSort=function(A){j=A},this.getClearColor=function(A){return A.copy(_e.getClearColor())},this.setClearColor=function(){_e.setClearColor(...arguments)},this.getClearAlpha=function(){return _e.getClearAlpha()},this.setClearAlpha=function(){_e.setClearAlpha(...arguments)},this.clear=function(A=!0,G=!0,K=!0){let Z=0;if(A){let W=!1;if(R!==null){let de=R.texture.format;W=de===_l||de===xl||de===gl}if(W){let de=R.texture.type,Ee=de===Hn||de===Rs||de===lo||de===ho||de===pl||de===ml,Fe=_e.getClearColor(),De=_e.getClearAlpha(),Ye=Fe.r,je=Fe.g,He=Fe.b;Ee?(m[0]=Ye,m[1]=je,m[2]=He,m[3]=De,N.clearBufferuiv(N.COLOR,0,m)):(x[0]=Ye,x[1]=je,x[2]=He,x[3]=De,N.clearBufferiv(N.COLOR,0,x))}else Z|=N.COLOR_BUFFER_BIT}G&&(Z|=N.DEPTH_BUFFER_BIT),K&&(Z|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",fe,!1),t.removeEventListener("webglcontextrestored",Ae,!1),t.removeEventListener("webglcontextcreationerror",ce,!1),_e.dispose(),q.dispose(),Re.dispose(),ge.dispose(),Je.dispose(),Ze.dispose(),V.dispose(),pe.dispose(),Qe.dispose(),J.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",wi),ie.removeEventListener("sessionend",md),ks.stop()};function fe(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Ae(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let A=ht.autoReset,G=we.enabled,K=we.autoUpdate,Z=we.needsUpdate,W=we.type;B(),ht.autoReset=A,we.enabled=G,we.autoUpdate=K,we.needsUpdate=Z,we.type=W}function ce(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function te(A){let G=A.target;G.removeEventListener("dispose",te),Ne(G)}function Ne(A){it(A),ge.remove(A)}function it(A){let G=ge.get(A).programs;G!==void 0&&(G.forEach(function(K){J.releaseProgram(K)}),A.isShaderMaterial&&J.releaseShaderCache(A))}this.renderBufferDirect=function(A,G,K,Z,W,de){G===null&&(G=se);let Ee=W.isMesh&&W.matrixWorld.determinant()<0,Fe=rg(A,G,K,Z,W);ye.setMaterial(Z,Ee);let De=K.index,Ye=1;if(Z.wireframe===!0){if(De=T.getWireframeAttribute(K),De===void 0)return;Ye=2}let je=K.drawRange,He=K.attributes.position,mt=je.start*Ye,At=(je.start+je.count)*Ye;de!==null&&(mt=Math.max(mt,de.start*Ye),At=Math.min(At,(de.start+de.count)*Ye)),De!==null?(mt=Math.max(mt,0),At=Math.min(At,De.count)):He!=null&&(mt=Math.max(mt,0),At=Math.min(At,He.count));let qt=At-mt;if(qt<0||qt===1/0)return;pe.setup(W,Z,Fe,K,De);let Nt,It=xe;if(De!==null&&(Nt=I.get(De),It=Oe,It.setIndex(Nt)),W.isMesh)Z.wireframe===!0?(ye.setLineWidth(Z.wireframeLinewidth*tt()),It.setMode(N.LINES)):It.setMode(N.TRIANGLES);else if(W.isLine){let Ge=Z.linewidth;Ge===void 0&&(Ge=1),ye.setLineWidth(Ge*tt()),W.isLineSegments?It.setMode(N.LINES):W.isLineLoop?It.setMode(N.LINE_LOOP):It.setMode(N.LINE_STRIP)}else W.isPoints?It.setMode(N.POINTS):W.isSprite&&It.setMode(N.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)to("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),It.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(Se.get("WEBGL_multi_draw"))It.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Ge=W._multiDrawStarts,Vt=W._multiDrawCounts,_t=W._multiDrawCount,Un=De?I.get(De).bytesPerElement:1,Lr=ge.get(Z).currentProgram.getUniforms();for(let Fn=0;Fn<_t;Fn++)Lr.setValue(N,"_gl_DrawID",Fn),It.render(Ge[Fn]/Un,Vt[Fn])}else if(W.isInstancedMesh)It.renderInstances(mt,qt,W.count);else if(K.isInstancedBufferGeometry){let Ge=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Vt=Math.min(K.instanceCount,Ge);It.renderInstances(mt,qt,Vt)}else It.render(mt,qt)};function Lt(A,G,K){A.transparent===!0&&A.side===Kt&&A.forceSinglePass===!1?(A.side=un,A.needsUpdate=!0,Qa(A,G,K),A.side=rn,A.needsUpdate=!0,Qa(A,G,K),A.side=Kt):Qa(A,G,K)}this.compile=function(A,G,K=null){K===null&&(K=A),p=Re.get(K),p.init(G),y.push(p),K.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),A!==K&&A.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),p.setupLights();let Z=new Set;return A.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let de=W.material;if(de)if(Array.isArray(de))for(let Ee=0;Ee<de.length;Ee++){let Fe=de[Ee];Lt(Fe,K,W),Z.add(Fe)}else Lt(de,K,W),Z.add(de)}),p=y.pop(),Z},this.compileAsync=function(A,G,K=null){let Z=this.compile(A,G,K);return new Promise(W=>{function de(){if(Z.forEach(function(Ee){ge.get(Ee).currentProgram.isReady()&&Z.delete(Ee)}),Z.size===0){W(A);return}setTimeout(de,10)}Se.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let Mt=null;function Hi(A){Mt&&Mt(A)}function wi(){ks.stop()}function md(){ks.start()}let ks=new Sm;ks.setAnimationLoop(Hi),typeof self<"u"&&ks.setContext(self),this.setAnimationLoop=function(A){Mt=A,ie.setAnimationLoop(A),A===null?ks.stop():ks.start()},ie.addEventListener("sessionstart",wi),ie.addEventListener("sessionend",md),this.render=function(A,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(G),G=ie.getCamera()),A.isScene===!0&&A.onBeforeRender(_,A,G,R),p=Re.get(A,y.length),p.init(G),y.push(p),re.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),nt.setFromProjectionMatrix(re,mi,G.reversedDepth),$=this.localClippingEnabled,Be=ae.init(this.clippingPlanes,$),g=q.get(A,v.length),g.init(),v.push(g),ie.enabled===!0&&ie.isPresenting===!0){let de=_.xr.getDepthSensingMesh();de!==null&&Lh(de,G,-1/0,_.sortObjects)}Lh(A,G,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(Q,j),ke=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,ke&&_e.addToRenderList(g,A),this.info.render.frame++,Be===!0&&ae.beginShadows();let K=p.state.shadowsArray;we.render(K,A,G),Be===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=g.opaque,W=g.transmissive;if(p.setupLights(),G.isArrayCamera){let de=G.cameras;if(W.length>0)for(let Ee=0,Fe=de.length;Ee<Fe;Ee++){let De=de[Ee];xd(Z,W,A,De)}ke&&_e.render(A);for(let Ee=0,Fe=de.length;Ee<Fe;Ee++){let De=de[Ee];gd(g,A,De,De.viewport)}}else W.length>0&&xd(Z,W,A,G),ke&&_e.render(A),gd(g,A,G);R!==null&&E===0&&(ve.updateMultisampleRenderTarget(R),ve.updateRenderTargetMipmap(R)),A.isScene===!0&&A.onAfterRender(_,A,G),pe.resetDefaultState(),M=-1,b=null,y.pop(),y.length>0?(p=y[y.length-1],Be===!0&&ae.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function Lh(A,G,K,Z){if(A.visible===!1)return;if(A.layers.test(G.layers)){if(A.isGroup)K=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(G);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||nt.intersectsSprite(A)){Z&&Ve.setFromMatrixPosition(A.matrixWorld).applyMatrix4(re);let Ee=V.update(A),Fe=A.material;Fe.visible&&g.push(A,Ee,Fe,K,Ve.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||nt.intersectsObject(A))){let Ee=V.update(A),Fe=A.material;if(Z&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ve.copy(A.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),Ve.copy(Ee.boundingSphere.center)),Ve.applyMatrix4(A.matrixWorld).applyMatrix4(re)),Array.isArray(Fe)){let De=Ee.groups;for(let Ye=0,je=De.length;Ye<je;Ye++){let He=De[Ye],mt=Fe[He.materialIndex];mt&&mt.visible&&g.push(A,Ee,mt,K,Ve.z,He)}}else Fe.visible&&g.push(A,Ee,Fe,K,Ve.z,null)}}let de=A.children;for(let Ee=0,Fe=de.length;Ee<Fe;Ee++)Lh(de[Ee],G,K,Z)}function gd(A,G,K,Z){let W=A.opaque,de=A.transmissive,Ee=A.transparent;p.setupLightsView(K),Be===!0&&ae.setGlobalState(_.clippingPlanes,K),Z&&ye.viewport(P.copy(Z)),W.length>0&&$a(W,G,K),de.length>0&&$a(de,G,K),Ee.length>0&&$a(Ee,G,K),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function xd(A,G,K,Z){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Z.id]===void 0&&(p.state.transmissionRenderTarget[Z.id]=new Rn(1,1,{generateMipmaps:!0,type:Se.has("EXT_color_buffer_half_float")||Se.has("EXT_color_buffer_float")?Cs:Hn,minFilter:yi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:gt.workingColorSpace}));let de=p.state.transmissionRenderTarget[Z.id],Ee=Z.viewport||P;de.setSize(Ee.z*_.transmissionResolutionScale,Ee.w*_.transmissionResolutionScale);let Fe=_.getRenderTarget(),De=_.getActiveCubeFace(),Ye=_.getActiveMipmapLevel();_.setRenderTarget(de),_.getClearColor(L),H=_.getClearAlpha(),H<1&&_.setClearColor(16777215,.5),_.clear(),ke&&_e.render(K);let je=_.toneMapping;_.toneMapping=ss;let He=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),p.setupLightsView(Z),Be===!0&&ae.setGlobalState(_.clippingPlanes,Z),$a(A,K,Z),ve.updateMultisampleRenderTarget(de),ve.updateRenderTargetMipmap(de),Se.has("WEBGL_multisampled_render_to_texture")===!1){let mt=!1;for(let At=0,qt=G.length;At<qt;At++){let Nt=G[At],It=Nt.object,Ge=Nt.geometry,Vt=Nt.material,_t=Nt.group;if(Vt.side===Kt&&It.layers.test(Z.layers)){let Un=Vt.side;Vt.side=un,Vt.needsUpdate=!0,_d(It,K,Z,Ge,Vt,_t),Vt.side=Un,Vt.needsUpdate=!0,mt=!0}}mt===!0&&(ve.updateMultisampleRenderTarget(de),ve.updateRenderTargetMipmap(de))}_.setRenderTarget(Fe,De,Ye),_.setClearColor(L,H),He!==void 0&&(Z.viewport=He),_.toneMapping=je}function $a(A,G,K){let Z=G.isScene===!0?G.overrideMaterial:null;for(let W=0,de=A.length;W<de;W++){let Ee=A[W],Fe=Ee.object,De=Ee.geometry,Ye=Ee.group,je=Ee.material;je.allowOverride===!0&&Z!==null&&(je=Z),Fe.layers.test(K.layers)&&_d(Fe,G,K,De,je,Ye)}}function _d(A,G,K,Z,W,de){A.onBeforeRender(_,G,K,Z,W,de),A.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),W.onBeforeRender(_,G,K,Z,A,de),W.transparent===!0&&W.side===Kt&&W.forceSinglePass===!1?(W.side=un,W.needsUpdate=!0,_.renderBufferDirect(K,G,Z,W,A,de),W.side=rn,W.needsUpdate=!0,_.renderBufferDirect(K,G,Z,W,A,de),W.side=Kt):_.renderBufferDirect(K,G,Z,W,A,de),A.onAfterRender(_,G,K,Z,W,de)}function Qa(A,G,K){G.isScene!==!0&&(G=se);let Z=ge.get(A),W=p.state.lights,de=p.state.shadowsArray,Ee=W.state.version,Fe=J.getParameters(A,W.state,de,G,K),De=J.getProgramCacheKey(Fe),Ye=Z.programs;Z.environment=A.isMeshStandardMaterial?G.environment:null,Z.fog=G.fog,Z.envMap=(A.isMeshStandardMaterial?Ze:Je).get(A.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&A.envMap===null?G.environmentRotation:A.envMapRotation,Ye===void 0&&(A.addEventListener("dispose",te),Ye=new Map,Z.programs=Ye);let je=Ye.get(De);if(je!==void 0){if(Z.currentProgram===je&&Z.lightsStateVersion===Ee)return vd(A,Fe),je}else Fe.uniforms=J.getUniforms(A),A.onBeforeCompile(Fe,_),je=J.acquireProgram(Fe,De),Ye.set(De,je),Z.uniforms=Fe.uniforms;let He=Z.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(He.clippingPlanes=ae.uniform),vd(A,Fe),Z.needsLights=ag(A),Z.lightsStateVersion=Ee,Z.needsLights&&(He.ambientLightColor.value=W.state.ambient,He.lightProbe.value=W.state.probe,He.directionalLights.value=W.state.directional,He.directionalLightShadows.value=W.state.directionalShadow,He.spotLights.value=W.state.spot,He.spotLightShadows.value=W.state.spotShadow,He.rectAreaLights.value=W.state.rectArea,He.ltc_1.value=W.state.rectAreaLTC1,He.ltc_2.value=W.state.rectAreaLTC2,He.pointLights.value=W.state.point,He.pointLightShadows.value=W.state.pointShadow,He.hemisphereLights.value=W.state.hemi,He.directionalShadowMap.value=W.state.directionalShadowMap,He.directionalShadowMatrix.value=W.state.directionalShadowMatrix,He.spotShadowMap.value=W.state.spotShadowMap,He.spotLightMatrix.value=W.state.spotLightMatrix,He.spotLightMap.value=W.state.spotLightMap,He.pointShadowMap.value=W.state.pointShadowMap,He.pointShadowMatrix.value=W.state.pointShadowMatrix),Z.currentProgram=je,Z.uniformsList=null,je}function yd(A){if(A.uniformsList===null){let G=A.currentProgram.getUniforms();A.uniformsList=_o.seqWithValue(G.seq,A.uniforms)}return A.uniformsList}function vd(A,G){let K=ge.get(A);K.outputColorSpace=G.outputColorSpace,K.batching=G.batching,K.batchingColor=G.batchingColor,K.instancing=G.instancing,K.instancingColor=G.instancingColor,K.instancingMorph=G.instancingMorph,K.skinning=G.skinning,K.morphTargets=G.morphTargets,K.morphNormals=G.morphNormals,K.morphColors=G.morphColors,K.morphTargetsCount=G.morphTargetsCount,K.numClippingPlanes=G.numClippingPlanes,K.numIntersection=G.numClipIntersection,K.vertexAlphas=G.vertexAlphas,K.vertexTangents=G.vertexTangents,K.toneMapping=G.toneMapping}function rg(A,G,K,Z,W){G.isScene!==!0&&(G=se),ve.resetTextureUnits();let de=G.fog,Ee=Z.isMeshStandardMaterial?G.environment:null,Fe=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:ln,De=(Z.isMeshStandardMaterial?Ze:Je).get(Z.envMap||Ee),Ye=Z.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,je=!!K.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),He=!!K.morphAttributes.position,mt=!!K.morphAttributes.normal,At=!!K.morphAttributes.color,qt=ss;Z.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(qt=_.toneMapping);let Nt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,It=Nt!==void 0?Nt.length:0,Ge=ge.get(Z),Vt=p.state.lights;if(Be===!0&&($===!0||A!==b)){let Sn=A===b&&Z.id===M;ae.setState(Z,A,Sn)}let _t=!1;Z.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==Vt.state.version||Ge.outputColorSpace!==Fe||W.isBatchedMesh&&Ge.batching===!1||!W.isBatchedMesh&&Ge.batching===!0||W.isBatchedMesh&&Ge.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Ge.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Ge.instancing===!1||!W.isInstancedMesh&&Ge.instancing===!0||W.isSkinnedMesh&&Ge.skinning===!1||!W.isSkinnedMesh&&Ge.skinning===!0||W.isInstancedMesh&&Ge.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ge.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ge.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ge.instancingMorph===!1&&W.morphTexture!==null||Ge.envMap!==De||Z.fog===!0&&Ge.fog!==de||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==ae.numPlanes||Ge.numIntersection!==ae.numIntersection)||Ge.vertexAlphas!==Ye||Ge.vertexTangents!==je||Ge.morphTargets!==He||Ge.morphNormals!==mt||Ge.morphColors!==At||Ge.toneMapping!==qt||Ge.morphTargetsCount!==It)&&(_t=!0):(_t=!0,Ge.__version=Z.version);let Un=Ge.currentProgram;_t===!0&&(Un=Qa(Z,G,W));let Lr=!1,Fn=!1,Fo=!1,Ht=Un.getUniforms(),Zn=Ge.uniforms;if(ye.useProgram(Un.program)&&(Lr=!0,Fn=!0,Fo=!0),Z.id!==M&&(M=Z.id,Fn=!0),Lr||b!==A){ye.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Ht.setValue(N,"projectionMatrix",A.projectionMatrix),Ht.setValue(N,"viewMatrix",A.matrixWorldInverse);let En=Ht.map.cameraPosition;En!==void 0&&En.setValue(N,Ie.setFromMatrixPosition(A.matrixWorld)),ue.logarithmicDepthBuffer&&Ht.setValue(N,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Ht.setValue(N,"isOrthographic",A.isOrthographicCamera===!0),b!==A&&(b=A,Fn=!0,Fo=!0)}if(W.isSkinnedMesh){Ht.setOptional(N,W,"bindMatrix"),Ht.setOptional(N,W,"bindMatrixInverse");let Sn=W.skeleton;Sn&&(Sn.boneTexture===null&&Sn.computeBoneTexture(),Ht.setValue(N,"boneTexture",Sn.boneTexture,ve))}W.isBatchedMesh&&(Ht.setOptional(N,W,"batchingTexture"),Ht.setValue(N,"batchingTexture",W._matricesTexture,ve),Ht.setOptional(N,W,"batchingIdTexture"),Ht.setValue(N,"batchingIdTexture",W._indirectTexture,ve),Ht.setOptional(N,W,"batchingColorTexture"),W._colorsTexture!==null&&Ht.setValue(N,"batchingColorTexture",W._colorsTexture,ve));let Jn=K.morphAttributes;if((Jn.position!==void 0||Jn.normal!==void 0||Jn.color!==void 0)&&oe.update(W,K,Un),(Fn||Ge.receiveShadow!==W.receiveShadow)&&(Ge.receiveShadow=W.receiveShadow,Ht.setValue(N,"receiveShadow",W.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(Zn.envMap.value=De,Zn.flipEnvMap.value=De.isCubeTexture&&De.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&G.environment!==null&&(Zn.envMapIntensity.value=G.environmentIntensity),Fn&&(Ht.setValue(N,"toneMappingExposure",_.toneMappingExposure),Ge.needsLights&&og(Zn,Fo),de&&Z.fog===!0&&ne.refreshFogUniforms(Zn,de),ne.refreshMaterialUniforms(Zn,Z,O,Y,p.state.transmissionRenderTarget[A.id]),_o.upload(N,yd(Ge),Zn,ve)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(_o.upload(N,yd(Ge),Zn,ve),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Ht.setValue(N,"center",W.center),Ht.setValue(N,"modelViewMatrix",W.modelViewMatrix),Ht.setValue(N,"normalMatrix",W.normalMatrix),Ht.setValue(N,"modelMatrix",W.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let Sn=Z.uniformsGroups;for(let En=0,Dh=Sn.length;En<Dh;En++){let zs=Sn[En];Qe.update(zs,Un),Qe.bind(zs,Un)}}return Un}function og(A,G){A.ambientLightColor.needsUpdate=G,A.lightProbe.needsUpdate=G,A.directionalLights.needsUpdate=G,A.directionalLightShadows.needsUpdate=G,A.pointLights.needsUpdate=G,A.pointLightShadows.needsUpdate=G,A.spotLights.needsUpdate=G,A.spotLightShadows.needsUpdate=G,A.rectAreaLights.needsUpdate=G,A.hemisphereLights.needsUpdate=G}function ag(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(A,G,K){let Z=ge.get(A);Z.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),ge.get(A.texture).__webglTexture=G,ge.get(A.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:K,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,G){let K=ge.get(A);K.__webglFramebuffer=G,K.__useDefaultFramebuffer=G===void 0};let cg=N.createFramebuffer();this.setRenderTarget=function(A,G=0,K=0){R=A,w=G,E=K;let Z=!0,W=null,de=!1,Ee=!1;if(A){let De=ge.get(A);if(De.__useDefaultFramebuffer!==void 0)ye.bindFramebuffer(N.FRAMEBUFFER,null),Z=!1;else if(De.__webglFramebuffer===void 0)ve.setupRenderTarget(A);else if(De.__hasExternalTextures)ve.rebindTextures(A,ge.get(A.texture).__webglTexture,ge.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let He=A.depthTexture;if(De.__boundDepthTexture!==He){if(He!==null&&ge.has(He)&&(A.width!==He.image.width||A.height!==He.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ve.setupDepthRenderbuffer(A)}}let Ye=A.texture;(Ye.isData3DTexture||Ye.isDataArrayTexture||Ye.isCompressedArrayTexture)&&(Ee=!0);let je=ge.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(je[G])?W=je[G][K]:W=je[G],de=!0):A.samples>0&&ve.useMultisampledRTT(A)===!1?W=ge.get(A).__webglMultisampledFramebuffer:Array.isArray(je)?W=je[K]:W=je,P.copy(A.viewport),F.copy(A.scissor),X=A.scissorTest}else P.copy(he).multiplyScalar(O).floor(),F.copy(le).multiplyScalar(O).floor(),X=Pe;if(K!==0&&(W=cg),ye.bindFramebuffer(N.FRAMEBUFFER,W)&&Z&&ye.drawBuffers(A,W),ye.viewport(P),ye.scissor(F),ye.setScissorTest(X),de){let De=ge.get(A.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+G,De.__webglTexture,K)}else if(Ee){let De=G;for(let Ye=0;Ye<A.textures.length;Ye++){let je=ge.get(A.textures[Ye]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Ye,je.__webglTexture,K,De)}}else if(A!==null&&K!==0){let De=ge.get(A.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,De.__webglTexture,K)}M=-1},this.readRenderTargetPixels=function(A,G,K,Z,W,de,Ee,Fe=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=ge.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ee!==void 0&&(De=De[Ee]),De){ye.bindFramebuffer(N.FRAMEBUFFER,De);try{let Ye=A.textures[Fe],je=Ye.format,He=Ye.type;if(!ue.textureFormatReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ue.textureTypeReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=A.width-Z&&K>=0&&K<=A.height-W&&(A.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Fe),N.readPixels(G,K,Z,W,Le.convert(je),Le.convert(He),de))}finally{let Ye=R!==null?ge.get(R).__webglFramebuffer:null;ye.bindFramebuffer(N.FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(A,G,K,Z,W,de,Ee,Fe=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=ge.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ee!==void 0&&(De=De[Ee]),De)if(G>=0&&G<=A.width-Z&&K>=0&&K<=A.height-W){ye.bindFramebuffer(N.FRAMEBUFFER,De);let Ye=A.textures[Fe],je=Ye.format,He=Ye.type;if(!ue.textureFormatReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ue.textureTypeReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let mt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,mt),N.bufferData(N.PIXEL_PACK_BUFFER,de.byteLength,N.STREAM_READ),A.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Fe),N.readPixels(G,K,Z,W,Le.convert(je),Le.convert(He),0);let At=R!==null?ge.get(R).__webglFramebuffer:null;ye.bindFramebuffer(N.FRAMEBUFFER,At);let qt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Zp(N,qt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,mt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,de),N.deleteBuffer(mt),N.deleteSync(qt),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,G=null,K=0){let Z=Math.pow(2,-K),W=Math.floor(A.image.width*Z),de=Math.floor(A.image.height*Z),Ee=G!==null?G.x:0,Fe=G!==null?G.y:0;ve.setTexture2D(A,0),N.copyTexSubImage2D(N.TEXTURE_2D,K,0,0,Ee,Fe,W,de),ye.unbindTexture()};let lg=N.createFramebuffer(),hg=N.createFramebuffer();this.copyTextureToTexture=function(A,G,K=null,Z=null,W=0,de=null){de===null&&(W!==0?(to("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),de=W,W=0):de=0);let Ee,Fe,De,Ye,je,He,mt,At,qt,Nt=A.isCompressedTexture?A.mipmaps[de]:A.image;if(K!==null)Ee=K.max.x-K.min.x,Fe=K.max.y-K.min.y,De=K.isBox3?K.max.z-K.min.z:1,Ye=K.min.x,je=K.min.y,He=K.isBox3?K.min.z:0;else{let Jn=Math.pow(2,-W);Ee=Math.floor(Nt.width*Jn),Fe=Math.floor(Nt.height*Jn),A.isDataArrayTexture?De=Nt.depth:A.isData3DTexture?De=Math.floor(Nt.depth*Jn):De=1,Ye=0,je=0,He=0}Z!==null?(mt=Z.x,At=Z.y,qt=Z.z):(mt=0,At=0,qt=0);let It=Le.convert(G.format),Ge=Le.convert(G.type),Vt;G.isData3DTexture?(ve.setTexture3D(G,0),Vt=N.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(ve.setTexture2DArray(G,0),Vt=N.TEXTURE_2D_ARRAY):(ve.setTexture2D(G,0),Vt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,G.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,G.unpackAlignment);let _t=N.getParameter(N.UNPACK_ROW_LENGTH),Un=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Lr=N.getParameter(N.UNPACK_SKIP_PIXELS),Fn=N.getParameter(N.UNPACK_SKIP_ROWS),Fo=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Nt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Nt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ye),N.pixelStorei(N.UNPACK_SKIP_ROWS,je),N.pixelStorei(N.UNPACK_SKIP_IMAGES,He);let Ht=A.isDataArrayTexture||A.isData3DTexture,Zn=G.isDataArrayTexture||G.isData3DTexture;if(A.isDepthTexture){let Jn=ge.get(A),Sn=ge.get(G),En=ge.get(Jn.__renderTarget),Dh=ge.get(Sn.__renderTarget);ye.bindFramebuffer(N.READ_FRAMEBUFFER,En.__webglFramebuffer),ye.bindFramebuffer(N.DRAW_FRAMEBUFFER,Dh.__webglFramebuffer);for(let zs=0;zs<De;zs++)Ht&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ge.get(A).__webglTexture,W,He+zs),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ge.get(G).__webglTexture,de,qt+zs)),N.blitFramebuffer(Ye,je,Ee,Fe,mt,At,Ee,Fe,N.DEPTH_BUFFER_BIT,N.NEAREST);ye.bindFramebuffer(N.READ_FRAMEBUFFER,null),ye.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(W!==0||A.isRenderTargetTexture||ge.has(A)){let Jn=ge.get(A),Sn=ge.get(G);ye.bindFramebuffer(N.READ_FRAMEBUFFER,lg),ye.bindFramebuffer(N.DRAW_FRAMEBUFFER,hg);for(let En=0;En<De;En++)Ht?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Jn.__webglTexture,W,He+En):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Jn.__webglTexture,W),Zn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Sn.__webglTexture,de,qt+En):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Sn.__webglTexture,de),W!==0?N.blitFramebuffer(Ye,je,Ee,Fe,mt,At,Ee,Fe,N.COLOR_BUFFER_BIT,N.NEAREST):Zn?N.copyTexSubImage3D(Vt,de,mt,At,qt+En,Ye,je,Ee,Fe):N.copyTexSubImage2D(Vt,de,mt,At,Ye,je,Ee,Fe);ye.bindFramebuffer(N.READ_FRAMEBUFFER,null),ye.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Zn?A.isDataTexture||A.isData3DTexture?N.texSubImage3D(Vt,de,mt,At,qt,Ee,Fe,De,It,Ge,Nt.data):G.isCompressedArrayTexture?N.compressedTexSubImage3D(Vt,de,mt,At,qt,Ee,Fe,De,It,Nt.data):N.texSubImage3D(Vt,de,mt,At,qt,Ee,Fe,De,It,Ge,Nt):A.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,de,mt,At,Ee,Fe,It,Ge,Nt.data):A.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,de,mt,At,Nt.width,Nt.height,It,Nt.data):N.texSubImage2D(N.TEXTURE_2D,de,mt,At,Ee,Fe,It,Ge,Nt);N.pixelStorei(N.UNPACK_ROW_LENGTH,_t),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Un),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Lr),N.pixelStorei(N.UNPACK_SKIP_ROWS,Fn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Fo),de===0&&G.generateMipmaps&&N.generateMipmap(Vt),ye.unbindTexture()},this.initRenderTarget=function(A){ge.get(A).__webglFramebuffer===void 0&&ve.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?ve.setTextureCube(A,0):A.isData3DTexture?ve.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?ve.setTexture2DArray(A,0):ve.setTexture2D(A,0),ye.unbindTexture()},this.resetState=function(){w=0,E=0,R=null,ye.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}};var Na=class i extends lt{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Bt;let n=this,s=t.color!==void 0?new Ue(t.color):new Ue(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,c=t.shader||i.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,h=new $n,u=new C,f=new C,d=new C,m=new We,x=new C(0,0,-1),g=new dt,p=new C,v=new C,y=new dt,_=new We,S=this.camera,w=new Rn(r,o,{samples:l,type:Cs}),E=new hn({name:c.name!==void 0?c.name:"unspecified",uniforms:Kl.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});E.uniforms.tDiffuse.value=w.texture,E.uniforms.color.value=s,E.uniforms.textureMatrix.value=_,this.material=E,this.onBeforeRender=function(R,M,b){if(f.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(b.matrixWorld),m.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(m),p.subVectors(f,d),p.dot(u)>0===!0&&this.forceUpdate===!1)return;p.reflect(u).negate(),p.add(f),m.extractRotation(b.matrixWorld),x.set(0,0,-1),x.applyMatrix4(m),x.add(d),v.subVectors(f,x),v.reflect(u).negate(),v.add(f),S.position.copy(p),S.up.set(0,1,0),S.up.applyMatrix4(m),S.up.reflect(u),S.lookAt(v),S.far=b.far,S.updateMatrixWorld(),S.projectionMatrix.copy(b.projectionMatrix),_.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),_.multiply(S.projectionMatrix),_.multiply(S.matrixWorldInverse),_.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,f),h.applyMatrix4(S.matrixWorldInverse),g.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let F=S.projectionMatrix;y.x=(Math.sign(g.x)+F.elements[8])/F.elements[0],y.y=(Math.sign(g.y)+F.elements[9])/F.elements[5],y.z=-1,y.w=(1+F.elements[10])/F.elements[14],g.multiplyScalar(2/g.dot(y)),F.elements[2]=g.x,F.elements[6]=g.y,F.elements[10]=g.z+1-a,F.elements[14]=g.w,n.visible=!1;let X=R.getRenderTarget(),L=R.xr.enabled,H=R.shadowMap.autoUpdate;R.xr.enabled=!1,R.shadowMap.autoUpdate=!1,R.setRenderTarget(w),R.state.buffers.depth.setMask(!0),R.autoClear===!1&&R.clear(),R.render(M,S),R.xr.enabled=L,R.shadowMap.autoUpdate=H,R.setRenderTarget(X);let k=b.viewport;k!==void 0&&R.state.viewport(k),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return w},this.dispose=function(){w.dispose(),n.material.dispose()}}};Na.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function Cm(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Et,l=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Rm(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let m=Rm(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function Rm(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new bt(o,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<t;m++){let x=h.getComponent(f,m);a.setComponent(f+u,m,x)}}else o.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function of(i,e){if(e===Nu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===po||e===Pa){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===po)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var eh=class extends Di{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new df(t)}),this.register(function(t){return new pf(t)}),this.register(function(t){return new Sf(t)}),this.register(function(t){return new Tf(t)}),this.register(function(t){return new wf(t)}),this.register(function(t){return new gf(t)}),this.register(function(t){return new xf(t)}),this.register(function(t){return new _f(t)}),this.register(function(t){return new yf(t)}),this.register(function(t){return new ff(t)}),this.register(function(t){return new vf(t)}),this.register(function(t){return new mf(t)}),this.register(function(t){return new bf(t)}),this.register(function(t){return new Mf(t)}),this.register(function(t){return new hf(t)}),this.register(function(t){return new Af(t)}),this.register(function(t){return new Ef(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=ns.extractUrlBase(e);o=ns.resolveURL(l,this.path)}else o=ns.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new ao(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Nm){try{o[pt.KHR_BINARY_GLTF]=new Rf(e)}catch(u){s&&s(u);return}r=JSON.parse(o[pt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Uf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case pt.KHR_MATERIALS_UNLIT:o[u]=new uf;break;case pt.KHR_DRACO_MESH_COMPRESSION:o[u]=new Cf(r,this.dracoLoader);break;case pt.KHR_TEXTURE_TRANSFORM:o[u]=new If;break;case pt.KHR_MESH_QUANTIZATION:o[u]=new Pf;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function Yv(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var pt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},hf=class{constructor(e){this.parser=e,this.name=pt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Ue(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],ln);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Es(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new _i(h),l.distance=u;break;case"spot":l=new lr(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Fi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},uf=class{constructor(){this.name=pt.KHR_MATERIALS_UNLIT}getMaterialType(){return Dt}extendParams(e,t,n){let s=[];e.color=new Ue(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],ln),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Ut))}return Promise.all(s)}},ff=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},df=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ce(a,a)}return Promise.all(r)}},pf=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},mf=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},gf=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Ue(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],ln)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Ut)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},xf=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},_f=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ue().setRGB(a[0],a[1],a[2],ln),Promise.all(r)}},yf=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},vf=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ue().setRGB(a[0],a[1],a[2],ln),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Ut)),Promise.all(r)}},Mf=class{constructor(e){this.parser=e,this.name=pt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},bf=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Sf=class{constructor(e){this.parser=e,this.name=pt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Tf=class{constructor(e){this.parser=e,this.name=pt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},wf=class{constructor(e){this.parser=e,this.name=pt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Af=class{constructor(e){this.name=pt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},Ef=class{constructor(e){this.name=pt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==ii.TRIANGLES&&l.mode!==ii.TRIANGLE_STRIP&&l.mode!==ii.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(let m of u){let x=new We,g=new C,p=new gn,v=new C(1,1,1),y=new ji(m.geometry,m.material,f);for(let _=0;_<f;_++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,_),c.SCALE&&v.fromBufferAttribute(c.SCALE,_),y.setMatrixAt(_,x.compose(g,p,v));for(let _ in c)if(_==="_COLOR_0"){let S=c[_];y.instanceColor=new Ci(S.array,S.itemSize,S.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&m.geometry.setAttribute(_,c[_]);wt.prototype.copy.call(y,m),this.parser.assignFinalMaterial(y),d.push(y)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},Nm="glTF",Ua=12,Im={JSON:1313821514,BIN:5130562},Rf=class{constructor(e){this.name=pt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ua),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Nm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Ua,r=new DataView(e,Ua),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Im.JSON){let l=new Uint8Array(e,Ua+o,a);this.content=n.decode(l)}else if(c===Im.BIN){let l=Ua+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Cf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=pt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=Df[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Df[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=Mo[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let m in d.attributes){let x=d.attributes[m],g=c[m];g!==void 0&&(x.normalized=g)}u(d)},a,l,ln,f)})})}},If=class{constructor(){this.name=pt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Pf=class{constructor(){this.name=pt.KHR_MESH_QUANTIZATION}},th=class extends Qi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,m=e*l,x=m-l,g=-2*d+3*f,p=d-f,v=1-g,y=p-f+u;for(let _=0;_!==a;_++){let S=o[x+_+a],w=o[x+_+c]*h,E=o[m+_+a],R=o[m+_]*h;r[_]=v*S+y*w+g*E+p*R}return r}},Kv=new gn,Lf=class extends th{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return Kv.fromArray(r).normalize().toArray(r),r}},ii={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Mo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Pm={9728:an,9729:cn,9984:fl,9985:co,9986:dr,9987:yi},Lm={33071:Ai,33648:$r,10497:Ri},af={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Df={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Is={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Zv={CUBICSPLINE:void 0,LINEAR:Zs,STEP:Ks},cf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Jv(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Yt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:rn})),i.DefaultMaterial}function yr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Fi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function jv(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function $v(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Qv(i){let e,t=i.extensions&&i.extensions[pt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+lf(t.attributes):e=i.indices+":"+lf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+lf(i.targets[n]);return e}function lf(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Nf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function eM(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var tM=new We,Uf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Yv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new Ma(this.options.manager):this.textureLoader=new wa(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ao(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return yr(r,a,s),Fi(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[pt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(ns.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=af[s.type],a=Mo[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new bt(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=af[s.type],l=Mo[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,x,g;if(d&&d!==u){let p=Math.floor(f/d),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,y=t.cache.get(v);y||(x=new l(a,p*d,s.count*d/h),y=new er(x,d/h),t.cache.add(v,y)),g=new Ts(y,c,f%d/h,m)}else a===null?x=new l(s.count*c):x=new l(a,f,s.count*c),g=new bt(x,c,m);if(s.sparse!==void 0){let p=af.SCALAR,v=Mo[s.sparse.indices.componentType],y=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,S=new v(o[1],y,s.sparse.count*p),w=new l(o[2],_,s.sparse.count*c);a!==null&&(g=new bt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let E=0,R=S.length;E<R;E++){let M=S[E];if(g.setX(M,w[E*c]),c>=2&&g.setY(M,w[E*c+1]),c>=3&&g.setZ(M,w[E*c+2]),c>=4&&g.setW(M,w[E*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=Pm[f.magFilter]||cn,h.minFilter=Pm[f.minFilter]||yi,h.wrapS=Lm[f.wrapS]||Ri,h.wrapT=Lm[f.wrapT]||Ri,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==an&&h.minFilter!==cn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let f=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let m=f;t.isImageBitmapLoader===!0&&(m=function(x){let g=new Qt(x);g.needsUpdate=!0,f(g)}),t.load(ns.resolveURL(u,r.path),m,void 0,d)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),Fi(u,o),u.userData.mimeType=o.mimeType||eM(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[pt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[pt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[pt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new As,xn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new oo,xn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Yt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[pt.KHR_MATERIALS_UNLIT]){let u=s[pt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Ue(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],ln),a.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,Ut)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Kt);let h=r.alphaMode||cf.OPAQUE;if(h===cf.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===cf.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Dt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ce(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Dt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Dt){let u=r.emissiveFactor;a.emissive=new Ue().setRGB(u[0],u[1],u[2],ln)}return r.emissiveTexture!==void 0&&o!==Dt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Ut)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Fi(u,r),t.associations.set(u,{materials:e}),r.extensions&&yr(s,u,r),u})}createUniqueName(e){let t=Pt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[pt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Dm(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=Qv(l),u=s[h];if(u)o.push(u.promise);else{let f;l.extensions&&l.extensions[pt.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=Dm(new Et,l,t),s[h]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?Jv(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,m=h.length;d<m;d++){let x=h[d],g=o[d],p,v=l[d];if(g.mode===ii.TRIANGLES||g.mode===ii.TRIANGLE_STRIP||g.mode===ii.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new tr(x,v):new lt(x,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===ii.TRIANGLE_STRIP?p.geometry=of(p.geometry,Pa):g.mode===ii.TRIANGLE_FAN&&(p.geometry=of(p.geometry,po));else if(g.mode===ii.LINES)p=new ca(x,v);else if(g.mode===ii.LINE_STRIP)p=new ir(x,v);else if(g.mode===ii.LINE_LOOP)p=new la(x,v);else if(g.mode===ii.POINTS)p=new sr(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&$v(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Fi(p,r),g.extensions&&yr(s,p,g),t.assignFinalMaterial(p),u.push(p)}for(let d=0,m=u.length;d<m;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&yr(s,u[0],r),u[0];let f=new kn;r.extensions&&yr(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,m=u.length;d<m;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Bt(mo.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new hr(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Fi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let f=new We;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new aa(a,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],m=s.samplers[d.sampler],x=d.target,g=x.node,p=s.parameters!==void 0?s.parameters[m.input]:m.input,v=s.parameters!==void 0?s.parameters[m.output]:m.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",v)),l.push(m),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],m=u[2],x=u[3],g=u[4],p=[];for(let y=0,_=f.length;y<_;y++){let S=f[y],w=d[y],E=m[y],R=x[y],M=g[y];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let b=n._createAnimationTracks(S,w,E,R,M);if(b)for(let P=0;P<b.length;P++)p.push(b[P])}let v=new va(r,void 0,p);return Fi(v,s),v})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,tM)});for(let d=0,m=u.length;d<m;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new ro:l.length>1?h=new kn:l.length===1?h=l[0]:h=new wt,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Fi(h,r),r.extensions&&yr(n,h,r),r.matrix!==void 0){let u=new We;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new kn;n.name&&(r.name=s.createUniqueName(n.name)),Fi(r,n),n.extensions&&yr(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof xn||f instanceof Qt)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];Is[r.path]===Is.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(Is[r.path]){case Is.weights:l=Ii;break;case Is.rotation:l=Pi;break;case Is.translation:case Is.scale:l=Li;break;default:switch(n.itemSize){case 1:l=Ii;break;case 2:case 3:default:l=Li;break}break}let h=s.interpolation!==void 0?Zv[s.interpolation]:Zs,u=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){let m=new l(c[f]+"."+Is[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Nf(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Pi?Lf:th;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function nM(i,e,t){let n=e.attributes,s=new zn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new C(c[0],c[1],c[2]),new C(l[0],l[1],l[2])),a.normalized){let h=Nf(Mo[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new C,c=new C;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){let x=Nf(Mo[f.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Cn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Dm(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=Df[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return gt.workingColorSpace!==ln&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${gt.workingColorSpace}" not supported.`),Fi(i,e),nM(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?jv(i,e.targets,t):i})}function Um(i){let e=new Map,t=new Map,n=i.clone();return Fm(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Fm(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Fm(i.children[n],e.children[n],t)}var{PI:Ff,sin:nh,cos:Fa,sqrt:Om,abs:iM,min:Bm,max:ih}=Math,bo=(i,e,t)=>{let n=Bm(1,ih(0,(i-e)/(t-e)));return n*n*(3-2*n)},sM=new C(1,0,0),rM=(i,e)=>(i/(Ff*2)+(e>0?.5:0))%1;function oM(i,e,t,n,s,r,o,a){let c=rM(t,e),l=.55-.092*s,h=ih(0,(c-l)/(1-l)),u=nh(Ff*h),f=c<=l?l-2*c:l*(2*bo(h,0,1)-1)-2*(1-l)*h*(1-h)*(1-2*h),d=r*n*f,m=bo(c,l-.165,l+.04)*(1-bo(h,.25,.92)),x=1-bo(c,0,.126)+bo(h,.7,1),g=n*a*((.25+.25*s)*m-.092*x),p=g>0?.149:-.044,v=n*(.064+.067*s)*u*u*(1.08+.38*Fa(h*Ff)),y=iM(o)*n*r*l*.88;return i.set(e*(.071+y)+o*d,.126*Fa(g)+p*nh(g)+v+.002*n,-.015+a*d+.126*nh(g)+p*(1-Fa(g))),g}function km(i){let e=i.Hips,t=["L","R"].map((h,u)=>{let f=i["Thigh"+h],d=i["Boot"+h],m=i["Foot"+h];return{thigh:f,shin:d,foot:m,side:u?1:-1,upper:d.position.clone().normalize(),lower:m.position.clone().normalize(),a:d.position.length(),b:m.position.length(),ankle:new C,hip:new C}}),n=new C,s=new C,r=new C,o=new C,a=new gn,c=new gn,l=new gn;return(h,u,f,d,m,x,g)=>{let p=nh(h),v=Fa(h);e.position.set(-.022*p*u,.899-.39*g-u*(.051+.019*Fa(2*h)+.013*f),0),e.rotation.set(0,-v*u*x*.076,.029*p*u);for(let y of t){let{thigh:_,shin:S,foot:w,side:E,a:R,b:M,hip:b,ankle:P}=y;if(_.rotation.set(-1.49*g,0,E*.016),S.rotation.set(g*1.57,0,0),w.quaternion.identity(),u<1e-4)continue;y.roll=oM(P,E,h,u,f,d,m,x),b.copy(_.position).applyQuaternion(e.quaternion);let F=P.x-b.x-e.position.x,X=P.z-b.z,L=P.y-b.y+Om(ih(.1,(R+M-.001)**2-F*F-X*X));e.position.y=Bm(e.position.y,L)}if(!(u<1e-4))for(let{thigh:y,shin:_,foot:S,side:w,a:E,b:R,hip:M,ankle:b,upper:P,lower:F,roll:X}of t){n.copy(b).sub(M).sub(e.position);let L=n.length();n.normalize(),s.set(w*.052+m*.2,0,1),s.addScaledVector(n,-s.dot(n)).normalize();let H=(E*E+L*L-R*R)/(2*L);r.copy(n).multiplyScalar(H).addScaledVector(s,Om(ih(0,E*E-H*H))),o.copy(n).multiplyScalar(L).sub(r),a.setFromUnitVectors(P,r.normalize()),c.setFromUnitVectors(F,o.normalize());let k=bo(u,0,.34);y.quaternion.slerp(l.copy(e.quaternion).invert().multiply(a),k),_.quaternion.slerp(l.copy(a).invert().multiply(c),k),S.quaternion.slerp(l.setFromAxisAngle(sM,X).premultiply(c.invert()),k)}}}var Oa=i=>i*1.95-.131,zm=`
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
`,Vm=`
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
`;var aM=`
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
`,cM=`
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
`,lM=`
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
`;function Hm(i,e){Object.assign(i.uniforms,e),i.vertexShader=`attribute float surfaceKind; varying vec4 vRest; varying vec3 vBody,vCastNormal; uniform float floorY;
`+i.vertexShader.replace("#include <skinnormal_vertex>",`#include <skinnormal_vertex>
`+zm).replace("#include <project_vertex>",`#include <project_vertex>
      vRest=vec4(position,surfaceKind);
      vBody=transformed;
      vBody.y=(modelMatrix*vec4(transformed,1.)).y-floorY;`),i.fragmentShader=aM+i.fragmentShader.replace("#include <common>",`#include <common>
`+Vm).replace("#include <color_fragment>",cM).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
      roughnessFactor=mix(roughnessFactor,.39-.12*fresh-.09*bead,coat);
      roughnessFactor=mix(roughnessFactor,.153+.051*(1.-relief),steel);
      roughnessFactor=mix(roughnessFactor,.193+.027*relief-.08*wet,dip);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor=.97*steel;`).replace("#include <opaque_fragment>",lM)}var Of=i=>(i=Math.min(1,Math.max(0,i)),i*i*(3-2*i));function Gm(i){return Of(i/.092)*(1-Of((i-.151)/.177))}function Wm(i=Math.random){let e=0,t=1/0,n=!1,s=1,r=0;return(o,a,c)=>{(a<t||a-t>.6)&&(e=a+1.35+i()*1.55,n=!1),t=a;let l=(a-e)*s;l>.35&&(n=!n&&i()<.16,e=a+(n?.095+i()*.08:2.05+i()*4.1),s=n?1.21:.94+i()*.2,r=(i()-.5)*.018);let h=1-Of(c);return o.set(h*Gm(l),h*Gm(l-r))}}function Xm(i,e,t){let n=i.attributes.position,s=new bt(new Float32Array(n.count*4),4);for(let{rim:r,spans:o,lids:a}of e){let u=function(f,d,m){for(let x=f;x<f+d;x++){let g=Math.abs(n.getX(x)),p=n.getY(x),v=1;for(;v<r.length-1&&g>r[v][0];)v++;let y=r[v-1],_=r[v],S=Math.min(1,Math.max(0,(g-y[0])/Math.max(1e-6,_[0]-y[0]))),w=y[1]+S*(_[1]-y[1]),E=y[2]+S*(_[2]-y[2]),R=Math.min(1,Math.max(0,(g-c)/l)),M=r[0][1]-h*(1.78*R*(1-R)+.075*R);if(m==="iris"||m==="white"){m==="white"&&(t[3*x+2]=2);let F=65e-5;s.setXYZW(x,w-p+F,p-E+F,w-M+F+.001,M-E+F+5e-4);continue}let b=M+(p-w-.0023)*.56;m==="brow"?b=p-94e-5:m==="crease"?b=p-.0034*4*R*(1-R):m==="lower"?b=M+(p-E)*.75:m==="corner"?b=M+(p-(w+E)*.5)*.26:m==="wing"&&(b=M+(p-w-.003)*.45-9e-4);let P=b-p;s.setXYZW(x,P,-Math.min(.00165,Math.abs(P)*.056),0,0)}},c=r[0][0],l=r.at(-1)[0]-c,h=Math.max(...r.map(f=>f[1]-f[2]));for(let[f,d]of o)u(f,d,"iris");for(let f of a)u(...f)}i.setAttribute("lidData",s)}var qm=`
  vIris=irisLocal;
  float amount=position.x<0.?blink.x:blink.y;
  vLid=vec3(lidData.xy-amount*lidData.zw,amount);
  if(irisLocal.z<.5) transformed.yz+=amount*lidData.xy;
`,Ym=`
  if(vIris.z>.5 && vLid.z>.001){
    if(vLid.z>.987 || min(vLid.x,vLid.y)<0.) discard;
    outgoingLight*=1.-.22*(1.-smoothstep(0.,.0045,vLid.x))*smoothstep(0.,.24,vLid.z);
  }
`;var hM=new eh,os=i=>Math.min(1,Math.max(0,i)),Ba=(i,e,t)=>os((i-e)/(t-e)),z=(i,e,t)=>{let n=Ba(i,e,t);return n*n*(3-2*n)},Bf=i=>Uint8Array.from(atob(i),e=>e.charCodeAt(0)).buffer;async function kf(i){return(await hM.parseAsync(Bf(i),"")).scene}function Km(i=Math.random){let e=!1,t=2.5+i()*2.5,n=0,s=1.6;return r=>{n+=r,n>=t+s&&(n-=t+s,e=!e,t=e?2+i()*2.5:3+i()*4);let o=z(n,t,t+s);return e?1-o:o}}function uM(i){let e=i.geometry,t=i.userData.eyeMap;if(!e.hasAttribute("irisLocal")){let s=e.attributes.position,r=new Float32Array(s.count*3);for(let{center:o,radius:a,spans:c}of t)for(let[l,h]of c)for(let u=l;u<l+h;u++)r[3*u]=(s.getX(u)-o[0])/a[0],r[3*u+1]=(s.getY(u)-o[1])/a[1],r[3*u+2]=1;Xm(e,t,r),e.setAttribute("irisLocal",new bt(r,3))}let n=new C;for(let s of t)n.addScaledVector(new C().fromArray(s.center),.5);return n}var fM=`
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
`;function sh(i,e=0){let t=Um(i),n={},s={metal:{value:0},coatHeight:{value:Oa(0)},rubber:{value:0},floorY:{value:0},variant:{value:e},imprint:{value:0},clock:{value:0},wet:{value:0},surface:{value:-1},fresh:{value:0},blink:{value:new Ce}},r=new Yt({vertexColors:!0,side:Kt,roughness:.46,envMapIntensity:.46});r.onBeforeCompile=m=>Hm(m,s);let o=r.clone(),a=r.clone();o.onBeforeCompile=m=>{r.onBeforeCompile(m),m.vertexShader=`attribute vec3 irisLocal; attribute vec4 lidData; uniform vec2 blink; varying vec3 vIris,vLid;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+qm),m.fragmentShader=`uniform float imprint; varying vec3 vIris,vLid;
`+m.fragmentShader.replace("#include <opaque_fragment>",fM+Ym+`
#include <opaque_fragment>`)},Object.assign(a,{onBeforeCompile:r.onBeforeCompile,transparent:!0,opacity:.41,depthWrite:!1}),t.traverse(m=>{if(n[m.name]=m,!!m.isMesh&&(m.material=m.name==="Silk"?a:m.name==="Portrait"?o:r,m.frustumCulled=!1,!m.geometry.hasAttribute("surfaceKind"))){let x=new Uint8Array(m.geometry.attributes.position.count);for(let[g,p,v]of m.userData.regions)x.fill(v,g,g+p);m.geometry.setAttribute("surfaceKind",new bt(x,1))}});let l=uM(n.Portrait).clone().sub(n.Head.getWorldPosition(new C)),h=km(n),u=Wm(),f=n.Spine.position.y;function d(m,{phase:x=0,inhale:g=0,walk:p=0,jog:v=0,stepLength:y=.543,lateral:_=0,forward:S=1,sit:w=0,freeze:E=0,wind:R=0,gesture:M=0,look:b=0,pitch:P=0,metal:F=0,gloss:X=0,rubber:L=0,wet:H=0,surface:k=-1,fresh:Y=0}={}){let{sin:O,cos:Q}=Math,j=1-E;s.metal.value=F,s.coatHeight.value=Oa(X),s.rubber.value=L,s.floorY.value=t.position.y,s.clock.value=m,s.wet.value=H,s.surface.value=k,s.fresh.value=Y,u(s.blink.value,m,E),g&&s.blink.value.multiplyScalar(1-.61*g).addScalar(.61*g),n.Spine.position.y=f+.011*g,h(x,p,v,y,_,S,w),n.Skirt.rotation.set(-1.26*w-p*(.144+.036*Q(x*2-.62)),-.035*p*O(x-.62),-.046*p*O(x-.29)),n.Skirt.scale.y=1+.52*w;let he=p*(.054+.11*v)*S;n.Spine.rotation.set(-.038*w+.016*O(m*2)*j+he-.032*g,-n.Hips.rotation.y*1.77,.012*O(m)*j-.048*p*O(x-.18)-_*.056*p),n.Head.rotation.set(P-.027+.033*O(m*1.54)*j-he*.75-.063*g,b+.029*O(m*.81)*j+n.Hips.rotation.y*.58,j*O(m*.83)*.038+p*(.017*O(x)+_*.044));for(let[le,Pe]of[["L",-1],["R",1]]){let nt=-Q(x-.18)*Pe*p*S,Be=M===1&&Pe===1||M===2?1:0;n["Arm"+le].rotation.set(nt*(.294+.111*v)-.29*w-.89*Be,.04*Pe,Pe*(.002+Be*.25+.018*j*O(m*1.3)+.08*w+.058*p)+.078*_*p*Q(x)),n["Sleeve"+le].rotation.set(-.07-w*.83-.93*Be-p*(.102+.26*v)+nt*.104,Pe*-.1,-Pe*(w*.42+.17*Be)),n["Hand"+le].rotation.x=Be*.56-.08*O(m*2)*j-.053*Pe*p*Q(x-.36),n["Train"+le].rotation.set(.16*p+.026*O(m*1.67)*j+.043*p*Q(x*2-.8),0,.048*p*O(x-.88)),n["Hair"+le].rotation.set(.023+p*.101*S+O(2*x-.5)*p*.027,R*.22+.031*O(m*1.6)*j,.026*O(1.2*m)*j+R*(.45+.09*O(m*6))+p*(.052*O(x-.65)-_*.09))}}return{model:t,pose:d,joint:n,fx:s,eyeOffset:l}}var ka=new C;function si(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;ka.copy(e),ka[n]=0,ka.normalize();let l=.5*o/(o+a),h=1-ka.angleTo(i)/c;return Math.sign(ka[t])===1?h*l:a/(o+a)+l+l*(1-h)}var rh=class i extends ei{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new C,l=new C,h=new C(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=u.length/6,x=new C,g=.5/o;for(let p=0,v=0;p<u.length;p+=3,v+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*r,u[p+1]=h.y*Math.sign(c.y)+l.y*r,u[p+2]=h.z*Math.sign(c.z)+l.z*r,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/m)){case 0:x.set(1,0,0),d[v+0]=si(x,l,"z","y",r,n),d[v+1]=1-si(x,l,"y","z",r,t);break;case 1:x.set(-1,0,0),d[v+0]=1-si(x,l,"z","y",r,n),d[v+1]=1-si(x,l,"y","z",r,t);break;case 2:x.set(0,1,0),d[v+0]=1-si(x,l,"x","z",r,e),d[v+1]=si(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),d[v+0]=1-si(x,l,"x","z",r,e),d[v+1]=1-si(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),d[v+0]=1-si(x,l,"x","y",r,e),d[v+1]=1-si(x,l,"y","x",r,t);break;case 5:x.set(0,0,-1),d[v+0]=si(x,l,"x","y",r,e),d[v+1]=1-si(x,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var oh=class extends Qs{constructor(){super();let e=new ei;e.deleteAttribute("uv");let t=new Yt({side:un}),n=new Yt,s=new _i(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new lt(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new ji(e,n,6),a=new wt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new lt(e,So(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new lt(e,So(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new lt(e,So(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new lt(e,So(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let f=new lt(e,So(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new lt(e,So(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function So(i){return new _a({color:0,emissive:16777215,emissiveIntensity:i})}var Ke=1055014,xt=2701385,yt=3558757,fn=9019829,wn=13227746,Rt=13737577,vi=7403518,ri=16745391,wo=527896,me=Math.PI,To=new Map,zf=new Map,za=(i,e)=>(zf.has(i)||zf.set(i,e()),zf.get(i));function Ft(i,e=.37,t=.43){if(i?.isMaterial)return i;let n=[i,e,t].join();return To.has(n)||To.set(n,new Yt({color:i,roughness:t,metalness:e})),To.get(n)}var Xn=i=>new Dt({color:i}),$e=Xn(vi),rt=Xn(ri),Ln=Xn(15793407),oi=Xn(16756848),as=Xn(8454076);function cs(i,e=.19){return new Yt({color:i,transparent:!0,opacity:e,roughness:.19,metalness:.25,depthWrite:!1,side:Kt})}function Jt(i,e,t=0,n=0,s=0,r=0){return i.add(e),e.position.set(t,n,s),e.rotation.y=r,e}var ee=(...i)=>Jt(i[0],new kn,...i.slice(1));function vr(i,e,t,n,s,r,o=0){return Jt(i,new lt(e,Ft(t)),n,s,r,o)}function U(i,e,t,n,s,r,o,a,c=0,l=0){let h=vr(i,c?za([s,r,o,c].join(),()=>new rh(s,r,o,1,c)):za("unit",()=>new ei),a,e,t,n,l);return c||h.scale.set(s,r,o),h}function Te(i,e,t,n,s,r,o,a=28){let c=vr(i,za("c"+a,()=>new da(1,1,1,a)),o,e,t,n);return c.scale.set(s,r,s),c}function ot(i,e,t,n,s,r,o,a=!1){let c=vr(i,za("r"+s+"/"+r,()=>new or(s,r,8,64)),o,e,t,n);return a&&(c.rotation.x=-me*.5),c}function Ot(i,e,t,n,s,r,o,a=0){let c=vr(i,za("sheet",()=>new xi(1,1)),o,e,t,n,a);return c.scale.set(s,r,1),c}function Gt(i,e,t,n,s,r=3,o=4){return Jt(i,new _i(s,r,o,1.65),e,t,n)}function on(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new rr(n);return s.colorSpace=Ut,s.anisotropy=4,s}function yn(i,e=!1){return new Dt({map:i,transparent:e,depthWrite:!e,side:Kt})}function dM(i,e="",t="#c7ffff",n="#122738",s=62){let r=i+e+t+n+s;if(!To.has(r)){let o=on(768,176,(c,l,h)=>{n&&(c.fillStyle=n,c.fillRect(0,0,l,h)),c.fillStyle=t,c.textAlign="center",c.textBaseline="middle",c.font="bold "+s+'px "Microsoft YaHei",sans-serif',c.fillText(i,l/2,e?64:89,l-25),e&&(c.font="bold 29px Consolas, monospace",c.fillText(e,l/2,132,l-22))}),a=yn(o,!n);a.side=rn,To.set(r,a)}return To.get(r)}var Wt=(i,e,t,n,s,r,o="",a,c,l)=>Ot(i,e,t,n,s,s*176/768,dM(r,o,a,c,l)),Vf=on(128,128,i=>{let e=i.createRadialGradient(64,64,0,64,64,64);for(let[t,n]of[[0,1],[.14,.76],[.39,.27],[.7,.07],[1,0]])e.addColorStop(t,"rgba(255,255,255,"+n+")");i.fillStyle=e,i.fillRect(0,0,128,128)});function Ct(i,e,t,n,s,r,o,a){let c=Jt(i,new oa(new so({map:Vf,color:s,transparent:!0,opacity:a,depthWrite:!1,blending:Vn})),e,t,n);return c.scale.set(r,o,1),c}function ls(i,e,t,n,s=1.35,r=.78){let o=Ot(i,e,t,n,s,r,new Dt({map:Vf,transparent:!0,color:459796,opacity:.88,depthWrite:!1}));return o.rotation.x=-me/2,o}function Zm(i,e,t=!0){let n=new yo(i),s=new oh;e.environment=n.fromScene(s,.045).texture,e.environmentIntensity=.8,n.dispose(),s.dispose(),e.add(new ba(14806271,9867437,.88));let r=Jt(e,new Es(16773606,1.52),-2.6,4.2,t?3.4:-3.4),o=Jt(e,new Es(9166591,1.52),3,2,-4);return{key:r,rim:o}}function kt(i){i.updateWorldMatrix(!0,!0);let e=i.matrixWorld.clone().invert(),t=new Map;i.traverse(n=>{if(!n.isMesh||n.material.transparent)return;let s=n.geometry.uuid+n.material.uuid;t.has(s)||t.set(s,[]),t.get(s).push(n)});for(let n of t.values()){if(n.length<3)continue;let s=n[0],r=new ji(s.geometry,s.material,n.length);n.forEach((o,a)=>{r.setMatrixAt(a,new We().multiplyMatrices(e,o.matrixWorld)),o.removeFromParent()}),i.add(r)}}var Ps=yn(on(512,64,i=>{i.fillStyle="#19232c",i.fillRect(0,0,512,64),i.fillStyle="#e59c40",i.transform(1,0,-.7,1,0,0);for(let e=0;e<600;e+=64)i.fillRect(e,0,31,64)})),et=Ft(7832720,.8,.26);function Ao(i,e,t,n,s,r){U(i,0,-.135,n,e,.24,t,Ke);for(let o=-e/2+s/2;o<e/2;o+=s)for(let a=-t/2+s/2;a<t/2;a+=s)U(i,o,-.048,a+n,s-.01,.096,s-.01,r)}function Dn(i,e,t,n,s){let r=new Et,o=new Float32Array(e*3);for(let a=0;a<o.length;a++)o[a]=(Math.random()-.5)*t[a%3];return r.setAttribute("position",new bt(o,3)),Jt(i,new sr(r,new As({map:Vf,color:n,size:s,transparent:!0,opacity:.65,depthWrite:!1,blending:Vn})))}var Eo=[[26,"\u5165\u573A\u767B\u8BB0","\u63A5\u5F85\u5927\u5385","\u6B65\u884C\u81F3\u4EAE\u706F\u7684\u7A7A\u4F4D"],[46,"\u6C14\u4F53\u5F15\u5BFC","\u6D17\u8111\u5BA4","\u5165\u5EA7\u540E\u5148\u91CA\u653E\u9999\u6C1B\uFF0C\u518D\u5B8C\u6210\u76EE\u955C\u540C\u6B65"],[180,"\u6D78\u6CE1\u6E05\u6D17","\u51C0\u5316\u5355\u5143","\u7B49\u5F85\u6DB2\u4F53\u6392\u7A7A"],[265,"\u91D1\u5C5E\u9AA8\u9ABC","\u7B2C\u4E00\u8F6C\u53F0","\u89C2\u5BDF\u5173\u8282\u786C\u5316"],[378,"\u6811\u8102\u6D82\u5E03","\u7B2C\u4E8C\u8F6C\u53F0","\u89C2\u5BDF\u8868\u9762\u6D82\u5C42"],[484,"\u70ED\u98CE\u5B9A\u578B","\u5E72\u71E5\u8231","\u7B49\u5F85\u6811\u8102\u5B9A\u578B"],[548,"\u4E73\u80F6\u6D78\u6E0D","\u6D78\u900F\u69FD","\u89C2\u5BDF\u4E73\u80F6\u6E17\u900F"],[626,"\u54C1\u8D28\u68C0\u9A8C","\u5149\u6805\u68C0\u6D4B\u7AD9","\u7B49\u5F85\u626B\u63CF\u7ED3\u679C"],[691,"\u6FC0\u5149\u523B\u7801","\u7F16\u53F7\u5DE5\u4F4D","\u5728\u5DE6\u4E0A\u81C2\u523B\u5370\u5546\u54C1\u6761\u5F62\u7801"],[707,"\u88C5\u5907\u914D\u5907","\u8BD5\u88C5\u955C","\u9009\u62E9\u76EE\u955C\u3001\u9879\u5708\u3001\u8033\u9970\u548C\u5C3E\u9970"],[712,"\u5C01\u88C5\u8D34\u6807","\u5305\u88C5\u7AD9","\u67E5\u770B\u5305\u88C5\u8FC7\u7A0B"],[764,"\u51FA\u8D27\u901A\u9053","\u8F6C\u8FD0\u4ED3","\u542C\u5B8C\u6700\u540E\u7684\u7559\u8A00"],[902,"\u5C55\u5385\u56DE\u6536","\u661F\u6708\u5C55\u5385","\u67E5\u770B\u5C55\u5385\u91CC\u7684\u4EF7\u7B7E"]],vn=[[45,"chair","\u5165\u5EA7\u5E76\u542F\u52A8","\u9760\u8FD1\u4E2D\u95F4\u4EAE\u706F\u7684\u5EA7\u6905"],[55,"breath","\u957F\u6309\uFF0C\u6DF1\u547C\u5438","\u9999\u6C1B\u5DF2\u91CA\u653E\uFF0C\u4FDD\u6301\u6309\u4F4F\u76F4\u5230\u5438\u6C14\u5B8C\u6210",2.6],[187,"wash","\u542F\u52A8\u6E05\u6D17\u73AF","\u6E05\u6D17\u73AF\u5DF2\u5C31\u7EEA"],[263,"send","\u8E0F\u4E0A\u8F93\u9001\u53F0","\u79FB\u9001\u81F3\u751F\u4EA7\u7EBF"],[326,"pose","\u56FA\u5B9A\u59FF\u52BF","\u5DE6\u53F3\u5207\u6362\u59FF\u52BF"],[427,"resin","\u957F\u6309\uFF0C\u55B7\u6D82\u6811\u8102","\u6309\u4F4F\u542F\u52A8\u55B7\u5934",1.9],[494,"fan","\u542F\u52A8\u70ED\u98CE","\u8C03\u8282\u98CE\u91CF\u81F3\u7EFF\u8272\u533A\u57DF"],[554,"dip","\u89E3\u9664\u6D78\u6E0D\u69FD\u9501\u5B9A","\u542F\u52A8\u5347\u964D\u673A"],[655,"test","\u5F00\u59CB\u626B\u63CF","\u6307\u9488\u8FDB\u5165\u7EA2\u6846\u65F6\u6309\u4E0B"],[685,"cert","\u9886\u53D6\u54C1\u8D28\u4FDD\u8BC1\u4E66","\u68C0\u6D4B\u5408\u683C\uFF0C\u67E5\u770B\u8BC1\u4E66"],[700,"mark","\u957F\u6309\uFF0C\u6FC0\u5149\u523B\u7801","\u5DE6\u4E0A\u81C2\u5DF2\u5B9A\u4F4D \xB7 \u677E\u5F00\u6682\u505C",3.6],[707,"fitting","\u786E\u8BA4\u88C5\u5907","\u4ECE\u955C\u4E2D\u67E5\u770B\u4F69\u6234\u6548\u679C"],[727,"box","\u957F\u6309\uFF0C\u56FA\u5B9A\u5916\u76D2","\u95ED\u5408\u5916\u58F3\uFF0C\u6253\u5370\u6807\u7B7E",2],[906,"light","\u89E6\u78B0\u7EFF\u706F","\u65B9\u5411\u952E\u65CB\u8F6C\u548C\u8C03\u8282\u9AD8\u5EA6"],[920,"price","\u7533\u8BF7\u56DE\u6536","\u5C55\u5385\u9648\u5217\u4E2D"]],hs=i=>Eo.findLastIndex(([e])=>i>=e),Va=vn.findIndex(i=>i[1]==="mark"),Hf=i=>i.gate>Va?1:i.gate===Va&&i.time===700?os(i.hold/vn[Va][4]):0,ah=i=>String(i).padStart(2,"0"),Gf=i=>i>=600&&i<623?623:i,Ha=i=>i-Math.min(23,Math.max(0,i-600)),Ro=i=>ah(Math.floor(Ha(i)/60))+":"+ah(Math.floor(Ha(i)%60)),lh=["\u81EA\u7136\u5782\u624B","\u5355\u624B\u81F4\u610F","\u53CC\u624B\u4E3E\u8D77"];function Jm(i){let e=[[265,1],[315,-9],[362,-9],[416,-23],[450,-23],[495,-36],[534,-36],[555,-49],[589,-49],[651,-67],[691,-67],[698,-73],[710,-73],[723,-82],[751,-82],[770,-92]],t=e.findIndex(([a])=>a>i);if(t<1)return t===0?1:-92;let[n,s]=e[t-1],[r,o]=e[t];return s+(o-s)*z(Ha(i),Ha(n),Ha(r))}var hh=i=>.541+1.73*z(i,327,351),uh=i=>z(i,428,447),ch=i=>.23+2.19*(z(i,560,567)-z(i,571,578));function jm(i){return{metal:z(i,327,351)*(1-z(i,377,386)),gloss:uh(i),fresh:z(i,427,429)*(1-z(i,488,535)),rubber:os((ch(Math.min(i,567))-.541)/1.73)*(1-z(i,591,600)),wet:z(i,560,568)*(1-z(i,578,592)),surface:ch(i)-.58,freeze:z(i,327,349),wind:.67*z(i,489,502)*(1-z(i,531,547)),sit:z(i,45,46.5)*(1-z(i,175,179))}}var Ga=class{constructor(e=26){Object.assign(this,{time:e,gate:vn.findIndex(([t])=>t>=e),x:0,z:2.48,phase:0,walk:0,jog:0,angle:Math.PI,vx:0,vz:0,dirX:0,dirZ:-1,stepLength:.55,pose:0,fan:30,hold:0,pulse:0,spin:0,lift:0,returning:!1,real:0,elapsed:0}),this.kit={collar:!1,ears:"",tail:""},this.gate<0&&(this.gate=vn.length)}get waiting(){let e=vn[this.gate];return e&&this.time>=e[0]?e:null}get near(){return this.z<.1&&Math.abs(this.x)<1.08}get cursor(){return .5-.5*Math.cos(this.pulse*1.96)}move(e,t,n,s,r=!1){if(n<=0)return;let o=Math.hypot(e,t),a=(s?2.64:1.46)/Math.max(1,o),c=1-Math.exp(-n*(o>.04?14:23));this.vx+=(e*a-this.vx)*c,this.vz+=(t*a-this.vz)*c,Math.hypot(this.vx,this.vz)<.025&&(this.vx=this.vz=0);let l=this.x+this.vx*n,h=this.z+this.vz*n,u=(d,m)=>Math.abs(d)<4.53&&m<4.65&&m>-1.07&&(m>.38||Math.abs(d)<1.09)&&!(d>3.16&&m>1.15&&m<3.72)&&!(d<-3.58&&m>1.55&&m<4.35);u(l,this.z)?this.x=l:this.vx=0,u(this.x,h)?this.z=h:this.vz=0;let f=Math.hypot(this.vx,this.vz);if(this.walk+=(z(f,.02,1.03)-this.walk)*(1-Math.exp(-n*17)),this.jog+=(z(f,1.5,2.62)-this.jog)*(1-Math.exp(-n*9)),f>.02){if(this.dirX=this.vx/f,this.dirZ=this.vz/f,!r){let x=Math.atan2(this.dirX,this.dirZ)-this.angle;this.angle+=Math.atan2(Math.sin(x),Math.cos(x))*(1-Math.exp(-n*15))}let d=r?Math.abs(this.dirX*Math.cos(this.angle)-this.dirZ*Math.sin(this.angle)):0,m=(.543+.157*this.jog)*(1-.37*d);this.stepLength+=(m-this.stepLength)*(1-Math.exp(-n*17)),this.phase+=Math.PI*f*n/this.stepLength}}advance(e,t){if(this.real+=e,this.elapsed+=e,this.waiting){this.pulse+=e;return}let n=Math.min(926,vn[this.gate]?.[0]??926,this.time+e*t);this.time=this.time<600&&n>=600?n+23:Gf(n)}accept(){let e=vn[this.gate];this.time=e[0]+.02,this.gate++,this.hold=0,this.pulse=0,e[1]==="price"&&(this.returning=!0)}cancel(){this.returning=!1,this.gate=vn.length-1,this.time=920}adjust(e){switch(this.waiting?.[1]){case"pose":this.pose=(this.pose+e+3)%3;break;case"fan":this.fan=Math.max(0,Math.min(100,this.fan+e*5));break;case"light":this.spin=Math.max(-.58,Math.min(.58,this.spin+e*.18));break}}get readout(){let e=this.time,t=(n,s)=>Math.round(Ba(e,n,s)*100)+"%";return e<46?"01  /  03":e<180?e<80?"\u96FE\u5316  "+t(46,76):e<166?this.imprint?"\u540C\u6B65\u5B8C\u6210":"\u5F15\u5BFC\u5B8C\u6210":"\u6B63\u5728\u6392\u6C14":e<265?e<235?"\u6E05\u6D17  "+t(188,235):e<252?"\u6B63\u5728\u6392\u6DB2":"\u79FB\u9001\u5C31\u7EEA":e<378?"\u786C\u5316\u7387  "+t(327,351):e<484?"\u6D82\u5E03\u7387  "+Math.round(uh(e)*100)+"%":e<548?"\u5B9A\u578B\u7387  "+t(488,528):e<590?"\u6E17\u900F\u7387  "+t(555,585):e<626?"\u79FB\u9001\u8D28\u68C0":e<691?e<669?"\u68C0\u9A8C  "+t(655,669):"\u68C0\u9A8C\u5408\u683C":e>=707&&e<712?"\u88C5\u5907\u914D\u5907":e<707?e<698?"\u79FB\u9001\u5B9A\u4F4D":e<700?"\u5BF9\u51C6\u5DE6\u4E0A\u81C2":e===700?"\u523B\u7801  "+Math.floor(Hf(this)*100)+"%":"DLF\u20139574  \xB7  \u5DF2\u523B\u5370":e<764?"\u5C01\u88C5  "+t(728,743):e<912?"DLF\u20139574":this.returning?"\u5373\u5C06\u56DE\u6536":"\u9648\u5217\u4E2D"}};var us="9574",pM=[52,289,97,352,49,304,112,37,292,100];function Qm(){let i="";for(let e of[148,...Array.from(us,t=>pM[+t]),148]){i&&(i+="0");for(let t=8;t>=0;t--)i+=(t%2?"0":"1").repeat(e&1<<t?2:1)}return i}function Co(i,e,t,n,s){let r=Qm();for(let o=0;o<r.length;o++)if(r[o]==="1"){let a=Math.round(o*n/r.length),c=Math.round((o+1)*n/r.length);i.fillRect(e+a,t,c-a,s)}}var $m=Qm(),fh=Array.from($m.matchAll(/1+/g),i=>{let e=s=>(50+Math.round(924*s/$m.length))/1024,t=e(i.index),n=e(i.index+i[0].length);return{left:t,right:n,u:(t+n)/2}});function e0(i){let e=i>=.806,t=Math.max(0,i-.035)/.771*fh.length,n=Math.min(fh.length-1,Math.floor(t)),{left:s,right:r,u:o}=fh[n],a=n%2===0,c=Math.min(1,(t-n)/.886),l=.314+.624*(a?1-c:c),h=Math.max(0,Math.min(1,(i-.806)/.194)),u=Math.max(0,Math.min(1,(t-n-.886)/.114)),f=fh[n+1]?.u??o;return{left:s,right:r,down:a,text:h,u:e?.213+.575*h:o+(f-o)*u,v:e?.168+.086*Math.sin(h*Math.PI*21):l,draw:e||i>=.035&&u===0}}function mM(i){let e=i.geometry,t=e.attributes,n=e.index.array,s=[],r=[],o=[],a=[],c=[],l=new Map;function h(f){if(l.has(f))return l.get(f);let d=t.position.getX(f),m=t.position.getY(f),x=t.position.getZ(f),g=Math.atan2(-d-.1145+.18*(m-1.23),x-.003),p=s.length/3;s.push(d,m,x);for(let v=0;v<4;v++)r.push(t.skinIndex.getComponent(f,v)),o.push(t.skinWeight.getComponent(f,v));return a.push(.5+(.995-g)/1.55,.5+(m-1.238)/.0235),l.set(f,p),p}for(let f=0;f<n.length;f+=3){let d=n[f],m=t.position.getY(d);if(t.surfaceKind.getX(d)!==1||t.position.getX(d)>-.083||m<1.18||m>1.276)continue;let x=h(d),g=h(n[f+1]),p=h(n[f+2]);Math.max(a[2*x],a[2*g],a[2*p])-Math.min(a[2*x],a[2*g],a[2*p])>1||[x,g,p].some(v=>Math.abs(a[2*v]-.5)<1.1&&Math.abs(a[2*v+1]-.5)<1.1)&&c.push(x,g,p)}let u=new Et;return u.setAttribute("position",new ut(s,3)),u.setAttribute("skinIndex",new $s(r,4)),u.setAttribute("skinWeight",new ut(o,4)),u.setAttribute("uv",new ut(a,2)),u.setIndex(c),u}function Mr(i,e,t){let{index:n,attributes:{uv:s}}=i.geometry,r=new pi,o=new C(e,t,0),a=new C;for(let c=0;c<n.count;c+=3){let l=n.getX(c),h=n.getX(c+1),u=n.getX(c+2);if(r.a.set(s.getX(l),s.getY(l),0),r.b.set(s.getX(h),s.getY(h),0),r.c.set(s.getX(u),s.getY(u),0),!r.containsPoint(o))continue;r.getBarycoord(o,a);let f=new C;return d=>(i.getVertexPosition(l,d).multiplyScalar(a.x),d.addScaledVector(i.getVertexPosition(h,f),a.y),d.addScaledVector(i.getVertexPosition(u,f),a.z),i.localToWorld(d))}throw Error("Missing upper arm surface at "+e+","+t)}function t0(i,e){let t=new tr(mM(i),e);return t.name="DLF-"+us,t.bind(i.skeleton,i.bindMatrix),t.frustumCulled=!1,t.layers.set(2),i.add(t),t}function n0(i,e){let t=ee(i),n=[],s=Gt(i,0,.264,-.412,vi,.49,2.28),r=ee(e,0,1.73,5.137,me);for(let c=-3;c<=3;c++)if(U(r,c*1.343,0,0,1.318,3.26,.058,c?xt:Ke,.022),U(r,c*1.343,1.266,.043,.782,.025,.036,c?$e:rt),c)for(let l=0;l<6;l++)U(r,c*1.343,-1.324+l*.069,.051,1,.029,.057,yt);for(let c of[-1,1]){let l=3.14*c,h=ee(e,l,0,.132);U(h,0,1.313,0,1.479,1.98,.096,et,.046),U(h,0,1.313,.057,1.421,1.925,.043,Ke,.033);for(let f of[.388,.42])ot(h,0,1.536,.096,f,.006,f>.4?rt:et);for(let f=0;f<28;f++){let d=ee(h,0,1.536,.096);d.rotation.z=f*me/14,U(d,0,.481,0,.012,f%7?.042:.094,.007,f%7?et:rt)}Wt(h,0,1.536,.106,1.192,c<0?"01":"03","","#ffbdd4","#101926",159),Wt(h,0,.74,.107,1.084,"\u4F7F \u7528 \u4E2D","IN SESSION","#f4e0e6","#101926");for(let f=0;f<4;f++)U(h,.17*f-.252,.468,.099,.122,.021,.005,f?yt:rt);U(e,c*1.249,1.32,-1.852,.057,2.434,3.41,Ke);for(let f=0;f<4;f++){let d=-.612-.82*f;U(e,c*1.214,1.421,d,.043,1.89,.781,yt,.013),U(e,c*1.181,1.432,d-.375,.012,1.76,.015,$e)}for(let f=0;f<5;f++)U(e,c*1.263,.42+f*.048,-2.212,.16,.029,2.42,fn);let u=ee(i,0,0,-.204);n.push(u),U(u,0,1.314,0,1.284,2.626,.107,xt,.037),U(u,0,1.314,-.055,1.225,2.513,.022,Ke,.009),U(u,-c*.575,1.342,-.087,.022,2.389,.015,$e);for(let f=0;f<5;f++)U(u,0,.338+f*.1,-.079,.82,.037,.018,yt);for(let f of[.273,2.344])U(u,0,f,-.088,1.02,.011,.012,Rt);for(let f=0;f<2;f++){let d=ee(e,.916*c,.735+f*1.303,-3.574);U(d,0,0,0,.201,.384,.093,et,.03);for(let m of[-1,0,1])Te(d,0,m*.106,.062,.036,.065,Ke,12).rotation.x=me/2}}for(let c of[-1,1])U(t,c*.116,0,0,.311,.014,.081,Ln,0,.54*c),U(e,c*.435,.013,-.166,.035,.008,2.88,rt),U(e,c*.713,.072,-1.75,.073,.13,.606,Rt,.023);let o=Gt(i,.25,1.893,-2.23,ri,.6,2.49),a=Dn(i,124,[1.27,1.53,.48],16751841,.48);a.position.set(0,1.15,-3);for(let c of n)kt(c);return(c,l)=>{let h=z(c,46,49)*(1-z(c,174,178));n.forEach((u,f)=>{u.position.x=(2*f-1)*(.647+1.32*(1-h))}),t.visible=c<46,t.position.set(0,.032,1.636-l%1.4),s.intensity=c<46?.91+.39*Math.cos(l*4):.14,o.color.set(c>68?16148451:ri),o.intensity=(.79+.24*Math.cos(l*1.24))*(.61+h),a.visible=c>57&&c<83,a.material.opacity=.38*z(c,57,61)*(1-z(c,64,83)),a.position.z=-3.05+.9*z(c,57,66),a.rotation.z=.13*l}}function i0(i,e,t){for(let[u,f]of t){let d=f==="05"?rt:f==="03"?oi:$e;for(let x of[-1,1]){let g=ee(e,x*1.05,.462,u);U(g,x*.73,-.29,0,.201,.354,2.43,Ke,.049);for(let p of[-1,1]){let v=ee(g,x*.64,-.424,p*1.076);Te(v,0,.159,0,.131,.318,xt),Te(v,0,.255,0,.102,.203,et),Te(v,0,.295,0,.11,.047,d)}for(let p=0;p<11;p++){let v=ee(g,x*.097,0,0);v.rotation.y=p*me/5.5,Te(v,0,0,.116,.011,.013,Rt,8)}}let m=ee(e,0,3.986,u);for(let x=0;x<3;x++)ot(m,0,x*.078,0,1.032+x*.054,.039,x===1?d:et,!0);Te(m,0,.21,0,1.172,.126,xt,44);for(let x=0;x<12;x++){let g=ee(m,0,0,0,x*me/6);U(g,0,.23,1.16,.105,.455,.127,fn,.021),U(g,0,.003,1.16,.079,.037,.079,d)}}for(let u=0;u<19;u++){let f=ee(e,-2.739,0,6-5*u);for(let d=0;d<2;d++){let m=2*d-1;for(let x=0;x<4;x++){U(f,.211*m,.02,.651*x,.381,.016,.532,xt);for(let g=0;g<6;g++)U(f,.211*m,.03,.651*x-.22+.087*g,.262,.014,.032,Ke)}}if(u%3===0)for(let d=0;d<6;d++){let m=ee(f,.98,0,-1.18+.181*d);Te(m,0,.32,0,.037,.64,et,8),Te(m,0,.51,0,.043,.12,oi,8)}}let n=[];for(let u of[-1,1]){let f=ee(i,-.56,1.46,-9+u*1.16),d=ee(f);n.push({rig:d,p:f,side:u}),Te(f,0,.656,0,.066,1.441,et,12),Te(f,0,.119,0,.125,.343,yt,12),ot(f,0,.251,0,.123,.016,$e,!0),U(d,.292,0,0,.615,.205,.218,wn,.045),Ot(d,.287,.008,.111,.312,.083,Ps),Te(d,.529,0,0,.141,.251,Rt).rotation.x=me/2,U(d,.573,0,-u*.172,.298,.164,.316,Ke,.043),U(d,.565,0,-u*.342,.183,.061,.033,$e),Ct(d,.565,0,-u*.37,vi,.39,.39,.71);let m=ee(e,-.56,3.172,-9+u*1.16);Te(m,0,.056,0,.144,1.681,yt,16),Te(m,0,-.611,0,.162,.097,et),Te(m,0,-.682,0,.148,.034,$e)}let s=ee(i,0,.477,-9);for(let u=0;u<36;u++){let f=ee(s,0,0,0,u*me/18);U(f,0,0,1.155,u%6?.078:.143,.018,.034,u%6?et:rt)}kt(s);let r=ee(i,0,0,-9);ot(r,0,0,0,.715,.008,$e,!0);for(let u=0;u<10;u++){let f=ee(r,0,0,0,u*me*.2);U(f,0,0,.715,.112,.04,.047,yt,.007),U(f,0,0,.689,.046,.012,.009,Ln)}kt(r),r.traverse(u=>{u.isMesh&&u.layers.set(1)});let o=ee(i,0,1.41,-36),a=new Dt({color:16768940,transparent:!0,opacity:.32,depthWrite:!1,blending:Vn});for(let u=0;u<49;u++){let f=U(o,0,0,0,.068+.203*Math.random(),.005,.006,a);f.userData={dx:Math.random()*3.13,y:Math.random()*1.75-.875,z:Math.random()*1.6-.8}}let c=Gt(i,-.98,1.98,-36,16747305,0,3.6),l=Gt(i,.817,1,-67,16722249,0,2.2),h=Dn(i,137,[1.088,.384,1.172],16751061,.042);return h.position.set(0,1,-9),(u,f,d)=>{let m=z(u,324,328)*(1-z(u,352,357)),x=hh(u);s.rotation.y=u*.51,r.visible=m>.03,r.position.y=x,r.rotation.y=f*1.63;for(let{p,rig:v,side:y}of n)p.position.y=3.08+(x-3.08)*m,v.rotation.y=y*(1-m)*1.48,v.rotation.z=.068*Math.sin(u*2.45)*m;h.visible=m>.72,h.material.opacity=.28,h.position.y=x,h.rotation.y=f*3;let g=z(u,494,498)*(1-z(u,529,537));if(c.intensity=g*(1.72+d.fan/37+.342*Math.sin(f*4)),o.visible=g>0,o.visible)for(let p of o.children){let{dx:v,y,z:_}=p.userData;p.position.set((f*(.95+d.fan/21)+v)%3.13-1.58,y+.068*Math.sin(f*5+v),_),p.rotation.z=.056*Math.cos(f*4+v)}l.position.y=1.45+.82*Math.sin(u*1.64),l.intensity=u>655&&u<670?1.5:u>=670&&u<686?.75:0,l.color.set(u<670?16722249:6684629)}}var s0=[[-9,"01","\u9AA8 \u9ABC \u6210 \u5F62","METAL CASTING"],[-23,"02","\u6811 \u8102 \u6D82 \u5E03","RESIN FINISH"],[-36,"03","\u70ED \u98CE \u5B9A \u578B","WIND TUNNEL"],[-49,"04","\u4E73 \u80F6 \u6D78 \u6E0D","LATEX BATH"],[-67,"05","\u54C1 \u8D28 \u68C0 \u9A8C","OPTICAL CHECK"],[-73,"06","\u6FC0 \u5149 \u523B \u7801","LASER MARKING"],[-82,"07","\u5C01 \u88C5 \u8D34 \u6807","PACKAGING"]];function br(i,e,t,n,s,r,o,a,c=$e){let l=ee(i,t,n,s,r);U(l,0,0,-.093,o+.15,a+.16,.17,et,.045),U(l,0,0,-.043,o+.049,a+.052,.076,Ke,.026);for(let h of[-1,1]){U(l,h*(o*.5+.05),0,.001,.014,a*.91,.011,c),U(l,0,h*(a*.5+.04),.002,o*.61,.009,.009,fn);for(let u of[-1,1])Te(l,h*(o*.5+.021),u*(a*.5+.021),.014,.012,.021,Rt,12).rotation.x=me/2}return l.updateWorldMatrix(!0,!1),e.push({world:l.matrixWorld.clone(),width:o,height:a}),l}function gM(i,e,t){for(let n of[-1,1]){U(i,1.51*n,1.65,e,.52,3.3,1.12,wn,.11),U(i,1.5*n,1.65,e+.57,.316,3,.045,xt,.036),U(i,1.42*n,1.63,e+.6,.039,2.9,.024,t),U(i,1.52*n,.55,e,.6,.5,1.2,yt,.03);for(let s=0;s<5;s++)U(i,1.58*n,2.21+s*.08,e+.61,.1,.028,.024,fn);U(i,1.25*n,2.94,e,.43,.86,1,wn,.035).rotation.z=n*.82}U(i,0,3.14,e,3.4,.61,1.09,wn,.12),U(i,0,2.96,e+.53,2.4,.15,.12,yt,.035),U(i,0,2.969,e+.601,1.85,.048,.012,t),Ot(i,0,3.26,e+.556,1.27,.086,Ps)}function r0(i,e,t,n){let s=ee(i,e,t,n,e<0?me*.5:-me*.5);Te(s,0,0,-.2,1.12,.43,Ke,48).rotation.x=me*.5;for(let[o,a,c]of[[1.1,.16,wn],[.91,.04,et],[1.03,.027,$e]])ot(s,0,0,0,o,a,c);let r=ee(s,0,0,.01);for(let o=0;o<10;o++){let a=ee(r);a.rotation.z=o*me*.2,U(a,.49,.04,0,.72,.21,.023,yt,.01).rotation.set(.31,0,.29)}for(let o=1;o<=6;o++)ot(s,0,0,.122,o*.143,.008,et);return Te(s,0,0,.07,.23,.23,fn).rotation.x=me/2,r}function Wf(i){let e=ee(i),t=ee(e);U(e,0,1,-.421,1.27,2.08,.06,9127535,.028);let n=new Yt({color:14256557,emissive:5842497,metalness:.42,roughness:.33});for(let l of[-1,1]){U(e,.598*l,1,.061,.087,2.08,1.012,n,.023);for(let h of[-.308,.363,.49])U(e,l*.552,1,h,.018,1.966,.012,h===.363?rt:Rt);for(let h of[.27,1.16,1.787])U(e,.543*l,h,.455,.034,.072,.184,Rt,.009),U(e,.525*l,h,.467,.011,.021,.099,Ln);U(t,.545*l,1,0,.118,2.052,.057,n,.008),U(t,.492*l,1,-.03,.012,1.935,.007,rt),U(t,.561*l,1,-.03,.009,1.935,.006,Rt),U(e,0,1+l*.995,.061,1.25,.09,1.016,n,.015),U(t,0,1+l*.927,0,.984,.073,.034,n);for(let h of[.101,1.899]){let u=U(t,l*.429,h,-.004,.028,.188,.059,Rt);u.rotation.z=l*(h>1?1:-1)*me/4}}Ot(t,0,1,0,1.058,1.931,cs(16758222,.086));let s=yn(on(512,960,(l,h,u)=>{let f=l.createLinearGradient(0,0,h,u*.21);for(let[d,m]of[[0,0],[.19,0],[.194,.11],[.242,.048],[.244,0],[.25,.08],[.266,.04],[.27,0],[.72,0],[.724,.063],[.91,0]])f.addColorStop(d,"rgba(255,235,251,"+m+")");l.fillStyle=f,l.fillRect(0,0,h,u);for(let d of[0,1]){l.save(),l.translate(h*d,0),l.scale(1-d*2,1);let m=l.createLinearGradient(0,0,62,0);m.addColorStop(0,"#ff97c987"),m.addColorStop(1,"#ffd5e300"),l.fillStyle=m,l.fillRect(0,0,62,u),l.fillStyle="#ffddedba";for(let x=0;x<60;x++)l.fillRect(16,41+x*15,x%5?5:17,1.6);l.restore()}}),!0);Ot(t,0,1,-.002,.984,1.867,s);let r=ee(t,.329,1.254,-.006,me);Wt(r,0,.041,0,.216,"DLF   /   "+us,"SEALED   \xB7   1:1","#ffdeee","#43293f",83);for(let l of[-1,1])U(r,l*.111,.041,0,.004,.054,.001,rt);let o=Wt(t,0,.24,.017,1.07,"DLF\u2013"+us+"    /    \u51B7\u73DE","DOLLIFY   \u2022   GLOSS     1:1","#faf5ff","#321f39"),a=yn(on(970,168,(l,h,u)=>{l.fillStyle="#fff4ed",l.fillRect(0,0,h,u),l.fillStyle="#150d1a",Co(l,100,12,770,144)}));a.side=rn;let c=Ot(t,0,.445,.017,.773,.134,a);return{pack:e,update(l,h=!0){e.visible=h&&l>728&&l<768,t.position.z=.564+.63*(1-z(l,733,738)),t.visible=l>733,o.visible=c.visible=r.visible=l>739}}}function o0(i,e,t){let n=ee(i),s=ee(n),r=on(256,256,L=>{L.fillStyle="#101725",L.fillRect(0,0,256,256);for(let H=0;H<256;H+=32)L.fillStyle="#304055",L.fillRect(0,H,256,3),L.fillStyle="#0b101c",L.fillRect(0,H+4,256,2),L.fillStyle="#6a7990",L.fillRect(5,H+9,7,12),L.fillRect(244,H+9,7,12)});r.wrapT=Ri,r.repeat.y=88,U(s,0,.19,-43,1.94,.38,110,Ke),Ot(s,0,.399,-43,1.74,110,new Yt({map:r,metalness:.27,roughness:.45})).rotation.x=-me/2;for(let L of[-1,1])U(s,L*.94,.366,-43,.116,.094,110,2514341),U(s,L*.93,.415,-43,.023,.013,110,et);let o=[];for(let L=0;L<22;L++){let H=8-L*5,k=ee(n,0,0,H);o.push(k),U(k,0,-.092,0,10,.17,5,xt),U(k,0,4.93,0,10,.17,5,Ke),U(k,0,4.68,0,9.86,.22,.23,yt);for(let Y of[-1,1]){for(let O=-2;O<=2;O++)U(k,2.98*Y,-.035,O,3.95,.07,.987,Ft(L<12?4545392:7438999,.23,.55)),U(k,Y*1.315,.006,O,.035,.01,.976,Rt),U(k,Y*1.46,.011,O,.096,.013,.24,Y===1?oi:$e);U(k,Y*4.58,2.34,0,.19,4.9,5,xt),U(k,Y*4.4,2.42,0,.26,4.44,4.955,yt,.048);for(let O of[1.02,2.91,4.18])U(k,Y*4.218,O,0,.088,.17,5,xt),U(k,Y*4.157,O,0,.059,.034,5,O===2.91?$e:Rt);U(k,Y*4.05,2.28,2.45,.37,4.64,.26,xt),U(k,Y*3.7,3.1,0,1.45,.22,5,xt);for(let O of[3.48,3.88])Te(k,Y*3,O,0,.026,5,Rt,8).rotation.x=me*.5;for(let O of[-2.45,-1.22,0,1.21])U(k,Y*3,3.536,O,.055,.81,.07,Rt),U(k,Y*2.945,3.44,O,.03,.21,.09,et);U(k,Y*2.21,4.37,0,.43,.155,4.29,yt,.046),U(k,Y*2.21,4.28,0,.3,.044,3.87,Ln),U(k,Y*1.235,4.328,0,.055,.034,5,L%4<2?$e:rt);for(let O=0;O<3;O++)Te(k,Y*(.19+O*.34),4.445,0,.11,5,O===2?Rt:et,12).rotation.x=me/2;U(k,Y*1.079,.26,2.43,.16,.32,.66,yt,.03),U(k,Y*1.165,.26,2.43,.018,.04,.46,oi);for(let O=0;O<8;O++)U(k,Y*4.14,.47+O*.05,0,.112,.027,3.9,Ke)}Ct(k,-1.98,4.23,0,11987455,4.2,1.27,.29),kt(k)}for(let L of[-2,-16,-30,-42,-61,-76,-88])gM(s,L,L===-16||L===-76?rt:$e);for(let[L,H,k,Y]of s0){let O=H==="02"||H==="06"?rt:$e;Te(s,0,.2,L,1.68,.4,2246269,56),Te(s,0,.416,L,1.57,.05,xt,56),ot(s,0,.447,L,1.51,.014,O,!0),ot(s,0,.447,L,1.25,.016,et,!0);for(let le=0;le<48;le++){let Pe=ee(s,0,.45,L,le*me/24);U(Pe,0,0,1.37,.018,.009,le%4?.08:.175,le%4?fn:O)}let Q=ee(s,-3.4,0,L,me/2);U(Q,0,1.5,0,4.35,2.98,.41,Ke,.15);for(let le of[-1,1]){Wt(Q,le*1.387,2.49,.219,.827,"DLF    /    "+H,Y,"#adcbd9","#152133",75);for(let Pe=0;Pe<9;Pe++)U(Q,le*1.425,.496+Pe*.184,.219,.738,.071,.057,yt);U(Q,le*.903,1.51,.232,.022,2.363,.025,O)}U(Q,0,1.522,.178,1.674,2.497,.082,xt,.04);for(let le=0;le<4;le++)U(Q,0,2.712-le*.063,.232,1.27,.016,.04,yt);for(let le of[-1,1])U(Q,le*1.988,1.41,.21,.043,2.39,.06,O),U(s,le*1.848,1.74,L-1.54,.18,3.49,.23,et,.028),U(s,le*1.85,.915,L-1.41,.082,1.59,.056,O);let j=ee(s,0,3.56,L-1.6);U(j,0,0,0,4,.72,.22,Ke,.047),Wt(j,0,0,.117,2.75,H+"   /   "+k,Y);for(let le of[-1,1])U(j,le*1.704,.66,0,.066,1.28,.1,et);let he=ee(s,2.456,0,L,-me/2);br(he,e,0,1.642,0,0,2.044,2.426,O);for(let le of[-1,1]){let Pe=le*1.649;U(he,Pe,1.58,-.125,1.091,2.62,.193,xt,.04);for(let nt=0;nt<8;nt++)U(he,Pe,.658+nt*.091,-.017,.873,.036,.024,yt);Wt(he,Pe,2.51,-.01,1.013,"UNIT    /    "+H,"ONLINE   \xB7   "+Y),Ot(he,Pe,1.734,-.014,.76,.093,Ps),U(he,Pe,1.496,-.014,.76,.013,.022,O)}}let a=i0(n,s,s0);kt(s);let c=[r0(n,-1.93,1.47,-36),r0(n,1.91,1.47,-38.92)],l=ee(n,0,-1.64,-49),h=cs(787993,.8);h.metalness=0,h.roughness=.123,Te(l,0,0,0,1.27,1.72,h,64);let u=[];for(let L=0;L<5;L++)u.push(ot(l,0,.862,0,.375+L*.2,.004,Ft(7236498,.27,.18),!0));ot(l,0,.85,0,1.267,.056,et,!0);let f=ee(n),d=cs(7440035,.022);for(let L of[-1,1]){U(f,L*1.3,1.49,-49,.08,2.18,2.27,d);for(let H=0;H<2;H++){let k=-48-H*2;Te(f,L*1.31,1.48,k,.062,2.23,et),Te(f,L*1.31,1.47,k+.07,.017,2.13,as)}}let m=ee(n,0,1.52,-23);m.rotation.y=.73;for(let L of[-1,1]){Te(m,L*1.23,1.241,0,.046,1.23,et),Te(m,L*1.23,1.957,0,.083,1.347,xt),Te(m,L*1.23,1.31,0,.094,.072,$e),U(m,L*1.23,0,0,.13,1.67,.39,fn,.048);for(let H=-.6;H<=.61;H+=.3)Te(m,L*1.13,H,0,.068,.21,Rt,12).rotation.z=me/2,Te(m,L*1.02,H,0,.04,.044,$e,12).rotation.z=me/2}let x=Dn(m,780,[1,1,1],16772840,.052),g=x.geometry.attributes.position,p=g.array.slice();g.setUsage(La),x.frustumCulled=!1;function v(L,H){let k=z(L,426.9,428)*(1-z(L,446.5,447.4)),Y=.58+Oa(uh(L));if(m.position.y=1.52+k*(Math.max(1.19,Math.min(1.71,Y))-1.52),m.rotation.y=.93+.196*k*Math.sin(L*.94),x.visible=k>.001,!x.visible)return;x.material.opacity=.39*k;let O=Y-m.position.y;for(let Q=0;Q<g.count;Q++){let j=p[3*Q],he=(H*(1.82+j*.48)+p[3*Q+1]+1)%1,le=.3*Math.max(-2,Math.min(2,Math.round(O/.3+(Q*7%41/40-.5)*1.48))),Pe=.021+.295*he,nt=le+(O-le)*he+.044*he*(1-he)+j*Pe;g.setXYZ(Q,(Q%2?1:-1)*(.996-he*.91),nt,p[3*Q+2]*Pe)}g.needsUpdate=!0}let y=ee(n),_=new Dt({color:16720964,transparent:!0,opacity:.81,blending:Vn});for(let L=0;L<13;L++)U(y,0,.59+L*.143,0,1.43,.009,.01,_);for(let L=-3;L<=3;L++)U(y,L*.23,1.44,0,.01,1.81,.01,_);kt(y);let S=ee(n);U(S,0,0,0,1.28,.007,1.28,new Dt({color:16732782,transparent:!0,opacity:.09,blending:Vn,depthWrite:!1})),U(S,.493,0,0,.012,.012,1.28,_),Ct(S,.493,0,0,16723542,1.48,.127,.48);let w=ee(n,0,0,-82);U(w,0,3.93,0,3.12,.238,.52,et,.05);let E=ee(w);for(let L of[-1,1])Te(E,.29*L,.56,0,.053,1.32,et),U(E,.496*L,-.084,0,.095,.34,.58,Rt,.032);U(E,0,0,0,1.145,.17,.851,yt,.048),Ot(E,0,.01,.428,1,.12,Ps);let R=Wf(n);for(let L of[S,y])L.traverse(H=>{H.isMesh&&H.layers.set(1)});let M=ee(n);U(M,0,.062,0,.78,.12,.756,wn,.022),U(M,0,.11,0,.805,.025,.764,et,.006);for(let L=0;L<4;L++)Wt(ee(M,0,0,0,L*me/2),0,.052,.381,.389,"D L F   /   9 5 7 4","","#203340","#c6d5df",82);ls(M,0,.128,0,.78,.68);let b=sh(t,2);n.add(b.model);let P=ee(n);U(P,0,0,0,.754,.142,.754,wn,.03);let F=[Gt(n,-1.8,2.85,0,6015743,5,5),Gt(n,1.9,2.37,0,ri,4,5)],X=Dn(n,320,[4.2,3.39,12],vi,.064);return{root:n,turn(L){R.pack.rotation.y=L,M.rotation.y=L,y.rotation.y=L},update(L,H,k,Y){a(L,H,k);let O=Y?-7.8:Jm(L),Q=Y?-10.5:O;for(let he of o)he.visible=Math.abs(he.position.z-Q)<(Y?18:30);r.offset.y=-O*.8,M.position.set(0,.455,O);for(let[he,le]of F.entries())le.position.z=O+(Y?he?-1:.85:-1);F[0].color.set(L>553&&L<590?10268671:6015743),c.forEach(he=>{he.rotation.z=H*(k.fan*.139+.3)}),v(L,H),l.position.y=ch(L)-.86,d.opacity=.016+.08*(z(L,560,567)-z(L,571,578));for(let[he,le]of u.entries())le.scale.setScalar(.988+.027*Math.sin(H*2.68-he*.97)),le.position.y=.863+.0021*Math.cos(H*2.68-he*.97);y.visible=L>655.03&&L<670,y.position.set(.46+.118*Math.sin((L-655)*1.56),0,-67),S.visible=L>327&&L<352||y.visible,S.position.set(0,y.visible?.63+1.585*(.5+.5*Math.sin(L*1.64)):hh(L),O),E.position.y=3.76-.988*(z(L,728,733)-z(L,738,743)),R.update(L),R.pack.position.set(-1.8*(1-z(L,728,734)),.49,O),b.model.visible=P.visible=!Y&&(L<320||L>=380&&L<416||L>625&&L<651);let j=L<320?2.7+z(L,294,320)*14:3+z(L,400,418)*8;return b.model.position.set(0,.56,O-j),b.model.rotation.y=me,b.pose(H,{metal:L<320?1:0,freeze:1,gloss:1}),P.position.set(0,.485,O-j),X.position.set(0,1.38+.31*Math.sin(H*.5),O-2),X.rotation.z=H*.06,O}}}var Sr=C,dh=Ft(15579506,.73,.23),xM=Ft(3020091,.26,.35),_M=new Yt({vertexColors:!0,roughness:.87,side:Kt}),c0=3154744,Xf=16772832,l0=13196332,h0=7685425;function Wa(i,e,t,n,s,r=0,o=28){let a=new $i(e.map(p=>new Sr(...p))),c=a.computeFrenetFrames(o,!1),l=[],h=[],u=[],f=28,d=(p,v)=>{l.push(p.x,p.y,p.z),h.push(v.r,v.g,v.b)},m=1547,x=()=>(m=Math.imul(m,16807)>>>0)/4294967296;for(let p=0;p<=o;p++){let v=p/o,y=a.getPointAt(v),_=c.tangents[p],S=new Sr().crossVectors(_,new Sr(0,0,1)).normalize(),w=new Sr().crossVectors(S,_).normalize();for(let E=0;E<f;E++){let R=E*2*me/f,M=y.clone().addScaledVector(S,t(v)*Math.cos(R)).addScaledVector(w,n(v)*Math.sin(R)),b=new Ue(s(v,R)).multiplyScalar(.9+.1*Math.sin(R)+.06*x());if(d(M,b),p){let P=(p-1)*f+E,F=(p-1)*f+(E+1)%f;u.push(P,P+f,F,F,P+f,F+f)}}}if(r)for(let p=1;p<o;p++)for(let v=0;v<f;v++){let y=p*f+v,_=new Sr().fromArray(l,y*3),S=_.clone().sub(a.getPointAt(p/o)),w=S.length(),E=c.tangents[p],R=new Sr().crossVectors(E,S.normalize()).normalize(),M=Math.min(w*.54,r*(.45+.74*x())),b=new Ue().fromArray(h,y*3).multiplyScalar(.86+.48*x()),P=l.length/3;_.addScaledVector(S,-M*.065),d(_.clone().addScaledVector(R,-M*.21),b),d(_.clone().addScaledVector(R,M*.21),b),d(_.addScaledVector(E,M).addScaledVector(S,M*.38).addScaledVector(R,M*(x()-.5)),b),u.push(P,P+1,P+2)}let g=new Et;return g.setAttribute("position",new ut(l,3)),g.setAttribute("color",new ut(h,3)),g.setIndex(u),g.computeVertexNormals(),Jt(i,new lt(g,_M))}function a0(i,e,t,n){let s=new $i(e.map(r=>new Sr(...r)),!0);return Jt(i,new lt(new ar(s,48,t,8,!0),n))}function yM(i,e){let t=ee(i);for(let n of[-1,1]){let s=ee(t);if(s.scale.x=n,e==="dog"){Wa(s,[[.077,1.595,.009],[.132,1.624,.008],[.171,1.587,.026],[.175,1.495,.036],[.183,1.417,.03],[.172,1.395,.036]],d=>.05*Math.pow(Math.sin(d*me),.43),d=>.033*Math.pow(Math.sin(d*me),.48),(d,m)=>d>.79+.06*Math.cos(3*m)?4336434:d<.28?12223322:h0,.012);continue}let r=e==="fox",o=e==="neon",a=ee(s,.086,1.567,.011,-.3);a.rotation.z=r?-.32:-.225;let c=r?.232:.163,l=[[0,0,0],[.005,c*.38,.003],[.012,c*.75,-.013],[.018,c,-.024]],h=f=>Math.pow(1-f,.82)*(.07+.025*Math.sin(me*f));Wa(a,l,h,f=>h(f)*.58,f=>o?2628429:r&&f<.69?l0:c0,o?0:.012);let u=ee(a,.001,.023,.022);if(u.scale.set(.706,.72,.67),Wa(u,l,h,f=>h(f)*.48,f=>o?7873130:f<.35?Xf:15243681,o?0:.012),o){let f=[[-.058,.036,.028],[-.029,.108,.014],[.014,.153,-.009],[.05,.101,.012],[.061,.035,.031],[.006,.025,.044]];a0(a,f,.006,rt),a0(a,f.map(([d,m,x])=>[d*.68,m*.68+.016,x+.014]),.0033,$e)}else for(let f of[-.026,0,.026]){let d=c*(.45+.16*(1-Math.abs(f)/.026));Wa(a,[[f,.025,.029],[f,.055,.047],[f*.86+.006,d,.033]],m=>.015*(1-m),m=>.008*(1-m),()=>Xf,.004,9)}}return t}function vM(i,e){let t=e==="fox",n=e==="cat",s=n?[[0,0,0],[-.12,-.19,-.13],[-.34,-.27,-.17],[-.44,-.075,-.12],[-.41,.173,-.1],[-.315,.182,-.079]]:t?[[0,0,0],[-.17,-.18,-.113],[-.313,-.18,-.128],[-.39,.037,-.09],[-.4,.251,-.03],[-.313,.388,-.021]]:[[0,0,0],[-.143,-.07,-.111],[-.323,-.004,-.11],[-.373,.179,-.04],[-.296,.238,-.04],[-.25,.17,-.029]],r=o=>n?.027*Math.min(1,Math.sqrt((1-o)*20)):(t?.116:.064)*Math.pow(Math.sin(o*me),t?.86:.52);return Wa(i,s,r,r,(o,a)=>o>(t?.727:.84)+.024*Math.sin(a*5)?Xf:t?l0:n?o>.6&&Math.cos(o*68)>.44?8876677:c0:h0,n?.006:t?.033:.019,48)}function MM(i){let e=ee(i,0,1.326,.007);e.scale.set(.89,.89,.93);let t=Te(e,0,0,0,.071,.043,xM,64);t.scale.z=.075;for(let s of[-.021,.021])ot(e,0,s,0,.073,.003,dh,!0);for(let s=-4;s<=4;s++){let r=s*.39;U(e,.072*Math.sin(r),0,.074*Math.cos(r),.009,.009,.004,dh,.001,r).rotation.z=me/4}ot(e,0,-.02,.079,.014,.0033,dh),U(e,0,-.041,.089,.108,.04,.01,dh,.005);let n=on(512,152,(s,r,o)=>{s.fillStyle="#290f32",s.fillRect(0,0,r,o),s.fillStyle="#ffdfa2",s.textAlign="center",s.font="bold 86px monospace",s.fillText("DLF-9574",r/2,107)});return Ot(e,0,-.041,.0943,.1,.032,yn(n)),e}function u0(i){let e=ee(i.joint.Head,0,-1.352,-.01),t=ee(i.joint.Spine,0,-1.026,0),n=ee(i.joint.Hips,0,.03,-.118),s=MM(t),r=["cat","dog","fox","neon"].map(a=>[a,yM(e,a)]),o=["cat","dog","fox"].map(a=>[a,vM(n,a)]);for(let a of[e,t,n])a.traverse(c=>{c.isMesh&&c.layers.set(1)});return(a,c,l,h)=>{if(e.visible=t.visible=n.visible=!!a&&c>=707,!e.visible)return;s.visible=a.collar;for(let[f,d]of r)d.visible=a.ears===f;for(let[f,d]of o)d.visible=a.tail===f;let u=h||c>725&&c<911;n.rotation.z=u?0:.054*Math.sin(2.04*l),n.rotation.y=u?0:.096*Math.sin(1.57*l),e.rotation.z=u?0:.011*Math.sin(l*2.6)}}function qf(i,e,t){let n=ee(i,e,0,t,me);Te(n,0,.138,0,.23,.27,yt),ot(n,0,.243,0,.22,.015,$e,!0),U(n,0,.354,-.07,.75,.189,.512,wn,.086),U(n,0,.429,0,.497,.088,.512,xt,.044),U(n,0,.863,-.25,.67,1.06,.181,wn,.067),U(n,0,.896,-.195,.539,.928,.16,Ke,.071);for(let s of[-1,1])U(n,s*.338,.471,.025,.101,.465,.686,wn,.044),U(n,s*.338,.704,.069,.091,.026,.522,et,.009),U(n,s*.278,.998,-.122,.011,.67,.019,$e);ls(n,0,.008,0,1.95,1.47)}function f0(i,e){let t=ee(i),n=ee(t);Ao(n,10,12,-.24,1,Ft(3163484,.42,.25)),U(n,0,3.71,0,10,.18,12,Ke);for(let c of[-1,1]){U(n,c*4.91,1.8,0,.256,3.59,12,yt);for(let l of[-5,-3,-1,1,3,5])U(n,c*4.738,1.793,l,.1,3.42,1.955,xt),U(n,c*4.66,1.534,l-1,.056,2.889,.026,c<0?rt:$e);for(let l of[1,3,5])U(n,c*1.98,3.49,l,2.88,.19,.3,et,.04),U(n,c*1.98,3.38,l,2.63,.025,.21,Ln);U(n,c*.73,.012,2.786,.026,.009,5.47,$e),U(n,c*4.61,.14,0,.14,.263,11,et)}U(n,0,1.76,5.23,9.89,3.6,.113,yt),U(n,0,1.76,-5.336,9.89,3.6,.121,yt),U(n,0,3.2,.005,9.88,.8,.45,Ke),Wt(n,0,3.21,.234,2.957,"\u4EBA \u5076 \u7F8E \u5BB9 \u5B9E \u9A8C \u5BA4","D O L L I F Y    /    B E A U T Y    L A B");for(let c=-1;c<=1;c++){let l=c*3.14,h=ee(n,l,0,0);for(let u of[-1,1])U(h,u*1.417,1.42,-2.5,.196,2.91,5.33,xt),U(h,u*1.398,1.396,.168,.191,2.847,.15,et,.036),U(h,u*1.398,1.387,.252,.037,2.47,.029,c?rt:$e);if(U(h,0,2.77,-2.46,3.01,.16,5.06,Ke),U(h,0,2.675,-1.96,.17,.03,3.37,Ln),U(h,0,1.38,-4.71,2.835,2.76,.18,Ke),c||(br(h,e,0,1.248,-3.64,0,2.208,2.238),U(h,0,1.383,-4.18,2.66,2.76,.86,yt)),qf(h,0,-1.681),U(h,0,2.461,.063,1.22,.289,.129,Ke,.035),Wt(h,0,2.46,.135,1.086,"0"+(c+2)+"  /  "+(c?"\u4F7F\u7528\u4E2D":"\u7A7A   \u4F4D"),c?"OCCUPIED":"AVAILABLE",c?"#ff82ad":"#73fcff","#101626",57),c){let u=cs(2767699,.72);U(h,0,1.26,.007,2.596,2.54,.052,u);for(let f=-4;f<5;f++)U(h,.27*f,1.19,.045,.01,2.36,.017,yt)}else ot(h,0,.015,-1.68,.708,.012,$e,!0),U(h,.644,.599,-1.58,.157,1.166,.17,xt,.04),U(h,.644,1.144,-1.58,.277,.212,.23,Ke,.029),Te(h,.644,1.146,-1.452,.068,.035,rt).rotation.x=me/2,Ct(h,.644,1.146,-1.406,ri,.76,.67,.65)}for(let c=0;c<3;c++)for(let l of[-1,1])U(n,.119*l,.014,.36+c*.477,.304,.014,.064,$e,0,.54*l);let s=ee(n,3.942,0,2.42,-me/2);U(s,0,.469,0,2.23,.94,1.027,xt,.044),U(s,0,.957,0,2.36,.102,1.11,fn,.026),U(s,0,.868,.531,2.12,.025,.026,rt),U(s,0,1.343,0,.08,.71,.12,et),U(s,0,1.58,0,1.24,.74,.16,Ke,.046),Wt(s,0,1.68,.083,1.068,"\u4ECA\u65E5\u5DF2\u6253\u5361","CHECKED IN  \u2022  2 PT"),Wt(s,0,1.421,.083,.94,"\u5019\u8865\u5165\u804C   /   0 of 6","#   STAFF   ID    019","#ffc3d9");let r=ee(n,-4.635,1.738,2.75,me/2);U(r,0,0,-.04,3.32,1.35,.08,Ke,.033),Wt(r,0,0,.009,2.85,"DOLLIFY    /    02","BEAUTY LAB    \xB7    RECEPTION","#f3e6dd","#101926");for(let c of[-.57,.57])U(r,0,c,.006,3.14,.012,.012,rt);let o=n0(t,n);kt(n);let a=Dn(t,370,[2.98,2.72,3.33],16755920,.386);return a.position.set(0,1.22,-2.718),Gt(t,1.03,2.17,-1.547,vi,3.75,4.28),Gt(t,-2.306,2.23,1.316,ri,4.87,4.47),{root:t,update(c,l){o(c,l),a.visible=c>57&&c<176,a.rotation.y=.11*l,a.material.opacity=.313*z(c,57,66)*(1-z(c,167,177))}}}function d0(i){let e=ee(i),t=ee(e);Ao(t,10,10,0,1,xt),U(t,0,3,0,10,.2,10,Ke);for(let l=0;l<8;l++){let h=ee(t,0,0,0,l*me/4);U(h,0,1.5,-3.28,2.769,3.06,.217,wo),U(h,0,1.587,-3.086,2.472,1.694,.269,yt,.069),U(h,0,1.593,-2.91,2.217,1.445,.108,xt,.024),Ot(h,0,2.283,-2.847,2.18,.078,Ps);for(let u of[-1,1])U(h,u*1.058,1.556,-2.843,.021,1.257,.021,$e),Te(h,u*1.19,1.47,-2.65,.076,3.027,et);for(let u=0;u<8;u++)U(h,0,1.043+u*.142,-2.795,1.906,.037,.066,Ke);U(h,0,1.55,-2.69,.222,2.7,.19,yt),Wt(h,0,2.27,-2.61,1.42,l?"WASH    /    0"+l:"\u6E05 \u6D17 \u5DE5 \u5E8F","A.M.A.S.    DECONTAMINATION"),U(h,0,.63,-2.285,2.571,.08,.108,Rt,.038),U(h,0,2.72,-2.77,1.426,.064,.123,Ln),Ct(h,0,2.68,-2.67,vi,2.18,.78,.33),U(h,0,1.42,-1.246,1.006,2.963,.026,cs(2719381,.058)),Te(h,.515,1.431,-1.236,.02,2.88,fn,10)}kt(t);let n=ee(e);for(let[l,h]of[[1,yt],[.932,$e],[1.14,et]])ot(n,0,0,0,l,l===1?.076:.02,h,!0);for(let l=0;l<16;l++)U(ee(n,0,0,0,l*me/8),0,0,.887,.237,.059,.11,l%4?$e:rt);let s=Te(e,0,0,0,1.23,2.67,cs(2387603,.36),44),r=ee(e);for(let l=0;l<5;l++)ot(r,0,0,0,.19+.241*l,.004,cs(10087935,.42),!0);let o=Gt(e,.773,.22,-.52,5492735,2,2.79),a=Dn(r,220,[1.71,.047,1.71],10089471,.073),c=Dn(e,388,[1.78,2.65,1.78],vi,.057);return Gt(e,-.7,2.291,-.96,vi,3.194,3.28),Gt(e,.5,.413,1.5,ri,1.45,3.13),{root:e,update(l,h){let u=z(l,190,203)-z(l,234,252);s.position.y=-1.34+2.33*u+.015*Math.sin(3*h),c.visible=u>.04,r.visible=u>.02,r.position.y=s.position.y+1.344,r.scale.setScalar(.965+.048*Math.sin(h*3.5)),a.rotation.y=h*.42,o.position.y=n.position.y,o.intensity=1.37+u*2.4,c.position.y=s.position.y+h%2*.388,c.rotation.y=h*.22,n.rotation.y=h*.8,n.position.y=2.72-z(l,188,194)*(.41+1.832*(.5-.5*Math.cos(h*1.49)))*(1-z(l,235,253))}}}function p0(i){let e=ee(i),t=ee(e);Ao(t,8,12,0,2,wo);for(let c of[-1,1]){U(t,c*2.66,1.931,0,.307,4,12,Ke);for(let l of[.17,2.6])U(t,c*2.41,l,0,.064,.017,12,oi);for(let l=-5;l<6;l+=2)U(t,c*2.363,1.387,l,.248,2.306,1.49,xt),U(t,c*2.123,1.8,l,.074,.106,.132,l<2?as:rt)}U(t,0,1.741,-5.8,5.33,3.6,.211,xt);for(let c=-2;c<=2;c++)U(t,c*.943,1.735,-5.626,.62,2.554,.11,Ke);for(let c=-2;c<=2;c++)U(t,c*.943,2.26,-5.553,.02,.06,.047,c%2?as:rt);for(let c of[.09,.27,3.2])U(t,0,c,-5.521,4.36,.019,.056,oi);for(let c of[-1,1]){for(let l=0;l<5;l++){let h=ee(t,c*1.973,1.263,4-l*2,-c*me/2);U(h,0,0,0,1.326,2.087,.503,Ke,.04);for(let u of[-1,1])U(h,u*.62,0,.266,.081,2.029,.111,l%2?Rt:13140130,.02),U(h,u*.57,0,.303,.014,1.982,.011,l%2?oi:rt),U(h,0,u*.994,.277,1.275,.078,.066,et),U(h,u*.62,0,.14,.019,1.908,.02,oi);U(h,0,0,.254,1.132,1.918,.019,7619426),Wt(h,0,.293,.277,1.01,"DLF \u2013 "+(9560+5*(c+1)+l),"IN TRANSIT","#ffe3cf","#1e1323");for(let u=0;u<7;u++)U(h,0,-.678+.065*u,.277,.869,.024,.022,yt);Wt(h,0,.701,.278,.625,"\u2191\u3000 \u2191\u3000 \u2191","","#fbd8e9",null,123)}for(let l=0;l<20;l++)U(t,c*.939,.017,4.85-l*.511,.105,.025,.149,Rt)}U(t,0,.024,0,1.592,.044,12,xt);let n=ee(e);for(let c of[-1,1])for(let l=0;l<28;l++)U(n,c*.774,.051,6-l*.48,.039,.009,.223,oi);kt(n);let s=Gt(e,.77,1.316,-.92,4390829,.249,1.5);U(t,.78,1.227,-1.191,.296,.352,.215,Ke,.021);let r=U(t,.78,1.227,-1.053,.195,.195,.073,as,.022);Ct(t,.78,1.227,-.98,2097029,.676,.716,.63),Wt(t,.78,1.489,-1.09,.59,"\u5C55 \u5385  /  OUT","","#81f7af","#132734",74);let o=ee(e),a=Wf(o);a.pack.rotation.y=me,a.pack.position.y=-.09,a.update(763);for(let c of[-1,1])Gt(e,c*1.044,2.42,-1.97,16757974,2.35,4.8);return kt(t),{storage:e,frame:o,update(c,l){n.position.z=l*.45%.48,s.intensity=c>901?.78+.39*Math.sin(l*4):.037,r.position.z=-1.053-.045*(z(c,906,906.26)-z(c,906.26,906.68))}}}var Po=Ft(1054253,.28,.35),Tr=Ft(2696259,.41,.36),Xt=Ft(15251073,.72,.23),ph=Ft(5447490,.11,.68),Ls=Xn(16039559),Mi=Xn(16772039),bM=Xn(14543103);function SM(){return yn(on(2048,768,(i,e,t)=>{let n=9574,s=()=>(n=n*16807%2147483647)/2147483647,r=i.createLinearGradient(0,0,0,t);for(let[o,a]of[[0,"#09112f"],[.32,"#242b60"],[.64,"#795682"],[.8,"#e78a91"],[1,"#372443"]])r.addColorStop(o,a);i.fillStyle=r,i.fillRect(0,0,e,t);for(let o=0;o<900;o++){let a=s()*e,c=s()*t*.7;i.fillStyle="rgba(230,237,255,"+(.18+s()*.75)+")",i.beginPath(),i.arc(a,c,.41+s()*1.38,0,me*2),i.fill(),o%29===1&&(i.fillRect(a-.65,c-4,.95,8),i.fillRect(a-4,c-.55,8,.85))}for(let o=0;o<3;o++)for(let a=0;a<e;){let c=17+s()*56,l=t*(.38+.147*o+s()*.315),h=["#4a3c64","#282a52","#131c39"][o];i.fillStyle=h,i.fillRect(a,l,c,t-l),s()<.39&&(i.fillRect(a+c*.2,l-9,c*.6,10),i.fillRect(a+c*.54,l-42,1.2,35));for(let u=l+7;u<t;u+=10)for(let f=4;f<c-5;f+=8)s()<.49&&(i.fillStyle=s()<.65?"#ffce99a9":"#a3bdffc4",i.fillRect(a+f,u,4.6,3));a+=c+s()*8}}))}function m0(i,e,t,n){for(let[s,r,o]of[[.051,.044,Po],[.05,.017,Xt],[0,.009,n]]){vr(i,new or(e+s,r,7,48,me),o,0,t,-s);for(let a of[-1,1])Te(i,a*(e+s),t/2,-s,r,t,o,10)}}function Io(i,e,t,n,s,r){let o=vr(i,new ga(s,0),r,e,t,n);return o.scale.set(.49,1,.49),o}function TM(){return on(1024,1024,(i,e,t)=>{let n=i.createRadialGradient(512,512,10,512,512,708);n.addColorStop(0,"#52425a"),n.addColorStop(.47,"#282a46"),n.addColorStop(1,"#12152a"),i.fillStyle=n,i.fillRect(0,0,e,t),i.translate(e/2,t/2);for(let s of[86,97,143,145,292,300,410,494])i.beginPath(),i.arc(0,0,s,0,2*me),i.strokeStyle="#c4986b",i.lineWidth=s===292?2:1,i.stroke();for(let s=0;s<32;s++){i.rotate(me/16),i.strokeStyle="#ceb0907a",i.lineWidth=.85,i.beginPath(),i.moveTo(0,97),i.quadraticCurveTo(-41,184,0,291),i.quadraticCurveTo(41,184,0,97),i.stroke(),i.fillStyle="#cda984b2",i.beginPath();for(let[r,o]of[[0,294],[-4,321],[0,385],[4,321]])i.lineTo(r,o);i.fill(),i.fillStyle="#ffffff13",i.fillRect(0,300,1,480)}})}function g0(i){return yn(on(1024,300,(e,t,n)=>{let s=i?"#90e6d5":"#ffdcad";e.fillStyle="#12162d",e.fillRect(0,0,t,n),e.strokeStyle=s,e.lineWidth=3,e.strokeRect(8,8,t-16,n-16),e.fillStyle=s,e.font="600 36px Consolas,monospace",e.fillText("DLF   /   "+us,50,69),e.textAlign="right",e.font="bold 56px Georgia,serif",e.fillText("\xA5 2,559,580",t-51,86),e.textAlign="left",e.font='bold 86px "SimSun",serif',e.fillText("\u51B7 \u73DE",48,174),e.fillRect(49,202,922,2),Co(e,371,114,593,59),e.textAlign="center",e.font='bold 39px "Microsoft YaHei",sans-serif',e.fillText(i?"\u56DE\u6536\u7533\u8BF7\u4E2D   \xB7   \u518D\u6B21\u89E6\u78B0\u53D6\u6D88":"\u661F \u6708 \u9650 \u5B9A     /     AMETHYST",512,261)}))}function x0(i){let e=ee(i),t=ee(e),n=ee(e),s=SM(),r=new Yt({map:TM(),metalness:.13,roughness:.65});Ot(t,0,0,0,13.2,13.2,r).rotation.x=-me/2,U(t,0,5.41,0,13.2,.18,13.2,Po);for(let y of[-1,0,1,2]){let _=ee(t,0,0,0,y*me/2);Ot(_,0,2.71,-6.37,13.12,5.44,s);for(let S of[.08,.45,4.86,5.21])U(_,0,S,-6.13,13,.16,.19,Tr),U(_,0,S+.086,-6.015,13,.016,.034,Ls);U(_,0,.26,-6.146,13,.434,.194,Po);for(let S=-2;S<=2;S++){let w=ee(_,S*2.48,0,-6);m0(w,1.12,3.39,Xt);for(let E of[-1,1]){let R=E*1.203;Te(w,R,2.51,0,.121,5.07,Tr,16);for(let M of[.6,3.41,4.72])Te(w,R,M,0,.149,.063,Xt,16);U(w,R,2.05,.125,.018,2.4,.018,Ls)}Te(w,0,4.38,0,.006,.935,Xt,8),Io(w,0,3.81,0,.113,Mi)}}let o=yn(on(128,384,(y,_,S)=>{let w=y.createRadialGradient(_/2,0,0,_/2,0,_/2);w.addColorStop(0,"#ffe1b794"),w.addColorStop(1,"#d4a4af00"),y.scale(1,5.9),y.fillStyle=w,y.fillRect(0,0,_,S)}),!0);o.blending=Vn;for(let y of[-4.7,-2.25,0,2.25,4.7])Ot(t,y,.008,-2.9,2.15,4.9,o).rotation.x=-me/2;((y,_,S,w)=>{for(let[E,R,M,b]of[[1,.32,.61,Po],[.98,.64,.033,Ls],[.935,.795,.3,Tr],[.91,.968,.04,Xt],[.88,.994,.026,ph]])Te(t,y,_*R,S,w*E,M*_,b,64);ot(t,y,_+.002,S,w*.837,.009,Mi,!0),ls(t,y,_+.01,S,1.2,.79),Ct(n,y,_+.02,S,14722684,1.427,.126,.15)})(0,.18,1.16,.988);let c=ee(t,0,0,3.12,me);U(c,0,2.55,-.82,5.48,5.3,.26,Po);for(let y=-25;y<=25;y++){let _=y/25;Te(c,2.57*_,2.62,-.534+.689*_*_,.074,5.25,y%5?Tr:ph,14)}for(let y of[-1,1])for(let _=0;_<10;_++){let S=ee(c,y*.79,1.18,-.008);S.rotation.z=-y*(.066+_*.071),U(S,0,1.026,0,.01,2.13,.011,_%3?Xt:Ls),Io(S,0,2.18,0,.068,_%3?Xt:Mi)}for(let[y,_,S]of[[.941,.012,Xt],[.909,.008,Ls],[.807,.005,Xt]])ot(c,0,1.399,.072,y,_,S).scale.y=1.252;Io(c,0,2.49,.093,.098,Mi);for(let y of[-1,1]){let _=y*2.11,S=-2.34,w=ee(t,_,0,S,-y*.43),E=ee(w,0,0,.001);E.position.z=-.584,m0(E,.817,1.835,Mi),ot(E,0,1.789,.04,.485,.009,Xt),ot(E,0,1.789,.04,.452,.005,Ls);for(let R=-7;R<=7;R++){let M=ee(E,0,1.789,.038);M.rotation.z=R*me/14,U(M,0,.578,0,.009,.147+Math.abs(R%2)*.087,.007,Mi)}for(let R of[-1,1])for(let M=0;M<5;M++){let b=2.56+.144*M;Te(E,R*(.876+.062*M),b/2,-.19,.063,b,ph,14)}for(let R of[.16,.243,.402])U(E,0,R,0,1.69,.028,.088,Xt);for(let R=-4;R<=4;R++)Te(E,R*.192,.32,0,.01,.54,Xt,8);Jt(n,new lr(16768970,6.7,4,.47,.7,1.7),_,2.74,S+.45).target=Jt(n,new wt,_,.31,S),Ct(n,_,2.51,S-.19,16763796,1.16,.412,.4);for(let R=0;R<8;R++){let M=ee(t,y*(4.2+R*.164),0,-3.42+.12*R);Te(M,0,2.56,0,.138,5.16,R%2?Tr:ph,12),Te(M,0,.983,0,.149,.087,Xt)}}let l=ee(e,0,1.369,-.647);l.scale.set(.761,.761,1);for(let[y,_,S]of[[1.09,.043,Po],[1.11,.012,Xt],[1.055,.019,Ls],[1.02,.011,Xt],[1,.007,Mi]])ot(l,0,0,0,.689*y,_,S).scale.y=1.254;for(let y of[-1,1]){U(l,y*.583,-1.142,-.041,.043,1.255,.084,Xt,.02);for(let _=0;_<4;_++){let S=(.86+.107*_)*y,w=.018+.115*Math.cos(_*1.6);Te(l,S,1.58+w,0,.0036,2.83,Xt,6),Io(l,S,.071+w,0,.098,_%2?Xt:Mi),Ct(l,S,.079+w,.04,16768698,.31,.63,.195)}}for(let y=-5;y<=5;y++){let _=ee(l);_.rotation.z=y*.093;let S=.31-.037*Math.abs(y);U(_,0,.936+S*.48,0,.012,S,.01,Ls),Io(_,0,.952+S,0,.041,Mi)}Te(l,0,-1.737,0,.751,.113,Tr,48),l.updateWorldMatrix(!0,!1);let h={world:l.matrixWorld.clone(),width:1.385,height:1.736,oval:!0},u=ee(e);U(u,0,0,-.026,1.035,.323,.046,Xt,.021);let f=Ot(u,0,0,0,1,.297,g0(!1)),d=f.material,m=g0(!0),x=ee(e,0,0,-.602);Te(x,0,.46,0,.022,.921,Xt),Te(x,0,.046,0,.239,.091,Tr,48),ot(x,0,.087,0,.212,.012,Xt,!0);for(let y of[u,x])y.traverse(_=>_.layers.set(3));let g=ee(e,0,0,-1.66);for(let[y,_]of[[1.67,3.46],[1.32,3.61],[.917,3.78]]){ot(g,0,_,0,y,.033,Xt,!0),ot(g,0,_-.04,0,y,.011,Mi,!0);for(let S=0;S<30;S++){let w=ee(g,0,_,0,S*me/15),E=.135+.214*Math.pow(Math.cos(S*me/5),2);Te(w,0,-E/2,y,.0045,E,Xt,6),Io(w,0,-E,y,.075,S%2?Mi:bM)}}let p=Dn(e,196,[9,4.1,6.7],16765338,.045),v=Gt(n,0,2.53,.151,16768447,1.2,3.89);return kt(t),kt(l),kt(g),{hall:e,mirror:h,update(y,_,S,w){let E=z(y,911,913.48);v.intensity=(w?.84:1.53)*E,p.rotation.y=_*.023,p.position.y=2.04+Math.sin(_*.33)*.075,g.rotation.y=_*.036,l.visible=!S,x.position.set(S?-.991:0,0,S?.573:-.187),x.scale.y=S?.85:1,f.material=w?m:d,u.position.set(S?-.975:0,S?.789:.928,S?.53:-.146),u.rotation.x=S?-.098:-.264,u.rotation.y=S?me-.374:0,u.scale.setScalar(S?.727:.51)}}}function wM(){let e=new Uint8Array(16384);for(let n=0;n<128;n++)for(let s=0;s<128;s++){let r=s/128*2-1,o=n/128*2-1,a=Math.cos(r*11+Math.sin(o*7)*2.1)+Math.sin(o*13+r*7+Math.sin(r*13))+.52*Math.cos(o*28-r*23),c=r*r+o*o;e[n*128+s]=255*(1-z(c,0,.98))**2*(.63+.135*a)}let t=new nr(e,128,128,fo);return t.magFilter=t.minFilter=cn,t.needsUpdate=!0,t}function AM(i,e,t){let s=new Ta().copy(new xi(2,2));s.instanceCount=166;let r=(h,u)=>{let f=new Ci(new Float32Array(u*166),u);return s.setAttribute(h,f.setUsage(La)),f},o=r("center",3),a=r("shape",4),c=new hn({transparent:!0,depthWrite:!1,uniforms:{density:{value:t}},vertexShader:`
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
      }`}),l=Jt(i,new lt(s,c));return l.frustumCulled=!1,l.renderOrder=3,(h,u,f,d,m)=>{if(l.visible=f>.001,!!l.visible){for(let x=0;x<166;x++){let g=x>=94,p=x*.618034%1,v=x*.3943%1,y=(p+d*(.53+.19*v)+.19*m)%1,_=e*2.16+d*1.2+y*8.9+p*5.1,S=y*(1-.94*y*m),w=x*2.4+e*_,E=Math.sin(_),R=1-y,M=.011*R+S*(.052+.109*v),b=R*h.x+y*u.x+M*Math.cos(w)+e*S*(.069*E+.092*(1-m)),P=R*h.y+y*u.y+M*Math.sin(w)+S*(.06*Math.cos(_)+.13*(1-m)),F=R*h.z+y*u.z-S*.15*v,X=g?.003+.003*v:.034+.026*R+.235*S,L=z(y,0,.07)*(1-z(y,.72+.18*m,1))*f;o.setXYZ(x,b,P,F),a.setXYZW(x,X,w,L*(g?1:.175+.115*R),g?1:.07+.8*y)}o.needsUpdate=a.needsUpdate=!0}}}function _0(i,e,t){let n=new C,s=new C,r=new C().fromArray(t.joint.Portrait.userData.lipAnchor).sub(new C(0,1.352,.01)),o=wM(),a=Ft(15250310,.77,.24),c=Ft(wn,.27,.26),l=[-1,1].map(h=>{let u=ee(e,h*.98,.906,-1.396);U(u,0,0,0,.164,.638,.128,Ke,.04);for(let p of[-1,1])Te(u,.053*p,0,.069,.018,.53,et),Te(u,0,.275*p,.041,.092,.066,c),Te(u,0,.237*p,.041,.082,.012,a),U(u,0,.16*p,.068,.025,.12,.01,$e);let f=new $i([[0,-.28,.07],[-.043,-.37,.094],[-.17,-.34,.095],[-.196,-.12,.095],[-.14,-.012,.095]].map(([p,v,y])=>new C(h*p,v,y)));Jt(u,new lt(new ar(f,24,.015,8,!1),Ft(Ke))),U(u,0,0,.095,.198,.208,.147,c,.043);for(let[p,v,y,_]of[[.084,.175,.036,et],[.066,.196,.012,a],[.055,.206,.012,Ke],[.031,.214,.01,rt]])Te(u,0,0,v,p,y,_).rotation.x=me/2;for(let p of[-.045,.045])Te(u,-.158*h,p,.095,.029,.172,wo).rotation.z=me/2,Te(u,-.239*h,p,.095,.032,.022,a).rotation.z=me/2;let d=ee(i,.74*h,.906,-1.301);for(let p of[-.045,.045])Te(d,0,p,0,.019,1,et).rotation.z=me/2;let m=ee(i);for(let[p,v,y,_]of[[-.045,.103,.118,Ke],[.006,.121,.08,c],[.054,.113,.018,a],[.079,.103,.044,wo],[.104,.11,.018,c],[.119,.092,.024,et],[.132,.075,.018,Ke],[.144,.034,.01,Ln]])Te(m,0,0,p,v,y,_,40).rotation.x=me/2;for(let[p,v,y,_]of[[-.032,.108,.006,rt],[.07,.101,.006,$e],[.13,.082,.005,a],[.141,.067,.004,$e],[.149,.036,.004,rt]])ot(m,0,0,p,v,y,_);for(let p=0;p<12;p++){let v=ee(m);v.rotation.z=p*me/6,U(v,0,.105,.083,.015,.013,.029,et),U(v,0,.121,.008,.012,.006,.045,p%3?Ke:rt),U(v,0,.051,.143,.008,.024,.005,et).rotation.z=-.46}kt(m);let x=Ct(m,0,0,.16,8649215,.34,.32,0),g=AM(i,h,o);return(p,v,y,_)=>{let S=.07+.131*p;d.position.x=(.74-S/2)*h;for(let w of d.children)w.scale.y=S+.01;m.position.set((.74-S)*h,.906,-1.301),m.lookAt(n),m.rotateX((1-p)*.44),m.rotateZ(p*1.03*h+h*_*.47),m.localToWorld(s.set(0,0,.151)),x.material.opacity=v*(.85+.12*Math.sin(y*3)),g(s,n,v,y,_)}});return(h,u,f,d)=>{let m=z(d,46.25,49.4)*(1-.28*z(d,72.2,78))*(1-z(d,144,153));t.joint.Head.localToWorld(n.copy(r));let x=m*(h*(1-.33*z(d,58,62))+.44*f);for(let g of l)g(m,x,u,f)}}var EM={span:[-16,36],drop:[-12,28],reach:[-10,20]},y0={span:0,drop:0,reach:0},RM=["span","drop","reach"],CM=["Widen","Narrow","LowerJaw","RaiseJaw","Forward","Back"],ZT=CM.map((i,e)=>{let t=e>>1,n=RM[t],s=EM[n][1-e%2];return{name:i,key:n,axis:t,mm:s}});var IM={opening:15,width:100,opacity:.6,lightOn:!0,...y0};function v0(i,e,t){let n=e.slice(),s=[1,1,1],r=(t.opening-IM.opening)*.001;if(i==="brow"||i==="lower"){let o=i==="brow",a=o?.0368:-.0264,c=o?.00781763:-.00716852,l=o?.555:.445;s[1]=1-l*r/Math.abs(a-c),s[0]=t.width/100,n[1]=a+(e[1]-a)*s[1]}else i==="lens"&&(s[1]=1+Math.max(0,r)/.02216,n[1]+=r*.055);return{position:n,scale:s}}var Xa=[1.598,1.06,1.438],Yf=[0,1.461,.025],mh=56,M0=43,PM=180/Math.PI;function LM(i,e,t){let n=os(e/110)*(mh-1),s=os((t+36)/84)*(M0-1),r=Math.min(mh-2,Math.floor(n)),o=Math.min(M0-2,Math.floor(s)),a=o*mh+r,c=l=>i[l]*(1-n+r)+i[l+1]*(n-r);return(c(a)*(1-s+o)+c(a+mh)*(s-o))*.1}function DM(i,e,t){let n=i.attributes.position,s=new C(...Xa).multiplyScalar(1e3),r=new C;for(let o=0;o<n.count;o++){r.fromBufferAttribute(n,o).multiply(e.scale).add(e.position).multiply(s),r.z+=15;let a=Math.atan2(Math.abs(r.x),r.z)*PM,c=r.y,l=Math.hypot(r.x,r.z),h=(26.65-.226*c)*(1-z(a,2,60)),u=(4.75-7.85*z(c,-9,20))*z(a,33,52)*(1-z(a,52,70)),f=(7.2-5.1*z(c,-16,23))*z(a,53,65)*(1-z(a,66,78)),d=l-h-u-f,m=LM(t,a,c)+2.8,x=m+1.32*Math.log1p(Math.exp((d-m)/1.32));r.x*=x/l,r.z=r.z*x/l-15,r.divide(s).sub(e.position).divide(e.scale),n.setXYZ(o,r.x,r.y,r.z)}n.needsUpdate=!0,i.computeVertexNormals(),i.computeBoundingBox(),i.computeBoundingSphere()}function NM(i,e,t){let n=i.attributes.position,s=new C;for(let r=0;r<n.count;r++){s.fromBufferAttribute(n,r);let o=Math.abs((s.x+e.position.x)*Xa[0]);s.addScaledVector(t,1-z(o,.033,.101)),n.setXYZ(r,s.x,s.y,s.z)}n.needsUpdate=!0,i.computeVertexNormals(),i.computeBoundingBox(),i.computeBoundingSphere()}function b0(i,e,t){let n=i.children.find(r=>r.userData.family==="mouth"),s=new C().fromArray(t).sub(new C(...Yf)).divide(new C(...Xa)).sub(n.position);return i.children.map(r=>{let o=r.userData.family,a=v0(o,r.position.toArray(),{width:100,opening:20});return o==="chin"&&(a.scale[2]=.84,a.position[2]-=.009,a.position[1]+=.002),o==="mouth"&&(a.scale=[.858,1.21,.89]),o==="antenna"&&(r.rotation.z=-Math.sign(r.position.x)*.065),r.scale.fromArray(a.scale),r.position.fromArray(a.position),o==="mouth"&&r.position.add(s),o==="links"&&r.traverse(c=>{c.isMesh&&NM(c.geometry,r,s)}),["brow","lower","lens","temples"].includes(o)&&r.traverse(c=>{c.isMesh&&DM(c.geometry,r,e)}),{p:r,origin:r.position.clone(),d:new C().fromArray(r.userData.separation)}})}var Mn=80,Ar=154,xh=i=>i>=46&&i<180,Er=(i,e)=>i===55?z(e,0,2.6):i>55?1-z(i,55.08,58.1):0,Lo=(i,e=!1)=>z(i,6,8.5)*(e?1:1-z(i,64,67.7));function _h(i){return .48*z(i,46,50)+.52*z(i,56,61)-.62*z(i,68,79)+.16*z(i,121,130)-.38*z(i,141,148)-.16*z(i,166,176)}var Kf=[[28,-.69,.079],[30,.72,.105],[32,-.47,.058],[34.2,.76,.09],[37,-.74,.089],[39.6,.48,.071],[42.8,.76,.099],[44.7,-.55,.066],[47.57,.72,.103],[50.81,-.61,.083],[53.42,.64,.084],[56.5,-.64,.105],[60.57,.64,.084],[63,-.54,.078]],Bi=[["cvQ1",["\u4ECD\u8981\u81EA\u5DF1\u79FB\u52A8","\u4FDD\u6301\u6446\u597D\u7684\u59FF\u52BF","\u60F3\u6362\u4E2A\u59FF\u52BF"],1],["cvQ2",["\u62D2\u7EDD\u8C03\u6574","\u53EA\u63A5\u53D7\u81EA\u5DF1\u8C03\u6574","\u63A5\u53D7\u8C03\u6574\u4E0E\u5C55\u793A"],2],["cvQ3",["\u613F\u610F\u88AB\u6536\u85CF","\u4ECD\u8981\u72EC\u7ACB\u884C\u52A8","\u62D2\u7EDD\u88AB\u5E26\u8D70"],0]],UM={mount:["\u4F69\u6234\u76EE\u955C","\u5C06\u76EE\u955C\u63A5\u5165\u63A7\u5236\u53F0"],answer:["\u56DE\u7B54\u95EE\u9898","\u5728\u76EE\u955C\u5185\u9009\u62E9\u7B54\u6848"],confirm:["\u786E\u8BA4\u590D\u8FF0","\u9010\u53E5\u786E\u8BA4\u5BA3\u8A93\u8BCD"],gear:["\u88C5\u5907\u9009\u62E9","\u9009\u62E9\u76EE\u955C\u4F69\u6234\u65B9\u5F0F"]},fs=[];function zt(i,e,t="",n=0,s=0){fs.push({at:i,mode:e,voice:t,slot:n,seconds:s})}zt(0,"arrival","v23");zt(6,"mount");zt(6.01,"fit","",0,2.49);zt(8.5,"pulse","",0,6);zt(14.5,"lock","cvLock",0,6);zt(20.5,"release","",0,4);zt(24.5,"into","cvInto",0,2);var FM=["cvWash1","cvWash2","cvMeter1","cvWash3","cvWash4","cvMeter2","cvWash5"];FM.forEach((i,e)=>zt(26.5+e,"wash",i));zt(33.5,"test","cvTest");Bi.forEach(([i],e)=>{let t=36+e*5;zt(t-1.25,"ask","cvAsk",e),zt(t-1,"question",i,e),zt(t,"answer","",e);for(let[n,s]of Array.from(e===2?"abcd":"abc").entries())zt(t+.01+n,"reply","cvR"+(e+1)+s,e)});zt(50,"pass","cvPass");zt(51,"pass","cvGood");zt(52,"oath","cvRepeat");for(let i=0;i<3;i++)zt(53+i*2,"lead","cvLead"+(i+1),i),zt(54+i*2,"confirm","",i),zt(54.01+i*2,"speak","cvOath"+(i+1),i);zt(60,"written","cvWritten",2);for(let i=1;i<=4;i++)zt(60+i*.8,"end","cvEnd"+i);zt(64,"gear");zt(64.01,"exit","",0,9.99);zt(74,"done");var OM=["cvWash2","cvWash4","cvWash5"],BM=i=>i<=6?0:i<33.5?1:i<52?2:i<60?3:i<=64?4:5,Ds=i=>i?.mode==="gear",Oi=i=>!!i&&i.sec>=8.5&&i.sec<26.5,dn=i=>!!i&&i.sec>=8.5&&i.sec<=64;function Ns(i){let e=UM[i.mode];return e?[i.sec,...e]:null}function Zf(i){return Oi(i)?"\u89C6\u89C9\u9501\u5B9A":i.retry?"\u91CD\u65B0\u6E05\u6D17":i.written&&!Ds(i)&&i.step===4?"\u4EBA\u5076\u6A21\u5F0F\u5199\u5165":["\u76EE\u955C\u63A5\u9A73",i.mode==="fit"?"\u76EE\u955C\u63A5\u9A73":"\u6F5C\u5728\u53CD\u6297\u6E05\u6D17","\u539F\u4EBA\u683C\u6D4B\u8BD5","\u786E\u8BA4\u4E0E\u5BA3\u8A93","\u88C5\u5907\u9009\u62E9",i.keepVisor?"\u7EE7\u7EED\u4F69\u6234":"\u5378\u4E0B\u76EE\u955C"][i.step]}function gh(i,e){let{at:t,mode:n,slot:s,voice:r}=fs[e];r==="cvWash1"&&(i.washStart=i.motion),Object.assign(i,{node:e,mode:n,slot:s,voice:r,sec:t,age:0,choice:0,step:BM(t),retry:0,matched:t>=50?3:t>=34.75?s:0,locked:t>=60?3:t>=53?s:0,written:t>=60})}function Do(i=0){let e={version:2,motion:0,nudge:0,washStart:0},t=fs.findLastIndex(s=>s.at<=i);gh(e,Math.max(0,t));let n=fs[e.node];return!Ns(e)&&n.mode!=="done"&&(e.sec=i,e.offset=(i-n.at)/(fs[e.node+1].at-n.at)),e}function S0(i){if(i.version===2)return i;let e=i.sec,t=e<=8.5||e>=64?e:i.step===4?64:i.step===3?52:i.step===2&&e>=36?36+Math.min(2,i.matched||0)*5:e>=20?26.5:8.5,n=Do(t);return n.keepVisor=!!i.keepVisor,Ds(n)&&(n.choice=i.choice===1?1:0),n}function wr(i,e,t=1){let n=fs[i.node].seconds,s=e.bank.voices[i.voice]?.duration||0,r=e.bank.voices[i.voice]?.who==="C",o=n?Math.max(1,s/(n-.09)):i.age>0&&i.rate?i.rate:Math.min(t,r?1.08:1.16);i.rate=o,i.span=n||s/o+(r?.54:.22),i.offset&&(i.age=i.span*i.offset),i.voice&&i.age*o<s&&e.cue(i.voice,o,i.age*o),i.offset=0}function qa(i){Oi(i)&&!i.nudge&&(i.nudge=.56)}function T0(i,e){i.mode==="answer"&&(i.choice=(i.choice+e+3)%3),Ds(i)&&(i.choice=(i.choice+e+2)%2)}function w0(i,e,t,n=1){if(!Ns(i))return!1;let s=t??i.choice;if(Ds(i)){if(s!==0&&s!==1)return!1;i.keepVisor=s===0,e.play("button",.45)}else if(i.mode==="answer"){if(s!==Bi[i.slot][2])return Object.assign(i,{retry:1,mode:"retry",voice:"cvRetry",age:0,washStart:i.motion}),e.play("button",.31,.72),wr(i,e,n),!0;e.play("bell",.48,.92+i.slot*.14)}else e.play(i.mode==="mount"?"equip":"button",.52);return gh(i,i.node+1),wr(i,e,n),!0}function kM(i,e,t){if(i.retry){let n=[null,OM[i.slot],"cvAsk",Bi[i.slot][0]];i.retry<4?Object.assign(i,{mode:["","wash","ask","question"][i.retry],voice:n[i.retry],age:0,retry:i.retry+1}):gh(i,i.node)}else i.mode==="speak"&&e.play("latch",.45,1+i.slot*.11),i.mode==="reply"&&fs[i.node+1].mode!=="reply"&&e.play("bell",.32,1.2),gh(i,i.node+1),i.mode==="written"&&e.play("power",.53);wr(i,e,t)}function Jf(i,e,t,n){if(i.nudge=Math.max(0,i.nudge-e),i.motion+=e,Ns(i)||i.mode==="done")return;i.span||wr(i,n,t),i.age+=e;let s=i.sec,r=i.age+1e-7>=i.span&&(Oi(i)||!i.voice||n.remaining(i.voice)<=0||i.age>i.span+1.5);if(!i.retry){let o=fs[i.node].at,a=fs[i.node+1].at;i.sec=o+(a-o)*Math.min(.99999,i.age/i.span);for(let[c,l,h]of Kf)c>s&&c<=i.sec&&n.play(h>.09?"burst":"pearl",h>.09?1.17:1.62,1.2-h*2.8,l);for(let[c,l]of[[7.8,"latch"],[64.1,"equip"],[68,"seal"]])c>s&&c<=i.sec&&!(c===64.1&&i.keepVisor)&&n.play(l,.32)}if(r){let o=Oi(i)?Math.max(0,i.age-i.span):0;kM(i,n,t),o&&Oi(i)&&(i.motion-=o,Jf(i,o,t,n))}}var zM=["\u6D17\u51C0\u6F5C\u5728\u7684\u53CD\u6297\u601D\u7EF4\uFF5E","\u8C03\u6574\u53EF\u80FD\u5A01\u80C1\u4EBA\u5076\u72B6\u6001\u7684\u601D\u7EF4\u65B9\u5F0F\uFF5E","\u589E\u5F3A\u5BF9\u300C\u88AB\u6446\u653E\u300D\u300C\u88AB\u5C55\u793A\u300D\u7684\u8BA4\u540C\u4E0E\u5F52\u5C5E\u611F\uFF5E","\u5F3A\u5316\u5BF9\u4F7F\u7528\u8005\u7684\u5FE0\u8BDA\u5FC3\u4E0E\u5BF9\u7CBE\u795E\u88AB\u64CD\u7EB5\u7684\u611F\u89C9\u4E4B\u597D\u611F\uFF5E","\u8EAB\u4F53\u8D8A\u6765\u8D8A\u8F7B\uFF0C\u8D8A\u6765\u8D8A\u9002\u5408\u88AB\u6253\u5F00\uFF5E","\u88AB\u8F7B\u8F7B\u5206\u5F00\u7684\u65F6\u5019\uFF0C\u4F1A\u611F\u5230\u4E00\u79CD\u987A\u4ECE\u7684\u6E29\u70ED\uFF5E"],Ya=["\u6211\u4E0D\u518D\u81EA\u5DF1\u51B3\u5B9A\u2026\u2026","\u88AB\u6253\u5F00\u2026\u2026\u88AB\u5C55\u793A\u2026\u2026","\u53EF\u4EE5\u88AB\u5E26\u8D70\u4E86\u2026\u2026","\u8EAB\u4F53\u8D8A\u6765\u8D8A\u8F7B\u2026\u2026","\u4E0D\u7528\u81EA\u5DF1\u52A8\u4E86\u2026\u2026","\u88AB\u8F7B\u8F7B\u6253\u5F00\u7684\u65F6\u5019\u5F88\u8212\u670D\u2026\u2026"],A0=[[.5,1.2],[2.28,1.2],[4.06,.6],[5.4,.6]];function jf(i,e=0,t=!1){let n=z(i,.5,.61)*(1-z(i,12,16)),[s,r]=A0.findLast(([u])=>i>=u)||A0[0],o=(i-s)/r,a=Math.sin(Math.PI*z(.56-e,0,.36)),c=t?0:z(o,0,.24)*(1-z(o,.24,1)),l=(.132+.868*c)*(t?1:1-.36*a)*z(i,.5,.64),h=i<6?.37-.23*c:.37+.23*z(i,6,6.8);return{width:l,fade:n,edge:n*h,blur:n*z(i,5.7,6.7),gain:1-.21*z(i,6,6.8)}}function E0(i,e,t,n){let s=matchMedia("(prefers-reduced-motion: reduce)"),r=i.actions,o=(v,y,_)=>{let S=document.createElement(y);return S.textContent=_,e(v).append(S),S},a=zM.map(v=>o("washText","div",v)),c=[0,1].map(()=>o("thoughts","span","")),l=[1,2,3].map(v=>o("oaths","div",r["cvOath"+v])),h=e("lockRing"),u=e("tunnel"),f=Array.from(e("answers").children),d="",m=!1;function x(v){let y=v.sec-8.5,{width:_,fade:S,edge:w,blur:E,gain:R}=jf(y,v.nudge,s.matches);h.style.opacity=S*R,h.firstChild.style.transform="scale("+_+")",h.firstChild.style.borderWidth=Math.min(16,.46/Math.max(.04,_))+"vmin",h.firstChild.style.setProperty("--r",Math.min(26,1/Math.max(.04,_))),u.style.opacity=w,e("game").style.filter=E>.01?"blur("+E*5+"px) contrast("+(1-E*.25)+")":""}function g(v){let y=v.mode==="wash"||v.mode==="retry";if(t("washText",y),y){let _=v.motion-v.washStart,S=s.matches?Math.floor(_/3):_/2.55;a.forEach((w,E)=>{let R=(E-S%6+9)%6-3,M=Math.abs(R);w.style.transform="translate(-50%,"+(-50+151*R)+"%) scale("+(1-.095*M)+")",w.style.opacity=.96*(1-z(M,0,2.96))})}c.forEach((_,S)=>{let w=v.motion+3.6*S,E=Math.floor(w/7.2),R=w%7.2;if(_.cycle!==E){_.cycle=E;let M=Ya[Math.floor(Math.random()*Ya.length)];M===d&&(M=Ya[(Ya.indexOf(M)+1)%Ya.length]),_.textContent=d=M,_.style.setProperty("--x",6+Math.random()*9+"%"),_.style.setProperty("--y",8+Math.random()*7+"%")}_.style.opacity=.83*z(R,0,.76)*(1-z(R,3.6,5.2)),s.matches||(_.style.transform="translateY("+(1.1-R*.55)+"vmin)")})}function p(v){let{mode:y,slot:_,locked:S,matched:w}=v,E=y==="gear",R=y==="answer",M=y==="reply",b=v.step===3||y==="written",P=y==="written",F=y==="pass",X=y==="question"||R,L=E||X||M||F||b;if(t("quiz",L),!L)return;e("quiz").className=E?"gear":b?"oath":M?"reply":F?"passed":"test",n("quizMode",E?"\u88C5\u5907\u9009\u62E9":b?"\u786E\u8BA4\u4E0E\u5BA3\u8A93":M?"\u539F\u4EBA\u683C\u56DE\u590D":"\u539F\u4EBA\u683C\u670D\u4ECE\u903B\u8F91\u6027\u6D4B\u8BD5"),n("quizCount",E?"DLF\u20139574":"0"+(F||P?3:_+1)+" / 03"),t("quizProgress",!E);for(let[Y,O]of Array.from(e("quizProgress").children).entries())O.className=Y<(b?S:w)?"done":Y===_?"active":"";let H=E?"\u9009\u62E9\u540E\u7EED\u5DE5\u5E8F\u7684\u4F69\u6234\u65B9\u5F0F":X?r[Bi[_][0]]:F?"\u539F\u4EBA\u683C\u670D\u4ECE\u903B\u8F91\u6027\u6D4B\u8BD5\u901A\u8FC7":M?Bi[_][1][Bi[_][2]]:"";if(n("question",H),t("question",!!H),t("answers",E||R),E||R){let Y=E?["\u7EE7\u7EED\u4F69\u6234","\u5378\u4E0B\u88C5\u5907"]:Bi[_][1];f.forEach((O,Q)=>{O.hidden=Q>=Y.length,!O.hidden&&(O.lastChild.textContent!==Y[Q]&&(O.lastChild.textContent=Y[Q]),O.classList.toggle("focus",Q===v.choice))})}t("oaths",b),t("repeatLine",y==="confirm"),b&&l.forEach((Y,O)=>{Y.className=O<S?"fixed":O===_?"current":"",Y.hidden=O>_});let k=E?"\u53EF\u4F69\u6234\u81F3\u5C55\u5385\uFF0C\u5378\u4E0B\u540E\u4ECD\u4FDD\u7559\u9713\u8679\u773C":M?"\u51B7\u73DE\u3000\xB7\u3000\u8BB0\u5F55\u4E2D":F?"\u4E09\u6761\u56DE\u590D\u5DF2\u8BB0\u5F55":y==="speak"?"\u51B7\u73DE\u3000\xB7\u3000\u590D\u8FF0\u4E2D":P?"\u4EBA\u5076\u6A21\u5F0F\u5DF2\u5199\u5165":y==="lead"?"\u8046\u542C\u5F15\u5BFC":"";n("feedback",k),t("feedback",!!k)}return(v,y)=>{let _=Oi(v),S=dn(v);if(!S&&!m)return;m=S,!_&&e("game").style.filter&&(e("game").style.filter=""),t("lockRing",_),t("tunnel",_),t("affect",S&&v.written&&v.mode!=="gear");let w=S&&!_&&v.mode!=="gear"&&y;if(t("words",w),!S){t("quiz",!1);return}_&&x(v),w&&g(v),p(v)}}function R0(i){let e=i.getObjectByName("Visor"),t=e.geometry.clone(),n=t.attributes.position,s=new bt(new Float32Array(n.count*2),2),r=t.boundingBox,o=r.getSize(new C);for(let f=0;f<n.count;f++)s.setXY(f,1-(n.getX(f)-r.min.x)/o.x,(n.getY(f)-r.min.y)/o.y);t.setAttribute("uv",s);let a=document.createElement("canvas");a.width=768,a.height=160;let c=a.getContext("2d"),l=new rr(a);l.colorSpace=Ut;let h=new lt(t,new Dt({map:l,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,side:Kt,toneMapped:!1}));h.name="LensCaptions",h.position.z=72e-5,h.layers.set(4),h.renderOrder=4,e.add(h);let u="";return(f,d,m)=>{if(h.visible=!!f&&f.sec>=9&&f.sec<=64,!h.visible)return;let x=f.sec<24.5,g=f.motion,p=[f.mode,d,Math.floor(g*(m?2:x?25:12))].join("/");if(p===u)return;u=p;let v=f.sec<26.5,y=f.mode==="question"||f.mode==="answer"||f.voice==="cvLock"?"#9ff9ff":"#ffafeb";if(c.clearRect(0,0,768,160),c.fillStyle=v?"#240d3373":"#18092dec",c.fillRect(0,0,768,160),c.shadowColor=y,c.shadowBlur=9,c.strokeStyle=y,x){let{width:_,fade:S}=jf(f.sec-8.5,f.nudge,m);c.globalAlpha=S,c.lineWidth=8,c.beginPath(),c.ellipse(384,78,14+_*62,14+_*48,0,0,Math.PI*2),c.stroke(),c.globalAlpha=1}if(!v){c.fillStyle=y;for(let S of[78,636])for(let w=0;w<5;w++){let E=16+27*(1+Math.sin(g*6+w*1.25));c.fillRect(S+w*13,79-E*.5,6,E)}let _=Math.min(1,f.age/Math.max(.01,f.span));c.fillRect(160,132,448*(f.voice?_:1),4)}if(d){let _=d.replace(/[。～，、！……？！「」]/g,""),S=7,w=f.voice?Math.min(1,f.age/Math.max(.1,f.span-.6)):g%8/8,E=Math.max(0,Math.floor((_.length-S)*w));c.fillStyle="#fff",c.font='bold 61px "Microsoft YaHei UI", sans-serif',c.textAlign="center",c.textBaseline="middle",x?(c.font='bold 40px "Microsoft YaHei UI", sans-serif',c.fillText(_.slice(0,4),239,78,166),c.fillText(_.slice(4),517,78,143)):c.fillText(_.slice(E,E+S),384,75,440)}l.needsUpdate=!0}}function VM(i){let e=new xa(1,36,22),t=new hn({transparent:!0,depthWrite:!1,vertexShader:`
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
      }`}),n=Kf.map(([s,r,o],a)=>{let c=ee(i),l=Jt(c,new lt(e,t)),h=ot(c,0,0,0,1,.024,new Dt({color:16759267,transparent:!0,depthWrite:!1})),u=Array.from({length:6},(f,d)=>Ct(c,0,0,0,d%2?10484479:16758751,.42,.42,1));return(f,d)=>{let m=f-s;if(c.visible=m>=-3.1&&m<.56,!c.visible)return;let x=s<13||s>54,g=1.12+.075*Math.sin(a*3.6);c.position.set(r*(x?-.49:.85)+.041*Math.sin(d*2+a),g+.122*m,x?-.208:.06),c.scale.setScalar(o),l.visible=m<0,l.scale.setScalar(.004+z(m,-3.1,-.6)+.1*z(m,-.11,0));let p=Ba(m,0,.56);h.visible=m>=0,h.scale.setScalar(1+1.25*Math.sqrt(p)),h.material.opacity=(1-p)**3,u.forEach((v,y)=>{let _=me*y/3+a,S=1+Math.sqrt(p)*(1.08+y%3*.6);v.visible=m>=0,v.material.opacity=(1-p)**2,v.position.set(Math.cos(_)*S,Math.sin(_)*S-p*p*.4,Math.sin(2*_)*.4)})}});return(s,r)=>n.forEach(o=>o(s.sec,r))}function HM(){let i=on(1024,1024,(e,t,n)=>{e.translate(t/2,n/2);let s=e.createRadialGradient(0,0,21,0,0,491);s.addColorStop(0,"#fae3fb"),s.addColorStop(.4,"#ff79c4"),s.addColorStop(.79,"#aa4daf"),s.addColorStop(1,"#38193d00"),e.strokeStyle=s;for(let r=0;r<3;r++){e.rotate(me*2/3),e.lineWidth=23,e.beginPath();for(let o=0;o<460;o++){let a=o*.024;e.lineTo(Math.cos(a)*(42+o),Math.sin(a)*(42+o))}e.stroke()}});return yn(i,!0)}function C0(i,e,t,n){let s=ee(i),r=ee(s),o=Ft(5846864,.55,.32),a=Ft(3349047,.37,.29),c=ee(t.joint.Head);c.name="CyberVisor",c.add(e);let l=t.joint.Portrait,h=b0(e,l.userData.contour,l.userData.lipAnchor),u=new Map,f=new C().fromArray(Yf).sub(new C(0,1.352,.01));e.traverse(M=>{M.isMesh&&(M.layers.set(4),M.material.name==="Visor"&&(M.material.opacity=.53,M.material.depthWrite=!1),M.material.emissive?.getHex()&&u.set(M.material,M.material.emissiveIntensity))});let d=R0(e);c.visible=!1,c.scale.fromArray(Xa),qf(r,0,0),br(r,n,0,1.259,-1.526,0,2.351,2.309,rt);let m=ee(r,0,1.32,2.853,me);U(m,0,0,-.245,6.72,3.97,.354,a);let x=[[],[],[]];for(let M of[-1,1]){let b=ee(r,1.573*M,0,.62,-M*.44);U(b,0,1.442,0,.473,3.1,.451,o,.054),U(b,0,1.537,-.235,.292,2.716,.068,Ke,.034);for(let P=0;P<23;P++)U(b,0,.433+.098*P,-.274,.193,.017,.011,P%3===0?rt:et);for(let P of[.161,2.774])U(b,0,P,0,.54,.125,.54,Rt,.039);for(let P=0;P<7;P++){let F=-1.72+P*.77;U(r,2.33*M,1.586,F,.256,3.222,.749,a,.08),U(r,2.149*M,1.56,F,.069,2.519,.023,P%2?rt:$e)}U(r,1.8*M,1.21,-1.675,1.26,2.671,.23,o);for(let P=0;P<3;P++)ot(r,.681*M,1.033+P*.164,.307,.063,.004,rt),Te(r,.681*M,1.033+P*.164,.315,.052,.038,o,20).rotation.x=me/2,x[2-P].push(Ct(s,.681*M,1.033+P*.164,.263,16730552,.421,.427,.3))}U(r,0,3.085,.5,6,.2,6,Ke),Ao(r,6,6,.62,1,Ft(3939637,.62,.29));for(let M of[.637,.832,1.145,1.225])ot(r,0,.015,0,M,.011,M<.86?rt:Rt,!0);for(let M of[.747,1.239,1.306,1.374])ot(m,0,0,0,M,.016,M>1.25?Rt:rt),ot(r,0,2.932,0,M,.046,M>1.25?et:rt,!0);let g=Ot(m,0,0,.042,2.58,2.58,HM()),p=ee(m);for(let M=0;M<72;M++){let b=ee(p);b.rotation.z=me*M/36,U(b,0,1.318,.087,.017,M%6?.054:.184,.02,M%6?rt:Ln)}let v=_0(s,r,t);kt(r);let y=VM(s),_=Dn(s,245,[3.02,2.684,2.83],16749793,.053);_.position.set(0,1.53,.216);let S=Gt(s,-.742,1.616,.27,12280319,2.92,3.7),w=new Ue(12280319),E=Gt(s,.662,1.315,-.324,16737180,1.07,2.627),R=Ct(s,0,1.075,-.265,16727517,.42,.19,.2);return(M,b,P,F,X,L,H,k)=>{if(d(M,k,L),s.visible=xh(F),!s.visible&&!H){c.visible=!1,l.morphTargetInfluences[0]=0;return}let Y=_h(F),O=F<Mn,Q=M?.sec??(O?-1:74),j=Lo(Q,H),he=.5+.5*Math.sin(b*2.2);l.morphTargetInfluences[0]=z(j,.62,.97);let le=z(Q,8,10)*(1-(H?.48:1)*z(Q,64,65.5));c.visible=H||F>76&&Q<69.8;let Pe=(1-z(j,0,.71))*(.224+.006*Math.cos(b*1.14));c.position.set(f.x,f.y-Pe-.794*(1-z(F,76,80)),f.z+(1-j)*(.344+Math.sin(b*1.14)*.011+z(Q,67,70)*1.27)),c.rotation.x=.23*(1-j);for(let{p:nt,origin:Be,d:$}of h)nt.position.copy(Be).addScaledVector($,.45*(1-j));for(let[nt,Be]of u)nt.emissiveIntensity=Be*(.29+le*(.89+.52*he));s.visible&&(v(Y,L?0:b,X,F),y(M||{sec:O?-10:78},b),x.forEach((nt,Be)=>nt.forEach($=>{$.material.opacity=le*(M?.locked>Be?.98:M?.matched>Be?.66:M?.slot===Be?.35:.09),$.material.color.set(M?.locked>Be?16734396:M?.matched>Be?9698047:16730552)})),S.intensity=2+le*2.475+Y*.48,S.color.set(7859711).lerp(w,z(F,55,80)),E.intensity=.81+le*.72*he+X*.83,_.rotation.y=.1*b,g.rotation.z=L?0:b*.241,g.material.opacity=.04+.31*z(F,52,80)+.59*le,p.rotation.z=L?0:-b*.091,R.visible=P,R.material.opacity=le*(.09+.08*he))}}var Rr=(i,e,t)=>i+(e-i)*t,I0=(i,e,t)=>i+Math.atan2(Math.sin(e-i),Math.cos(e-i))*t,vh=-1.681,yh=3.98;function P0(i,e){let{x:t,z:n,angle:s,time:r,phase:o,walk:a}=i,{headYaw:c,headPitch:l,yaw:h,pitch:u,zoom:f,focus:d}=e;return{x:t,z:n,angle:s,time:r,phase:o,walk:a,headYaw:c,headPitch:l,yaw:h,pitch:u,zoom:f,focus:d,sec:0,side:t>.28?1:-1}}function Ka(i){let e=i.sec,t=i.side,n=t>0?.978:-.812,s=Rr(i.x,n,z(e,0,.79))*(1-z(e,1.36,2.37)),r=Math.min(-1.035,i.z),o=Rr(i.z,r,z(e,0,.87))-(r-vh+.443)*z(e,.68,1.78)+.443*z(e,2.18,3.06),a=z(e,2.32,3.21),c=z(e,3.21,yh),l=I0(i.angle,Math.PI,z(e,0,.73)),h=Math.sin(Math.PI*a),u=Rr(i.walk,.83,z(e,0,.28))*(1-z(e,1.94,2.35));return{x:s,z:o,sit:a,walk:u,join:c,angle:l,lean:h,side:t}}function $f(i,e,t){let n=i.boarding;n.sec=Math.min(yh,n.sec+t);let s=n.sec,{x:r,z:o,walk:a,angle:c,sit:l,lean:h}=Ka(n),u=z(s,0,.78),f=z(s,1.58,3.21),d=r-i.x,m=o-i.z,x=Math.hypot(d,m);x>1e-4&&(i.dirX=d/x,i.dirZ=m/x,i.phase+=Math.PI*x/.495),Object.assign(i,{x:r,z:o,angle:c,walk:a,jog:0,stepLength:.495,real:i.real+t,time:Rr(n.time,45.99,s/yh)});let g=Math.atan2(r,3.64+o)*z(s,0,.8),p=Rr(n.headPitch,-.13*h,u),v=e.third?I0(n.yaw,Math.PI+.68+.167*Math.cos(i.real*.34),z(s,.64,3.21)):Rr(n.headYaw,g,u);return Object.assign(e,{yaw:v,headYaw:e.third?0:v,headPitch:p,pitch:e.third?n.pitch*(1-f):p,zoom:Rr(n.zoom,1,f),focus:n.focus*(1-u),inspect:0}),s>=yh}var No=Math.PI/180,Us=(i,e,t)=>Math.max(e,Math.min(t,i)),Fs=75*No;function L0(i,e,t,n){if(i.centering=!1,i.third){e>=46?i.spin-=t:i.yaw-=t,i.pitch=Us(i.pitch-n,-1.27,1.07);return}let s=1-i.focus*.76;i.yaw=Us(i.yaw-t*s,-Fs,Fs),i.pitch=Us(i.pitch-n*s,-76*No,61*No)}function D0(i,e){if(i.third)return;let t=1-Math.exp(-e*(i.centering?5.2:32));i.headYaw=Us(i.headYaw+(i.yaw-i.headYaw)*t,-Fs,Fs),i.headPitch+=(i.pitch-i.headPitch)*t,i.centering&&Math.abs(i.headYaw)+Math.abs(i.headPitch)<.001&&(i.centering=!1),i.focus+=(i.inspect-i.focus)*(1-Math.exp(-e*7.5))}var Mh=(i,e)=>e.third?e.yaw:i.angle-Math.PI+e.headYaw;function N0(i,e,t,n,s,r){let o=Mh(i,e),a=Math.cos(o),c=Math.sin(o);if(!e.third&&!e.centering&&(Math.hypot(t,n)>.04||i.walk>.15)){let l=Us(e.headYaw*(1-Math.exp(-s*13)),-s*5.6,s*5.6);i.angle+=l,e.headYaw-=l,e.yaw=Us(e.yaw-l,-Fs,Fs)}i.move(t*a+n*c,n*a-t*c,s,r,!e.third)}function U0(i,e,t,n,s,r,o,a){let{time:c,real:l,chamber:h}=t,u=!!h||c>=46&&c<180,f=c<46,d=a?0:Math.sin(l*1.63),m=f&&!a?t.walk:0,x=a?0:Er(c,t.hold),g=u?z(c,56,80)*(1-z(c,158,175)):0,p=h?z(h.sec,6,8)*(1-z(h.sec,64,67)):0,v=h?z(h.sec,67,69.8):0,y=t.imprint&&!h&&c>=154?1-z(c,154.4,159.5):0,_=Math.hypot(n.headYaw,n.headPitch),S=1-z(_,.024,.275),w=a?0:Math.max(v,y)*S,E=u?1:o,R=n.focus*E,M=Math.max(R*S,w),b=s-Math.PI+Us(n.headYaw,-Fs,Fs),P=u&&!a?Math.sin(Math.PI*z(c,46,47.64)):0,F=.018*P,X=Us(n.headPitch+(r-F)*(1-M)+(.0028*d+.002*m*Math.sin(t.phase*2))*(1-M),-78*No,58*No);if(i.position.copy(e.eyeOffset),e.joint.Head.localToWorld(i.position),f&&t.walk>.001){i.position.y+=t.walk*(.051+.013*t.jog+.019*Math.cos(2*t.phase))-.005*m*Math.cos(2*t.phase);let j=t.walk*.029*Math.sin(t.phase);i.position.x+=Math.cos(s)*j,i.position.z-=Math.sin(s)*j}i.position.y+=.0018*d+.012*x-.01*P;let L=.016+.024*z(-X,.42,1.22),H=m*.007*Math.sin(t.phase);i.position.x+=Math.cos(b)*H-Math.sin(b)*L,i.position.z-=Math.sin(b)*H+Math.cos(b)*L,i.rotation.set(X,b,m*.004*Math.sin(t.phase),"YXZ");let k=u?47-5*g-10*p:c>=911?53:c>=767?66:66-22*o;f&&t.boarding&&(k-=19*z(t.boarding.sec,1.78,3.21));let Y=z(c,728,736)*(1-z(c,909,911));k+=(Math.min(92,Math.max(65,Math.atan(1.42/i.aspect)*2/No))-k)*Y,k+=Math.min(12,Math.max(0,(1-i.aspect)*21)),k-=x*3.6;let O=h?.keepVisor||t.keepVisor?13.4:u?6.65:4.65,Q=Math.max(w,R*S);k+=(O-k)*Q,k*=1-.56*n.focus*(1-E*S),i.fov=k,i.near=.012}function F0(i,e,t){let n=on(1024,512,(ve,Je,Ze)=>{ve.fillStyle="#180f22",Co(ve,50,36,Je-100,312),ve.font="bold 112px Consolas,monospace",ve.textAlign="center",ve.fillText("DLF \xB7 "+us,Je/2,470)}),s=yn(n,!0),r={value:new dt},o={value:0},a={value:new C};s.side=rn,s.polygonOffset=!0,s.polygonOffsetFactor=-1,s.polygonOffsetUnits=-1,s.onBeforeCompile=ve=>{Object.assign(ve.uniforms,{stripe:r,typeX:o,heat:a}),ve.fragmentShader=`uniform vec4 stripe; uniform vec3 heat; uniform float typeX;
`+ve.fragmentShader.replace("#include <map_fragment>",`
      vec2 uv=vMapUv;
      if(uv.x<0.||uv.x>1.||uv.y<0.||uv.y>1.)discard;
      if(uv.y<.308){
        if(uv.x>typeX)discard;
      }else if(typeX<.001){
        if(uv.x>stripe.y+.001||(uv.x>stripe.x-.001&&(uv.y-stripe.z)*stripe.w<0.))discard;
      }
      #include <map_fragment>
      vec2 dist=(uv-heat.xy)*vec2(2.,1.);
      diffuseColor.rgb+=vec3(1.,.087,.014)*heat.z*exp(-45.*dot(dist,dist));
    `)};let c=t0(t.joint.Costume,s),l=Array.from({length:49},(ve,Je)=>Array.from({length:5},(Ze,I)=>Mr(c,Je/48,I/4))),h=Mr(c,.5,.49),u=Mr(c,.37,.5),f=Mr(c,.63,.5),d=Mr(c,.5,.88),m=Mr(c,.5,.12),x=ee(i),g=ee(x),p=Xn(16726093),v=Xn(12253945),y=ee(g,1.52,0,-73);U(y,0,1.22,0,.335,2.44,.43,Ke,.047),U(y,-.176,1.56,0,.058,1.61,.29,fn,.025);for(let ve of[-1,1])U(y,-.179,1.56,.178*ve,.019,1.56,.016,$e);U(y,-.16,2.03,0,.45,.32,.42,xt,.054);for(let ve=0;ve<6;ve++)U(y,-.11,1.74-ve*.072,-.222,.071,.027,.009,ve<2?$e:fn);kt(g);let _=ee(x);U(_,0,0,-.086,.115,.11,.171,xt,.018);for(let[ve,Je,Ze,I]of[[-.16,.072,.049,Ke],[-.047,.066,.036,fn],[-.025,.043,.028,Rt],[-.009,.035,.016,Ke],[-.001,.022,.006,p]])Te(_,0,0,ve,Je,Ze,I,28).rotation.x=me/2;ot(_,0,0,.003,.028,.002,v);for(let ve of[-1,1])U(_,ve*.058,0,-.085,.007,.018,.09,p);let S=Te(x,0,0,0,.047,1,Ft(8556964,.73,.25)),w=Te(x,0,0,0,.081,1,xt),E=28e-5,R=79e-5,M=Te(x,0,0,0,E,1,Xn(16733284),10),b=Te(x,0,0,0,R,1,new Dt({color:16717113,transparent:!0,opacity:.46,depthWrite:!1}),10),P=Ct(x,0,0,0,16720185,.016,.012,.9),F=Ct(x,0,0,0,16777180,.0042,.0042,1),X=Ct(x,0,0,0,16743236,.021,.0014,.86),L=Ct(_,0,0,.008,16718650,.085,.078,.82),H=Jt(x,new _i(16720194,0,.082,1.4)),k=new C(0,1,0),Y=new C;function O(ve,Je,Ze){Y.subVectors(Ze,Je),ve.position.lerpVectors(Je,Ze,.5),ve.scale.y=Y.length(),ve.quaternion.setFromUnitVectors(k,Y.normalize())}let Q=new Bt(18,2,.007,.28);Q.layers.set(2);for(let ve of[M,b,P,F,X,H,_])ve.traverse(Je=>Je.layers.enable(2));let j=ee(x);U(j,0,0,-.042,1.74,1.077,.078,Ke,.04),U(j,0,0,-.011,1.677,1.017,.031,xt,.021);let he=Ot(j,0,.024,.009,1.59,.795,594721),le=U(j,-.738,-.443,.012,.047,.022,.012,$e),Pe=Wt(j,0,-.437,.018,.574,"DLF  /  9574   \xB7   LASER","","#afecff",null,66),nt=Wt(j,0,-.437,.018,.574,"DLF  /  9574   \xB7   PASS","","#99ffe1",null,65);for(let ve of[-1,1])U(j,ve*.753,1.57,-.084,.05,2.31,.066,fn),U(j,ve*.839,0,.01,.012,.638,.009,$e);kt(j);let Be=ee(j,0,.024,.019),$=ee(Be);for(let ve of[-1,1])for(let Je of[-1,1])U($,.432*ve,.267*Je,0,.065,.005,.001,v),U($,.463*ve,.238*Je,0,.004,.061,.001,v);U(Be,0,-.371,0,1.47,.01,.001,xt);let re=U(Be,0,-.371,.002,1,.01,.001,$e),Ie=U(Be,0,0,0,.006,.492,.001,as);Ct(Ie,0,0,.001,6225870,9,1.1,.46);let Ve=new C(1.33,2.03,-73),se=new C,ke=new C,tt=new C,N=new C,qe=new C,Se=new C,ue=new C,ye=new C,ht=new C,ge=null;return function(Je,Ze,I){let T=Je.time,V=Ze?Hf(Je):0;if(c.visible=V>.035,V===1&&(o.value=1),x.visible=Ze&&T>=682&&T<729,!x.visible)return;let J=z(T,695,698.8)*(1-z(T,703.6,705.8)),ne=J>.001,q=e0(V),Re=Je.laserOn&&Je.waiting?.[1]==="mark";r.value.set(q.left,q.right,q.v,q.down?1:-1),o.value=V===1?1:q.text>0?q.u:0,a.value.set(q.u,q.v,Re?.97:0),t.model.updateMatrixWorld(!0),h(se),tt.subVectors(f(ue),u(ye)).normalize(),N.subVectors(d(ue),m(ye)).normalize(),ke.crossVectors(tt,N).normalize(),N.crossVectors(ke,tt).normalize();let ae=q.u*48,we=q.v*4,_e=Math.floor(ae),oe=Math.floor(we);qe.lerpVectors(l[_e][oe](ue),l[_e+1][oe](ye),ae-_e),ht.lerpVectors(l[_e][oe+1](ue),l[_e+1][oe+1](ye),ae-_e),qe.lerp(ht,we-oe).addScaledVector(ke,6e-4);let xe=z(V,0,.052)*(1-z(T,700,700.56));_.position.copy(se).addScaledVector(ke,.327-.083*xe).addScaledVector(tt,-.122+.052*(q.u-.5)).addScaledVector(N,.048+.02*(q.v-.5)),_.position.lerp(Se.set(1.077,2.03,-73),1-J*(1-z(T,700.32,702.13))),_.lookAt(ne?qe:ue.set(0,2.03,-73)),Se.set(0,0,-.177),_.localToWorld(Se),O(S,Ve,Se),O(w,Ve,ue.lerpVectors(Ve,Se,.42)),M.visible=b.visible=P.visible=F.visible=X.visible=Re;let Oe=q.draw?1:.22;if(H.intensity=Re?.0035*Oe:0,L.material.opacity=Re?.72+.2*Oe:.22,Re&&(O(M,_.position,qe),O(b,_.position,qe),M.scale.x=M.scale.z=E*(I?5.7:1),b.scale.x=b.scale.z=R*(I?5.2:1),P.scale.setScalar(I?.058:.014),F.scale.setScalar(I?.012:.0042),P.position.copy(qe),F.position.copy(qe),X.position.copy(qe),H.position.copy(qe).addScaledVector(ke,.008),P.material.opacity=(.84+.15*Math.sin(Je.real*41))*Oe,X.material.opacity=F.material.opacity=Oe,M.material.color.set(q.draw?16735328:9121851),b.material.opacity=.39*Oe),j.visible=ne&&!I,!j.visible)return;if(j.position.set(0,1.886+2.15*(1-J),-74.56),j.rotation.x=-.072,le.material=V>=1?as:Re?p:$e,re.material=le.material,re.scale.x=1.47*V,re.position.x=.735*(V-1),$.scale.setScalar(1.24-.24*J+.045*Math.sin(V*me)),Ie.visible=T>700.04&&T<701.27,Ie.position.x=.441-.882*z(T,700.04,701.27),Pe.visible=V<1,nt.visible=!Pe.visible,!ge){let pe=navigator.maxTouchPoints?640:960;ge=new Rn(pe,pe/2,{samples:navigator.maxTouchPoints?0:2}),he.material=yn(ge.texture),he.material.side=rn}Q.position.copy(se).addScaledVector(ke,.124-.008*Math.sin(V*me)).addScaledVector(N,.004),Q.up.copy(N),Q.lookAt(se);let Le=e.getRenderTarget();e.setRenderTarget(ge),e.render(i,Q),e.setRenderTarget(Le)}}function Za(i,e){let t=e[0].world.clone().invert(),n=[],s=Cm(e.map(({world:l,width:h,height:u,oval:f})=>{let d=f?new fa(1,96).scale(h/2,u/2,1):new xi(h,u);return d.computeBoundingBox(),n.push(d.boundingBox.clone().applyMatrix4(l)),d.applyMatrix4(new We().multiplyMatrices(t,l))})),r=navigator.maxTouchPoints>0,o=new Na(s,{color:12238273,clipBias:.001,textureWidth:r?1024:1664,textureHeight:r?800:1080,multisample:r?0:2});o.getRenderTarget().texture.type=Hn,o.matrixAutoUpdate=!1,o.matrix.copy(e[0].world),o.camera.layers.enable(1),o.camera.layers.enable(2),o.camera.layers.enable(4),o.layers.set(3),i.add(o);let a=new ws,c=new We;return(l,h,u=0,f=0)=>{if(!h){o.visible=!1;return}(o.matrix.elements[14]!==e[0].world.elements[14]+u||o.matrix.elements[13]!==e[0].world.elements[13]+f)&&(o.matrix.elements[14]=e[0].world.elements[14]+u,o.matrix.elements[13]=e[0].world.elements[13]+f,o.matrixWorldNeedsUpdate=!0),a.setFromProjectionMatrix(c.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse)),o.visible=u!==0||f!==0||n.some(d=>a.intersectsBox(d))}}async function O0(i,e,t){let n=new $l({canvas:i,antialias:!0,powerPreference:"high-performance",alpha:!1});n.outputColorSpace=Ut;let s=new Qs,r=new Bt(55,1,.024,48),o=Zm(n,s);s.background=new Ue(1188142),s.fog=new ra(1056305,.051);let a=await kf(e),c=sh(a);s.add(c.model);let l=[],h=[],u=f0(s,l),f=d0(s),d=o0(s,h,a),m=F0(s,n,c),x=u0(c),g=[],p=ee(s);br(p,g,0,1.68,-74.5,0,2.65,2.41);let v=Za(s,g),y=0,_=Za(s,l),S=Za(s,h),w=[],E=C0(s,await kf(t),c,w),R=Za(s,w);r.layers.enable(3),c.joint.Portrait.layers.set(1),c.joint.Costume.layers.set(2),c.joint.Silk.layers.set(2);let{storage:M,frame:b,update:P}=p0(s),F=x0(s),X=Za(s,[F.mirror]),L=ls(s,0,.023,0),H=["L","R"].map(se=>({ankle:c.joint["Foot"+se],mesh:ls(s,0,.018,0,.33,.466)})),k=ee(s),Y=ot(k,0,0,0,.562,.007,$e),O=Ct(k,.26,.307,.11,ri,1.64,1.21,.35);Ct(k,-.35,.12,.01,61149,1.8,1.52,.42);let Q=Gt(k,.23,.087,1.91,16763346,1.72,3.5),j=new C,he=matchMedia("(prefers-reduced-motion: reduce)"),le=0,Pe=0,nt=0,Be;function $(){let se=i.clientWidth||innerWidth,ke=i.clientHeight||innerHeight,tt=Math.min(devicePixelRatio,1.6,Math.sqrt((navigator.maxTouchPoints?105e4:23e5)/(se*ke)));se===le&&ke===Pe&&nt===tt||(le=se,Pe=ke,nt=tt,n.setPixelRatio(tt),n.setSize(le,Pe,!1),r.aspect=le/Pe,r.updateProjectionMatrix())}let re=s.background;function Ie(se,ke,tt,N){$();let qe=ke==="playing"&&se.boarding?Ka(se.boarding):null;if(dn(se.chamber)&&ke==="playing"&&(tt={...tt,third:!1,headYaw:0,headPitch:0,focus:0}),!qe?.join){Ve(se,ke,tt,N,qe);return}let Se=Math.round(Pe*(1-qe.join));n.setScissorTest(!0);try{Se>0&&(n.setScissor(0,0,le,Se),Ve(se,ke,tt,N,qe)),n.setScissor(0,Se,le,Pe-Se),Ve({...se,time:46},ke,tt,N,qe)}finally{n.setScissorTest(!1),n.setScissor(0,0,le,Pe)}}function Ve(se,ke,tt,N,qe){let Se=ke==="menu"||ke==="select",ue=Se?310:se.time,ye=se.real,ht=hs(ue),ge=!Se&&se.chamber;!Se&&se.waiting?.[1]==="fitting"&&(tt={...tt,third:!1,headPitch:0,headYaw:0,focus:0}),r.view?.enabled&&r.clearViewOffset();let Je=z(ue,705.4,707)*(1-z(ue,707.02,709.9));p.visible=Je>0,p.position.y=3.35*(1-Je);let Ze=!Se&&ue<46,I=Ze,T=Se||ue>=265&&ue<767,V=!Se&&xh(ue),J=!Se&&!!(ge?.keepVisor||se.keepVisor),ne=ue>=767&&ue<911,q=ue>=911;u.root.visible=I,f.root.visible=ht===2,d.root.visible=T,F.hall.visible=q,M.visible=ne,k.visible=Se;let Re=0,ae=0,we=0,_e=me;T&&(we=d.update(ue,ye,se,Se),ae=.58),I&&(u.update(ue,ye),we=Ze?se.z:-1.68,Re=Ze?se.x:0,_e=Ze?se.angle:me),ht===2&&f.update(ue,ye),ne&&P(ue,ye),ne&&(_e=me-.51*z(ue,899,902)-Math.max(-.58,Math.min(.58,se.spin)),ae=.13+se.lift,b.rotation.y=_e-me,b.position.y=ae,b.visible=!0),q&&(_e=me,we=1.16,ae=.18,F.update(ue,ye,tt.third,se.returning));let oe=tt.third,xe=!Se&&!oe,Oe=Ze?-.164:V?-.113:-.056,Le=0;if(qe&&(Oe=-.164+.051*qe.sit),T&&!Se){let B=[[311,320,358,374],[411,420,447,457],[482,489,542,547],[547,554,588,593],[641,652,688,697],[715,724,750,758]];for(let[ie,fe,Ae,ce]of B)Le-=(z(ue,ie,fe)-z(ue,Ae,ce))*me*.5;_e=me+Le,d.turn(_e),Oe-=.072*Math.abs(Math.sin(Le))}ne&&(Oe-=.18*z(ue,899,903)),q&&(Oe=-.148-.067*z(ue,915,919));let pe=jm(ue);qe&&(pe.sit=qe.sit),V&&(pe.sit=1-z(ue,175,179)),Se?(Be??=Km(),c.fx.imprint.value=Be(N),ae=.729,_e=-.24+Math.sin(ye*.33)*.037,Object.assign(pe,{look:.123,pitch:.022,wind:.15+.068*Math.sin(ye),gesture:0})):(Be=null,c.fx.imprint.value=ge?z(ge.sec,60,60.36):se.imprint?1:0,Object.assign(pe,{look:xe?tt.headYaw*.75*(1-pe.freeze):0,pitch:-(xe?tt.headPitch*.61:tt.pitch*.24)*(1-pe.freeze),gesture:ue>=315?se.pose:0,phase:se.phase,walk:Ze?se.walk:0,jog:se.jog,stepLength:se.stepLength,lateral:se.dirX*Math.cos(_e)-se.dirZ*Math.sin(_e),forward:se.dirX*Math.sin(_e)+se.dirZ*Math.cos(_e)})),c.model.position.set(Re,ae,we),c.model.rotation.y=_e,pe.inhale=Er(ue,se.hold),c.pose(ye,pe),x(se.kit,ue,ye,he.matches),E(ge,ye,tt.third,ue,pe.inhale,he.matches,J,se.reflectedLine),r.layers.disable(1),r.layers.enable(2),r.layers.disable(4),xe||r.layers.enable(1),(!xe||ge&&Lo(ge.sec,J)<.86)&&r.layers.enable(4),L.visible=Ze||ht===2,L.position.set(Re,.02,we),L.material.opacity=Ze?.54:.88;for(let{ankle:B,mesh:ie}of H)ie.visible=Ze,Ze&&(j.set(0,0,.051),B.localToWorld(j),ie.position.set(j.x,.019,j.z),ie.rotation.set(-me*.5,_e,0,"YXZ"),ie.material.opacity=.91-.73*z(j.y,.132,.234));re.set(q?4404281:ne?131333:1253167),s.fog.color.set(Se?1385272:q?2628930:ne?131332:1320764),s.fog.density=Se?.107:ne?.152:I?.055:q?.026:.044;let Qe=ne?.315+.12*z(ue,890,902):ht===2?.49:Se?.79:q?.31+.43*z(ue,911,913):1;if(s.environmentIntensity=Qe*.84,s.children[0].intensity=.83*Qe,o.key.intensity=1.5*Qe,o.rim.intensity=(Se?2.5:1.24)*Qe,r.near=.024,Se){let B=r.aspect<.88,ie=B?2.18:1.79;k.position.set(.013,ae+1.255,we-.34),Y.rotation.y=.11,O.material.opacity=.34+.06*Math.cos(ye),r.position.set(.13+Math.sin(ye*.26)*.027,ae+1.298,we+ie);let fe=B?-.062:Math.max(-.69,-.225*r.aspect);r.lookAt(fe,ae+(B?.997:1.202),we),r.fov=B?39:34}else if(oe){let B=V?z(ue,78,87)-z(ue,148,158):0,ie=z(ue,695,699)*(1-z(ue,705,710)),fe=qe?.sit||0,Ae=(V?1.85-.683*B:Ze?2.84-.99*fe:q?2.94:ne?2.84:ht===2?2.14:2.666+.66*z(ue,724,732)-1.13*ie)*tt.zoom,ce=Ze?tt.yaw:me+tt.spin-.53*ie+Le*(T?ht===5?1.39:.8:0)+(V?.19+.49*(1-z(ue,86,92))+.167*Math.cos(ye*.34):0),te=Math.min(1.36,Math.max(-.52,(Ze?.181+.005*fe:q?.117:.186)-tt.pitch));if(j.set(Re,ae+(V?.863+.149*B+.18*z(ue,175,179):ht===2?.873:Ze?1.021-.158*fe:.946),we),j.x+=.214*ie,j.y+=.216*ie,r.position.set(Re+Math.sin(ce)*Ae*Math.cos(te),j.y+Math.sin(te)*Ae,we+Math.cos(ce)*Ae*Math.cos(te)),I&&(r.position.z=Math.min(4.95,Math.max(-3.449,r.position.z)),r.position.x=Math.max(-4.43,Math.min(4.43,r.position.x))),T&&(r.position.x=Math.min(2.18,r.position.x),ht===5&&Math.abs(r.position.z+38.92)<1.44&&(r.position.x=Math.min(1.494,r.position.x))),I&&r.position.z<.32&&(Math.abs(Re)>1.17?r.position.z=.32:r.position.x=Math.max(-1.19,Math.min(1.19,r.position.x))),ht===2&&r.position.clampLength(0,2.62),qe)r.position.z=Math.max((Ze?vh:0)-1.405,r.position.z),r.position.x=mo.clamp(r.position.x,-1.132,1.132);else if(V){r.position.z=Math.max(-1.405,r.position.z);let Ne=1.132+2*z(ue,46,48);r.position.x=mo.clamp(r.position.x,-Ne,Ne)}r.position.y=Math.max(.25,Math.min(I?2.59:4.264,r.position.y)),r.lookAt(j),r.fov=V?47-11*B:Ze?57-10*fe:47+10*z(ue,724,734)*(1-z(ue,754,764)),I&&qe&&(r.fov+=19*z(se.boarding.sec,1.47,2.11)*(1-z(se.boarding.sec,2.28,3.21)))}else{let B=T&&ht!==7?Math.abs(Math.sin(Le)):0;if(U0(r,c,se,tt,_e,Oe,B,he.matches),ge&&!he.matches){let ie=z(ge.sec,9,14.5)*(1-z(ge.sec,20.5,24.5));r.fov-=ie*5.5}if(ge&&ge.sec>=24.5){let ie=z(ge.sec,24.5,27.1)*(1-z(ge.sec,63,64)),fe=36+ge.slot*5,Ae=ge.mode==="reply"?z(ge.sec,fe,fe+.48)*(1-z(ge.sec,fe+2.86,fe+3.74)):ge.mode==="end"?z(ge.sec,60.8,61.6)*(1-z(ge.sec,62.45,63.8)):0;r.fov+=(17.8-4*Ae-r.fov)*ie,r.rotation.x+=(-.088+.018*Ae-r.rotation.x)*ie}}if(oe&&!Se&&r.aspect<.85&&(r.fov+=11),Je&&xe){let B=le<Pe;y+=((se.kitClose?1:0)-y)*(he.matches?1:1-Math.exp(-N*10));let ie=(B?-.226:-.188)*(1-y)-.006*y;r.rotation.x+=(ie-r.rotation.x)*Je,r.fov+=((B?73:41)*(1-y)+(B?28:16.5)*y-r.fov)*Je,r.setViewOffset(le,Pe,B?0:le*.181*Je,B?Pe*.245*Je:0,le,Pe)}else y=0;r.updateProjectionMatrix(),r.updateMatrixWorld(),_(r,I,qe?.sit*(3.64+vh-1.526)||0),R(r,V),v(r,p.visible,0,p.position.y),S(r,T&&!Se),X(r,q&&xe),m(se,!Se,oe),n.render(s,r)}return{draw:Ie,renderer:n,cam:r,hero:c}}var bh={step:[.89,1.34],step2:[1.94,2.44],button:[4.41,5.18],latch:[6.862,7.53],press:[8,11.2],laser:[12,15.54],mist:[16,18.4],water:[20,23.96],fan:[24.11,26.91],pack:[28,30.9],seal:[30.81,31.99],equip:[0,2.36],bell:[3,5.94],power:[6,8.99],pearl:[16.02,16.82],burst:[18.04,19.47]};function Os(i,e,t,n=0,s=.71){let r=i.createBiquadFilter();return r.type=e,r.frequency.value=t,r.Q.value=s,r.gain.value=n,r}function Qf(i,e,t,n,s,r){let o=i.createDynamicsCompressor();for(let[a,c]of Object.entries({threshold:e,knee:t,ratio:n,attack:s,release:r}))o[a].value=c;return o}var Sh=class{constructor(e,t){this.bank=e,this.pref=t,this.speech=new Audio,this.raw=new Audio,this.raw.src="data:audio/mpeg;base64,"+e.original,this.transients=new Set,this.epoch=0,this.line="",this.origOn=!1}start(){if(!this.ctx){let e=this.ctx=new AudioContext,t=Qf(e,-5,5,8,.003,.14),n=e.createGain(),s=e.createWaveShaper();n.gain.value=.39,s.curve=Float32Array.from({length:4097},(f,d)=>{let m=d/1024-2,x=Math.abs(m);return x<=.64?m:Math.sign(m)*(.64+.19*Math.tanh((x-.64)/.19))}),s.oversample="2x",t.connect(n).connect(s).connect(e.destination),this.voice=e.createGain(),this.voice.connect(t),this.dialog=e.createGain();let r=e.createGain();r.gain.value=1.19,this.dialog.connect(Os(e,"highpass",78)).connect(Os(e,"peaking",285,-1.25,.9)).connect(Os(e,"peaking",2650,1.55,.76)).connect(Qf(e,-15,9,2,.008,.15)).connect(r).connect(this.voice);let o=this.reflections=e.createGain();o.gain.value=0;let a=e.createConvolver(),c=e.createBuffer(2,Math.floor(e.sampleRate*1.36),e.sampleRate),l=9574;for(let f=0;f<2;f++){let d=c.getChannelData(f);for(let m=0;m<d.length;m++){l=Math.imul(1664525,l)+1013904223|0;let x=m/e.sampleRate-.032;d[m]=x>0?l/2147483648*Math.exp(-4.6*x)*Math.min(1,95*x):0}}a.buffer=c;let h=e.createGain();h.gain.value=.29;let u=this.dialog.connect(o).connect(Os(e,"highpass",255)).connect(Os(e,"lowpass",5900));u.connect(a).connect(h).connect(this.voice);for(let[f,d,m]of[[.152,.21,-.55],[.291,.148,.63],[.48,.078,-.29]]){let x=e.createDelay(),g=e.createGain(),p=e.createStereoPanner();x.delayTime.value=f,g.gain.value=d,p.pan.value=m,u.connect(x).connect(g).connect(p).connect(this.voice)}e.createMediaElementSource&&(this.foreground=e.createMediaElementSource(this.speech),this.foreground.connect(this.dialog),this.archive=e.createMediaElementSource(this.raw),this.archive.connect(Os(e,"highpass",56)).connect(Qf(e,-14,8,1.8,.012,.2)).connect(this.voice)),this.mix=e.createGain(),this.duck=e.createGain(),this.mix.connect(this.duck).connect(t),this.air=e.createGain(),this.air.gain.value=0,this.wind=Os(e,"lowpass",1600),this.air.connect(Os(e,"highpass",190)).connect(this.wind).connect(this.mix),this.room=e.createStereoPanner(),this.room.connect(this.mix),this.motor=e.createGain(),this.motor.gain.value=0,this.motor.connect(this.room),this.pool=e.createGain(),this.pool.gain.value=0,this.pool.connect(this.mix),this.ready=Promise.all(["foley","belt","gear","bath"].map(async f=>{this[f]=await e.decodeAudioData(Bf(this.bank[f]))})).then(()=>{let f=e.createBufferSource();f.buffer=this.belt,f.loop=!0,f.loopStart=.5,f.loopEnd=17.5,f.connect(this.motor),f.start();let d=e.createBufferSource();d.buffer=this.bath,d.loop=!0,d.loopStart=.88,d.loopEnd=15.55,d.connect(this.pool),d.start(0,.88)})}this.ctx.resume(),this.level()}level(){let{mute:e,voiceVolume:t,effectVolume:n}=this.pref;this.raw.volume=this.speech.volume=this.foreground?1:e?0:t*.01,this.ctx&&(this.voice.gain.setTargetAtTime(e?0:t*.01,this.ctx.currentTime,.012),this.mix.gain.setTargetAtTime(e?0:n*.01,this.ctx.currentTime,.012),this.ducking=null)}balance(){let e=!this.pref.mute&&this.pref.voiceVolume>0&&(!this.speech.paused||!this.raw.paused);e!==this.ducking&&(this.ducking=e,this.duck.gain.setTargetAtTime(e?.53:1,this.ctx.currentTime,e?.052:.32))}face(e){if(!this.room)return;let t=.62*Math.sin(e);Math.abs(t-(this.lastPan||0))<.004||(this.lastPan=t,this.room.pan.setTargetAtTime(t,this.ctx.currentTime,.067))}stop(){this.origOn=!1,this.speech.pause(),this.raw.pause(),this.ctx&&this.ctx.suspend()}reset(){this.marking(!1),this.inhaling=null,this.origOn=!1,this.raw.pause(),this.speech.pause(),this.line="",this.epoch++;for(let e of this.transients)e.stop();this.transients.clear(),this.pool&&(this.pool.gain.cancelScheduledValues(this.ctx.currentTime),this.pool.gain.setValueAtTime(0,this.ctx.currentTime))}mixCue(e){let t=this.ctx.currentTime,n=/^cv(R[123]|Oath)/.test(e);this.reflections.gain.setValueAtTime(n?1:0,t),this.dialog.gain.setValueAtTime((this.bank.voices[e].gain||1)*(n?.93:1),t)}cue(e,t=1,n=0){let s=this.bank.voices[e];!s||!this.ctx||this.pref.mute||(this.origOn&&(this.raw.pause(),this.origOn=!1),this.speech.pause(),this.mixCue(e),this.speech.src="data:audio/"+s.mime+";base64,"+s.data,n>0&&(this.speech.currentTime=n),this.speech.playbackRate=Math.min(2,Math.max(1,t)),this.speech.preservesPitch=!0,this.speech.play().catch(()=>{}),this.line=String(e))}remaining(e){return!e||this.pref.mute||this.line!==e||this.speech.paused||this.speech.ended?0:Math.max(.01,((this.speech.duration||this.bank.voices[e].duration)-this.speech.currentTime)/this.speech.playbackRate)}resumeLine(){this.line&&!this.speech.ended&&this.speech.play().catch(()=>{})}source(e,t,n,s,r,o,a){let c=this.ctx,l=c.createBufferSource(),h=c.createGain(),u=c.createStereoPanner();return l.buffer=this[e],u.pan.setValueAtTime(t,r),u.pan.linearRampToValueAtTime(n,r+s),l.connect(h).connect(u).connect(a),h.gain.setValueAtTime(0,r),h.gain.linearRampToValueAtTime(o,r+.009),h.gain.setValueAtTime(o,r+s*.78),h.gain.linearRampToValueAtTime(0,r+s),this.transients.add(l),l.onended=()=>{this.transients.delete(l),l.disconnect(),h.disconnect(),u.disconnect()},l}afterDecode(e){let t=this.epoch;this.ready.then(()=>{t===this.epoch&&e()})}inhale(e){if(!this.foley||this.pref.mute)return;let t=this.ctx.currentTime;if(!this.inhaling&&e>.003){let n=this.inhaling=this.ctx.createBufferSource();n.buffer=this.foley,n.loop=!0,n.loopStart=bh.mist[0]+.15,n.loopEnd=bh.mist[1]-.21,n.connect(this.air),n.start(t,n.loopStart),this.transients.add(n),n.onended=()=>{this.transients.delete(n),n.disconnect()}}this.inhaling&&(this.inhaling.playbackRate.setTargetAtTime(.68+.32*e,t,.055),this.wind.frequency.setTargetAtTime(1300+2450*e,t,.08),this.air.gain.setTargetAtTime(.46*Math.sqrt(e)*(1-e**6),t,.045),e<=.003&&(this.inhaling.stop(t+.21),this.inhaling=null))}marking(e,t=0){if(!e||this.pref.mute){this.laser&&(this.laser.stop(),this.laser=null);return}if(this.laser){let a=t<.035?.78:t<.806?1.07+.068*Math.sin(t*245):1.28;this.laser.playbackRate.setTargetAtTime(a,this.ctx.currentTime,.021);return}if(!this.foley)return;let[n,s]=bh.laser,r=this.ctx.currentTime,o=this.source("foley",-.29,-.19,4,r,.42,this.room);o.loop=!0,o.loopStart=n,o.loopEnd=s,o.start(r,n),this.laser=o}play(e,t=.57,n=1,s=0){let r=bh[e];if(!this.ctx||!r||this.pref.mute)return;let o=["equip","bell","power"].includes(e)?"gear":["pearl","burst"].includes(e)?"bath":"foley";if(!this[o])return this.afterDecode(()=>this.play(e,t,n,s));let a=o==="foley"&&!["button","step","step2"].includes(e),c=this.ctx.currentTime,l=this.source(o,s,s,(r[1]-r[0])/n,c,t,a?this.room:this.mix);l.playbackRate.value=n,l.start(c,r[0],r[1]-r[0])}sync(e,t,n,s=0){if(!this.ctx)return;let r=this.pref.track==="original",o=r&&!n&&!this.pref.mute&&this.speech.paused,a=Math.max(0,Math.min(1,(s-7)/4,(69-s)/5));this.pool.gain.setTargetAtTime(a*30,this.ctx.currentTime,.17),this.motor.gain.setTargetAtTime((e<180?.045:e>764?.094:.28)*(o?.36:1)*(1-a),this.ctx.currentTime,.16),o?(Math.abs(this.raw.currentTime-e+26)>.4&&(this.raw.currentTime=e-26),this.raw.playbackRate!==t&&(this.raw.playbackRate=t),this.origOn||(this.origOn=!0,this.raw.play().catch(()=>{}))):this.origOn&&(this.origOn=!1,this.raw.pause()),this.balance()}};function B0(i,e,t,n){let s={...Object.fromEntries(e.script),...e.actions},r=i.querySelector("#line"),o=i.querySelector("#reply"),a=matchMedia("(prefers-reduced-motion: reduce)");function c(l,h){if(l.textContent!==h){if(l===r&&h){let u=h.match(/[^，。？！]+[，。？！]*/gu)||[h];l.replaceChildren(...u.map(f=>{let d=document.createElement("i");return d.textContent=f,d}))}else l.textContent=h;!h||a.matches||(l.getAnimations().forEach(u=>u.cancel()),l.animate([{opacity:.38},{opacity:1}],{duration:125,easing:"ease-out"}))}}return(l,h,u="")=>{if(!n.captions){i.hidden=!0;return}let f=e.voices[l],d=s[l]||"";if(f&&d){let g=t.line===l&&!t.pref.mute,p=g&&t.speech.currentTime>0?t.speech.currentTime:h,v=g&&t.remaining(l)>0,y=Math.max(2.65,Math.min(8,d.length*.246),f.duration+.28);if(p<-.13||!v&&h>y)d="";else if(f.cut){let[_,S]=f.cut;d=p<S?d.slice(0,_):d.slice(_)}}let m=s[u]||"";i.hidden=!d&&!m,i.dataset.size!==n.captionSize&&(i.dataset.size=n.captionSize);let x=f?.who==="C"?"doll":f?.who==="A"?"system":"guide";r.dataset.voice!==x&&(r.dataset.voice=x),c(r,d),c(o,m)}}var GM=[[180,2.65,2.45,"haze"],[265,1.84,2.04,"gate"],[767,2.9,2.8,"case"],[911,2.32,2.1,"gate"]];function WM(i){for(let[e,t,n,s]of GM){if(i<e-t||i>e+n)continue;let r=z(i,e-t,e-.12)*(1-z(i,e+.12,e+n));return{kind:s,amount:r}}}function k0(i,e){let t=matchMedia("(prefers-reduced-motion: reduce)"),n=document.createElement("div");n.id="transfer",i.after(n),n.hidden=!0;function s(o){e.getAnimations().forEach(l=>l.cancel()),e.hidden=!1;let a=t.matches?[{opacity:1},{opacity:0}]:[{opacity:1,transform:"scaleY(1)"},{opacity:1,offset:.09},{opacity:0,transform:"scaleY(1.6)"}],c=e.animate(a,{duration:t.matches?125:o,easing:"cubic-bezier(.31,.02,.26,.99)"});c.onfinish=()=>{e.hidden=!0}}function r(o){let a=WM(o);if(!a){n.hidden=!0;return}n.className!==a.kind&&(n.className=a.kind),n.hidden=!1,n.style.opacity=a.kind==="gate"&&!t.matches?z(a.amount,0,.42):a.amount,n.style.setProperty("--panel",t.matches?"0%":(a.amount-1)*101+"%")}return{open:s,draw:r}}var XM={chair:6,breath:5,wash:5,send:5,pose:9,resin:5,fan:9,dip:5,test:8,cert:5,mark:5,box:5,light:9,price:18,certificate:10,mount:5,answer:9,oath:6,gear:12,fitting:30},qM=["mount","","answer","oath","gear"];function ed(i){if(i.boarding||i.returning||i.time>=926)return"";if(i.time<46)return i.near?"chair":"";if(i.chamber)return Ns(i.chamber)?qM[i.chamber.step]:"";let e=i.waiting?.[1];return e==="price"&&i.cancelled?"":e||""}var Th=class{constructor(){this.reset()}reset(){this.key="",this.left=this.total=0,this.active=!1}update(e,t){return e?(e!==this.key&&(this.key=e,this.active=!1,this.left=this.total=XM[e]),this.left=Math.max(0,this.left-t),this.active=this.left===0):(this.reset(),!1)}correct(e){let t=e.chamber;switch(this.key){case"answer":return Bi[t.matched][2];case"gear":return t.choice;case"fan":(e.fan<60||e.fan>75)&&(e.fan=65);break}}};var YM=[["\u88C5\u5907",[["visor","\u6D17\u8111\u76EE\u955C","M2 7q10-3 20 0v6q-1 5-6 3l-4-2-4 2q-5 2-6-3z M6 10h6m2 0h4"],["collar","\u6807\u8BC6\u9879\u5708","M3 6q9 4 18 0v6q-9 4-18 0z M12 14v2 M9 18a3 3 0 1 0 6 0a3 3 0 1 0-6 0"]]],["\u8033\u9970",[["ears","\u62DF\u771F\u732B\u8033","M3 19 4 4l6 6h4l6-6 1 15 M7 14l-1-4 3 3m6 0 3-3-1 4","cat"],["ears","\u72AC\u8033","M8 8q4-3 8 0M9 6Q6 2 3 10t2 10q3-1 4-14zm6 0q3-4 6 4t-2 10q-3-1-4-14z","dog"],["ears","\u72D0\u8033","M4 19Q0 12 3 2l8 10h2l8-10q3 10-1 17M7 16l-2-6m12 6 2-6","fox"],["ears","\u9713\u8679\u732B\u8033","M2 20 4 4l6 7h4l6-7 2 16M11 14l-2 4h4l-1 4 4-6h-4l2-2","neon"]]],["\u5C3E\u9970",[["tail","\u732B\u5C3E\u5DF4","M4 18Q18 22 16 10Q14 1 20 3M4 21Q22 25 19 10L19 7Q22 7 20 3","cat"],["tail","\u72D7\u5C3E\u5DF4","M3 17q6 1 8-8t9-5q5 7-2 10-4 0-2-5Q12 23 3 20Z","dog"],["tail","\u72D0\u72F8\u5C3E\u5DF4","M3 20Q2 9 11 8Q19 7 21 2Q23 19 3 20ZM13 8l-2 4 4-1-1 4 4-1","fox"]]]];function z0(i,e,t){let n=[],s=(c,[l,,,h])=>l==="visor"?!!c.keepVisor:h?c.kit[l]===h:!!c.kit[l];function r(c){let l=e();if(l.waiting?.[1]!=="fitting")return;let[h,,,u]=c;h==="visor"?l.keepVisor=!l.keepVisor:h==="detail"?l.kitClose=!l.kitClose:h==="reset"?(l.keepVisor=!1,l.kitClose=!1,l.kit={collar:!1,ears:"",tail:""}):l.kit[h]=u?s(l,c)?"":u:!l.kit[h],h==="tail"?l.kitClose=!1:(h==="collar"||h==="ears"||h==="visor")&&(l.kitClose=!0),t(),o(l)}function o(c){i("detail").textContent=c.kitClose?"\u5168\u8EAB":"\u8FD1\u770B";for(let[l,h]of n)l.setAttribute("aria-pressed",String(s(c,h)))}for(let[c,l]of YM){let h=document.createElement("div");h.dataset.group=c;for(let u of l){let[f,d,m,x]=u,g=document.createElement("button");g.dataset.part=f+(x||""),g.title=d+" ("+(n.length+1)+")",g.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+m+'"/></svg><span>'+d+"</span>",g.onclick=()=>{g.blur(),r(u)},n.push([g,u]),h.append(g)}i("kitOptions").append(h)}i("detail").onclick=()=>{i("detail").blur(),r(["detail"])},i("removeAll").onclick=()=>{i("removeAll").blur(),r(["reset"])};let a;return{draw(c){c&&(i("fitting").hidden||a!==e())&&o(a=e()),c||(a=null),i("fitting").hidden=!c},key(c){let l=/^Digit([1-9])$/.exec(c);if(l)r(n[+l[1]-1][1]);else if(c==="KeyQ")r(["detail"]);else if(c==="Digit0")r(["reset"]);else return!1;return!0}}}function V0(i,e,t){let n=i.querySelector("#voiceToggle"),s=i.querySelector("#voiceList"),r=n.querySelector("span"),o=n.querySelector("small"),a=Object.keys(e.bank.actions).filter(x=>/^doll\d+$/.test(x)).sort(),c=String(a.length).padStart(2,"0");o.textContent=c;let l=()=>a.includes(e.line)&&!e.speech.paused&&!e.speech.ended?e.line:"";function h(x){s.hidden=!x,n.setAttribute("aria-expanded",String(x))}function u(x){if(e.pref.mute||!Number(e.pref.voiceVolume)){t("\u8BF7\u5148\u5F00\u542F\u914D\u97F3\u97F3\u91CF",2.5),r.textContent="\u914D\u97F3\u5DF2\u9759\u97F3";return}x===l()?(e.speech.pause(),e.line=""):(e.cue(x),i.clientWidth>i.parentElement.clientWidth*.55&&h(!1))}let f=a.map((x,g)=>{let p=document.createElement("button");p.type="button",p.dataset.line=x;let v=e.bank.actions[x];return p.innerHTML='<small></small><span></span><i aria-hidden="true"></i>',p.firstChild.textContent=String(g+1).padStart(2,"0"),p.children[1].textContent=v,p.setAttribute("aria-pressed","false"),p.onclick=()=>u(x),s.append(p),p});n.onclick=()=>h(s.hidden);let d="";function m(x){let g=x.time>=911&&x.time<926&&!x.returning;if(i.hidden=!g,!g){s.hidden||h(!1);return}let p=l();!e.pref.mute&&Number(e.pref.voiceVolume)&&r.textContent!=="\u4EBA\u5076\u8BED\u97F3"&&(r.textContent="\u4EBA\u5076\u8BED\u97F3"),p!==d&&(f.forEach((v,y)=>v.setAttribute("aria-pressed",String(a[y]===p))),o.textContent=p?String(a.indexOf(p)+1).padStart(2,"0")+" / "+c:c,i.classList.toggle("speaking",!!p),d=p),p&&i.style.setProperty("--progress",Math.min(100,100*e.speech.currentTime/e.bank.voices[p].duration)+"%")}return{update:m,current:l,get open(){return!i.hidden&&!s.hidden},get busy(){return this.open||!!l()},close(){h(!1)},key(x){if(!this.open)return!1;if(x==="Escape")return h(!1),n.focus(),!0;let g=a[Number(x.match(/^Digit([1-5])$/)?.[1])-1];return g?(u(g),!0):!1}}}function H0(i,e){let t=i.closest(".panel"),n=null;function s(o){if(!e()||o.touches.length!==1)return;o.preventDefault();let a=o.touches[0];n={x:a.clientX,y:a.clientY,id:a.identifier,top:t.scrollTop,axis:"",initial:i.value}}function r(o){if(!n)return;let a=Array.from(o.changedTouches).find(h=>h.identifier===n.id);if(!a||!e())return;o.preventDefault();let c=a.clientY-n.y,l=n.x-a.clientX;if(!n.axis&&Math.hypot(c,l)>5&&(n.axis=Math.abs(c)>Math.abs(l)?"adjust":"scroll"),n.axis==="scroll")t.scrollTop=n.top-l;else if(n.axis==="adjust"||o.type==="touchend"){let h=i.getBoundingClientRect(),u=Math.max(0,Math.min(1,(a.clientY-h.top-8)/Math.max(1,h.height-16))),f=i.value;i.value=Number(i.min)+(Number(i.max)-Number(i.min))*u,i.value!==f&&i.dispatchEvent(new Event("input",{bubbles:!0}))}o.type==="touchend"&&(i.value!==n.initial&&i.dispatchEvent(new Event("change",{bubbles:!0})),n=null)}i.addEventListener("touchstart",s,{passive:!1}),i.addEventListener("touchmove",r,{passive:!1}),i.addEventListener("touchend",r,{passive:!1}),i.addEventListener("touchcancel",()=>{n=null})}var be=i=>document.getElementById(i),ft=(i,e)=>{be(i).hidden=!e},Nn=(i,e)=>{be(i).textContent!==e&&(be(i).textContent=e)},zi=window.ASSETS,Ja=zi.script,Ah=i=>{try{return JSON.parse(localStorage.getItem("dlf-v3-"+i))}catch{return null}},Ih=(i,e)=>{try{localStorage.setItem("dlf-v3-"+i,JSON.stringify(e))}catch{}},$t={track:"tts",captions:!0,autoplay:!0,captionSize:"normal",voiceVolume:85,effectVolume:66,sensitivity:50,mute:!1,...Ah("options")},Pr=!!be("camera")&&!document.querySelector('meta[name="doll-line-version"]'),Xe=new Sh(zi,$t),ds=B0(be("subtitle"),zi,Xe,$t),J0=k0(be("effect"),be("shutter")),jt=new Th,sd=z0(be,()=>D,()=>{jt.reset(),Xe.play("latch",.43),nn()}),dd=E0(zi,be,ft,Nn),ps=V0(be("dollVoices"),Xe,bn),j0=i=>ah(i<46?1:i<Mn?2:hs(i)+2),ms=matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>0,Cr=!1,rd=!1;function td(){let i=innerHeight>innerWidth;Cr=i&&rd;let e=Cr?innerHeight:innerWidth,t=Cr?innerWidth:innerHeight;document.body.classList.toggle("rotated",Cr),document.body.classList.toggle("wide",e>t&&(t<550||ms&&t<820)),document.body.classList.toggle("touch",ms),ft("rotate",i&&(ms||innerWidth<760)),be("rotate").title=Cr?"\u5207\u56DE\u7AD6\u5C4F":"\u5207\u6362\u6A2A\u5C4F",be("rotate").setAttribute("aria-label",be("rotate").title),Ph()}function G0(i,e){return Cr?[e,-i]:[i,e]}var D=new Ga,qn,vt="loading",An=1,od=performance.now(),ad="menu",Bs="",Kn=!1,li=0,Si="",Ti=-1,cd=0,ld=0,ci=0,ze={third:!1,yaw:0,pitch:0,zoom:1,spin:0,rotating:!1,headYaw:0,headPitch:0,inspect:0,focus:0},Yn=new Set,ai={x:0,y:0,pointer:null},nd=[1,1.5,2,3],KM=[[46.25,"press"],[48.2,"mist"],[51,"mist"],[57,"mist"],[61,"mist"],[69,"mist"],[72.25,"press"],[77.9,"latch"],[167,"press"],[178,"latch"],[189,"water"],[202,"water"],[234,"water"],[258,"press"],[295,"latch"],[316,"seal"],[328,"laser"],[339,"laser"],[351,"latch"],[377,"mist"],[417,"seal"],[428,"mist"],[436,"mist"],[449,"button"],[495,"fan"],[512,"fan"],[527,"button"],[555,"press"],[561,"water"],[566,"water"],[574,"water"],[591,"seal"],[621,"press"],[636,"button"],[656,"laser"],[662,"laser"],[668,"button"],[680,"pack"],[723,"seal"],[729,"press"],[735,"latch"],[738,"pack"],[742,"seal"],[751,"press"],[762,"latch"],[768,"button"],[797,"latch"],[819,"press"],[899,"button"],[911,"seal"]];function bn(i,e=2.5){li=D.real+e,Nn("hint",i)}function Vi(i=!1){i=Pr&&i,Object.assign(ze,{third:i,yaw:0,pitch:0,spin:0,zoom:1,rotating:!1,headYaw:0,headPitch:0,focus:0,centering:!1}),ja(0),ft("focus",!i),Pr&&(be("camera").style.color=i?"#ff9db9":"",be("camera").title=i?"\u5207\u6362\u5230\u7B2C\u4E00\u4EBA\u79F0 (V)":"\u5207\u6362\u5230\u7B2C\u4E09\u4EBA\u79F0 (V)")}function ja(i){ze.inspect=os(i),be("focus").setAttribute("aria-pressed",String(ze.inspect>0)),be("focus").title=(ze.inspect?"\u6062\u590D\u89C6\u91CE (Q)":"\u8FD1\u770B (Q)")+" \xB7 \u957F\u6309\u56DE\u6B63",be("focus").setAttribute("aria-label",ze.inspect?"\u6062\u590D\u89C6\u91CE":"\u8FD1\u770B")}function W0(){!ze.third&&vt==="playing"&&ja(ze.inspect?0:1)}function Uo(){ze.yaw=0,ze.pitch=0,ja(0),ze.centering=!0}function Eh(i=640){J0.open(i)}function X0(){if(!Pr||D.boarding||D.waiting?.[1]==="fitting"||dn(D.chamber))return;let i=Mh(D,ze);Vi(!ze.third),ze.third&&D.time<46&&(ze.yaw=i),bn(ze.third?"\u7B2C\u4E09\u4EBA\u79F0 \xB7 \u62D6\u52A8\u73AF\u7ED5\u89D2\u8272":"\u7B2C\u4E00\u4EBA\u79F0 \xB7 \u62D6\u52A8\u8F6C\u5934\uFF0C\u70B9\u653E\u5927\u955C\u8FD1\u770B")}function nn(){let{time:i,gate:e,x:t,z:n,angle:s,pose:r,fan:o,lift:a,spin:c,returning:l}=D;Ih("save",{time:i,gate:e,x:t,z:n,angle:s,pose:r,fan:o,lift:a,spin:c,returning:l,cancelled:!!D.cancelled,chamber:D.chamber,imprint:D.imprint,third:ze.third,cameraVersion:3,lineVersion:4,kit:D.kit,kitClose:!!D.kitClose,keepVisor:!!D.keepVisor,boarding:D.boarding,phase:D.phase,real:D.boarding?D.real:void 0,markHold:D.waiting?.[1]==="mark"?D.hold:0})}function Ph(){Yn.clear(),Kn=!1,D.laserOn=!1,ai.x=ai.y=0,ai.pointer=null,D.waiting?.[1]!=="mark"&&(D.hold=0),Xe.marking(!1),be("stick").firstChild.style.transform=""}function gs(i){Ph(),vt=i,document.body.dataset.mode=i,ft("modal",i==="modal"),ft("glassTag",!1),i!=="playing"?(Xe.stop(),i==="menu"&&JM()):(Xe.start(),od=performance.now())}function Rh(){Xe.reset(),gs("menu"),Vi(),dd(null);let i=Ah("save");ft("resume",!!i),i&&(be("resume").lastChild.textContent=i.chamber?"\u6D17\u8111\u5BA4":Ro(i.time)),be("close").hidden=!1}function ki(i,e=vt){ad=e,Bs=i;for(let t of document.querySelectorAll(".panel>section"))t.hidden=t.id!==i;be("close").hidden=i==="ending",i==="pauseMenu"&&(nn(),Nn("pausedAt",j0(D.time)+"  /  "+(D.chamber?Zf(D.chamber):D.time>=Ar&&D.time<180?"\u955C\u4E2D\u82CF\u9192":Eo[hs(D.time)][1])+"\u3000\xB7\u3000"+Ro(D.time))),gs("modal"),document.querySelector(".panel").scrollTop=0}function id(){if(Bs==="certificate"){gs("playing");return}Bs==="ending"||ad==="menu"?Rh():ad==="pause"?ki("pauseMenu","playing"):(gs("playing"),Xe.resumeLine())}function Ir(i,e=null){jt.reset(),ps.close(),i=Gf(i),D=new Ga(i),e&&Object.assign(D,e,{time:i,gate:D.gate}),D.chamber?(D.chamber=S0(D.chamber),i=D.time=Mn+D.chamber.sec,D.gate=2):i>=46&&i<Ar&&e?.imprint&&e.cameraVersion<3?(D.time=i=Ar,D.gate=2):i>=Mn&&i<Ar&&(D.chamber=Do(i-Mn)),Xe.reset(),An=1,Nn("speed","1\xD7"),Vi(e?.cameraVersion>=2&&!!e.third),Si="",Ti=-1,cd=0,ci=0,ld=0,gs("playing"),D.waiting?.[1]==="mark"&&(D.hold=Math.min(vn[Va][4],Math.max(0,e?.markHold||0))),Eh(),be("action").hidden=!0,ft("subtitle",!1),i<46?bn(ms?"\u6447\u6746\u79FB\u52A8 \xB7 \u62D6\u52A8\u8F6C\u5411":"WASD \u79FB\u52A8\u3000\xB7\u3000\u62D6\u52A8\u73AF\u987E\u3000\xB7\u3000\u9760\u8FD1\u7A7A\u4F4D\u6309 E",5):li=0,D.chamber?(wr(D.chamber,Xe),fd(),pd()):D.boarding?$f(D,ze,0):i<46?Xe.cue("chair"):ud(i-.05,i),nn()}function hd(i=0,e=!1){Ir(Mn+i,{chamber:Do(i),third:e,cameraVersion:3})}function $0(i=0){Xe.reset(),Ti=-1,ci=0,li=0,D.time=Mn+i,D.chamber=Do(i),D.hold=0,Kn=!1,wr(D.chamber,Xe),ze.third||Uo(),nn()}function Q0(i=!1){D.imprint=D.chamber.written,D.keepVisor=!!D.chamber.keepVisor,D.chamber=null,D.hold=0,Kn=!1,li=0,D.time=Ar,Si="",Ti=-1,ci=0,Xe.reset(),i&&(Vi(ze.third),Eh(530)),nn()}function wh(i){jt.reset(),D.chamber?T0(D.chamber,i):D.adjust(i)}function bi(i){if(vt!=="playing"||D.boarding)return;if(jt.reset(),D.chamber){let n=D.chamber;if(!Ns(n))return;w0(n,Xe,i,An)&&(D.time=Mn+n.sec,li=0,D.hold=0,Kn=!1,(n.mode==="fit"||n.mode==="exit")&&Uo(),n.step===5&&(D.keepVisor=n.keepVisor,bn(n.keepVisor?"\u5DF2\u4FDD\u7559\u76EE\u955C":"\u6B63\u5728\u5378\u4E0B\u76EE\u955C",1.7)),tg(n),pd()),nn();return}if(D.returning){D.cancel(),D.cancelled=!0,D.pulse=0,Si="price",Xe.play("latch"),Xe.cue("cancel"),bn("\u5DF2\u53D6\u6D88\u56DE\u6536"),nn();return}if(D.time<46&&!D.near){bn("\u5F80\u524D\u8D70\uFF0C\u8FDB\u5165\u4E2D\u95F4\u4EAE\u706F\u7684 02 \u53F7\u9694\u95F4");return}let e=D.time<46?vn[0]:D.waiting;if(!e){bn("\u8BBE\u5907\u8FD0\u884C\u4E2D\u3000\xB7\u3000G \u524D\u5F80\u4E0B\u4E2A\u64CD\u4F5C",1.5);return}let t=e[1];if(e[4]&&D.hold<e[4]){Kn=!0;return}if(t==="test"&&Math.abs(D.cursor-.5)>.14){Xe.play("button",.46,.67),bn("\u6307\u9488\u672A\u5BF9\u51C6\uFF0C\u8FDB\u5165\u7EA2\u6846\u65F6\u91CD\u8BD5",1.25);return}if(t==="fan"&&(D.fan<60||D.fan>75)){bn("\u5C06\u98CE\u91CF\u8C03\u5230 60% \u81F3 75%",2.1);return}t==="cert"?(Nn("poseName",lh[D.pose]),ft("imprint",!!D.imprint),ki("certificate","playing")):Ch()}function Ch(){jt.reset(),Kn=!1;let i=vn[D.gate][1];if(i==="chair"){Ph(),D.boarding=P0(D,ze),Xe.reset(),Xe.play("button",.52),li=0,ja(0),nn();return}D.accept(),Si="",Xe.reset(),ci=0,Ti=-1,Xe.play({wash:"water",resin:"mist",fan:"fan",test:"laser",price:"button",box:"pack",light:"latch"}[i]||"latch",.5),i==="price"?(Xe.cue("return"),li=0):i==="pose"?bn("\u5DF2\u56FA\u5B9A\u3000\xB7\u3000"+lh[D.pose]):i==="light"?(Vi(ze.third),bn("\u6B63\u5728\u79FB\u9001\u81F3\u5C55\u5385")):i==="resin"?bn("\u6811\u8102\u55B7\u6D82\u4E2D"):i==="mark"?(D.laserOn=!1,Xe.cue("marked",Math.min(1.4,An)),ci=707,bn("DLF\u20139574\u3000\u523B\u5370\u5B8C\u6210",2.3)):li=0,nn()}function q0(){if(vt!=="playing"||D.boarding)return;if(D.chamber?.step===4){if(Ds(D.chamber))return;D.chamber=Do(64),Xe.reset(),jt.reset(),D.time=Mn+64,nn();return}if(D.chamber){Q0(!0);return}if(D.returning){D.time=926;return}if(D.time<46){bn("\u5148\u8D70\u5230 02 \u53F7\u5EA7\u6905\u524D\u5165\u5EA7");return}if(D.waiting){bn("\u8BF7\u5148\u5B8C\u6210\u5F53\u524D\u64CD\u4F5C");return}if(D.time<Mn&&D.gate===2){$0(6),Eh(410);return}let i=vn[D.gate];i&&(Xe.reset(),Ti=-1,ci=0,Si="",D.time=i[0],D.pulse=0,Vi(ze.third),li=0,Eh(420),nn())}function Y0(){An=nd[(nd.indexOf(An)+1)%nd.length],Nn("speed",An+"\xD7"),bn("\u6D41\u7A0B\u901F\u5EA6\u3000"+An+"\xD7")}function K0(){$t.mute=!$t.mute,Ih("options",$t),Xe.level(),eg(),!$t.mute&&vt==="playing"&&Xe.start()}function eg(){be("audio").firstChild.firstChild.setAttribute("href",$t.mute?"#soundOff":"#soundOn"),be("audio").title=$t.mute?"\u6253\u5F00\u58F0\u97F3 (M)":"\u9759\u97F3 (M)"}function ud(i,e){let t=Ja.findLastIndex(r=>r[0]<=e),n=Ja[t];if(n&&n[0]>i){let r=String(n[0]),o=zi.voices[r],a=vn[D.gate]?.[0]??927;Ti=t;let c=Ja[t+1]?.[0]??926;if($t.track==="tts"&&o){let l=Math.max(.1,Math.min(c,a)-n[0]-.09),h=Math.min(An===1?1.06:1.25,Math.max(1,o.duration/l)*Math.pow(An,.54));Xe.cue(r,h),ci=Math.min(c,a)}}let s=KM.find(r=>r[0]>i&&r[0]<=e);s&&Xe.play(s[1],.49),e>=174.3&&i<174.3&&D.imprint&&(Xe.cue("v13",Math.min(1.45,An)),Ti=-1,ci=179)}function Z0(i){if(!$t.autoplay||Kn||D.time>=911&&ps.busy)return jt.reset(),!1;if(!jt.update(ed(D),i))return!1;if(D.waiting?.[4])return!0;if(jt.key==="test"&&Math.abs(D.cursor-.5)>.14)return!1;let t=jt.correct(D);return bi(t),!1}function pd(){let i=be("countdown"),e=vt==="modal"&&Bs==="certificate",t=vt==="playing"&&dn(D.chamber);if(i.hidden=!($t.autoplay&&jt.key&&(e||vt==="playing"&&ed(D)===jt.key)),i.hidden)return;let n=e?be(Bs).querySelector(".done"):t?be("visorPanel"):jt.key==="fitting"?be("fitDone"):be("action");i.parentNode!==n&&n.append(i);let s=Math.ceil(jt.left),r=t?Ds(D.chamber)?"\u9009\u62E9":D.chamber.mode==="confirm"?"\u590D\u8FF0":"\u7B54\u9898":"\u6267\u884C",o=jt.active?"\u81EA\u52A8\u6267\u884C\u4E2D":e||jt.key==="fitting"?s+" \u79D2":s+" \u79D2\u540E\u81EA\u52A8"+r;o!==i.lastChild.textContent&&(i.lastChild.textContent=o),i.style.setProperty("--left",jt.left/jt.total*360+"deg")}function ZM(i,e){if(D.boarding){let l=D.boarding.sec,h=Math.floor(D.phase/Math.PI),u=$f(D,ze,i);h!==Math.floor(D.phase/Math.PI)&&D.walk>.2&&Xe.play(h%2?"step":"step2",.32),l<2.92&&D.boarding.sec>=2.92&&Xe.play("latch",.49),l<3.2&&D.boarding.sec>=3.2&&Xe.play("seal",.33),u&&(D.boarding=null,D.time=46,D.gate=1,D.pulse=0,D.x=D.z=0,D.angle=Math.PI,Si="",Ti=-1,ci=0,Vi(ze.third),ud(45.95,46),Xe.sync(46,An,!1),nn());return}if(D0(ze,i),Xe.face(ze.third||D.chamber?0:D.time<46?Mh(D,ze):ze.headYaw),D.chamber){let l=D.chamber,h=l.node,u=l.retry;if(Jf(l,Oi(l)?e:i,An,Xe),D.time=Mn+l.sec,l.sec>=74){Q0();return}(h!==l.node||u!==l.retry)&&nn(),Z0(e),D.real+=i,Xe.sync(D.time,1,!0,l.sec);return}let t=D.time,n=Number(Yn.has("KeyD")||Yn.has("ArrowRight"))-Number(Yn.has("KeyA")||Yn.has("ArrowLeft"))+ai.x,s=Number(Yn.has("KeyS")||Yn.has("ArrowDown"))-Number(Yn.has("KeyW")||Yn.has("ArrowUp"))+ai.y;if(t<46){N0(D,ze,n,s,i,Yn.has("ShiftLeft")||Yn.has("ShiftRight"));let l=Math.floor(D.phase/Math.PI);if(l!==cd){let h=l%2;D.walk>.18&&Xe.play(h?"step":"step2",(.37+.14*D.jog)*D.walk,1+.04*D.jog+Math.random()*.052,h?-.12:.12),cd=l}}else t>=902&&t<911&&(D.spin=Math.max(-.58,Math.min(.58,D.spin+n*i*1.1)),D.lift=Math.max(-.13,Math.min(.3,D.lift-s*i*.25)));let r=$t.track==="tts"&&!$t.mute&&!Xe.speech.paused&&!Xe.speech.ended,o=ci&&t+i*An>=ci&&t<ci&&r;if(D.advance(i,o?0:An),t<Mn&&D.time>=Mn){$0();return}if(hs(t)!==hs(D.time)&&(ze.third||D.time<267||D.time>=902?Vi(ze.third):Uo(),nn()),Math.floor(t/5)!==Math.floor(D.time/5)&&nn(),D.time>=926){Ih("save",null),ki("ending","menu");return}ud(t,D.time);let a=D.waiting;a&&a[1]!==Si&&(Si=a[1],ps.current()||Xe.cue(Si),nn(),Si==="fitting"&&Vi(ze.third),!ze.third&&["pose","test","light","price"].includes(Si)&&Uo());let c=Z0(e);if(!(vt!=="playing"||D.boarding)){if(a?.[4]){let l=a[1]==="mark",h=D.hold,u=Kn||c;D.hold=u?D.hold+i:l?D.hold:Math.max(0,D.hold-i*2),l&&(D.laserOn=u,Xe.marking(u,D.hold/a[4]),Math.floor(2*D.hold)!==Math.floor(2*h)&&nn()),D.hold>=a[4]&&bi()}if(t>=55&&t<55.1&&Xe.inhale(D.time===55?Er(55,D.hold):0),Xe.sync(D.time,An,!!D.waiting||D.returning),(t>=191&&t<236||t>=495&&t<531||t>=429&&t<443||t>=560&&t<579||t>=769&&t<797)&&ld<D.real){let l=t<250||t>=560&&t<590?"water":t<460?"mist":t<550?"fan":"button";Xe.play(l,l==="button"?.085:.207,t>490&&t<550?.67+D.fan/133:.91),ld=D.real+(l==="water"?3.91:l==="button"?1.61:2.43)}}}function JM(){be("effect").style.background="",ft("words",!1),ft("breathing",!1),ft("glassTag",!1)}function tg(i){let e=Ns(i),t=dn(i),n=Oi(i);ng(D.time),be("hud").setAttribute("aria-label",Zf(i)),be("time").firstChild.textContent=Ro(D.time),be("time").lastChild.textContent="CV\u3000/\u3000"+Math.round(i.sec/74*100)+"%",ft("time",!t),ft("speed",!n),ft("reticle",!1),ft("stick",!1),ft("action",!!e&&!t),ft("picker",!1),ft("meter",!1),ft("skip",!n&&!Ds(i)),be("skip").firstChild.textContent="\u8DF3\u8FC7\u76EE\u955C",ft("hint",!t&&D.real<li),be("hud").className="playing chamber"+(e&&!t?" busy":"")+(t?" linked":"")+(n?" locking":"");let s=Lo(i.sec,i.keepVisor);ft("optics",t||!ze.third&&s>.68),be("optics").style.opacity=z(s,.68,.9),dd(i,$t.captions),e&&!t&&(Nn("instruction",e[2]),Nn("useText",e[1]),be("use").style.setProperty("--amount","0%")),ds(i.mode==="question"||i.mode==="speak"?"":i.voice,i.age);let r=i.mode==="confirm"||i.mode==="speak";D.reflectedLine=$t.captions?r?zi.actions["cvOath"+(i.slot+1)]:i.mode==="question"||i.mode==="answer"?zi.actions["cvQ"+(i.slot+1)]:be("line").textContent:"",be("optics").dataset.phase=i.mode,be("subtitle").style.setProperty("--spoken",Math.min(1,i.age/Math.max(.01,i.span)))}function ng(i){let e=i<180?_h(i):0,t=z(i,118,124)*(1-z(i,140,145)),n=z(i,194,206)*(1-z(i,228,250)),s=(u,f,d,m)=>z(i,u,f)*(1-z(i,d,m)),r=Math.max(z(i,924.8,926),s(788,817,883,899)*.31),o=Math.max(e*.118,t*.16,n*.16),a=(ze.third?0:1)*s(562,567,571,576),c=s(326,331,351,354)*.14+s(493,501,528,534)*.17+s(655,658,667,671)*.13,l=i<470?"84,175,255":i<548?"249,156,55":"255,55,102";be("effect").style.background="linear-gradient(rgba(0,0,5,"+r+"),rgba(0,0,5,"+r+")),radial-gradient(ellipse at center,rgba(104,21,131,"+o+"),rgba(160,25,123,"+Math.min(.77,o*1.8)+")),radial-gradient(ellipse,transparent 43%,rgba("+l+","+c+")),linear-gradient(0deg,rgba(6,9,17,"+a*.86+"),rgba(13,29,47,"+a*.31+"))",J0.draw(i);let h=Er(i,D.hold);ft("breathing",h>0),h&&(be("breathing").style.opacity=h*(ze.third?.4:1),be("breathing").style.setProperty("--breath",h)),ft("glassTag",i>750&&i<901&&!ze.third&&ze.focus>.25),be("glassTag").style.opacity=.83*ze.focus}function fd(){ps.update(D);let i=D.waiting?.[1]==="fitting";sd.draw(i);let e=D.boarding?Ka(D.boarding).join:0;if(ft("seatScan",e>0&&e<1),e&&(be("seatScan").style.top=e*100+"%"),Pr&&ft("camera",!i&&!D.boarding&&!dn(D.chamber)),ft("focus",!i&&!ze.third&&!D.boarding&&!dn(D.chamber)),D.chamber){tg(D.chamber);return}dd(null),ft("time",!0),ft("speed",!0),ft("optics",!!D.keepVisor&&!ze.third),D.keepVisor&&(be("optics").style.opacity=i?.23:.4),be("skip").firstChild.textContent="\u4E0B\u4E2A\u64CD\u4F5C";let t=D.time,n=hs(t),s=Eo[n],r=t<46?D.near&&!D.boarding?vn[0]:null:D.returning?vn.at(-1):D.waiting,o=t>=Ar&&t<180;if(be("hud").setAttribute("aria-label",o?t>=166?"\u6392\u6C14\u79FB\u9001":D.imprint?"\u955C\u4E2D\u82CF\u9192":"\u5F15\u5BFC\u7ED3\u675F":n===1&&t<55?"\u91CA\u653E\u6C14\u4F53":s[1]),be("time").firstChild.textContent=Ro(t),be("time").lastChild.textContent=D.readout,ft("stick",ms&&!D.boarding&&(t<46||t>=902&&t<911)),ft("action",!!r&&!i),ft("time",!i),ft("skip",t>=46&&!D.waiting&&!D.returning),ft("reticle",!ze.third&&!r&&ze.inspect===0&&t<46&&!D.boarding),D.boarding?(be("hud").setAttribute("aria-label",D.boarding.sec<2.88?"\u6B63\u5728\u5165\u5EA7":"\u542F\u52A8\u8BBE\u5907"),be("time").lastChild.textContent="02  /  \u5DF2\u8FDE\u63A5"):D.real>li&&t<46&&!D.near&&Nn("hint","\u8D70\u5411\u4E2D\u95F4\u7684 02 \u53F7\u7A7A\u4F4D"),ft("hint",!D.boarding&&(D.real<li||t<46&&!D.near)),be("hud").className="playing"+(i?" fitting":r?" busy":"")+(t>=911?" showroom":""),r){let a=r[1],c=a==="pose"||a==="fan",l=a==="test"||a==="fan";Nn("instruction",D.returning?"\u5373\u5C06\u56DE\u6536\u3000\xB7\u3000"+Math.ceil(926-t)+" \u79D2":a==="chair"?"02\u3000/\u3000\u7A7A\u4F4D":ms&&a==="light"?"\u6447\u6746\u8C03\u8282\u65B9\u5411\u4E0E\u9AD8\u5EA6":ms&&a==="pose"?"\u7528 \u2212 / \uFF0B \u5207\u6362\u59FF\u52BF":r[2]===r[3]?"":r[3]),Nn("useText",D.returning?"\u53D6\u6D88\u56DE\u6536":r[2]),be("use").style.setProperty("--amount",(r[4]?D.hold/r[4]:D.returning?(t-920)/6:0)*100+"%"),ft("picker",c),ft("meter",l),(c||l)&&be("hud").classList.add("adjust"),c&&Nn("value",a==="pose"?lh[D.pose]:D.fan+" %"),l&&(be("meter").className=a==="test"?"scan":"",be("meter").lastChild.style.left=100*(a==="test"?D.cursor:D.fan/100)+"%")}ps.current()?ds(ps.current(),Xe.speech.currentTime):D.returning?ds("return",t-920):r&&r[1]!=="chair"?ds(r[1]==="price"&&Xe.line==="cancel"?"cancel":r[1],D.pulse):t>700&&t<707?ds("marked",t-700):t<46?ds(D.boarding?"":"chair",D.real):t>=174.3&&t<180&&D.imprint?ds("v13",t-174.3):Ti>=0?ds(String(Ja[Ti][0]),t-Ja[Ti][0]):ds("",0),ng(t)}function ig(i,e){vt==="playing"?(ZM(i,e),vt==="playing"&&fd()):vt==="modal"&&$t.autoplay&&Bs==="certificate"?jt.update(Bs,e)&&(gs("playing"),Ch(),fd()):vt==="menu"&&(D.real+=i),pd()}function sg(i){let e=document.hidden?0:Math.max(0,Math.min(.5,(i-od)*.001)),t=Math.min(.12,e);od=i,ig(t,e),(vt==="menu"||vt==="playing")&&qn.draw(D,vt,ze,t),requestAnimationFrame(sg)}function jM(){let i=(o,a)=>be(o).onclick=()=>{document.activeElement.blur(),a()};td(),addEventListener("resize",td),i("rotate",()=>{rd=!rd,td()}),ft("full",document.fullscreenEnabled),i("start",()=>Ir(26)),i("again",()=>Ir(26)),i("resume",()=>{let o=Ah("save");o&&Ir(o.time,o)}),i("pick",()=>ki("chapters","menu")),i("prefs",()=>ki("options","menu")),i("close",id),i("goOn",id),i("pauseButton",()=>ki("pauseMenu"));let e=(o,a)=>Ir(o,{imprint:o>=180&&!!(a?.imprint||a?.chamber?.written),keepVisor:o>=180&&!!a?.keepVisor,...o>=707&&a?.kit?{kit:{...a.kit}}:{},pose:o>326?a?.pose??0:0,cameraVersion:3});i("home",Rh),i("finish",Rh),i("gallery",()=>e(912,D)),i("settings",()=>ki("options","pause")),i("selectFromPause",()=>ki("chapters","pause")),i("replay",()=>D.time>=Mn&&D.time<180?hd():e(Eo[hs(D.time)][0],D));let t=null;be("focus").onpointerdown=o=>{t=o.timeStamp},be("focus").oncontextmenu=o=>o.preventDefault(),be("focus").onpointercancel=()=>{t=null},be("focus").onpointerup=o=>{t!==null&&o.timeStamp-t>=430&&(Uo(),t=null)},be("focus").onclick=o=>{be("focus").blur(),(!o.detail||t!==null)&&W0(),t=null},Pr&&i("camera",X0),i("speed",Y0),i("skip",q0),i("audio",K0),i("full",()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>{})});for(let o of document.querySelectorAll(".done"))o.onclick=()=>{gs("playing"),Ch()};for(let[o,[a,c]]of Eo.entries()){let l=document.createElement("button");if(l.innerHTML="<i>"+j0(a)+"</i>"+c+"<span>"+Ro(a)+"</span>",l.onclick=()=>{l.blur(),e(a,Ah("save"))},be("list").append(l),o===1){let h=document.createElement("button");h.innerHTML="<i>03</i>\u76EE\u955C\u540C\u6B65<span>CyberVisor</span>",h.onclick=()=>{h.blur(),hd()},be("list").append(h)}}for(let o of["track","voiceVolume","effectVolume","captions","autoplay","captionSize","sensitivity"]){let a=be(o),c=a.type==="checkbox"?"checked":"value";a[c]=$t[o],a.type==="range"&&H0(a,()=>Cr),a.oninput=()=>{$t[o]=a.type==="range"?Number(a.value):a[c],Xe.level(),Ih("options",$t),o==="track"&&Xe.reset(),o==="autoplay"&&jt.reset()}}eg(),i("less",()=>wh(-1)),i("more",()=>wh(1)),i("fitDone",()=>bi()),i("repeatLine",()=>bi());for(let[o,a]of Array.from(be("answers").children).entries())a.onclick=()=>{a.blur(),bi(o)};be("use").onpointerdown=o=>{o.preventDefault(),be("use").setPointerCapture(o.pointerId),bi()},be("use").onclick=o=>{o.detail===0&&bi()},window.addEventListener("pointerup",()=>{Kn=!1,ze.rotating=!1}),window.addEventListener("pointercancel",()=>{Kn=!1,ze.rotating=!1}),window.addEventListener("keydown",o=>{let a=o.code;if(!(o.altKey||o.ctrlKey||o.metaKey)){if(vt==="playing"){if(!o.repeat&&ps.key(a)){o.preventDefault();return}if(o.target.closest?.("#dollVoices")&&["Space","Enter"].includes(a))return}if(a==="Escape"&&!o.repeat){vt==="playing"?ki("pauseMenu"):vt==="modal"&&id();return}if(vt==="modal"){Bs==="certificate"&&["KeyE","Space","Enter"].includes(a)&&!o.repeat&&(o.preventDefault(),gs("playing"),Ch());return}if(a==="KeyM"&&!o.repeat&&K0(),vt==="menu"&&a==="Enter"){o.preventDefault(),Ir(26);return}vt==="playing"&&(["KeyE","Space","Enter","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(a)&&o.preventDefault(),!(D.boarding||o.repeat)&&(Yn.add(a),!(D.waiting?.[1]==="fitting"&&sd.key(a))&&(/^(Key[WASDQR]|Arrow)/.test(a)&&qa(D.chamber),["KeyE","Enter","Space"].includes(a)&&bi(),a==="KeyV"&&Pr&&X0(),a==="KeyQ"&&!dn(D.chamber)&&W0(),a==="KeyG"&&q0(),a==="KeyF"&&Y0(),a==="KeyR"&&!dn(D.chamber)&&(ze.third?Vi(!0):Uo()),["KeyA","ArrowLeft"].includes(a)&&wh(-1),["KeyD","ArrowRight"].includes(a)&&wh(1),dn(D.chamber)&&["Digit1","Digit2","Digit3"].includes(a)&&bi(Number(a.slice(-1))-1))))}}),window.addEventListener("keyup",o=>{Yn.delete(o.code),["Space","Enter","KeyE"].includes(o.code)&&(Kn=!1)}),window.addEventListener("blur",Ph),document.addEventListener("visibilitychange",()=>{document.hidden&&vt==="playing"&&ki("pauseMenu")}),window.addEventListener("pagehide",()=>{vt==="playing"&&nn()});let n=be("game"),s=null;n.onpointerdown=o=>{if(vt!=="playing"||D.boarding)return;if(dn(D.chamber)){qa(D.chamber);return}if(D.waiting?.[1]==="fitting"){sd.key("KeyQ");return}if(ps.open){ps.close();return}n.setPointerCapture(o.pointerId);let a=!!D.waiting?.[4];s=[o.clientX,o.clientY,0,o.pointerId,a&&!Kn],a&&bi()},n.onpointermove=o=>{if(vt!=="playing"||!s||s[3]!==o.pointerId)return;if(dn(D.chamber)){s=null,qa(D.chamber);return}let[a,c]=G0(o.clientX-s[0],o.clientY-s[1]),l=$t.sensitivity*(ms?16e-5:106e-6);if(s[4]){if(Math.hypot(a,c)<7)return;Kn=!1}ze.rotating=!0,s=[o.clientX,o.clientY,s[2]+Math.abs(a)+Math.abs(c),o.pointerId,!1],L0(ze,D.time,a*l,c*l)},n.onpointerup=o=>{s?.[2]<6&&!s[4]&&vt==="playing"&&!dn(D.chamber)&&(!ms||D.time>=46)&&bi(),s=null},n.onpointercancel=()=>{s=null},n.onwheel=o=>{if(vt==="playing"){if(dn(D.chamber)){qa(D.chamber);return}ze.third?ze.zoom=Math.max(.53,Math.min(1.21,ze.zoom+o.deltaY*.001)):ja(ze.inspect-o.deltaY*.0025)}};let r=be("stick");r.onpointerdown=o=>{ai.pointer=o.pointerId,r.setPointerCapture(o.pointerId),r.onpointermove(o)},r.onpointermove=o=>{if(o.pointerId!==ai.pointer)return;let a=r.getBoundingClientRect(),[c,l]=G0(o.clientX-a.left-a.width/2,o.clientY-a.top-a.height/2),h=Math.max(32,Math.hypot(c,l));ai.x=c/h,ai.y=l/h,r.firstChild.style.transform="translate("+c/h*27+"px,"+l/h*27+"px)"},r.onpointerup=r.onpointercancel=()=>{ai.x=ai.y=0,ai.pointer=null,r.firstChild.style.transform=""},n.addEventListener("webglcontextlost",o=>{o.preventDefault(),vt==="playing"&&nn(),gs("loading"),Nn("loadText","\u56FE\u5F62\u4E0A\u4E0B\u6587\u5DF2\u6682\u505C\uFF0C\u6B63\u5728\u6062\u590D")}),n.addEventListener("webglcontextrestored",()=>location.reload())}async function $M(){jM();for(let i of document.querySelectorAll(".portrait"))i.src=zi.portrait;qn=await O0(be("game"),zi.model,zi.visor),Rh(),location.hash==="#lab-check"&&(window.lab={start:Ir,visit:hd,run:()=>D,view:ze,mode:()=>vt,stats:()=>qn.renderer.info.render,step:Pr?ig:void 0,camera:()=>({fov:qn.cam.fov,yaw:qn.cam.rotation.y,heading:qn.hero.model.rotation.y-Math.PI,offset:qn.cam.rotation.y-qn.hero.model.rotation.y+Math.PI,eyes:qn.hero.fx.imprint.value,blink:qn.hero.fx.blink.value.toArray(),visor:qn.hero.joint.Head.getObjectByName("CyberVisor").visible,arms:[qn.hero.joint.ArmL.rotation.x,qn.hero.joint.ArmR.rotation.x]})}),requestAnimationFrame(sg)}$M().catch(i=>{Nn("loadText","\u573A\u666F\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u542F\u7528\u6D4F\u89C8\u5668\u786C\u4EF6\u52A0\u901F\u3002 "+i.message),console.error(i)});})();

}
