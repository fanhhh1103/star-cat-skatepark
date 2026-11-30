(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ac="172",_d=0,lh=1,vd=2,Rc=1,yd=2,Ai=3,$n=0,on=1,Bt=2,Di=0,ir=1,ha=2,ch=3,hh=4,Md=5,vs=100,Sd=101,Td=102,wd=103,bd=104,Ed=200,Ad=201,Rd=202,Cd=203,Al=204,Rl=205,Pd=206,Ld=207,Id=208,Dd=209,Nd=210,Ud=211,Fd=212,Od=213,Bd=214,Cl=0,Pl=1,Ll=2,hr=3,Il=4,Dl=5,Nl=6,Ul=7,Ju=0,zd=1,kd=2,Ni=0,Qu=1,ef=2,tf=3,nf=4,Gd=5,sf=6,rf=7,uh="attached",Hd="detached",of=300,ur=301,fr=302,Fl=303,Ol=304,ya=306,cn=1e3,Ji=1001,ua=1002,vn=1003,af=1004,Xr=1005,Vn=1006,ta=1007,Li=1008,Bi=1009,lf=1010,cf=1011,eo=1012,Cc=1013,ws=1014,ri=1015,fi=1016,Pc=1017,Lc=1018,dr=1020,hf=35902,uf=1021,ff=1022,Wn=1023,df=1024,pf=1025,sr=1026,pr=1027,Ic=1028,Dc=1029,mf=1030,Nc=1031,Uc=1033,na=33776,ia=33777,sa=33778,ra=33779,Bl=35840,zl=35841,kl=35842,Gl=35843,Hl=36196,Vl=37492,Wl=37496,Xl=37808,ql=37809,Yl=37810,Kl=37811,jl=37812,Zl=37813,$l=37814,Jl=37815,Ql=37816,ec=37817,tc=37818,nc=37819,ic=37820,sc=37821,oa=36492,rc=36494,oc=36495,gf=36283,ac=36284,lc=36285,cc=36286,to=2300,no=2301,Fa=2302,fh=2400,dh=2401,ph=2402,Vd=2500,Wd=0,xf=1,hc=2,Xd=3200,qd=3201,Fc=0,Yd=1,Zi="",vt="srgb",Pn="srgb-linear",fa="linear",kt="srgb",Ls=7680,mh=519,Kd=512,jd=513,Zd=514,_f=515,$d=516,Jd=517,Qd=518,ep=519,uc=35044,gh="300 es",Ii=2e3,da=2001;class Mr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}}const Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let xh=1234567;const rr=Math.PI/180,mr=180/Math.PI;function Kn(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Mn[s&255]+Mn[s>>8&255]+Mn[s>>16&255]+Mn[s>>24&255]+"-"+Mn[e&255]+Mn[e>>8&255]+"-"+Mn[e>>16&15|64]+Mn[e>>24&255]+"-"+Mn[t&63|128]+Mn[t>>8&255]+"-"+Mn[t>>16&255]+Mn[t>>24&255]+Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]).toLowerCase()}function gt(s,e,t){return Math.max(e,Math.min(t,s))}function Oc(s,e){return(s%e+e)%e}function tp(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function np(s,e,t){return s!==e?(t-s)/(e-s):0}function Yr(s,e,t){return(1-t)*s+t*e}function ip(s,e,t,n){return Yr(s,e,1-Math.exp(-t*n))}function sp(s,e=1){return e-Math.abs(Oc(s,e*2)-e)}function rp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function op(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function ap(s,e){return s+Math.floor(Math.random()*(e-s+1))}function lp(s,e){return s+Math.random()*(e-s)}function cp(s){return s*(.5-Math.random())}function hp(s){s!==void 0&&(xh=s);let e=xh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function up(s){return s*rr}function fp(s){return s*mr}function dp(s){return(s&s-1)===0&&s!==0}function pp(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function mp(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function gp(s,e,t,n,i){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":s.set(a*h,l*u,l*f,a*c);break;case"YZY":s.set(l*f,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*f,a*h,a*c);break;case"XZX":s.set(a*h,l*g,l*d,a*c);break;case"YXY":s.set(l*d,a*h,l*g,a*c);break;case"ZYZ":s.set(l*g,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function si(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Gt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Ve={DEG2RAD:rr,RAD2DEG:mr,generateUUID:Kn,clamp:gt,euclideanModulo:Oc,mapLinear:tp,inverseLerp:np,lerp:Yr,damp:ip,pingpong:sp,smoothstep:rp,smootherstep:op,randInt:ap,randFloat:lp,randFloatSpread:cp,seededRandom:hp,degToRad:up,radToDeg:fp,isPowerOfTwo:dp,ceilPowerOfTwo:pp,floorPowerOfTwo:mp,setQuaternionFromProperEuler:gp,normalize:Gt,denormalize:si};class me{constructor(e=0,t=0){me.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ft{constructor(e,t,n,i,r,o,a,l,c){ft.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){const h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=i[0],m=i[3],p=i[6],b=i[1],v=i[4],_=i[7],I=i[2],L=i[5],w=i[8];return r[0]=o*x+a*b+l*I,r[3]=o*m+a*v+l*L,r[6]=o*p+a*_+l*w,r[1]=c*x+h*b+u*I,r[4]=c*m+h*v+u*L,r[7]=c*p+h*_+u*w,r[2]=f*x+d*b+g*I,r[5]=f*m+d*v+g*L,r[8]=f*p+d*_+g*w,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=t*u+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return e[0]=u*x,e[1]=(i*c-h*n)*x,e[2]=(a*n-i*o)*x,e[3]=f*x,e[4]=(h*t-i*l)*x,e[5]=(i*r-a*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Oa.makeScale(e,t)),this}rotate(e){return this.premultiply(Oa.makeRotation(-e)),this}translate(e,t){return this.premultiply(Oa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Oa=new ft;function vf(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function io(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function xp(){const s=io("canvas");return s.style.display="block",s}const _h={};function $s(s){s in _h||(_h[s]=!0,console.warn(s))}function _p(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function vp(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function yp(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const vh=new ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yh=new ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Mp(){const s={enabled:!0,workingColorSpace:Pn,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===kt&&(i.r=Ui(i.r),i.g=Ui(i.g),i.b=Ui(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===kt&&(i.r=or(i.r),i.g=or(i.g),i.b=or(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Zi?fa:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Pn]:{primaries:e,whitePoint:n,transfer:fa,toXYZ:vh,fromXYZ:yh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:vt},outputColorSpaceConfig:{drawingBufferColorSpace:vt}},[vt]:{primaries:e,whitePoint:n,transfer:kt,toXYZ:vh,fromXYZ:yh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:vt}}}),s}const At=Mp();function Ui(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function or(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Is;class Sp{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Is===void 0&&(Is=io("canvas")),Is.width=e.width,Is.height=e.height;const n=Is.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Is}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=io("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Ui(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ui(t[n]/255)*255):t[n]=Ui(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Tp=0;class yf{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=Kn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Ba(i[o].image)):r.push(Ba(i[o]))}else r=Ba(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function Ba(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Sp.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let wp=0;class hn extends Mr{constructor(e=hn.DEFAULT_IMAGE,t=hn.DEFAULT_MAPPING,n=Ji,i=Ji,r=Vn,o=Li,a=Wn,l=Bi,c=hn.DEFAULT_ANISOTROPY,h=Zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=Kn(),this.name="",this.source=new yf(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==of)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case cn:e.x=e.x-Math.floor(e.x);break;case Ji:e.x=e.x<0?0:1;break;case ua:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case cn:e.y=e.y-Math.floor(e.y);break;case Ji:e.y=e.y<0?0:1;break;case ua:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=of;hn.DEFAULT_ANISOTROPY=1;class Ot{constructor(e=0,t=0,n=0,i=1){Ot.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const v=(c+1)/2,_=(d+1)/2,I=(p+1)/2,L=(h+f)/4,w=(u+x)/4,C=(g+m)/4;return v>_&&v>I?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=L/n,r=w/n):_>I?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=L/i,r=C/i):I<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(I),n=w/r,i=C/r),this.set(n,i,r,t),this}let b=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(u-x)/b,this.z=(f-h)/b,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this.w=gt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this.w=gt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class bp extends Mr{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ot(0,0,e,t),this.scissorTest=!1,this.viewport=new Ot(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new hn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const t=Object.assign({},e.texture.image);return this.texture.source=new yf(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class jn extends bp{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Mf extends hn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=vn,this.minFilter=vn,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ep extends hn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=vn,this.minFilter=vn,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class is{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(u!==x||l!==f||c!==d||h!==g){let m=1-a;const p=l*f+c*d+h*g+u*x,b=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){const I=Math.sqrt(v),L=Math.atan2(I,p*b);m=Math.sin(m*L)/I,a=Math.sin(a*L)/I}const _=a*b;if(l=l*m+f*_,c=c*m+d*_,h=h*m+g*_,u=u*m+x*_,m===1-a){const I=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=I,c*=I,h*=I,u*=I}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*d-c*f,e[t+1]=l*g+h*f+c*u-a*d,e[t+2]=c*g+h*d+a*f-l*u,e[t+3]=h*g-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),f=l(n/2),d=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-i)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+c)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(gt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(e=0,t=0,n=0){P.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Mh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Mh.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return za.copy(this).projectOnVector(e),this.sub(za)}reflect(e){return this.sub(za.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const za=new P,Mh=new is;class ai{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ti):ti.fromBufferAttribute(r,o),ti.applyMatrix4(e.matrixWorld),this.expandByPoint(ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xo.copy(n.boundingBox)),xo.applyMatrix4(e.matrixWorld),this.union(xo)}const i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ti),ti.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Dr),_o.subVectors(this.max,Dr),Ds.subVectors(e.a,Dr),Ns.subVectors(e.b,Dr),Us.subVectors(e.c,Dr),Hi.subVectors(Ns,Ds),Vi.subVectors(Us,Ns),hs.subVectors(Ds,Us);let t=[0,-Hi.z,Hi.y,0,-Vi.z,Vi.y,0,-hs.z,hs.y,Hi.z,0,-Hi.x,Vi.z,0,-Vi.x,hs.z,0,-hs.x,-Hi.y,Hi.x,0,-Vi.y,Vi.x,0,-hs.y,hs.x,0];return!ka(t,Ds,Ns,Us,_o)||(t=[1,0,0,0,1,0,0,0,1],!ka(t,Ds,Ns,Us,_o))?!1:(vo.crossVectors(Hi,Vi),t=[vo.x,vo.y,vo.z],ka(t,Ds,Ns,Us,_o))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(yi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const yi=[new P,new P,new P,new P,new P,new P,new P,new P],ti=new P,xo=new ai,Ds=new P,Ns=new P,Us=new P,Hi=new P,Vi=new P,hs=new P,Dr=new P,_o=new P,vo=new P,us=new P;function ka(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){us.fromArray(s,r);const a=i.x*Math.abs(us.x)+i.y*Math.abs(us.y)+i.z*Math.abs(us.z),l=e.dot(us),c=t.dot(us),h=n.dot(us);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Ap=new ai,Nr=new P,Ga=new P;class pi{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Ap.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Nr.subVectors(e,this.center);const t=Nr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Nr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ga.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Nr.copy(e.center).add(Ga)),this.expandByPoint(Nr.copy(e.center).sub(Ga))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Mi=new P,Ha=new P,yo=new P,Wi=new P,Va=new P,Mo=new P,Wa=new P;class Ma{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Mi.copy(this.origin).addScaledVector(this.direction,t),Mi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Ha.copy(e).add(t).multiplyScalar(.5),yo.copy(t).sub(e).normalize(),Wi.copy(this.origin).sub(Ha);const r=e.distanceTo(t)*.5,o=-this.direction.dot(yo),a=Wi.dot(this.direction),l=-Wi.dot(yo),c=Wi.lengthSq(),h=Math.abs(1-o*o);let u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){const x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Ha).addScaledVector(yo,f),d}intersectSphere(e,t){Mi.subVectors(e.center,this.origin);const n=Mi.dot(this.direction),i=Mi.dot(Mi)-n*n,r=e.radius*e.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Mi)!==null}intersectTriangle(e,t,n,i,r){Va.subVectors(t,e),Mo.subVectors(n,e),Wa.crossVectors(Va,Mo);let o=this.direction.dot(Wa),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Wi.subVectors(this.origin,e);const l=a*this.direction.dot(Mo.crossVectors(Wi,Mo));if(l<0)return null;const c=a*this.direction.dot(Va.cross(Wi));if(c<0||l+c>o)return null;const h=-a*Wi.dot(Wa);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class lt{constructor(e,t,n,i,r,o,a,l,c,h,u,f,d,g,x,m){lt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,h,u,f,d,g,x,m)}set(e,t,n,i,r,o,a,l,c,h,u,f,d,g,x,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new lt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/Fs.setFromMatrixColumn(e,0).length(),r=1/Fs.setFromMatrixColumn(e,1).length(),o=1/Fs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const f=o*h,d=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+g*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){const f=l*h,d=l*u,g=c*h,x=c*u;t[0]=f+x*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){const f=l*h,d=l*u,g=c*h,x=c*u;t[0]=f-x*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const f=o*h,d=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=g*c-d,t[8]=f*c+x,t[1]=l*u,t[5]=x*c+f,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const f=o*l,d=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=x-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+g,t[10]=f-x*u}else if(e.order==="XZY"){const f=o*l,d=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Rp,e,Cp)}lookAt(e,t,n){const i=this.elements;return zn.subVectors(e,t),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),Xi.crossVectors(n,zn),Xi.lengthSq()===0&&(Math.abs(n.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),Xi.crossVectors(n,zn)),Xi.normalize(),So.crossVectors(zn,Xi),i[0]=Xi.x,i[4]=So.x,i[8]=zn.x,i[1]=Xi.y,i[5]=So.y,i[9]=zn.y,i[2]=Xi.z,i[6]=So.z,i[10]=zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],b=n[3],v=n[7],_=n[11],I=n[15],L=i[0],w=i[4],C=i[8],M=i[12],y=i[1],N=i[5],B=i[9],H=i[13],q=i[2],se=i[6],J=i[10],le=i[14],te=i[3],we=i[7],be=i[11],Re=i[15];return r[0]=o*L+a*y+l*q+c*te,r[4]=o*w+a*N+l*se+c*we,r[8]=o*C+a*B+l*J+c*be,r[12]=o*M+a*H+l*le+c*Re,r[1]=h*L+u*y+f*q+d*te,r[5]=h*w+u*N+f*se+d*we,r[9]=h*C+u*B+f*J+d*be,r[13]=h*M+u*H+f*le+d*Re,r[2]=g*L+x*y+m*q+p*te,r[6]=g*w+x*N+m*se+p*we,r[10]=g*C+x*B+m*J+p*be,r[14]=g*M+x*H+m*le+p*Re,r[3]=b*L+v*y+_*q+I*te,r[7]=b*w+v*N+_*se+I*we,r[11]=b*C+v*B+_*J+I*be,r[15]=b*M+v*H+_*le+I*Re,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*l*u-i*c*u-r*a*f+n*c*f+i*a*d-n*l*d)+x*(+t*l*d-t*c*f+r*o*f-i*o*d+i*c*h-r*l*h)+m*(+t*c*u-t*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+p*(-i*a*h-t*l*u+t*a*f+i*o*u-n*o*f+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],x=e[13],m=e[14],p=e[15],b=u*m*c-x*f*c+x*l*d-a*m*d-u*l*p+a*f*p,v=g*f*c-h*m*c-g*l*d+o*m*d+h*l*p-o*f*p,_=h*x*c-g*u*c+g*a*d-o*x*d-h*a*p+o*u*p,I=g*u*l-h*x*l-g*a*f+o*x*f+h*a*m-o*u*m,L=t*b+n*v+i*_+r*I;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/L;return e[0]=b*w,e[1]=(x*f*r-u*m*r-x*i*d+n*m*d+u*i*p-n*f*p)*w,e[2]=(a*m*r-x*l*r+x*i*c-n*m*c-a*i*p+n*l*p)*w,e[3]=(u*l*r-a*f*r-u*i*c+n*f*c+a*i*d-n*l*d)*w,e[4]=v*w,e[5]=(h*m*r-g*f*r+g*i*d-t*m*d-h*i*p+t*f*p)*w,e[6]=(g*l*r-o*m*r-g*i*c+t*m*c+o*i*p-t*l*p)*w,e[7]=(o*f*r-h*l*r+h*i*c-t*f*c-o*i*d+t*l*d)*w,e[8]=_*w,e[9]=(g*u*r-h*x*r-g*n*d+t*x*d+h*n*p-t*u*p)*w,e[10]=(o*x*r-g*a*r+g*n*c-t*x*c-o*n*p+t*a*p)*w,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*d-t*a*d)*w,e[12]=I*w,e[13]=(h*x*i-g*u*i+g*n*f-t*x*f-h*n*m+t*u*m)*w,e[14]=(g*a*i-o*x*i-g*n*l+t*x*l+o*n*m-t*a*m)*w,e[15]=(o*u*i-h*a*i+h*n*l-t*u*l-o*n*f+t*a*f)*w,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,g=r*u,x=o*h,m=o*u,p=a*u,b=l*c,v=l*h,_=l*u,I=n.x,L=n.y,w=n.z;return i[0]=(1-(x+p))*I,i[1]=(d+_)*I,i[2]=(g-v)*I,i[3]=0,i[4]=(d-_)*L,i[5]=(1-(f+p))*L,i[6]=(m+b)*L,i[7]=0,i[8]=(g+v)*w,i[9]=(m-b)*w,i[10]=(1-(f+x))*w,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=Fs.set(i[0],i[1],i[2]).length();const o=Fs.set(i[4],i[5],i[6]).length(),a=Fs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],ni.copy(this);const c=1/r,h=1/o,u=1/a;return ni.elements[0]*=c,ni.elements[1]*=c,ni.elements[2]*=c,ni.elements[4]*=h,ni.elements[5]*=h,ni.elements[6]*=h,ni.elements[8]*=u,ni.elements[9]*=u,ni.elements[10]*=u,t.setFromRotationMatrix(ni),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=Ii){const l=this.elements,c=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),f=(n+i)/(n-i);let d,g;if(a===Ii)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===da)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Ii){const l=this.elements,c=1/(t-e),h=1/(n-i),u=1/(o-r),f=(t+e)*c,d=(n+i)*h;let g,x;if(a===Ii)g=(o+r)*u,x=-2*u;else if(a===da)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Fs=new P,ni=new lt,Rp=new P(0,0,0),Cp=new P(1,1,1),Xi=new P,So=new P,zn=new P,Sh=new lt,Th=new is;class di{constructor(e=0,t=0,n=0,i=di.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-gt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(gt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-gt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(gt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Sh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Th.setFromEuler(this),this.setFromQuaternion(Th,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}di.DEFAULT_ORDER="XYZ";class Sf{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Pp=0;const wh=new P,Os=new is,Si=new lt,To=new P,Ur=new P,Lp=new P,Ip=new is,bh=new P(1,0,0),Eh=new P(0,1,0),Ah=new P(0,0,1),Rh={type:"added"},Dp={type:"removed"},Bs={type:"childadded",child:null},Xa={type:"childremoved",child:null};class jt extends Mr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=Kn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=jt.DEFAULT_UP.clone();const e=new P,t=new di,n=new is,i=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new lt},normalMatrix:{value:new ft}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=jt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Os.setFromAxisAngle(e,t),this.quaternion.multiply(Os),this}rotateOnWorldAxis(e,t){return Os.setFromAxisAngle(e,t),this.quaternion.premultiply(Os),this}rotateX(e){return this.rotateOnAxis(bh,e)}rotateY(e){return this.rotateOnAxis(Eh,e)}rotateZ(e){return this.rotateOnAxis(Ah,e)}translateOnAxis(e,t){return wh.copy(e).applyQuaternion(this.quaternion),this.position.add(wh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bh,e)}translateY(e){return this.translateOnAxis(Eh,e)}translateZ(e){return this.translateOnAxis(Ah,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?To.copy(e):To.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(Ur,To,this.up):Si.lookAt(To,Ur,this.up),this.quaternion.setFromRotationMatrix(Si),i&&(Si.extractRotation(i.matrixWorld),Os.setFromRotationMatrix(Si),this.quaternion.premultiply(Os.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Rh),Bs.child=e,this.dispatchEvent(Bs),Bs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Dp),Xa.child=e,this.dispatchEvent(Xa),Xa.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Si.multiply(e.parent.matrixWorld)),e.applyMatrix4(Si),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Rh),Bs.child=e,this.dispatchEvent(Bs),Bs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,e,Lp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,Ip,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}jt.DEFAULT_UP=new P(0,1,0);jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ii=new P,Ti=new P,qa=new P,wi=new P,zs=new P,ks=new P,Ch=new P,Ya=new P,Ka=new P,ja=new P,Za=new Ot,$a=new Ot,Ja=new Ot;class Hn{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),ii.subVectors(e,t),i.cross(ii);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){ii.subVectors(i,t),Ti.subVectors(n,t),qa.subVectors(e,t);const o=ii.dot(ii),a=ii.dot(Ti),l=ii.dot(qa),c=Ti.dot(Ti),h=Ti.dot(qa),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,wi.x),l.addScaledVector(o,wi.y),l.addScaledVector(a,wi.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return Za.setScalar(0),$a.setScalar(0),Ja.setScalar(0),Za.fromBufferAttribute(e,t),$a.fromBufferAttribute(e,n),Ja.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Za,r.x),o.addScaledVector($a,r.y),o.addScaledVector(Ja,r.z),o}static isFrontFacing(e,t,n,i){return ii.subVectors(n,t),Ti.subVectors(e,t),ii.cross(Ti).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ii.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),ii.cross(Ti).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Hn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Hn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return Hn.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return Hn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Hn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let o,a;zs.subVectors(i,n),ks.subVectors(r,n),Ya.subVectors(e,n);const l=zs.dot(Ya),c=ks.dot(Ya);if(l<=0&&c<=0)return t.copy(n);Ka.subVectors(e,i);const h=zs.dot(Ka),u=ks.dot(Ka);if(h>=0&&u<=h)return t.copy(i);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(zs,o);ja.subVectors(e,r);const d=zs.dot(ja),g=ks.dot(ja);if(g>=0&&d<=g)return t.copy(r);const x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(ks,a);const m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Ch.subVectors(r,i),a=(u-h)/(u-h+(d-g)),t.copy(i).addScaledVector(Ch,a);const p=1/(m+x+f);return o=x*p,a=f*p,t.copy(n).addScaledVector(zs,o).addScaledVector(ks,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Tf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qi={h:0,s:0,l:0},wo={h:0,s:0,l:0};function Qa(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class pe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,At.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=At.workingColorSpace){return this.r=e,this.g=t,this.b=n,At.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=At.workingColorSpace){if(e=Oc(e,1),t=gt(t,0,1),n=gt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Qa(o,r,e+1/3),this.g=Qa(o,r,e),this.b=Qa(o,r,e-1/3)}return At.toWorkingColorSpace(this,i),this}setStyle(e,t=vt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vt){const n=Tf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ui(e.r),this.g=Ui(e.g),this.b=Ui(e.b),this}copyLinearToSRGB(e){return this.r=or(e.r),this.g=or(e.g),this.b=or(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vt){return At.fromWorkingColorSpace(Sn.copy(this),e),Math.round(gt(Sn.r*255,0,255))*65536+Math.round(gt(Sn.g*255,0,255))*256+Math.round(gt(Sn.b*255,0,255))}getHexString(e=vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=At.workingColorSpace){At.fromWorkingColorSpace(Sn.copy(this),t);const n=Sn.r,i=Sn.g,r=Sn.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=At.workingColorSpace){return At.fromWorkingColorSpace(Sn.copy(this),t),e.r=Sn.r,e.g=Sn.g,e.b=Sn.b,e}getStyle(e=vt){At.fromWorkingColorSpace(Sn.copy(this),e);const t=Sn.r,n=Sn.g,i=Sn.b;return e!==vt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(qi),this.setHSL(qi.h+e,qi.s+t,qi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(qi),e.getHSL(wo);const n=Yr(qi.h,wo.h,t),i=Yr(qi.s,wo.s,t),r=Yr(qi.l,wo.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Sn=new pe;pe.NAMES=Tf;let Np=0;class Zn extends Mr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=Kn(),this.name="",this.type="Material",this.blending=ir,this.side=$n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Al,this.blendDst=Rl,this.blendEquation=vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pe(0,0,0),this.blendAlpha=0,this.depthFunc=hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ls,this.stencilZFail=Ls,this.stencilZPass=Ls,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ir&&(n.blending=this.blending),this.side!==$n&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Al&&(n.blendSrc=this.blendSrc),this.blendDst!==Rl&&(n.blendDst=this.blendDst),this.blendEquation!==vs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==hr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==mh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ls&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ls&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ls&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ne extends Zn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.combine=Ju,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const ln=new P,bo=new me;class yn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=uc,this.updateRanges=[],this.gpuType=ri,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)bo.fromBufferAttribute(this,t),bo.applyMatrix3(e),this.setXY(t,bo.x,bo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix3(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix4(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyNormalMatrix(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.transformDirection(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=si(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Gt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=si(t,this.array)),t}setX(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=si(t,this.array)),t}setY(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=si(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=si(t,this.array)),t}setW(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array),i=Gt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array),i=Gt(i,this.array),r=Gt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==uc&&(e.usage=this.usage),e}}class wf extends yn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class bf extends yn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class yt extends yn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Up=0;const qn=new lt,el=new jt,Gs=new P,kn=new ai,Fr=new ai,dn=new P;class Qt extends Mr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=Kn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(vf(e)?bf:wf)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ft().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return qn.makeRotationFromQuaternion(e),this.applyMatrix4(qn),this}rotateX(e){return qn.makeRotationX(e),this.applyMatrix4(qn),this}rotateY(e){return qn.makeRotationY(e),this.applyMatrix4(qn),this}rotateZ(e){return qn.makeRotationZ(e),this.applyMatrix4(qn),this}translate(e,t,n){return qn.makeTranslation(e,t,n),this.applyMatrix4(qn),this}scale(e,t,n){return qn.makeScale(e,t,n),this.applyMatrix4(qn),this}lookAt(e){return el.lookAt(e),el.updateMatrix(),this.applyMatrix4(el.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gs).negate(),this.translate(Gs.x,Gs.y,Gs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new yt(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ai);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];kn.setFromBufferAttribute(r),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){const n=this.boundingSphere.center;if(kn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Fr.setFromBufferAttribute(a),this.morphTargetsRelative?(dn.addVectors(kn.min,Fr.min),kn.expandByPoint(dn),dn.addVectors(kn.max,Fr.max),kn.expandByPoint(dn)):(kn.expandByPoint(Fr.min),kn.expandByPoint(Fr.max))}kn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)dn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(dn));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)dn.fromBufferAttribute(a,c),l&&(Gs.fromBufferAttribute(e,c),dn.add(Gs)),i=Math.max(i,n.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new yn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<n.count;C++)a[C]=new P,l[C]=new P;const c=new P,h=new P,u=new P,f=new me,d=new me,g=new me,x=new P,m=new P;function p(C,M,y){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,y),f.fromBufferAttribute(r,C),d.fromBufferAttribute(r,M),g.fromBufferAttribute(r,y),h.sub(c),u.sub(c),d.sub(f),g.sub(f);const N=1/(d.x*g.y-g.x*d.y);isFinite(N)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(N),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(N),a[C].add(x),a[M].add(x),a[y].add(x),l[C].add(m),l[M].add(m),l[y].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let C=0,M=b.length;C<M;++C){const y=b[C],N=y.start,B=y.count;for(let H=N,q=N+B;H<q;H+=3)p(e.getX(H+0),e.getX(H+1),e.getX(H+2))}const v=new P,_=new P,I=new P,L=new P;function w(C){I.fromBufferAttribute(i,C),L.copy(I);const M=a[C];v.copy(M),v.sub(I.multiplyScalar(I.dot(M))).normalize(),_.crossVectors(L,M);const N=_.dot(l[C])<0?-1:1;o.setXYZW(C,v.x,v.y,v.z,N)}for(let C=0,M=b.length;C<M;++C){const y=b[C],N=y.start,B=y.count;for(let H=N,q=N+B;H<q;H+=3)w(e.getX(H+0)),w(e.getX(H+1)),w(e.getX(H+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new yn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new P,r=new P,o=new P,a=new P,l=new P,c=new P,h=new P,u=new P;if(e)for(let f=0,d=e.count;f<d;f+=3){const g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)dn.fromBufferAttribute(e,t),dn.normalize(),e.setXYZ(t,dn.x,dn.y,dn.z)}toNonIndexed(){function e(a,l){const c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h);let d=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new yn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Qt,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=e(l,n);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ph=new lt,fs=new Ma,Eo=new pi,Lh=new P,Ao=new P,Ro=new P,Co=new P,tl=new P,Po=new P,Ih=new P,Lo=new P;class O extends jt{constructor(e=new Qt,t=new Ne){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(r&&a){Po.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(tl.fromBufferAttribute(u,e),o?Po.addScaledVector(tl,h):Po.addScaledVector(tl.sub(t),h))}t.add(Po)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Eo.copy(n.boundingSphere),Eo.applyMatrix4(r),fs.copy(e.ray).recast(e.near),!(Eo.containsPoint(fs.origin)===!1&&(fs.intersectSphere(Eo,Lh)===null||fs.origin.distanceToSquared(Lh)>(e.far-e.near)**2))&&(Ph.copy(r).invert(),fs.copy(e.ray).applyMatrix4(Ph),!(n.boundingBox!==null&&fs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,fs)))}_computeIntersections(e,t,n){let i;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){const m=f[g],p=o[m.materialIndex],b=Math.max(m.start,d.start),v=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=b,I=v;_<I;_+=3){const L=a.getX(_),w=a.getX(_+1),C=a.getX(_+2);i=Io(this,p,e,n,c,h,u,L,w,C),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){const b=a.getX(m),v=a.getX(m+1),_=a.getX(m+2);i=Io(this,o,e,n,c,h,u,b,v,_),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){const m=f[g],p=o[m.materialIndex],b=Math.max(m.start,d.start),v=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let _=b,I=v;_<I;_+=3){const L=_,w=_+1,C=_+2;i=Io(this,p,e,n,c,h,u,L,w,C),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){const b=m,v=m+1,_=m+2;i=Io(this,o,e,n,c,h,u,b,v,_),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}}function Fp(s,e,t,n,i,r,o,a){let l;if(e.side===on?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===$n,a),l===null)return null;Lo.copy(a),Lo.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(Lo);return c<t.near||c>t.far?null:{distance:c,point:Lo.clone(),object:s}}function Io(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,Ao),s.getVertexPosition(l,Ro),s.getVertexPosition(c,Co);const h=Fp(s,e,t,n,Ao,Ro,Co,Ih);if(h){const u=new P;Hn.getBarycoord(Ih,Ao,Ro,Co,u),i&&(h.uv=Hn.getInterpolatedAttribute(i,a,l,c,u,new me)),r&&(h.uv1=Hn.getInterpolatedAttribute(r,a,l,c,u,new me)),o&&(h.normal=Hn.getInterpolatedAttribute(o,a,l,c,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new P,materialIndex:0};Hn.getNormal(Ao,Ro,Co,f.normal),h.face=f,h.barycoord=u}return h}class Je extends Qt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new yt(c,3)),this.setAttribute("normal",new yt(h,3)),this.setAttribute("uv",new yt(u,2));function g(x,m,p,b,v,_,I,L,w,C,M){const y=_/w,N=I/C,B=_/2,H=I/2,q=L/2,se=w+1,J=C+1;let le=0,te=0;const we=new P;for(let be=0;be<J;be++){const Re=be*N-H;for(let $e=0;$e<se;$e++){const ut=$e*y-B;we[x]=ut*b,we[m]=Re*v,we[p]=q,c.push(we.x,we.y,we.z),we[x]=0,we[m]=0,we[p]=L>0?1:-1,h.push(we.x,we.y,we.z),u.push($e/w),u.push(1-be/C),le+=1}}for(let be=0;be<C;be++)for(let Re=0;Re<w;Re++){const $e=f+Re+se*be,ut=f+Re+se*(be+1),ae=f+(Re+1)+se*(be+1),Se=f+(Re+1)+se*be;l.push($e,ut,Se),l.push(ut,ae,Se),te+=6}a.addGroup(d,te,M),d+=te,f+=le}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Je(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function gr(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Rn(s){const e={};for(let t=0;t<s.length;t++){const n=gr(s[t]);for(const i in n)e[i]=n[i]}return e}function Op(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Ef(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:At.workingColorSpace}const so={clone:gr,merge:Rn};var Bp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class tn extends Zn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bp,this.fragmentShader=zp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=gr(e.uniforms),this.uniformsGroups=Op(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Af extends jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=Ii}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Yi=new P,Dh=new me,Nh=new me;class Cn extends Af{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=mr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(rr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return mr*2*Math.atan(Math.tan(rr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z)}getViewSize(e,t){return this.getViewBounds(e,Dh,Nh),t.subVectors(Nh,Dh)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(rr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Hs=-90,Vs=1;class kp extends jt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Cn(Hs,Vs,e,t);i.layers=this.layers,this.add(i);const r=new Cn(Hs,Vs,e,t);r.layers=this.layers,this.add(r);const o=new Cn(Hs,Vs,e,t);o.layers=this.layers,this.add(o);const a=new Cn(Hs,Vs,e,t);a.layers=this.layers,this.add(a);const l=new Cn(Hs,Vs,e,t);l.layers=this.layers,this.add(l);const c=new Cn(Hs,Vs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===Ii)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===da)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Rf extends hn{constructor(e,t,n,i,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:ur,super(e,t,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Gp extends jn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Rf(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Vn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Je(5,5,5),r=new tn({name:"CubemapFromEquirect",uniforms:gr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:Di});r.uniforms.tEquirect.value=t;const o=new O(i,r),a=t.minFilter;return t.minFilter===Li&&(t.minFilter=Vn),new kp(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}}class Bc{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new pe(e),this.near=t,this.far=n}clone(){return new Bc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Hp extends jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new di,this.environmentIntensity=1,this.environmentRotation=new di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Cf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=uc,this.updateRanges=[],this.version=0,this.uuid=Kn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Kn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Kn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const An=new P;class ro{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)An.fromBufferAttribute(this,t),An.applyMatrix4(e),this.setXYZ(t,An.x,An.y,An.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)An.fromBufferAttribute(this,t),An.applyNormalMatrix(e),this.setXYZ(t,An.x,An.y,An.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)An.fromBufferAttribute(this,t),An.transformDirection(e),this.setXYZ(t,An.x,An.y,An.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=si(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Gt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Gt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=si(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=si(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=si(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=si(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array),i=Gt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array),i=Gt(i,this.array),r=Gt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new yn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new ro(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Pf extends Zn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new pe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Ws;const Or=new P,Xs=new P,qs=new P,Ys=new me,Br=new me,Lf=new lt,Do=new P,zr=new P,No=new P,Uh=new me,nl=new me,Fh=new me;class Vp extends jt{constructor(e=new Pf){if(super(),this.isSprite=!0,this.type="Sprite",Ws===void 0){Ws=new Qt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Cf(t,5);Ws.setIndex([0,1,2,0,2,3]),Ws.setAttribute("position",new ro(n,3,0,!1)),Ws.setAttribute("uv",new ro(n,2,3,!1))}this.geometry=Ws,this.material=e,this.center=new me(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Xs.setFromMatrixScale(this.matrixWorld),Lf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),qs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Xs.multiplyScalar(-qs.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;Uo(Do.set(-.5,-.5,0),qs,o,Xs,i,r),Uo(zr.set(.5,-.5,0),qs,o,Xs,i,r),Uo(No.set(.5,.5,0),qs,o,Xs,i,r),Uh.set(0,0),nl.set(1,0),Fh.set(1,1);let a=e.ray.intersectTriangle(Do,zr,No,!1,Or);if(a===null&&(Uo(zr.set(-.5,.5,0),qs,o,Xs,i,r),nl.set(0,1),a=e.ray.intersectTriangle(Do,No,zr,!1,Or),a===null))return;const l=e.ray.origin.distanceTo(Or);l<e.near||l>e.far||t.push({distance:l,point:Or.clone(),uv:Hn.getInterpolation(Or,Do,zr,No,Uh,nl,Fh,new me),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Uo(s,e,t,n,i,r){Ys.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Br.x=r*Ys.x-i*Ys.y,Br.y=i*Ys.x+r*Ys.y):Br.copy(Ys),s.copy(e),s.x+=Br.x,s.y+=Br.y,s.applyMatrix4(Lf)}const Oh=new P,Bh=new Ot,zh=new Ot,Wp=new P,kh=new lt,Fo=new P,il=new pi,Gh=new lt,sl=new Ma;class Xp extends O{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=uh,this.bindMatrix=new lt,this.bindMatrixInverse=new lt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ai),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Fo),this.boundingBox.expandByPoint(Fo)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new pi),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Fo),this.boundingSphere.expandByPoint(Fo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),il.copy(this.boundingSphere),il.applyMatrix4(i),e.ray.intersectsSphere(il)!==!1&&(Gh.copy(i).invert(),sl.copy(e.ray).applyMatrix4(Gh),!(this.boundingBox!==null&&sl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,sl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Ot,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===uh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Hd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;Bh.fromBufferAttribute(i.attributes.skinIndex,e),zh.fromBufferAttribute(i.attributes.skinWeight,e),Oh.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const o=zh.getComponent(r);if(o!==0){const a=Bh.getComponent(r);kh.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Wp.copy(Oh).applyMatrix4(kh),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class If extends jt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class zc extends hn{constructor(e=null,t=1,n=1,i,r,o,a,l,c=vn,h=vn,u,f){super(null,o,a,l,c,h,i,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Hh=new lt,qp=new lt;class kc{constructor(e=[],t=[]){this.uuid=Kn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new lt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new lt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:qp;Hh.multiplyMatrices(a,t[r]),Hh.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new kc(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new zc(t,e,e,Wn,ri);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new If),this.bones.push(o),this.boneInverses.push(new lt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const o=t[i];e.bones.push(o.uuid);const a=n[i];e.boneInverses.push(a.toArray())}return e}}class fc extends yn{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ks=new lt,Vh=new lt,Oo=[],Wh=new ai,Yp=new lt,kr=new O,Gr=new pi;class Kp extends O{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new fc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Yp)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ai),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ks),Wh.copy(e.boundingBox).applyMatrix4(Ks),this.boundingBox.union(Wh)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new pi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ks),Gr.copy(e.boundingSphere).applyMatrix4(Ks),this.boundingSphere.union(Gr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(kr.geometry=this.geometry,kr.material=this.material,kr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gr.copy(this.boundingSphere),Gr.applyMatrix4(n),e.ray.intersectsSphere(Gr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Ks),Vh.multiplyMatrices(n,Ks),kr.matrixWorld=Vh,kr.raycast(e,Oo);for(let o=0,a=Oo.length;o<a;o++){const l=Oo[o];l.instanceId=r,l.object=this,t.push(l)}Oo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new fc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new zc(new Float32Array(i*this.count),i,this.count,Ic,ri));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const rl=new P,jp=new P,Zp=new ft;class xs{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=rl.subVectors(n,t).cross(jp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(rl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Zp.getNormalMatrix(e),i=this.coplanarPoint(rl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ds=new pi,Bo=new P;class Gc{constructor(e=new xs,t=new xs,n=new xs,i=new xs,r=new xs,o=new xs){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ii){const n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],f=i[7],d=i[8],g=i[9],x=i[10],m=i[11],p=i[12],b=i[13],v=i[14],_=i[15];if(n[0].setComponents(l-r,f-c,m-d,_-p).normalize(),n[1].setComponents(l+r,f+c,m+d,_+p).normalize(),n[2].setComponents(l+o,f+h,m+g,_+b).normalize(),n[3].setComponents(l-o,f-h,m-g,_-b).normalize(),n[4].setComponents(l-a,f-u,m-x,_-v).normalize(),t===Ii)n[5].setComponents(l+a,f+u,m+x,_+v).normalize();else if(t===da)n[5].setComponents(a,u,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ds.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ds.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ds)}intersectsSprite(e){return ds.center.set(0,0,0),ds.radius=.7071067811865476,ds.applyMatrix4(e.matrixWorld),this.intersectsSphere(ds)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Bo.x=i.normal.x>0?e.max.x:e.min.x,Bo.y=i.normal.y>0?e.max.y:e.min.y,Bo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Bo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Hc extends Zn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const pa=new P,ma=new P,Xh=new lt,Hr=new Ma,zo=new pi,ol=new P,qh=new P;class Vc extends jt{constructor(e=new Qt,t=new Hc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)pa.fromBufferAttribute(t,i-1),ma.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=pa.distanceTo(ma);e.setAttribute("lineDistance",new yt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zo.copy(n.boundingSphere),zo.applyMatrix4(i),zo.radius+=r,e.ray.intersectsSphere(zo)===!1)return;Xh.copy(i).invert(),Hr.copy(e.ray).applyMatrix4(Xh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=c){const p=h.getX(x),b=h.getX(x+1),v=ko(this,e,Hr,l,p,b);v&&t.push(v)}if(this.isLineLoop){const x=h.getX(g-1),m=h.getX(d),p=ko(this,e,Hr,l,x,m);p&&t.push(p)}}else{const d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=c){const p=ko(this,e,Hr,l,x,x+1);p&&t.push(p)}if(this.isLineLoop){const x=ko(this,e,Hr,l,g-1,d);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function ko(s,e,t,n,i,r){const o=s.geometry.attributes.position;if(pa.fromBufferAttribute(o,i),ma.fromBufferAttribute(o,r),t.distanceSqToSegment(pa,ma,ol,qh)>n)return;ol.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(ol);if(!(l<e.near||l>e.far))return{distance:l,point:qh.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const Yh=new P,Kh=new P;class Df extends Vc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Yh.fromBufferAttribute(t,i),Kh.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Yh.distanceTo(Kh);e.setAttribute("lineDistance",new yt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class $p extends Vc{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Nf extends Zn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const jh=new lt,dc=new Ma,Go=new pi,Ho=new P;class Jp extends jt{constructor(e=new Qt,t=new Nf){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Go.copy(n.boundingSphere),Go.applyMatrix4(i),Go.radius+=r,e.ray.intersectsSphere(Go)===!1)return;jh.copy(i).invert(),dc.copy(e.ray).applyMatrix4(jh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,x=d;g<x;g++){const m=c.getX(g);Ho.fromBufferAttribute(u,m),Zh(Ho,m,l,i,e,t,this)}}else{const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,x=d;g<x;g++)Ho.fromBufferAttribute(u,g),Zh(Ho,g,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Zh(s,e,t,n,i,r,o){const a=dc.distanceSqToPoint(s);if(a<t){const l=new P;dc.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class qe extends jt{constructor(){super(),this.isGroup=!0,this.type="Group"}}class pn extends hn{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Uf extends hn{constructor(e,t,n,i,r,o,a,l,c,h=sr){if(h!==sr&&h!==pr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===sr&&(n=ws),n===void 0&&h===pr&&(n=dr),super(null,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:vn,this.minFilter=l!==void 0?l:vn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class mi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let i=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);const h=n[i],f=n[i+1]-h,d=(o-h)/f;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new me:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new P,i=[],r=[],o=[],a=new P,l=new lt;for(let d=0;d<=e;d++){const g=d/e;i[d]=this.getTangentAt(g,new P)}r[0]=new P,o[0]=new P;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(gt(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(gt(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],d*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Wc extends mi{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new me){const n=t,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Qp extends Wc{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Xc(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,i(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return s+e*r+t*o+n*a}}}const Vo=new P,al=new Xc,ll=new Xc,cl=new Xc;class aa extends mi{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new P){const n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(Vo.subVectors(i[0],i[1]).add(i[0]),c=Vo);const u=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Vo.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Vo),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),al.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,x,m),ll.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,x,m),cl.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(al.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),ll.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),cl.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(al.calc(l),ll.calc(l),cl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new P().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function $h(s,e,t,n,i){const r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function em(s,e){const t=1-s;return t*t*e}function tm(s,e){return 2*(1-s)*s*e}function nm(s,e){return s*s*e}function Kr(s,e,t,n){return em(s,e)+tm(s,t)+nm(s,n)}function im(s,e){const t=1-s;return t*t*t*e}function sm(s,e){const t=1-s;return 3*t*t*s*e}function rm(s,e){return 3*(1-s)*s*s*e}function om(s,e){return s*s*s*e}function jr(s,e,t,n,i){return im(s,e)+sm(s,t)+rm(s,n)+om(s,i)}class Ff extends mi{constructor(e=new me,t=new me,n=new me,i=new me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new me){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(jr(e,i.x,r.x,o.x,a.x),jr(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class am extends mi{constructor(e=new P,t=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new P){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(jr(e,i.x,r.x,o.x,a.x),jr(e,i.y,r.y,o.y,a.y),jr(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Of extends mi{constructor(e=new me,t=new me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new me){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class lm extends mi{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Bf extends mi{constructor(e=new me,t=new me,n=new me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new me){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Kr(e,i.x,r.x,o.x),Kr(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class oo extends mi{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Kr(e,i.x,r.x,o.x),Kr(e,i.y,r.y,o.y),Kr(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class zf extends mi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new me){const n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set($h(a,l.x,c.x,h.x,u.x),$h(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new me().fromArray(i))}return this}}var ga=Object.freeze({__proto__:null,ArcCurve:Qp,CatmullRomCurve3:aa,CubicBezierCurve:Ff,CubicBezierCurve3:am,EllipseCurve:Wc,LineCurve:Of,LineCurve3:lm,QuadraticBezierCurve:Bf,QuadraticBezierCurve3:oo,SplineCurve:zf});class cm extends mi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ga[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new ga[i.type]().fromJSON(i))}return this}}class Jh extends cm{constructor(e){super(),this.type="Path",this.currentPoint=new me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Of(this.currentPoint.clone(),new me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new Bf(this.currentPoint.clone(),new me(e,t),new me(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){const a=new Ff(this.currentPoint.clone(),new me(e,t),new me(n,i),new me(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new zf(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,r,o,a,l),this}absellipse(e,t,n,i,r,o,a,l){const c=new Wc(e,t,n,i,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Sa extends Qt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const r=[],o=[],a=[],l=[],c=new P,h=new me;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){const d=n+u/t*i;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new yt(o,3)),this.setAttribute("normal",new yt(a,3)),this.setAttribute("uv",new yt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Sa(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Pt extends Qt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],f=[],d=[];let g=0;const x=[],m=n/2;let p=0;b(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new yt(u,3)),this.setAttribute("normal",new yt(f,3)),this.setAttribute("uv",new yt(d,2));function b(){const _=new P,I=new P;let L=0;const w=(t-e)/n;for(let C=0;C<=r;C++){const M=[],y=C/r,N=y*(t-e)+e;for(let B=0;B<=i;B++){const H=B/i,q=H*l+a,se=Math.sin(q),J=Math.cos(q);I.x=N*se,I.y=-y*n+m,I.z=N*J,u.push(I.x,I.y,I.z),_.set(se,w,J).normalize(),f.push(_.x,_.y,_.z),d.push(H,1-y),M.push(g++)}x.push(M)}for(let C=0;C<i;C++)for(let M=0;M<r;M++){const y=x[M][C],N=x[M+1][C],B=x[M+1][C+1],H=x[M][C+1];(e>0||M!==0)&&(h.push(y,N,H),L+=3),(t>0||M!==r-1)&&(h.push(N,B,H),L+=3)}c.addGroup(p,L,0),p+=L}function v(_){const I=g,L=new me,w=new P;let C=0;const M=_===!0?e:t,y=_===!0?1:-1;for(let B=1;B<=i;B++)u.push(0,m*y,0),f.push(0,y,0),d.push(.5,.5),g++;const N=g;for(let B=0;B<=i;B++){const q=B/i*l+a,se=Math.cos(q),J=Math.sin(q);w.x=M*J,w.y=m*y,w.z=M*se,u.push(w.x,w.y,w.z),f.push(0,y,0),L.x=se*.5+.5,L.y=J*.5*y+.5,d.push(L.x,L.y),g++}for(let B=0;B<i;B++){const H=I+B,q=N+B;_===!0?h.push(q,q+1,H):h.push(q+1,q,H),C+=3}c.addGroup(p,C,_===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Gn extends Pt{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Gn(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ta extends Qt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new yt(r,3)),this.setAttribute("normal",new yt(r.slice(),3)),this.setAttribute("uv",new yt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(b){const v=new P,_=new P,I=new P;for(let L=0;L<t.length;L+=3)d(t[L+0],v),d(t[L+1],_),d(t[L+2],I),l(v,_,I,b)}function l(b,v,_,I){const L=I+1,w=[];for(let C=0;C<=L;C++){w[C]=[];const M=b.clone().lerp(_,C/L),y=v.clone().lerp(_,C/L),N=L-C;for(let B=0;B<=N;B++)B===0&&C===L?w[C][B]=M:w[C][B]=M.clone().lerp(y,B/N)}for(let C=0;C<L;C++)for(let M=0;M<2*(L-C)-1;M++){const y=Math.floor(M/2);M%2===0?(f(w[C][y+1]),f(w[C+1][y]),f(w[C][y])):(f(w[C][y+1]),f(w[C+1][y+1]),f(w[C+1][y]))}}function c(b){const v=new P;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(b),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function h(){const b=new P;for(let v=0;v<r.length;v+=3){b.x=r[v+0],b.y=r[v+1],b.z=r[v+2];const _=m(b)/2/Math.PI+.5,I=p(b)/Math.PI+.5;o.push(_,1-I)}g(),u()}function u(){for(let b=0;b<o.length;b+=6){const v=o[b+0],_=o[b+2],I=o[b+4],L=Math.max(v,_,I),w=Math.min(v,_,I);L>.9&&w<.1&&(v<.2&&(o[b+0]+=1),_<.2&&(o[b+2]+=1),I<.2&&(o[b+4]+=1))}}function f(b){r.push(b.x,b.y,b.z)}function d(b,v){const _=b*3;v.x=e[_+0],v.y=e[_+1],v.z=e[_+2]}function g(){const b=new P,v=new P,_=new P,I=new P,L=new me,w=new me,C=new me;for(let M=0,y=0;M<r.length;M+=9,y+=6){b.set(r[M+0],r[M+1],r[M+2]),v.set(r[M+3],r[M+4],r[M+5]),_.set(r[M+6],r[M+7],r[M+8]),L.set(o[y+0],o[y+1]),w.set(o[y+2],o[y+3]),C.set(o[y+4],o[y+5]),I.copy(b).add(v).add(_).divideScalar(3);const N=m(I);x(L,y+0,b,N),x(w,y+2,v,N),x(C,y+4,_,N)}}function x(b,v,_,I){I<0&&b.x===1&&(o[v]=b.x-1),_.x===0&&_.z===0&&(o[v]=I/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ta(e.vertices,e.indices,e.radius,e.details)}}const Wo=new P,Xo=new P,hl=new P,qo=new Hn;class hm extends Qt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const i=Math.pow(10,4),r=Math.cos(rr*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),f={},d=[];for(let g=0;g<l;g+=3){o?(c[0]=o.getX(g),c[1]=o.getX(g+1),c[2]=o.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);const{a:x,b:m,c:p}=qo;if(x.fromBufferAttribute(a,c[0]),m.fromBufferAttribute(a,c[1]),p.fromBufferAttribute(a,c[2]),qo.getNormal(hl),u[0]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,u[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,u[2]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let b=0;b<3;b++){const v=(b+1)%3,_=u[b],I=u[v],L=qo[h[b]],w=qo[h[v]],C=`${_}_${I}`,M=`${I}_${_}`;M in f&&f[M]?(hl.dot(f[M].normal)<=r&&(d.push(L.x,L.y,L.z),d.push(w.x,w.y,w.z)),f[M]=null):C in f||(f[C]={index0:c[b],index1:c[v],normal:hl.clone()})}}for(const g in f)if(f[g]){const{index0:x,index1:m}=f[g];Wo.fromBufferAttribute(a,x),Xo.fromBufferAttribute(a,m),d.push(Wo.x,Wo.y,Wo.z),d.push(Xo.x,Xo.y,Xo.z)}this.setAttribute("position",new yt(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class pc extends Jh{constructor(e){super(e),this.uuid=Kn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new Jh().fromJSON(i))}return this}}const um={triangulate:function(s,e,t=2){const n=e&&e.length,i=n?e[0]*t:s.length;let r=kf(s,0,i,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,f,d;if(n&&(r=gm(s,e,r,t)),s.length>80*t){a=c=s[0],l=h=s[1];for(let g=t;g<i;g+=t)u=s[g],f=s[g+1],u<a&&(a=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-a,h-l),d=d!==0?32767/d:0}return ao(r,o,t,a,l,d,0),o}};function kf(s,e,t,n,i){let r,o;if(i===Am(s,e,t,n)>0)for(r=e;r<t;r+=n)o=Qh(r,s[r],s[r+1],o);else for(r=t-n;r>=e;r-=n)o=Qh(r,s[r],s[r+1],o);return o&&wa(o,o.next)&&(co(o),o=o.next),o}function bs(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(wa(t,t.next)||en(t.prev,t,t.next)===0)){if(co(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ao(s,e,t,n,i,r,o){if(!s)return;!o&&r&&Mm(s,n,i,r);let a=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?dm(s,n,i,r):fm(s)){e.push(l.i/t|0),e.push(s.i/t|0),e.push(c.i/t|0),co(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=pm(bs(s),e,t),ao(s,e,t,n,i,r,2)):o===2&&mm(s,e,t,n,i,r):ao(bs(s),e,t,n,i,r,1);break}}}function fm(s){const e=s.prev,t=s,n=s.next;if(en(e,t,n)>=0)return!1;const i=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=i<r?i<o?i:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,f=i>r?i>o?i:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c;let g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Qs(i,a,r,l,o,c,g.x,g.y)&&en(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function dm(s,e,t,n){const i=s.prev,r=s,o=s.next;if(en(i,r,o)>=0)return!1;const a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,f=o.y,d=a<l?a<c?a:c:l<c?l:c,g=h<u?h<f?h:f:u<f?u:f,x=a>l?a>c?a:c:l>c?l:c,m=h>u?h>f?h:f:u>f?u:f,p=mc(d,g,e,t,n),b=mc(x,m,e,t,n);let v=s.prevZ,_=s.nextZ;for(;v&&v.z>=p&&_&&_.z<=b;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==i&&v!==o&&Qs(a,h,l,u,c,f,v.x,v.y)&&en(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==i&&_!==o&&Qs(a,h,l,u,c,f,_.x,_.y)&&en(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=p;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==i&&v!==o&&Qs(a,h,l,u,c,f,v.x,v.y)&&en(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=b;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==i&&_!==o&&Qs(a,h,l,u,c,f,_.x,_.y)&&en(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function pm(s,e,t){let n=s;do{const i=n.prev,r=n.next.next;!wa(i,r)&&Gf(i,n,n.next,r)&&lo(i,r)&&lo(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),co(n),co(n.next),n=s=r),n=n.next}while(n!==s);return bs(n)}function mm(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&wm(o,a)){let l=Hf(o,a);o=bs(o,o.next),l=bs(l,l.next),ao(o,e,t,n,i,r,0),ao(l,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function gm(s,e,t,n){const i=[];let r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*n,l=r<o-1?e[r+1]*n:s.length,c=kf(s,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(Tm(c));for(i.sort(xm),r=0;r<i.length;r++)t=_m(i[r],t);return t}function xm(s,e){return s.x-e.x}function _m(s,e){const t=vm(s,e);if(!t)return e;const n=Hf(t,s);return bs(n,n.next),bs(t,t.next)}function vm(s,e){let t=e,n=-1/0,i;const r=s.x,o=s.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){const f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>n&&(n=f,i=t.x<t.next.x?t:t.next,f===r))return i}t=t.next}while(t!==e);if(!i)return null;const a=i,l=i.x,c=i.y;let h=1/0,u;t=i;do r>=t.x&&t.x>=l&&r!==t.x&&Qs(o<c?r:n,o,l,c,o<c?n:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),lo(t,s)&&(u<h||u===h&&(t.x>i.x||t.x===i.x&&ym(i,t)))&&(i=t,h=u)),t=t.next;while(t!==a);return i}function ym(s,e){return en(s.prev,s,e.prev)<0&&en(e.next,s,s.next)<0}function Mm(s,e,t,n){let i=s;do i.z===0&&(i.z=mc(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Sm(i)}function Sm(s){let e,t,n,i,r,o,a,l,c=1;do{for(t=s,s=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;t=n}r.nextZ=null,c*=2}while(o>1);return s}function mc(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Tm(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Qs(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function wm(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!bm(s,e)&&(lo(s,e)&&lo(e,s)&&Em(s,e)&&(en(s.prev,s,e.prev)||en(s,e.prev,e))||wa(s,e)&&en(s.prev,s,s.next)>0&&en(e.prev,e,e.next)>0)}function en(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function wa(s,e){return s.x===e.x&&s.y===e.y}function Gf(s,e,t,n){const i=Ko(en(s,e,t)),r=Ko(en(s,e,n)),o=Ko(en(t,n,s)),a=Ko(en(t,n,e));return!!(i!==r&&o!==a||i===0&&Yo(s,t,e)||r===0&&Yo(s,n,e)||o===0&&Yo(t,s,n)||a===0&&Yo(t,e,n))}function Yo(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Ko(s){return s>0?1:s<0?-1:0}function bm(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Gf(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function lo(s,e){return en(s.prev,s,s.next)<0?en(s,e,s.next)>=0&&en(s,s.prev,e)>=0:en(s,e,s.prev)<0||en(s,s.next,e)<0}function Em(s,e){let t=s,n=!1;const i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Hf(s,e){const t=new gc(s.i,s.x,s.y),n=new gc(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Qh(s,e,t,n){const i=new gc(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function co(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function gc(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Am(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class Zr{static area(e){const t=e.length;let n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return Zr.area(e)<0}static triangulateShape(e,t){const n=[],i=[],r=[];eu(e),tu(n,e);let o=e.length;t.forEach(eu);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,tu(n,t[l]);const a=um.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function eu(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function tu(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class xa extends Qt{constructor(e=new pc([new me(.5,.5),new me(-.5,.5),new me(-.5,-.5),new me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],r=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];o(c)}this.setAttribute("position",new yt(i,3)),this.setAttribute("uv",new yt(r,2)),this.computeVertexNormals();function o(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:Rm;let v,_=!1,I,L,w,C;p&&(v=p.getSpacedPoints(h),_=!0,f=!1,I=p.computeFrenetFrames(h,!1),L=new P,w=new P,C=new P),f||(m=0,d=0,g=0,x=0);const M=a.extractPoints(c);let y=M.shape;const N=M.holes;if(!Zr.isClockWise(y)){y=y.reverse();for(let V=0,Y=N.length;V<Y;V++){const S=N[V];Zr.isClockWise(S)&&(N[V]=S.reverse())}}const H=Zr.triangulateShape(y,N),q=y;for(let V=0,Y=N.length;V<Y;V++){const S=N[V];y=y.concat(S)}function se(V,Y,S){return Y||console.error("THREE.ExtrudeGeometry: vec does not exist"),V.clone().addScaledVector(Y,S)}const J=y.length,le=H.length;function te(V,Y,S){let ie,K,Q;const ee=V.x-Y.x,$=V.y-Y.y,ge=S.x-V.x,R=S.y-V.y,T=ee*ee+$*$,k=ee*R-$*ge;if(Math.abs(k)>Number.EPSILON){const j=Math.sqrt(T),fe=Math.sqrt(ge*ge+R*R),re=Y.x-$/j,Oe=Y.y+ee/j,Ce=S.x-R/fe,Fe=S.y+ge/fe,xt=((Ce-re)*R-(Fe-Oe)*ge)/(ee*R-$*ge);ie=re+ee*xt-V.x,K=Oe+$*xt-V.y;const Me=ie*ie+K*K;if(Me<=2)return new me(ie,K);Q=Math.sqrt(Me/2)}else{let j=!1;ee>Number.EPSILON?ge>Number.EPSILON&&(j=!0):ee<-Number.EPSILON?ge<-Number.EPSILON&&(j=!0):Math.sign($)===Math.sign(R)&&(j=!0),j?(ie=-$,K=ee,Q=Math.sqrt(T)):(ie=ee,K=$,Q=Math.sqrt(T/2))}return new me(ie/Q,K/Q)}const we=[];for(let V=0,Y=q.length,S=Y-1,ie=V+1;V<Y;V++,S++,ie++)S===Y&&(S=0),ie===Y&&(ie=0),we[V]=te(q[V],q[S],q[ie]);const be=[];let Re,$e=we.concat();for(let V=0,Y=N.length;V<Y;V++){const S=N[V];Re=[];for(let ie=0,K=S.length,Q=K-1,ee=ie+1;ie<K;ie++,Q++,ee++)Q===K&&(Q=0),ee===K&&(ee=0),Re[ie]=te(S[ie],S[Q],S[ee]);be.push(Re),$e=$e.concat(Re)}for(let V=0;V<m;V++){const Y=V/m,S=d*Math.cos(Y*Math.PI/2),ie=g*Math.sin(Y*Math.PI/2)+x;for(let K=0,Q=q.length;K<Q;K++){const ee=se(q[K],we[K],ie);ye(ee.x,ee.y,-S)}for(let K=0,Q=N.length;K<Q;K++){const ee=N[K];Re=be[K];for(let $=0,ge=ee.length;$<ge;$++){const R=se(ee[$],Re[$],ie);ye(R.x,R.y,-S)}}}const ut=g+x;for(let V=0;V<J;V++){const Y=f?se(y[V],$e[V],ut):y[V];_?(w.copy(I.normals[0]).multiplyScalar(Y.x),L.copy(I.binormals[0]).multiplyScalar(Y.y),C.copy(v[0]).add(w).add(L),ye(C.x,C.y,C.z)):ye(Y.x,Y.y,0)}for(let V=1;V<=h;V++)for(let Y=0;Y<J;Y++){const S=f?se(y[Y],$e[Y],ut):y[Y];_?(w.copy(I.normals[V]).multiplyScalar(S.x),L.copy(I.binormals[V]).multiplyScalar(S.y),C.copy(v[V]).add(w).add(L),ye(C.x,C.y,C.z)):ye(S.x,S.y,u/h*V)}for(let V=m-1;V>=0;V--){const Y=V/m,S=d*Math.cos(Y*Math.PI/2),ie=g*Math.sin(Y*Math.PI/2)+x;for(let K=0,Q=q.length;K<Q;K++){const ee=se(q[K],we[K],ie);ye(ee.x,ee.y,u+S)}for(let K=0,Q=N.length;K<Q;K++){const ee=N[K];Re=be[K];for(let $=0,ge=ee.length;$<ge;$++){const R=se(ee[$],Re[$],ie);_?ye(R.x,R.y+v[h-1].y,v[h-1].x+S):ye(R.x,R.y,u+S)}}}ae(),Se();function ae(){const V=i.length/3;if(f){let Y=0,S=J*Y;for(let ie=0;ie<le;ie++){const K=H[ie];ze(K[2]+S,K[1]+S,K[0]+S)}Y=h+m*2,S=J*Y;for(let ie=0;ie<le;ie++){const K=H[ie];ze(K[0]+S,K[1]+S,K[2]+S)}}else{for(let Y=0;Y<le;Y++){const S=H[Y];ze(S[2],S[1],S[0])}for(let Y=0;Y<le;Y++){const S=H[Y];ze(S[0]+J*h,S[1]+J*h,S[2]+J*h)}}n.addGroup(V,i.length/3-V,0)}function Se(){const V=i.length/3;let Y=0;Ue(q,Y),Y+=q.length;for(let S=0,ie=N.length;S<ie;S++){const K=N[S];Ue(K,Y),Y+=K.length}n.addGroup(V,i.length/3-V,1)}function Ue(V,Y){let S=V.length;for(;--S>=0;){const ie=S;let K=S-1;K<0&&(K=V.length-1);for(let Q=0,ee=h+m*2;Q<ee;Q++){const $=J*Q,ge=J*(Q+1),R=Y+ie+$,T=Y+K+$,k=Y+K+ge,j=Y+ie+ge;Ze(R,T,k,j)}}}function ye(V,Y,S){l.push(V),l.push(Y),l.push(S)}function ze(V,Y,S){he(V),he(Y),he(S);const ie=i.length/3,K=b.generateTopUV(n,i,ie-3,ie-2,ie-1);ue(K[0]),ue(K[1]),ue(K[2])}function Ze(V,Y,S,ie){he(V),he(Y),he(ie),he(Y),he(S),he(ie);const K=i.length/3,Q=b.generateSideWallUV(n,i,K-6,K-3,K-2,K-1);ue(Q[0]),ue(Q[1]),ue(Q[3]),ue(Q[1]),ue(Q[2]),ue(Q[3])}function he(V){i.push(l[V*3+0]),i.push(l[V*3+1]),i.push(l[V*3+2])}function ue(V){r.push(V.x),r.push(V.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Cm(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new ga[i.type]().fromJSON(i)),new xa(n,e.options)}}const Rm={generateTopUV:function(s,e,t,n,i){const r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new me(r,o),new me(a,l),new me(c,h)]},generateSideWallUV:function(s,e,t,n,i,r){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[i*3],d=e[i*3+1],g=e[i*3+2],x=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new me(o,1-l),new me(c,1-u),new me(f,1-g),new me(x,1-p)]:[new me(a,1-l),new me(h,1-u),new me(d,1-g),new me(m,1-p)]}};function Cm(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class ar extends Ta{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ar(e.radius,e.detail)}}class _n extends Ta{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new _n(e.radius,e.detail)}}class rn extends Qt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=e/a,f=t/l,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){const b=p*f-o;for(let v=0;v<c;v++){const _=v*u-r;g.push(_,-b,0),x.push(0,0,1),m.push(v/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<a;b++){const v=b+c*p,_=b+c*(p+1),I=b+1+c*(p+1),L=b+1+c*p;d.push(v,_,L),d.push(_,I,L)}this.setIndex(d),this.setAttribute("position",new yt(g,3)),this.setAttribute("normal",new yt(x,3)),this.setAttribute("uv",new yt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rn(e.width,e.height,e.widthSegments,e.heightSegments)}}class $i extends Qt{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],h=[];let u=e;const f=(t-e)/i,d=new P,g=new me;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){const p=r+m/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,h.push(g.x,g.y)}u+=f}for(let x=0;x<i;x++){const m=x*(n+1);for(let p=0;p<n;p++){const b=p+m,v=b,_=b+n+1,I=b+n+2,L=b+1;a.push(v,_,L),a.push(_,I,L)}}this.setIndex(a),this.setAttribute("position",new yt(l,3)),this.setAttribute("normal",new yt(c,3)),this.setAttribute("uv",new yt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class mn extends Qt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new P,f=new P,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){const b=[],v=p/n;let _=0;p===0&&o===0?_=.5/t:p===n&&l===Math.PI&&(_=-.5/t);for(let I=0;I<=t;I++){const L=I/t;u.x=-e*Math.cos(i+L*r)*Math.sin(o+v*a),u.y=e*Math.cos(o+v*a),u.z=e*Math.sin(i+L*r)*Math.sin(o+v*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(L+_,1-v),b.push(c++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<t;b++){const v=h[p][b+1],_=h[p][b],I=h[p+1][b],L=h[p+1][b+1];(p!==0||o>0)&&d.push(v,_,L),(p!==n-1||l<Math.PI)&&d.push(_,I,L)}this.setIndex(d),this.setAttribute("position",new yt(g,3)),this.setAttribute("normal",new yt(x,3)),this.setAttribute("uv",new yt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Qi extends Qt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],l=[],c=[],h=new P,u=new P,f=new P;for(let d=0;d<=n;d++)for(let g=0;g<=i;g++){const x=g/i*r,m=d/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/i),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=i;g++){const x=(i+1)*d+g-1,m=(i+1)*(d-1)+g-1,p=(i+1)*(d-1)+g,b=(i+1)*d+g;o.push(x,m,b),o.push(m,p,b)}this.setIndex(o),this.setAttribute("position",new yt(a,3)),this.setAttribute("normal",new yt(l,3)),this.setAttribute("uv",new yt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qi(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class ts extends Qt{constructor(e=new oo(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new P,l=new P,c=new me;let h=new P;const u=[],f=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new yt(u,3)),this.setAttribute("normal",new yt(f,3)),this.setAttribute("uv",new yt(d,2));function x(){for(let v=0;v<t;v++)m(v);m(r===!1?t:0),b(),p()}function m(v){h=e.getPointAt(v/t,h);const _=o.normals[v],I=o.binormals[v];for(let L=0;L<=i;L++){const w=L/i*Math.PI*2,C=Math.sin(w),M=-Math.cos(w);l.x=M*_.x+C*I.x,l.y=M*_.y+C*I.y,l.z=M*_.z+C*I.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=t;v++)for(let _=1;_<=i;_++){const I=(i+1)*(v-1)+(_-1),L=(i+1)*v+(_-1),w=(i+1)*v+_,C=(i+1)*(v-1)+_;g.push(I,L,C),g.push(L,w,C)}}function b(){for(let v=0;v<=t;v++)for(let _=0;_<=i;_++)c.x=v/t,c.y=_/i,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new ts(new ga[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Pm extends tn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class qc extends Zn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fc,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class gi extends qc{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new me(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return gt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new pe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Lm extends Zn{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new pe(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fc,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class Im extends Zn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Dm extends Zn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function jo(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Nm(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Um(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function nu(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function Vf(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}class fo{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Fm extends fo{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fh,endingEnd:fh}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case dh:r=e,a=2*t-n;break;case ph:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case dh:o=e,l=2*n-t;break;case ph:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}const c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(i-t),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,b=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,v=(-1-d)*m+(1.5+d)*x+.5*g,_=d*m-d*x;for(let I=0;I!==a;++I)r[I]=p*o[h+I]+b*o[c+I]+v*o[l+I]+_*o[u+I];return r}}class Om extends fo{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}}class Bm extends fo{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class xi{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=jo(t,this.TimeBufferType),this.values=jo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:jo(e.times,Array),values:jo(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Bm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Om(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Fm(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case to:t=this.InterpolantFactoryMethodDiscrete;break;case no:t=this.InterpolantFactoryMethodLinear;break;case Fa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return to;case this.InterpolantFactoryMethodLinear:return no;case this.InterpolantFactoryMethodSmooth:return Fa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&Nm(i))for(let a=0,l=i.length;a!==l;++a){const c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Fa,r=e.length-1;let o=1;for(let a=1;a<r;++a){let l=!1;const c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{const u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){const x=t[u+g];if(x!==t[f+g]||x!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];const u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}xi.prototype.TimeBufferType=Float32Array;xi.prototype.ValueBufferType=Float32Array;xi.prototype.DefaultInterpolation=no;class Sr extends xi{constructor(e,t,n){super(e,t,n)}}Sr.prototype.ValueTypeName="bool";Sr.prototype.ValueBufferType=Array;Sr.prototype.DefaultInterpolation=to;Sr.prototype.InterpolantFactoryMethodLinear=void 0;Sr.prototype.InterpolantFactoryMethodSmooth=void 0;class Wf extends xi{}Wf.prototype.ValueTypeName="color";class xr extends xi{}xr.prototype.ValueTypeName="number";class zm extends fo{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t);let c=e*a;for(let h=c+a;c!==h;c+=4)is.slerpFlat(r,0,o,c-a,o,c,l);return r}}class _r extends xi{InterpolantFactoryMethodLinear(e){return new zm(this.times,this.values,this.getValueSize(),e)}}_r.prototype.ValueTypeName="quaternion";_r.prototype.InterpolantFactoryMethodSmooth=void 0;class Tr extends xi{constructor(e,t,n){super(e,t,n)}}Tr.prototype.ValueTypeName="string";Tr.prototype.ValueBufferType=Array;Tr.prototype.DefaultInterpolation=to;Tr.prototype.InterpolantFactoryMethodLinear=void 0;Tr.prototype.InterpolantFactoryMethodSmooth=void 0;class vr extends xi{}vr.prototype.ValueTypeName="vector";class km{constructor(e="",t=-1,n=[],i=Vd){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Kn(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Hm(n[o]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(xi.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);const h=Um(l);l=nu(l,1,h),c=nu(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new xr(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){const c=e[a],h=c.name.match(r);if(h&&h.length>1){const u=h[1];let f=i[u];f||(i[u]=f=[]),f.push(c)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,f,d,g,x){if(d.length!==0){const m=[],p=[];Vf(d,m,p,g),m.length!==0&&x.push(new u(f,m,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let u=0;u<c.length;u++){const f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const d={};let g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let x=0;x<f[g].morphTargets.length;x++)d[f[g].morphTargets[x]]=-1;for(const x in d){const m=[],p=[];for(let b=0;b!==f[g].morphTargets.length;++b){const v=f[g];m.push(v.time),p.push(v.morphTarget===x?1:0)}i.push(new xr(".morphTargetInfluence["+x+"]",m,p))}l=d.length*o}else{const d=".bones["+t[u].name+"]";n(vr,d+".position",f,"pos",i),n(_r,d+".quaternion",f,"rot",i),n(vr,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Gm(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return xr;case"vector":case"vector2":case"vector3":case"vector4":return vr;case"color":return Wf;case"quaternion":return _r;case"bool":case"boolean":return Sr;case"string":return Tr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Hm(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Gm(s.type);if(s.times===void 0){const t=[],n=[];Vf(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}const es={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class Vm{constructor(e,t,n){const i=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){const d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}}const Wm=new Vm;class wr{constructor(e){this.manager=e!==void 0?e:Wm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}wr.DEFAULT_MATERIAL_NAME="__DEFAULT";const bi={};class Xm extends Error{constructor(e,t){super(e),this.response=t}}class Xf extends wr{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=es.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(bi[e]!==void 0){bi[e].push({onLoad:t,onProgress:n,onError:i});return}bi[e]=[],bi[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=bi[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0;let x=0;const m=new ReadableStream({start(p){b();function b(){u.read().then(({done:v,value:_})=>{if(v)p.close();else{x+=_.byteLength;const I=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:d});for(let L=0,w=h.length;L<w;L++){const C=h[L];C.onProgress&&C.onProgress(I)}p.enqueue(_),b()}},v=>{p.error(v)})}}});return new Response(m)}else throw new Xm(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{es.add(e,c);const h=bi[e];delete bi[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{const h=bi[e];if(h===void 0)throw this.manager.itemError(e),c;delete bi[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class qm extends wr{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=es.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;const a=io("img");function l(){h(),es.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),i&&i(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}}class Ym extends wr{constructor(e){super(e)}load(e,t,n,i){const r=new hn,o=new qm(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class ba extends jt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new pe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Km extends ba{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const ul=new lt,iu=new P,su=new P;class Yc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gc,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new Ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;iu.setFromMatrixPosition(e.matrixWorld),t.position.copy(iu),su.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(su),t.updateMatrixWorld(),ul.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ul),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ul)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class jm extends Yc{constructor(){super(new Cn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=mr*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Zm extends ba{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.target=new jt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new jm}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const ru=new lt,Vr=new P,fl=new P;class $m extends Yc{constructor(){super(new Cn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new me(4,2),this._viewportCount=6,this._viewports=[new Ot(2,1,1,1),new Ot(0,1,1,1),new Ot(3,1,1,1),new Ot(1,1,1,1),new Ot(3,0,1,1),new Ot(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Vr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Vr),fl.copy(n.position),fl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(fl),n.updateMatrixWorld(),i.makeTranslation(-Vr.x,-Vr.y,-Vr.z),ru.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ru)}}class Jm extends ba{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new $m}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Ea extends Af{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Qm extends Yc{constructor(){super(new Ea(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class qf extends ba{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.target=new jt,this.shadow=new Qm}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class $r{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class e0 extends wr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=es.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return es.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),es.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});es.add(e,l),r.manager.itemStart(e)}}class t0 extends Cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Yf{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=ou(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=ou();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function ou(){return performance.now()}const Kc="\\[\\]\\.:\\/",n0=new RegExp("["+Kc+"]","g"),jc="[^"+Kc+"]",i0="[^"+Kc.replace("\\.","")+"]",s0=/((?:WC+[\/:])*)/.source.replace("WC",jc),r0=/(WCOD+)?/.source.replace("WCOD",i0),o0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jc),a0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jc),l0=new RegExp("^"+s0+r0+o0+a0+"$"),c0=["material","materials","bones","map"];class h0{constructor(e,t,n){const i=n||Ht.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Ht{constructor(e,t,n){this.path=t,this.parsedPath=n||Ht.parseTrackName(t),this.node=Ht.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new Ht.Composite(e,t,n):new Ht(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(n0,"")}static parseTrackName(e){const t=l0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);c0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=Ht.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const o=e[i];if(o===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Ht.Composite=h0;Ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ht.prototype.GetterByBindingType=[Ht.prototype._getValue_direct,Ht.prototype._getValue_array,Ht.prototype._getValue_arrayElement,Ht.prototype._getValue_toArray];Ht.prototype.SetterByBindingTypeAndVersioning=[[Ht.prototype._setValue_direct,Ht.prototype._setValue_direct_setNeedsUpdate,Ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_array,Ht.prototype._setValue_array_setNeedsUpdate,Ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_arrayElement,Ht.prototype._setValue_arrayElement_setNeedsUpdate,Ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_fromArray,Ht.prototype._setValue_fromArray_setNeedsUpdate,Ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function au(s,e,t,n){const i=u0(n);switch(t){case uf:return s*e;case df:return s*e;case pf:return s*e*2;case Ic:return s*e/i.components*i.byteLength;case Dc:return s*e/i.components*i.byteLength;case mf:return s*e*2/i.components*i.byteLength;case Nc:return s*e*2/i.components*i.byteLength;case ff:return s*e*3/i.components*i.byteLength;case Wn:return s*e*4/i.components*i.byteLength;case Uc:return s*e*4/i.components*i.byteLength;case na:case ia:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case sa:case ra:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case zl:case Gl:return Math.max(s,16)*Math.max(e,8)/4;case Bl:case kl:return Math.max(s,8)*Math.max(e,8)/2;case Hl:case Vl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Wl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Xl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ql:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Yl:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Kl:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case jl:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Zl:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case $l:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Jl:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Ql:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case ec:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case tc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case nc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case ic:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case sc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case oa:case rc:case oc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case gf:case ac:return Math.ceil(s/4)*Math.ceil(e/4)*8;case lc:case cc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function u0(s){switch(s){case Bi:case lf:return{byteLength:1,components:1};case eo:case cf:case fi:return{byteLength:2,components:1};case Pc:case Lc:return{byteLength:2,components:4};case ws:case Cc:case ri:return{byteLength:4,components:1};case hf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ac}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ac);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Kf(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function f0(s){const e=new WeakMap;function t(a,l){const c=a.array,h=a.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const x=u[d];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var d0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,p0=`#ifdef USE_ALPHAHASH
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
#endif`,m0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,g0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,x0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,v0=`#ifdef USE_AOMAP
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
#endif`,y0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,M0=`#ifdef USE_BATCHING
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
#endif`,S0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,T0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,w0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,b0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,E0=`#ifdef USE_IRIDESCENCE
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
#endif`,A0=`#ifdef USE_BUMPMAP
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
#endif`,R0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,C0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,P0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,I0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,D0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,N0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,U0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,F0=`#define PI 3.141592653589793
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
} // validated`,O0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,B0=`vec3 transformedNormal = objectNormal;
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
#endif`,z0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,k0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,G0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,H0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,V0="gl_FragColor = linearToOutputTexel( gl_FragColor );",W0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,X0=`#ifdef USE_ENVMAP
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
#endif`,q0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Y0=`#ifdef USE_ENVMAP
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
#endif`,K0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,j0=`#ifdef USE_ENVMAP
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
#endif`,Z0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,J0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Q0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,eg=`#ifdef USE_GRADIENTMAP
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
}`,tg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ng=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sg=`uniform bool receiveShadow;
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
#endif`,rg=`#ifdef USE_ENVMAP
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
#endif`,og=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hg=`PhysicalMaterial material;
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
#endif`,ug=`struct PhysicalMaterial {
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
}`,fg=`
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
#endif`,dg=`#if defined( RE_IndirectDiffuse )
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
#endif`,pg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_g=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sg=`#if defined( USE_POINTS_UV )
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
#endif`,Tg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Eg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ag=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rg=`#ifdef USE_MORPHTARGETS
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
#endif`,Cg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Lg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ig=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ng=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ug=`#ifdef USE_NORMALMAP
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
#endif`,Fg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Og=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Kg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,jg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$g=`float getShadowMask() {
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
}`,Jg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qg=`#ifdef USE_SKINNING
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
#endif`,ex=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tx=`#ifdef USE_SKINNING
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
#endif`,nx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ix=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ox=`#ifdef USE_TRANSMISSION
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
#endif`,ax=`#ifdef USE_TRANSMISSION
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
#endif`,lx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ux=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const fx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dx=`uniform sampler2D t2D;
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
}`,px=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_x=`#include <common>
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
}`,vx=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,yx=`#define DISTANCE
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
}`,Mx=`#define DISTANCE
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
}`,Sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wx=`uniform float scale;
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
}`,bx=`uniform vec3 diffuse;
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
}`,Ex=`#include <common>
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
}`,Ax=`uniform vec3 diffuse;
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
}`,Rx=`#define LAMBERT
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
}`,Cx=`#define LAMBERT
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
}`,Px=`#define MATCAP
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
}`,Lx=`#define MATCAP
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
}`,Ix=`#define NORMAL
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
}`,Dx=`#define NORMAL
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
}`,Nx=`#define PHONG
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
}`,Ux=`#define PHONG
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
}`,Fx=`#define STANDARD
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
}`,Ox=`#define STANDARD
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
}`,Bx=`#define TOON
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
}`,zx=`#define TOON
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
}`,kx=`uniform float size;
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
}`,Gx=`uniform vec3 diffuse;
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
}`,Hx=`#include <common>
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
}`,Vx=`uniform vec3 color;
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
}`,Wx=`uniform float rotation;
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
}`,Xx=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:d0,alphahash_pars_fragment:p0,alphamap_fragment:m0,alphamap_pars_fragment:g0,alphatest_fragment:x0,alphatest_pars_fragment:_0,aomap_fragment:v0,aomap_pars_fragment:y0,batching_pars_vertex:M0,batching_vertex:S0,begin_vertex:T0,beginnormal_vertex:w0,bsdfs:b0,iridescence_fragment:E0,bumpmap_pars_fragment:A0,clipping_planes_fragment:R0,clipping_planes_pars_fragment:C0,clipping_planes_pars_vertex:P0,clipping_planes_vertex:L0,color_fragment:I0,color_pars_fragment:D0,color_pars_vertex:N0,color_vertex:U0,common:F0,cube_uv_reflection_fragment:O0,defaultnormal_vertex:B0,displacementmap_pars_vertex:z0,displacementmap_vertex:k0,emissivemap_fragment:G0,emissivemap_pars_fragment:H0,colorspace_fragment:V0,colorspace_pars_fragment:W0,envmap_fragment:X0,envmap_common_pars_fragment:q0,envmap_pars_fragment:Y0,envmap_pars_vertex:K0,envmap_physical_pars_fragment:rg,envmap_vertex:j0,fog_vertex:Z0,fog_pars_vertex:$0,fog_fragment:J0,fog_pars_fragment:Q0,gradientmap_pars_fragment:eg,lightmap_pars_fragment:tg,lights_lambert_fragment:ng,lights_lambert_pars_fragment:ig,lights_pars_begin:sg,lights_toon_fragment:og,lights_toon_pars_fragment:ag,lights_phong_fragment:lg,lights_phong_pars_fragment:cg,lights_physical_fragment:hg,lights_physical_pars_fragment:ug,lights_fragment_begin:fg,lights_fragment_maps:dg,lights_fragment_end:pg,logdepthbuf_fragment:mg,logdepthbuf_pars_fragment:gg,logdepthbuf_pars_vertex:xg,logdepthbuf_vertex:_g,map_fragment:vg,map_pars_fragment:yg,map_particle_fragment:Mg,map_particle_pars_fragment:Sg,metalnessmap_fragment:Tg,metalnessmap_pars_fragment:wg,morphinstance_vertex:bg,morphcolor_vertex:Eg,morphnormal_vertex:Ag,morphtarget_pars_vertex:Rg,morphtarget_vertex:Cg,normal_fragment_begin:Pg,normal_fragment_maps:Lg,normal_pars_fragment:Ig,normal_pars_vertex:Dg,normal_vertex:Ng,normalmap_pars_fragment:Ug,clearcoat_normal_fragment_begin:Fg,clearcoat_normal_fragment_maps:Og,clearcoat_pars_fragment:Bg,iridescence_pars_fragment:zg,opaque_fragment:kg,packing:Gg,premultiplied_alpha_fragment:Hg,project_vertex:Vg,dithering_fragment:Wg,dithering_pars_fragment:Xg,roughnessmap_fragment:qg,roughnessmap_pars_fragment:Yg,shadowmap_pars_fragment:Kg,shadowmap_pars_vertex:jg,shadowmap_vertex:Zg,shadowmask_pars_fragment:$g,skinbase_vertex:Jg,skinning_pars_vertex:Qg,skinning_vertex:ex,skinnormal_vertex:tx,specularmap_fragment:nx,specularmap_pars_fragment:ix,tonemapping_fragment:sx,tonemapping_pars_fragment:rx,transmission_fragment:ox,transmission_pars_fragment:ax,uv_pars_fragment:lx,uv_pars_vertex:cx,uv_vertex:hx,worldpos_vertex:ux,background_vert:fx,background_frag:dx,backgroundCube_vert:px,backgroundCube_frag:mx,cube_vert:gx,cube_frag:xx,depth_vert:_x,depth_frag:vx,distanceRGBA_vert:yx,distanceRGBA_frag:Mx,equirect_vert:Sx,equirect_frag:Tx,linedashed_vert:wx,linedashed_frag:bx,meshbasic_vert:Ex,meshbasic_frag:Ax,meshlambert_vert:Rx,meshlambert_frag:Cx,meshmatcap_vert:Px,meshmatcap_frag:Lx,meshnormal_vert:Ix,meshnormal_frag:Dx,meshphong_vert:Nx,meshphong_frag:Ux,meshphysical_vert:Fx,meshphysical_frag:Ox,meshtoon_vert:Bx,meshtoon_frag:zx,points_vert:kx,points_frag:Gx,shadow_vert:Hx,shadow_frag:Vx,sprite_vert:Wx,sprite_frag:Xx},De={common:{diffuse:{value:new pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ft}},envmap:{envMap:{value:null},envMapRotation:{value:new ft},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ft},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0},uvTransform:{value:new ft}},sprite:{diffuse:{value:new pe(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}}},ui={basic:{uniforms:Rn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:Rn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new pe(0)}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:Rn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new pe(0)},specular:{value:new pe(1118481)},shininess:{value:30}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:Rn([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:Rn([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new pe(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:Rn([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:Rn([De.points,De.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:Rn([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:Rn([De.common,De.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:Rn([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:Rn([De.sprite,De.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ft}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distanceRGBA:{uniforms:Rn([De.common,De.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distanceRGBA_vert,fragmentShader:dt.distanceRGBA_frag},shadow:{uniforms:Rn([De.lights,De.fog,{color:{value:new pe(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};ui.physical={uniforms:Rn([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ft},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ft},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ft},sheen:{value:0},sheenColor:{value:new pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ft},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ft},attenuationDistance:{value:0},attenuationColor:{value:new pe(0)},specularColor:{value:new pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ft},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ft}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};const Zo={r:0,b:0,g:0},ps=new di,qx=new lt;function Yx(s,e,t,n,i,r,o){const a=new pe(0);let l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?t:e).get(_)),_}function x(v){let _=!1;const I=g(v);I===null?p(a,l):I&&I.isColor&&(p(I,1),_=!0);const L=s.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(v,_){const I=g(_);I&&(I.isCubeTexture||I.mapping===ya)?(h===void 0&&(h=new O(new Je(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:gr(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,w,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ps.copy(_.backgroundRotation),ps.x*=-1,ps.y*=-1,ps.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(ps.y*=-1,ps.z*=-1),h.material.uniforms.envMap.value=I,h.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(qx.makeRotationFromEuler(ps)),h.material.toneMapped=At.getTransfer(I.colorSpace)!==kt,(u!==I||f!==I.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=I,f=I.version,d=s.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):I&&I.isTexture&&(c===void 0&&(c=new O(new rn(2,2),new tn({name:"BackgroundMaterial",uniforms:gr(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=I,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=At.getTransfer(I.colorSpace)!==kt,I.matrixAutoUpdate===!0&&I.updateMatrix(),c.material.uniforms.uvTransform.value.copy(I.matrix),(u!==I||f!==I.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,u=I,f=I.version,d=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,_){v.getRGB(Zo,Ef(s)),n.buffers.color.setClear(Zo.r,Zo.g,Zo.b,_,o)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),l=_,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(a,l)},render:x,addToRenderList:m,dispose:b}}function Kx(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let r=i,o=!1;function a(y,N,B,H,q){let se=!1;const J=u(H,B,N);r!==J&&(r=J,c(r.object)),se=d(y,H,B,q),se&&g(y,H,B,q),q!==null&&e.update(q,s.ELEMENT_ARRAY_BUFFER),(se||o)&&(o=!1,_(y,N,B,H),q!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function l(){return s.createVertexArray()}function c(y){return s.bindVertexArray(y)}function h(y){return s.deleteVertexArray(y)}function u(y,N,B){const H=B.wireframe===!0;let q=n[y.id];q===void 0&&(q={},n[y.id]=q);let se=q[N.id];se===void 0&&(se={},q[N.id]=se);let J=se[H];return J===void 0&&(J=f(l()),se[H]=J),J}function f(y){const N=[],B=[],H=[];for(let q=0;q<t;q++)N[q]=0,B[q]=0,H[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:B,attributeDivisors:H,object:y,attributes:{},index:null}}function d(y,N,B,H){const q=r.attributes,se=N.attributes;let J=0;const le=B.getAttributes();for(const te in le)if(le[te].location>=0){const be=q[te];let Re=se[te];if(Re===void 0&&(te==="instanceMatrix"&&y.instanceMatrix&&(Re=y.instanceMatrix),te==="instanceColor"&&y.instanceColor&&(Re=y.instanceColor)),be===void 0||be.attribute!==Re||Re&&be.data!==Re.data)return!0;J++}return r.attributesNum!==J||r.index!==H}function g(y,N,B,H){const q={},se=N.attributes;let J=0;const le=B.getAttributes();for(const te in le)if(le[te].location>=0){let be=se[te];be===void 0&&(te==="instanceMatrix"&&y.instanceMatrix&&(be=y.instanceMatrix),te==="instanceColor"&&y.instanceColor&&(be=y.instanceColor));const Re={};Re.attribute=be,be&&be.data&&(Re.data=be.data),q[te]=Re,J++}r.attributes=q,r.attributesNum=J,r.index=H}function x(){const y=r.newAttributes;for(let N=0,B=y.length;N<B;N++)y[N]=0}function m(y){p(y,0)}function p(y,N){const B=r.newAttributes,H=r.enabledAttributes,q=r.attributeDivisors;B[y]=1,H[y]===0&&(s.enableVertexAttribArray(y),H[y]=1),q[y]!==N&&(s.vertexAttribDivisor(y,N),q[y]=N)}function b(){const y=r.newAttributes,N=r.enabledAttributes;for(let B=0,H=N.length;B<H;B++)N[B]!==y[B]&&(s.disableVertexAttribArray(B),N[B]=0)}function v(y,N,B,H,q,se,J){J===!0?s.vertexAttribIPointer(y,N,B,q,se):s.vertexAttribPointer(y,N,B,H,q,se)}function _(y,N,B,H){x();const q=H.attributes,se=B.getAttributes(),J=N.defaultAttributeValues;for(const le in se){const te=se[le];if(te.location>=0){let we=q[le];if(we===void 0&&(le==="instanceMatrix"&&y.instanceMatrix&&(we=y.instanceMatrix),le==="instanceColor"&&y.instanceColor&&(we=y.instanceColor)),we!==void 0){const be=we.normalized,Re=we.itemSize,$e=e.get(we);if($e===void 0)continue;const ut=$e.buffer,ae=$e.type,Se=$e.bytesPerElement,Ue=ae===s.INT||ae===s.UNSIGNED_INT||we.gpuType===Cc;if(we.isInterleavedBufferAttribute){const ye=we.data,ze=ye.stride,Ze=we.offset;if(ye.isInstancedInterleavedBuffer){for(let he=0;he<te.locationSize;he++)p(te.location+he,ye.meshPerAttribute);y.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let he=0;he<te.locationSize;he++)m(te.location+he);s.bindBuffer(s.ARRAY_BUFFER,ut);for(let he=0;he<te.locationSize;he++)v(te.location+he,Re/te.locationSize,ae,be,ze*Se,(Ze+Re/te.locationSize*he)*Se,Ue)}else{if(we.isInstancedBufferAttribute){for(let ye=0;ye<te.locationSize;ye++)p(te.location+ye,we.meshPerAttribute);y.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=we.meshPerAttribute*we.count)}else for(let ye=0;ye<te.locationSize;ye++)m(te.location+ye);s.bindBuffer(s.ARRAY_BUFFER,ut);for(let ye=0;ye<te.locationSize;ye++)v(te.location+ye,Re/te.locationSize,ae,be,Re*Se,Re/te.locationSize*ye*Se,Ue)}}else if(J!==void 0){const be=J[le];if(be!==void 0)switch(be.length){case 2:s.vertexAttrib2fv(te.location,be);break;case 3:s.vertexAttrib3fv(te.location,be);break;case 4:s.vertexAttrib4fv(te.location,be);break;default:s.vertexAttrib1fv(te.location,be)}}}}b()}function I(){C();for(const y in n){const N=n[y];for(const B in N){const H=N[B];for(const q in H)h(H[q].object),delete H[q];delete N[B]}delete n[y]}}function L(y){if(n[y.id]===void 0)return;const N=n[y.id];for(const B in N){const H=N[B];for(const q in H)h(H[q].object),delete H[q];delete N[B]}delete n[y.id]}function w(y){for(const N in n){const B=n[N];if(B[y.id]===void 0)continue;const H=B[y.id];for(const q in H)h(H[q].object),delete H[q];delete B[y.id]}}function C(){M(),o=!0,r!==i&&(r=i,c(r.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:C,resetDefaultState:M,dispose:I,releaseStatesOfGeometry:L,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:m,disableUnusedAttributes:b}}function jx(s,e,t){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,n,1)}function l(c,h,u,f){if(u===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Zx(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const w=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(w){return!(w!==Wn&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){const C=w===fi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==Bi&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==ri&&!C)}function l(w){if(w==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),b=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,L=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:I,maxSamples:L}}function $x(s){const e=this;let t=null,n=0,i=!1,r=!1;const o=new xs,a=new ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):c();else{const b=r?0:n,v=b*4;let _=p.clippingState||null;l.value=_,_=h(g,f,v,d);for(let I=0;I!==v;++I)_[I]=t[I];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){const x=u!==null?u.length:0;let m=null;if(x!==0){if(m=l.value,g!==!0||m===null){const p=d+x*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,_=d;v!==x;++v,_+=4)o.copy(u[v]).applyMatrix4(b,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function Jx(s){let e=new WeakMap;function t(o,a){return a===Fl?o.mapping=ur:a===Ol&&(o.mapping=fr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Fl||a===Ol)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Gp(l.height);return c.fromEquirectangularTexture(s,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const er=4,lu=[.125,.215,.35,.446,.526,.582],ys=20,dl=new Ea,cu=new pe;let pl=null,ml=0,gl=0,xl=!1;const _s=(1+Math.sqrt(5))/2,js=1/_s,hu=[new P(-_s,js,0),new P(_s,js,0),new P(-js,0,_s),new P(js,0,_s),new P(0,_s,-js),new P(0,_s,js),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)];class uu{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){pl=this._renderer.getRenderTarget(),ml=this._renderer.getActiveCubeFace(),gl=this._renderer.getActiveMipmapLevel(),xl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=du(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(pl,ml,gl),this._renderer.xr.enabled=xl,e.scissorTest=!1,$o(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ur||e.mapping===fr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),pl=this._renderer.getRenderTarget(),ml=this._renderer.getActiveCubeFace(),gl=this._renderer.getActiveMipmapLevel(),xl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Vn,minFilter:Vn,generateMipmaps:!1,type:fi,format:Wn,colorSpace:Pn,depthBuffer:!1},i=fu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=fu(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Qx(r)),this._blurMaterial=e_(r,e,t)}return i}_compileMaterial(e){const t=new O(this._lodPlanes[0],e);this._renderer.compile(t,dl)}_sceneToCubeUV(e,t,n,i){const a=new Cn(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(cu),h.toneMapping=Ni,h.autoClear=!1;const d=new Ne({name:"PMREM.Background",side:on,depthWrite:!1,depthTest:!1}),g=new O(new Je,d);let x=!1;const m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,x=!0):(d.color.copy(cu),x=!0);for(let p=0;p<6;p++){const b=p%3;b===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):b===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const v=this._cubeSize;$o(i,b*v,p>2?v:0,v,v),h.setRenderTarget(i),x&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===ur||e.mapping===fr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=pu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=du());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new O(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const l=this._cubeSize;$o(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,dl)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=hu[(i-r-1)%hu.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new O(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ys-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):ys;m>ys&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ys}`);const p=[];let b=0;for(let w=0;w<ys;++w){const C=w/x,M=Math.exp(-C*C/2);p.push(M),w===0?b+=M:w<m&&(b+=2*M)}for(let w=0;w<p.length;w++)p[w]=p[w]/b;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-n;const _=this._sizeLods[i],I=3*_*(i>v-er?i-v+er:0),L=4*(this._cubeSize-_);$o(t,I,L,3*_,2*_),l.setRenderTarget(t),l.render(u,dl)}}function Qx(s){const e=[],t=[],n=[];let i=s;const r=s-er+1+lu.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);t.push(a);let l=1/a;o>s-er?l=lu[o-s+er-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,b=new Float32Array(x*g*d),v=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let L=0;L<d;L++){const w=L%3*2/3-1,C=L>2?0:-1,M=[w,C,0,w+2/3,C,0,w+2/3,C+1,0,w,C,0,w+2/3,C+1,0,w,C+1,0];b.set(M,x*g*L),v.set(f,m*g*L);const y=[L,L,L,L,L,L];_.set(y,p*g*L)}const I=new Qt;I.setAttribute("position",new yn(b,x)),I.setAttribute("uv",new yn(v,m)),I.setAttribute("faceIndex",new yn(_,p)),e.push(I),i>er&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function fu(s,e,t){const n=new jn(s,e,t);return n.texture.mapping=ya,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function $o(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function e_(s,e,t){const n=new Float32Array(ys),i=new P(0,1,0);return new tn({name:"SphericalGaussianBlur",defines:{n:ys,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Zc(),fragmentShader:`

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
		`,blending:Di,depthTest:!1,depthWrite:!1})}function du(){return new tn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zc(),fragmentShader:`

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
		`,blending:Di,depthTest:!1,depthWrite:!1})}function pu(){return new tn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Di,depthTest:!1,depthWrite:!1})}function Zc(){return`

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
	`}function t_(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Fl||l===Ol,h=l===ur||l===fr;if(c||h){let u=e.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new uu(s)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return c&&d&&d.height>0||h&&d&&i(d)?(t===null&&(t=new uu(s)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function n_(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&$s("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function i_(s,e,t,n){const i={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete i[f.id];const d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function l(u){const f=u.attributes;for(const d in f)e.update(f[d],s.ARRAY_BUFFER)}function c(u){const f=[],d=u.index,g=u.attributes.position;let x=0;if(d!==null){const b=d.array;x=d.version;for(let v=0,_=b.length;v<_;v+=3){const I=b[v+0],L=b[v+1],w=b[v+2];f.push(I,L,L,w,w,I)}}else if(g!==void 0){const b=g.array;x=g.version;for(let v=0,_=b.length/3-1;v<_;v+=3){const I=v+0,L=v+1,w=v+2;f.push(I,L,L,w,w,I)}}else return;const m=new(vf(f)?bf:wf)(f,1);m.version=x;const p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function s_(s,e,t){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){s.drawElements(n,d,r,f*o),t.update(d,n,1)}function c(f,d,g){g!==0&&(s.drawElementsInstanced(n,d,r,f*o,g),t.update(d,n,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function u(f,d,g,x){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,g);let p=0;for(let b=0;b<g;b++)p+=d[b]*x[b];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function r_(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function o_(s,e,t){const n=new WeakMap,i=new Ot;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let y=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",y)};var d=y;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],b=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let _=0;g===!0&&(_=1),x===!0&&(_=2),m===!0&&(_=3);let I=a.attributes.position.count*_,L=1;I>e.maxTextureSize&&(L=Math.ceil(I/e.maxTextureSize),I=e.maxTextureSize);const w=new Float32Array(I*L*4*u),C=new Mf(w,I,L,u);C.type=ri,C.needsUpdate=!0;const M=_*4;for(let N=0;N<u;N++){const B=p[N],H=b[N],q=v[N],se=I*L*4*N;for(let J=0;J<B.count;J++){const le=J*M;g===!0&&(i.fromBufferAttribute(B,J),w[se+le+0]=i.x,w[se+le+1]=i.y,w[se+le+2]=i.z,w[se+le+3]=0),x===!0&&(i.fromBufferAttribute(H,J),w[se+le+4]=i.x,w[se+le+5]=i.y,w[se+le+6]=i.z,w[se+le+7]=0),m===!0&&(i.fromBufferAttribute(q,J),w[se+le+8]=i.x,w[se+le+9]=i.y,w[se+le+10]=i.z,w[se+le+11]=q.itemSize===4?i.w:1)}}f={count:u,texture:C,size:new me(I,L)},n.set(a,f),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const x=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(s,"morphTargetBaseInfluence",x),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function a_(s,e,t,n){let i=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}const jf=new hn,mu=new Uf(1,1),Zf=new Mf,$f=new Ep,Jf=new Rf,gu=[],xu=[],_u=new Float32Array(16),vu=new Float32Array(9),yu=new Float32Array(4);function br(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=gu[i];if(r===void 0&&(r=new Float32Array(i),gu[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function un(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function fn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Aa(s,e){let t=xu[e];t===void 0&&(t=new Int32Array(e),xu[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function l_(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function c_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;s.uniform2fv(this.addr,e),fn(t,e)}}function h_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(un(t,e))return;s.uniform3fv(this.addr,e),fn(t,e)}}function u_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;s.uniform4fv(this.addr,e),fn(t,e)}}function f_(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),fn(t,e)}else{if(un(t,n))return;yu.set(n),s.uniformMatrix2fv(this.addr,!1,yu),fn(t,n)}}function d_(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),fn(t,e)}else{if(un(t,n))return;vu.set(n),s.uniformMatrix3fv(this.addr,!1,vu),fn(t,n)}}function p_(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),fn(t,e)}else{if(un(t,n))return;_u.set(n),s.uniformMatrix4fv(this.addr,!1,_u),fn(t,n)}}function m_(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function g_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;s.uniform2iv(this.addr,e),fn(t,e)}}function x_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;s.uniform3iv(this.addr,e),fn(t,e)}}function __(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;s.uniform4iv(this.addr,e),fn(t,e)}}function v_(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function y_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;s.uniform2uiv(this.addr,e),fn(t,e)}}function M_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;s.uniform3uiv(this.addr,e),fn(t,e)}}function S_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;s.uniform4uiv(this.addr,e),fn(t,e)}}function T_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(mu.compareFunction=_f,r=mu):r=jf,t.setTexture2D(e||r,i)}function w_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||$f,i)}function b_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Jf,i)}function E_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Zf,i)}function A_(s){switch(s){case 5126:return l_;case 35664:return c_;case 35665:return h_;case 35666:return u_;case 35674:return f_;case 35675:return d_;case 35676:return p_;case 5124:case 35670:return m_;case 35667:case 35671:return g_;case 35668:case 35672:return x_;case 35669:case 35673:return __;case 5125:return v_;case 36294:return y_;case 36295:return M_;case 36296:return S_;case 35678:case 36198:case 36298:case 36306:case 35682:return T_;case 35679:case 36299:case 36307:return w_;case 35680:case 36300:case 36308:case 36293:return b_;case 36289:case 36303:case 36311:case 36292:return E_}}function R_(s,e){s.uniform1fv(this.addr,e)}function C_(s,e){const t=br(e,this.size,2);s.uniform2fv(this.addr,t)}function P_(s,e){const t=br(e,this.size,3);s.uniform3fv(this.addr,t)}function L_(s,e){const t=br(e,this.size,4);s.uniform4fv(this.addr,t)}function I_(s,e){const t=br(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function D_(s,e){const t=br(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function N_(s,e){const t=br(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function U_(s,e){s.uniform1iv(this.addr,e)}function F_(s,e){s.uniform2iv(this.addr,e)}function O_(s,e){s.uniform3iv(this.addr,e)}function B_(s,e){s.uniform4iv(this.addr,e)}function z_(s,e){s.uniform1uiv(this.addr,e)}function k_(s,e){s.uniform2uiv(this.addr,e)}function G_(s,e){s.uniform3uiv(this.addr,e)}function H_(s,e){s.uniform4uiv(this.addr,e)}function V_(s,e,t){const n=this.cache,i=e.length,r=Aa(t,i);un(n,r)||(s.uniform1iv(this.addr,r),fn(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||jf,r[o])}function W_(s,e,t){const n=this.cache,i=e.length,r=Aa(t,i);un(n,r)||(s.uniform1iv(this.addr,r),fn(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||$f,r[o])}function X_(s,e,t){const n=this.cache,i=e.length,r=Aa(t,i);un(n,r)||(s.uniform1iv(this.addr,r),fn(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Jf,r[o])}function q_(s,e,t){const n=this.cache,i=e.length,r=Aa(t,i);un(n,r)||(s.uniform1iv(this.addr,r),fn(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Zf,r[o])}function Y_(s){switch(s){case 5126:return R_;case 35664:return C_;case 35665:return P_;case 35666:return L_;case 35674:return I_;case 35675:return D_;case 35676:return N_;case 5124:case 35670:return U_;case 35667:case 35671:return F_;case 35668:case 35672:return O_;case 35669:case 35673:return B_;case 5125:return z_;case 36294:return k_;case 36295:return G_;case 36296:return H_;case 35678:case 36198:case 36298:case 36306:case 35682:return V_;case 35679:case 36299:case 36307:return W_;case 35680:case 36300:case 36308:case 36293:return X_;case 36289:case 36303:case 36311:case 36292:return q_}}class K_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=A_(t.type)}}class j_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Y_(t.type)}}class Z_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(e,t[a.id],n)}}}const _l=/(\w+)(\])?(\[|\.)?/g;function Mu(s,e){s.seq.push(e),s.map[e.id]=e}function $_(s,e,t){const n=s.name,i=n.length;for(_l.lastIndex=0;;){const r=_l.exec(n),o=_l.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Mu(t,c===void 0?new K_(a,s,e):new j_(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new Z_(a),Mu(t,u)),t=u}}}class la{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);$_(r,o,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function Su(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const J_=37297;let Q_=0;function ev(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Tu=new ft;function tv(s){At._getMatrix(Tu,At.workingColorSpace,s);const e=`mat3( ${Tu.elements.map(t=>t.toFixed(4))} )`;switch(At.getTransfer(s)){case fa:return[e,"LinearTransferOETF"];case kt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function wu(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+ev(s.getShaderSource(e),o)}else return i}function nv(s,e){const t=tv(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function iv(s,e){let t;switch(e){case Qu:t="Linear";break;case ef:t="Reinhard";break;case tf:t="Cineon";break;case nf:t="ACESFilmic";break;case sf:t="AgX";break;case rf:t="Neutral";break;case Gd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Jo=new P;function sv(){At.getLuminanceCoefficients(Jo);const s=Jo.x.toFixed(4),e=Jo.y.toFixed(4),t=Jo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qr).join(`
`)}function ov(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function av(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function qr(s){return s!==""}function bu(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Eu(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const lv=/^[ \t]*#include +<([\w\d./]+)>/gm;function xc(s){return s.replace(lv,hv)}const cv=new Map;function hv(s,e){let t=dt[e];if(t===void 0){const n=cv.get(e);if(n!==void 0)t=dt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return xc(t)}const uv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Au(s){return s.replace(uv,fv)}function fv(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Ru(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function dv(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Rc?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===yd?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Ai&&(e="SHADOWMAP_TYPE_VSM"),e}function pv(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ur:case fr:e="ENVMAP_TYPE_CUBE";break;case ya:e="ENVMAP_TYPE_CUBE_UV";break}return e}function mv(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case fr:e="ENVMAP_MODE_REFRACTION";break}return e}function gv(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Ju:e="ENVMAP_BLENDING_MULTIPLY";break;case zd:e="ENVMAP_BLENDING_MIX";break;case kd:e="ENVMAP_BLENDING_ADD";break}return e}function xv(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function _v(s,e,t,n){const i=s.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=dv(t),c=pv(t),h=mv(t),u=gv(t),f=xv(t),d=rv(t),g=ov(r),x=i.createProgram();let m,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(qr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(qr).join(`
`),p.length>0&&(p+=`
`)):(m=[Ru(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qr).join(`
`),p=[Ru(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ni?"#define TONE_MAPPING":"",t.toneMapping!==Ni?dt.tonemapping_pars_fragment:"",t.toneMapping!==Ni?iv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,nv("linearToOutputTexel",t.outputColorSpace),sv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qr).join(`
`)),o=xc(o),o=bu(o,t),o=Eu(o,t),a=xc(a),a=bu(a,t),a=Eu(a,t),o=Au(o),a=Au(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===gh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===gh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const v=b+m+o,_=b+p+a,I=Su(i,i.VERTEX_SHADER,v),L=Su(i,i.FRAGMENT_SHADER,_);i.attachShader(x,I),i.attachShader(x,L),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function w(N){if(s.debug.checkShaderErrors){const B=i.getProgramInfoLog(x).trim(),H=i.getShaderInfoLog(I).trim(),q=i.getShaderInfoLog(L).trim();let se=!0,J=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(se=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,I,L);else{const le=wu(i,I,"vertex"),te=wu(i,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+B+`
`+le+`
`+te)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(H===""||q==="")&&(J=!1);J&&(N.diagnostics={runnable:se,programLog:B,vertexShader:{log:H,prefix:m},fragmentShader:{log:q,prefix:p}})}i.deleteShader(I),i.deleteShader(L),C=new la(i,x),M=av(i,x)}let C;this.getUniforms=function(){return C===void 0&&w(this),C};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(x,J_)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Q_++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=I,this.fragmentShader=L,this}let vv=0;class yv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Mv(e),t.set(e,n)),n}}class Mv{constructor(e){this.id=vv++,this.code=e,this.usedTimes=0}}function Sv(s,e,t,n,i,r,o){const a=new Sf,l=new yv,c=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures;let d=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,y,N,B,H){const q=B.fog,se=H.geometry,J=M.isMeshStandardMaterial?B.environment:null,le=(M.isMeshStandardMaterial?t:e).get(M.envMap||J),te=le&&le.mapping===ya?le.image.height:null,we=g[M.type];M.precision!==null&&(d=i.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));const be=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,Re=be!==void 0?be.length:0;let $e=0;se.morphAttributes.position!==void 0&&($e=1),se.morphAttributes.normal!==void 0&&($e=2),se.morphAttributes.color!==void 0&&($e=3);let ut,ae,Se,Ue;if(we){const Nt=ui[we];ut=Nt.vertexShader,ae=Nt.fragmentShader}else ut=M.vertexShader,ae=M.fragmentShader,l.update(M),Se=l.getVertexShaderID(M),Ue=l.getFragmentShaderID(M);const ye=s.getRenderTarget(),ze=s.state.buffers.depth.getReversed(),Ze=H.isInstancedMesh===!0,he=H.isBatchedMesh===!0,ue=!!M.map,V=!!M.matcap,Y=!!le,S=!!M.aoMap,ie=!!M.lightMap,K=!!M.bumpMap,Q=!!M.normalMap,ee=!!M.displacementMap,$=!!M.emissiveMap,ge=!!M.metalnessMap,R=!!M.roughnessMap,T=M.anisotropy>0,k=M.clearcoat>0,j=M.dispersion>0,fe=M.iridescence>0,re=M.sheen>0,Oe=M.transmission>0,Ce=T&&!!M.anisotropyMap,Fe=k&&!!M.clearcoatMap,xt=k&&!!M.clearcoatNormalMap,Me=k&&!!M.clearcoatRoughnessMap,ke=fe&&!!M.iridescenceMap,Qe=fe&&!!M.iridescenceThicknessMap,it=re&&!!M.sheenColorMap,Ge=re&&!!M.sheenRoughnessMap,Mt=!!M.specularMap,ht=!!M.specularColorMap,St=!!M.specularIntensityMap,F=Oe&&!!M.transmissionMap,Ee=Oe&&!!M.thicknessMap,ne=!!M.gradientMap,ce=!!M.alphaMap,Ie=M.alphaTest>0,Pe=!!M.alphaHash,ct=!!M.extensions;let Yt=Ni;M.toneMapped&&(ye===null||ye.isXRRenderTarget===!0)&&(Yt=s.toneMapping);const nn={shaderID:we,shaderType:M.type,shaderName:M.name,vertexShader:ut,fragmentShader:ae,defines:M.defines,customVertexShaderID:Se,customFragmentShaderID:Ue,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:he,batchingColor:he&&H._colorsTexture!==null,instancing:Ze,instancingColor:Ze&&H.instanceColor!==null,instancingMorph:Ze&&H.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ye===null?s.outputColorSpace:ye.isXRRenderTarget===!0?ye.texture.colorSpace:Pn,alphaToCoverage:!!M.alphaToCoverage,map:ue,matcap:V,envMap:Y,envMapMode:Y&&le.mapping,envMapCubeUVHeight:te,aoMap:S,lightMap:ie,bumpMap:K,normalMap:Q,displacementMap:f&&ee,emissiveMap:$,normalMapObjectSpace:Q&&M.normalMapType===Yd,normalMapTangentSpace:Q&&M.normalMapType===Fc,metalnessMap:ge,roughnessMap:R,anisotropy:T,anisotropyMap:Ce,clearcoat:k,clearcoatMap:Fe,clearcoatNormalMap:xt,clearcoatRoughnessMap:Me,dispersion:j,iridescence:fe,iridescenceMap:ke,iridescenceThicknessMap:Qe,sheen:re,sheenColorMap:it,sheenRoughnessMap:Ge,specularMap:Mt,specularColorMap:ht,specularIntensityMap:St,transmission:Oe,transmissionMap:F,thicknessMap:Ee,gradientMap:ne,opaque:M.transparent===!1&&M.blending===ir&&M.alphaToCoverage===!1,alphaMap:ce,alphaTest:Ie,alphaHash:Pe,combine:M.combine,mapUv:ue&&x(M.map.channel),aoMapUv:S&&x(M.aoMap.channel),lightMapUv:ie&&x(M.lightMap.channel),bumpMapUv:K&&x(M.bumpMap.channel),normalMapUv:Q&&x(M.normalMap.channel),displacementMapUv:ee&&x(M.displacementMap.channel),emissiveMapUv:$&&x(M.emissiveMap.channel),metalnessMapUv:ge&&x(M.metalnessMap.channel),roughnessMapUv:R&&x(M.roughnessMap.channel),anisotropyMapUv:Ce&&x(M.anisotropyMap.channel),clearcoatMapUv:Fe&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:xt&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:ke&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:Qe&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:it&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Ge&&x(M.sheenRoughnessMap.channel),specularMapUv:Mt&&x(M.specularMap.channel),specularColorMapUv:ht&&x(M.specularColorMap.channel),specularIntensityMapUv:St&&x(M.specularIntensityMap.channel),transmissionMapUv:F&&x(M.transmissionMap.channel),thicknessMapUv:Ee&&x(M.thicknessMap.channel),alphaMapUv:ce&&x(M.alphaMap.channel),vertexTangents:!!se.attributes.tangent&&(Q||T),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!se.attributes.uv&&(ue||ce),fog:!!q,useFog:M.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ze,skinning:H.isSkinnedMesh===!0,morphTargets:se.morphAttributes.position!==void 0,morphNormals:se.morphAttributes.normal!==void 0,morphColors:se.morphAttributes.color!==void 0,morphTargetsCount:Re,morphTextureStride:$e,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&N.length>0,shadowMapType:s.shadowMap.type,toneMapping:Yt,decodeVideoTexture:ue&&M.map.isVideoTexture===!0&&At.getTransfer(M.map.colorSpace)===kt,decodeVideoTextureEmissive:$&&M.emissiveMap.isVideoTexture===!0&&At.getTransfer(M.emissiveMap.colorSpace)===kt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Bt,flipSided:M.side===on,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ct&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ct&&M.extensions.multiDraw===!0||he)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return nn.vertexUv1s=c.has(1),nn.vertexUv2s=c.has(2),nn.vertexUv3s=c.has(3),c.clear(),nn}function p(M){const y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(const N in M.defines)y.push(N),y.push(M.defines[N]);return M.isRawShaderMaterial===!1&&(b(y,M),v(y,M),y.push(s.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function b(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapCubeUVHeight),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.morphAttributeCount),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function v(M,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),M.push(a.mask)}function _(M){const y=g[M.type];let N;if(y){const B=ui[y];N=so.clone(B.uniforms)}else N=M.uniforms;return N}function I(M,y){let N;for(let B=0,H=h.length;B<H;B++){const q=h[B];if(q.cacheKey===y){N=q,++N.usedTimes;break}}return N===void 0&&(N=new _v(s,y,M,r),h.push(N)),N}function L(M){if(--M.usedTimes===0){const y=h.indexOf(M);h[y]=h[h.length-1],h.pop(),M.destroy()}}function w(M){l.remove(M)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:I,releaseProgram:L,releaseShaderCache:w,programs:h,dispose:C}}function Tv(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function wv(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Cu(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Pu(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,f,d,g,x,m){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},s[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),e++,p}function a(u,f,d,g,x,m){const p=o(u,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):t.push(p)}function l(u,f,d,g,x,m){const p=o(u,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):t.unshift(p)}function c(u,f){t.length>1&&t.sort(u||wv),n.length>1&&n.sort(f||Cu),i.length>1&&i.sort(f||Cu)}function h(){for(let u=e,f=s.length;u<f;u++){const d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function bv(){let s=new WeakMap;function e(n,i){const r=s.get(n);let o;return r===void 0?(o=new Pu,s.set(n,[o])):i>=r.length?(o=new Pu,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function Ev(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new pe};break;case"SpotLight":t={position:new P,direction:new P,color:new pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new pe,groundColor:new pe};break;case"RectAreaLight":t={color:new pe,position:new P,halfWidth:new P,halfHeight:new P};break}return s[e.id]=t,t}}}function Av(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let Rv=0;function Cv(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Pv(s){const e=new Ev,t=Av(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);const i=new P,r=new lt,o=new lt;function a(c){let h=0,u=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,b=0,v=0,_=0,I=0,L=0,w=0;c.sort(Cv);for(let M=0,y=c.length;M<y;M++){const N=c[M],B=N.color,H=N.intensity,q=N.distance,se=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)h+=B.r*H,u+=B.g*H,f+=B.b*H;else if(N.isLightProbe){for(let J=0;J<9;J++)n.probe[J].addScaledVector(N.sh.coefficients[J],H);w++}else if(N.isDirectionalLight){const J=e.get(N);if(J.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const le=N.shadow,te=t.get(N);te.shadowIntensity=le.intensity,te.shadowBias=le.bias,te.shadowNormalBias=le.normalBias,te.shadowRadius=le.radius,te.shadowMapSize=le.mapSize,n.directionalShadow[d]=te,n.directionalShadowMap[d]=se,n.directionalShadowMatrix[d]=N.shadow.matrix,b++}n.directional[d]=J,d++}else if(N.isSpotLight){const J=e.get(N);J.position.setFromMatrixPosition(N.matrixWorld),J.color.copy(B).multiplyScalar(H),J.distance=q,J.coneCos=Math.cos(N.angle),J.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),J.decay=N.decay,n.spot[x]=J;const le=N.shadow;if(N.map&&(n.spotLightMap[I]=N.map,I++,le.updateMatrices(N),N.castShadow&&L++),n.spotLightMatrix[x]=le.matrix,N.castShadow){const te=t.get(N);te.shadowIntensity=le.intensity,te.shadowBias=le.bias,te.shadowNormalBias=le.normalBias,te.shadowRadius=le.radius,te.shadowMapSize=le.mapSize,n.spotShadow[x]=te,n.spotShadowMap[x]=se,_++}x++}else if(N.isRectAreaLight){const J=e.get(N);J.color.copy(B).multiplyScalar(H),J.halfWidth.set(N.width*.5,0,0),J.halfHeight.set(0,N.height*.5,0),n.rectArea[m]=J,m++}else if(N.isPointLight){const J=e.get(N);if(J.color.copy(N.color).multiplyScalar(N.intensity),J.distance=N.distance,J.decay=N.decay,N.castShadow){const le=N.shadow,te=t.get(N);te.shadowIntensity=le.intensity,te.shadowBias=le.bias,te.shadowNormalBias=le.normalBias,te.shadowRadius=le.radius,te.shadowMapSize=le.mapSize,te.shadowCameraNear=le.camera.near,te.shadowCameraFar=le.camera.far,n.pointShadow[g]=te,n.pointShadowMap[g]=se,n.pointShadowMatrix[g]=N.shadow.matrix,v++}n.point[g]=J,g++}else if(N.isHemisphereLight){const J=e.get(N);J.skyColor.copy(N.color).multiplyScalar(H),J.groundColor.copy(N.groundColor).multiplyScalar(H),n.hemi[p]=J,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=De.LTC_FLOAT_1,n.rectAreaLTC2=De.LTC_FLOAT_2):(n.rectAreaLTC1=De.LTC_HALF_1,n.rectAreaLTC2=De.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const C=n.hash;(C.directionalLength!==d||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==b||C.numPointShadows!==v||C.numSpotShadows!==_||C.numSpotMaps!==I||C.numLightProbes!==w)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+I-L,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=w,C.directionalLength=d,C.pointLength=g,C.spotLength=x,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=b,C.numPointShadows=v,C.numSpotShadows=_,C.numSpotMaps=I,C.numLightProbes=w,n.version=Rv++)}function l(c,h){let u=0,f=0,d=0,g=0,x=0;const m=h.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){const v=c[p];if(v.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),u++}else if(v.isSpotLight){const _=n.spot[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),d++}else if(v.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){const _=n.point[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){const _=n.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function Lu(s){const e=new Pv(s),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Lv(s){let e=new WeakMap;function t(i,r=0){const o=e.get(i);let a;return o===void 0?(a=new Lu(s),e.set(i,[a])):r>=o.length?(a=new Lu(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const Iv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dv=`uniform sampler2D shadow_pass;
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
}`;function Nv(s,e,t){let n=new Gc;const i=new me,r=new me,o=new Ot,a=new Im({depthPacking:qd}),l=new Dm,c={},h=t.maxTextureSize,u={[$n]:on,[on]:$n,[Bt]:Bt},f=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:Iv,fragmentShader:Dv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new Qt;g.setAttribute("position",new yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new O(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rc;let p=this.type;this.render=function(L,w,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||L.length===0)return;const M=s.getRenderTarget(),y=s.getActiveCubeFace(),N=s.getActiveMipmapLevel(),B=s.state;B.setBlending(Di),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const H=p!==Ai&&this.type===Ai,q=p===Ai&&this.type!==Ai;for(let se=0,J=L.length;se<J;se++){const le=L[se],te=le.shadow;if(te===void 0){console.warn("THREE.WebGLShadowMap:",le,"has no shadow.");continue}if(te.autoUpdate===!1&&te.needsUpdate===!1)continue;i.copy(te.mapSize);const we=te.getFrameExtents();if(i.multiply(we),r.copy(te.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/we.x),i.x=r.x*we.x,te.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/we.y),i.y=r.y*we.y,te.mapSize.y=r.y)),te.map===null||H===!0||q===!0){const Re=this.type!==Ai?{minFilter:vn,magFilter:vn}:{};te.map!==null&&te.map.dispose(),te.map=new jn(i.x,i.y,Re),te.map.texture.name=le.name+".shadowMap",te.camera.updateProjectionMatrix()}s.setRenderTarget(te.map),s.clear();const be=te.getViewportCount();for(let Re=0;Re<be;Re++){const $e=te.getViewport(Re);o.set(r.x*$e.x,r.y*$e.y,r.x*$e.z,r.y*$e.w),B.viewport(o),te.updateMatrices(le,Re),n=te.getFrustum(),_(w,C,te.camera,le,this.type)}te.isPointLightShadow!==!0&&this.type===Ai&&b(te,C),te.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(M,y,N)};function b(L,w){const C=e.update(x);f.defines.VSM_SAMPLES!==L.blurSamples&&(f.defines.VSM_SAMPLES=L.blurSamples,d.defines.VSM_SAMPLES=L.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new jn(i.x,i.y)),f.uniforms.shadow_pass.value=L.map.texture,f.uniforms.resolution.value=L.mapSize,f.uniforms.radius.value=L.radius,s.setRenderTarget(L.mapPass),s.clear(),s.renderBufferDirect(w,null,C,f,x,null),d.uniforms.shadow_pass.value=L.mapPass.texture,d.uniforms.resolution.value=L.mapSize,d.uniforms.radius.value=L.radius,s.setRenderTarget(L.map),s.clear(),s.renderBufferDirect(w,null,C,d,x,null)}function v(L,w,C,M){let y=null;const N=C.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(N!==void 0)y=N;else if(y=C.isPointLight===!0?l:a,s.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const B=y.uuid,H=w.uuid;let q=c[B];q===void 0&&(q={},c[B]=q);let se=q[H];se===void 0&&(se=y.clone(),q[H]=se,w.addEventListener("dispose",I)),y=se}if(y.visible=w.visible,y.wireframe=w.wireframe,M===Ai?y.side=w.shadowSide!==null?w.shadowSide:w.side:y.side=w.shadowSide!==null?w.shadowSide:u[w.side],y.alphaMap=w.alphaMap,y.alphaTest=w.alphaTest,y.map=w.map,y.clipShadows=w.clipShadows,y.clippingPlanes=w.clippingPlanes,y.clipIntersection=w.clipIntersection,y.displacementMap=w.displacementMap,y.displacementScale=w.displacementScale,y.displacementBias=w.displacementBias,y.wireframeLinewidth=w.wireframeLinewidth,y.linewidth=w.linewidth,C.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const B=s.properties.get(y);B.light=C}return y}function _(L,w,C,M,y){if(L.visible===!1)return;if(L.layers.test(w.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&y===Ai)&&(!L.frustumCulled||n.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,L.matrixWorld);const H=e.update(L),q=L.material;if(Array.isArray(q)){const se=H.groups;for(let J=0,le=se.length;J<le;J++){const te=se[J],we=q[te.materialIndex];if(we&&we.visible){const be=v(L,we,M,y);L.onBeforeShadow(s,L,w,C,H,be,te),s.renderBufferDirect(C,null,H,be,L,te),L.onAfterShadow(s,L,w,C,H,be,te)}}}else if(q.visible){const se=v(L,q,M,y);L.onBeforeShadow(s,L,w,C,H,se,null),s.renderBufferDirect(C,null,H,se,L,null),L.onAfterShadow(s,L,w,C,H,se,null)}}const B=L.children;for(let H=0,q=B.length;H<q;H++)_(B[H],w,C,M,y)}function I(L){L.target.removeEventListener("dispose",I);for(const C in c){const M=c[C],y=L.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}const Uv={[Cl]:Pl,[Ll]:Nl,[Il]:Ul,[hr]:Dl,[Pl]:Cl,[Nl]:Ll,[Ul]:Il,[Dl]:hr};function Fv(s,e){function t(){let F=!1;const Ee=new Ot;let ne=null;const ce=new Ot(0,0,0,0);return{setMask:function(Ie){ne!==Ie&&!F&&(s.colorMask(Ie,Ie,Ie,Ie),ne=Ie)},setLocked:function(Ie){F=Ie},setClear:function(Ie,Pe,ct,Yt,nn){nn===!0&&(Ie*=Yt,Pe*=Yt,ct*=Yt),Ee.set(Ie,Pe,ct,Yt),ce.equals(Ee)===!1&&(s.clearColor(Ie,Pe,ct,Yt),ce.copy(Ee))},reset:function(){F=!1,ne=null,ce.set(-1,0,0,0)}}}function n(){let F=!1,Ee=!1,ne=null,ce=null,Ie=null;return{setReversed:function(Pe){if(Ee!==Pe){const ct=e.get("EXT_clip_control");Ee?ct.clipControlEXT(ct.LOWER_LEFT_EXT,ct.ZERO_TO_ONE_EXT):ct.clipControlEXT(ct.LOWER_LEFT_EXT,ct.NEGATIVE_ONE_TO_ONE_EXT);const Yt=Ie;Ie=null,this.setClear(Yt)}Ee=Pe},getReversed:function(){return Ee},setTest:function(Pe){Pe?ye(s.DEPTH_TEST):ze(s.DEPTH_TEST)},setMask:function(Pe){ne!==Pe&&!F&&(s.depthMask(Pe),ne=Pe)},setFunc:function(Pe){if(Ee&&(Pe=Uv[Pe]),ce!==Pe){switch(Pe){case Cl:s.depthFunc(s.NEVER);break;case Pl:s.depthFunc(s.ALWAYS);break;case Ll:s.depthFunc(s.LESS);break;case hr:s.depthFunc(s.LEQUAL);break;case Il:s.depthFunc(s.EQUAL);break;case Dl:s.depthFunc(s.GEQUAL);break;case Nl:s.depthFunc(s.GREATER);break;case Ul:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ce=Pe}},setLocked:function(Pe){F=Pe},setClear:function(Pe){Ie!==Pe&&(Ee&&(Pe=1-Pe),s.clearDepth(Pe),Ie=Pe)},reset:function(){F=!1,ne=null,ce=null,Ie=null,Ee=!1}}}function i(){let F=!1,Ee=null,ne=null,ce=null,Ie=null,Pe=null,ct=null,Yt=null,nn=null;return{setTest:function(Nt){F||(Nt?ye(s.STENCIL_TEST):ze(s.STENCIL_TEST))},setMask:function(Nt){Ee!==Nt&&!F&&(s.stencilMask(Nt),Ee=Nt)},setFunc:function(Nt,On,Jn){(ne!==Nt||ce!==On||Ie!==Jn)&&(s.stencilFunc(Nt,On,Jn),ne=Nt,ce=On,Ie=Jn)},setOp:function(Nt,On,Jn){(Pe!==Nt||ct!==On||Yt!==Jn)&&(s.stencilOp(Nt,On,Jn),Pe=Nt,ct=On,Yt=Jn)},setLocked:function(Nt){F=Nt},setClear:function(Nt){nn!==Nt&&(s.clearStencil(Nt),nn=Nt)},reset:function(){F=!1,Ee=null,ne=null,ce=null,Ie=null,Pe=null,ct=null,Yt=null,nn=null}}}const r=new t,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,b=null,v=null,_=null,I=null,L=null,w=new pe(0,0,0),C=0,M=!1,y=null,N=null,B=null,H=null,q=null;const se=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let J=!1,le=0;const te=s.getParameter(s.VERSION);te.indexOf("WebGL")!==-1?(le=parseFloat(/^WebGL (\d)/.exec(te)[1]),J=le>=1):te.indexOf("OpenGL ES")!==-1&&(le=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),J=le>=2);let we=null,be={};const Re=s.getParameter(s.SCISSOR_BOX),$e=s.getParameter(s.VIEWPORT),ut=new Ot().fromArray(Re),ae=new Ot().fromArray($e);function Se(F,Ee,ne,ce){const Ie=new Uint8Array(4),Pe=s.createTexture();s.bindTexture(F,Pe),s.texParameteri(F,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(F,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ct=0;ct<ne;ct++)F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY?s.texImage3D(Ee,0,s.RGBA,1,1,ce,0,s.RGBA,s.UNSIGNED_BYTE,Ie):s.texImage2D(Ee+ct,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ie);return Pe}const Ue={};Ue[s.TEXTURE_2D]=Se(s.TEXTURE_2D,s.TEXTURE_2D,1),Ue[s.TEXTURE_CUBE_MAP]=Se(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ue[s.TEXTURE_2D_ARRAY]=Se(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ue[s.TEXTURE_3D]=Se(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ye(s.DEPTH_TEST),o.setFunc(hr),K(!1),Q(lh),ye(s.CULL_FACE),S(Di);function ye(F){h[F]!==!0&&(s.enable(F),h[F]=!0)}function ze(F){h[F]!==!1&&(s.disable(F),h[F]=!1)}function Ze(F,Ee){return u[F]!==Ee?(s.bindFramebuffer(F,Ee),u[F]=Ee,F===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=Ee),F===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=Ee),!0):!1}function he(F,Ee){let ne=d,ce=!1;if(F){ne=f.get(Ee),ne===void 0&&(ne=[],f.set(Ee,ne));const Ie=F.textures;if(ne.length!==Ie.length||ne[0]!==s.COLOR_ATTACHMENT0){for(let Pe=0,ct=Ie.length;Pe<ct;Pe++)ne[Pe]=s.COLOR_ATTACHMENT0+Pe;ne.length=Ie.length,ce=!0}}else ne[0]!==s.BACK&&(ne[0]=s.BACK,ce=!0);ce&&s.drawBuffers(ne)}function ue(F){return g!==F?(s.useProgram(F),g=F,!0):!1}const V={[vs]:s.FUNC_ADD,[Sd]:s.FUNC_SUBTRACT,[Td]:s.FUNC_REVERSE_SUBTRACT};V[wd]=s.MIN,V[bd]=s.MAX;const Y={[Ed]:s.ZERO,[Ad]:s.ONE,[Rd]:s.SRC_COLOR,[Al]:s.SRC_ALPHA,[Nd]:s.SRC_ALPHA_SATURATE,[Id]:s.DST_COLOR,[Pd]:s.DST_ALPHA,[Cd]:s.ONE_MINUS_SRC_COLOR,[Rl]:s.ONE_MINUS_SRC_ALPHA,[Dd]:s.ONE_MINUS_DST_COLOR,[Ld]:s.ONE_MINUS_DST_ALPHA,[Ud]:s.CONSTANT_COLOR,[Fd]:s.ONE_MINUS_CONSTANT_COLOR,[Od]:s.CONSTANT_ALPHA,[Bd]:s.ONE_MINUS_CONSTANT_ALPHA};function S(F,Ee,ne,ce,Ie,Pe,ct,Yt,nn,Nt){if(F===Di){x===!0&&(ze(s.BLEND),x=!1);return}if(x===!1&&(ye(s.BLEND),x=!0),F!==Md){if(F!==m||Nt!==M){if((p!==vs||_!==vs)&&(s.blendEquation(s.FUNC_ADD),p=vs,_=vs),Nt)switch(F){case ir:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ha:s.blendFunc(s.ONE,s.ONE);break;case ch:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case hh:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case ir:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ha:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case ch:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case hh:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}b=null,v=null,I=null,L=null,w.set(0,0,0),C=0,m=F,M=Nt}return}Ie=Ie||Ee,Pe=Pe||ne,ct=ct||ce,(Ee!==p||Ie!==_)&&(s.blendEquationSeparate(V[Ee],V[Ie]),p=Ee,_=Ie),(ne!==b||ce!==v||Pe!==I||ct!==L)&&(s.blendFuncSeparate(Y[ne],Y[ce],Y[Pe],Y[ct]),b=ne,v=ce,I=Pe,L=ct),(Yt.equals(w)===!1||nn!==C)&&(s.blendColor(Yt.r,Yt.g,Yt.b,nn),w.copy(Yt),C=nn),m=F,M=!1}function ie(F,Ee){F.side===Bt?ze(s.CULL_FACE):ye(s.CULL_FACE);let ne=F.side===on;Ee&&(ne=!ne),K(ne),F.blending===ir&&F.transparent===!1?S(Di):S(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);const ce=F.stencilWrite;a.setTest(ce),ce&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),$(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ye(s.SAMPLE_ALPHA_TO_COVERAGE):ze(s.SAMPLE_ALPHA_TO_COVERAGE)}function K(F){y!==F&&(F?s.frontFace(s.CW):s.frontFace(s.CCW),y=F)}function Q(F){F!==_d?(ye(s.CULL_FACE),F!==N&&(F===lh?s.cullFace(s.BACK):F===vd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ze(s.CULL_FACE),N=F}function ee(F){F!==B&&(J&&s.lineWidth(F),B=F)}function $(F,Ee,ne){F?(ye(s.POLYGON_OFFSET_FILL),(H!==Ee||q!==ne)&&(s.polygonOffset(Ee,ne),H=Ee,q=ne)):ze(s.POLYGON_OFFSET_FILL)}function ge(F){F?ye(s.SCISSOR_TEST):ze(s.SCISSOR_TEST)}function R(F){F===void 0&&(F=s.TEXTURE0+se-1),we!==F&&(s.activeTexture(F),we=F)}function T(F,Ee,ne){ne===void 0&&(we===null?ne=s.TEXTURE0+se-1:ne=we);let ce=be[ne];ce===void 0&&(ce={type:void 0,texture:void 0},be[ne]=ce),(ce.type!==F||ce.texture!==Ee)&&(we!==ne&&(s.activeTexture(ne),we=ne),s.bindTexture(F,Ee||Ue[F]),ce.type=F,ce.texture=Ee)}function k(){const F=be[we];F!==void 0&&F.type!==void 0&&(s.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function j(){try{s.compressedTexImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function fe(){try{s.compressedTexImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function re(){try{s.texSubImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Oe(){try{s.texSubImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ce(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Fe(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function xt(){try{s.texStorage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Me(){try{s.texStorage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ke(){try{s.texImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Qe(){try{s.texImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function it(F){ut.equals(F)===!1&&(s.scissor(F.x,F.y,F.z,F.w),ut.copy(F))}function Ge(F){ae.equals(F)===!1&&(s.viewport(F.x,F.y,F.z,F.w),ae.copy(F))}function Mt(F,Ee){let ne=c.get(Ee);ne===void 0&&(ne=new WeakMap,c.set(Ee,ne));let ce=ne.get(F);ce===void 0&&(ce=s.getUniformBlockIndex(Ee,F.name),ne.set(F,ce))}function ht(F,Ee){const ce=c.get(Ee).get(F);l.get(Ee)!==ce&&(s.uniformBlockBinding(Ee,ce,F.__bindingPointIndex),l.set(Ee,ce))}function St(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},we=null,be={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,b=null,v=null,_=null,I=null,L=null,w=new pe(0,0,0),C=0,M=!1,y=null,N=null,B=null,H=null,q=null,ut.set(0,0,s.canvas.width,s.canvas.height),ae.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ye,disable:ze,bindFramebuffer:Ze,drawBuffers:he,useProgram:ue,setBlending:S,setMaterial:ie,setFlipSided:K,setCullFace:Q,setLineWidth:ee,setPolygonOffset:$,setScissorTest:ge,activeTexture:R,bindTexture:T,unbindTexture:k,compressedTexImage2D:j,compressedTexImage3D:fe,texImage2D:ke,texImage3D:Qe,updateUBOMapping:Mt,uniformBlockBinding:ht,texStorage2D:xt,texStorage3D:Me,texSubImage2D:re,texSubImage3D:Oe,compressedTexSubImage2D:Ce,compressedTexSubImage3D:Fe,scissor:it,viewport:Ge,reset:St}}function Ov(s,e,t,n,i,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new me,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,T){return d?new OffscreenCanvas(R,T):io("canvas")}function x(R,T,k){let j=1;const fe=ge(R);if((fe.width>k||fe.height>k)&&(j=k/Math.max(fe.width,fe.height)),j<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const re=Math.floor(j*fe.width),Oe=Math.floor(j*fe.height);u===void 0&&(u=g(re,Oe));const Ce=T?g(re,Oe):u;return Ce.width=re,Ce.height=Oe,Ce.getContext("2d").drawImage(R,0,0,re,Oe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+fe.width+"x"+fe.height+") to ("+re+"x"+Oe+")."),Ce}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+fe.width+"x"+fe.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){s.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function v(R,T,k,j,fe=!1){if(R!==null){if(s[R]!==void 0)return s[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let re=T;if(T===s.RED&&(k===s.FLOAT&&(re=s.R32F),k===s.HALF_FLOAT&&(re=s.R16F),k===s.UNSIGNED_BYTE&&(re=s.R8)),T===s.RED_INTEGER&&(k===s.UNSIGNED_BYTE&&(re=s.R8UI),k===s.UNSIGNED_SHORT&&(re=s.R16UI),k===s.UNSIGNED_INT&&(re=s.R32UI),k===s.BYTE&&(re=s.R8I),k===s.SHORT&&(re=s.R16I),k===s.INT&&(re=s.R32I)),T===s.RG&&(k===s.FLOAT&&(re=s.RG32F),k===s.HALF_FLOAT&&(re=s.RG16F),k===s.UNSIGNED_BYTE&&(re=s.RG8)),T===s.RG_INTEGER&&(k===s.UNSIGNED_BYTE&&(re=s.RG8UI),k===s.UNSIGNED_SHORT&&(re=s.RG16UI),k===s.UNSIGNED_INT&&(re=s.RG32UI),k===s.BYTE&&(re=s.RG8I),k===s.SHORT&&(re=s.RG16I),k===s.INT&&(re=s.RG32I)),T===s.RGB_INTEGER&&(k===s.UNSIGNED_BYTE&&(re=s.RGB8UI),k===s.UNSIGNED_SHORT&&(re=s.RGB16UI),k===s.UNSIGNED_INT&&(re=s.RGB32UI),k===s.BYTE&&(re=s.RGB8I),k===s.SHORT&&(re=s.RGB16I),k===s.INT&&(re=s.RGB32I)),T===s.RGBA_INTEGER&&(k===s.UNSIGNED_BYTE&&(re=s.RGBA8UI),k===s.UNSIGNED_SHORT&&(re=s.RGBA16UI),k===s.UNSIGNED_INT&&(re=s.RGBA32UI),k===s.BYTE&&(re=s.RGBA8I),k===s.SHORT&&(re=s.RGBA16I),k===s.INT&&(re=s.RGBA32I)),T===s.RGB&&k===s.UNSIGNED_INT_5_9_9_9_REV&&(re=s.RGB9_E5),T===s.RGBA){const Oe=fe?fa:At.getTransfer(j);k===s.FLOAT&&(re=s.RGBA32F),k===s.HALF_FLOAT&&(re=s.RGBA16F),k===s.UNSIGNED_BYTE&&(re=Oe===kt?s.SRGB8_ALPHA8:s.RGBA8),k===s.UNSIGNED_SHORT_4_4_4_4&&(re=s.RGBA4),k===s.UNSIGNED_SHORT_5_5_5_1&&(re=s.RGB5_A1)}return(re===s.R16F||re===s.R32F||re===s.RG16F||re===s.RG32F||re===s.RGBA16F||re===s.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function _(R,T){let k;return R?T===null||T===ws||T===dr?k=s.DEPTH24_STENCIL8:T===ri?k=s.DEPTH32F_STENCIL8:T===eo&&(k=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ws||T===dr?k=s.DEPTH_COMPONENT24:T===ri?k=s.DEPTH_COMPONENT32F:T===eo&&(k=s.DEPTH_COMPONENT16),k}function I(R,T){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==vn&&R.minFilter!==Vn?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function L(R){const T=R.target;T.removeEventListener("dispose",L),C(T),T.isVideoTexture&&h.delete(T)}function w(R){const T=R.target;T.removeEventListener("dispose",w),y(T)}function C(R){const T=n.get(R);if(T.__webglInit===void 0)return;const k=R.source,j=f.get(k);if(j){const fe=j[T.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&M(R),Object.keys(j).length===0&&f.delete(k)}n.remove(R)}function M(R){const T=n.get(R);s.deleteTexture(T.__webglTexture);const k=R.source,j=f.get(k);delete j[T.__cacheKey],o.memory.textures--}function y(R){const T=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(T.__webglFramebuffer[j]))for(let fe=0;fe<T.__webglFramebuffer[j].length;fe++)s.deleteFramebuffer(T.__webglFramebuffer[j][fe]);else s.deleteFramebuffer(T.__webglFramebuffer[j]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[j])}else{if(Array.isArray(T.__webglFramebuffer))for(let j=0;j<T.__webglFramebuffer.length;j++)s.deleteFramebuffer(T.__webglFramebuffer[j]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let j=0;j<T.__webglColorRenderbuffer.length;j++)T.__webglColorRenderbuffer[j]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[j]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const k=R.textures;for(let j=0,fe=k.length;j<fe;j++){const re=n.get(k[j]);re.__webglTexture&&(s.deleteTexture(re.__webglTexture),o.memory.textures--),n.remove(k[j])}n.remove(R)}let N=0;function B(){N=0}function H(){const R=N;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),N+=1,R}function q(R){const T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function se(R,T){const k=n.get(R);if(R.isVideoTexture&&ee(R),R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){const j=R.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ae(k,R,T);return}}t.bindTexture(s.TEXTURE_2D,k.__webglTexture,s.TEXTURE0+T)}function J(R,T){const k=n.get(R);if(R.version>0&&k.__version!==R.version){ae(k,R,T);return}t.bindTexture(s.TEXTURE_2D_ARRAY,k.__webglTexture,s.TEXTURE0+T)}function le(R,T){const k=n.get(R);if(R.version>0&&k.__version!==R.version){ae(k,R,T);return}t.bindTexture(s.TEXTURE_3D,k.__webglTexture,s.TEXTURE0+T)}function te(R,T){const k=n.get(R);if(R.version>0&&k.__version!==R.version){Se(k,R,T);return}t.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture,s.TEXTURE0+T)}const we={[cn]:s.REPEAT,[Ji]:s.CLAMP_TO_EDGE,[ua]:s.MIRRORED_REPEAT},be={[vn]:s.NEAREST,[af]:s.NEAREST_MIPMAP_NEAREST,[Xr]:s.NEAREST_MIPMAP_LINEAR,[Vn]:s.LINEAR,[ta]:s.LINEAR_MIPMAP_NEAREST,[Li]:s.LINEAR_MIPMAP_LINEAR},Re={[Kd]:s.NEVER,[ep]:s.ALWAYS,[jd]:s.LESS,[_f]:s.LEQUAL,[Zd]:s.EQUAL,[Qd]:s.GEQUAL,[$d]:s.GREATER,[Jd]:s.NOTEQUAL};function $e(R,T){if(T.type===ri&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Vn||T.magFilter===ta||T.magFilter===Xr||T.magFilter===Li||T.minFilter===Vn||T.minFilter===ta||T.minFilter===Xr||T.minFilter===Li)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,we[T.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,we[T.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,we[T.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,be[T.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,be[T.minFilter]),T.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,Re[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===vn||T.minFilter!==Xr&&T.minFilter!==Li||T.type===ri&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const k=e.get("EXT_texture_filter_anisotropic");s.texParameterf(R,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ut(R,T){let k=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",L));const j=T.source;let fe=f.get(j);fe===void 0&&(fe={},f.set(j,fe));const re=q(T);if(re!==R.__cacheKey){fe[re]===void 0&&(fe[re]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,k=!0),fe[re].usedTimes++;const Oe=fe[R.__cacheKey];Oe!==void 0&&(fe[R.__cacheKey].usedTimes--,Oe.usedTimes===0&&M(T)),R.__cacheKey=re,R.__webglTexture=fe[re].texture}return k}function ae(R,T,k){let j=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(j=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(j=s.TEXTURE_3D);const fe=ut(R,T),re=T.source;t.bindTexture(j,R.__webglTexture,s.TEXTURE0+k);const Oe=n.get(re);if(re.version!==Oe.__version||fe===!0){t.activeTexture(s.TEXTURE0+k);const Ce=At.getPrimaries(At.workingColorSpace),Fe=T.colorSpace===Zi?null:At.getPrimaries(T.colorSpace),xt=T.colorSpace===Zi||Ce===Fe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let Me=x(T.image,!1,i.maxTextureSize);Me=$(T,Me);const ke=r.convert(T.format,T.colorSpace),Qe=r.convert(T.type);let it=v(T.internalFormat,ke,Qe,T.colorSpace,T.isVideoTexture);$e(j,T);let Ge;const Mt=T.mipmaps,ht=T.isVideoTexture!==!0,St=Oe.__version===void 0||fe===!0,F=re.dataReady,Ee=I(T,Me);if(T.isDepthTexture)it=_(T.format===pr,T.type),St&&(ht?t.texStorage2D(s.TEXTURE_2D,1,it,Me.width,Me.height):t.texImage2D(s.TEXTURE_2D,0,it,Me.width,Me.height,0,ke,Qe,null));else if(T.isDataTexture)if(Mt.length>0){ht&&St&&t.texStorage2D(s.TEXTURE_2D,Ee,it,Mt[0].width,Mt[0].height);for(let ne=0,ce=Mt.length;ne<ce;ne++)Ge=Mt[ne],ht?F&&t.texSubImage2D(s.TEXTURE_2D,ne,0,0,Ge.width,Ge.height,ke,Qe,Ge.data):t.texImage2D(s.TEXTURE_2D,ne,it,Ge.width,Ge.height,0,ke,Qe,Ge.data);T.generateMipmaps=!1}else ht?(St&&t.texStorage2D(s.TEXTURE_2D,Ee,it,Me.width,Me.height),F&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Me.width,Me.height,ke,Qe,Me.data)):t.texImage2D(s.TEXTURE_2D,0,it,Me.width,Me.height,0,ke,Qe,Me.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ht&&St&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ee,it,Mt[0].width,Mt[0].height,Me.depth);for(let ne=0,ce=Mt.length;ne<ce;ne++)if(Ge=Mt[ne],T.format!==Wn)if(ke!==null)if(ht){if(F)if(T.layerUpdates.size>0){const Ie=au(Ge.width,Ge.height,T.format,T.type);for(const Pe of T.layerUpdates){const ct=Ge.data.subarray(Pe*Ie/Ge.data.BYTES_PER_ELEMENT,(Pe+1)*Ie/Ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ne,0,0,Pe,Ge.width,Ge.height,1,ke,ct)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ne,0,0,0,Ge.width,Ge.height,Me.depth,ke,Ge.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ne,it,Ge.width,Ge.height,Me.depth,0,Ge.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?F&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ne,0,0,0,Ge.width,Ge.height,Me.depth,ke,Qe,Ge.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ne,it,Ge.width,Ge.height,Me.depth,0,ke,Qe,Ge.data)}else{ht&&St&&t.texStorage2D(s.TEXTURE_2D,Ee,it,Mt[0].width,Mt[0].height);for(let ne=0,ce=Mt.length;ne<ce;ne++)Ge=Mt[ne],T.format!==Wn?ke!==null?ht?F&&t.compressedTexSubImage2D(s.TEXTURE_2D,ne,0,0,Ge.width,Ge.height,ke,Ge.data):t.compressedTexImage2D(s.TEXTURE_2D,ne,it,Ge.width,Ge.height,0,Ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?F&&t.texSubImage2D(s.TEXTURE_2D,ne,0,0,Ge.width,Ge.height,ke,Qe,Ge.data):t.texImage2D(s.TEXTURE_2D,ne,it,Ge.width,Ge.height,0,ke,Qe,Ge.data)}else if(T.isDataArrayTexture)if(ht){if(St&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ee,it,Me.width,Me.height,Me.depth),F)if(T.layerUpdates.size>0){const ne=au(Me.width,Me.height,T.format,T.type);for(const ce of T.layerUpdates){const Ie=Me.data.subarray(ce*ne/Me.data.BYTES_PER_ELEMENT,(ce+1)*ne/Me.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ce,Me.width,Me.height,1,ke,Qe,Ie)}T.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Me.width,Me.height,Me.depth,ke,Qe,Me.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,it,Me.width,Me.height,Me.depth,0,ke,Qe,Me.data);else if(T.isData3DTexture)ht?(St&&t.texStorage3D(s.TEXTURE_3D,Ee,it,Me.width,Me.height,Me.depth),F&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Me.width,Me.height,Me.depth,ke,Qe,Me.data)):t.texImage3D(s.TEXTURE_3D,0,it,Me.width,Me.height,Me.depth,0,ke,Qe,Me.data);else if(T.isFramebufferTexture){if(St)if(ht)t.texStorage2D(s.TEXTURE_2D,Ee,it,Me.width,Me.height);else{let ne=Me.width,ce=Me.height;for(let Ie=0;Ie<Ee;Ie++)t.texImage2D(s.TEXTURE_2D,Ie,it,ne,ce,0,ke,Qe,null),ne>>=1,ce>>=1}}else if(Mt.length>0){if(ht&&St){const ne=ge(Mt[0]);t.texStorage2D(s.TEXTURE_2D,Ee,it,ne.width,ne.height)}for(let ne=0,ce=Mt.length;ne<ce;ne++)Ge=Mt[ne],ht?F&&t.texSubImage2D(s.TEXTURE_2D,ne,0,0,ke,Qe,Ge):t.texImage2D(s.TEXTURE_2D,ne,it,ke,Qe,Ge);T.generateMipmaps=!1}else if(ht){if(St){const ne=ge(Me);t.texStorage2D(s.TEXTURE_2D,Ee,it,ne.width,ne.height)}F&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ke,Qe,Me)}else t.texImage2D(s.TEXTURE_2D,0,it,ke,Qe,Me);m(T)&&p(j),Oe.__version=re.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function Se(R,T,k){if(T.image.length!==6)return;const j=ut(R,T),fe=T.source;t.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+k);const re=n.get(fe);if(fe.version!==re.__version||j===!0){t.activeTexture(s.TEXTURE0+k);const Oe=At.getPrimaries(At.workingColorSpace),Ce=T.colorSpace===Zi?null:At.getPrimaries(T.colorSpace),Fe=T.colorSpace===Zi||Oe===Ce?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);const xt=T.isCompressedTexture||T.image[0].isCompressedTexture,Me=T.image[0]&&T.image[0].isDataTexture,ke=[];for(let ce=0;ce<6;ce++)!xt&&!Me?ke[ce]=x(T.image[ce],!0,i.maxCubemapSize):ke[ce]=Me?T.image[ce].image:T.image[ce],ke[ce]=$(T,ke[ce]);const Qe=ke[0],it=r.convert(T.format,T.colorSpace),Ge=r.convert(T.type),Mt=v(T.internalFormat,it,Ge,T.colorSpace),ht=T.isVideoTexture!==!0,St=re.__version===void 0||j===!0,F=fe.dataReady;let Ee=I(T,Qe);$e(s.TEXTURE_CUBE_MAP,T);let ne;if(xt){ht&&St&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ee,Mt,Qe.width,Qe.height);for(let ce=0;ce<6;ce++){ne=ke[ce].mipmaps;for(let Ie=0;Ie<ne.length;Ie++){const Pe=ne[Ie];T.format!==Wn?it!==null?ht?F&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ie,0,0,Pe.width,Pe.height,it,Pe.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ie,Mt,Pe.width,Pe.height,0,Pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ht?F&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ie,0,0,Pe.width,Pe.height,it,Ge,Pe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ie,Mt,Pe.width,Pe.height,0,it,Ge,Pe.data)}}}else{if(ne=T.mipmaps,ht&&St){ne.length>0&&Ee++;const ce=ge(ke[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ee,Mt,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(Me){ht?F&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,ke[ce].width,ke[ce].height,it,Ge,ke[ce].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Mt,ke[ce].width,ke[ce].height,0,it,Ge,ke[ce].data);for(let Ie=0;Ie<ne.length;Ie++){const ct=ne[Ie].image[ce].image;ht?F&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ie+1,0,0,ct.width,ct.height,it,Ge,ct.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ie+1,Mt,ct.width,ct.height,0,it,Ge,ct.data)}}else{ht?F&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,it,Ge,ke[ce]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Mt,it,Ge,ke[ce]);for(let Ie=0;Ie<ne.length;Ie++){const Pe=ne[Ie];ht?F&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ie+1,0,0,it,Ge,Pe.image[ce]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ie+1,Mt,it,Ge,Pe.image[ce])}}}m(T)&&p(s.TEXTURE_CUBE_MAP),re.__version=fe.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function Ue(R,T,k,j,fe,re){const Oe=r.convert(k.format,k.colorSpace),Ce=r.convert(k.type),Fe=v(k.internalFormat,Oe,Ce,k.colorSpace),xt=n.get(T),Me=n.get(k);if(Me.__renderTarget=T,!xt.__hasExternalTextures){const ke=Math.max(1,T.width>>re),Qe=Math.max(1,T.height>>re);fe===s.TEXTURE_3D||fe===s.TEXTURE_2D_ARRAY?t.texImage3D(fe,re,Fe,ke,Qe,T.depth,0,Oe,Ce,null):t.texImage2D(fe,re,Fe,ke,Qe,0,Oe,Ce,null)}t.bindFramebuffer(s.FRAMEBUFFER,R),Q(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,j,fe,Me.__webglTexture,0,K(T)):(fe===s.TEXTURE_2D||fe>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,j,fe,Me.__webglTexture,re),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ye(R,T,k){if(s.bindRenderbuffer(s.RENDERBUFFER,R),T.depthBuffer){const j=T.depthTexture,fe=j&&j.isDepthTexture?j.type:null,re=_(T.stencilBuffer,fe),Oe=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ce=K(T);Q(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ce,re,T.width,T.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ce,re,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,re,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Oe,s.RENDERBUFFER,R)}else{const j=T.textures;for(let fe=0;fe<j.length;fe++){const re=j[fe],Oe=r.convert(re.format,re.colorSpace),Ce=r.convert(re.type),Fe=v(re.internalFormat,Oe,Ce,re.colorSpace),xt=K(T);k&&Q(T)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,xt,Fe,T.width,T.height):Q(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,xt,Fe,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,Fe,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ze(R,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=n.get(T.depthTexture);j.__renderTarget=T,(!j.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),se(T.depthTexture,0);const fe=j.__webglTexture,re=K(T);if(T.depthTexture.format===sr)Q(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,fe,0,re):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,fe,0);else if(T.depthTexture.format===pr)Q(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,fe,0,re):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,fe,0);else throw new Error("Unknown depthTexture format")}function Ze(R){const T=n.get(R),k=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){const j=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),j){const fe=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,j.removeEventListener("dispose",fe)};j.addEventListener("dispose",fe),T.__depthDisposeCallback=fe}T.__boundDepthTexture=j}if(R.depthTexture&&!T.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");ze(T.__webglFramebuffer,R)}else if(k){T.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[j]),T.__webglDepthbuffer[j]===void 0)T.__webglDepthbuffer[j]=s.createRenderbuffer(),ye(T.__webglDepthbuffer[j],R,!1);else{const fe=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,re=T.__webglDepthbuffer[j];s.bindRenderbuffer(s.RENDERBUFFER,re),s.framebufferRenderbuffer(s.FRAMEBUFFER,fe,s.RENDERBUFFER,re)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),ye(T.__webglDepthbuffer,R,!1);else{const j=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,fe=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,fe),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,fe)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function he(R,T,k){const j=n.get(R);T!==void 0&&Ue(j.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),k!==void 0&&Ze(R)}function ue(R){const T=R.texture,k=n.get(R),j=n.get(T);R.addEventListener("dispose",w);const fe=R.textures,re=R.isWebGLCubeRenderTarget===!0,Oe=fe.length>1;if(Oe||(j.__webglTexture===void 0&&(j.__webglTexture=s.createTexture()),j.__version=T.version,o.memory.textures++),re){k.__webglFramebuffer=[];for(let Ce=0;Ce<6;Ce++)if(T.mipmaps&&T.mipmaps.length>0){k.__webglFramebuffer[Ce]=[];for(let Fe=0;Fe<T.mipmaps.length;Fe++)k.__webglFramebuffer[Ce][Fe]=s.createFramebuffer()}else k.__webglFramebuffer[Ce]=s.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){k.__webglFramebuffer=[];for(let Ce=0;Ce<T.mipmaps.length;Ce++)k.__webglFramebuffer[Ce]=s.createFramebuffer()}else k.__webglFramebuffer=s.createFramebuffer();if(Oe)for(let Ce=0,Fe=fe.length;Ce<Fe;Ce++){const xt=n.get(fe[Ce]);xt.__webglTexture===void 0&&(xt.__webglTexture=s.createTexture(),o.memory.textures++)}if(R.samples>0&&Q(R)===!1){k.__webglMultisampledFramebuffer=s.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let Ce=0;Ce<fe.length;Ce++){const Fe=fe[Ce];k.__webglColorRenderbuffer[Ce]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,k.__webglColorRenderbuffer[Ce]);const xt=r.convert(Fe.format,Fe.colorSpace),Me=r.convert(Fe.type),ke=v(Fe.internalFormat,xt,Me,Fe.colorSpace,R.isXRRenderTarget===!0),Qe=K(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,Qe,ke,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ce,s.RENDERBUFFER,k.__webglColorRenderbuffer[Ce])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(k.__webglDepthRenderbuffer=s.createRenderbuffer(),ye(k.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(re){t.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture),$e(s.TEXTURE_CUBE_MAP,T);for(let Ce=0;Ce<6;Ce++)if(T.mipmaps&&T.mipmaps.length>0)for(let Fe=0;Fe<T.mipmaps.length;Fe++)Ue(k.__webglFramebuffer[Ce][Fe],R,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Fe);else Ue(k.__webglFramebuffer[Ce],R,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0);m(T)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Oe){for(let Ce=0,Fe=fe.length;Ce<Fe;Ce++){const xt=fe[Ce],Me=n.get(xt);t.bindTexture(s.TEXTURE_2D,Me.__webglTexture),$e(s.TEXTURE_2D,xt),Ue(k.__webglFramebuffer,R,xt,s.COLOR_ATTACHMENT0+Ce,s.TEXTURE_2D,0),m(xt)&&p(s.TEXTURE_2D)}t.unbindTexture()}else{let Ce=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Ce=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Ce,j.__webglTexture),$e(Ce,T),T.mipmaps&&T.mipmaps.length>0)for(let Fe=0;Fe<T.mipmaps.length;Fe++)Ue(k.__webglFramebuffer[Fe],R,T,s.COLOR_ATTACHMENT0,Ce,Fe);else Ue(k.__webglFramebuffer,R,T,s.COLOR_ATTACHMENT0,Ce,0);m(T)&&p(Ce),t.unbindTexture()}R.depthBuffer&&Ze(R)}function V(R){const T=R.textures;for(let k=0,j=T.length;k<j;k++){const fe=T[k];if(m(fe)){const re=b(R),Oe=n.get(fe).__webglTexture;t.bindTexture(re,Oe),p(re),t.unbindTexture()}}}const Y=[],S=[];function ie(R){if(R.samples>0){if(Q(R)===!1){const T=R.textures,k=R.width,j=R.height;let fe=s.COLOR_BUFFER_BIT;const re=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Oe=n.get(R),Ce=T.length>1;if(Ce)for(let Fe=0;Fe<T.length;Fe++)t.bindFramebuffer(s.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Oe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let Fe=0;Fe<T.length;Fe++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(fe|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(fe|=s.STENCIL_BUFFER_BIT)),Ce){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Oe.__webglColorRenderbuffer[Fe]);const xt=n.get(T[Fe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,xt,0)}s.blitFramebuffer(0,0,k,j,0,0,k,j,fe,s.NEAREST),l===!0&&(Y.length=0,S.length=0,Y.push(s.COLOR_ATTACHMENT0+Fe),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Y.push(re),S.push(re),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,S)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Y))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Ce)for(let Fe=0;Fe<T.length;Fe++){t.bindFramebuffer(s.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.RENDERBUFFER,Oe.__webglColorRenderbuffer[Fe]);const xt=n.get(T[Fe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Oe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.TEXTURE_2D,xt,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const T=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function K(R){return Math.min(i.maxSamples,R.samples)}function Q(R){const T=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ee(R){const T=o.render.frame;h.get(R)!==T&&(h.set(R,T),R.update())}function $(R,T){const k=R.colorSpace,j=R.format,fe=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||k!==Pn&&k!==Zi&&(At.getTransfer(k)===kt?(j!==Wn||fe!==Bi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),T}function ge(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=B,this.setTexture2D=se,this.setTexture2DArray=J,this.setTexture3D=le,this.setTextureCube=te,this.rebindTextures=he,this.setupRenderTarget=ue,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=ie,this.setupDepthRenderbuffer=Ze,this.setupFrameBufferTexture=Ue,this.useMultisampledRTT=Q}function Bv(s,e){function t(n,i=Zi){let r;const o=At.getTransfer(i);if(n===Bi)return s.UNSIGNED_BYTE;if(n===Pc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Lc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===hf)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===lf)return s.BYTE;if(n===cf)return s.SHORT;if(n===eo)return s.UNSIGNED_SHORT;if(n===Cc)return s.INT;if(n===ws)return s.UNSIGNED_INT;if(n===ri)return s.FLOAT;if(n===fi)return s.HALF_FLOAT;if(n===uf)return s.ALPHA;if(n===ff)return s.RGB;if(n===Wn)return s.RGBA;if(n===df)return s.LUMINANCE;if(n===pf)return s.LUMINANCE_ALPHA;if(n===sr)return s.DEPTH_COMPONENT;if(n===pr)return s.DEPTH_STENCIL;if(n===Ic)return s.RED;if(n===Dc)return s.RED_INTEGER;if(n===mf)return s.RG;if(n===Nc)return s.RG_INTEGER;if(n===Uc)return s.RGBA_INTEGER;if(n===na||n===ia||n===sa||n===ra)if(o===kt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===na)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===na)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ra)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Bl||n===zl||n===kl||n===Gl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Bl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===zl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===kl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Gl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Hl||n===Vl||n===Wl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Hl||n===Vl)return o===kt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Wl)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Xl||n===ql||n===Yl||n===Kl||n===jl||n===Zl||n===$l||n===Jl||n===Ql||n===ec||n===tc||n===nc||n===ic||n===sc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Xl)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ql)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Yl)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Kl)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===jl)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Zl)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===$l)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Jl)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ql)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ec)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===tc)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===nc)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ic)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===sc)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===oa||n===rc||n===oc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===oa)return o===kt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===rc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===oc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===gf||n===ac||n===lc||n===cc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===oa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ac)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===lc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===cc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===dr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const zv={type:"move"};class vl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const x of e.hand.values()){const m=t.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(zv)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new qe;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const kv=`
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

}`;class Hv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new hn,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new tn({vertexShader:kv,fragmentShader:Gv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new O(new rn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Vv extends Mr{constructor(e,t){super();const n=this;let i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null;const x=new Hv,m=t.getContextAttributes();let p=null,b=null;const v=[],_=[],I=new me;let L=null;const w=new Cn;w.viewport=new Ot;const C=new Cn;C.viewport=new Ot;const M=[w,C],y=new t0;let N=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ae){let Se=v[ae];return Se===void 0&&(Se=new vl,v[ae]=Se),Se.getTargetRaySpace()},this.getControllerGrip=function(ae){let Se=v[ae];return Se===void 0&&(Se=new vl,v[ae]=Se),Se.getGripSpace()},this.getHand=function(ae){let Se=v[ae];return Se===void 0&&(Se=new vl,v[ae]=Se),Se.getHandSpace()};function H(ae){const Se=_.indexOf(ae.inputSource);if(Se===-1)return;const Ue=v[Se];Ue!==void 0&&(Ue.update(ae.inputSource,ae.frame,c||o),Ue.dispatchEvent({type:ae.type,data:ae.inputSource}))}function q(){i.removeEventListener("select",H),i.removeEventListener("selectstart",H),i.removeEventListener("selectend",H),i.removeEventListener("squeeze",H),i.removeEventListener("squeezestart",H),i.removeEventListener("squeezeend",H),i.removeEventListener("end",q),i.removeEventListener("inputsourceschange",se);for(let ae=0;ae<v.length;ae++){const Se=_[ae];Se!==null&&(_[ae]=null,v[ae].disconnect(Se))}N=null,B=null,x.reset(),e.setRenderTarget(p),d=null,f=null,u=null,i=null,b=null,ut.stop(),n.isPresenting=!1,e.setPixelRatio(L),e.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ae){r=ae,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ae){a=ae,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ae){c=ae},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(ae){if(i=ae,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",H),i.addEventListener("selectstart",H),i.addEventListener("selectend",H),i.addEventListener("squeeze",H),i.addEventListener("squeezestart",H),i.addEventListener("squeezeend",H),i.addEventListener("end",q),i.addEventListener("inputsourceschange",se),m.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(I),i.enabledFeatures!==void 0&&i.enabledFeatures.includes("layers")){let Ue=null,ye=null,ze=null;m.depth&&(ze=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ue=m.stencil?pr:sr,ye=m.stencil?dr:ws);const Ze={colorFormat:t.RGBA8,depthFormat:ze,scaleFactor:r};u=new XRWebGLBinding(i,t),f=u.createProjectionLayer(Ze),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),b=new jn(f.textureWidth,f.textureHeight,{format:Wn,type:Bi,depthTexture:new Uf(f.textureWidth,f.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,Ue),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}else{const Ue={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,Ue),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new jn(d.framebufferWidth,d.framebufferHeight,{format:Wn,type:Bi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),ut.setContext(i),ut.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function se(ae){for(let Se=0;Se<ae.removed.length;Se++){const Ue=ae.removed[Se],ye=_.indexOf(Ue);ye>=0&&(_[ye]=null,v[ye].disconnect(Ue))}for(let Se=0;Se<ae.added.length;Se++){const Ue=ae.added[Se];let ye=_.indexOf(Ue);if(ye===-1){for(let Ze=0;Ze<v.length;Ze++)if(Ze>=_.length){_.push(Ue),ye=Ze;break}else if(_[Ze]===null){_[Ze]=Ue,ye=Ze;break}if(ye===-1)break}const ze=v[ye];ze&&ze.connect(Ue)}}const J=new P,le=new P;function te(ae,Se,Ue){J.setFromMatrixPosition(Se.matrixWorld),le.setFromMatrixPosition(Ue.matrixWorld);const ye=J.distanceTo(le),ze=Se.projectionMatrix.elements,Ze=Ue.projectionMatrix.elements,he=ze[14]/(ze[10]-1),ue=ze[14]/(ze[10]+1),V=(ze[9]+1)/ze[5],Y=(ze[9]-1)/ze[5],S=(ze[8]-1)/ze[0],ie=(Ze[8]+1)/Ze[0],K=he*S,Q=he*ie,ee=ye/(-S+ie),$=ee*-S;if(Se.matrixWorld.decompose(ae.position,ae.quaternion,ae.scale),ae.translateX($),ae.translateZ(ee),ae.matrixWorld.compose(ae.position,ae.quaternion,ae.scale),ae.matrixWorldInverse.copy(ae.matrixWorld).invert(),ze[10]===-1)ae.projectionMatrix.copy(Se.projectionMatrix),ae.projectionMatrixInverse.copy(Se.projectionMatrixInverse);else{const ge=he+ee,R=ue+ee,T=K-$,k=Q+(ye-$),j=V*ue/R*ge,fe=Y*ue/R*ge;ae.projectionMatrix.makePerspective(T,k,j,fe,ge,R),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert()}}function we(ae,Se){Se===null?ae.matrixWorld.copy(ae.matrix):ae.matrixWorld.multiplyMatrices(Se.matrixWorld,ae.matrix),ae.matrixWorldInverse.copy(ae.matrixWorld).invert()}this.updateCamera=function(ae){if(i===null)return;let Se=ae.near,Ue=ae.far;x.texture!==null&&(x.depthNear>0&&(Se=x.depthNear),x.depthFar>0&&(Ue=x.depthFar)),y.near=C.near=w.near=Se,y.far=C.far=w.far=Ue,(N!==y.near||B!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),N=y.near,B=y.far),w.layers.mask=ae.layers.mask|2,C.layers.mask=ae.layers.mask|4,y.layers.mask=w.layers.mask|C.layers.mask;const ye=ae.parent,ze=y.cameras;we(y,ye);for(let Ze=0;Ze<ze.length;Ze++)we(ze[Ze],ye);ze.length===2?te(y,w,C):y.projectionMatrix.copy(w.projectionMatrix),be(ae,y,ye)};function be(ae,Se,Ue){Ue===null?ae.matrix.copy(Se.matrixWorld):(ae.matrix.copy(Ue.matrixWorld),ae.matrix.invert(),ae.matrix.multiply(Se.matrixWorld)),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.updateMatrixWorld(!0),ae.projectionMatrix.copy(Se.projectionMatrix),ae.projectionMatrixInverse.copy(Se.projectionMatrixInverse),ae.isPerspectiveCamera&&(ae.fov=mr*2*Math.atan(1/ae.projectionMatrix.elements[5]),ae.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(ae){l=ae,f!==null&&(f.fixedFoveation=ae),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ae)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let Re=null;function $e(ae,Se){if(h=Se.getViewerPose(c||o),g=Se,h!==null){const Ue=h.views;d!==null&&(e.setRenderTargetFramebuffer(b,d.framebuffer),e.setRenderTarget(b));let ye=!1;Ue.length!==y.cameras.length&&(y.cameras.length=0,ye=!0);for(let Ze=0;Ze<Ue.length;Ze++){const he=Ue[Ze];let ue=null;if(d!==null)ue=d.getViewport(he);else{const Y=u.getViewSubImage(f,he);ue=Y.viewport,Ze===0&&(e.setRenderTargetTextures(b,Y.colorTexture,f.ignoreDepthValues?void 0:Y.depthStencilTexture),e.setRenderTarget(b))}let V=M[Ze];V===void 0&&(V=new Cn,V.layers.enable(Ze),V.viewport=new Ot,M[Ze]=V),V.matrix.fromArray(he.transform.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale),V.projectionMatrix.fromArray(he.projectionMatrix),V.projectionMatrixInverse.copy(V.projectionMatrix).invert(),V.viewport.set(ue.x,ue.y,ue.width,ue.height),Ze===0&&(y.matrix.copy(V.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ye===!0&&y.cameras.push(V)}const ze=i.enabledFeatures;if(ze&&ze.includes("depth-sensing")){const Ze=u.getDepthInformation(Ue[0]);Ze&&Ze.isValid&&Ze.texture&&x.init(e,Ze,i.renderState)}}for(let Ue=0;Ue<v.length;Ue++){const ye=_[Ue],ze=v[Ue];ye!==null&&ze!==void 0&&ze.update(ye,Se,c||o)}Re&&Re(ae,Se),Se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Se}),g=null}const ut=new Kf;ut.setAnimationLoop($e),this.setAnimationLoop=function(ae){Re=ae},this.dispose=function(){}}}const ms=new di,Wv=new lt;function Xv(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Ef(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,b,v,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,b,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===on&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===on&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const b=e.get(p),v=b.envMap,_=b.envMapRotation;v&&(m.envMap.value=v,ms.copy(_),ms.x*=-1,ms.y*=-1,ms.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ms.y*=-1,ms.z*=-1),m.envMapRotation.value.setFromMatrix4(Wv.makeRotationFromEuler(ms)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=v*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===on&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){const b=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function qv(s,e,t,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,v){const _=v.program;n.uniformBlockBinding(b,_)}function c(b,v){let _=i[b.id];_===void 0&&(g(b),_=h(b),i[b.id]=_,b.addEventListener("dispose",m));const I=v.program;n.updateUBOMapping(b,I);const L=e.render.frame;r[b.id]!==L&&(f(b),r[b.id]=L)}function h(b){const v=u();b.__bindingPointIndex=v;const _=s.createBuffer(),I=b.__size,L=b.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,I,L),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,_),_}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){const v=i[b.id],_=b.uniforms,I=b.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let L=0,w=_.length;L<w;L++){const C=Array.isArray(_[L])?_[L]:[_[L]];for(let M=0,y=C.length;M<y;M++){const N=C[M];if(d(N,L,M,I)===!0){const B=N.__offset,H=Array.isArray(N.value)?N.value:[N.value];let q=0;for(let se=0;se<H.length;se++){const J=H[se],le=x(J);typeof J=="number"||typeof J=="boolean"?(N.__data[0]=J,s.bufferSubData(s.UNIFORM_BUFFER,B+q,N.__data)):J.isMatrix3?(N.__data[0]=J.elements[0],N.__data[1]=J.elements[1],N.__data[2]=J.elements[2],N.__data[3]=0,N.__data[4]=J.elements[3],N.__data[5]=J.elements[4],N.__data[6]=J.elements[5],N.__data[7]=0,N.__data[8]=J.elements[6],N.__data[9]=J.elements[7],N.__data[10]=J.elements[8],N.__data[11]=0):(J.toArray(N.__data,q),q+=le.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,B,N.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(b,v,_,I){const L=b.value,w=v+"_"+_;if(I[w]===void 0)return typeof L=="number"||typeof L=="boolean"?I[w]=L:I[w]=L.clone(),!0;{const C=I[w];if(typeof L=="number"||typeof L=="boolean"){if(C!==L)return I[w]=L,!0}else if(C.equals(L)===!1)return C.copy(L),!0}return!1}function g(b){const v=b.uniforms;let _=0;const I=16;for(let w=0,C=v.length;w<C;w++){const M=Array.isArray(v[w])?v[w]:[v[w]];for(let y=0,N=M.length;y<N;y++){const B=M[y],H=Array.isArray(B.value)?B.value:[B.value];for(let q=0,se=H.length;q<se;q++){const J=H[q],le=x(J),te=_%I,we=te%le.boundary,be=te+we;_+=we,be!==0&&I-be<le.storage&&(_+=I-be),B.__data=new Float32Array(le.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=_,_+=le.storage}}}const L=_%I;return L>0&&(_+=I-L),b.__size=_,b.__cache={},this}function x(b){const v={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(v.boundary=4,v.storage=4):b.isVector2?(v.boundary=8,v.storage=8):b.isVector3||b.isColor?(v.boundary=16,v.storage=12):b.isVector4?(v.boundary=16,v.storage=16):b.isMatrix3?(v.boundary=48,v.storage=48):b.isMatrix4?(v.boundary=64,v.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),v}function m(b){const v=b.target;v.removeEventListener("dispose",m);const _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function p(){for(const b in i)s.deleteBuffer(i[b]);o=[],i={},r={}}return{bind:l,update:c,dispose:p}}class Yv{constructor(e={}){const{canvas:t=xp(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,p=null;const b=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=vt,this.toneMapping=Ni,this.toneMappingExposure=1;const _=this;let I=!1,L=0,w=0,C=null,M=-1,y=null;const N=new Ot,B=new Ot;let H=null;const q=new pe(0);let se=0,J=t.width,le=t.height,te=1,we=null,be=null;const Re=new Ot(0,0,J,le),$e=new Ot(0,0,J,le);let ut=!1;const ae=new Gc;let Se=!1,Ue=!1;this.transmissionResolutionScale=1;const ye=new lt,ze=new lt,Ze=new P,he=new Ot,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let V=!1;function Y(){return C===null?te:1}let S=n;function ie(A,z){return t.getContext(A,z)}try{const A={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ac}`),t.addEventListener("webglcontextlost",ce,!1),t.addEventListener("webglcontextrestored",Ie,!1),t.addEventListener("webglcontextcreationerror",Pe,!1),S===null){const z="webgl2";if(S=ie(z,A),S===null)throw ie(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let K,Q,ee,$,ge,R,T,k,j,fe,re,Oe,Ce,Fe,xt,Me,ke,Qe,it,Ge,Mt,ht,St,F;function Ee(){K=new n_(S),K.init(),ht=new Bv(S,K),Q=new Zx(S,K,e,ht),ee=new Fv(S,K),Q.reverseDepthBuffer&&f&&ee.buffers.depth.setReversed(!0),$=new r_(S),ge=new Tv,R=new Ov(S,K,ee,ge,Q,ht,$),T=new Jx(_),k=new t_(_),j=new f0(S),St=new Kx(S,j),fe=new i_(S,j,$,St),re=new a_(S,fe,j,$),it=new o_(S,Q,R),Me=new $x(ge),Oe=new Sv(_,T,k,K,Q,St,Me),Ce=new Xv(_,ge),Fe=new bv,xt=new Lv(K),Qe=new Yx(_,T,k,ee,re,d,l),ke=new Nv(_,re,Q),F=new qv(S,$,Q,ee),Ge=new jx(S,K,$),Mt=new s_(S,K,$),$.programs=Oe.programs,_.capabilities=Q,_.extensions=K,_.properties=ge,_.renderLists=Fe,_.shadowMap=ke,_.state=ee,_.info=$}Ee();const ne=new Vv(_,S);this.xr=ne,this.getContext=function(){return S},this.getContextAttributes=function(){return S.getContextAttributes()},this.forceContextLoss=function(){const A=K.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=K.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(A){A!==void 0&&(te=A,this.setSize(J,le,!1))},this.getSize=function(A){return A.set(J,le)},this.setSize=function(A,z,X=!0){if(ne.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}J=A,le=z,t.width=Math.floor(A*te),t.height=Math.floor(z*te),X===!0&&(t.style.width=A+"px",t.style.height=z+"px"),this.setViewport(0,0,A,z)},this.getDrawingBufferSize=function(A){return A.set(J*te,le*te).floor()},this.setDrawingBufferSize=function(A,z,X){J=A,le=z,te=X,t.width=Math.floor(A*X),t.height=Math.floor(z*X),this.setViewport(0,0,A,z)},this.getCurrentViewport=function(A){return A.copy(N)},this.getViewport=function(A){return A.copy(Re)},this.setViewport=function(A,z,X,W){A.isVector4?Re.set(A.x,A.y,A.z,A.w):Re.set(A,z,X,W),ee.viewport(N.copy(Re).multiplyScalar(te).round())},this.getScissor=function(A){return A.copy($e)},this.setScissor=function(A,z,X,W){A.isVector4?$e.set(A.x,A.y,A.z,A.w):$e.set(A,z,X,W),ee.scissor(B.copy($e).multiplyScalar(te).round())},this.getScissorTest=function(){return ut},this.setScissorTest=function(A){ee.setScissorTest(ut=A)},this.setOpaqueSort=function(A){we=A},this.setTransparentSort=function(A){be=A},this.getClearColor=function(A){return A.copy(Qe.getClearColor())},this.setClearColor=function(){Qe.setClearColor.apply(Qe,arguments)},this.getClearAlpha=function(){return Qe.getClearAlpha()},this.setClearAlpha=function(){Qe.setClearAlpha.apply(Qe,arguments)},this.clear=function(A=!0,z=!0,X=!0){let W=0;if(A){let G=!1;if(C!==null){const ve=C.texture.format;G=ve===Uc||ve===Nc||ve===Dc}if(G){const ve=C.texture.type,Le=ve===Bi||ve===ws||ve===eo||ve===dr||ve===Pc||ve===Lc,Be=Qe.getClearColor(),He=Qe.getClearAlpha(),nt=Be.r,st=Be.g,Ke=Be.b;Le?(g[0]=nt,g[1]=st,g[2]=Ke,g[3]=He,S.clearBufferuiv(S.COLOR,0,g)):(x[0]=nt,x[1]=st,x[2]=Ke,x[3]=He,S.clearBufferiv(S.COLOR,0,x))}else W|=S.COLOR_BUFFER_BIT}z&&(W|=S.DEPTH_BUFFER_BIT),X&&(W|=S.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),S.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),Qe.dispose(),Fe.dispose(),xt.dispose(),ge.dispose(),T.dispose(),k.dispose(),re.dispose(),St.dispose(),F.dispose(),Oe.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",mo),ne.removeEventListener("sessionend",As),_i.stop()};function ce(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function Ie(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;const A=$.autoReset,z=ke.enabled,X=ke.autoUpdate,W=ke.needsUpdate,G=ke.type;Ee(),$.autoReset=A,ke.enabled=z,ke.autoUpdate=X,ke.needsUpdate=W,ke.type=G}function Pe(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ct(A){const z=A.target;z.removeEventListener("dispose",ct),Yt(z)}function Yt(A){nn(A),ge.remove(A)}function nn(A){const z=ge.get(A).programs;z!==void 0&&(z.forEach(function(X){Oe.releaseProgram(X)}),A.isShaderMaterial&&Oe.releaseShaderCache(A))}this.renderBufferDirect=function(A,z,X,W,G,ve){z===null&&(z=ue);const Le=G.isMesh&&G.matrixWorld.determinant()<0,Be=go(A,z,X,W,G);ee.setMaterial(W,Le);let He=X.index,nt=1;if(W.wireframe===!0){if(He=fe.getWireframeAttribute(X),He===void 0)return;nt=2}const st=X.drawRange,Ke=X.attributes.position;let wt=st.start*nt,bt=(st.start+st.count)*nt;ve!==null&&(wt=Math.max(wt,ve.start*nt),bt=Math.min(bt,(ve.start+ve.count)*nt)),He!==null?(wt=Math.max(wt,0),bt=Math.min(bt,He.count)):Ke!=null&&(wt=Math.max(wt,0),bt=Math.min(bt,Ke.count));const Zt=bt-wt;if(Zt<0||Zt===1/0)return;St.setup(G,W,Be,X,He);let Xt,Rt=Ge;if(He!==null&&(Xt=j.get(He),Rt=Mt,Rt.setIndex(Xt)),G.isMesh)W.wireframe===!0?(ee.setLineWidth(W.wireframeLinewidth*Y()),Rt.setMode(S.LINES)):Rt.setMode(S.TRIANGLES);else if(G.isLine){let Ye=W.linewidth;Ye===void 0&&(Ye=1),ee.setLineWidth(Ye*Y()),G.isLineSegments?Rt.setMode(S.LINES):G.isLineLoop?Rt.setMode(S.LINE_LOOP):Rt.setMode(S.LINE_STRIP)}else G.isPoints?Rt.setMode(S.POINTS):G.isSprite&&Rt.setMode(S.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)Rt.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(K.get("WEBGL_multi_draw"))Rt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const Ye=G._multiDrawStarts,an=G._multiDrawCounts,Lt=G._multiDrawCount,wn=He?j.get(He).bytesPerElement:1,ki=ge.get(W).currentProgram.getUniforms();for(let bn=0;bn<Lt;bn++)ki.setValue(S,"_gl_DrawID",bn),Rt.render(Ye[bn]/wn,an[bn])}else if(G.isInstancedMesh)Rt.renderInstances(wt,Zt,G.count);else if(X.isInstancedBufferGeometry){const Ye=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,an=Math.min(X.instanceCount,Ye);Rt.renderInstances(wt,Zt,an)}else Rt.render(wt,Zt)};function Nt(A,z,X){A.transparent===!0&&A.side===Bt&&A.forceSinglePass===!1?(A.side=on,A.needsUpdate=!0,vi(A,z,X),A.side=$n,A.needsUpdate=!0,vi(A,z,X),A.side=Bt):vi(A,z,X)}this.compile=function(A,z,X=null){X===null&&(X=A),p=xt.get(X),p.init(z),v.push(p),X.traverseVisible(function(G){G.isLight&&G.layers.test(z.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),A!==X&&A.traverseVisible(function(G){G.isLight&&G.layers.test(z.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),p.setupLights();const W=new Set;return A.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const ve=G.material;if(ve)if(Array.isArray(ve))for(let Le=0;Le<ve.length;Le++){const Be=ve[Le];Nt(Be,X,G),W.add(Be)}else Nt(ve,X,G),W.add(ve)}),v.pop(),p=null,W},this.compileAsync=function(A,z,X=null){const W=this.compile(A,z,X);return new Promise(G=>{function ve(){if(W.forEach(function(Le){ge.get(Le).currentProgram.isReady()&&W.delete(Le)}),W.size===0){G(A);return}setTimeout(ve,10)}K.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let On=null;function Jn(A){On&&On(A)}function mo(){_i.stop()}function As(){_i.start()}const _i=new Kf;_i.setAnimationLoop(Jn),typeof self<"u"&&_i.setContext(self),this.setAnimationLoop=function(A){On=A,ne.setAnimationLoop(A),A===null?_i.stop():_i.start()},ne.addEventListener("sessionstart",mo),ne.addEventListener("sessionend",As),this.render=function(A,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(z),z=ne.getCamera()),A.isScene===!0&&A.onBeforeRender(_,A,z,C),p=xt.get(A,v.length),p.init(z),v.push(p),ze.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),ae.setFromProjectionMatrix(ze),Ue=this.localClippingEnabled,Se=Me.init(this.clippingPlanes,Ue),m=Fe.get(A,b.length),m.init(),b.push(m),ne.enabled===!0&&ne.isPresenting===!0){const ve=_.xr.getDepthSensingMesh();ve!==null&&Rr(ve,z,-1/0,_.sortObjects)}Rr(A,z,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(we,be),V=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,V&&Qe.addToRenderList(m,A),this.info.render.frame++,Se===!0&&Me.beginShadows();const X=p.state.shadowsArray;ke.render(X,A,z),Se===!0&&Me.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=m.opaque,G=m.transmissive;if(p.setupLights(),z.isArrayCamera){const ve=z.cameras;if(G.length>0)for(let Le=0,Be=ve.length;Le<Be;Le++){const He=ve[Le];ot(W,G,A,He)}V&&Qe.render(A);for(let Le=0,Be=ve.length;Le<Be;Le++){const He=ve[Le];rs(m,A,He,He.viewport)}}else G.length>0&&ot(W,G,A,z),V&&Qe.render(A),rs(m,A,z);C!==null&&w===0&&(R.updateMultisampleRenderTarget(C),R.updateRenderTargetMipmap(C)),A.isScene===!0&&A.onAfterRender(_,A,z),St.resetDefaultState(),M=-1,y=null,v.pop(),v.length>0?(p=v[v.length-1],Se===!0&&Me.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function Rr(A,z,X,W){if(A.visible===!1)return;if(A.layers.test(z.layers)){if(A.isGroup)X=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(z);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||ae.intersectsSprite(A)){W&&he.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ze);const Le=re.update(A),Be=A.material;Be.visible&&m.push(A,Le,Be,X,he.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||ae.intersectsObject(A))){const Le=re.update(A),Be=A.material;if(W&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),he.copy(A.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),he.copy(Le.boundingSphere.center)),he.applyMatrix4(A.matrixWorld).applyMatrix4(ze)),Array.isArray(Be)){const He=Le.groups;for(let nt=0,st=He.length;nt<st;nt++){const Ke=He[nt],wt=Be[Ke.materialIndex];wt&&wt.visible&&m.push(A,Le,wt,X,he.z,Ke)}}else Be.visible&&m.push(A,Le,Be,X,he.z,null)}}const ve=A.children;for(let Le=0,Be=ve.length;Le<Be;Le++)Rr(ve[Le],z,X,W)}function rs(A,z,X,W){const G=A.opaque,ve=A.transmissive,Le=A.transparent;p.setupLightsView(X),Se===!0&&Me.setGlobalState(_.clippingPlanes,X),W&&ee.viewport(N.copy(W)),G.length>0&&Xn(G,z,X),ve.length>0&&Xn(ve,z,X),Le.length>0&&Xn(Le,z,X),ee.buffers.depth.setTest(!0),ee.buffers.depth.setMask(!0),ee.buffers.color.setMask(!0),ee.setPolygonOffset(!1)}function ot(A,z,X,W){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new jn(1,1,{generateMipmaps:!0,type:K.has("EXT_color_buffer_half_float")||K.has("EXT_color_buffer_float")?fi:Bi,minFilter:Li,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:At.workingColorSpace}));const ve=p.state.transmissionRenderTarget[W.id],Le=W.viewport||N;ve.setSize(Le.z*_.transmissionResolutionScale,Le.w*_.transmissionResolutionScale);const Be=_.getRenderTarget();_.setRenderTarget(ve),_.getClearColor(q),se=_.getClearAlpha(),se<1&&_.setClearColor(16777215,.5),_.clear(),V&&Qe.render(X);const He=_.toneMapping;_.toneMapping=Ni;const nt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),Se===!0&&Me.setGlobalState(_.clippingPlanes,W),Xn(A,X,W),R.updateMultisampleRenderTarget(ve),R.updateRenderTargetMipmap(ve),K.has("WEBGL_multisampled_render_to_texture")===!1){let st=!1;for(let Ke=0,wt=z.length;Ke<wt;Ke++){const bt=z[Ke],Zt=bt.object,Xt=bt.geometry,Rt=bt.material,Ye=bt.group;if(Rt.side===Bt&&Zt.layers.test(W.layers)){const an=Rt.side;Rt.side=on,Rt.needsUpdate=!0,zi(Zt,X,W,Xt,Rt,Ye),Rt.side=an,Rt.needsUpdate=!0,st=!0}}st===!0&&(R.updateMultisampleRenderTarget(ve),R.updateRenderTargetMipmap(ve))}_.setRenderTarget(Be),_.setClearColor(q,se),nt!==void 0&&(W.viewport=nt),_.toneMapping=He}function Xn(A,z,X){const W=z.isScene===!0?z.overrideMaterial:null;for(let G=0,ve=A.length;G<ve;G++){const Le=A[G],Be=Le.object,He=Le.geometry,nt=W===null?Le.material:W,st=Le.group;Be.layers.test(X.layers)&&zi(Be,z,X,He,nt,st)}}function zi(A,z,X,W,G,ve){A.onBeforeRender(_,z,X,W,G,ve),A.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),G.onBeforeRender(_,z,X,W,A,ve),G.transparent===!0&&G.side===Bt&&G.forceSinglePass===!1?(G.side=on,G.needsUpdate=!0,_.renderBufferDirect(X,z,W,G,A,ve),G.side=$n,G.needsUpdate=!0,_.renderBufferDirect(X,z,W,G,A,ve),G.side=Bt):_.renderBufferDirect(X,z,W,G,A,ve),A.onAfterRender(_,z,X,W,G,ve)}function vi(A,z,X){z.isScene!==!0&&(z=ue);const W=ge.get(A),G=p.state.lights,ve=p.state.shadowsArray,Le=G.state.version,Be=Oe.getParameters(A,G.state,ve,z,X),He=Oe.getProgramCacheKey(Be);let nt=W.programs;W.environment=A.isMeshStandardMaterial?z.environment:null,W.fog=z.fog,W.envMap=(A.isMeshStandardMaterial?k:T).get(A.envMap||W.environment),W.envMapRotation=W.environment!==null&&A.envMap===null?z.environmentRotation:A.envMapRotation,nt===void 0&&(A.addEventListener("dispose",ct),nt=new Map,W.programs=nt);let st=nt.get(He);if(st!==void 0){if(W.currentProgram===st&&W.lightsStateVersion===Le)return Pr(A,Be),st}else Be.uniforms=Oe.getUniforms(A),A.onBeforeCompile(Be,_),st=Oe.acquireProgram(Be,He),nt.set(He,st),W.uniforms=Be.uniforms;const Ke=W.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ke.clippingPlanes=Me.uniform),Pr(A,Be),W.needsLights=os(A),W.lightsStateVersion=Le,W.needsLights&&(Ke.ambientLightColor.value=G.state.ambient,Ke.lightProbe.value=G.state.probe,Ke.directionalLights.value=G.state.directional,Ke.directionalLightShadows.value=G.state.directionalShadow,Ke.spotLights.value=G.state.spot,Ke.spotLightShadows.value=G.state.spotShadow,Ke.rectAreaLights.value=G.state.rectArea,Ke.ltc_1.value=G.state.rectAreaLTC1,Ke.ltc_2.value=G.state.rectAreaLTC2,Ke.pointLights.value=G.state.point,Ke.pointLightShadows.value=G.state.pointShadow,Ke.hemisphereLights.value=G.state.hemi,Ke.directionalShadowMap.value=G.state.directionalShadowMap,Ke.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ke.spotShadowMap.value=G.state.spotShadowMap,Ke.spotLightMatrix.value=G.state.spotLightMatrix,Ke.spotLightMap.value=G.state.spotLightMap,Ke.pointShadowMap.value=G.state.pointShadowMap,Ke.pointShadowMatrix.value=G.state.pointShadowMatrix),W.currentProgram=st,W.uniformsList=null,st}function Cr(A){if(A.uniformsList===null){const z=A.currentProgram.getUniforms();A.uniformsList=la.seqWithValue(z.seq,A.uniforms)}return A.uniformsList}function Pr(A,z){const X=ge.get(A);X.outputColorSpace=z.outputColorSpace,X.batching=z.batching,X.batchingColor=z.batchingColor,X.instancing=z.instancing,X.instancingColor=z.instancingColor,X.instancingMorph=z.instancingMorph,X.skinning=z.skinning,X.morphTargets=z.morphTargets,X.morphNormals=z.morphNormals,X.morphColors=z.morphColors,X.morphTargetsCount=z.morphTargetsCount,X.numClippingPlanes=z.numClippingPlanes,X.numIntersection=z.numClipIntersection,X.vertexAlphas=z.vertexAlphas,X.vertexTangents=z.vertexTangents,X.toneMapping=z.toneMapping}function go(A,z,X,W,G){z.isScene!==!0&&(z=ue),R.resetTextureUnits();const ve=z.fog,Le=W.isMeshStandardMaterial?z.environment:null,Be=C===null?_.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Pn,He=(W.isMeshStandardMaterial?k:T).get(W.envMap||Le),nt=W.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,st=!!X.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ke=!!X.morphAttributes.position,wt=!!X.morphAttributes.normal,bt=!!X.morphAttributes.color;let Zt=Ni;W.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Zt=_.toneMapping);const Xt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Rt=Xt!==void 0?Xt.length:0,Ye=ge.get(W),an=p.state.lights;if(Se===!0&&(Ue===!0||A!==y)){const gn=A===y&&W.id===M;Me.setState(W,A,gn)}let Lt=!1;W.version===Ye.__version?(Ye.needsLights&&Ye.lightsStateVersion!==an.state.version||Ye.outputColorSpace!==Be||G.isBatchedMesh&&Ye.batching===!1||!G.isBatchedMesh&&Ye.batching===!0||G.isBatchedMesh&&Ye.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Ye.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Ye.instancing===!1||!G.isInstancedMesh&&Ye.instancing===!0||G.isSkinnedMesh&&Ye.skinning===!1||!G.isSkinnedMesh&&Ye.skinning===!0||G.isInstancedMesh&&Ye.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ye.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ye.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ye.instancingMorph===!1&&G.morphTexture!==null||Ye.envMap!==He||W.fog===!0&&Ye.fog!==ve||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==Me.numPlanes||Ye.numIntersection!==Me.numIntersection)||Ye.vertexAlphas!==nt||Ye.vertexTangents!==st||Ye.morphTargets!==Ke||Ye.morphNormals!==wt||Ye.morphColors!==bt||Ye.toneMapping!==Zt||Ye.morphTargetsCount!==Rt)&&(Lt=!0):(Lt=!0,Ye.__version=W.version);let wn=Ye.currentProgram;Lt===!0&&(wn=vi(W,z,G));let ki=!1,bn=!1,as=!1;const Vt=wn.getUniforms(),Ln=Ye.uniforms;if(ee.useProgram(wn.program)&&(ki=!0,bn=!0,as=!0),W.id!==M&&(M=W.id,bn=!0),ki||y!==A){ee.buffers.depth.getReversed()?(ye.copy(A.projectionMatrix),vp(ye),yp(ye),Vt.setValue(S,"projectionMatrix",ye)):Vt.setValue(S,"projectionMatrix",A.projectionMatrix),Vt.setValue(S,"viewMatrix",A.matrixWorldInverse);const xn=Vt.map.cameraPosition;xn!==void 0&&xn.setValue(S,Ze.setFromMatrixPosition(A.matrixWorld)),Q.logarithmicDepthBuffer&&Vt.setValue(S,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Vt.setValue(S,"isOrthographic",A.isOrthographicCamera===!0),y!==A&&(y=A,bn=!0,as=!0)}if(G.isSkinnedMesh){Vt.setOptional(S,G,"bindMatrix"),Vt.setOptional(S,G,"bindMatrixInverse");const gn=G.skeleton;gn&&(gn.boneTexture===null&&gn.computeBoneTexture(),Vt.setValue(S,"boneTexture",gn.boneTexture,R))}G.isBatchedMesh&&(Vt.setOptional(S,G,"batchingTexture"),Vt.setValue(S,"batchingTexture",G._matricesTexture,R),Vt.setOptional(S,G,"batchingIdTexture"),Vt.setValue(S,"batchingIdTexture",G._indirectTexture,R),Vt.setOptional(S,G,"batchingColorTexture"),G._colorsTexture!==null&&Vt.setValue(S,"batchingColorTexture",G._colorsTexture,R));const In=X.morphAttributes;if((In.position!==void 0||In.normal!==void 0||In.color!==void 0)&&it.update(G,X,wn),(bn||Ye.receiveShadow!==G.receiveShadow)&&(Ye.receiveShadow=G.receiveShadow,Vt.setValue(S,"receiveShadow",G.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Ln.envMap.value=He,Ln.flipEnvMap.value=He.isCubeTexture&&He.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&z.environment!==null&&(Ln.envMapIntensity.value=z.environmentIntensity),bn&&(Vt.setValue(S,"toneMappingExposure",_.toneMappingExposure),Ye.needsLights&&Rs(Ln,as),ve&&W.fog===!0&&Ce.refreshFogUniforms(Ln,ve),Ce.refreshMaterialUniforms(Ln,W,te,le,p.state.transmissionRenderTarget[A.id]),la.upload(S,Cr(Ye),Ln,R)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(la.upload(S,Cr(Ye),Ln,R),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Vt.setValue(S,"center",G.center),Vt.setValue(S,"modelViewMatrix",G.modelViewMatrix),Vt.setValue(S,"normalMatrix",G.normalMatrix),Vt.setValue(S,"modelMatrix",G.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const gn=W.uniformsGroups;for(let xn=0,Ps=gn.length;xn<Ps;xn++){const Qn=gn[xn];F.update(Qn,wn),F.bind(Qn,wn)}}return wn}function Rs(A,z){A.ambientLightColor.needsUpdate=z,A.lightProbe.needsUpdate=z,A.directionalLights.needsUpdate=z,A.directionalLightShadows.needsUpdate=z,A.pointLights.needsUpdate=z,A.pointLightShadows.needsUpdate=z,A.spotLights.needsUpdate=z,A.spotLightShadows.needsUpdate=z,A.rectAreaLights.needsUpdate=z,A.hemisphereLights.needsUpdate=z}function os(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(A,z,X){ge.get(A.texture).__webglTexture=z,ge.get(A.depthTexture).__webglTexture=X;const W=ge.get(A);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=X===void 0,W.__autoAllocateDepthBuffer||K.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,z){const X=ge.get(A);X.__webglFramebuffer=z,X.__useDefaultFramebuffer=z===void 0};const Na=S.createFramebuffer();this.setRenderTarget=function(A,z=0,X=0){C=A,L=z,w=X;let W=!0,G=null,ve=!1,Le=!1;if(A){const He=ge.get(A);if(He.__useDefaultFramebuffer!==void 0)ee.bindFramebuffer(S.FRAMEBUFFER,null),W=!1;else if(He.__webglFramebuffer===void 0)R.setupRenderTarget(A);else if(He.__hasExternalTextures)R.rebindTextures(A,ge.get(A.texture).__webglTexture,ge.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Ke=A.depthTexture;if(He.__boundDepthTexture!==Ke){if(Ke!==null&&ge.has(Ke)&&(A.width!==Ke.image.width||A.height!==Ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(A)}}const nt=A.texture;(nt.isData3DTexture||nt.isDataArrayTexture||nt.isCompressedArrayTexture)&&(Le=!0);const st=ge.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(st[z])?G=st[z][X]:G=st[z],ve=!0):A.samples>0&&R.useMultisampledRTT(A)===!1?G=ge.get(A).__webglMultisampledFramebuffer:Array.isArray(st)?G=st[X]:G=st,N.copy(A.viewport),B.copy(A.scissor),H=A.scissorTest}else N.copy(Re).multiplyScalar(te).floor(),B.copy($e).multiplyScalar(te).floor(),H=ut;if(X!==0&&(G=Na),ee.bindFramebuffer(S.FRAMEBUFFER,G)&&W&&ee.drawBuffers(A,G),ee.viewport(N),ee.scissor(B),ee.setScissorTest(H),ve){const He=ge.get(A.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_CUBE_MAP_POSITIVE_X+z,He.__webglTexture,X)}else if(Le){const He=ge.get(A.texture),nt=z;S.framebufferTextureLayer(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,He.__webglTexture,X,nt)}else if(A!==null&&X!==0){const He=ge.get(A.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,He.__webglTexture,X)}M=-1},this.readRenderTargetPixels=function(A,z,X,W,G,ve,Le){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=ge.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Le!==void 0&&(Be=Be[Le]),Be){ee.bindFramebuffer(S.FRAMEBUFFER,Be);try{const He=A.texture,nt=He.format,st=He.type;if(!Q.textureFormatReadable(nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Q.textureTypeReadable(st)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=A.width-W&&X>=0&&X<=A.height-G&&S.readPixels(z,X,W,G,ht.convert(nt),ht.convert(st),ve)}finally{const He=C!==null?ge.get(C).__webglFramebuffer:null;ee.bindFramebuffer(S.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(A,z,X,W,G,ve,Le){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=ge.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Le!==void 0&&(Be=Be[Le]),Be){const He=A.texture,nt=He.format,st=He.type;if(!Q.textureFormatReadable(nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Q.textureTypeReadable(st))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=A.width-W&&X>=0&&X<=A.height-G){ee.bindFramebuffer(S.FRAMEBUFFER,Be);const Ke=S.createBuffer();S.bindBuffer(S.PIXEL_PACK_BUFFER,Ke),S.bufferData(S.PIXEL_PACK_BUFFER,ve.byteLength,S.STREAM_READ),S.readPixels(z,X,W,G,ht.convert(nt),ht.convert(st),0);const wt=C!==null?ge.get(C).__webglFramebuffer:null;ee.bindFramebuffer(S.FRAMEBUFFER,wt);const bt=S.fenceSync(S.SYNC_GPU_COMMANDS_COMPLETE,0);return S.flush(),await _p(S,bt,4),S.bindBuffer(S.PIXEL_PACK_BUFFER,Ke),S.getBufferSubData(S.PIXEL_PACK_BUFFER,0,ve),S.deleteBuffer(Ke),S.deleteSync(bt),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,z=null,X=0){A.isTexture!==!0&&($s("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,A=arguments[1]);const W=Math.pow(2,-X),G=Math.floor(A.image.width*W),ve=Math.floor(A.image.height*W),Le=z!==null?z.x:0,Be=z!==null?z.y:0;R.setTexture2D(A,0),S.copyTexSubImage2D(S.TEXTURE_2D,X,0,0,Le,Be,G,ve),ee.unbindTexture()};const Cs=S.createFramebuffer(),Bn=S.createFramebuffer();this.copyTextureToTexture=function(A,z,X=null,W=null,G=0,ve=null){A.isTexture!==!0&&($s("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,A=arguments[1],z=arguments[2],ve=arguments[3]||0,X=null),ve===null&&(G!==0?($s("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ve=G,G=0):ve=0);let Le,Be,He,nt,st,Ke,wt,bt,Zt;const Xt=A.isCompressedTexture?A.mipmaps[ve]:A.image;if(X!==null)Le=X.max.x-X.min.x,Be=X.max.y-X.min.y,He=X.isBox3?X.max.z-X.min.z:1,nt=X.min.x,st=X.min.y,Ke=X.isBox3?X.min.z:0;else{const In=Math.pow(2,-G);Le=Math.floor(Xt.width*In),Be=Math.floor(Xt.height*In),A.isDataArrayTexture?He=Xt.depth:A.isData3DTexture?He=Math.floor(Xt.depth*In):He=1,nt=0,st=0,Ke=0}W!==null?(wt=W.x,bt=W.y,Zt=W.z):(wt=0,bt=0,Zt=0);const Rt=ht.convert(z.format),Ye=ht.convert(z.type);let an;z.isData3DTexture?(R.setTexture3D(z,0),an=S.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(R.setTexture2DArray(z,0),an=S.TEXTURE_2D_ARRAY):(R.setTexture2D(z,0),an=S.TEXTURE_2D),S.pixelStorei(S.UNPACK_FLIP_Y_WEBGL,z.flipY),S.pixelStorei(S.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),S.pixelStorei(S.UNPACK_ALIGNMENT,z.unpackAlignment);const Lt=S.getParameter(S.UNPACK_ROW_LENGTH),wn=S.getParameter(S.UNPACK_IMAGE_HEIGHT),ki=S.getParameter(S.UNPACK_SKIP_PIXELS),bn=S.getParameter(S.UNPACK_SKIP_ROWS),as=S.getParameter(S.UNPACK_SKIP_IMAGES);S.pixelStorei(S.UNPACK_ROW_LENGTH,Xt.width),S.pixelStorei(S.UNPACK_IMAGE_HEIGHT,Xt.height),S.pixelStorei(S.UNPACK_SKIP_PIXELS,nt),S.pixelStorei(S.UNPACK_SKIP_ROWS,st),S.pixelStorei(S.UNPACK_SKIP_IMAGES,Ke);const Vt=A.isDataArrayTexture||A.isData3DTexture,Ln=z.isDataArrayTexture||z.isData3DTexture;if(A.isDepthTexture){const In=ge.get(A),gn=ge.get(z),xn=ge.get(In.__renderTarget),Ps=ge.get(gn.__renderTarget);ee.bindFramebuffer(S.READ_FRAMEBUFFER,xn.__webglFramebuffer),ee.bindFramebuffer(S.DRAW_FRAMEBUFFER,Ps.__webglFramebuffer);for(let Qn=0;Qn<He;Qn++)Vt&&(S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,ge.get(A).__webglTexture,G,Ke+Qn),S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,ge.get(z).__webglTexture,ve,Zt+Qn)),S.blitFramebuffer(nt,st,Le,Be,wt,bt,Le,Be,S.DEPTH_BUFFER_BIT,S.NEAREST);ee.bindFramebuffer(S.READ_FRAMEBUFFER,null),ee.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else if(G!==0||A.isRenderTargetTexture||ge.has(A)){const In=ge.get(A),gn=ge.get(z);ee.bindFramebuffer(S.READ_FRAMEBUFFER,Cs),ee.bindFramebuffer(S.DRAW_FRAMEBUFFER,Bn);for(let xn=0;xn<He;xn++)Vt?S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,In.__webglTexture,G,Ke+xn):S.framebufferTexture2D(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,In.__webglTexture,G),Ln?S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,gn.__webglTexture,ve,Zt+xn):S.framebufferTexture2D(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,gn.__webglTexture,ve),G!==0?S.blitFramebuffer(nt,st,Le,Be,wt,bt,Le,Be,S.COLOR_BUFFER_BIT,S.NEAREST):Ln?S.copyTexSubImage3D(an,ve,wt,bt,Zt+xn,nt,st,Le,Be):S.copyTexSubImage2D(an,ve,wt,bt,nt,st,Le,Be);ee.bindFramebuffer(S.READ_FRAMEBUFFER,null),ee.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else Ln?A.isDataTexture||A.isData3DTexture?S.texSubImage3D(an,ve,wt,bt,Zt,Le,Be,He,Rt,Ye,Xt.data):z.isCompressedArrayTexture?S.compressedTexSubImage3D(an,ve,wt,bt,Zt,Le,Be,He,Rt,Xt.data):S.texSubImage3D(an,ve,wt,bt,Zt,Le,Be,He,Rt,Ye,Xt):A.isDataTexture?S.texSubImage2D(S.TEXTURE_2D,ve,wt,bt,Le,Be,Rt,Ye,Xt.data):A.isCompressedTexture?S.compressedTexSubImage2D(S.TEXTURE_2D,ve,wt,bt,Xt.width,Xt.height,Rt,Xt.data):S.texSubImage2D(S.TEXTURE_2D,ve,wt,bt,Le,Be,Rt,Ye,Xt);S.pixelStorei(S.UNPACK_ROW_LENGTH,Lt),S.pixelStorei(S.UNPACK_IMAGE_HEIGHT,wn),S.pixelStorei(S.UNPACK_SKIP_PIXELS,ki),S.pixelStorei(S.UNPACK_SKIP_ROWS,bn),S.pixelStorei(S.UNPACK_SKIP_IMAGES,as),ve===0&&z.generateMipmaps&&S.generateMipmap(an),ee.unbindTexture()},this.copyTextureToTexture3D=function(A,z,X=null,W=null,G=0){return A.isTexture!==!0&&($s("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,W=arguments[1]||null,A=arguments[2],z=arguments[3],G=arguments[4]||0),$s('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,z,X,W,G)},this.initRenderTarget=function(A){ge.get(A).__webglFramebuffer===void 0&&R.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?R.setTextureCube(A,0):A.isData3DTexture?R.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?R.setTexture2DArray(A,0):R.setTexture2D(A,0),ee.unbindTexture()},this.resetState=function(){L=0,w=0,C=null,ee.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=At._getDrawingBufferColorSpace(e),t.unpackColorSpace=At._getUnpackColorSpace()}}const Qf={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Er{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Kv=new Ea(-1,1,1,-1,0,1);class jv extends Qt{constructor(){super(),this.setAttribute("position",new yt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new yt([0,2,0,0,2,0],2))}}const Zv=new jv;class $c{constructor(e){this._mesh=new O(Zv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Kv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class $v extends Er{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof tn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=so.clone(e.uniforms),this.material=new tn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new $c(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Iu extends Er{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const i=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}}class Jv extends Er{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Qv{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new me);this._width=n.width,this._height=n.height,t=new jn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:fi}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new $v(Qf),this.copyPass.material.blending=Di,this.clock=new Yf}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let i=0,r=this.passes.length;i<r;i++){const o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Iu!==void 0&&(o instanceof Iu?n=!0:o instanceof Jv&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new me);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class ey extends Er{constructor(e,t,n=null,i=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new pe}render(e,t,n){const i=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=i}}const ty={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new pe(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class yr extends Er{constructor(e,t,n,i){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new me(e.x,e.y):new me(256,256),this.clearColor=new pe(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new jn(r,o,{type:fi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const f=new jn(r,o,{type:fi});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const d=new jn(r,o,{type:fi});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}const a=ty;this.highPassUniforms=so.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new tn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new me(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=Qf;this.copyUniforms=so.clone(h.uniforms),this.blendMaterial=new tn({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:ha,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new pe,this.oldClearAlpha=1,this.basic=new Ne,this.fsQuad=new $c(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new me(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=yr.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=yr.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeparableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new tn({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new me(.5,.5)},direction:{value:new me(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new tn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}yr.BlurDirectionX=new me(1,0);yr.BlurDirectionY=new me(0,1);const ny={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class iy extends Er{constructor(){super();const e=ny;this.uniforms=so.clone(e.uniforms),this.material=new Pm({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new $c(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},At.getTransfer(this._outputColorSpace)===kt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Qu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ef?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===tf?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===nf?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===sf?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===rf&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const Te={skyTop:2515947,skyMid:7259135,skyHorizon:16769e3,concreteLight:16776439,inkDark:1709360,neonPurple:8935679,neonPink:16735400,neonCyan:2154704,neonYellow:16768827,neonOrange:16742981,mintGreen:4645024,peachCoral:16747130,woodWarm:14261090,dashboardCream:16513265,truckSilver:14410480},pt={startZ:4,dropOffZ:-4.5,deckHeight:4.8,plazaY:0,globePos:{x:0,y:12.2,z:-176},globeRadius:7.8,endZ:-195},Du=[{id:"rail-billboard",title:"50-50 BILLBOARD GRIND!",subtitle:"HIGH LINE · +1,500 PTS",color:16742981,start:{x:-7.2,y:4.1,z:-42},end:{x:-7.2,y:4.1,z:-64}},{id:"rail-plaza",title:"STARLIGHT RAIL GRIND!",subtitle:"CLEAN BALANCE · +1,000 PTS",color:2154704,start:{x:3.4,y:1.45,z:-26},end:{x:3.4,y:1.45,z:-43}},{id:"rail-bowl",title:"NEON LIP GRIND!",subtitle:"SKYLINE CURVE · +2,200 PTS",color:8935679,start:{x:8.6,y:3.4,z:-102},end:{x:6.4,y:3.4,z:-132}},{id:"rail-finale",title:"FINAL APPROACH GRIND!",subtitle:"STAR GATE COMBO · +1,800 PTS",color:16735400,start:{x:-3.2,y:1.5,z:-136},end:{x:-1.4,y:1.5,z:-156}}],Nu=[{id:"drop-ramp",xMin:-5.5,xMax:5.5,zStart:-4.5,zEnd:-15.5,yStart:4.8,yEnd:0,kind:"slope"},{id:"left-kicker",xMin:-10.5,xMax:-4.2,zStart:-31,zEnd:-42,yStart:0,yEnd:4,kind:"kicker"},{id:"left-land",xMin:-10.5,xMax:-4.2,zStart:-64,zEnd:-73,yStart:3.6,yEnd:0,kind:"slope"},{id:"funbox-up",xMin:-3.8,xMax:3.8,zStart:-78,zEnd:-84,yStart:0,yEnd:2.3,kind:"kicker"},{id:"funbox-top",xMin:-3.8,xMax:3.8,zStart:-84,zEnd:-89,yStart:2.3,yEnd:2.3,kind:"flat"},{id:"funbox-down",xMin:-3.8,xMax:3.8,zStart:-89,zEnd:-95,yStart:2.3,yEnd:0,kind:"slope"},{id:"bowl-kicker",xMin:4.5,xMax:12.2,zStart:-93,zEnd:-102,yStart:0,yEnd:3.3,kind:"kicker"},{id:"mega-kicker",xMin:-4.2,xMax:4.2,zStart:-116,zEnd:-125,yStart:0,yEnd:3.2,kind:"boost"}],Fi=[[0,3.6,-9.5],[0,1.4,-17],[-3.2,1.4,-24],[-7.2,2.8,-36],[-7.2,5.4,-47],[-7.2,5.4,-55],[-7.2,5.4,-62],[3.4,2.7,-31],[3.4,2.7,-39],[0,3.8,-84],[0,4.2,-88],[8.2,4.7,-108],[7.6,4.7,-117],[6.9,4.7,-126],[0,5.8,-128],[0,4.5,-135],[-2.2,2.8,-146],[0,1.5,-162]];let yl=null,Ml=null,Sl=null;const _a={value:0};function ed(s){_a.value=s}function td(){if(yl)return yl;const s=new Uint8Array([144,144,144,255,228,228,228,255,255,255,255,255]),e=new zc(s,3,1,Wn);return e.minFilter=vn,e.magFilter=vn,e.generateMipmaps=!1,e.needsUpdate=!0,yl=e,e}function sy(){if(Ml)return Ml;const s=document.createElement("canvas");s.width=512,s.height=512;const e=s.getContext("2d");e.fillStyle="#fcf6ec",e.fillRect(0,0,512,512);for(let n=0;n<24;n++){const i=n*97%512,r=n*151%512,o=64+n%4*32,a=48+n%3*28;e.fillStyle=n%2===0?"rgba(226, 212, 194, 0.16)":"rgba(255, 254, 250, 0.28)",e.fillRect(i,r,o,a)}e.strokeStyle="rgba(116, 102, 142, 0.16)",e.lineWidth=2.2;for(let n=0;n<14;n++){const i=(n*73+20)%480,r=(n*119+14)%460;e.beginPath(),e.moveTo(i,r),e.quadraticCurveTo(i+(n%2?22:-22),r+24,i+(n%2?42:-36),r+54),e.stroke()}e.strokeStyle="rgba(136, 124, 158, 0.34)",e.lineWidth=2.5,e.strokeRect(1.25,1.25,509.5,509.5),e.beginPath(),e.moveTo(256,0),e.lineTo(256,512),e.moveTo(0,256),e.lineTo(512,256),e.stroke();for(let n=0;n<1800;n++)e.fillStyle=n%3===0?"rgba(92, 82, 118, 0.07)":"rgba(255, 255, 255, 0.22)",e.fillRect(n*197%512,n*313%512,2,2);const t=new pn(s);return t.wrapS=cn,t.wrapT=cn,t.colorSpace=vt,t.anisotropy=8,Ml=t,t}function ry(s="#fff4e6",e="#8858ff",t="#59b5ff"){const n=document.createElement("canvas");n.width=512,n.height=512;const i=n.getContext("2d");i.fillStyle=s,i.fillRect(0,0,512,512),i.strokeStyle="rgba(90, 75, 115, 0.12)",i.lineWidth=2;for(let a=0;a<512;a+=32)i.beginPath(),i.moveTo(0,a),i.lineTo(512,a),i.stroke();i.fillStyle=e,i.globalAlpha=.16,i.fillRect(0,388,512,124),i.globalAlpha=1,i.fillStyle="#1a1530",i.fillRect(0,384,512,6);const r=(a,l,c,h)=>{i.fillStyle="#1a1530",i.beginPath(),i.roundRect(a-5,l-5,c+10,h+10,10),i.fill(),i.fillStyle=t,i.beginPath(),i.roundRect(a,l,c,h,6),i.fill(),i.fillStyle="rgba(255, 255, 255, 0.52)",i.beginPath(),i.moveTo(a+c*.12,l),i.lineTo(a+c*.42,l),i.lineTo(a+c*.12,l+h),i.lineTo(a,l+h),i.closePath(),i.fill(),i.beginPath(),i.moveTo(a+c*.54,l),i.lineTo(a+c*.66,l),i.lineTo(a+c*.36,l+h),i.lineTo(a+c*.24,l+h),i.closePath(),i.fill(),i.fillStyle="#fffdf8",i.fillRect(a,l+h*.56,c,6),i.fillRect(a+c*.5-3,l,6,h),i.fillStyle="#fffdf8",i.fillRect(a-10,l+h+4,c+20,11),i.strokeStyle="#1a1530",i.lineWidth=4,i.strokeRect(a-10,l+h+4,c+20,11)};for(const a of[48,212])r(36,a,128,112),r(192,a,128,112),r(348,a,128,112);i.fillStyle=e,i.fillRect(28,412,180,68),i.strokeStyle="#1a1530",i.lineWidth=5,i.strokeRect(28,412,180,68),i.fillStyle="#fffdf8",i.font="900 26px Inter, sans-serif",i.fillText("★ SKATE SHOP",44,456),i.fillStyle="#e6a86e",i.fillRect(260,404,96,106),i.strokeRect(260,404,96,106),i.fillStyle="#59b5ff",i.fillRect(276,418,64,42),i.strokeRect(276,418,64,42),i.fillStyle="#ffdf3b",i.fillRect(390,414,90,64),i.strokeRect(390,414,90,64),i.fillStyle="#1a1530",i.font="900 22px Inter, sans-serif",i.fillText("OPEN",406,454);const o=new pn(n);return o.wrapS=cn,o.wrapT=cn,o.colorSpace=vt,o.anisotropy=8,o}function oy(s="#8858ff",e="#ff5ca8",t="#ffdf3b"){const n=document.createElement("canvas");n.width=256,n.height=256;const i=n.getContext("2d");i.fillStyle=s,i.fillRect(0,0,256,256),i.fillStyle=e;for(let o=-256;o<512;o+=64)i.beginPath(),i.moveTo(o,0),i.lineTo(o+24,0),i.lineTo(o-104,256),i.lineTo(o-128,256),i.closePath(),i.fill();i.fillStyle=t;for(let o=16;o<256;o+=32)for(let a=16;a<256;a+=32)i.beginPath(),i.arc(a+o/32%2*16,o,4.5,0,Math.PI*2),i.fill();const r=new pn(n);return r.wrapS=cn,r.wrapT=cn,r.colorSpace=vt,r}function ay(){if(Sl)return Sl;const s=document.createElement("canvas");s.width=256,s.height=256;const e=s.getContext("2d");e.fillStyle="#f8d29c",e.fillRect(0,0,256,256);for(let n=0;n<256;n+=5)e.fillStyle=n%10===0?"rgba(196, 128, 66, 0.14)":"rgba(255, 245, 224, 0.18)",e.fillRect(0,n,256,2);e.strokeStyle="rgba(130, 80, 44, 0.25)",e.lineWidth=3,e.strokeRect(2,2,252,252);const t=new pn(s);return t.wrapS=cn,t.wrapT=cn,t.colorSpace=vt,Sl=t,t}function Wt(s={}){const{color:e=16777215,map:t=null,emissive:n=0,emissiveIntensity:i=0,side:r=$n,transparent:o=!1,opacity:a=1,halftone:l=!0,rim:c=!0,halftoneStrength:h=.25,rimStrength:u=.27,rimColor:f=16774622}=s,d=new Lm({color:e,map:t,gradientMap:td(),emissive:n,emissiveIntensity:i,side:r,transparent:o,opacity:a});if(!l&&!c)return d;const g=typeof window<"u"?Math.min(window.devicePixelRatio||1,2):1,x=new pe(f),m=new pe(5984952);return d.customProgramCacheKey=()=>`anime-toon-h${l?1:0}-r${c?1:0}`,d.onBeforeCompile=p=>{p.uniforms.uHalftoneStrength={value:l?h:0},p.uniforms.uRimStrength={value:c?u:0},p.uniforms.uRimColor={value:x},p.uniforms.uHalftoneTint={value:m},p.uniforms.uPixelRatio={value:g},d.userData.shaderUniforms=p.uniforms,p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
      uniform float uHalftoneStrength;
      uniform float uRimStrength;
      uniform vec3 uRimColor;
      uniform vec3 uHalftoneTint;
      uniform float uPixelRatio;`),p.fragmentShader=p.fragmentShader.replace("vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;",`vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
      {
        float maxAlb = max(max(diffuseColor.r, diffuseColor.g), max(diffuseColor.b, 0.04));
        float directPeak = max(reflectedLight.directDiffuse.r, max(reflectedLight.directDiffuse.g, reflectedLight.directDiffuse.b));
        float directRatio = directPeak / maxAlb;

        // 1. Crisp 45-degree screen-space comic Ben-Day halftone dots in shaded & cast-shadow zones
        if (uHalftoneStrength > 0.001) {
          float shadowMask = 1.0 - smoothstep(0.26, 0.46, directRatio);
          if (shadowMask > 0.01) {
            float cellPx = 7.0 * max(uPixelRatio, 1.0);
            vec2 p = gl_FragCoord.xy / cellPx;
            vec2 rotP = vec2(p.x * 0.70710678 - p.y * 0.70710678, p.x * 0.70710678 + p.y * 0.70710678);
            vec2 cellUv = fract(rotP) - 0.5;
            float dist = length(cellUv);
            float radius = mix(0.16, 0.39, shadowMask) * smoothstep(0.0, 0.24, shadowMask);
            float aa = 0.085;
            float dotMask = smoothstep(radius + aa, radius - aa, dist) * shadowMask;
            vec3 inkedShadow = outgoingLight * mix(vec3(0.54), uHalftoneTint * 0.74, 0.65);
            outgoingLight = mix(outgoingLight, inkedShadow, dotMask * clamp(uHalftoneStrength * 2.1, 0.0, 0.72));
          }
        }

        // 2. Crisp sunlit Fresnel anime rim glow on sun-facing silhouettes (grazing flat floors suppressed)
        if (uRimStrength > 0.001) {
          vec3 worldN = normalize(inverseTransformDirection(geometryNormal, viewMatrix));
          float nonFloor = 1.0 - smoothstep(0.76, 0.96, abs(worldN.y));
          float ndv = clamp(dot(geometryNormal, geometryViewDir), 0.0, 1.0);
          float fresnel = smoothstep(0.36, 0.86, 1.0 - ndv);
          float sunGate = smoothstep(0.16, 0.50, directRatio);
          #if ( NUM_DIR_LIGHTS > 0 )
            sunGate *= smoothstep(-0.20, 0.55, dot(geometryNormal, directionalLights[0].direction));
          #endif
          vec3 rimAdd = uRimColor * (fresnel * sunGate * nonFloor * uRimStrength);
          float emissivePeak = max(totalEmissiveRadiance.r, max(totalEmissiveRadiance.g, totalEmissiveRadiance.b));
          if (emissivePeak < 0.02) {
            outgoingLight = min(outgoingLight + rimAdd, vec3(1.04));
          } else {
            outgoingLight += rimAdd;
          }
        }
      }`)},d}function _c(s=null,e={}){const n=s&&(s.isTexture||s instanceof hn)?{map:s,...e}:{...s||{},...e},{amp:i=.16,freq:r=3.2,speed:o=4.2,pinMode:a="poleLeft",side:l=Bt,...c}=n,h=Wt({side:l,...c});h.defines={...h.defines||{},USE_UV:""};const u=h.onBeforeCompile,f=h.customProgramCacheKey?h.customProgramCacheKey():"toon",d=a==="top"?1:a==="free"?2:a==="poleRight"?3:0,g={value:i},x={value:r},m={value:o},p={value:d};return h.userData.uTime=_a,h.customProgramCacheKey=()=>`${f}-wind-banner`,h.onBeforeCompile=(b,v)=>{u&&u(b,v),b.uniforms.uTime=_a,b.uniforms.uWindAmp=g,b.uniforms.uWindFreq=x,b.uniforms.uWindSpeed=m,b.uniforms.uPinMode=p,b.vertexShader=b.vertexShader.replace("#include <common>",`#include <common>
      uniform float uTime;
      uniform float uWindAmp;
      uniform float uWindFreq;
      uniform float uWindSpeed;
      uniform float uPinMode;`),b.vertexShader=b.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      {
        vec4 wpBanner = modelMatrix * vec4(transformed, 1.0);
        float phase = wpBanner.z * 0.36 + wpBanner.x * 0.24;
        float weight = 1.0;
        if (uPinMode < 0.5) {
          weight = smoothstep(0.02, 0.48, vUv.x);
        } else if (uPinMode < 1.5) {
          weight = smoothstep(0.02, 0.48, 1.0 - vUv.y);
        } else if (uPinMode < 2.5) {
          weight = 0.35 + 0.65 * clamp(1.0 - vUv.y, 0.0, 1.0);
        } else {
          weight = smoothstep(0.02, 0.48, 1.0 - vUv.x);
        }
        float wave = sin(uTime * uWindSpeed + (transformed.y * 0.85 + transformed.x) * uWindFreq + phase)
                   + 0.40 * cos(uTime * (uWindSpeed * 1.38) - transformed.y * (uWindFreq * 1.55) + phase);
        transformed.z += wave * uWindAmp * weight;
        transformed.x += wave * uWindAmp * 0.26 * weight;
      }`)},h}function Kt(s,e=.035,t=Te.inkDark){if(!s||!s.geometry)return null;const n=new O(s.geometry,new Ne({color:t,side:on}));return n.scale.setScalar(1+e),n.userData.isOutline=!0,s.add(n),n}function vc(s,e=24,t=Te.inkDark,n=.68){const i=new hm(s.geometry,e),r=new Df(i,new Hc({color:t,transparent:n<1,opacity:n}));return r.userData.isOutline=!0,s.add(r),r}function nd(s,{outlineScale:e=.0075,outlineColor:t=1905718}={}){const n=[];s.traverse(i=>{i.isMesh&&!i.userData.isOutline&&n.push(i)});for(const i of n){const r=i.material,o=r?.map||null;o&&(o.colorSpace=vt,o.anisotropy=8);const a=new tn({uniforms:{uMap:{value:o},uHasMap:{value:o?1:0},uColor:{value:o?new pe(16777215):r?.color||new pe(16777215)},uSunDir:{value:new P(.58,.54,.6).normalize()},uShadowTint:{value:new pe(12105976)},uRimColor:{value:new pe(16774655)}},vertexShader:`
        varying vec2 vUv;
        varying vec3 vNormalW;
        varying vec3 vViewDir;
        void main() {
          vUv = uv;
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vNormalW = normalize(mat3(modelMatrix) * normal);
          vViewDir = normalize(cameraPosition - wp.xyz);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,fragmentShader:`
        uniform sampler2D uMap;
        uniform float uHasMap;
        uniform vec3 uColor;
        uniform vec3 uSunDir;
        uniform vec3 uShadowTint;
        uniform vec3 uRimColor;
        varying vec2 vUv;
        varying vec3 vNormalW;
        varying vec3 vViewDir;

        void main() {
          vec3 albedo = uHasMap > 0.5 ? texture2D(uMap, vUv).rgb : uColor;
          vec3 N = normalize(vNormalW);
          vec3 V = normalize(vViewDir);
          float wrap = dot(N, uSunDir) * 0.5 + 0.5;
          float cel = smoothstep(0.22, 0.58, wrap);
          vec3 lit = mix(albedo * uShadowTint * 0.94, albedo * 1.08, cel);
          float ndv = clamp(dot(N, V), 0.0, 1.0);
          float rim = pow(1.0 - ndv, 2.6) * smoothstep(0.28, 0.85, wrap) * 0.36;
          gl_FragColor = vec4(lit + uRimColor * rim, 1.0);
          #include <colorspace_fragment>
        }
      `});i.material=a,i.castShadow=!0,i.receiveShadow=!1;const l=new tn({uniforms:{uThickness:{value:e},uColor:{value:new pe(t)}},vertexShader:`
        uniform float uThickness;
        void main() {
          vec3 pos = position + normalize(normal) * uThickness;
          vec4 clip = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
          clip.z += 0.0014 * clip.w;
          gl_Position = clip;
        }
      `,fragmentShader:`
        uniform vec3 uColor;
        void main() {
          gl_FragColor = vec4(uColor, 1.0);
        }
      `,side:on}),c=new O(i.geometry,l);c.userData.isOutline=!0,i.add(c)}}function ly(s,e=512,t=256){const n=document.createElement("canvas");n.width=e,n.height=t;const i=n.getContext("2d");i.clearRect(0,0,e,t),s(i,e,t);const r=new pn(n);return r.colorSpace=vt,r.anisotropy=8,new Ne({map:r,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})}function ji(s,e="#ffdf3b",t="#1a1530"){const n=document.createElement("canvas");n.width=512,n.height=160;const i=n.getContext("2d");i.clearRect(0,0,512,160),i.save(),i.translate(256,82),i.rotate(-.045),i.fillStyle="#1a1530",i.beginPath(),i.roundRect(-214,-46,434,96,26),i.fill(),i.fillStyle=e,i.strokeStyle="#1a1530",i.lineWidth=9,i.beginPath(),i.roundRect(-222,-54,434,96,26),i.fill(),i.stroke(),i.fillStyle=t,i.font="900 46px Inter, sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText(s,-5,-4),i.restore();const r=new pn(n);return r.colorSpace=vt,r}const cy=Object.freeze(Object.defineProperty({__proto__:null,addInkEdges:vc,addInkOutline:Kt,applyToonUnifyToGLB:nd,createAnimatedBannerMaterial:_c,createComicPopupTexture:ji,createStencilDecal:ly,createToonMaterial:Wt,getAnimeFacadeTexture:ry,getConcreteTexture:sy,getPlywoodTexture:ay,getPopRampTexture:oy,getToonGradientMap:td,sharedToonTime:_a,updateToonShaders:ed},Symbol.toStringTag,{value:"Module"}));function hy(s){const e=new qe;s.add(e);const t=new P(.45,.36,-.82).normalize(),n={uTopColor:{value:new pe(Te.skyTop)},uMidColor:{value:new pe(Te.skyMid)},uHorizonColor:{value:new pe(Te.skyHorizon)},uDashColor:{value:new pe(Te.dashboardCream)},uSunDir:{value:t.clone()},uWhiteFade:{value:0}},i=new tn({uniforms:n,side:on,depthWrite:!1,vertexShader:`
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform vec3 uTopColor;
      uniform vec3 uMidColor;
      uniform vec3 uHorizonColor;
      uniform vec3 uDashColor;
      uniform vec3 uSunDir;
      uniform float uWhiteFade;
      varying vec3 vWorldPos;
      void main() {
        vec3 dir = normalize(vWorldPos);
        float h = clamp(dir.y, -0.2, 1.0);
        vec3 col = mix(uHorizonColor, uMidColor, smoothstep(-0.02, 0.24, h));
        col = mix(col, uTopColor, smoothstep(0.18, 0.78, h));

        // Dreamy anime golden sun disc & soft atmospheric sunbeam halo!
        float sunDot = max(dot(dir, uSunDir), 0.0);
        float sunHalo = pow(sunDot, 14.0) * 0.40;
        float sunCore = smoothstep(0.9965, 0.999, sunDot) * 1.45;
        col += vec3(1.0, 0.94, 0.80) * (sunHalo + sunCore);

        col = mix(col, uDashColor, uWhiteFade);
        gl_FragColor = vec4(col, 1.0);
      }
    `});e.add(new O(new mn(540,32,20),i));const r={uTime:{value:0},uFade:{value:1},uSunDir:{value:t.clone()},uSeaDeep:{value:new pe(5153010)},uSeaMid:{value:new pe(8175871)},uSeaCrest:{value:new pe(15595263)},uSeaShadow:{value:new pe(3834588)},uSeaHorizon:{value:new pe(16767720)}},o=new tn({uniforms:r,transparent:!0,vertexShader:`
      varying vec3 vWorld;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorld = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uFade;
      uniform vec3 uSunDir;
      uniform vec3 uSeaDeep;
      uniform vec3 uSeaMid;
      uniform vec3 uSeaCrest;
      uniform vec3 uSeaShadow;
      uniform vec3 uSeaHorizon;
      varying vec3 vWorld;
      void main() {
        // Multi-scale billowing cel-stepped cloud sea waves (rich sky-blue troughs + crisp white crests)
        float w1 = sin(vWorld.x * 0.034 + uTime * 0.24) * cos(vWorld.z * 0.028 - uTime * 0.18);
        float w2 = sin((vWorld.x - vWorld.z) * 0.048 - uTime * 0.30);
        float w3 = cos(vWorld.x * 0.082 + vWorld.z * 0.056 + uTime * 0.42);
        float rawWave = w1 * 0.54 + w2 * 0.30 + w3 * 0.16;
        float midBand = smoothstep(-0.18, 0.02, rawWave);
        float crestBand = smoothstep(0.32, 0.46, rawWave);

        // Slow drifting atmospheric cloud-shadow bands sweeping gently across the sea of clouds
        float shadowSweep = sin(vWorld.x * 0.017 - vWorld.z * 0.020 + uTime * 0.15
                              + 0.45 * sin(vWorld.z * 0.028 + uTime * 0.10));
        float deepShadowMask = smoothstep(0.22, 0.58, shadowSweep);

        vec3 col = mix(uSeaDeep, uSeaMid, midBand);
        col = mix(col, uSeaShadow, deepShadowMask * (1.0 - crestBand) * 0.55);
        col = mix(col, uSeaCrest, crestBand * 0.88);

        // Golden sun-path corridor kept strictly < 1.00 linear so cloud sea NEVER washes out white railings!
        vec2 toFragXZ = normalize(vWorld.xz - cameraPosition.xz + vec2(0.0001));
        vec2 sunXZ = normalize(uSunDir.xz);
        float sunPathAlign = max(dot(toFragXZ, sunXZ), 0.0);
        float distFade = smoothstep(30.0, 140.0, length(vWorld.xz - cameraPosition.xz))
                       * (1.0 - smoothstep(330.0, 470.0, length(vWorld.xz)));
        float sunCorridor = pow(sunPathAlign, 11.0) * distFade;
        col = min(col + vec3(0.95, 0.86, 0.62) * (sunCorridor * 0.12), vec3(0.98));

        // Pinpoint wave-crest diamond glints (selective sparkle without broad horizon white-out)
        float rippleA = sin(vWorld.x * 0.29 + vWorld.z * 0.21 + uTime * 1.9);
        float rippleB = cos(vWorld.x * 0.23 - vWorld.z * 0.33 - uTime * 1.5);
        float sparkle = smoothstep(0.91, 0.992, rippleA * rippleB) * pow(sunPathAlign, 5.0) * distFade;
        col += vec3(1.0, 0.96, 0.78) * (sparkle * 0.28);

        float farFade = smoothstep(290.0, 475.0, length(vWorld.xz));
        col = mix(col, uSeaHorizon, farFade * 0.72);
        gl_FragColor = vec4(col, uFade);
      }
    `}),a=new O(new rn(940,940),o);a.rotation.x=-Math.PI/2,a.position.set(0,-15,-120),e.add(a);const l=new qe;e.add(l);const c=new Ne({color:16776703}),h=new Ne({color:12769535}),u=new Ne({color:15134975}),f=[{x:-115,y:54,z:-265,s:2.1},{x:16,y:68,z:-310,s:2.5},{x:128,y:48,z:-245,s:2},{x:175,y:32,z:-135,s:1.65},{x:-165,y:44,z:-130,s:1.55},{x:102,y:20,z:-62,s:1.25},{x:-88,y:24,z:-55,s:1.2}],d=[];for(const he of f){const ue=new qe,V=[[-10.5,-2.5,-.8,6.2],[0,-2.4,-.8,8.2],[10.8,-2.5,-.8,6.2]];for(const[ie,K,Q,ee]of V){const $=new O(new mn(ee,12,10),h);$.position.set(ie,K,Q),$.scale.set(1.45,.36,.85),ue.add($)}const Y=[[-10.2,-1.2,-.2,5.4],[10.4,-1.1,-.2,5.4],[0,-.9,-.1,6.8]];for(const[ie,K,Q,ee]of Y){const $=new O(new mn(ee,12,10),u);$.position.set(ie,K,Q),$.scale.set(1.3,.62,.86),ue.add($)}const S=[[0,3.2,0,8.6],[-7.4,1.2,.4,6.2],[7.8,1.4,-.4,6],[-2.8,7.6,.3,5.8],[3.6,6.2,-.4,5],[14.2,-1.4,0,3.8],[-14,-1.5,0,3.6]];for(const[ie,K,Q,ee]of S){const $=new O(new mn(ee,14,12),c);$.position.set(ie,K,Q),$.scale.set(1.18,.92,.88),ue.add($)}ue.position.set(he.x,he.y,he.z),ue.scale.setScalar(he.s),ue.userData={baseX:he.x,speed:.45+Math.random()*.45},l.add(ue),d.push(ue)}const g=new Ne({color:16777215,transparent:!0,opacity:.42,side:Bt});for(const[he,ue,V,Y,S]of[[-42,108,-280,-.34,140],[52,92,-260,-.26,110]]){const ie=new O(new rn(S,.65),g);ie.position.set(he,ue,V),ie.rotation.z=Y,l.add(ie)}const x=new qe;l.add(x);const m=new Ne({color:9226495,transparent:!0,opacity:.82}),p=new Ne({color:10932991,transparent:!0,opacity:.75}),b=new Ne({color:14676479,transparent:!0,opacity:.72}),v=[{x:-112,z:-90,w:18,h:68,d:18,spire:!0},{x:-94,z:-125,w:22,h:86,d:20,spire:!1},{x:-126,z:-160,w:26,h:102,d:24,spire:!0},{x:-88,z:-205,w:20,h:74,d:18,spire:!1},{x:-135,z:-238,w:30,h:94,d:22,spire:!0},{x:-58,z:-275,w:24,h:64,d:20,spire:!1},{x:132,z:-250,w:20,h:52,d:18,spire:!0},{x:158,z:-215,w:16,h:42,d:16,spire:!1}];for(let he=0;he<v.length;he++){const ue=v[he],V=new qe,Y=new O(new Je(ue.w,ue.h,ue.d),he%2===0?m:p);Y.position.y=ue.h/2-18,V.add(Y);const S=new O(new Je(1.4,ue.h-4,ue.d*.88),b);if(S.position.set(ue.w/2+.4,ue.h/2-18,0),V.add(S),ue.spire){const ie=new O(new Pt(.4,2.2,22,6),b);ie.position.y=ue.h-8,V.add(ie)}V.position.set(ue.x,0,ue.z),x.add(V)}const _=new aa([new P(-120,26,-70),new P(-92,29,-155),new P(-62,25,-245)]),I=new O(new ts(_,28,1.4,6,!1),b);x.add(I);const L=new qe;e.add(L);const w=[],C=[],M={uTime:{value:0}},y=new tn({uniforms:M,transparent:!0,side:Bt,vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`
      uniform float uTime;
      varying vec2 vUv;
      void main() {
        float streak = step(0.55, fract(vUv.y * 3.5 + uTime * 1.6 + sin(vUv.x * 16.0) * 0.25));
        float alpha = smoothstep(0.0, 0.25, vUv.y) * smoothstep(1.0, 0.85, vUv.y);
        vec3 col = mix(vec3(0.32, 0.88, 0.99), vec3(0.98, 0.99, 1.0), streak * 0.72);
        gl_FragColor = vec4(col, alpha * 0.9);
      }
    `}),N=Wt({color:16775407}),B=new Ne({color:new pe(16770667).multiplyScalar(1.28),toneMapped:!1}),H=new Ne({color:new pe(16773286).multiplyScalar(1.32),toneMapped:!1}),q=new mn(1,12,10);function se(he,ue,V,Y,S){const ie=new qe,K=new O(new Pt(1.05,1.55,5.2,8),N);K.position.y=2.6,Kt(K,.045),ie.add(K);const Q=new O(new Gn(1.52,2.1,8),Wt({color:he}));Q.position.y=6.1,Kt(Q,.05),ie.add(Q);const ee=new O(new Sa(.42,12),H);ee.position.set(0,3.1,1.32),ie.add(ee);const $=new O(new Pt(.16,.16,1.15,8),Wt({color:Te.woodWarm}));$.rotation.x=Math.PI/2,$.position.set(0,4.85,1.35),ie.add($);const ge=new qe;ge.position.set(0,4.85,1.92);const R=Wt({color:ue}),T=Wt({color:V});for(let j=0;j<6;j++){const fe=new qe;fe.rotation.z=j/6*Math.PI*2;const re=new O(q,j%2===0?R:T);re.position.y=1.62,re.scale.set(.62,1.38,.16),re.rotation.y=.28,Kt(re,.06),fe.add(re),ge.add(fe)}const k=new O(new mn(.56,12,10),B);return k.scale.set(1,1,.55),Kt(k,.08),ge.add(k),ie.add(ge),ie.rotation.y=Y,C.push({rotor:ge,spinSpeed:S}),ie}const J=[{x:54,y:6,z:-60,s:1.15,grass:Te.mintGreen,waterfall:!0,pinwheel:{roof:Te.neonPurple,pA:16748230,pB:16774064,yaw:-.62,spin:1.45}},{x:68,y:15,z:-136,s:1.45,grass:Te.peachCoral,waterfall:!0,pinwheel:{roof:Te.neonCyan,pA:7402198,pB:16758232,yaw:-.48,spin:-1.25}},{x:46,y:9,z:-208,s:1.25,grass:Te.neonYellow,waterfall:!1,pinwheel:{roof:Te.neonPink,pA:12031231,pB:8447487,yaw:-.25,spin:1.35}},{x:-66,y:13,z:-182,s:1.35,grass:Te.neonCyan,waterfall:!0,pinwheel:{roof:Te.peachCoral,pA:16769126,pB:16748230,yaw:.52,spin:1.3}},{x:-58,y:5,z:-98,s:1,grass:Te.mintGreen,waterfall:!1,pinwheel:null}];for(let he=0;he<J.length;he++){const ue=J[he],V=new qe,Y=new O(new Pt(8.2,2.2,10.5,8),Wt({color:15125944}));Y.position.y=-5.2,Kt(Y,.032),V.add(Y);const S=new O(new Gn(4.5,8.5,6),Wt({color:13940383}));S.rotation.x=Math.PI,S.position.set(-3.2,-9.2,2),Kt(S,.04),V.add(S);const ie=new O(new Pt(8.8,8.3,1.9,8),Wt({color:ue.grass}));ie.position.y=.7,Kt(ie,.03),V.add(ie);const K=new O(new Pt(.35,.5,3.8,6),Wt({color:7293770}));K.position.set(2.4,3.4,-1.4),V.add(K);const Q=new O(new ar(2.7,1),Wt({color:16757722}));if(Q.position.set(2.4,5.8,-1.4),Kt(Q,.05,7353444),V.add(Q),ue.pinwheel){const $=ue.pinwheel,ge=se($.roof,$.pA,$.pB,$.yaw,$.spin);ge.position.set(-2.6,1.55,2.1),V.add(ge)}if(ue.waterfall){const $=new O(new rn(2.6,18),y);$.position.set(-7.6,-8.5,2.4),$.rotation.y=-.65,V.add($)}const ee=new O(new Qi(4.2,.22,8,28),new Ne({color:new pe(16773280).multiplyScalar(1.32),toneMapped:!1}));ee.position.y=11.4,ee.rotation.x=1.15,V.add(ee),V.position.set(ue.x,ue.y,ue.z),V.scale.setScalar(ue.s),V.userData={baseY:ue.y,phase:he*1.4,speed:.65+he%3*.18,halo:ee},L.add(V),w.push(V)}const le={uTime:{value:0}},te=(he,ue,V)=>new tn({uniforms:{uTime:le.uTime,uTint:{value:new pe(he)},uSpeed:{value:ue},uPhase:{value:V}},transparent:!0,depthWrite:!1,side:Bt,vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uTint;
      uniform float uSpeed;
      uniform float uPhase;
      varying vec2 vUv;
      void main() {
        // Tapered ends & crisp cel-styled ribbon cross-section
        float endFade = smoothstep(0.0, 0.14, vUv.x) * smoothstep(1.0, 0.86, vUv.x);
        float crossSin = sin(vUv.y * 3.14159265);
        float crossFade = pow(max(crossSin, 0.0), 0.65);
        float coreSpine = smoothstep(0.68, 0.94, crossSin);

        // Lazy flowing anime breeze gusts gliding smoothly along the curve
        float streamA = smoothstep(0.16, 0.82, 0.5 + 0.5 * sin((vUv.x * 2.1 - uTime * uSpeed + uPhase) * 6.2831853));
        float streamB = smoothstep(0.40, 0.94, 0.5 + 0.5 * cos((vUv.x * 3.4 - uTime * (uSpeed * 1.35) - uPhase) * 6.2831853));
        float alpha = endFade * crossFade * (0.24 + 0.36 * streamA + 0.24 * streamB + 0.16 * coreSpine);
        vec3 col = min(mix(uTint, vec3(0.98, 0.99, 1.0), 0.45 + 0.45 * max(streamB, coreSpine)), vec3(1.01));
        gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.82));
      }
    `}),we=[{pts:[new P(27,9.5,-18),new P(45,13.5,-54),new P(59,20,-94),new P(52,17.5,-136)],radius:.86,tint:8319743,speed:.24,phase:0},{pts:[new P(55,22,-118),new P(42,26,-162),new P(28,21,-202),new P(4,24,-234)],radius:.92,tint:16760808,speed:.2,phase:.37},{pts:[new P(-34,13,-54),new P(-52,18,-94),new P(-45,23,-136),new P(-57,20,-176)],radius:.88,tint:9369316,speed:.22,phase:.71}];for(const he of we){const ue=new aa(he.pts),V=new ts(ue,56,he.radius,8,!1),Y=new O(V,te(he.tint,he.speed,he.phase));Y.scale.set(1,.28,1),L.add(Y)}const be=new aa([new P(38,16,25),new P(41,17,-50),new P(46,18,-125),new P(38,17,-205),new P(14,16,-255)]),Re=new O(new ts(be,56,.72,6,!1),Wt({color:14669055}));vc(Re,24),L.add(Re);const $e=Wt({color:16052223});for(const he of[.14,.34,.54,.74,.9]){const ue=be.getPointAt(he),V=ue.y+16,Y=new O(new Pt(.45,.75,V,8),$e);Y.position.set(ue.x,ue.y-V/2-.5,ue.z),Kt(Y,.08),L.add(Y);const S=new O(new Je(2.2,.65,2.2),Wt({color:Te.neonPurple}));S.position.set(ue.x,ue.y-.9,ue.z),vc(S,25),L.add(S)}const ut=[],ae=[Te.neonCyan,16776438,Te.neonPink],Se=new Ne({color:new pe(16774312).multiplyScalar(1.36),toneMapped:!1});for(let he=0;he<3;he++){const ue=new qe,V=new O(new Je(2.1,2,5.4),Wt({color:ae[he]}));V.position.y=1.55,Kt(V,.05),ue.add(V);const Y=new O(new Je(2.18,.72,4.4),Se);Y.position.y=1.8,ue.add(Y),L.add(ue),ut.push({group:ue,lag:he*.028})}const Ue=[Te.neonPurple,Te.neonPink,Te.neonYellow,Te.neonCyan],ye=[[42,29,-40],[56,36,-110],[38,28,-172],[-48,30,-142]];for(let he=0;he<ye.length;he++){const[ue,V,Y]=ye[he],S=new qe,ie=Wt({color:Ue[he%Ue.length]}),K=new O(new mn(3.3,18,14),ie);Kt(K,.045),S.add(K);for(const ee of[-1,1]){const $=new O(new Gn(1.1,2.2,5),ie);$.position.set(ee*2,2.9,0),$.rotation.z=-ee*.35,Kt($,.06),S.add($)}const Q=new O(new Je(1.5,1.2,1.5),Wt({color:Te.woodWarm}));Q.position.y=-5,Kt(Q,.06),S.add(Q),S.position.set(ue,V,Y),S.userData={baseY:V,phase:he*2.1,speed:.85},L.add(S),w.push(S)}const ze=[],Ze=new Ne({color:16777215,side:Bt});for(let he=0;he<10;he++){const ue=new qe,V=new rn(1.1,.42),Y=new O(V,Ze);Y.position.x=-.55;const S=new O(V,Ze);S.position.x=.55,ue.add(Y,S),ue.userData={wingL:Y,wingR:S,cx:(he%2===0?18:-16)+(he-5)*4,cy:18+he%4*4.5,cz:-45-he*14,r:14+he%3*6,speed:.35+he%4*.08,phase:he*.9},L.add(ue),ze.push(ue)}return{group:e,setDashboardFade(he){n.uWhiteFade.value=Ve.clamp(he*1.45,0,1),r.uFade.value=Math.max(0,1-he*2.1);const ue=he<.52;l.visible=ue,L.visible=ue,a.visible=he<.52},update(he,ue){ed(ue),r.uTime.value=ue,M.uTime.value=ue,le.uTime.value=ue;for(const Y of C)Y.rotor.rotation.z+=he*Y.spinSpeed;for(const Y of d)Y.position.x=Y.userData.baseX+Math.sin(ue*.05*Y.userData.speed)*14;for(const Y of w)Y.position.y=Y.userData.baseY+Math.sin(ue*Y.userData.speed+Y.userData.phase)*1.3,Y.userData.halo&&(Y.userData.halo.rotation.z+=he*.9);const V=ue*.055%1;for(const Y of ut){const S=(V-Y.lag+1)%1,ie=be.getPointAt(S),K=be.getPointAt((S+.01)%1);Y.group.position.copy(ie),Y.group.lookAt(K)}for(const Y of ze){const S=Y.userData,ie=ue*S.speed+S.phase;Y.position.set(S.cx+Math.cos(ie)*S.r,S.cy+Math.sin(ie*2)*1.5,S.cz+Math.sin(ie)*S.r),Y.rotation.y=-ie;const K=Math.sin(ue*9+S.phase)*.55;S.wingL.rotation.z=K,S.wingR.rotation.z=-K}}}}function uy(s,e=!1){const t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new Qt;let c=0;for(let h=0;h<s.length;++h){const u=s[h];let f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(t){let h=0;const u=[];for(let f=0;f<s.length;++f){const d=s[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=s[f].attributes.position.count}l.setIndex(u)}for(const h in r){const u=Uu(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);const g=Uu(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Uu(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){const h=s[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}const o=new e(r),a=new yn(o,t,n);let l=0;for(let c=0;c<s.length;++c){const h=s[c];if(h.isInterleavedBufferAttribute){const u=l/t;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<t;g++){const x=h.getComponent(f,g);a.setComponent(f+u,g,x)}}else o.set(h.array,l);l+=h.count*t}return i!==void 0&&(a.gpuType=i),a}function Fu(s,e){if(e===Wd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===hc||e===xf){let t=s.getIndex();if(t===null){const o=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===hc)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}class fy{constructor(){this.boxes=[],this.cylinders=[],this.ramps=[],this.quarterPipes=[]}addBox({id:e="box",x:t,z:n,yMin:i=0,yMax:r=4,w:o,d:a,rotY:l=0,walkableTop:c=!1,tag:h="wall",cameraSolid:u=!0}){const f=Math.cos(l),d=Math.sin(l),g=o*.5,x=a*.5,m=Math.hypot(g,x);this.boxes.push({id:e,x:t,z:n,yMin:i,yMax:r,hw:g,hd:x,rotY:l,cos:f,sin:d,boundR:m,walkableTop:c,tag:h,cameraSolid:u})}addCylinder({id:e="cyl",x:t,z:n,yMin:i=0,yMax:r=5,radius:o,walkableTop:a=!1,tag:l="pillar",cameraSolid:c=!1}){this.cylinders.push({id:e,x:t,z:n,yMin:i,yMax:r,radius:o,walkableTop:a,tag:l,cameraSolid:c})}addRamp(e){const t=Math.min(e.zStart,e.zEnd),n=Math.max(e.zStart,e.zEnd),i=Math.max(e.yStart,e.yEnd);this.ramps.push({...e,zMin:t,zMax:n,maxY:i,cx:(e.xMin+e.xMax)*.5,cz:(t+n)*.5,hw:(e.xMax-e.xMin)*.5,hd:(n-t)*.5})}addQuarterPipe({zCenter:e,xToe:t,xLip:n,xBack:i,height:r,halfFlatZ:o,halfTotalZ:a}){this.quarterPipes.push({zCenter:e,xToe:t,xLip:n,xBack:i,height:r,halfFlatZ:o,halfTotalZ:a,cx:(t+i)*.5,hw:(i-t)*.5})}getCount(){return this.boxes.length+this.cylinders.length+this.ramps.length+this.quarterPipes.length}getWalkableTopHeight(e,t,n=1/0,i=.72,r=.35){let o=-1/0,a=null;for(let l=0;l<this.boxes.length;l++){const c=this.boxes[l];if(!c.walkableTop||n<c.yMax-i)continue;const h=e-c.x,u=t-c.z,f=c.boundR+r;if(h*h+u*u>f*f)continue;const d=h*c.cos-u*c.sin,g=h*c.sin+u*c.cos;Math.abs(d)<=c.hw+r*.55&&Math.abs(g)<=c.hd+r*.55&&c.yMax>o&&(o=c.yMax,a=c.tag)}for(let l=0;l<this.cylinders.length;l++){const c=this.cylinders[l];if(!c.walkableTop||n<c.yMax-i)continue;const h=e-c.x,u=t-c.z,f=c.radius+r*.45;h*h+u*u<=f*f&&c.yMax>o&&(o=c.yMax,a=c.tag)}return o>-1/0?{y:o,surface:a}:null}_rampSurfaceAt(e,t){const n=Ve.clamp((t-e.zStart)/(e.zEnd-e.zStart),0,1);return Ve.lerp(e.yStart,e.yEnd,n)}_qpSurfaceAt(e,t,n){const i=Math.abs(n-e.zCenter);if(i>e.halfTotalZ)return 0;const r=i<=e.halfFlatZ?1:1-(i-e.halfFlatZ)/(e.halfTotalZ-e.halfFlatZ),o=Ve.clamp((t-e.xToe)/(e.xLip-e.xToe),0,1);return(t>=e.xLip?e.height:e.height*Math.pow(o,2.05))*r}_pushOutOfBox(e,t,n){const i=e.x-n.x,r=e.z-n.z,o=n.boundR+t;if(i*i+r*r>o*o)return null;const a=i*n.cos-r*n.sin,l=i*n.sin+r*n.cos,c=Ve.clamp(a,-n.hw,n.hw),h=Ve.clamp(l,-n.hd,n.hd),u=a-c,f=l-h,d=u*u+f*f;if(d>=t*t)return null;let g=0,x=0,m=0;if(d>1e-8){const v=Math.sqrt(d);g=u/v,x=f/v,m=t-v}else{const v=n.hw-Math.abs(a),_=n.hd-Math.abs(l);v<_?(g=a>=0?1:-1,m=v+t):(x=l>=0?1:-1,m=_+t)}const p=g*n.cos+x*n.sin,b=-g*n.sin+x*n.cos;return e.x+=p*m,e.z+=b*m,{nx:p,nz:b,pen:m,tag:n.tag,id:n.id}}resolveHorizontal(e,t=.58,n=2.25,i=.72,r=3){let o=!1,a=0,l=0,c=0,h="",u="";const f=e.y,d=e.y+n;for(let g=0;g<r;g++){let x=!1;for(let m=0;m<this.boxes.length;m++){const p=this.boxes[m];if(f>=p.yMax-i||d<=p.yMin+.08)continue;if(p.id==="launch-deck-base"&&Math.abs(e.x)<=5.45&&e.z<-4.2){const v=Ve.clamp((-4.5-e.z)/11,0,1),_=Ve.lerp(4.8,0,v);if(f>=_-.85)continue}const b=this._pushOutOfBox(e,t,p);b&&(x=!0,o=!0,b.pen>a&&(a=b.pen,l=b.nx,c=b.nz,h=b.tag,u=b.id))}for(let m=0;m<this.cylinders.length;m++){const p=this.cylinders[m];if(f>=p.yMax-i||d<=p.yMin+.08)continue;const b=e.x-p.x,v=e.z-p.z,_=t+p.radius,I=b*b+v*v;if(I<_*_){let L=1,w=0,C=_;if(I>1e-8){const M=Math.sqrt(I);L=b/M,w=v/M,C=_-M}e.x+=L*C,e.z+=w*C,x=!0,o=!0,C>a&&(a=C,l=L,c=w,h=p.tag,u=p.id)}}for(let m=0;m<this.ramps.length;m++){const p=this.ramps[m];if(f>=p.maxY-i||e.x+t<=p.xMin||e.x-t>=p.xMax||e.z+t<=p.zMin||e.z-t>=p.zMax)continue;const b=Ve.clamp(e.x,p.xMin,p.xMax),v=Ve.clamp(e.z,p.zMin,p.zMax),_=this._rampSurfaceAt(p,v);if(f>=_-i)continue;const I=e.x-b,L=e.z-v,w=I*I+L*L;if(w<t*t){let C=0,M=0,y=0;if(w>1e-8){const N=Math.sqrt(w);C=I/N,M=L/N,y=t-N}else{const N=e.x-p.xMin,B=p.xMax-e.x,H=e.z-p.zMin,q=p.zMax-e.z,se=Math.min(N,B,H,q);se===N?(C=-1,y=N+t):se===B?(C=1,y=B+t):se===H?(M=-1,y=H+t):(M=1,y=q+t)}e.x+=C*y,e.z+=M*y,x=!0,o=!0,y>a&&(a=y,l=C,c=M,h="ramp-wall",u=p.id)}}for(let m=0;m<this.quarterPipes.length;m++){const p=this.quarterPipes[m];if(f>=p.height-i)continue;const b=p.zCenter-p.halfTotalZ,v=p.zCenter+p.halfTotalZ;if(e.x+t<=p.xToe||e.x-t>=p.xBack||e.z+t<=b||e.z-t>=v)continue;const _=Ve.clamp(e.x,p.xToe,p.xBack),I=Ve.clamp(e.z,b,v),L=this._qpSurfaceAt(p,_,I);if(f>=L-i)continue;const w=e.x-_,C=e.z-I,M=w*w+C*C;if(M<t*t){let y=-1,N=0,B=t;if(M>1e-8){const H=Math.sqrt(M);y=w/H,N=C/H,B=t-H}else y=e.x<p.cx?-1:1,B=(y<0?e.x-p.xToe:p.xBack-e.x)+t;e.x+=y*B,e.z+=N*B,x=!0,o=!0,B>a&&(a=B,l=y,c=N,h="qp-wall",u=`qp-${p.zCenter}`)}}if(!x)break}return o?{hit:!0,nx:l,nz:c,penetration:a,tag:h,id:u}:{hit:!1,nx:0,nz:0,penetration:0,tag:"",id:""}}resolveCameraPosition(e,t=.55){for(let n=0;n<2;n++)for(let i=0;i<this.boxes.length;i++){const r=this.boxes[i];r.cameraSolid&&(e.y+t<=r.yMin||e.y-t>=r.yMax||this._pushOutOfBox(e,t,r))}return e}}const{createToonMaterial:Ae,getConcreteTexture:Ou,getAnimeFacadeTexture:dy,getPopRampTexture:Bu,getPlywoodTexture:py,addInkOutline:Ut,addInkEdges:Ft,createStencilDecal:Zs}=cy;function my(s){const e=new qe;s.add(e);const t=new fy,n=Ou();n.repeat.set(20,56);const i=Ae({color:16777215,map:n}),r=Ou().clone();r.needsUpdate=!0,r.repeat.set(3,3);const o=Ae({color:Te.concreteLight,map:r,side:Bt}),a=py();a.repeat.set(.35,.35);const l=Ae({color:16777215,map:a,side:Bt}),c=Bu("#7c5cff","#ff5ca8","#ffdf3b");c.repeat.set(.22,.22);const h=Ae({color:16777215,map:c,side:Bt}),u=Bu("#20e0d0","#4568ff","#fff6a8");u.repeat.set(.22,.22);const f=Ae({color:16777215,map:u,side:Bt}),d=Ae({color:3526546}),g=Ae({color:7073973}),x=Ae({color:16754390}),m=Ae({color:16767214}),p=Ae({color:11895039}),b=Ae({color:14927615}),v=Ae({color:3107672}),_=new Ne({color:2497085,side:on}),I=new ar(1,0),L=[];function w({length:E=2.6,width:D=1.6,racemeCount:U=3,isWisteria:Z=!0,phase:xe=0}={}){const de=new qe;de.userData.phase=xe;const oe=new Map,je=(Xe,mt)=>{oe.has(Xe)||oe.set(Xe,[]),oe.get(Xe).push(mt.index?mt.toNonIndexed():mt)},We=(Xe,mt,zt,It,Ct,Dt,at,Tt,Et=.065,sn=0)=>{const $t=I.clone();$t.scale(mt*zt,mt*It,mt*Ct),sn!==0&&$t.rotateZ(sn),$t.translate(Dt,at,Tt),je(Xe,$t);const tt=I.clone(),Jt=1+Et;tt.scale(mt*zt*Jt,mt*It*Jt,mt*Ct*Jt),sn!==0&&tt.rotateZ(sn),tt.translate(Dt,at,Tt),je(_,tt)},et=Math.max(5,Math.round(D*2.9));for(let Xe=0;Xe<et;Xe++){const mt=et===1?0:Xe/(et-1)-.5,zt=mt*D,It=-Math.cos(mt*Math.PI)*.22-Xe%2*.08,Ct=.4+Xe%3*.07;We(Xe%2===0?d:g,Ct,1.32,.86,.96,zt,It,Xe%2*.09,.058,(Xe%2===0?1:-1)*.22),Xe%2===1&&We(Z?b:m,Ct*.62,1,.95,.92,zt,It-.2,.14,.06)}const rt=U+1;for(let Xe=0;Xe<rt;Xe++){const zt=(rt===1?0:Xe/(rt-1)-.5)*D*.84,It=E*(.68+(Xe*3+1)%3*.16),Ct=new oo(new P(zt,-.05,.02),new P(zt+(Xe%2===0?.16:-.16),-It*.52,.14),new P(zt+(Xe%2===0?.05:-.05),-It,.06));je(v,new ts(Ct,6,.055,5,!1));const Dt=Math.max(7,Math.round(It*3.4));for(let at=0;at<Dt;at++){const Tt=(at+.35)/Dt,Et=Ct.getPoint(Math.min(1,Tt)),sn=((at+Xe)%2===0?1:-1)*.085*(1-Tt*.45);if(Tt<.34){const $t=(1-Tt*.35)*.36,tt=(at+Xe)%2===0?d:g;We(tt,$t,1.26,.92,.92,Et.x+sn,Et.y,Et.z,.06,sn*2.4)}if(Tt>=.16){const tt=(1-Math.max(0,Tt-.16)*.58)*.38,En=(Z?(Xe+at)%4!==0:(Xe+at)%4===0)?at%2===0?p:b:at%2===0?x:m;We(En,tt,1.04,1.36,1.02,Et.x-sn*.65,Et.y,Et.z+.03,.062),at%3===1&&Tt<.72&&We(g,tt*.74,1.24,.68,.84,Et.x+sn*1.6,Et.y+.06,Et.z,.058,sn*3)}}}for(const[Xe,mt]of oe.entries()){const zt=uy(mt,!1);if(zt){const It=new O(zt,Xe);Xe===_&&(It.userData.isOutline=!0),de.add(It)}}return L.push(de),de}const C=new O(new Je(44,4.4,228),i);C.position.set(0,-2.2,-104),C.receiveShadow=!0,Ft(C,26,Te.inkDark,.55),e.add(C);const M=new O(new Je(45.2,1.4,229.2),Ae({color:Te.neonPurple}));M.position.set(0,-4.9,-104),Ft(M,26),e.add(M);const y=new Ne({color:Te.neonPurple,transparent:!0,opacity:.48});for(const E of[-11.5,11.5]){const D=new O(new rn(.28,178),y);D.rotation.x=-Math.PI/2,D.position.set(E,.025,-102),e.add(D)}const N=Zs(E=>{E.strokeStyle="#1a1530",E.fillStyle="#20e0d0",E.lineWidth=10;for(let D=0;D<3;D++){const U=32+D*74;E.beginPath(),E.moveTo(90,U+52),E.lineTo(256,U),E.lineTo(422,U+52),E.lineTo(422,U+84),E.lineTo(256,U+32),E.lineTo(90,U+84),E.closePath(),E.fill(),E.stroke()}},512,256);for(const[E,D,U]of[[0,-19.5,0],[-7.2,-27,0],[0,-71.5,0],[8.2,-88,0],[0,-110,0],[0,-136.5,0],[11.8,-26,-.48],[11.8,-66,-.48]]){const Z=new O(new rn(4,4),N);Z.rotation.order="YXZ",Z.rotation.y=U,Z.rotation.x=-Math.PI/2,Z.position.set(E,.03,D),e.add(Z)}const B=(E,D,U)=>{const Z=Zs(de=>{de.fillStyle="rgba(136, 88, 255, 0.28)",de.font="900 180px Inter, sans-serif",de.textAlign="center",de.textBaseline="middle",de.fillText(E,256,130)},512,256),xe=new O(new rn(7.2,3.6),Z);xe.rotation.x=-Math.PI/2,xe.position.set(D,.025,U),e.add(xe)};B("01",6.2,-19),B("02",-7.5,-83),B("03",0,-145);const H=Ae({color:16777215}),q=Ae({color:Te.neonPink});for(let E=6;E>=-205;E-=8){const D=new O(new Pt(.14,.14,2.2,8),H);D.position.set(21.6,1.1,E),Ut(D,.15),e.add(D)}const se=new O(new Je(.18,.18,214),q);se.position.set(21.6,2.05,-100),e.add(se);const J=new O(new Je(.14,.14,214),Ae({color:Te.neonCyan}));J.position.set(21.6,1.15,-100),e.add(J),t.addBox({id:"right-fence",x:21.65,z:-100,yMin:0,yMax:2.6,w:.45,d:216,tag:"fence",cameraSolid:!1});const le=new O(new Je(13.2,pt.deckHeight,13.5),o);le.position.set(0,pt.deckHeight/2,2.25),le.castShadow=!0,le.receiveShadow=!0,Ft(le,24),e.add(le),t.addBox({id:"launch-deck-base",x:0,z:2.25,yMin:0,yMax:pt.deckHeight,w:13.2,d:13.5,walkableTop:!0,tag:"deck",cameraSolid:!0});const te=new O(new Je(13.3,.34,.5),new Ne({color:new pe(Te.neonYellow).multiplyScalar(1.38),toneMapped:!1}));te.position.set(0,pt.deckHeight-.04,pt.dropOffZ),Ft(te,25),e.add(te);const we=Zs(E=>{E.translate(256,256),E.strokeStyle="rgba(26, 21, 48, 0.72)",E.fillStyle="rgba(255, 223, 59, 0.34)",E.lineWidth=10,E.beginPath(),E.arc(0,0,210,0,Math.PI*2),E.fill(),E.stroke(),E.strokeStyle="rgba(136, 88, 255, 0.55)",E.lineWidth=8,E.setLineDash([28,16]),E.beginPath(),E.arc(0,0,178,0,Math.PI*2),E.stroke(),E.setLineDash([]),E.fillStyle="rgba(255, 92, 168, 0.42)",E.beginPath(),E.moveTo(0,-136),E.lineTo(36,-36),E.lineTo(136,0),E.lineTo(36,36),E.lineTo(0,136),E.lineTo(-36,36),E.lineTo(-136,0),E.lineTo(-36,-36),E.closePath(),E.fill(),E.strokeStyle="rgba(26, 21, 48, 0.75)",E.lineWidth=7,E.stroke(),E.fillStyle="rgba(26, 21, 48, 0.78)",E.font="900 44px Inter, sans-serif",E.textAlign="center",E.textBaseline="middle",E.fillText("STAR-CAT",0,-6),E.font="900 26px Inter, sans-serif",E.fillText("SKYLINE PARK",0,34)},512,512),be=new O(new rn(11.5,11.5),we);be.rotation.x=-Math.PI/2,be.position.set(0,.032,-22.5),e.add(be);const Re=Zs(E=>{const D=(U,Z,xe,de)=>{E.save(),E.translate(U+52,Z+42),E.rotate(de);const oe=E.createRadialGradient(0,0,26,0,0,74);oe.addColorStop(0,"rgba(26, 21, 48, 0.34)"),oe.addColorStop(1,"rgba(26, 21, 48, 0)"),E.fillStyle=oe,E.fillRect(-74,-64,148,128),E.fillStyle="#fff9eb",E.strokeStyle="#1a1530",E.lineWidth=9,E.lineJoin="round",E.beginPath(),E.roundRect(-50,-38,100,76,12),E.fill(),E.stroke(),E.lineWidth=4,E.beginPath(),E.roundRect(-55,-42,108,82,14),E.stroke(),E.fillStyle="#1a1530";for(let je=0;je<14;je++){const We=je*1.9,et=46+je%4*7;E.beginPath(),E.arc(Math.cos(We)*et,Math.sin(We)*et*.76,2+je%3,0,Math.PI*2),E.fill()}E.fillStyle="#1a1530",E.font="900 44px Inter, sans-serif",E.textAlign="center",E.textBaseline="middle",E.fillText(xe,0,2),E.restore()};D(196,24,"W",-.05),D(76,126,"A",.04),D(196,128,"S",-.02),D(316,124,"D",.06)},512,256),$e=new O(new rn(3.8,1.9),Re);$e.rotation.x=-Math.PI/2,$e.position.set(-3.4,pt.deckHeight+.032,.35),e.add($e);const ut=Zs(E=>{E.save(),E.translate(256,118),E.rotate(.025);const D=E.createRadialGradient(0,0,60,0,0,235);D.addColorStop(0,"rgba(26, 21, 48, 0.32)"),D.addColorStop(1,"rgba(26, 21, 48, 0)"),E.fillStyle=D,E.fillRect(-240,-90,480,180),E.strokeStyle="#1a1530",E.lineWidth=5,E.beginPath(),E.moveTo(-210,46),E.lineTo(-140,68),E.moveTo(155,48),E.lineTo(222,74),E.stroke(),E.fillStyle="#fff9eb",E.lineWidth=10,E.lineJoin="round",E.beginPath(),E.roundRect(-208,-46,416,92,14),E.fill(),E.stroke(),E.lineWidth=4,E.beginPath(),E.roundRect(-216,-52,430,102,16),E.stroke(),E.fillStyle="#1a1530";for(let U=0;U<24;U++){const Z=-225+U*43%450,xe=(U%2===0?-58:54)+U%5*3;E.beginPath(),E.arc(Z,xe,2+U%3,0,Math.PI*2),E.fill()}E.fillStyle="#1a1530",E.font="900 56px Inter, sans-serif",E.textAlign="center",E.textBaseline="middle",E.fillText("SPACE",0,2),E.font="900 22px Inter, sans-serif",E.fillStyle="#6838f5",E.fillText("OLLIE & 360° FLIP ✦",0,76),E.restore()},512,256),ae=new O(new rn(3.8,1.9),ut);ae.rotation.x=-Math.PI/2,ae.position.set(3.4,pt.deckHeight+.032,.45),e.add(ae);const Se=Ae({color:16775407}),Ue=Ae({color:Te.neonPurple});for(const E of[-6.35,6.35]){const D=new O(new Je(.65,.72,13.4),Se);D.position.set(E,pt.deckHeight+.36,2.25),D.castShadow=!0,D.receiveShadow=!0,Ft(D,25),e.add(D);const U=new O(new Je(.76,.16,13.5),Ue);U.position.set(E,pt.deckHeight+.74,2.25),Ft(U,25),e.add(U),t.addBox({id:E<0?"launch-curb-left":"launch-curb-right",x:E,z:2.25,yMin:pt.deckHeight,yMax:pt.deckHeight+.84,w:.78,d:13.5,walkableTop:!0,tag:"curb",cameraSolid:!1});for(const Z of[4.2,-1.6]){const xe=w({length:2.2,width:2.4,racemeCount:3,isWisteria:Z>0,phase:E+Z});xe.position.set(E+Math.sign(E)*.46,pt.deckHeight+.45,Z),xe.rotation.y=E<0?-Math.PI/2:Math.PI/2,e.add(xe)}}const ye=new qe;e.add(ye);const ze=document.createElement("canvas");ze.width=256,ze.height=128;const Ze=ze.getContext("2d");for(let E=0;E<256;E+=32)Ze.fillStyle=E/32%2===0?"#ff6fa8":"#fffdf7",Ze.fillRect(E,0,32,128);const he=new pn(ze);he.wrapS=cn,he.repeat.set(3,1),he.colorSpace=vt;const ue=Ae({color:16777215,map:he}),V=[{x:-27.5,z:-12,w:12.5,h:12,d:24,wall:"#fff4e6",trim:"#8858ff",win:"#5bb8ff",roof:Te.neonPurple,sign:"✦ STAR-CAT SKATE"},{x:-30,z:-46,w:14,h:16.5,d:28,wall:"#f3edff",trim:"#ff5ca8",win:"#66d4ff",roof:Te.neonPink,sign:"★ SKYLINE ARCADE",tallest:!0},{x:-27.5,z:-88,w:12.5,h:11.5,d:26,wall:"#e8fcf5",trim:"#20e0d0",win:"#5ba8ff",roof:Te.neonCyan,sign:"✦ ROOFTOP CAFE"},{x:-30,z:-132,w:14,h:15,d:28,wall:"#fff1f7",trim:"#ff7a45",win:"#72b8ff",roof:Te.neonYellow,sign:"★ STAR STUDIO 04"}];let Y=null,S=null;const ie=[];for(let E=0;E<V.length;E++){const D=V[E],U=new qe,Z=dy(D.wall,D.trim,D.win);Z.repeat.set(2,Math.max(1,Math.round(D.h/11)));const xe=Ae({color:16777215,map:Z}),de=Ae({color:D.wall}),oe=new O(new Je(D.w,D.h,D.d),[xe,de,de,de,xe,xe]);oe.position.set(D.x,D.h/2-.5,D.z),oe.castShadow=!0,oe.receiveShadow=!0,Ft(oe,25,Te.inkDark,.65),U.add(oe),t.addBox({id:`clubhouse-${E}`,x:D.x,z:D.z,yMin:0,yMax:D.h+.8,w:D.w,d:D.d,tag:"building",cameraSolid:!0});const je=new O(new Je(D.w+1,1.2,D.d+1),Ae({color:D.roof}));je.position.set(D.x,D.h+.05,D.z),Ft(je,25),U.add(je);const We=new O(new Je(2.4,1.8,2.8),Ae({color:15131117}));We.position.set(D.x+2.2,D.h+1.5,D.z+5.5),Ft(We,25),U.add(We);const et=D.d*.56,rt=D.h*.58,Xe=D.x+D.w/2+1.58,mt=new O(new Je(1.75,.32,et),Ae({color:16776696}));mt.position.set(D.x+D.w/2+.8,rt,D.z),Ft(mt,25),U.add(mt);const zt=Ae({color:2761032}),It=new O(new Je(.14,.14,et),zt);It.position.set(Xe,rt+1.05,D.z),U.add(It);const Ct=new O(new Je(.09,.09,et),Ae({color:D.roof}));Ct.position.set(Xe,rt+.56,D.z),U.add(Ct);const Dt=Math.max(4,Math.round(et/2.6));for(let tt=0;tt<=Dt;tt++){const Jt=D.z-et/2+tt/Dt*et,En=new O(new Je(.11,1.02,.11),zt);En.position.set(Xe,rt+.54,Jt),U.add(En)}for(const tt of[-.33,0,.33]){const Jt=w({length:2.35,width:2.9,racemeCount:3,isWisteria:(E+Math.round((tt+1)*3))%2===0,phase:E*1.4+tt*3.1});Jt.position.set(Xe+.12,rt+.88,D.z+tt*et*.82),Jt.rotation.y=Math.PI/2,U.add(Jt)}for(const tt of[-.36,.36]){const Jt=w({length:2.8,width:3.2,racemeCount:3,isWisteria:tt<0,phase:E*2.1+tt*2.5});Jt.position.set(D.x+D.w/2+.62,D.h-.35,D.z+tt*D.d*.72),Jt.rotation.y=Math.PI/2,U.add(Jt)}const at=new O(new Je(3.4,.42,D.d*.72),ue);at.position.set(D.x+D.w/2+1.5,4.6,D.z),at.rotation.z=-.24,Ft(at,25),U.add(at);const Tt=document.createElement("canvas");Tt.width=512,Tt.height=128;const Et=Tt.getContext("2d");Et.fillStyle="#1a1530",Et.fillRect(0,0,512,128),Et.strokeStyle="#ffdf3b",Et.lineWidth=10,Et.strokeRect(8,8,496,112),Et.fillStyle="#ffffff",Et.font="900 40px Inter, sans-serif",Et.textAlign="center",Et.textBaseline="middle",Et.fillText(D.sign,256,66);const sn=new pn(Tt);sn.colorSpace=vt;const $t=new O(new Je(.6,2.2,9.6),[new Ne({map:sn}),Ae({color:1709360}),Ae({color:1709360}),Ae({color:1709360}),Ae({color:1709360}),Ae({color:1709360})]);if($t.position.set(D.x+D.w/2+.2,D.h+1.85,D.z),Ft($t,25),U.add($t),D.tallest){const tt=new qe;tt.position.set(D.x+1.2,D.h+.65,D.z-2);const Jt=new O(new Pt(1.45,1.85,1.8,8),Ae({color:2761032}));Jt.position.y=.9,Ft(Jt,24),tt.add(Jt);const En=new O(new Pt(.32,.58,6.2,8),Ae({color:16775410}));En.position.y=4.8,Ut(En,.08),tt.add(En);const ci=new O(new Pt(.2,.32,5.2,8),Ae({color:Te.neonPink}));ci.position.y=10.4,Ut(ci,.09),tt.add(ci);const Gi=new O(new Pt(.08,.18,3.4,8),Ae({color:16775410}));Gi.position.y=14.5,Ut(Gi,.12),tt.add(Gi);const Ir=new Ne({color:new pe(4389102).multiplyScalar(1.46),toneMapped:!1});for(const[ei,Dn]of[[6.2,4.2],[11.2,3]]){const cs=new O(new Je(.16,.16,Dn),Ae({color:2761032}));cs.position.y=ei,tt.add(cs);for(const xd of[-1,1]){const Ua=new O(new mn(.24,8,8),Ir);Ua.position.set(0,ei,xd*(Dn*.5)),Ut(Ua,.14),tt.add(Ua)}}const ls=new qe;ls.position.set(.55,8.6,0),ls.rotation.y=Math.PI/2;const sh=new O(new Qi(1.75,.14,8,28),Ir);Ut(sh,.12),ls.add(sh);for(const ei of[-1,1]){const Dn=new O(new Gn(.68,1.35,4),Ae({color:Te.neonPurple}));Dn.position.set(ei*1.25,1.55,0),Dn.rotation.y=Math.PI/4,Dn.rotation.z=-ei*.34,Ut(Dn,.08),ls.add(Dn);const cs=new O(new Gn(.38,.82,4),new Ne({color:new pe(16741310).multiplyScalar(1.42),toneMapped:!1}));cs.position.set(ei*1.22,1.48,.18),cs.rotation.y=Math.PI/4,cs.rotation.z=-ei*.34,ls.add(cs)}const rh=new Ne({color:new pe(16771164).multiplyScalar(1.48),toneMapped:!1});Y=new qe;const oh=new O(new _n(.85,0),rh);oh.scale.set(.42,1.45,.42);const ah=new O(new _n(.85,0),rh);ah.scale.set(1.45,.42,.42),Y.add(oh,ah),ls.add(Y),tt.add(ls),S=new O(new mn(.56,12,10),new Ne({color:new pe(16739010).multiplyScalar(1.55),toneMapped:!1})),S.position.y=16.4,Ut(S,.12),tt.add(S);for(let ei=0;ei<2;ei++){const Dn=new O(new $i(.75,.95,24),new Ne({color:new pe(5437695).multiplyScalar(1.42),transparent:!0,opacity:.6,side:Bt,depthWrite:!1,toneMapped:!1}));Dn.rotation.x=-Math.PI/2,Dn.position.y=16.4,Dn.userData.phase=ei*.5,tt.add(Dn),ie.push(Dn)}U.add(tt)}ye.add(U)}const K=[Te.neonCyan,Te.neonPink,Te.neonYellow,Te.neonPurple];for(let E=0;E<4;E++){const D=-18-E*38,U=new qe,Z=new O(new Je(1.7,3.2,2.2),Ae({color:K[E]}));Z.position.y=1.6,Z.castShadow=!0,Ft(Z,25),U.add(Z);const xe=new O(new rn(1.6,1.7),new Ne({color:16775399}));xe.rotation.y=Math.PI/2,xe.position.set(.88,2,0),U.add(xe),U.position.set(-19.8,0,D),ye.add(U),t.addBox({id:`vending-${E}`,x:-19.8,z:D,yMin:0,yMax:3.2,w:1.75,d:2.25,walkableTop:!0,tag:"prop",cameraSolid:!0});const de=new O(new Je(1.8,.9,2.4),Ae({color:Te.woodWarm}));de.position.set(-19.5,.45,D-3.6),Ft(de,25),ye.add(de),t.addBox({id:`planter-${E}`,x:-19.5,z:D-3.6,yMin:0,yMax:1.55,w:1.85,d:2.45,walkableTop:!0,tag:"prop",cameraSolid:!1});const oe=new O(new ar(1.05,1),Ae({color:Te.mintGreen}));oe.position.set(-19.5,1.25,D-3.6),oe.scale.set(1,.65,1.35),Ut(oe,.05),ye.add(oe)}function Q(E){const D=document.createElement("canvas");D.width=256,D.height=128;const U=D.getContext("2d");for(let xe=0;xe<8;xe++)U.fillStyle=xe%2===0?E:"#fffcf5",U.fillRect(xe*32,0,32,128);U.fillStyle="#1a1530",U.fillRect(0,118,256,10);const Z=new pn(D);return Z.wrapS=cn,Z.colorSpace=vt,Ae({color:16777215,map:Z,side:Bt})}const ee=[Q("#ff70b5"),Q("#2be2d0"),Q("#9a6eff")],$=Ae({color:14918763}),ge=Ae({color:16775920}),R=Ae({color:2892619}),T=[-8.5,-12.8,-48.5,-77.5,-82.5,-108.5,-114];for(let E=0;E<T.length;E++){const D=T[E],U=new qe;U.position.set(-18.35,0,D);const Z=new O(new Pt(.95,.95,.12,12),ge);Z.position.y=.92,Z.castShadow=!0,Ut(Z,.07),U.add(Z);const xe=new O(new Pt(.08,.1,3.25,8),R);xe.position.y=1.62,U.add(xe);const de=new O(new Gn(2.05,.92,8),ee[E%ee.length]);de.position.y=3.22,de.rotation.y=E*.4,de.castShadow=!0,Ut(de,.045),U.add(de);const oe=new O(new mn(.16,8,8),Ae({color:Te.neonYellow}));oe.position.y=3.74,Ut(oe,.14),U.add(oe);const je=new O(new Pt(.14,.11,.24,8),Ae({color:E%2===0?Te.neonPink:Te.neonCyan}));je.position.set(.28,1.1,-.18),Ut(je,.12),U.add(je);const We=new qe;We.position.set(-.95,0,1.55);const et=new O(new Je(.62,.12,1.85),$);et.position.y=.52,et.castShadow=!0,Ft(et,24),We.add(et);const rt=new O(new Je(.12,.52,1.85),$);rt.position.set(-.26,.86,0),rt.rotation.z=.14,Ft(rt,24),We.add(rt);for(const Xe of[-.72,.72]){const mt=new O(new Je(.54,.5,.12),R);mt.position.set(0,.25,Xe),We.add(mt)}U.add(We),ye.add(U),t.addCylinder({id:`cafe-table-${E}`,x:-18.35,z:D,yMin:0,yMax:1,radius:.98,walkableTop:!0,tag:"prop"}),t.addCylinder({id:`cafe-pole-${E}`,x:-18.35,z:D,yMin:1,yMax:3.3,radius:.16,tag:"pillar"}),t.addBox({id:`cafe-bench-${E}`,x:-19.3,z:D+1.55,yMin:0,yMax:.96,w:.72,d:1.9,walkableTop:!0,tag:"prop",cameraSolid:!1})}const k=new Ne({color:new pe(16773798).multiplyScalar(1.42),toneMapped:!1}),j=Ae({color:2892875});for(let E=-16;E>=-168;E-=26)for(const D of[-1,1]){const U=new qe,Z=new O(new Pt(.11,.16,6.2,8),j);Z.position.y=3.1,U.add(Z);const xe=new O(new Je(1.4,.14,.14),j);xe.position.set(-D*.65,6.1,0),U.add(xe);const de=new O(new mn(.42,12,10),k);de.position.set(-D*1.25,5.75,0),Ut(de,.12),U.add(de),U.position.set(D*18.8,0,E),e.add(U),t.addCylinder({id:`lamp-${D}-${E}`,x:D*18.8,z:E,yMin:0,yMax:6.2,radius:.22,tag:"pillar"})}const fe=[],re=[];function Oe(E,D,U,Z,xe){const de=document.createElement("canvas");de.width=256,de.height=640;const oe=de.getContext("2d");oe.fillStyle=E,oe.fillRect(0,0,256,640),oe.fillStyle=D,oe.beginPath(),oe.moveTo(0,290),oe.lineTo(256,210),oe.lineTo(256,640),oe.lineTo(0,640),oe.closePath(),oe.fill(),oe.strokeStyle="#1a1530",oe.lineWidth=12,oe.strokeRect(10,10,236,620),oe.fillStyle=U,oe.strokeStyle="#1a1530",oe.lineWidth=7,oe.beginPath(),oe.moveTo(128,52),oe.lineTo(148,102),oe.lineTo(198,122),oe.lineTo(148,142),oe.lineTo(128,192),oe.lineTo(108,142),oe.lineTo(58,122),oe.lineTo(108,102),oe.closePath(),oe.fill(),oe.stroke(),oe.fillStyle="#1a1530",oe.font="900 44px Inter, sans-serif",oe.textAlign="center",oe.fillText(Z,128,268),oe.fillStyle="#fffdf8",oe.fillRect(28,306,200,12),oe.fillStyle="#fffdf8",oe.strokeStyle="#1a1530",oe.lineWidth=8,oe.font="900 52px Inter, sans-serif";const je=xe.split("");for(let et=0;et<je.length;et++){const rt=374+et*54;oe.strokeText(je[et],128,rt),oe.fillText(je[et],128,rt)}const We=new pn(de);return We.colorSpace=vt,We.anisotropy=8,We}function Ce(E,D="poleLeft"){if(typeof _c=="function")return _c(E,{side:Bt,pinMode:D});const U=Ae({color:16777215,map:E,side:Bt}),Z={value:0};return re.push(Z),U.onBeforeCompile=xe=>{xe.uniforms.uBannerTime=Z,xe.vertexShader=xe.vertexShader.replace("#include <common>",`#include <common>
uniform float uBannerTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
          float pin = ${D==="poleRight"?"clamp(1.0 - uv.x, 0.0, 1.0)":"clamp(uv.x, 0.0, 1.0)"};
          transformed.z += sin(uBannerTime * 4.6 + position.y * 2.2 + uv.x * 3.5) * 0.22 * pin;`)},U}const Fe=[Oe("#2be8d8","#4f6bff","#ffdf3b","SKYLINE","SKATE"),Oe("#ff6bb5","#8858ff","#fff6a8","STARCAT","TURBO"),Oe("#ffe24a","#ff7a45","#ffffff","ARCADE","PARK✦")],xt=Fe.map(E=>Ce(E,"poleLeft")),Me=Fe.map(E=>Ce(E,"poleRight")),ke=new rn(1.26,3.45,7,12);ke.translate(.65,-1.72,0);const Qe=new rn(1.26,3.45,7,12);Qe.translate(-.65,-1.72,0);const it=[[21.05,-6,-.35],[21.05,-18,-.35],[21.05,-33.5,-.35],[21.05,-47,-.35],[21.05,-58.5,-.35],[21.05,-73.5,-.35],[21.05,-90,-.35],[21.05,-102.5,-.35],[21.05,-122.5,-.35],[21.05,-138,-.35],[21.05,-148.5,-.35],[21.05,-163.5,-.35],[-19.1,-5.5,.35],[-19.1,-35,.35],[-19.1,-66,.35],[-19.1,-124,.35]],Ge=Ae({color:2497858}),Mt=Ae({color:Te.neonYellow});for(let E=0;E<it.length;E++){const[D,U,Z]=it[E],xe=D>0,de=xe?-1:1,oe=new qe;oe.position.set(D,0,U),oe.rotation.y=Z;const je=new O(new Pt(.06,.08,5.15,6),Ge);je.position.y=2.57,oe.add(je);const We=new O(new Pt(.04,.04,1.34,6),Ge);We.rotation.z=Math.PI/2,We.position.set(de*.65,5.1,0),oe.add(We);const et=new O(new mn(.13,8,8),Mt);et.position.set(0,5.22,0),Ut(et,.15),oe.add(et);const rt=new qe;rt.position.set(0,5.08,0);const Xe=new O(xe?Qe:ke,(xe?Me:xt)[E%Fe.length]);Xe.castShadow=!0,rt.add(Xe),oe.add(rt),e.add(oe),fe.push({pivot:rt,phase:E*.85}),t.addCylinder({id:`nobori-${E}`,x:D,z:U,yMin:0,yMax:5.15,radius:.16,tag:"pillar"})}function ht(E,D){const U=Math.abs(E.zEnd-E.zStart),Z=E.xMax-E.xMin,xe=new pc;xe.moveTo(0,0),xe.lineTo(U,0),xe.lineTo(U,Math.max(.06,E.yEnd)),xe.lineTo(0,Math.max(.06,E.yStart)),xe.closePath();const de=new xa(xe,{depth:Z,bevelEnabled:!1});de.rotateY(Math.PI/2);const oe=new O(de,D);return oe.position.set(E.xMin,0,E.zStart),oe.castShadow=!0,oe.receiveShadow=!0,Ft(oe,22),oe}for(const E of Nu){let D=l;E.id==="drop-ramp"?D=o:E.kind==="boost"?D=f:(E.id.includes("left")||E.id.includes("bowl"))&&(D=h),e.add(ht(E,D)),t.addRamp(E)}const St=13.8,F=17.2,Ee=18.6,ne=3.2,ce=5,Ie=6.2,Pe=[-26,-66,-110,-156];function ct(E,D,U){const Z=new qe,xe=F-St,de=Ee-St,oe=ce*2,je=Ie-ce,We=new pc;We.moveTo(0,.02),We.lineTo(de,.02),We.lineTo(de,ne),We.lineTo(xe,ne);const et=14;for(let It=1;It<=et;It++){const Ct=1-It/et,Dt=Ct*xe,at=Math.max(.02,ne*Math.pow(Ct,2.05));We.lineTo(Dt,at)}We.closePath();const rt=new xa(We,{depth:oe,bevelEnabled:!1}),Xe=new O(rt,D);Xe.position.set(St,0,E-ce),Xe.castShadow=!0,Xe.receiveShadow=!0,Ft(Xe,24),Z.add(Xe);for(const It of[-1,1]){const Ct=E+It*ce,Dt=E+It*Ie,at=new Qt,Tt=[],Et=[];for(let $t=0;$t<et;$t++){const tt=$t/et,Jt=($t+1)/et,En=St+tt*xe,ci=St+Jt*xe,Gi=ne*Math.pow(tt,2.05),Ir=ne*Math.pow(Jt,2.05);It>0?(Tt.push(En,Gi,Ct,ci,Ir,Ct,ci,.02,Dt),Tt.push(En,Gi,Ct,ci,.02,Dt,En,.02,Dt)):(Tt.push(ci,Ir,Ct,En,Gi,Ct,ci,.02,Dt),Tt.push(En,Gi,Ct,En,.02,Dt,ci,.02,Dt)),Et.push(tt,0,Jt,0,Jt,1,tt,0,Jt,1,tt,1)}It>0?(Tt.push(F,ne,Ct,Ee,ne,Ct,Ee,.02,Dt),Tt.push(F,ne,Ct,Ee,.02,Dt,F,.02,Dt)):(Tt.push(Ee,ne,Ct,F,ne,Ct,Ee,.02,Dt),Tt.push(F,ne,Ct,F,.02,Dt,Ee,.02,Dt)),Et.push(0,0,1,0,1,1,0,0,1,1,0,1),at.setAttribute("position",new yt(Tt,3)),at.setAttribute("uv",new yt(Et,2)),at.computeVertexNormals();const sn=new O(at,l);sn.receiveShadow=!0,Ft(sn,22),Z.add(sn)}const mt=new Ne({color:new pe(U).multiplyScalar(1.42),toneMapped:!1}),zt=new O(new Pt(.13,.13,oe+je*.4,10),mt);return zt.rotation.x=Math.PI/2,zt.position.set(F,ne+.04,E),Ut(zt,.18),Z.add(zt),Z}for(let E=0;E<Pe.length;E++)e.add(ct(Pe[E],E%2===0?h:f,E%2===0?3930348:16739010)),t.addQuarterPipe({zCenter:Pe[E],xToe:St,xLip:F,xBack:Ee,height:ne,halfFlatZ:ce,halfTotalZ:Ie});const Yt=[{id:"gate-01",x:0,z:-24,halfSpan:5.6,title:"STAR-CAT BOOST GATE! ⚡"},{id:"gate-02",x:0,z:-74.5,halfSpan:5.8,title:"SKYLINE TURBO GATE! ⚡"},{id:"gate-03",x:0,z:-140,halfSpan:5.8,title:"HYPER STAR GATE! ⚡"}],nn=[],Nt=Ae({color:16775412}),On=Ae({color:2629190}),Jn=Ae({color:Te.neonPurple}),mo=new Ne({color:new pe(3733740).multiplyScalar(1.48),toneMapped:!1}),As=new Ne({color:new pe(16770649).multiplyScalar(1.45),toneMapped:!1}),_i=new Ne({color:new pe(16739010).multiplyScalar(1.44),toneMapped:!1}),Rr=Zs(E=>{E.fillStyle="rgba(32, 224, 208, 0.36)",E.fillRect(16,36,480,184),E.strokeStyle="#1a1530",E.lineWidth=8,E.strokeRect(16,36,480,184),E.fillStyle="#ffdf3b";for(let D=44;D<468;D+=64)E.beginPath(),E.moveTo(D,196),E.lineTo(D+22,60),E.lineTo(D+44,196),E.closePath(),E.fill()},512,256);for(let E=0;E<Yt.length;E++){const D=Yt[E],U=new qe;U.position.set(D.x,0,D.z);const Z=D.halfSpan,xe=.92;for(const at of[-1,1]){const Tt=new O(new Je(1.25,1.05,1.45),On);Tt.position.set(at*Z,.525,0),Tt.castShadow=!0,Ft(Tt,24),U.add(Tt);const Et=new O(new Je(1.42,.24,1.6),Ae({color:Te.neonPink}));Et.position.set(at*Z,1.06,0),Ft(Et,24),U.add(Et),t.addBox({id:`${D.id}-plinth-${at<0?"l":"r"}`,x:D.x+at*Z,z:D.z,yMin:0,yMax:1.35,w:1.38,d:1.58,walkableTop:!0,tag:"plinth",cameraSolid:!1})}const de=new O(new Qi(Z,.27,10,34,Math.PI),Nt);de.position.y=xe,de.castShadow=!0,Ut(de,.085),U.add(de);const oe=new O(new Qi(Z-.36,.12,8,36,Math.PI),mo);oe.position.set(0,xe,.04),U.add(oe);const je=new O(new Qi(Z-.66,.075,6,32,Math.PI),As);je.position.set(0,xe,-.04),U.add(je);const We=new Ne({color:new pe(4389102).multiplyScalar(1.2),transparent:!0,opacity:.2,side:Bt,depthWrite:!1,toneMapped:!1}),et=new O(new $i(Z-.96,Z-.36,32,1,0,Math.PI),We);et.position.y=xe,U.add(et);for(const at of[-1,1]){const Tt=Math.PI*.5+at*-.56,Et=Math.cos(Tt)*(Z+.32),sn=xe+Math.sin(Tt)*(Z+.32),$t=new O(new Gn(.76,1.52,4),Jn);$t.position.set(Et,sn+.36,0),$t.rotation.y=Math.PI/4,$t.rotation.z=-at*.48,Ut($t,.07),U.add($t);const tt=new O(new Gn(.42,.92,4),_i);tt.position.set(Et*.98,sn+.3,.22),tt.rotation.y=Math.PI/4,tt.rotation.z=-at*.48,U.add(tt)}const rt=[];for(let at=0;at<2;at++)for(const Tt of[-1,1]){const Et=2.15+at*1.45,sn=Tt*(Z-.55-at*.22),$t=new Ne({color:new pe(at===0?3733740:16770649).multiplyScalar(1.46),toneMapped:!1}),tt=new O(new _n(.38,0),$t);tt.scale.set(.55,1.35,.32),tt.rotation.z=Tt*.42,tt.position.set(sn,Et,.26),Ut(tt,.14),U.add(tt),rt.push({mesh:tt,baseScaleY:1.35,phase:at*.9+E})}const Xe=new qe;Xe.position.set(0,xe+Z+.68,.18);const mt=new O(new _n(.88,0),As);mt.scale.set(.42,1.45,.38),Ut(mt,.11);const zt=new O(new _n(.88,0),As);zt.scale.set(1.45,.42,.38),Ut(zt,.11),Xe.add(mt,zt),U.add(Xe);const It=new O(new rn(Z*1.88,1.45),Rr);It.rotation.x=-Math.PI/2,It.position.set(0,.036,0),U.add(It);const Ct=new Ne({color:new pe(6619124).multiplyScalar(1.65),transparent:!0,opacity:0,side:Bt,depthWrite:!1,toneMapped:!1}),Dt=new O(new $i(1.1,1.75,28),Ct);Dt.position.set(0,2.75,0),Dt.visible=!1,U.add(Dt),e.add(U),nn.push({...D,group:U,innerCyanRing:oe,innerGoldRing:je,veilMat:We,crownStar:Xe,chevrons:rt,pulseRing:Dt,pulseMat:Ct,cooldown:0,pulseTimer:0})}for(const E of Du){const D=new P(E.start.x,E.start.y,E.start.z),U=new P(E.end.x,E.end.y,E.end.z),Z=D.distanceTo(U),xe=D.clone().add(U).multiplyScalar(.5),de=new Ne({color:new pe(E.color).multiplyScalar(1.36),toneMapped:!1}),oe=new O(new Pt(.16,.16,Z,10),de);oe.position.copy(xe),oe.quaternion.setFromUnitVectors(new P(0,1,0),U.clone().sub(D).normalize()),oe.castShadow=!0,Ut(oe,.18),e.add(oe);for(const je of[.1,.5,.9]){const We=D.clone().lerp(U,je),et=new O(new Pt(.1,.12,We.y,8),Ae({color:2497858}));et.position.set(We.x,We.y/2,We.z),e.add(et)}}const rs=document.createElement("canvas");rs.width=1024,rs.height=512;const ot=rs.getContext("2d"),Xn=new pn(rs);Xn.colorSpace=vt,Xn.anisotropy=8;let zi=0,vi=0,Cr=-1,Pr=-1;function go(){if(zi===Cr&&vi===Pr)return;Cr=zi,Pr=vi,ot.fillStyle="#1a1530",ot.fillRect(0,0,1024,512),ot.fillStyle="#fff9ee",ot.fillRect(22,22,980,468),ot.fillStyle="#ffdf3b",ot.fillRect(22,22,980,96),ot.fillStyle="#1a1530",ot.fillRect(22,114,980,8),ot.fillStyle="rgba(255, 92, 168, 0.30)";for(let D=144;D<440;D+=26)for(let U=760;U<980;U+=26)ot.beginPath(),ot.arc(U,D,5,0,Math.PI*2),ot.fill();ot.fillStyle="#ff5ca8",ot.beginPath(),ot.roundRect(50,45,168,48,24),ot.fill(),ot.fillStyle="#ffffff",ot.font="900 24px Inter, sans-serif",ot.fillText("✦ LIVE RUN",72,77),ot.fillStyle="#1a1530",ot.font="900 34px Inter, sans-serif",ot.fillText("STAR-CAT SKYLINE SKATEPARK",240,81);const E=zi>0?`${zi.toLocaleString()} PTS`:"DROP IN ✦";ot.font="900 124px Inter, sans-serif",ot.fillStyle="#1a1530",ot.fillText(E,58,280),ot.fillStyle="#5e32f0",ot.fillText(E,52,274),ot.fillStyle="#1a1530",ot.font="900 34px Inter, sans-serif",ot.fillText("GRIND THE TOP RAIL  ·  COLLECT GOLDEN STARS",54,355),ot.fillStyle="#20e0d0",ot.fillRect(52,396,430,58),ot.strokeStyle="#1a1530",ot.lineWidth=5,ot.strokeRect(52,396,430,58),ot.fillStyle="#1a1530",ot.font="900 28px Inter, sans-serif",ot.fillText(`★ STARS: ${vi} / ${Fi.length}`,82,434),ot.fillStyle="#8858ff",ot.fillRect(506,396,466,58),ot.strokeRect(506,396,466,58),ot.fillStyle="#ffffff",ot.fillText("✦ PRESS [P] FOR 27s CINEMA",540,434),Xn.needsUpdate=!0}go();const Rs=new O(new Je(1.4,4,21.6),[new Ne({map:Xn}),new Ne({map:Xn}),Ae({color:2497858}),Ae({color:2497858}),Ae({color:Te.neonPurple}),Ae({color:Te.neonPurple})]);Rs.position.set(-7.2,2,-53),Rs.castShadow=!0,Ft(Rs,25),e.add(Rs),t.addBox({id:"billboard-main",x:-7.2,z:-53,yMin:0,yMax:4,w:1.45,d:21.6,walkableTop:!0,tag:"billboard",cameraSolid:!0});const os=new O(new Je(10.8,4.5,.8),[Ae({color:Te.neonPurple}),Ae({color:Te.neonPurple}),Ae({color:1709360}),Ae({color:1709360}),new Ne({map:Xn}),new Ne({map:Xn})]);os.position.set(-11.8,5.4,-15.8),os.rotation.y=.52,os.castShadow=!0,Ft(os,25),e.add(os);const Na=Ae({color:2497858});for(const E of[-3.8,3.8]){const D=-11.8+Math.cos(.52)*E,U=-15.8-Math.sin(.52)*E,Z=new O(new Pt(.24,.3,3.4,8),Na);Z.position.set(D,1.7,U),Z.castShadow=!0,Ut(Z,.1),e.add(Z),t.addCylinder({id:`bb0-leg-${E<0?"l":"r"}`,x:D,z:U,yMin:0,yMax:3.4,radius:.34,tag:"pillar"})}t.addBox({id:"billboard-dropin",x:-11.8,z:-15.8,yMin:3.1,yMax:7.7,w:10.8,d:.9,rotY:.52,tag:"billboard",cameraSolid:!0});const Cs=document.createElement("canvas");Cs.width=1024,Cs.height=256;const Bn=Cs.getContext("2d"),A=new pn(Cs);A.colorSpace=vt,A.wrapS=cn;function z(E){Bn.fillStyle="#1a1530",Bn.fillRect(0,0,1024,256),Bn.fillStyle="#ff5ca8",Bn.fillRect(0,0,1024,18),Bn.fillStyle="#ffdf3b",Bn.fillRect(0,238,1024,18);const D="✦  STAR-CAT SKATEPARK   ★   NEON SKYLINE BOWL   ✦   GRIND THE LIP!   ";Bn.font="900 68px Inter, sans-serif";const U=Math.max(1024,Bn.measureText(D).width),Z=E*145%U;Bn.fillStyle="#ffffff",Bn.fillText(D,-Z,152),Bn.fillText(D,U-Z,152),A.needsUpdate=!0}z(0);const X=new O(new Je(1.4,3.3,30),[Ae({color:1709360}),new Ne({map:A}),Ae({color:Te.neonPink}),Ae({color:1709360}),Ae({color:1709360}),Ae({color:1709360})]);X.position.set(8.8,1.65,-117),X.rotation.y=.07,X.castShadow=!0,Ft(X,25),e.add(X),t.addBox({id:"led-bowl-wall",x:8.8,z:-117,yMin:0,yMax:3.3,w:1.45,d:30,rotY:.07,walkableTop:!0,tag:"billboard",cameraSolid:!0});const W=new qe;W.position.set(0,0,-68),e.add(W);const G=Ae({color:16775408}),ve=Ae({color:Te.neonPurple}),Le=Ae({color:Te.neonPink}),Be=new Ne({color:new pe(5436159).multiplyScalar(1.45),toneMapped:!1}),He=new Ne({color:new pe(16771430).multiplyScalar(1.42),toneMapped:!1});for(const E of[-1,1]){const D=new O(new Je(5.4,1.8,5.4),Ae({color:2958416}));D.position.set(E*14.2,.9,0),Ft(D,25),W.add(D);const U=new O(new Je(4,13,4),G);U.position.set(E*14.2,7.3,0),U.castShadow=!0,Ft(U,25),W.add(U),t.addBox({id:`fest-plinth-${E<0?"l":"r"}`,x:E*14.2,z:-68,yMin:0,yMax:1.85,w:5.4,d:5.4,walkableTop:!0,tag:"pillar",cameraSolid:!0}),t.addBox({id:`fest-col-${E<0?"l":"r"}`,x:E*14.2,z:-68,yMin:1.8,yMax:14.8,w:4.1,d:4.1,tag:"pillar",cameraSolid:!0});const Z=new O(new Je(.45,9.8,.2),Be);Z.position.set(E*14.2,7.2,2.04),W.add(Z);const xe=new O(new Je(4.7,1.4,4.7),E<0?ve:Le);xe.position.set(E*14.2,11,0),Ft(xe,25),W.add(xe);const de=w({length:3.3,width:3.1,racemeCount:4,isWisteria:!0,phase:E*1.2});de.position.set(E*14.2,10.65,2.38),W.add(de);const oe=new O(new Gn(2.7,5.4,4),ve);oe.position.set(E*14.2,16.4,0),oe.rotation.y=Math.PI/4,oe.rotation.z=-E*.16,Ut(oe,.05),W.add(oe);const je=new O(new Gn(1.5,3.2,4),Le);je.position.set(E*14,15.9,1.2),je.rotation.y=Math.PI/4,je.rotation.z=-E*.16,W.add(je)}const nt=new O(new Je(33.5,2,2.8),ve);nt.position.set(0,13.8,0),nt.castShadow=!0,Ft(nt,25),W.add(nt);const st=new O(new Je(28.5,.85,1.8),Le);st.position.set(0,11.4,0),Ft(st,25),W.add(st);for(const E of[-9.4,9.4]){const D=w({length:2.35,width:4.4,racemeCount:4,isWisteria:E<0,phase:E*.4});D.position.set(E,11.15,1.05),W.add(D)}const Ke=[],wt=new Ne({color:new pe(16763238).multiplyScalar(1.38),toneMapped:!1});for(let E=-3;E<=3;E++){if(E===0)continue;const D=new qe;D.position.set(E*3.6,11,.6);const U=new O(new Pt(.04,.04,1.2,4),Ae({color:Te.inkDark}));U.position.y=-.6,D.add(U);const Z=new O(new mn(.68,12,10),wt);Z.scale.set(.85,1.25,.85),Z.position.y=-1.7,Ut(Z,.12),D.add(Z),D.userData.phase=E*.7,W.add(D),Ke.push(D)}const bt=new qe;bt.position.set(0,13.8,2);const Zt=new O(new _n(2.4,0),He);Zt.scale.set(.42,1.5,.35),Ut(Zt,.09);const Xt=new O(new _n(2.4,0),He);Xt.scale.set(1.5,.42,.35),Ut(Xt,.09),bt.add(Zt,Xt),W.add(bt);const Rt=[{file:"./assets/posters/claude.jpg",title:"CLAUDE",tag:"STAR CREW · 01",color:"#ff7a45",x:-16.6,z:-29,rotY:.42},{file:"./assets/posters/deepseek.jpg",title:"DEEPSEEK",tag:"STAR CREW · 02",color:"#4568ff",x:-16.6,z:-88,rotY:.34},{file:"./assets/posters/chatgpt.jpg",title:"CHATGPT",tag:"STAR CREW · 03",color:"#8858ff",x:16.2,z:-54.5,rotY:-.45},{file:"./assets/posters/grok.jpg",title:"GROK",tag:"STAR CREW · 04",color:"#ff5ca8",x:-16.5,z:-130,rotY:.38},{file:"./assets/posters/gemini.jpg",title:"GEMINI",tag:"STAR CREW · 05",color:"#ffdf3b",x:16.2,z:-145.5,rotY:-.46}];for(const E of Rt){const D=new qe,U=new O(new Je(5.6,7.2,.45),Ae({color:1709360}));U.position.y=4.2,U.castShadow=!0,Ft(U,25),D.add(U);const Z=new O(new Pt(.22,.28,2.4,8),Ae({color:3879008}));Z.position.y=1,D.add(Z);const xe=document.createElement("canvas");xe.width=512,xe.height=660;const de=xe.getContext("2d"),oe=new pn(xe);oe.colorSpace=vt;const je=rt=>{if(de.fillStyle=E.color,de.fillRect(0,0,512,660),de.fillStyle="#ffffff",de.fillRect(18,18,476,520),rt){const Xe=rt.width/rt.height,mt=460,zt=500;let It=rt.width,Ct=rt.height,Dt=0,at=0;Xe>mt/zt?(It=rt.height*(mt/zt),Dt=(rt.width-It)/2):(Ct=rt.width/(mt/zt),at=(rt.height-Ct)/3),de.drawImage(rt,Dt,at,It,Ct,26,28,mt,zt)}de.fillStyle="#1a1530",de.fillRect(18,544,476,98),de.fillStyle="#ffffff",de.font="900 40px Inter, sans-serif",de.fillText(E.title,34,592),de.fillStyle=E.color==="#ffdf3b"?"#ffdf3b":"#9be8ff",de.font="800 22px Inter, sans-serif",de.fillText(`✦ ${E.tag}`,34,626),oe.needsUpdate=!0};je(null);const We=new Image;We.crossOrigin="anonymous",We.onload=()=>je(We),We.src=E.file;const et=new O(new rn(5.2,6.7),new Ne({map:oe}));et.position.set(0,4.2,.25),D.add(et),D.position.set(E.x,0,E.z),D.rotation.y=E.rotY,e.add(D),t.addCylinder({id:`poster-pole-${E.title}`,x:E.x,z:E.z,yMin:0,yMax:1.4,radius:.34,tag:"pillar"}),t.addBox({id:`poster-board-${E.title}`,x:E.x,z:E.z,yMin:.6,yMax:7.8,w:5.65,d:.55,rotY:E.rotY,tag:"poster",cameraSolid:!0})}const Ye=[],an=new Ne({color:new pe(16771164).multiplyScalar(1.42),toneMapped:!1}),Lt=new Ne({color:new pe(16768827).multiplyScalar(1.2),transparent:!0,opacity:.42,side:Bt,toneMapped:!1});for(let E=0;E<Fi.length;E++){const[D,U,Z]=Fi[E],xe=new qe,de=new O(new _n(.68,0),an);de.scale.set(.45,1.3,.45),Ut(de,.14);const oe=new O(new _n(.68,0),an);oe.scale.set(1.3,.45,.45),Ut(oe,.14);const je=new O(new $i(.85,1.02,16),Lt);xe.add(de,oe,je),xe.position.set(D,U,Z),e.add(xe),Ye.push({mesh:xe,baseY:U,pos:new P(D,U,Z),collected:!1,phase:E*.55})}const wn=[],ki=Ae({color:7293770}),bn=Ae({color:16754901}),as=Ae({color:16765674}),Vt=[[14.2,-14],[15.5,-38],[-18.8,-41.5],[15.2,-77.5],[-17.2,-104],[16,-124],[-16.6,-148],[15.6,-166.5],[-12.5,-172],[12.5,-176]];for(let E=0;E<Vt.length;E++){const[D,U]=Vt[E],Z=new qe,xe=new O(new Pt(.38,.58,5.2,7),ki);xe.position.y=2.6,xe.castShadow=!0,Ut(xe,.06),Z.add(xe);const de=new qe;de.position.y=5.6;const oe=[[0,.6,0,2.6],[-1.9,-.1,.6,1.9],[1.9,0,-.5,2],[.4,1.9,.4,1.8],[-.9,1.4,-1.1,1.7]];for(let je=0;je<oe.length;je++){const[We,et,rt,Xe]=oe[je],mt=new O(new ar(Xe,1),je%2===0?bn:as);mt.position.set(We,et,rt),mt.castShadow=!0,Ut(mt,.045,7353444),de.add(mt)}Z.add(de),Z.position.set(D,0,U),Z.rotation.y=E*1.2,e.add(Z),wn.push(de),t.addCylinder({id:`sakura-${E}`,x:D,z:U,yMin:0,yMax:5.2,radius:.62,tag:"tree"})}const Ln=new rn(.32,.2),In=new Ne({color:16757722,side:Bt}),gn=new Ne({color:new pe(16773258).multiplyScalar(1.4),toneMapped:!1}),xn=[];for(let E=0;E<80;E++){const D=E%3===0,U=new O(D?new _n(.14,0):Ln,D?gn:In);U.position.set((Math.random()-.5)*36,1.2+Math.random()*14,-Math.random()*185),U.userData={speed:D?-.45:1.1+Math.random()*1.4,phase:Math.random()*Math.PI*2,isMote:D},e.add(U),xn.push(U)}const Ps=[Te.neonPink,Te.neonYellow,Te.neonCyan,Te.neonPurple,Te.mintGreen];for(const E of[-20,-48,-94,-135,-162]){const D=new oo(new P(-16,10.6,E),new P(0,8.4,E-1.5),new P(16,10.6,E));e.add(new O(new ts(D,16,.05,5,!1),Ae({color:Te.inkDark})));for(let U=1;U<12;U++){const Z=D.getPoint(U/12),xe=new O(new Gn(.45,.95,3),Ae({color:Ps[U%Ps.length]}));xe.position.set(Z.x,Z.y-.48,Z.z),xe.rotation.x=Math.PI,e.add(xe)}}const Qn=new O(new $i(10,13.8,40),new Ne({color:Te.neonPurple,side:Bt}));Qn.rotation.x=-Math.PI/2,Qn.position.set(0,.04,pt.globePos.z),e.add(Qn);const Lr=.72;function hd(E,D,U=1/0){let Z={y:pt.plazaY,slopeZ:0,surface:"plaza",boost:!1};if(D>=pt.dropOffZ&&D<=9.2&&Math.abs(E)<=6.6&&U>=pt.deckHeight-Lr&&(Z={y:pt.deckHeight,slopeZ:0,surface:"deck",boost:!1}),E>=St&&E<=Ee+.3)for(let de=0;de<Pe.length;de++){const oe=Math.abs(D-Pe[de]);if(oe<=Ie){const je=oe<=ce?1:1-(oe-ce)/(Ie-ce),We=Ve.clamp((E-St)/(F-St),0,1),rt=(E>=F?ne:ne*Math.pow(We,2.05))*je;if(U>=rt-Lr&&rt>=Z.y){const Xe=rt>1.15&&je>.65;Z={y:rt,slopeZ:Xe?-.58:-.18*We,surface:Xe?"quarterpipe":"slope",boost:Xe}}}}for(const de of Nu){const oe=Math.min(de.zStart,de.zEnd),je=Math.max(de.zStart,de.zEnd);if(E>=de.xMin&&E<=de.xMax&&D>=oe&&D<=je){const We=(D-de.zStart)/(de.zEnd-de.zStart),et=Ve.lerp(de.yStart,de.yEnd,Ve.clamp(We,0,1));if(U>=et-Lr&&et>=Z.y){const rt=(de.yEnd-de.yStart)/(de.zEnd-de.zStart);Z={y:et,slopeZ:rt,surface:de.kind,boost:de.kind==="boost"||de.kind==="kicker"}}}}const xe=t.getWalkableTopHeight(E,D,U,Lr,.35);return xe&&xe.y>Z.y&&(Z={y:xe.y,slopeZ:0,surface:xe.surface||"box-top",boost:!1}),Z}function ud(E,D=.58,U=2.25,Z=Lr){return t.resolveHorizontal(E,D,U,Z,3)}function fd(E,D=.55){return t.resolveCameraPosition(E,D)}function dd(E,D,U){for(const Z of Du){const xe=Math.min(Z.start.z,Z.end.z),de=Math.max(Z.start.z,Z.end.z);if(U>=xe-.8&&U<=de+.8){const oe=Ve.clamp((U-Z.start.z)/(Z.end.z-Z.start.z),0,1),je=Ve.lerp(Z.start.x,Z.end.x,oe),We=Ve.lerp(Z.start.y,Z.end.y,oe);if(Math.abs(E-je)<1.55&&D-We>=-.85&&D-We<=1.45)return{rail:Z,rx:je,ry:We,t:oe}}}return null}function pd(E){if(!E)return null;for(const D of nn)if(D.cooldown<=0&&Math.abs(E.x-D.x)<=D.halfSpan&&Math.abs(E.z-D.z)<=2.2&&E.y>=-.5&&E.y<=7.2)return D.cooldown=3,D.pulseTimer=.65,D.pulseRing.visible=!0,D.pulseRing.scale.setScalar(.5),D.pulseMat.opacity=.95,{id:D.id,pos:new P(D.x,2.2,D.z),title:D.title};return null}function nh(){for(const E of nn)E.cooldown=0,E.pulseTimer=0,E.pulseRing.visible=!1,E.pulseMat.opacity=0}function md(E){for(const D of Ye)if(!D.collected&&E.distanceTo(D.mesh.position)<2.35)return D.collected=!0,D.mesh.visible=!1,D.mesh.position.clone();return null}function gd(){for(const E of Ye)E.collected=!1,E.mesh.visible=!0;nh()}let ih=-1;return{root:e,getGroundInfo:hd,resolveCollisions:ud,resolveCameraPos:fd,getColliderCount:()=>t.getCount(),findNearbyRail:dd,collectNearbyStar:md,resetStars:gd,checkBoostGate:pd,resetBoostGates:nh,setRunStats(E,D){zi=E,vi=D},setDashboardFade(E){e.visible=E<.52},update(E,D){if(bt.rotation.z=D*1.15,Y&&(Y.rotation.z=-D*1.5),S){const U=1+Math.sin(D*5.2)*.14;S.scale.setScalar(U)}for(const U of ie){const Z=(D*.65+U.userData.phase)%1;U.scale.setScalar(.8+Z*4.4),U.material.opacity=(1-Z)*.58}for(let U=0;U<nn.length;U++){const Z=nn[U];Z.cooldown>0&&(Z.cooldown=Math.max(0,Z.cooldown-E)),Z.crownStar.rotation.z=D*1.8+U;const xe=1+Math.sin(D*4.8+U*1.3)*.022;Z.innerCyanRing.scale.set(xe,xe,1),Z.innerGoldRing.scale.set(2-xe,2-xe,1),Z.veilMat.opacity=.16+Math.sin(D*3.8+U)*.06;for(const de of Z.chevrons){const oe=1+Math.max(0,Math.sin(D*6.5-de.phase))*.28;de.mesh.scale.y=de.baseScaleY*oe}if(Z.pulseTimer>0){Z.pulseTimer=Math.max(0,Z.pulseTimer-E);const de=1-Z.pulseTimer/.65;Z.pulseRing.scale.setScalar(.55+de*3.9),Z.pulseMat.opacity=(1-de)*.92;const oe=1+Math.sin(de*Math.PI)*.065;Z.group.scale.set(oe,oe,1),Z.pulseTimer<=0&&(Z.pulseRing.visible=!1,Z.group.scale.set(1,1,1))}}for(const U of L)U.rotation.z=Math.sin(D*1.7+U.userData.phase)*.045;for(const U of re)U.value=D;for(const U of fe)U.pivot.rotation.y=Math.sin(D*3.1+U.phase)*.14;for(const U of Ke)U.rotation.z=Math.sin(D*2.1+U.userData.phase)*.12;for(let U=0;U<wn.length;U++)wn[U].rotation.z=Math.sin(D*1.3+U)*.04;for(const U of Ye)U.collected||(U.mesh.rotation.y=D*2.6+U.phase,U.mesh.position.y=U.baseY+Math.sin(D*3+U.phase)*.28);for(const U of xn)U.position.y-=E*U.userData.speed,U.position.x+=Math.sin(D*1.6+U.userData.phase)*E*(U.userData.isMote?.5:1.4),U.rotation.x+=E*2.2,U.rotation.y+=E*1.7,U.position.y<.2&&(U.position.y=14+Math.random()*4),U.position.y>16&&(U.position.y=1.2);D-ih>.16&&(ih=D,go(),z(D))}}}function gy(s){const e=new qe;e.position.set(pt.globePos.x,pt.globePos.y,pt.globePos.z),s.add(e);const t=pt.globeRadius,n=document.createElement("canvas");n.width=2048,n.height=1024;const i=n.getContext("2d"),r=new pn(n);r.colorSpace=vt,r.wrapS=cn,r.anisotropy=8;function o(){const S=i.createLinearGradient(0,0,0,1024);S.addColorStop(0,"#302585"),S.addColorStop(.48,"#5b48e6"),S.addColorStop(.82,"#a464f5"),S.addColorStop(1,"#ff7bc4"),i.fillStyle=S,i.fillRect(0,0,2048,1024),i.strokeStyle="rgba(255, 255, 255, 0.16)",i.lineWidth=3;for(let Q=128;Q<1024;Q+=128)i.beginPath(),i.moveTo(0,Q),i.lineTo(2048,Q),i.stroke();for(let Q=0;Q<2048;Q+=128)i.beginPath(),i.moveTo(Q,0),i.lineTo(Q,1024),i.stroke();const ie=[{pts:[[260,270],[450,240],[540,390],[420,490],[250,420]],col:"#46e0a0"},{pts:[[760,300],[980,275],[1060,440],[920,565],[750,490]],col:"#ff8a7a"},{pts:[[1240,250],[1500,280],[1550,450],[1360,530],[1200,405]],col:"#58c0ff"},{pts:[[1660,470],[1880,455],[1930,630],[1760,690],[1610,600]],col:"#ffdf3b"},{pts:[[550,620],[740,585],[810,725],[640,770],[510,700]],col:"#ff7bc4"}];for(const Q of ie){i.fillStyle=Q.col,i.beginPath(),i.moveTo(Q.pts[0][0],Q.pts[0][1]);for(let ee=1;ee<Q.pts.length;ee++)i.lineTo(Q.pts[ee][0],Q.pts[ee][1]);i.closePath(),i.fill(),i.strokeStyle="#1a1530",i.lineWidth=8,i.stroke()}const K=(Q,ee,$,ge)=>{i.fillStyle=ge,i.beginPath(),i.moveTo(Q,ee-$),i.lineTo(Q+$*.28,ee-$*.28),i.lineTo(Q+$,ee),i.lineTo(Q+$*.28,ee+$*.28),i.lineTo(Q,ee+$),i.lineTo(Q-$*.28,ee+$*.28),i.lineTo(Q-$,ee),i.lineTo(Q-$*.28,ee-$*.28),i.closePath(),i.fill()};for(let Q=0;Q<48;Q++){const ee=(Q*197+80)%2e3,$=90+Q*131%840;K(ee,$,10+Q%3*8,Q%2===0?"#fff6b3":"#ffffff")}r.needsUpdate=!0}o();const a=new mn(t,48,36),l=new O(a,Wt({color:16777215,map:r,emissive:3481720,emissiveIntensity:.28}));e.add(l);const c={uTime:{value:0},uDashBlend:{value:0}},h=new tn({uniforms:c,transparent:!0,depthWrite:!1,blending:ha,side:$n,toneMapped:!1,vertexShader:`
      varying vec3 vNormalW;
      varying vec3 vViewDir;
      varying vec3 vLocalDir;
      void main() {
        vLocalDir = normalize(position);
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vNormalW = normalize(mat3(modelMatrix) * normal);
        vViewDir = normalize(cameraPosition - wp.xyz);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uDashBlend;
      varying vec3 vNormalW;
      varying vec3 vViewDir;
      varying vec3 vLocalDir;
      void main() {
        float ndv = clamp(dot(normalize(vNormalW), normalize(vViewDir)), 0.0, 1.0);
        float rim = pow(1.0 - ndv, 2.75);
        float crispBand = smoothstep(0.55, 0.92, 1.0 - ndv);
        float pulse = 0.92 + 0.08 * sin(uTime * 2.2 + vLocalDir.y * 4.0);
        vec3 cyanTop = vec3(0.32, 0.94, 1.0);
        vec3 sakuraBot = vec3(1.0, 0.48, 0.86);
        vec3 col = mix(sakuraBot, cyanTop, smoothstep(-0.65, 0.65, vLocalDir.y));
        float intensity = (rim * 0.62 + crispBand * 0.34) * pulse * mix(1.18, 0.95, uDashBlend);
        gl_FragColor = vec4(col * intensity, clamp(rim * 0.88, 0.0, 1.0));
      }
    `}),u=new O(a,h);u.scale.setScalar(1.012),u.renderOrder=2,e.add(u);const f=new O(a,new Ne({color:Te.inkDark,side:on}));f.scale.setScalar(1.028),e.add(f);const d=new tn({uniforms:c,transparent:!0,depthWrite:!1,side:on,toneMapped:!1,vertexShader:`
      varying vec3 vNormalW;
      varying vec3 vViewDir;
      varying vec3 vLocalDir;
      void main() {
        vLocalDir = normalize(position);
        vec4 wp = modelMatrix * vec4(position, 1.0);
        // BackSide normal points outward from sphere center; view vector points toward camera
        vNormalW = normalize(mat3(modelMatrix) * normal);
        vViewDir = normalize(cameraPosition - wp.xyz);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uDashBlend;
      varying vec3 vNormalW;
      varying vec3 vViewDir;
      varying vec3 vLocalDir;
      void main() {
        // On BackSide sphere shell (r = 1.155*R), planet ink limb (1.028*R) sits at cos(theta) = 0.456
        float facing = clamp(dot(-normalize(vNormalW), normalize(vViewDir)), 0.0, 1.0);
        float limbT = clamp(facing / 0.456, 0.0, 1.0);
        float halo = pow(limbT, 1.45) * smoothstep(0.0, 0.18, limbT);
        float crispInnerBand = smoothstep(0.58, 0.96, limbT) * 0.28;
        float breathe = 0.92 + 0.08 * sin(uTime * 1.9 - vLocalDir.x * 3.0);

        vec3 skyAura = mix(vec3(0.62, 0.46, 1.0), vec3(0.28, 0.92, 1.0), smoothstep(-0.55, 0.65, vLocalDir.y));
        // Rich twilight-violet to electric-cyan aura in dashboard so it pops vividly against #fbf8f1 warm cream!
        vec3 dashAura = mix(vec3(0.45, 0.28, 0.96), vec3(0.06, 0.76, 0.95), smoothstep(-0.55, 0.65, vLocalDir.y));
        vec3 col = mix(skyAura, dashAura, uDashBlend);
        float alpha = clamp((halo * mix(0.58, 0.64, uDashBlend) + crispInnerBand) * breathe, 0.0, 0.80);
        gl_FragColor = vec4(col, alpha);
      }
    `}),g=new O(a,d);g.scale.setScalar(1.155),g.renderOrder=3,e.add(g);const x=new qe;e.add(x);const m=new mn(1,14,12),p=new Sa(1,14),b=Wt({color:16777215,emissive:16776438,emissiveIntensity:.36,halftone:!1,rim:!1}),v=Wt({color:15397631,emissive:14214911,emissiveIntensity:.28,halftone:!1,rim:!1}),_=Wt({color:11585279,emissive:7309032,emissiveIntensity:.2,halftone:!1,rim:!1}),I=new Ne({color:1577284,transparent:!0,opacity:.3,depthWrite:!1}),L=[{lat:.56,lon:.2,alt:1.155,scale:1.38,drift:.16,bobPhase:0},{lat:-.48,lon:1.1,alt:1.165,scale:1.28,drift:.2,bobPhase:1.1},{lat:.38,lon:2,alt:1.145,scale:1.22,drift:.14,bobPhase:2.3},{lat:-.6,lon:2.9,alt:1.175,scale:1.34,drift:.18,bobPhase:3.4},{lat:.64,lon:3.8,alt:1.15,scale:1.44,drift:.22,bobPhase:4.2},{lat:-.4,lon:4.7,alt:1.17,scale:1.25,drift:.15,bobPhase:5.1},{lat:.46,lon:5.6,alt:1.16,scale:1.32,drift:.19,bobPhase:5.9}],w=[];for(let S=0;S<L.length;S++){const ie=L[S],K=new qe,Q=new O(m,_);Q.position.set(0,-.1,0),Q.scale.set(.98,.28,.6),Kt(Q,.068),K.add(Q);const ee=[[0,.17,0,.56,.48,.48,b],[-.5,.07,.05,.42,.36,.38,v],[.52,.09,-.04,.4,.35,.37,v],[-.17,.36,-.03,.36,.32,.34,b],[.23,.3,.08,.32,.29,.31,b]];for(const[ge,R,T,k,j,fe,re]of ee){const Oe=new O(m,re);Oe.position.set(ge,R,T),Oe.scale.set(k,j,fe),Kt(Oe,.075),K.add(Oe)}K.scale.setScalar(ie.scale),x.add(K);const $=new O(p,I);$.scale.set(.88*ie.scale,.52*ie.scale,1),$.renderOrder=1,x.add($),w.push({...ie,cluster:K,groundShadow:$})}const C=new P,M=new P,y=new P,N=new lt;function B(S){for(const ie of w){const K=ie.lon+S*ie.drift,Q=ie.lat+Math.sin(S*.9+ie.bobPhase)*.035,ee=t*(ie.alt+Math.sin(S*1.4+ie.bobPhase)*.01),$=Math.cos(Q);C.set($*Math.cos(K),Math.sin(Q),$*Math.sin(K)).normalize(),M.set(-Math.sin(K),0,Math.cos(K)).normalize(),y.crossVectors(M,C).normalize(),M.crossVectors(C,y).normalize(),N.makeBasis(M,C,y),ie.cluster.quaternion.setFromRotationMatrix(N),ie.cluster.scale.setScalar(ie.scale),ie.cluster.position.copy(C).multiplyScalar(ee),N.makeBasis(M,y,C),ie.groundShadow.quaternion.setFromRotationMatrix(N),ie.groundShadow.position.copy(C).multiplyScalar(t*1.015)}}const H=(S,ie,K,Q)=>{const ee=document.createElement("canvas");ee.width=4096,ee.height=128;const $=ee.getContext("2d");$.fillStyle=S,$.fillRect(0,0,4096,128),$.fillStyle=ie,$.fillRect(0,0,4096,11),$.fillRect(0,117,4096,11),$.fillStyle=K,$.font="900 46px Inter, sans-serif",$.textAlign="center",$.textBaseline="middle";const ge=Math.ceil($.measureText(Q).width)+56,R=Math.max(4,Math.floor(4096/ge)),T=4096/R;for(let j=0;j<R;j++)$.fillText(Q,(j+.5)*T,66);const k=new pn(ee);return k.colorSpace=vt,k.wrapS=cn,k.anisotropy=8,k},q=(S,ie,K,Q)=>{const ee=document.createElement("canvas");ee.width=1024,ee.height=128;const $=ee.getContext("2d");$.fillStyle=S,$.fillRect(0,0,1024,128),$.fillStyle=ie,$.fillRect(0,0,1024,11),$.fillRect(0,117,1024,11),$.fillStyle=K;for(let R=24;R<1024;R+=128){$.fillRect(R,56,52,16),$.fillStyle=Q;const T=R+90,k=64,j=18;$.beginPath(),$.moveTo(T,k-j),$.lineTo(T+j*.3,k-j*.3),$.lineTo(T+j,k),$.lineTo(T+j*.3,k+j*.3),$.lineTo(T,k+j),$.lineTo(T-j*.3,k+j*.3),$.lineTo(T-j,k),$.lineTo(T-j*.3,k-j*.3),$.closePath(),$.fill(),$.fillStyle=K}const ge=new pn(ee);return ge.colorSpace=vt,ge.wrapS=cn,ge.anisotropy=4,ge},se=(S,ie,K,Q,ee,$)=>{const ge=new qe,R=new O(new Pt(S,S,ie,64,1,!0),new Ne({map:K,side:$n})),T=new O(new Pt(S*.996,S*.996,ie,64,1,!0),new Ne({map:Q,side:on}));return ge.add(R,T),ge.rotation.set(ee,0,$),ge},J=se(t*1.36,1.3,H("#ffdf3b","#1a1530","#1a1530","✦ STAR-CAT SKATEPARK ★ SKYLINE RUN"),q("#e5c229","#1a1530","rgba(26, 21, 48, 0.42)","#1a1530"),.28,-.24);e.add(J);const le=se(t*1.54,1,H("#1a1530","#20e0d0","#ffffff","★ RIDE THE STARS ✦ CEL-SHADED PARK"),q("#241c44","#20e0d0","rgba(32, 224, 208, 0.48)","#ffdf3b"),-.26,.22);e.add(le);const te=new qe;e.add(te);const we=[Te.neonPink,Te.neonCyan,Te.neonYellow,Te.mintGreen,Te.neonOrange],be=[[[.4,2.2],[.6,-1.8]],[[.1,1.6],[.5,-1.1]],[[.75,.1],[.35,2.4]],[[-.5,2.5],[.1,1.7]],[[.55,-1.9],[.75,.1]]],Re=(S,ie,K)=>new P(K*Math.cos(S)*Math.cos(ie),K*Math.sin(S),K*Math.cos(S)*Math.sin(ie)),$e=[];for(let S=0;S<be.length;S++){const[[ie,K],[Q,ee]]=be[S],$=Re(ie,K,t*1.01),ge=Re(Q,ee,t*1.01),R=$.clone().add(ge).multiplyScalar(.5).normalize().multiplyScalar(t*1.3),T=new oo($,R,ge),k=we[S%we.length];te.add(new O(new ts(T,32,.11,6,!1),new Ne({color:k})));const j=new O(new _n(.45,0),new Ne({color:new pe(16777215).multiplyScalar(1.45),toneMapped:!1}));Kt(j,.2,k),te.add(j),$e.push({curve:T,pulse:j,phase:S*.22,speed:.36+S%3*.1})}const ut=new qe,ae=new Ne({color:new pe(16771430).multiplyScalar(1.4),toneMapped:!1}),Se=new O(new _n(1.1,0),ae);Se.scale.set(.42,1.45,.42),Kt(Se,.12);const Ue=new O(new _n(1.1,0),ae);Ue.scale.set(1.45,.42,.42),Kt(Ue,.12);const ye=new O(new Qi(1.65,.08,8,24),new Ne({color:new pe(5436159).multiplyScalar(1.35),toneMapped:!1}));ye.rotation.x=Math.PI/2.6,ut.add(Se,Ue,ye),e.add(ut);const ze=new qe;ze.rotation.set(.32,0,-.18);const Ze=new _n(.18,0),he=new Ne({color:new pe(16771174).multiplyScalar(1.4),toneMapped:!1}),ue=new Ne({color:new pe(7141119).multiplyScalar(1.38),toneMapped:!1});for(let S=0;S<44;S++){const ie=S/44*Math.PI*2,K=t*(1.58+S%5*.08),Q=new O(Ze,S%2===0?he:ue);Q.position.set(Math.cos(ie)*K,(S%7-3)*.52,Math.sin(ie)*K),Q.scale.setScalar(.65+S%3*.4),ze.add(Q)}e.add(ze),B(0);let V=0,Y=0;return{root:e,globeMesh:l,setLiveMetrics(){},addDragSpin(S,ie){V+=S*.011,Y=Ve.clamp(Y+ie*.008,-.45,.45)},setDashboardTransition(S){e.rotation.z=Ve.lerp(.08,.12,S),c.uDashBlend.value=S},update(S,ie,K=0){c.uTime.value=ie,c.uDashBlend.value=K,l.rotation.y+=S*.28+V,l.rotation.x=Ve.clamp(l.rotation.x+Y,-.55,.55),V*=Math.pow(.08,S),Y*=Math.pow(.08,S),K<.2&&(l.rotation.x=Ve.lerp(l.rotation.x,0,Math.min(1,S*4))),te.rotation.y=l.rotation.y,te.rotation.x=l.rotation.x,x.rotation.y=l.rotation.y,x.rotation.x=l.rotation.x,B(ie),J.rotation.y-=S*.4-V*.4,le.rotation.y+=S*.32+V*.3,ze.rotation.y+=S*.22;const Q=Math.sin(ie*1.5)*.48*(1-K);e.position.y=pt.globePos.y+Q,ut.position.set(Math.cos(ie*.85)*(t*1.72),Math.sin(ie*1.2)*3.8,Math.sin(ie*.85)*(t*1.72)),ut.rotation.y+=S*3,ut.rotation.z+=S*2;for(const ee of $e){const $=(ie*ee.speed+ee.phase)%1;ee.pulse.position.copy(ee.curve.getPoint($)),ee.pulse.rotation.y+=S*5}}}}class xy extends wr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Sy(t)}),this.register(function(t){return new Ty(t)}),this.register(function(t){return new Iy(t)}),this.register(function(t){return new Dy(t)}),this.register(function(t){return new Ny(t)}),this.register(function(t){return new by(t)}),this.register(function(t){return new Ey(t)}),this.register(function(t){return new Ay(t)}),this.register(function(t){return new Ry(t)}),this.register(function(t){return new My(t)}),this.register(function(t){return new Cy(t)}),this.register(function(t){return new wy(t)}),this.register(function(t){return new Ly(t)}),this.register(function(t){return new Py(t)}),this.register(function(t){return new vy(t)}),this.register(function(t){return new Uy(t)}),this.register(function(t){return new Fy(t)})}load(e,t,n,i){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const c=$r.extractUrlBase(e);o=$r.resolveURL(c,this.path)}else o=$r.extractUrlBase(e);this.manager.itemStart(e);const a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Xf(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===id){try{o[_t.KHR_BINARY_GLTF]=new Oy(e)}catch(u){i&&i(u);return}r=JSON.parse(o[_t.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new Zy(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case _t.KHR_MATERIALS_UNLIT:o[u]=new yy;break;case _t.KHR_DRACO_MESH_COMPRESSION:o[u]=new By(r,this.dracoLoader);break;case _t.KHR_TEXTURE_TRANSFORM:o[u]=new zy;break;case _t.KHR_MESH_QUANTIZATION:o[u]=new ky;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function _y(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}const _t={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class vy{constructor(e){this.parser=e,this.name=_t.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const h=new pe(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Pn);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new qf(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Jm(h),c.distance=u;break;case"spot":c=new Zm(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Ci(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}}class yy{constructor(){this.name=_t.KHR_MATERIALS_UNLIT}getMaterialType(){return Ne}extendParams(e,t,n){const i=[];e.color=new pe(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Pn),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,vt))}return Promise.all(i)}}class My{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class Sy{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new me(a,a)}return Promise.all(r)}}class Ty{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gi}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class wy{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class by{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new pe(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Pn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,vt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class Ey{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class Ay{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new pe().setRGB(a[0],a[1],a[2],Pn),Promise.all(r)}}class Ry{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gi}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class Cy{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new pe().setRGB(a[0],a[1],a[2],Pn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,vt)),Promise.all(r)}}class Py{constructor(e){this.parser=e,this.name=_t.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}}class Ly{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class Iy{constructor(e){this.parser=e,this.name=_t.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class Dy{constructor(e){this.parser=e,this.name=_t.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class Ny{constructor(e){this.parser=e,this.name=_t.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class Uy{constructor(e){this.name=_t.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){const d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,i.mode,i.filter),d})})}else return null}}class Fy{constructor(e){this.name=_t.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==Yn.TRIANGLES&&c.mode!==Yn.TRIANGLE_STRIP&&c.mode!==Yn.TRIANGLE_FAN&&c.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],l={};for(const c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(const g of u){const x=new lt,m=new P,p=new is,b=new P(1,1,1),v=new Kp(g.geometry,g.material,f);for(let _=0;_<f;_++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,_),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,_),l.SCALE&&b.fromBufferAttribute(l.SCALE,_),v.setMatrixAt(_,x.compose(m,p,b));for(const _ in l)if(_==="_COLOR_0"){const I=l[_];v.instanceColor=new fc(I.array,I.itemSize,I.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&g.geometry.setAttribute(_,l[_]);jt.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),d.push(v)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}}const id="glTF",Wr=12,zu={JSON:1313821514,BIN:5130562};class Oy{constructor(e){this.name=_t.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Wr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==id)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Wr,r=new DataView(e,Wr);let o=0;for(;o<i;){const a=r.getUint32(o,!0);o+=4;const l=r.getUint32(o,!0);if(o+=4,l===zu.JSON){const c=new Uint8Array(e,Wr+o,a);this.content=n.decode(c)}else if(l===zu.BIN){const c=Wr+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class By{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=_t.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(const h in o){const u=yc[h]||h.toLowerCase();a[u]=o[h]}for(const h in e.attributes){const u=yc[h]||h.toLowerCase();if(o[h]!==void 0){const f=n.accessors[e.attributes[h]],d=lr[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(d){for(const g in d.attributes){const x=d.attributes[g],m=l[g];m!==void 0&&(x.normalized=m)}u(d)},a,c,Pn,f)})})}}class zy{constructor(){this.name=_t.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class ky{constructor(){this.name=_t.KHR_MESH_QUANTIZATION}}class sd extends fo{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-t,u=(n-t)/h,f=u*u,d=f*u,g=e*c,x=g-c,m=-2*d+3*f,p=d-f,b=1-m,v=p-f+u;for(let _=0;_!==a;_++){const I=o[x+_+a],L=o[x+_+l]*h,w=o[g+_+a],C=o[g+_]*h;r[_]=b*I+v*L+m*w+p*C}return r}}const Gy=new is;class Hy extends sd{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return Gy.fromArray(r).normalize().toArray(r),r}}const Yn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},lr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},ku={9728:vn,9729:Vn,9984:af,9985:ta,9986:Xr,9987:Li},Gu={33071:Ji,33648:ua,10497:cn},Tl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},yc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ki={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Vy={CUBICSPLINE:void 0,LINEAR:no,STEP:to},wl={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Wy(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new qc({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:$n})),s.DefaultMaterial}function gs(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ci(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Xy(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,h=e.length;c<h;c++){const u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){const u=e[c];if(n){const f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(f)}if(i){const f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(f)}if(r){const f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],f=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function qy(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Yy(s){let e;const t=s.extensions&&s.extensions[_t.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+bl(t.attributes):e=s.indices+":"+bl(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+bl(s.targets[n]);return e}function bl(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Mc(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Ky(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const jy=new lt;class Zy{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new _y,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new Ym(this.options.manager):this.textureLoader=new e0(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Xf(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return gs(r,a,i),Ci(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(o,a)=>{const l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(const[c,h]of o.children.entries())r(h,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[_t.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,o){n.load($r.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const o=Tl[i.type],a=lr[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new yn(c,o,l))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],l=Tl[i.type],c=lr[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0;let x,m;if(d&&d!==u){const p=Math.floor(f/d),b="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let v=t.cache.get(b);v||(x=new c(a,p*d,i.count*d/h),v=new Cf(x,d/h),t.cache.add(b,v)),m=new ro(v,l,f%d/h,g)}else a===null?x=new c(i.count*l):x=new c(a,f,i.count*l),m=new yn(x,l,g);if(i.sparse!==void 0){const p=Tl.SCALAR,b=lr[i.sparse.indices.componentType],v=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,I=new b(o[1],v,i.sparse.count*p),L=new c(o[2],_,i.sparse.count*l);a!==null&&(m=new yn(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let w=0,C=I.length;w<C;w++){const M=I[w];if(m.setX(M,L[w*l]),l>=2&&m.setY(M,L[w*l+1]),l>=3&&m.setZ(M,L[w*l+2]),l>=4&&m.setW(M,L[w*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const f=(r.samplers||{})[o.sampler]||{};return h.magFilter=ku[f.magFilter]||Vn,h.minFilter=ku[f.minFilter]||Li,h.wrapS=Gu[f.wrapS]||cn,h.wrapT=Gu[f.wrapT]||cn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==vn&&h.minFilter!==Vn,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const o=i.images[e],a=self.URL||self.webkitURL;let l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;const f=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(x){const m=new hn(x);m.needsUpdate=!0,f(m)}),t.load($r.resolveURL(u,r.path),g,void 0,d)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),Ci(u,o),u.userData.mimeType=o.mimeType||Ky(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[_t.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[_t.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=r.associations.get(o);o=r.extensions[_t.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new Nf,Zn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new Hc,Zn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return qc}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let o;const a={},l=r.extensions||{},c=[];if(l[_t.KHR_MATERIALS_UNLIT]){const u=i[_t.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{const u=r.pbrMetallicRoughness||{};if(a.color=new pe(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Pn),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,vt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Bt);const h=r.alphaMode||wl.OPAQUE;if(h===wl.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===wl.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Ne&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new me(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Ne&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Ne){const u=r.emissiveFactor;a.emissive=new pe().setRGB(u[0],u[1],u[2],Pn)}return r.emissiveTexture!==void 0&&o!==Ne&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,vt)),Promise.all(c).then(function(){const u=new o(a);return r.name&&(u.name=r.name),Ci(u,r),t.associations.set(u,{materials:e}),r.extensions&&gs(i,u,r),u})}createUniqueName(e){const t=Ht.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[_t.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Hu(l,a,t)})}const o=[];for(let a=0,l=e.length;a<l;a++){const c=e[a],h=Yy(c),u=i[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[_t.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Hu(new Qt,c,t),i[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){const h=o[l].material===void 0?Wy(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,g=h.length;d<g;d++){const x=h[d],m=o[d];let p;const b=c[d];if(m.mode===Yn.TRIANGLES||m.mode===Yn.TRIANGLE_STRIP||m.mode===Yn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new Xp(x,b):new O(x,b),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Yn.TRIANGLE_STRIP?p.geometry=Fu(p.geometry,xf):m.mode===Yn.TRIANGLE_FAN&&(p.geometry=Fu(p.geometry,hc));else if(m.mode===Yn.LINES)p=new Df(x,b);else if(m.mode===Yn.LINE_STRIP)p=new Vc(x,b);else if(m.mode===Yn.LINE_LOOP)p=new $p(x,b);else if(m.mode===Yn.POINTS)p=new Jp(x,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&qy(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Ci(p,r),m.extensions&&gs(i,p,m),t.assignFinalMaterial(p),u.push(p)}for(let d=0,g=u.length;d<g;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&gs(i,u[0],r),u[0];const f=new qe;r.extensions&&gs(i,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Cn(Ve.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Ea(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ci(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){const u=o[c];if(u){a.push(u);const f=new lt;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new kc(a,l)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){const d=i.channels[u],g=i.samplers[d.sampler],x=d.target,m=x.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,b=i.parameters!==void 0?i.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",b)),c.push(g),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const f=u[0],d=u[1],g=u[2],x=u[3],m=u[4],p=[];for(let b=0,v=f.length;b<v;b++){const _=f[b],I=d[b],L=g[b],w=x[b],C=m[b];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();const M=n._createAnimationTracks(_,I,L,w,C);if(M)for(let y=0;y<M.length;y++)p.push(M[y])}return new km(r,void 0,p)})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){const h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,jy)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new If:c.length>1?h=new qe:c.length===1?h=c[0]:h=new jt,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Ci(h,r),r.extensions&&gs(n,h,r),r.matrix!==void 0){const u=new lt;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new qe;n.name&&(r.name=i.createUniqueName(n.name)),Ci(r,n),n.extensions&&gs(t,r,n);const o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);const c=h=>{const u=new Map;for(const[f,d]of i.associations)(f instanceof Zn||f instanceof hn)&&u.set(f,d);return h.traverse(f=>{const d=i.associations.get(f);d!=null&&u.set(f,d)}),u};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){const o=[],a=e.name?e.name:e.uuid,l=[];Ki[r.path]===Ki.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(Ki[r.path]){case Ki.weights:c=xr;break;case Ki.rotation:c=_r;break;case Ki.position:case Ki.scale:c=vr;break;default:switch(n.itemSize){case 1:c=xr;break;case 2:case 3:default:c=vr;break}break}const h=i.interpolation!==void 0?Vy[i.interpolation]:no,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){const g=new c(l[f]+"."+Ki[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Mc(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof _r?Hy:sd;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function $y(s,e,t){const n=e.attributes,i=new ai;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new P(l[0],l[1],l[2]),new P(c[0],c[1],c[2])),a.normalized){const h=Mc(lr[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new P,l=new P;for(let c=0,h=r.length;c<h;c++){const u=r[c];if(u.POSITION!==void 0){const f=t.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){const x=Mc(lr[f.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;const o=new pi;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Hu(s,e,t){const n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(const o in n){const a=yc[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){const o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return At.workingColorSpace!==Pn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${At.workingColorSpace}" not supported.`),Ci(s,e),$y(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Xy(s,e.targets,t):s})}class Jy{constructor(e,t,n,i,r,o=null){this.scene=e,this.park=t,this.audio=n,this.onTrick=i,this.onShake=r,this.onHitStop=typeof o=="function"?o:o?.onHitStop||null,this.root=new qe,this.root.position.set(0,pt.deckHeight,pt.startZ),e.add(this.root),this.tiltGroup=new qe,this.root.add(this.tiltGroup),this.boardGroup=this._buildStarSkateboard(),this.tiltGroup.add(this.boardGroup),this.riderHolder=new qe,this.riderHolder.position.y=.24,this.tiltGroup.add(this.riderHolder),this.fallbackRider=this._buildFallbackHakimi(),this.riderHolder.add(this.fallbackRider),this.glbLoaded=!1,this.pos=this.root.position,this.vel=new P(0,0,0),this.yaw=0,this.speed=0,this.onGround=!0,this.grindingRail=null,this.lastGrindRailId=null,this.grindCooldown=0,this.qpLaunchCooldown=0,this.wallBumpCooldown=0,this.playerRadius=.76,this.playerHeight=2.25,this.lastCollision=null,this.flipSpin=0,this.flipTimer=0,this.flipKind="kickflip",this.trickCycle=0,this.boostTimer=0,this.steerSmoothed=0,this.squash=new P(1,1,1),this.grindStanceBlend=0,this.manualPitchBlend=0,this.isManual=!1,this.isChargingOllie=!1,this.manualTickTimer=0,this.manualAwardCooldown=0,this.score=0,this.combo=1,this.maxCombo=1,this.topSpeedKmh=0,this.starsCollected=0,this.railsGround=0,this.comboTimer=0,this.comboProgress=0,this.recentTricks=[],this._trickSeq=0,this.fxGroup=new qe,e.add(this.fxGroup),this.particles=[],this.popups=[],this.windStreaks=[],this._initContactShadow(),this._initParticles(),this._initNeonTrails(),this._initWindStreaks(),this._initLandingRing(),this._initComicPopups(),this._loadHakimiGLB()}_buildStarSkateboard(){const e=new qe,t=document.createElement("canvas");t.width=256,t.height=512;const n=t.getContext("2d"),i=n.createLinearGradient(0,0,0,512);i.addColorStop(0,"#5a5cff"),i.addColorStop(.5,"#a864ff"),i.addColorStop(1,"#ff64b4"),n.fillStyle=i,n.fillRect(0,0,256,512),n.fillStyle="#181a26",n.fillRect(24,30,208,452),n.fillStyle="#ffdf3b",n.beginPath(),n.moveTo(128,175),n.lineTo(150,232),n.lineTo(208,256),n.lineTo(150,280),n.lineTo(128,338),n.lineTo(106,280),n.lineTo(48,256),n.lineTo(106,232),n.closePath(),n.fill();const r=new pn(t);r.colorSpace=vt;const o=new O(new Je(.68,.09,1.85),Wt({color:16777215,map:r}));o.position.y=.19,o.castShadow=!0,Kt(o,.08),e.add(o),this.underDeckLedColorCyan=new pe(Te.neonCyan).multiplyScalar(1.58),this.underDeckLedColorGold=new pe(Te.neonYellow).multiplyScalar(1.68),this.underDeckLedColorIdle=new pe(Te.neonCyan).multiplyScalar(1.18),this.underDeckLedMat=new Ne({color:this.underDeckLedColorIdle.clone(),toneMapped:!1});for(const p of[-.27,.27]){const b=new O(new Je(.065,.038,1.38),this.underDeckLedMat);b.position.set(p,.142,0),e.add(b)}const a=new Je(.66,.08,.34),l=Wt({color:Te.neonPink}),c=new O(a,l);c.position.set(0,.24,-.98),c.rotation.x=.28,Kt(c,.09),e.add(c);const h=new O(a,l);h.position.set(0,.24,.98),h.rotation.x=-.28,Kt(h,.09),e.add(h);const u=Wt({color:2761032}),f=Wt({color:Te.truckSilver}),d=new Ne({color:Te.neonOrange}),g=new Pt(.034,.034,.6,8);g.rotateZ(Math.PI/2);for(const p of[-.56,.56]){const b=new O(new Je(.24,.032,.22),u);b.position.set(0,.135,p),e.add(b);const v=new O(new Je(.36,.06,.11),f);v.position.set(0,.112,p),Kt(v,.12),e.add(v);const _=new O(g,f);_.position.set(0,.11,p),e.add(_);const I=new O(new Pt(.042,.042,.05,8),d);I.position.set(0,.12,p*.92),e.add(I)}this.wheels=[];const x=new Pt(.11,.11,.12,12);x.rotateZ(Math.PI/2);const m=new Ne({color:5636084});for(const[p,b]of[[-.31,-.56],[.31,-.56],[-.31,.56],[.31,.56]]){const v=new O(x,m);v.position.set(p,.11,b),Kt(v,.16),e.add(v),this.wheels.push(v)}return e}_initContactShadow(){const e=document.createElement("canvas");e.width=256,e.height=256;const t=e.getContext("2d");t.clearRect(0,0,256,256),t.save(),t.translate(128,128),t.scale(.68,1);const n=t.createRadialGradient(0,0,14,0,0,118);n.addColorStop(0,"rgba(26, 21, 48, 0.82)"),n.addColorStop(.52,"rgba(38, 28, 74, 0.52)"),n.addColorStop(.82,"rgba(56, 42, 108, 0.18)"),n.addColorStop(1,"rgba(26, 21, 48, 0)"),t.fillStyle=n,t.beginPath(),t.arc(0,0,118,0,Math.PI*2),t.fill(),t.restore();const i=new pn(e);i.colorSpace=vt,this.contactShadow=new O(new rn(1.75,2.65),new Ne({map:i,transparent:!0,opacity:.78,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3})),this.contactShadow.rotation.order="YXZ",this.contactShadow.rotation.x=-Math.PI/2,this.contactShadow.position.set(0,pt.deckHeight+.04,pt.startZ),this.fxGroup.add(this.contactShadow)}_initWindStreaks(){this.windGroup=new qe,this.root.add(this.windGroup);const e=new Je(.026,.026,2.35),t=new Ne({color:new pe(16777215).multiplyScalar(1.25),transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1});this.windMat=t;for(let n=0;n<18;n++){const i=new O(e,t),r=n/18*Math.PI*2,o=1.25+n%3*.58,a=Math.cos(r)*o,l=.45+Math.abs(Math.sin(r*1.5))*1.95,c=-6+n/18*10.5;i.position.set(a,l,c),i.scale.z=.7+n%4*.25,this.windGroup.add(i),this.windStreaks.push({mesh:i,speedMul:1.05+n%5*.16,baseX:a,baseY:l})}this.windGroup.visible=!1}_buildFallbackHakimi(){const e=new qe,t=Wt({color:6447848}),n=new O(new mn(.56,16,14),t);return n.position.y=1.18,Kt(n,.05),e.add(n),e}_loadHakimiGLB(){new xy().load("./assets/hakimi.glb",t=>{const n=t.scene,r=new ai().setFromObject(n).getSize(new P);n.scale.setScalar(2.05/Math.max(.001,r.y));const a=new ai().setFromObject(n),l=a.getCenter(new P);n.position.x=-l.x,n.position.z=-l.z,n.position.y=-a.min.y;const c=new qe;c.add(n),c.rotation.y=Math.PI+.35,nd(n,{outlineScale:.0075,outlineColor:1905718}),this.riderHolder.remove(this.fallbackRider),this.riderHolder.add(c),this.glbModel=c,this.glbLoaded=!0})}_initParticles(){const e=[Te.neonYellow,Te.neonPink,Te.neonCyan,Te.neonOrange,Te.neonPurple,16777215],t=new _n(.16,0);for(let n=0;n<120;n++){const i=new O(t,new Ne({color:new pe(e[n%e.length]).multiplyScalar(1.38),toneMapped:!1}));i.visible=!1,this.fxGroup.add(i),this.particles.push({mesh:i,vel:new P,life:0,maxLife:.6})}}_initComicPopups(){this.popupTextures={star:ji("★ +300","#ffdf3b","#1a1530"),grind:ji("50-50 GRIND!","#20e0d0","#1a1530"),flip:ji("360° FLIP!","#ff5ca8","#ffffff"),mega:ji("MEGA AIR! ★","#8858ff","#ffdf3b"),boost:ji("BOOST GATE! ⚡","#ffdf3b","#1a1530"),manual:ji("NOSE MANUAL!","#46e0a0","#1a1530"),qp:ji("QUARTER-PIPE AIR!","#ff7a45","#ffffff")};for(let e=0;e<8;e++){const t=new Pf({map:this.popupTextures.star,transparent:!0,opacity:0,depthTest:!1}),n=new Vp(t);n.visible=!1,n.scale.set(1.35,.43,1),this.fxGroup.add(n),this.popups.push({sprite:n,life:0,maxLife:.6})}this._popupSide=1}spawnComicPopup(e,t=null){const n=t||this.pos;this._popupSide=(this._popupSide||1)*-1;for(const i of this.popups)if(i.life<=0){i.sprite.material.map=this.popupTextures[e]||this.popupTextures.star,i.sprite.material.needsUpdate=!0,i.sprite.position.set(n.x+this._popupSide*1.45+(Math.random()-.5)*.22,n.y+1.85,n.z),i.sprite.visible=!0,i.sprite.material.opacity=1,i.life=i.maxLife;break}}_initNeonTrails(){this.trailCount=28,this.trails=[{offset:new P(-.34,.14,.65),color:3930348,pts:[],mesh:null},{offset:new P(.34,.14,.65),color:16740290,pts:[],mesh:null}];for(const e of this.trails){const t=new Qt,n=new Float32Array(this.trailCount*2*3),i=[];for(let o=0;o<this.trailCount-1;o++){const a=o*2,l=a+1,c=a+2,h=a+3;i.push(a,l,c,l,h,c)}t.setAttribute("position",new yn(n,3)),t.setIndex(i);const r=new Ne({color:new pe(e.color).multiplyScalar(1.32),transparent:!0,opacity:.78,side:Bt,depthWrite:!1,toneMapped:!1});e.mesh=new O(t,r),e.mesh.frustumCulled=!1,this.fxGroup.add(e.mesh);for(let o=0;o<this.trailCount;o++)e.pts.push(this.pos.clone())}}_initLandingRing(){this.ringMesh=new O(new $i(.45,.85,24),new Ne({color:16777215,transparent:!0,opacity:0,side:Bt})),this.ringMesh.rotation.x=-Math.PI/2,this.fxGroup.add(this.ringMesh),this.ringLife=0}_triggerLandingRing(){this.ringLife=.36,this.ringMesh.position.set(this.pos.x,this.pos.y+.08,this.pos.z),this.ringMesh.scale.setScalar(.6)}spawnSparks(e=6,t=5.5,n=5.5,i=null){const r=i||this.pos;let o=0;for(const a of this.particles)if(a.life<=0&&(a.life=.35+Math.random()*.45,a.maxLife=a.life,a.mesh.position.set(r.x+(Math.random()-.5)*.6,r.y+.25,r.z+(Math.random()-.5)*.6),a.vel.set((Math.random()-.5)*t,n*(.5+Math.random()*.7),(Math.random()-.5)*t+2.5),a.mesh.visible=!0,a.mesh.scale.setScalar(.9+Math.random()*.9),++o>=e))break}triggerOllie(e=!1){if(this.onGround||this.grindingRail){const t=e||this.isManual||this.isChargingOllie;this.vel.y=this.grindingRail?10.9:t?11.1:10,this.onGround=!1,this.isManual=!1,this.grindingRail&&(this.grindingRail=null,this.grindCooldown=.42),this.flipTimer=.58,this.flipSpin=Math.PI*2,this.squash.set(.84,1.24,.84);const n=[{kind:"kickflip",title:"360° STAR KICKFLIP!",sub:"CLEAN POP · +500 PTS"},{kind:"shuvit",title:"360° STARLIGHT SHUVIT!",sub:"STYLE SPIN · +600 PTS"},{kind:"heelflip",title:"SKYLINE HEELFLIP!",sub:"CRISP CATCH · +550 PTS"}],i=n[this.trickCycle++%n.length];this.flipKind=t?i.kind:"kickflip",this.audio?.playOllie?.(),this.spawnSparks(t?18:14,6.2,5.2),this._awardTrick(t?i.title:"STARLIGHT OLLIE!",i.sub,t?550:500)}}_awardTrick(e,t,n,i=!1){this.combo=this.comboTimer>0?Math.min(this.combo+1,16):1,this.maxCombo=Math.max(this.maxCombo,this.combo),this.comboTimer=4.4,this.comboProgress=1;const r=n*this.combo;if(this.score+=r,!i){const o=e.replace(/\s*\(\d+\/\d+\)/,""),a={id:++this._trickSeq,title:o,sub:t,pts:r,basePts:n,combo:this.combo,time:performance.now(),text:`${o} +${r.toLocaleString()}`,toString(){return this.text}};this.recentTricks.unshift(a),this.recentTricks.length>4&&(this.recentTricks.length=4)}this.audio?.playTrickChime?.(this.combo),this.park.setRunStats(this.score,this.starsCollected),this.onTrick?.({title:e,sub:t,score:this.score,combo:this.combo,stars:this.starsCollected,silentBanner:i})}resetToStart(){this.pos.set(0,pt.deckHeight,pt.startZ),this.vel.set(0,0,0),this.yaw=0,this.speed=0,this.onGround=!0,this.grindingRail=null,this.lastGrindRailId=null,this.grindCooldown=0,this.qpLaunchCooldown=0,this.wallBumpCooldown=0,this.playerRadius=.76,this.playerHeight=2.25,this.lastCollision=null,this.isManual=!1,this.isChargingOllie=!1,this.manualPitchBlend=0,this.manualAwardCooldown=0,this.boardGroup.position.y=0,this.riderHolder.rotation.x=0,this.score=0,this.combo=1,this.maxCombo=1,this.topSpeedKmh=0,this.starsCollected=0,this.railsGround=0,this.comboTimer=0,this.comboProgress=0,this.recentTricks.length=0,this.park.resetStars?.(),this.park.resetBoostGates?.(),this.park.setRunStats(0,0);for(const e of this.trails)for(let t=0;t<e.pts.length;t++)e.pts[t].copy(this.pos)}setVisible(e){this.root.visible=e,this.fxGroup.visible=e}update(e,t,n){this.comboTimer>0&&(this.comboTimer=Math.max(0,this.comboTimer-e),this.comboTimer<=0&&(this.combo=1)),this.grindCooldown>0&&(this.grindCooldown-=e),this.qpLaunchCooldown>0&&(this.qpLaunchCooldown-=e),this.manualAwardCooldown>0&&(this.manualAwardCooldown-=e),this.wallBumpCooldown>0&&(this.wallBumpCooldown-=e),n.boost?this.boostTimer=Math.max(this.boostTimer,.25):this.boostTimer>0&&(this.boostTimer=Math.max(0,this.boostTimer-e));const i=this.boostTimer>0;this.isChargingOllie=!!((n.crouch||i)&&this.onGround);const r=this.boostTimer>.35?32.5:i?31:21.5,o=i?36:20;n.forward?this.speed=Math.min(r,this.speed+o*e):n.back?this.speed=Math.max(-7,this.speed-22*e):(this.speed*=Math.pow(.58,e),Math.abs(this.speed)<.05&&(this.speed=0));const a=this.grindingRail?0:2.15;let l=0;if(n.left&&(l+=1),n.right&&(l-=1),this.yaw+=l*a*e,n.steerTargetYaw!==void 0&&(l=Ve.clamp((n.steerTargetYaw-this.yaw)*3,-1,1),this.yaw=Ve.lerp(this.yaw,n.steerTargetYaw,Math.min(1,e*6))),this.steerSmoothed=Ve.lerp(this.steerSmoothed,l,Math.min(1,e*8)),!!(n.manual&&this.onGround&&!this.grindingRail&&Math.abs(this.speed)>3.2)?(this.isManual||(this.isManual=!0,this.manualTickTimer=0,this.audio?.playManualTick?.(),this.manualAwardCooldown<=0&&(this.manualAwardCooldown=1.65,this._awardTrick("NOSE MANUAL!","BALANCE LINK · +450 PTS",450))),this.comboTimer=Math.max(this.comboTimer,3.85),this.speed>0&&this.speed<14&&(this.speed=Math.min(14,this.speed+11*e)),this.manualTickTimer+=e,this.manualTickTimer>=.09&&(this.manualTickTimer=0,this.spawnSparks(2,2.8,2.4))):this.isManual=!1,this.comboProgress=Math.max(0,Math.min(1,this.comboTimer/4.4)),n.jump&&this.triggerOllie(i||this.isManual||Math.abs(this.speed)>15),!this.grindingRail&&this.grindCooldown<=0&&this.speed>5){const w=this.park.findNearbyRail(this.pos.x,this.pos.y,this.pos.z);w&&this.vel.y<=9.5&&(this.grindingRail=w.rail,this.isManual=!1,this.pos.x=w.rx,this.pos.y=w.ry,this.vel.y=0,this.onGround=!1,this.speed=Math.max(this.speed,19.5),this.onShake?.(.28),this.lastGrindRailId!==w.rail.id&&(this.lastGrindRailId=w.rail.id,this.railsGround++,this.squash.set(1.16,.84,1.16),this.onHitStop?.(.035),this._awardTrick(w.rail.title,w.rail.subtitle,1200)))}if(this.grindingRail){const w=this.grindingRail,C=new P(w.end.x-w.start.x,w.end.y-w.start.y,w.end.z-w.start.z).normalize();this.pos.addScaledVector(C,this.speed*e),this.yaw=Math.atan2(-C.x,-C.z),this.spawnSparks(3,4.5,4.2);const M=(this.pos.z-w.start.z)/(w.end.z-w.start.z);(M>=1.02||M<-.05)&&(this.grindingRail=null,this.vel.y=5.4,this.grindCooldown=.35,this.spawnSparks(16,7,6))}else{const w=Math.abs(this.speed)*e,C=Math.min(4,Math.max(1,Math.ceil(w/.36))),M=e/C;let y=null;for(let N=0;N<C;N++){this.vel.x=-Math.sin(this.yaw)*this.speed,this.vel.z=-Math.cos(this.yaw)*this.speed,this.pos.x+=this.vel.x*M,this.pos.z+=this.vel.z*M,this.pos.x=Ve.clamp(this.pos.x,-20.6,20.9),this.pos.z=Ve.clamp(this.pos.z,pt.endZ,8.4);const B=this.park.resolveCollisions?.(this.pos,this.playerRadius,this.playerHeight,.72);if(B&&B.hit){y=B;const se=this.vel.x*B.nx+this.vel.z*B.nz;if(se<0&&Math.abs(this.speed)>.4){const J=Math.abs(this.speed),le=Math.min(1,-se/J),te=this.vel.x-se*B.nx,we=this.vel.z-se*B.nz,be=Math.hypot(te,we);if(le>=.68){const Re=Math.min(1,J/20);this.pos.x+=B.nx*.08,this.pos.z+=B.nz*.08,this.speed=this.speed>=0?Math.max(0,J*.12):-Math.max(0,J*.12),this.isManual=!1,this.squash.set(1.24,.8,1.24),this.wallBumpCooldown<=0&&J>4.5&&(this.wallBumpCooldown=.28,this.audio?.playWallBump?.(Re),this.onShake?.(Math.min(.28,Re*.24)),this.spawnSparks(10,5.2,4.2,new P(this.pos.x-B.nx*this.playerRadius,this.pos.y+.6,this.pos.z-B.nz*this.playerRadius)))}else if(be>.2){const Re=Math.atan2(-te,-we),$e=Math.atan2(Math.sin(Re-this.yaw),Math.cos(Re-this.yaw));this.yaw+=$e*Math.min(1,M*11),this.speed*=Math.max(.84,1-le*.22),this.wallBumpCooldown<=0&&J>6.5&&(this.wallBumpCooldown=.22,this.audio?.playWallBump?.(le*.55),this.spawnSparks(4,3.8,3.2,new P(this.pos.x-B.nx*this.playerRadius,this.pos.y+.35,this.pos.z-B.nz*this.playerRadius)))}}}const H=this.pos.y,q=this.park.getGroundInfo(this.pos.x,this.pos.z,H);if(this.onGround)q.y<this.pos.y-.55?this.onGround=!1:q.surface==="quarterpipe"&&this.speed>10.5&&this.qpLaunchCooldown<=0&&q.y>1.15?(this.onGround=!1,this.isManual=!1,this.qpLaunchCooldown=.9,this.pos.y=q.y,this.vel.y=Math.max(12.2,this.speed*.5),this.pos.x>11.5&&(this.yaw=Math.max(.12,this.yaw)),this.flipTimer=.72,this.flipKind="mega360",this.squash.set(.82,1.28,.82),this.audio?.playOllie?.(),this.onShake?.(.36),this.onHitStop?.(.035),this._awardTrick("QUARTER-PIPE AIR! ★","VERT 360° · +1,800 PTS",1800),this.spawnSparks(22,8.2,7.2)):q.boost&&this.speed>12&&q.slopeZ<-.25?(this.pos.y=q.y,this.vel.y=Math.min(8.2,this.speed*.38),q.surface==="boost"&&(this.onGround=!1,this.isManual=!1,this.vel.y=12.6,this.flipTimer=.72,this.flipKind="mega360",this.squash.set(.82,1.28,.82),this.audio?.playOllie?.(),this.onShake?.(.38),this.onHitStop?.(.035),this._awardTrick("SKYLINE MEGA AIR 360°!","BIG JUMP · +2,000 PTS",2e3),this.spawnSparks(24,8.5,7.5))):this.pos.y=Ve.lerp(this.pos.y,q.y,Math.min(1,M*22));else{this.vel.y-=26.5*M,this.pos.y+=this.vel.y*M;const se=this.park.getGroundInfo(this.pos.x,this.pos.z,Math.max(H,this.pos.y)+.22);if(this.pos.y<=se.y&&this.vel.y<=.5){const J=Math.abs(this.vel.y);this.pos.y=se.y,this.vel.y=0,this.onGround=!0,this._triggerLandingRing(),this.squash.set(1.22,.78,1.22),this.spawnSparks(12,5.8,3.6),this.audio?.playLand?.(J),J>7&&this.onShake?.(Math.min(.45,J*.028))}}}y&&(this.lastCollision=y)}const h=this.park.checkBoostGate?.(this.pos);h&&(this.speed=Math.max(this.speed+9,32),this.boostTimer=Math.max(this.boostTimer,.9),this.squash.set(.84,1.22,.84),this.spawnSparks(22,8.2,6.8),this.audio?.playBoostGate?.(),this.onShake?.(.32),this.onHitStop?.(.032),this._awardTrick(h.title||"BOOST GATE! ⚡","TURBO SURGE · +1,200 PTS",1200));const u=Math.round(Math.abs(this.speed)*2.4);u>this.topSpeedKmh&&(this.topSpeedKmh=u);const f=this.park.collectNearbyStar(this.pos);if(f&&(this.starsCollected++,this.squash.set(1.12,.9,1.12),this.spawnSparks(16,7.8,6.4,f),this.spawnComicPopup("star",f),this._awardTrick(`★ STAR COLLECTED (${this.starsCollected}/${Fi.length})`,"+300 PTS",300,!0)),this.contactShadow){const w=this.park.getGroundInfo(this.pos.x,this.pos.z,this.pos.y+.15),C=w.slopeZ||0,M=Math.atan(C),y=Math.max(0,this.pos.y-w.y),N=.045+Math.abs(C)*.08;this.contactShadow.position.set(this.pos.x,w.y+N,this.pos.z),this.contactShadow.rotation.y=this.yaw,this.contactShadow.rotation.x=-Math.PI/2-M*Math.cos(this.yaw),this.contactShadow.rotation.z=-M*Math.sin(this.yaw);const B=Ve.clamp(1-y*.095,.42,1);this.contactShadow.scale.set(B,B,1),this.contactShadow.material.opacity=Ve.clamp(.78-y*.11,.16,.78)}if(this.underDeckLedMat){const w=this.grindingRail||this.isManual?this.underDeckLedColorGold:this.boostTimer>0?this.underDeckLedColorCyan:this.underDeckLedColorIdle;this.underDeckLedMat.color.lerp(w,Math.min(1,e*14))}const d=Math.abs(this.speed)>19.5||this.boostTimer>0;if(this.windGroup){const w=d?Ve.clamp((Math.abs(this.speed)-18)/11+(this.boostTimer>0?.25:0),.12,.58):0;if(this.windMat.opacity=Ve.lerp(this.windMat.opacity,w,Math.min(1,e*10)),this.windGroup.visible=this.windMat.opacity>.02,this.windGroup.visible){const C=Math.max(24,Math.abs(this.speed)*1.45);for(const M of this.windStreaks)M.mesh.position.z+=C*M.speedMul*e,M.mesh.position.z>4.2&&(M.mesh.position.z=-6.4-Math.random()*2.2,M.mesh.position.x=M.baseX+(Math.random()-.5)*.35,M.mesh.position.y=M.baseY+(Math.random()-.5)*.35)}}this.root.rotation.y=this.yaw;const g=Math.min(1,Math.abs(this.speed)/24),x=this.grindingRail?Math.sin(t*11)*.18:this.steerSmoothed*.27*Math.min(1,Math.abs(this.speed)/10);this.tiltGroup.rotation.z=Ve.lerp(this.tiltGroup.rotation.z,x,Math.min(1,e*12));const m=this.onGround?this.isManual?.08:-g*(this.boostTimer>0?.15:.08):Ve.clamp(this.vel.y*.034,-.34,.38);this.tiltGroup.rotation.x=Ve.lerp(this.tiltGroup.rotation.x,m,Math.min(1,e*10));const p=this.isManual?.26+Math.sin(t*14)*.025:0;this.manualPitchBlend=Ve.lerp(this.manualPitchBlend,p,Math.min(1,e*14)),this.boardGroup.rotation.x=this.manualPitchBlend,this.boardGroup.position.y=this.manualPitchBlend*.52;const b=(this.boostTimer>0||this.isChargingOllie)&&this.onGround?.93:1,v=(this.boostTimer>0||this.isChargingOllie)&&this.onGround?1.04:1;if(this.squash.x=Ve.lerp(this.squash.x,v,Math.min(1,e*13)),this.squash.y=Ve.lerp(this.squash.y,b,Math.min(1,e*13)),this.squash.z=Ve.lerp(this.squash.z,v,Math.min(1,e*13)),this.riderHolder.scale.copy(this.squash),this.grindStanceBlend=Ve.lerp(this.grindStanceBlend,this.grindingRail?1:0,Math.min(1,e*14)),this.glbModel){let w=0;this.flipTimer>0&&this.flipKind==="mega360"&&(w=(1-this.flipTimer/.72)*Math.PI*2),this.glbModel.rotation.y=Math.PI+.35+this.grindStanceBlend*.82+w}if(this.flipTimer>0){const w=this.flipKind==="mega360"?.72:.58;this.flipTimer=Math.max(0,this.flipTimer-e);const C=1-this.flipTimer/w;this.flipKind==="shuvit"?(this.boardGroup.rotation.y=C*Math.PI*2,this.boardGroup.rotation.z=Math.sin(C*Math.PI)*.25):this.flipKind==="heelflip"?(this.boardGroup.rotation.z=-C*Math.PI*2,this.boardGroup.rotation.y=0):(this.boardGroup.rotation.z=C*Math.PI*2,this.boardGroup.rotation.y=this.flipKind==="mega360"?C*Math.PI*2:0),this.riderHolder.position.y=.24+Math.sin(C*Math.PI)*.38,this.riderHolder.rotation.x=Ve.lerp(this.riderHolder.rotation.x,0,Math.min(1,e*14))}else{this.boardGroup.rotation.z=Ve.lerp(this.boardGroup.rotation.z,0,Math.min(1,e*14)),this.boardGroup.rotation.y=Ve.lerp(this.boardGroup.rotation.y,this.grindStanceBlend*.42,Math.min(1,e*14));const w=Math.sin(t*(this.speed>2?12:3.2))*(this.speed>2?.055:.025);this.riderHolder.position.y=.24+w+this.manualPitchBlend*.48,this.riderHolder.rotation.x=Ve.lerp(this.riderHolder.rotation.x,this.manualPitchBlend*.58,Math.min(1,e*14))}for(const w of this.wheels)w.rotation.x-=this.speed*e*2.6;const _=Math.abs(this.speed)>4,I=Math.sin(this.yaw),L=Math.cos(this.yaw);for(const w of this.trails){w.mesh.visible=_;const C=this.pos.x+w.offset.x*L+w.offset.z*I,M=this.pos.y+w.offset.y,y=this.pos.z-w.offset.x*I+w.offset.z*L;if(w.pts.pop(),w.pts.unshift(new P(C,M,y)),_){const N=w.mesh.geometry.attributes.position;for(let B=0;B<this.trailCount;B++){const H=w.pts[B],q=(1-B/this.trailCount)*(this.boostTimer>0||this.grindingRail?.17:.1);N.setXYZ(B*2,H.x-L*q,H.y,H.z+I*q),N.setXYZ(B*2+1,H.x+L*q,H.y,H.z-I*q)}N.needsUpdate=!0}}if(this.ringLife>0){this.ringLife=Math.max(0,this.ringLife-e);const w=1-this.ringLife/.36;this.ringMesh.scale.setScalar(.6+w*3),this.ringMesh.material.opacity=(1-w)*.72}for(const w of this.popups)if(w.life>0){w.life-=e;const C=1-w.life/w.maxLife;w.sprite.position.y+=e*(2.2*(1-C*.6));const M=C<.18?.6+C/.18*.55:1.15-(C-.18)*.25;w.sprite.scale.set(1.35*M,.43*M,1),w.sprite.material.opacity=C>.65?Math.max(0,(1-C)/.35):1,w.life<=0&&(w.sprite.visible=!1)}for(const w of this.particles)w.life>0&&(w.life-=e,w.vel.y-=15*e,w.mesh.position.addScaledVector(w.vel,e),w.mesh.rotation.x+=e*9,w.mesh.rotation.y+=e*7,w.mesh.scale.setScalar(Math.max(.01,w.life/w.maxLife)),w.life<=0&&(w.mesh.visible=!1));this.audio?.update(e,{speed:Math.abs(this.speed),onGround:this.onGround,grinding:!!this.grindingRail,inDashboard:!1})}}class Qy{constructor(){this.ctx=null,this.master=null,this.noiseBuf=null,this.muted=!1,this.started=!1,this.stepIdx=0,this.stepTimer=0,this.rollGain=null,this.grindGain=null,this.grindOsc=null,this.clackDist=0}ensureStarted(){if(this.started){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume();return}const e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.value=this.muted?0:.42,this.master.connect(this.ctx.destination);const t=this.ctx.sampleRate*2,n=this.ctx.createBuffer(1,t,this.ctx.sampleRate),i=n.getChannelData(0);let r=0,o=0;for(let u=0;u<t;u++){const f=Math.random()*2-1;r=.92*r+f*.08,o=.75*o+f*.25,i[u]=(r+o)*.5}this.noiseBuf=n;const a=this.ctx.createBufferSource();a.buffer=n,a.loop=!0;const l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.value=190,l.Q.value=1.4,this.rollGain=this.ctx.createGain(),this.rollGain.gain.value=0,a.connect(l).connect(this.rollGain).connect(this.master),a.start();const c=this.ctx.createBufferSource();c.buffer=n,c.loop=!0;const h=this.ctx.createBiquadFilter();h.type="bandpass",h.frequency.value=2600,h.Q.value=3.2,this.grindGain=this.ctx.createGain(),this.grindGain.gain.value=0,c.connect(h).connect(this.grindGain).connect(this.master),c.start(),this.started=!0}toggleMute(){return this.muted=!this.muted,this.master&&this.ctx&&this.master.gain.setTargetAtTime(this.muted?0:.42,this.ctx.currentTime,.04),this.muted}playOllie(){if(!this.started||this.muted)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="triangle",t.frequency.setValueAtTime(235,e),t.frequency.exponentialRampToValueAtTime(74,e+.095),n.gain.setValueAtTime(.46,e),n.gain.exponentialRampToValueAtTime(.001,e+.115),t.connect(n).connect(this.master),t.start(e),t.stop(e+.12)}playLand(e=10){if(!this.started||this.muted)return;const t=this.ctx.currentTime,n=Math.max(.22,Math.min(1,e/15)),i=this.ctx.createOscillator(),r=this.ctx.createGain();if(i.type="triangle",i.frequency.setValueAtTime(148+n*24,t),i.frequency.exponentialRampToValueAtTime(42,t+.11),r.gain.setValueAtTime(.42*n,t),r.gain.exponentialRampToValueAtTime(.001,t+.13),i.connect(r).connect(this.master),i.start(t),i.stop(t+.135),this.noiseBuf){const o=this.ctx.createBufferSource();o.buffer=this.noiseBuf;const a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime(920,t),a.Q.setValueAtTime(1.8,t);const l=this.ctx.createGain();l.gain.setValueAtTime(.24*n,t),l.gain.exponentialRampToValueAtTime(.001,t+.055),o.connect(a).connect(l).connect(this.master),o.start(t,Math.random()*1.2,.06)}}playBoostGate(){if(!this.started||this.muted)return;const e=this.ctx.currentTime;[440,554.37,659.25,880,1174.66].forEach((n,i)=>{const r=this.ctx.createOscillator(),o=this.ctx.createBiquadFilter(),a=this.ctx.createGain();r.type=i%2===0?"sawtooth":"triangle";const l=e+i*.024;r.frequency.setValueAtTime(n*.85,l),r.frequency.exponentialRampToValueAtTime(n*1.25,l+.28),o.type="lowpass",o.frequency.setValueAtTime(700,l),o.frequency.exponentialRampToValueAtTime(4200,l+.24),a.gain.setValueAtTime(.11,l),a.gain.exponentialRampToValueAtTime(.001,l+.32),r.connect(o).connect(a).connect(this.master),r.start(l),r.stop(l+.34)})}playManualTick(){if(!this.started||this.muted)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="sine",t.frequency.setValueAtTime(587.33,e),t.frequency.exponentialRampToValueAtTime(880,e+.055),n.gain.setValueAtTime(.09,e),n.gain.exponentialRampToValueAtTime(.001,e+.065),t.connect(n).connect(this.master),t.start(e),t.stop(e+.07)}_playWheelClack(e){if(!this.started||this.muted)return;const t=this.ctx.currentTime,n=Math.max(.034,Math.min(.082,1.12/Math.max(6,e))),i=Math.min(.15,Math.max(.04,e*.0055));[0,n].forEach((r,o)=>{const a=t+r,l=this.ctx.createOscillator(),c=this.ctx.createGain();l.type="triangle",l.frequency.setValueAtTime(o===0?520:460,a),l.frequency.exponentialRampToValueAtTime(140,a+.024),c.gain.setValueAtTime(i*(o===0?1:.85),a),c.gain.exponentialRampToValueAtTime(.001,a+.028),l.connect(c).connect(this.master),l.start(a),l.stop(a+.032)})}playTrickChime(e=1){if(!this.started||this.muted)return;const t=this.ctx.currentTime,n=523.25*Math.pow(1.06,Math.min(e,8));[1,1.25,1.5].forEach((i,r)=>{const o=this.ctx.createOscillator(),a=this.ctx.createGain();o.type="sine",o.frequency.setValueAtTime(n*i,t+r*.045),a.gain.setValueAtTime(.18,t+r*.045),a.gain.exponentialRampToValueAtTime(.001,t+r*.045+.24),o.connect(a).connect(this.master),o.start(t+r*.045),o.stop(t+r*.045+.25)})}playTransitionWhoosh(){if(!this.started||this.muted)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="sine",t.frequency.setValueAtTime(240,e),t.frequency.exponentialRampToValueAtTime(880,e+.42),n.gain.setValueAtTime(.16,e),n.gain.exponentialRampToValueAtTime(.001,e+.48),t.connect(n).connect(this.master),t.start(e),t.stop(e+.5)}playWallBump(e=1){if(!this.started||this.muted||!this.ctx)return;const t=this.ctx.currentTime,n=Math.min(1,Math.max(.25,e)),i=this.ctx.createOscillator(),r=this.ctx.createGain();i.type="triangle",i.frequency.setValueAtTime(140+n*45,t),i.frequency.exponentialRampToValueAtTime(42,t+.11),r.gain.setValueAtTime(.32*n,t),r.gain.exponentialRampToValueAtTime(.001,t+.12),i.connect(r).connect(this.master),i.start(t),i.stop(t+.13);const o=this.ctx.createOscillator(),a=this.ctx.createGain();o.type="square",o.frequency.setValueAtTime(340,t),o.frequency.exponentialRampToValueAtTime(110,t+.045),a.gain.setValueAtTime(.09*n,t),a.gain.exponentialRampToValueAtTime(.001,t+.05),o.connect(a).connect(this.master),o.start(t),o.stop(t+.055)}_playBeatStep(e){const t=this.ctx.currentTime,n=e%16,r=[82.41,0,82.41,98,0,110,0,123.47,82.41,0,146.83,123.47,110,0,98,0][n];if(r>0){const o=this.ctx.createOscillator(),a=this.ctx.createBiquadFilter(),l=this.ctx.createGain();o.type="sawtooth",o.frequency.setValueAtTime(r,t),a.type="lowpass",a.frequency.setValueAtTime(780,t),a.frequency.exponentialRampToValueAtTime(220,t+.14),l.gain.setValueAtTime(.18,t),l.gain.exponentialRampToValueAtTime(.001,t+.17),o.connect(a).connect(l).connect(this.master),o.start(t),o.stop(t+.18)}if(n===0||n===6||n===8||n===10){const o=this.ctx.createOscillator(),a=this.ctx.createGain();o.frequency.setValueAtTime(135,t),o.frequency.exponentialRampToValueAtTime(42,t+.1),a.gain.setValueAtTime(n===6?.21:.28,t),a.gain.exponentialRampToValueAtTime(.001,t+.12),o.connect(a).connect(this.master),o.start(t),o.stop(t+.13)}if(n===4||n===12||n===15){const o=n===15,a=this.ctx.createOscillator(),l=this.ctx.createGain();if(a.type="triangle",a.frequency.setValueAtTime(215,t),a.frequency.exponentialRampToValueAtTime(92,t+.065),l.gain.setValueAtTime(o?.05:.15,t),l.gain.exponentialRampToValueAtTime(.001,t+.075),a.connect(l).connect(this.master),a.start(t),a.stop(t+.08),this.noiseBuf){const c=this.ctx.createBufferSource();c.buffer=this.noiseBuf;const h=this.ctx.createBiquadFilter();h.type="highpass",h.frequency.setValueAtTime(1450,t);const u=this.ctx.createGain();u.gain.setValueAtTime(o?.045:.16,t),u.gain.exponentialRampToValueAtTime(.001,t+(o?.05:.11)),c.connect(h).connect(u).connect(this.master),c.start(t,Math.random()*.8,.12)}}if(this.noiseBuf){const o=n===2||n===14,a=n%2===1,l=this.ctx.createBufferSource();l.buffer=this.noiseBuf;const c=this.ctx.createBiquadFilter();c.type="highpass",c.frequency.setValueAtTime(5800,t);const h=this.ctx.createGain(),u=o?.095:a?.025:.036,f=o?.068:a?.028:.048;h.gain.setValueAtTime(f,t),h.gain.exponentialRampToValueAtTime(.001,t+u),l.connect(c).connect(h).connect(this.master),l.start(t,n*.11%1.5,u+.01)}if(n===4||n===12){const o=e%32<16?[329.63,392,493.88,587.33]:[293.66,349.23,440,523.25];for(const a of o){const l=this.ctx.createOscillator(),c=this.ctx.createGain();l.type="sine",l.frequency.setValueAtTime(a,t),c.gain.setValueAtTime(.045,t),c.gain.exponentialRampToValueAtTime(.001,t+.22),l.connect(c).connect(this.master),l.start(t),l.stop(t+.24)}}}update(e,{speed:t=0,onGround:n=!1,grinding:i=!1,inDashboard:r=!1}={}){if(!this.started||!this.ctx||this.muted)return;const o=this.ctx.currentTime,a=!r&&n&&!i?Math.min(.22,t*.009):0;this.rollGain.gain.setTargetAtTime(a,o,.06);const l=!r&&i?.28:0;if(this.grindGain.gain.setTargetAtTime(l,o,.03),!r&&n&&!i&&t>3.2?(this.clackDist+=t*e,this.clackDist>=4.6&&(this.clackDist%=4.6,this._playWheelClack(t))):(!n||i)&&(this.clackDist=2.8),!r){const c=.1271186440677966;this.stepTimer+=e,this.stepTimer>=c&&(this.stepTimer-=c,this._playBeatStep(this.stepIdx++))}}}const eM=document.getElementById("game-canvas"),ss=new Yv({canvas:eM,antialias:!0,powerPreference:"high-performance"});ss.setPixelRatio(Math.min(window.devicePixelRatio,2));ss.setSize(window.innerWidth,window.innerHeight);ss.shadowMap.enabled=!0;ss.shadowMap.type=Rc;ss.outputColorSpace=vt;ss.toneMapping=Ni;const Un=new Hp;Un.background=new pe(Te.skyMid);Un.fog=new Bc(Te.skyHorizon,135,380);const hi=new Cn(56,window.innerWidth/window.innerHeight,.2,760),tM=new jn(window.innerWidth,window.innerHeight,{type:fi,samples:4}),Ar=new Qv(ss,tM);Ar.setPixelRatio(Math.min(window.devicePixelRatio,2));Ar.addPass(new ey(Un,hi));const rd=new yr(new me(window.innerWidth,window.innerHeight),.38,.48,1.08);Ar.addPass(rd);Ar.addPass(new iy);const nM=new Km(9353471,7107292,.94);Un.add(nM);const Tn=new qf(16774358,1.88);Tn.position.set(44,38,36);Tn.castShadow=!0;Tn.shadow.mapSize.set(2048,2048);Tn.shadow.camera.near=10;Tn.shadow.camera.far=240;const Ra=62;Tn.shadow.camera.left=-Ra;Tn.shadow.camera.right=Ra;Tn.shadow.camera.top=Ra;Tn.shadow.camera.bottom=-Ra;Tn.shadow.bias=-.0012;Tn.shadow.normalBias=.08;Tn.shadow.radius=1.6;Un.add(Tn);Un.add(Tn.target);const li=new Qy,Vu=hy(Un),Pi=my(Un),ca=gy(Un),Ca=document.getElementById("skate-hud"),va=document.getElementById("dashboard-overlay"),Wu=document.getElementById("trick-banner"),iM=document.getElementById("trick-title"),sM=document.getElementById("trick-sub"),Pa=document.getElementById("hud-score"),La=document.getElementById("hud-combo"),Xu=document.getElementById("hud-combo-card"),qu=document.getElementById("hud-manual-tag"),Yu=document.getElementById("combo-bar-fill"),Qo=document.getElementById("trick-feed"),rM=document.getElementById("hud-speed"),Ia=document.getElementById("hud-stars"),ho=document.getElementById("btn-demo"),Jr=document.getElementById("btn-cam"),Jc=document.getElementById("btn-globe"),Sc=document.getElementById("btn-audio"),oM=document.getElementById("btn-hide"),aM=document.getElementById("btn-play-park"),lM=document.getElementById("btn-dash-close"),od=document.getElementById("sum-score"),cM=document.getElementById("sum-stars"),hM=document.getElementById("sum-combo"),uM=document.getElementById("sum-speed"),fM=document.getElementById("sum-rails");let Ku=null,Ms=0,Qr=0,dM=0;const Ts=[];let uo="";function Da(s,e){if(!Qo)return;const t=(s&&s.length?s:Ts).slice(0,3);Qo.classList.toggle("idle",e<=.01||t.length===0);const n=t.map(i=>typeof i=="string"?i:`${i.id??""}:${i.title}:${i.combo??""}`).join("|");if(n!==uo){uo=n,Qo.innerHTML="";for(let i=0;i<t.length;i++){const r=t[i],o=document.createElement("div");if(o.className=`trick-feed-pill age-${i}`,typeof r=="string")o.textContent=r;else{const a=document.createElement("span");a.textContent=r.title||"TRICK!";const l=document.createElement("span");l.className="pill-pts",l.textContent=r.pts?`+${Number(r.pts).toLocaleString()}`:r.sub||"",o.append(a,l)}Qo.appendChild(o)}}}const _e=new Jy(Un,Pi,li,({title:s,sub:e,score:t,combo:n,stars:i,silentBanner:r})=>{Pa.textContent=t.toLocaleString(),La.textContent=`x${n}`,Ia.textContent=`${i}/${Fi.length}`,r||(Ts.unshift({id:++dM,title:s,sub:e,combo:n}),Ts.length>4&&(Ts.length=4),iM.textContent=s,sM.textContent=e,Wu.classList.remove("hidden"),clearTimeout(Ku),Ku=setTimeout(()=>Wu.classList.add("hidden"),1700))},s=>{Ms=Math.min(.65,Ms+s)},(s=.035)=>{Qr=Math.max(Qr,Ve.clamp(s,.025,.045))}),Ss=document.getElementById("speed-lines"),Ei=Ss.getContext("2d");function ad(){Ss.width=window.innerWidth,Ss.height=window.innerHeight}ad();function pM(s,e){if(Ei.clearRect(0,0,Ss.width,Ss.height),s<=.04)return;const t=Ss.width/2,n=Ss.height/2,i=Math.hypot(t,n);Ei.save(),Ei.strokeStyle=`rgba(255, 255, 255, ${s*.5})`;for(let r=0;r<28;r++){const o=r/28*Math.PI*2+Math.sin(e*14+r)*.06,a=i*(.6+r%3*.08);Ei.lineWidth=1.5+r%3*1.4,Ei.beginPath(),Ei.moveTo(t+Math.cos(o)*a,n+Math.sin(o)*a),Ei.lineTo(t+Math.cos(o)*i,n+Math.sin(o)*i),Ei.stroke()}Ei.restore()}let Fn="skate",qt=0,cr=!1,ns=!1,Js=0;const Ri=new Set;let oi=0,Tc=0;const mM=["🎥 机位 (C)","🎥 鱼眼 (C)","🎥 宽银幕 (C)"];function Qc(s){return oi=(Number(s)%3+3)%3,Tc=3,Jr&&(Jr.textContent=mM[oi],Jr.classList.toggle("active",oi!==0)),oi}let El=0,tr=!1,nr=0;function ld(s=!1){s?nr=0:(nr=_e.score,od.textContent=_e.score.toLocaleString()),cM.textContent=`${_e.starsCollected} / ${Fi.length}`,hM.textContent=`x${_e.maxCombo}`,uM.textContent=`${_e.topSpeedKmh} KM/H`,fM.textContent=`${_e.railsGround}`}function po(){Fn!=="dashboard"&&(Fn="dashboard",ld(!0),li.ensureStarted(),li.playTransitionWhoosh(),Ca.classList.add("in-dashboard"),Jc.classList.add("active"))}function Es(s=!1){Fn!=="skate"&&(Fn="skate",li.ensureStarted(),li.playTransitionWhoosh(),va.classList.remove("visible"),Ca.classList.remove("in-dashboard"),Jc.classList.remove("active"),s&&(_e.resetToStart(),Ts.length=0,uo="",Da([],0),Pa.textContent="0",La.textContent="x1",Ia.textContent=`0/${Fi.length}`))}function eh(){li.ensureStarted(),ns=!0,Js=0,Ri.clear(),tr=!0,Es(!1),_e.resetToStart(),Ts.length=0,uo="",Da([],0),Pa.textContent="0",La.textContent="x1",Ia.textContent=`0/${Fi.length}`,ho.classList.add("active"),ho.textContent="⏹ 停止大片 (P)"}function Oi(){ns=!1,ho.classList.remove("active"),ho.textContent="▶ 27s 大片 (P)"}function gM(s){if(s<1.15)return{forward:!1};const e=_e.pos.z;if(e<=-164.5||s>=20.4)return Fn!=="dashboard"&&po(),s>=26.8&&Oi(),{forward:!1};let t=0,n=9.5,i=.18,r=.56,o=!1,a=!1,l=!1;if(e<3.1&&e>1&&_e.onGround&&!Ri.has("drop-ollie")&&(Ri.add("drop-ollie"),l=!0),e>-15.2)t=0,n=9.2,i=.16;else if(e>-24.2)t=-3.2,n=8.6,a=e<-17.5&&e>-23.5,i=.22;else if(e>-64.2)t=-7.2,n=e>-42.5&&!_e.grindingRail?13:8.2,i=.26,r=.65;else if(e>-86.5)t=0,n=8.4,a=e<-69.5&&e>-83.5,i=.24,r=.64,e<=-84&&e>-86.5&&_e.onGround&&!Ri.has("funbox-flip")&&(Ri.add("funbox-flip"),l=!0);else if(e>-131.8){const f=Ve.clamp((-e-102)/30,0,1);t=e>-102?8.6:Ve.lerp(8.6,6.4,f),n=e>-102.5&&!_e.grindingRail?13:8.2,i=.28,r=.74}else if(e>-156.2){const f=Ve.clamp((-e-136)/20,0,1);t=Ve.lerp(-3.2,-1.4,f),n=8.6,i=.3,r=.82,e<-141.5&&e>-149.5&&_e.onGround&&!_e.grindingRail&&Math.abs(_e.pos.x-t)<1.35&&!Ri.has("finale-rail-hop")&&(Ri.add("finale-rail-hop"),l=!0)}else e>-158.5&&(_e.onGround||_e.grindingRail)&&!Ri.has("finale-flip")&&(Ri.add("finale-flip"),l=!0),t=0,n=9.2,a=!0,i=.24;const c=t-_e.pos.x,h=_e.speed<n,u=_e.speed>n+.6;return{forward:h,back:u,boost:o,manual:a,jump:l,steerTargetYaw:Ve.clamp(-c*i,-r,r)}}const Nn={};let wc=!1;window.addEventListener("keydown",s=>{const e=s.code;if(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e)&&s.preventDefault(),li.ensureStarted(),e==="Space"&&!Nn[e]&&(wc=!0),Nn[e]=!0,e==="KeyC")Qc(oi+1);else if(e==="KeyG")Fn==="skate"?po():Es(!1);else if(e==="KeyP")ns?Oi():eh();else if(e==="KeyH")cr=!cr,Ca.classList.toggle("ui-hidden",cr);else if(e==="KeyM"){const t=li.toggleMute();Sc.textContent=t?"🔇":"🔊"}else e==="KeyR"?(Oi(),Es(!0),_e.resetToStart(),Ts.length=0,uo="",Da([],0),Pa.textContent="0",La.textContent="x1",Ia.textContent=`0/${Fi.length}`):["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowLeft","ArrowRight"].includes(e)&&(tr=!0,ns&&Oi())});window.addEventListener("keyup",s=>{Nn[s.code]=!1});ho.addEventListener("click",()=>ns?Oi():eh());Jr&&Jr.addEventListener("click",()=>Qc(oi+1));Jc.addEventListener("click",()=>Fn==="skate"?po():Es(!1));Sc.addEventListener("click",()=>{li.ensureStarted(),Sc.textContent=li.toggleMute()?"🔇":"🔊"});oM.addEventListener("click",()=>{cr=!cr,Ca.classList.toggle("ui-hidden",cr)});aM.addEventListener("click",()=>{Oi(),Es(!0)});lM.addEventListener("click",()=>{Oi(),Es(!1)});let th=!1,bc=0,Ec=0;window.addEventListener("pointerdown",s=>{Fn!=="dashboard"||s.target.closest("button")||(th=!0,bc=s.clientX,Ec=s.clientY)});window.addEventListener("pointermove",s=>{if(!th||Fn!=="dashboard")return;const e=s.clientX-bc,t=s.clientY-Ec;bc=s.clientX,Ec=s.clientY,ca.addDragSpin(e,t)});window.addEventListener("pointerup",()=>{th=!1});window.addEventListener("resize",()=>{hi.aspect=window.innerWidth/window.innerHeight,hi.updateProjectionMatrix(),ss.setSize(window.innerWidth,window.innerHeight),Ar.setSize(window.innerWidth,window.innerHeight),ad()});window.__AI_SKATE__={setMode:(s,e=!1)=>{s==="dashboard"?(po(),e&&(qt=1,ld(),va.classList.add("visible"))):(Es(!1),e&&(qt=0))},setCameraMode:Qc,startDemo:eh,stopDemo:Oi,teleport:(s,e,t,n=0,i=16)=>{_e.pos.set(s,e,t),_e.yaw=n,_e.speed=i,_e.vel.set(0,0,0),_e.grindingRail=null,_e.onGround=!0,_e.lastCollision=null},stepPhysics:(s,e=30,t=1/60)=>{for(let n=0;n<e;n++)_e.update(t,n*t,s);return{pos:_e.pos.toArray(),speed:_e.speed,onGround:_e.onGround,lastCollision:_e.lastCollision}},getState:()=>({mode:Fn,cameraMode:oi,dashBlend:qt,colliderCount:Pi.getColliderCount?.()||0,lastCollision:_e.lastCollision,glbLoaded:_e.glbLoaded,pos:_e.pos.toArray(),speed:_e.speed,score:_e.score,stars:_e.starsCollected,rails:_e.railsGround,combo:_e.combo,maxCombo:_e.maxCombo,isManual:!!_e.isManual})};const ju=new Yf,ea=new P(-1.1,pt.deckHeight+6.8,pt.startZ+10.6),Zu=new P(0,pt.deckHeight+2.1,pt.startZ-32),xM=new pe(Te.skyMid),_M=new pe(Te.skyHorizon),$u=new pe(Te.dashboardCream);function cd(){requestAnimationFrame(cd);const s=Math.min(ju.getDelta(),.05),e=ju.elapsedTime;tr||(El+=s,El>=.85&&(tr=!0));const t=tr?1:Ve.clamp(El/.85,0,1),n=1-Math.pow(1-t,3),i=Fn==="dashboard"?1:0;qt=Ve.lerp(qt,i,Math.min(1,s*4.8)),Math.abs(qt-i)<.002&&(qt=i),Fn==="dashboard"&&qt>.55?(va.classList.add("visible"),nr<_e.score&&(nr=Math.min(_e.score,Math.ceil(Ve.lerp(nr,_e.score+60,Math.min(1,s*6.5)))),od.textContent=nr.toLocaleString())):Fn==="skate"&&va.classList.remove("visible"),rd.strength=Ve.lerp(.38,.24,qt);const r=Qr>0;if(r&&(Qr=Math.max(0,Qr-s)),qt<.85){if(!r){let w;ns?(Js+=s,w=gM(Js)):(w={forward:!!(Nn.KeyW||Nn.ArrowUp),back:!!(Nn.KeyS||Nn.ArrowDown),left:!!(Nn.KeyA||Nn.ArrowLeft),right:!!(Nn.KeyD||Nn.ArrowRight),jump:wc,boost:!!(Nn.ShiftLeft||Nn.ShiftRight),manual:!!Nn.KeyE},(w.forward||w.back||w.left||w.right||w.jump||w.boost||w.manual)&&(tr=!0),wc=!1),Fn==="skate"&&(_e.update(s,e,w),!ns&&_e.pos.z<-165&&Math.abs(_e.pos.x)<12&&po())}}else ns&&(Js+=s,ca.addDragSpin(s*36,Math.sin(Js*1.4)*s*6),Js>=26.8&&Oi()),li.update(s,{inDashboard:!0});const o=_e.comboProgress!==void 0?_e.comboProgress:_e.comboTimer>0?Math.min(1,_e.comboTimer/4.4):0;Yu&&(Yu.style.width=`${Math.round(Ve.clamp(o,0,1)*100)}%`);const a=!!_e.isManual;Xu&&Xu.classList.toggle("is-manual",a),qu&&qu.classList.toggle("hidden",!a),Da(_e.recentTricks,o),Tn.position.set(_e.pos.x+44,38,_e.pos.z+36),Tn.target.position.set(_e.pos.x,0,_e.pos.z-10),Vu.setDashboardFade(qt),Vu.update(s,e),Pi.setDashboardFade(qt),Pi.update(s,e),_e.setVisible(qt<.42),ca.setDashboardTransition(qt),ca.update(s,e,qt),Un.background.copy(xM).lerp($u,qt),Un.fog.color.copy(_M).lerp($u,qt),Un.fog.near=Ve.lerp(135,500,qt),Un.fog.far=Ve.lerp(380,900,qt);const l=Math.sin(_e.yaw),c=Math.cos(_e.yaw),h=_e.grindingRail?-.9:0,u=new P,f=new P;let d=56;if(oi===1){const w=(_e.pos.z>-4?3.55:3.15)+(_e.grindingRail?-.35:0)+Math.min(.75,Math.abs(_e.speed)*.028),C=.96,M=_e.pos.z>-4?1.25:.96;u.set(_e.pos.x+l*w+c*C,_e.pos.y+M,_e.pos.z+c*w-l*C);const y=Pi.getGroundInfo(u.x,u.z).y,N=Pi.getGroundInfo((u.x+_e.pos.x)*.5,(u.z+_e.pos.z)*.5).y;u.y=Math.max(u.y,y+1.18,N+1.05),f.set(_e.pos.x-l*11,Math.max(_e.pos.y+.95,u.y-.12),_e.pos.z-c*13),d=68}else if(oi===2){const w=(_e.pos.z>-4?8.6:7.8)+h*.6+Math.min(2.2,Math.abs(_e.speed)*.07),C=-2.35+Math.sin(e*.48)*.65,M=_e.pos.z>-4?4.45:4.15;u.set(_e.pos.x+l*w+c*C,_e.pos.y+M,_e.pos.z+c*w-l*C);const y=Pi.getGroundInfo(u.x,u.z).y;u.y=Math.max(u.y,y+1.45),f.set(_e.pos.x-l*16,_e.pos.y+1.32,_e.pos.z-c*19),d=50}else{const w=(_e.pos.z>-4?7.6:6.8)+h+Math.min(2.4,Math.abs(_e.speed)*.08),C=_e.pos.z>-4?3.85:3.55;u.set(_e.pos.x+l*w,_e.pos.y+C,_e.pos.z+c*w);const M=Pi.getGroundInfo(u.x,u.z).y;u.y=Math.max(u.y,M+1.35),f.set(_e.pos.x-l*14,_e.pos.y+1.25,_e.pos.z-c*18),d=56}if(n<.999){const w=1-n;u.x-=1.1*w,u.y+=2.95*w,u.z+=2.8*w,f.y+=.85*w,f.z-=6*w}Pi.resolveCameraPos?.(u,.58);const g=new P(pt.globePos.x,pt.globePos.y-.65,pt.globePos.z+pt.globeRadius*3.82),x=new P(pt.globePos.x,pt.globePos.y-.65,pt.globePos.z),m=Tc>0;m&&Tc--;const p=m?1:Math.min(1,s*(qt>.01&&qt<.99?5:9.2));ea.lerp(u.clone().lerp(g,qt),p),Zu.lerp(f.clone().lerp(x,qt),p);let b=0,v=0;Ms>.005?(b=(Math.random()-.5)*Ms,v=(Math.random()-.5)*Ms,Ms*=Math.pow(.04,s)):Ms=0,hi.position.set(ea.x+b,ea.y+v,ea.z),hi.lookAt(Zu);const _=oi===1?.05:.035;hi.rotation.z+=-_e.steerSmoothed*_*(1-qt);const I=Math.max(0,(Math.abs(_e.speed)-14)/16),L=Ve.lerp(d+I*(oi===1?11:14),42,qt);(m||Math.abs(hi.fov-L)>.05)&&(hi.fov=m?L:Ve.lerp(hi.fov,L,Math.min(1,s*8.5)),hi.updateProjectionMatrix()),rM.textContent=`${Math.round(Math.abs(_e.speed)*2.4)} KM/H`,pM((1-qt)*(_e.grindingRail?.72:I*.82),e),Ar.render()}cd();
