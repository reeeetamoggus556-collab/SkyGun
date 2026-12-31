(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ra="172",Kh=0,ol=1,Zh=2,Bc=1,zc=2,Tn=3,Xn=0,ke=1,ln=2,Vn=0,di=1,dn=2,al=3,ll=4,jh=5,ai=100,Jh=101,Qh=102,tu=103,eu=104,nu=200,iu=201,su=202,ru=203,Fo=204,ko=205,ou=206,au=207,lu=208,cu=209,hu=210,uu=211,du=212,fu=213,pu=214,Oo=0,Bo=1,zo=2,ji=3,Ho=4,Vo=5,Go=6,Wo=7,Hc=0,mu=1,gu=2,Gn=0,vu=1,_u=2,yu=3,Vc=4,xu=5,Mu=6,Su=7,Gc=300,Ji=301,Qi=302,Xo=303,Yo=304,kr=306,fi=1e3,ci=1001,qo=1002,qe=1003,bu=1004,Vs=1005,fn=1006,Vr=1007,hi=1008,Ln=1009,Wc=1010,Xc=1011,Ps=1012,Ca=1013,pi=1014,pn=1015,Os=1016,Pa=1017,La=1018,ts=1020,Yc=35902,qc=1021,$c=1022,hn=1023,Kc=1024,Zc=1025,Yi=1026,es=1027,Ia=1028,Da=1029,jc=1030,Ua=1031,Na=1033,br=33776,wr=33777,Er=33778,Tr=33779,$o=35840,Ko=35841,Zo=35842,jo=35843,Jo=36196,Qo=37492,ta=37496,ea=37808,na=37809,ia=37810,sa=37811,ra=37812,oa=37813,aa=37814,la=37815,ca=37816,ha=37817,ua=37818,da=37819,fa=37820,pa=37821,Ar=36492,ma=36494,ga=36495,Jc=36283,va=36284,_a=36285,ya=36286,wu=3200,Eu=3201,Qc=0,Tu=1,zn="",Be="srgb",ns="srgb-linear",Pr="linear",ue="srgb",Mi=7680,cl=519,Au=512,Ru=513,Cu=514,th=515,Pu=516,Lu=517,Iu=518,Du=519,xa=35044,hl="300 es",An=2e3,Lr=2001;class rs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}}const Pe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ul=1234567;const Es=Math.PI/180,Ls=180/Math.PI;function mn(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pe[r&255]+Pe[r>>8&255]+Pe[r>>16&255]+Pe[r>>24&255]+"-"+Pe[t&255]+Pe[t>>8&255]+"-"+Pe[t>>16&15|64]+Pe[t>>24&255]+"-"+Pe[e&63|128]+Pe[e>>8&255]+"-"+Pe[e>>16&255]+Pe[e>>24&255]+Pe[n&255]+Pe[n>>8&255]+Pe[n>>16&255]+Pe[n>>24&255]).toLowerCase()}function $t(r,t,e){return Math.max(t,Math.min(e,r))}function Fa(r,t){return(r%t+t)%t}function Uu(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function Nu(r,t,e){return r!==t?(e-r)/(t-r):0}function Ts(r,t,e){return(1-e)*r+e*t}function Fu(r,t,e,n){return Ts(r,t,1-Math.exp(-e*n))}function ku(r,t=1){return t-Math.abs(Fa(r,t*2)-t)}function Ou(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function Bu(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function zu(r,t){return r+Math.floor(Math.random()*(t-r+1))}function Hu(r,t){return r+Math.random()*(t-r)}function Vu(r){return r*(.5-Math.random())}function Gu(r){r!==void 0&&(ul=r);let t=ul+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Wu(r){return r*Es}function Xu(r){return r*Ls}function Yu(r){return(r&r-1)===0&&r!==0}function qu(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function $u(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Ku(r,t,e,n,i){const s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+n)/2),h=o((t+n)/2),u=s((t-n)/2),d=o((t-n)/2),f=s((n-t)/2),g=o((n-t)/2);switch(i){case"XYX":r.set(a*h,l*u,l*d,a*c);break;case"YZY":r.set(l*d,a*h,l*u,a*c);break;case"ZXZ":r.set(l*u,l*d,a*h,a*c);break;case"XZX":r.set(a*h,l*g,l*f,a*c);break;case"YXY":r.set(l*f,a*h,l*g,a*c);break;case"ZYZ":r.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function cn(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function he(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const Gr={DEG2RAD:Es,RAD2DEG:Ls,generateUUID:mn,clamp:$t,euclideanModulo:Fa,mapLinear:Uu,inverseLerp:Nu,lerp:Ts,damp:Fu,pingpong:ku,smoothstep:Ou,smootherstep:Bu,randInt:zu,randFloat:Hu,randFloatSpread:Vu,seededRandom:Gu,degToRad:Wu,radToDeg:Xu,isPowerOfTwo:Yu,ceilPowerOfTwo:qu,floorPowerOfTwo:$u,setQuaternionFromProperEuler:Ku,normalize:he,denormalize:cn};class rt{constructor(t=0,e=0){rt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Wt{constructor(t,e,n,i,s,o,a,l,c){Wt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c)}set(t,e,n,i,s,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],v=i[0],m=i[3],p=i[6],b=i[1],y=i[4],_=i[7],R=i[2],A=i[5],C=i[8];return s[0]=o*v+a*b+l*R,s[3]=o*m+a*y+l*A,s[6]=o*p+a*_+l*C,s[1]=c*v+h*b+u*R,s[4]=c*m+h*y+u*A,s[7]=c*p+h*_+u*C,s[2]=d*v+f*b+g*R,s[5]=d*m+f*y+g*A,s[8]=d*p+f*_+g*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*s*h+n*a*l+i*s*c-i*o*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*s,f=c*s-o*l,g=e*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(i*c-h*n)*v,t[2]=(a*n-i*o)*v,t[3]=d*v,t[4]=(h*e-i*l)*v,t[5]=(i*s-a*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*s)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Wr.makeScale(t,e)),this}rotate(t){return this.premultiply(Wr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Wr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Wr=new Wt;function eh(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Ir(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Zu(){const r=Ir("canvas");return r.style.display="block",r}const dl={};function Vi(r){r in dl||(dl[r]=!0,console.warn(r))}function ju(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function Ju(r){const t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Qu(r){const t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const fl=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pl=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function td(){const r={enabled:!0,workingColorSpace:ns,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ue&&(i.r=Pn(i.r),i.g=Pn(i.g),i.b=Pn(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ue&&(i.r=qi(i.r),i.g=qi(i.g),i.b=qi(i.b))),i},fromWorkingColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},toWorkingColorSpace:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===zn?Pr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[ns]:{primaries:t,whitePoint:n,transfer:Pr,toXYZ:fl,fromXYZ:pl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Be},outputColorSpaceConfig:{drawingBufferColorSpace:Be}},[Be]:{primaries:t,whitePoint:n,transfer:ue,toXYZ:fl,fromXYZ:pl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Be}}}),r}const ie=td();function Pn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function qi(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let Si;class ed{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Si===void 0&&(Si=Ir("canvas")),Si.width=t.width,Si.height=t.height;const n=Si.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Si}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ir("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Pn(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Pn(e[n]/255)*255):e[n]=Pn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let nd=0;class nh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:nd++}),this.uuid=mn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Xr(i[o].image)):s.push(Xr(i[o]))}else s=Xr(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function Xr(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?ed.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let id=0;class Ie extends rs{constructor(t=Ie.DEFAULT_IMAGE,e=Ie.DEFAULT_MAPPING,n=ci,i=ci,s=fn,o=hi,a=hn,l=Ln,c=Ie.DEFAULT_ANISOTROPY,h=zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:id++}),this.uuid=mn(),this.name="",this.source=new nh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Gc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case fi:t.x=t.x-Math.floor(t.x);break;case ci:t.x=t.x<0?0:1;break;case qo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case fi:t.y=t.y-Math.floor(t.y);break;case ci:t.y=t.y<0?0:1;break;case qo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ie.DEFAULT_IMAGE=null;Ie.DEFAULT_MAPPING=Gc;Ie.DEFAULT_ANISOTROPY=1;class de{constructor(t=0,e=0,n=0,i=1){de.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,_=(f+1)/2,R=(p+1)/2,A=(h+d)/4,C=(u+v)/4,L=(g+m)/4;return y>_&&y>R?y<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(y),i=A/n,s=C/n):_>R?_<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(_),n=A/i,s=L/i):R<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(R),n=C/s,i=L/s),this.set(n,i,s,e),this}let b=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(u-v)/b,this.z=(d-h)/b,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this.w=$t(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this.w=$t(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class sd extends rs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Ie(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const e=Object.assign({},t.texture.image);return this.texture.source=new nh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class mi extends sd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class ih extends Ie{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=qe,this.minFilter=qe,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class rd extends Ie{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=qe,this.minFilter=qe,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Bs{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const d=s[o+0],f=s[o+1],g=s[o+2],v=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==d||c!==f||h!==g){let m=1-a;const p=l*d+c*f+h*g+u*v,b=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const R=Math.sqrt(y),A=Math.atan2(R,p*b);m=Math.sin(m*A)/R,a=Math.sin(a*A)/R}const _=a*b;if(l=l*m+d*_,c=c*m+f*_,h=h*m+g*_,u=u*m+v*_,m===1-a){const R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,o){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[o],d=s[o+1],f=s[o+2],g=s[o+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(s/2),d=l(n/2),f=l(i/2),g=l(s/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(o-i)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(s-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($t(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-s*l,this._y=i*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(t=0,e=0,n=0){P.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ml.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ml.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-s*i),u=2*(s*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-s*u,this.z=i+l*u+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Yr.copy(this).projectOnVector(t),this.sub(Yr)}reflect(t){return this.sub(Yr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Yr=new P,ml=new Bs;class $n{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(sn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(sn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=sn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,sn):sn.fromBufferAttribute(s,o),sn.applyMatrix4(t.matrixWorld),this.expandByPoint(sn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Gs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Gs.copy(n.boundingBox)),Gs.applyMatrix4(t.matrixWorld),this.union(Gs)}const i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,sn),sn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(hs),Ws.subVectors(this.max,hs),bi.subVectors(t.a,hs),wi.subVectors(t.b,hs),Ei.subVectors(t.c,hs),In.subVectors(wi,bi),Dn.subVectors(Ei,wi),jn.subVectors(bi,Ei);let e=[0,-In.z,In.y,0,-Dn.z,Dn.y,0,-jn.z,jn.y,In.z,0,-In.x,Dn.z,0,-Dn.x,jn.z,0,-jn.x,-In.y,In.x,0,-Dn.y,Dn.x,0,-jn.y,jn.x,0];return!qr(e,bi,wi,Ei,Ws)||(e=[1,0,0,0,1,0,0,0,1],!qr(e,bi,wi,Ei,Ws))?!1:(Xs.crossVectors(In,Dn),e=[Xs.x,Xs.y,Xs.z],qr(e,bi,wi,Ei,Ws))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,sn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(sn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(xn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const xn=[new P,new P,new P,new P,new P,new P,new P,new P],sn=new P,Gs=new $n,bi=new P,wi=new P,Ei=new P,In=new P,Dn=new P,jn=new P,hs=new P,Ws=new P,Xs=new P,Jn=new P;function qr(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){Jn.fromArray(r,s);const a=i.x*Math.abs(Jn.x)+i.y*Math.abs(Jn.y)+i.z*Math.abs(Jn.z),l=t.dot(Jn),c=e.dot(Jn),h=n.dot(Jn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const od=new $n,us=new P,$r=new P;class os{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):od.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;us.subVectors(t,this.center);const e=us.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(us,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):($r.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(us.copy(t.center).add($r)),this.expandByPoint(us.copy(t.center).sub($r))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Mn=new P,Kr=new P,Ys=new P,Un=new P,Zr=new P,qs=new P,jr=new P;class ka{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Mn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Mn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Mn.copy(this.origin).addScaledVector(this.direction,e),Mn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Kr.copy(t).add(e).multiplyScalar(.5),Ys.copy(e).sub(t).normalize(),Un.copy(this.origin).sub(Kr);const s=t.distanceTo(e)*.5,o=-this.direction.dot(Ys),a=Un.dot(this.direction),l=-Un.dot(Ys),c=Un.lengthSq(),h=Math.abs(1-o*o);let u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=s*h,u>=0)if(d>=-g)if(d<=g){const v=1/h;u*=v,d*=v,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Kr).addScaledVector(Ys,d),f}intersectSphere(t,e){Mn.subVectors(t.center,this.origin);const n=Mn.dot(this.direction),i=Mn.dot(Mn)-n*n,s=t.radius*t.radius;if(i>s)return null;const o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(s=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Mn)!==null}intersectTriangle(t,e,n,i,s){Zr.subVectors(e,t),qs.subVectors(n,t),jr.crossVectors(Zr,qs);let o=this.direction.dot(jr),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Un.subVectors(this.origin,t);const l=a*this.direction.dot(qs.crossVectors(Un,qs));if(l<0)return null;const c=a*this.direction.dot(Zr.cross(Un));if(c<0||l+c>o)return null;const h=-a*Un.dot(jr);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Zt{constructor(t,e,n,i,s,o,a,l,c,h,u,d,f,g,v,m){Zt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c,h,u,d,f,g,v,m)}set(t,e,n,i,s,o,a,l,c,h,u,d,f,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Zt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Ti.setFromMatrixColumn(t,0).length(),s=1/Ti.setFromMatrixColumn(t,1).length(),o=1/Ti.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const d=o*h,f=o*u,g=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-v*c,e[9]=-a*l,e[2]=v-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,g=c*h,v=c*u;e[0]=d+v*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=v+d*a,e[10]=o*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,g=c*h,v=c*u;e[0]=d-v*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=v-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const d=o*h,f=o*u,g=a*h,v=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,f=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=v-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-v*u}else if(t.order==="XZY"){const d=o*l,f=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ad,t,ld)}lookAt(t,e,n){const i=this.elements;return Ge.subVectors(t,e),Ge.lengthSq()===0&&(Ge.z=1),Ge.normalize(),Nn.crossVectors(n,Ge),Nn.lengthSq()===0&&(Math.abs(n.z)===1?Ge.x+=1e-4:Ge.z+=1e-4,Ge.normalize(),Nn.crossVectors(n,Ge)),Nn.normalize(),$s.crossVectors(Ge,Nn),i[0]=Nn.x,i[4]=$s.x,i[8]=Ge.x,i[1]=Nn.y,i[5]=$s.y,i[9]=Ge.y,i[2]=Nn.z,i[6]=$s.z,i[10]=Ge.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],b=n[3],y=n[7],_=n[11],R=n[15],A=i[0],C=i[4],L=i[8],w=i[12],M=i[1],I=i[5],V=i[9],k=i[13],O=i[2],K=i[6],G=i[10],nt=i[14],W=i[3],ct=i[7],vt=i[11],wt=i[15];return s[0]=o*A+a*M+l*O+c*W,s[4]=o*C+a*I+l*K+c*ct,s[8]=o*L+a*V+l*G+c*vt,s[12]=o*w+a*k+l*nt+c*wt,s[1]=h*A+u*M+d*O+f*W,s[5]=h*C+u*I+d*K+f*ct,s[9]=h*L+u*V+d*G+f*vt,s[13]=h*w+u*k+d*nt+f*wt,s[2]=g*A+v*M+m*O+p*W,s[6]=g*C+v*I+m*K+p*ct,s[10]=g*L+v*V+m*G+p*vt,s[14]=g*w+v*k+m*nt+p*wt,s[3]=b*A+y*M+_*O+R*W,s[7]=b*C+y*I+_*K+R*ct,s[11]=b*L+y*V+_*G+R*vt,s[15]=b*w+y*k+_*nt+R*wt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+s*l*u-i*c*u-s*a*d+n*c*d+i*a*f-n*l*f)+v*(+e*l*f-e*c*d+s*o*d-i*o*f+i*c*h-s*l*h)+m*(+e*c*u-e*a*f-s*o*u+n*o*f+s*a*h-n*c*h)+p*(-i*a*h-e*l*u+e*a*d+i*o*u-n*o*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],v=t[13],m=t[14],p=t[15],b=u*m*c-v*d*c+v*l*f-a*m*f-u*l*p+a*d*p,y=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,_=h*v*c-g*u*c+g*a*f-o*v*f-h*a*p+o*u*p,R=g*u*l-h*v*l-g*a*d+o*v*d+h*a*m-o*u*m,A=e*b+n*y+i*_+s*R;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/A;return t[0]=b*C,t[1]=(v*d*s-u*m*s-v*i*f+n*m*f+u*i*p-n*d*p)*C,t[2]=(a*m*s-v*l*s+v*i*c-n*m*c-a*i*p+n*l*p)*C,t[3]=(u*l*s-a*d*s-u*i*c+n*d*c+a*i*f-n*l*f)*C,t[4]=y*C,t[5]=(h*m*s-g*d*s+g*i*f-e*m*f-h*i*p+e*d*p)*C,t[6]=(g*l*s-o*m*s-g*i*c+e*m*c+o*i*p-e*l*p)*C,t[7]=(o*d*s-h*l*s+h*i*c-e*d*c-o*i*f+e*l*f)*C,t[8]=_*C,t[9]=(g*u*s-h*v*s-g*n*f+e*v*f+h*n*p-e*u*p)*C,t[10]=(o*v*s-g*a*s+g*n*c-e*v*c-o*n*p+e*a*p)*C,t[11]=(h*a*s-o*u*s-h*n*c+e*u*c+o*n*f-e*a*f)*C,t[12]=R*C,t[13]=(h*v*i-g*u*i+g*n*d-e*v*d-h*n*m+e*u*m)*C,t[14]=(g*a*i-o*v*i-g*n*l+e*v*l+o*n*m-e*a*m)*C,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*d+e*a*d)*C,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,u=a+a,d=s*c,f=s*h,g=s*u,v=o*h,m=o*u,p=a*u,b=l*c,y=l*h,_=l*u,R=n.x,A=n.y,C=n.z;return i[0]=(1-(v+p))*R,i[1]=(f+_)*R,i[2]=(g-y)*R,i[3]=0,i[4]=(f-_)*A,i[5]=(1-(d+p))*A,i[6]=(m+b)*A,i[7]=0,i[8]=(g+y)*C,i[9]=(m-b)*C,i[10]=(1-(d+v))*C,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=Ti.set(i[0],i[1],i[2]).length();const o=Ti.set(i[4],i[5],i[6]).length(),a=Ti.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],rn.copy(this);const c=1/s,h=1/o,u=1/a;return rn.elements[0]*=c,rn.elements[1]*=c,rn.elements[2]*=c,rn.elements[4]*=h,rn.elements[5]*=h,rn.elements[6]*=h,rn.elements[8]*=u,rn.elements[9]*=u,rn.elements[10]*=u,e.setFromRotationMatrix(rn),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,o,a=An){const l=this.elements,c=2*s/(e-t),h=2*s/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i);let f,g;if(a===An)f=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Lr)f=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=An){const l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(o-s),d=(e+t)*c,f=(n+i)*h;let g,v;if(a===An)g=(o+s)*u,v=-2*u;else if(a===Lr)g=s*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ti=new P,rn=new Zt,ad=new P(0,0,0),ld=new P(1,1,1),Nn=new P,$s=new P,Ge=new P,gl=new Zt,vl=new Bs;class ze{constructor(t=0,e=0,n=0,i=ze.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin($t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin($t(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-$t(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin($t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-$t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return gl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(gl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return vl.setFromEuler(this),this.setFromQuaternion(vl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ze.DEFAULT_ORDER="XYZ";class sh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let cd=0;const _l=new P,Ai=new Bs,Sn=new Zt,Ks=new P,ds=new P,hd=new P,ud=new Bs,yl=new P(1,0,0),xl=new P(0,1,0),Ml=new P(0,0,1),Sl={type:"added"},dd={type:"removed"},Ri={type:"childadded",child:null},Jr={type:"childremoved",child:null};class xe extends rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=mn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xe.DEFAULT_UP.clone();const t=new P,e=new ze,n=new Bs,i=new P(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Zt},normalMatrix:{value:new Wt}}),this.matrix=new Zt,this.matrixWorld=new Zt,this.matrixAutoUpdate=xe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ai.setFromAxisAngle(t,e),this.quaternion.multiply(Ai),this}rotateOnWorldAxis(t,e){return Ai.setFromAxisAngle(t,e),this.quaternion.premultiply(Ai),this}rotateX(t){return this.rotateOnAxis(yl,t)}rotateY(t){return this.rotateOnAxis(xl,t)}rotateZ(t){return this.rotateOnAxis(Ml,t)}translateOnAxis(t,e){return _l.copy(t).applyQuaternion(this.quaternion),this.position.add(_l.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(yl,t)}translateY(t){return this.translateOnAxis(xl,t)}translateZ(t){return this.translateOnAxis(Ml,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Sn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ks.copy(t):Ks.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Sn.lookAt(ds,Ks,this.up):Sn.lookAt(Ks,ds,this.up),this.quaternion.setFromRotationMatrix(Sn),i&&(Sn.extractRotation(i.matrixWorld),Ai.setFromRotationMatrix(Sn),this.quaternion.premultiply(Ai.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Sl),Ri.child=t,this.dispatchEvent(Ri),Ri.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(dd),Jr.child=t,this.dispatchEvent(Jr),Jr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Sn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Sn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Sn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Sl),Ri.child=t,this.dispatchEvent(Ri),Ri.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ds,t,hd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ds,ud,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}xe.DEFAULT_UP=new P(0,1,0);xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const on=new P,bn=new P,Qr=new P,wn=new P,Ci=new P,Pi=new P,bl=new P,to=new P,eo=new P,no=new P,io=new de,so=new de,ro=new de;class tn{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),on.subVectors(t,e),i.cross(on);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){on.subVectors(i,e),bn.subVectors(n,e),Qr.subVectors(t,e);const o=on.dot(on),a=on.dot(bn),l=on.dot(Qr),c=bn.dot(bn),h=bn.dot(Qr),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return s.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,wn)===null?!1:wn.x>=0&&wn.y>=0&&wn.x+wn.y<=1}static getInterpolation(t,e,n,i,s,o,a,l){return this.getBarycoord(t,e,n,i,wn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,wn.x),l.addScaledVector(o,wn.y),l.addScaledVector(a,wn.z),l)}static getInterpolatedAttribute(t,e,n,i,s,o){return io.setScalar(0),so.setScalar(0),ro.setScalar(0),io.fromBufferAttribute(t,e),so.fromBufferAttribute(t,n),ro.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(io,s.x),o.addScaledVector(so,s.y),o.addScaledVector(ro,s.z),o}static isFrontFacing(t,e,n,i){return on.subVectors(n,e),bn.subVectors(t,e),on.cross(bn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return on.subVectors(this.c,this.b),bn.subVectors(this.a,this.b),on.cross(bn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return tn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return tn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return tn.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return tn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return tn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let o,a;Ci.subVectors(i,n),Pi.subVectors(s,n),to.subVectors(t,n);const l=Ci.dot(to),c=Pi.dot(to);if(l<=0&&c<=0)return e.copy(n);eo.subVectors(t,i);const h=Ci.dot(eo),u=Pi.dot(eo);if(h>=0&&u<=h)return e.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Ci,o);no.subVectors(t,s);const f=Ci.dot(no),g=Pi.dot(no);if(g>=0&&f<=g)return e.copy(s);const v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Pi,a);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return bl.subVectors(s,i),a=(u-h)/(u-h+(f-g)),e.copy(i).addScaledVector(bl,a);const p=1/(m+v+d);return o=v*p,a=d*p,e.copy(n).addScaledVector(Ci,o).addScaledVector(Pi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const rh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fn={h:0,s:0,l:0},Zs={h:0,s:0,l:0};function oo(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class Xt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,ie.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ie.workingColorSpace){if(t=Fa(t,1),e=$t(e,0,1),n=$t(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=oo(o,s,t+1/3),this.g=oo(o,s,t),this.b=oo(o,s,t-1/3)}return ie.toWorkingColorSpace(this,i),this}setStyle(t,e=Be){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Be){const n=rh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Pn(t.r),this.g=Pn(t.g),this.b=Pn(t.b),this}copyLinearToSRGB(t){return this.r=qi(t.r),this.g=qi(t.g),this.b=qi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Be){return ie.fromWorkingColorSpace(Le.copy(this),t),Math.round($t(Le.r*255,0,255))*65536+Math.round($t(Le.g*255,0,255))*256+Math.round($t(Le.b*255,0,255))}getHexString(t=Be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.fromWorkingColorSpace(Le.copy(this),e);const n=Le.r,i=Le.g,s=Le.b,o=Math.max(n,i,s),a=Math.min(n,i,s);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ie.workingColorSpace){return ie.fromWorkingColorSpace(Le.copy(this),e),t.r=Le.r,t.g=Le.g,t.b=Le.b,t}getStyle(t=Be){ie.fromWorkingColorSpace(Le.copy(this),t);const e=Le.r,n=Le.g,i=Le.b;return t!==Be?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Fn),this.setHSL(Fn.h+t,Fn.s+e,Fn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Fn),t.getHSL(Zs);const n=Ts(Fn.h,Zs.h,e),i=Ts(Fn.s,Zs.s,e),s=Ts(Fn.l,Zs.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Le=new Xt;Xt.NAMES=rh;let fd=0;class _i extends rs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=mn(),this.name="",this.type="Material",this.blending=di,this.side=Xn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fo,this.blendDst=ko,this.blendEquation=ai,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=ji,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mi,this.stencilZFail=Mi,this.stencilZPass=Mi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==di&&(n.blending=this.blending),this.side!==Xn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Fo&&(n.blendSrc=this.blendSrc),this.blendDst!==ko&&(n.blendDst=this.blendDst),this.blendEquation!==ai&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ji&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Mi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Mi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Mi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(e){const s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Wn extends _i{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ze,this.combine=Hc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Se=new P,js=new rt;class Re{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=xa,this.updateRanges=[],this.gpuType=pn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)js.fromBufferAttribute(this,e),js.applyMatrix3(t),this.setXY(e,js.x,js.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=cn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=he(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=cn(e,this.array)),e}setX(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=cn(e,this.array)),e}setY(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=cn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=cn(e,this.array)),e}setW(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),n=he(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),n=he(n,this.array),i=he(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),n=he(n,this.array),i=he(i,this.array),s=he(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==xa&&(t.usage=this.usage),t}}class oh extends Re{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class ah extends Re{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ve extends Re{constructor(t,e,n){super(new Float32Array(t),e,n)}}let pd=0;const je=new Zt,ao=new xe,Li=new P,We=new $n,fs=new $n,Te=new P;class De extends rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=mn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(eh(t)?ah:oh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Wt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return je.makeRotationFromQuaternion(t),this.applyMatrix4(je),this}rotateX(t){return je.makeRotationX(t),this.applyMatrix4(je),this}rotateY(t){return je.makeRotationY(t),this.applyMatrix4(je),this}rotateZ(t){return je.makeRotationZ(t),this.applyMatrix4(je),this}translate(t,e,n){return je.makeTranslation(t,e,n),this.applyMatrix4(je),this}scale(t,e,n){return je.makeScale(t,e,n),this.applyMatrix4(je),this}lookAt(t){return ao.lookAt(t),ao.updateMatrix(),this.applyMatrix4(ao.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Li).negate(),this.translate(Li.x,Li.y,Li.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ve(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $n);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];We.setFromBufferAttribute(s),this.morphTargetsRelative?(Te.addVectors(this.boundingBox.min,We.min),this.boundingBox.expandByPoint(Te),Te.addVectors(this.boundingBox.max,We.max),this.boundingBox.expandByPoint(Te)):(this.boundingBox.expandByPoint(We.min),this.boundingBox.expandByPoint(We.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new os);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){const n=this.boundingSphere.center;if(We.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];fs.setFromBufferAttribute(a),this.morphTargetsRelative?(Te.addVectors(We.min,fs.min),We.expandByPoint(Te),Te.addVectors(We.max,fs.max),We.expandByPoint(Te)):(We.expandByPoint(fs.min),We.expandByPoint(fs.max))}We.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)Te.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Te));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Te.fromBufferAttribute(a,c),l&&(Li.fromBufferAttribute(t,c),Te.add(Li)),i=Math.max(i,n.distanceToSquared(Te))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Re(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let L=0;L<n.count;L++)a[L]=new P,l[L]=new P;const c=new P,h=new P,u=new P,d=new rt,f=new rt,g=new rt,v=new P,m=new P;function p(L,w,M){c.fromBufferAttribute(n,L),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,M),d.fromBufferAttribute(s,L),f.fromBufferAttribute(s,w),g.fromBufferAttribute(s,M),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const I=1/(f.x*g.y-g.x*f.y);isFinite(I)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(I),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(I),a[L].add(v),a[w].add(v),a[M].add(v),l[L].add(m),l[w].add(m),l[M].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let L=0,w=b.length;L<w;++L){const M=b[L],I=M.start,V=M.count;for(let k=I,O=I+V;k<O;k+=3)p(t.getX(k+0),t.getX(k+1),t.getX(k+2))}const y=new P,_=new P,R=new P,A=new P;function C(L){R.fromBufferAttribute(i,L),A.copy(R);const w=a[L];y.copy(w),y.sub(R.multiplyScalar(R.dot(w))).normalize(),_.crossVectors(A,w);const I=_.dot(l[L])<0?-1:1;o.setXYZW(L,y.x,y.y,y.z,I)}for(let L=0,w=b.length;L<w;++L){const M=b[L],I=M.start,V=M.count;for(let k=I,O=I+V;k<O;k+=3)C(t.getX(k+0)),C(t.getX(k+1)),C(t.getX(k+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Re(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new P,s=new P,o=new P,a=new P,l=new P,c=new P,h=new P,u=new P;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Te.fromBufferAttribute(t,e),Te.normalize(),t.setXYZ(e,Te.x,Te.y,Te.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new Re(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new De,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const wl=new Zt,Qn=new ka,Js=new os,El=new P,Qs=new P,tr=new P,er=new P,lo=new P,nr=new P,Tl=new P,ir=new P;class Tt extends xe{constructor(t=new De,e=new Wn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(s&&a){nr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=a[l],u=s[l];h!==0&&(lo.fromBufferAttribute(u,t),o?nr.addScaledVector(lo,h):nr.addScaledVector(lo.sub(e),h))}e.add(nr)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Js.copy(n.boundingSphere),Js.applyMatrix4(s),Qn.copy(t.ray).recast(t.near),!(Js.containsPoint(Qn.origin)===!1&&(Qn.intersectSphere(Js,El)===null||Qn.origin.distanceToSquared(El)>(t.far-t.near)**2))&&(wl.copy(s).invert(),Qn.copy(t.ray).applyMatrix4(wl),!(n.boundingBox!==null&&Qn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Qn)))}_computeIntersections(t,e,n){let i;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=o[m.materialIndex],b=Math.max(m.start,f.start),y=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=b,R=y;_<R;_+=3){const A=a.getX(_),C=a.getX(_+1),L=a.getX(_+2);i=sr(this,p,t,n,c,h,u,A,C,L),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const b=a.getX(m),y=a.getX(m+1),_=a.getX(m+2);i=sr(this,o,t,n,c,h,u,b,y,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=o[m.materialIndex],b=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=b,R=y;_<R;_+=3){const A=_,C=_+1,L=_+2;i=sr(this,p,t,n,c,h,u,A,C,L),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const b=m,y=m+1,_=m+2;i=sr(this,o,t,n,c,h,u,b,y,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function md(r,t,e,n,i,s,o,a){let l;if(t.side===ke?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,t.side===Xn,a),l===null)return null;ir.copy(a),ir.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(ir);return c<e.near||c>e.far?null:{distance:c,point:ir.clone(),object:r}}function sr(r,t,e,n,i,s,o,a,l,c){r.getVertexPosition(a,Qs),r.getVertexPosition(l,tr),r.getVertexPosition(c,er);const h=md(r,t,e,n,Qs,tr,er,Tl);if(h){const u=new P;tn.getBarycoord(Tl,Qs,tr,er,u),i&&(h.uv=tn.getInterpolatedAttribute(i,a,l,c,u,new rt)),s&&(h.uv1=tn.getInterpolatedAttribute(s,a,l,c,u,new rt)),o&&(h.normal=tn.getInterpolatedAttribute(o,a,l,c,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new P,materialIndex:0};tn.getNormal(Qs,tr,er,d.normal),h.face=d,h.barycoord=u}return h}class pe extends De{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};const a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,s,0),g("z","y","x",1,-1,n,e,-t,o,s,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new ve(c,3)),this.setAttribute("normal",new ve(h,3)),this.setAttribute("uv",new ve(u,2));function g(v,m,p,b,y,_,R,A,C,L,w){const M=_/C,I=R/L,V=_/2,k=R/2,O=A/2,K=C+1,G=L+1;let nt=0,W=0;const ct=new P;for(let vt=0;vt<G;vt++){const wt=vt*I-k;for(let Vt=0;Vt<K;Vt++){const oe=Vt*M-V;ct[v]=oe*b,ct[m]=wt*y,ct[p]=O,c.push(ct.x,ct.y,ct.z),ct[v]=0,ct[m]=0,ct[p]=A>0?1:-1,h.push(ct.x,ct.y,ct.z),u.push(Vt/C),u.push(1-vt/L),nt+=1}}for(let vt=0;vt<L;vt++)for(let wt=0;wt<C;wt++){const Vt=d+wt+K*vt,oe=d+wt+K*(vt+1),$=d+(wt+1)+K*(vt+1),ot=d+(wt+1)+K*vt;l.push(Vt,oe,ot),l.push(oe,$,ot),W+=6}a.addGroup(f,W,w),f+=W,d+=nt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pe(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function is(r){const t={};for(const e in r){t[e]={};for(const n in r[e]){const i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Fe(r){const t={};for(let e=0;e<r.length;e++){const n=is(r[e]);for(const i in n)t[i]=n[i]}return t}function gd(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function lh(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}const vd={clone:is,merge:Fe};var _d=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Yn extends _i{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_d,this.fragmentShader=yd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=is(t.uniforms),this.uniformsGroups=gd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class ch extends xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Zt,this.projectionMatrix=new Zt,this.projectionMatrixInverse=new Zt,this.coordinateSystem=An}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const kn=new P,Al=new rt,Rl=new rt;class Ye extends ch{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ls*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Es*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ls*2*Math.atan(Math.tan(Es*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){kn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(kn.x,kn.y).multiplyScalar(-t/kn.z),kn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(kn.x,kn.y).multiplyScalar(-t/kn.z)}getViewSize(t,e){return this.getViewBounds(t,Al,Rl),e.subVectors(Rl,Al)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Es*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ii=-90,Di=1;class xd extends xe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Ye(Ii,Di,t,e);i.layers=this.layers,this.add(i);const s=new Ye(Ii,Di,t,e);s.layers=this.layers,this.add(s);const o=new Ye(Ii,Di,t,e);o.layers=this.layers,this.add(o);const a=new Ye(Ii,Di,t,e);a.layers=this.layers,this.add(a);const l=new Ye(Ii,Di,t,e);l.layers=this.layers,this.add(l);const c=new Ye(Ii,Di,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,l]=e;for(const c of e)this.remove(c);if(t===An)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Lr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class hh extends Ie{constructor(t,e,n,i,s,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ji,super(t,e,n,i,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Md extends mi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new hh(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:fn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new pe(5,5,5),s=new Yn({name:"CubemapFromEquirect",uniforms:is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ke,blending:Vn});s.uniforms.tEquirect.value=e;const o=new Tt(i,s),a=e.minFilter;return e.minFilter===hi&&(e.minFilter=fn),new xd(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}}class Oa{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Xt(t),this.near=e,this.far=n}clone(){return new Oa(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Sd extends xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ze,this.environmentIntensity=1,this.environmentRotation=new ze,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class bd{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=xa,this.updateRanges=[],this.version=0,this.uuid=mn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ne=new P;class Dr{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix4(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyNormalMatrix(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.transformDirection(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=cn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=he(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=cn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=cn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=cn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=cn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),n=he(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),n=he(n,this.array),i=he(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),n=he(n,this.array),i=he(i,this.array),s=he(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new Re(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Dr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Rn extends _i{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ui;const ps=new P,Ni=new P,Fi=new P,ki=new rt,ms=new rt,uh=new Zt,rr=new P,gs=new P,or=new P,Cl=new rt,co=new rt,Pl=new rt;class Cn extends xe{constructor(t=new Rn){if(super(),this.isSprite=!0,this.type="Sprite",Ui===void 0){Ui=new De;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new bd(e,5);Ui.setIndex([0,1,2,0,2,3]),Ui.setAttribute("position",new Dr(n,3,0,!1)),Ui.setAttribute("uv",new Dr(n,2,3,!1))}this.geometry=Ui,this.material=t,this.center=new rt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ni.setFromMatrixScale(this.matrixWorld),uh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Fi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ni.multiplyScalar(-Fi.z);const n=this.material.rotation;let i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));const o=this.center;ar(rr.set(-.5,-.5,0),Fi,o,Ni,i,s),ar(gs.set(.5,-.5,0),Fi,o,Ni,i,s),ar(or.set(.5,.5,0),Fi,o,Ni,i,s),Cl.set(0,0),co.set(1,0),Pl.set(1,1);let a=t.ray.intersectTriangle(rr,gs,or,!1,ps);if(a===null&&(ar(gs.set(-.5,.5,0),Fi,o,Ni,i,s),co.set(0,1),a=t.ray.intersectTriangle(rr,or,gs,!1,ps),a===null))return;const l=t.ray.origin.distanceTo(ps);l<t.near||l>t.far||e.push({distance:l,point:ps.clone(),uv:tn.getInterpolation(ps,rr,gs,or,Cl,co,Pl,new rt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function ar(r,t,e,n,i,s){ki.subVectors(r,e).addScalar(.5).multiply(n),i!==void 0?(ms.x=s*ki.x-i*ki.y,ms.y=i*ki.x+s*ki.y):ms.copy(ki),r.copy(t),r.x+=ms.x,r.y+=ms.y,r.applyMatrix4(uh)}class wd extends Ie{constructor(t=null,e=1,n=1,i,s,o,a,l,c=qe,h=qe,u,d){super(null,o,a,l,c,h,i,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ll extends Re{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Oi=new Zt,Il=new Zt,lr=[],Dl=new $n,Ed=new Zt,vs=new Tt,_s=new os;class Td extends Tt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ll(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Ed)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new $n),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Oi),Dl.copy(t.boundingBox).applyMatrix4(Oi),this.boundingBox.union(Dl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new os),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Oi),_s.copy(t.boundingSphere).applyMatrix4(Oi),this.boundingSphere.union(_s)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(vs.geometry=this.geometry,vs.material=this.material,vs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_s.copy(this.boundingSphere),_s.applyMatrix4(n),t.ray.intersectsSphere(_s)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Oi),Il.multiplyMatrices(n,Oi),vs.matrixWorld=Il,vs.raycast(t,lr);for(let o=0,a=lr.length;o<a;o++){const l=lr[o];l.instanceId=s,l.object=this,e.push(l)}lr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ll(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new wd(new Float32Array(i*this.count),i,this.count,Ia,pn));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const ho=new P,Ad=new P,Rd=new Wt;class si{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=ho.subVectors(n,e).cross(Ad.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ho),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Rd.getNormalMatrix(t),i=this.coplanarPoint(ho).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ti=new os,cr=new P;class Ba{constructor(t=new si,e=new si,n=new si,i=new si,s=new si,o=new si){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=An){const n=this.planes,i=t.elements,s=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],f=i[8],g=i[9],v=i[10],m=i[11],p=i[12],b=i[13],y=i[14],_=i[15];if(n[0].setComponents(l-s,d-c,m-f,_-p).normalize(),n[1].setComponents(l+s,d+c,m+f,_+p).normalize(),n[2].setComponents(l+o,d+h,m+g,_+b).normalize(),n[3].setComponents(l-o,d-h,m-g,_-b).normalize(),n[4].setComponents(l-a,d-u,m-v,_-y).normalize(),e===An)n[5].setComponents(l+a,d+u,m+v,_+y).normalize();else if(e===Lr)n[5].setComponents(a,u,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ti.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ti.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ti)}intersectsSprite(t){return ti.center.set(0,0,0),ti.radius=.7071067811865476,ti.applyMatrix4(t.matrixWorld),this.intersectsSphere(ti)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(cr.x=i.normal.x>0?t.max.x:t.min.x,cr.y=i.normal.y>0?t.max.y:t.min.y,cr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(cr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class dh extends _i{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Ur=new P,Nr=new P,Ul=new Zt,ys=new ka,hr=new os,uo=new P,Nl=new P;class fh extends xe{constructor(t=new De,e=new dh){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)Ur.fromBufferAttribute(e,i-1),Nr.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Ur.distanceTo(Nr);t.setAttribute("lineDistance",new ve(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hr.copy(n.boundingSphere),hr.applyMatrix4(i),hr.radius+=s,t.ray.intersectsSphere(hr)===!1)return;Ul.copy(i).invert(),ys.copy(t.ray).applyMatrix4(Ul);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let v=f,m=g-1;v<m;v+=c){const p=h.getX(v),b=h.getX(v+1),y=ur(this,t,ys,l,p,b);y&&e.push(y)}if(this.isLineLoop){const v=h.getX(g-1),m=h.getX(f),p=ur(this,t,ys,l,v,m);p&&e.push(p)}}else{const f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let v=f,m=g-1;v<m;v+=c){const p=ur(this,t,ys,l,v,v+1);p&&e.push(p)}if(this.isLineLoop){const v=ur(this,t,ys,l,g-1,f);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function ur(r,t,e,n,i,s){const o=r.geometry.attributes.position;if(Ur.fromBufferAttribute(o,i),Nr.fromBufferAttribute(o,s),e.distanceSqToSegment(Ur,Nr,uo,Nl)>n)return;uo.applyMatrix4(r.matrixWorld);const l=t.ray.origin.distanceTo(uo);if(!(l<t.near||l>t.far))return{distance:l,point:Nl.clone().applyMatrix4(r.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:r}}class re extends xe{constructor(){super(),this.isGroup=!0,this.type="Group"}}class Cd extends Ie{constructor(t,e,n,i,s,o,a,l,c){super(t,e,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ph extends Ie{constructor(t,e,n,i,s,o,a,l,c,h=Yi){if(h!==Yi&&h!==es)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Yi&&(n=pi),n===void 0&&h===es&&(n=ts),super(null,i,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:qe,this.minFilter=l!==void 0?l:qe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class vn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const s=n.length;let o;e?o=e:o=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);const h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);const o=this.getPoint(i),a=this.getPoint(s),l=e||(o.isVector2?new rt:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new P,i=[],s=[],o=[],a=new P,l=new Zt;for(let f=0;f<=t;f++){const g=f/t;i[f]=this.getTangentAt(g,new P)}s[0]=new P,o[0]=new P;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos($t(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(i[f],s[f])}if(e===!0){let f=Math.acos($t(s[0].dot(s[t]),-1,1));f/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(f=-f);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(i[g],f*g)),o[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class za extends vn{constructor(t=0,e=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new rt){const n=e,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);const a=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Pd extends za{constructor(t,e,n,i,s,o){super(t,e,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Ha(){let r=0,t=0,e=0,n=0;function i(s,o,a,l){r=s,t=a,e=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let d=(o-s)/c-(a-s)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(s){const o=s*s,a=o*s;return r+t*s+e*o+n*a}}}const dr=new P,fo=new Ha,po=new Ha,mo=new Ha;class Ld extends vn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new P){const n=e,i=this.points,s=i.length,o=(s-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%s]:(dr.subVectors(i[0],i[1]).add(i[0]),c=dr);const u=i[a%s],d=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(dr.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=dr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),fo.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,v,m),po.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,v,m),mo.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(fo.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),po.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),mo.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(fo.calc(l),po.calc(l),mo.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new P().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Fl(r,t,e,n,i){const s=(n-t)*.5,o=(i-e)*.5,a=r*r,l=r*a;return(2*e-2*n+s+o)*l+(-3*e+3*n-2*s-o)*a+s*r+e}function Id(r,t){const e=1-r;return e*e*t}function Dd(r,t){return 2*(1-r)*r*t}function Ud(r,t){return r*r*t}function As(r,t,e,n){return Id(r,t)+Dd(r,e)+Ud(r,n)}function Nd(r,t){const e=1-r;return e*e*e*t}function Fd(r,t){const e=1-r;return 3*e*e*r*t}function kd(r,t){return 3*(1-r)*r*r*t}function Od(r,t){return r*r*r*t}function Rs(r,t,e,n,i){return Nd(r,t)+Fd(r,e)+kd(r,n)+Od(r,i)}class mh extends vn{constructor(t=new rt,e=new rt,n=new rt,i=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new rt){const n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Rs(t,i.x,s.x,o.x,a.x),Rs(t,i.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Bd extends vn{constructor(t=new P,e=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new P){const n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Rs(t,i.x,s.x,o.x,a.x),Rs(t,i.y,s.y,o.y,a.y),Rs(t,i.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class gh extends vn{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class zd extends vn{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class vh extends vn{constructor(t=new rt,e=new rt,n=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new rt){const n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(As(t,i.x,s.x,o.x),As(t,i.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Hd extends vn{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){const n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(As(t,i.x,s.x,o.x),As(t,i.y,s.y,o.y),As(t,i.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class _h extends vn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){const n=e,i=this.points,s=(i.length-1)*t,o=Math.floor(s),a=s-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Fl(a,l.x,c.x,h.x,u.x),Fl(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new rt().fromArray(i))}return this}}var Ma=Object.freeze({__proto__:null,ArcCurve:Pd,CatmullRomCurve3:Ld,CubicBezierCurve:mh,CubicBezierCurve3:Bd,EllipseCurve:za,LineCurve:gh,LineCurve3:zd,QuadraticBezierCurve:vh,QuadraticBezierCurve3:Hd,SplineCurve:_h});class Vd extends vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ma[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let s=0;for(;s<i.length;){if(i[s]>=n){const o=i[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,s=this.curves;i<s.length;i++){const o=s[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new Ma[i.type]().fromJSON(i))}return this}}class kl extends Vd{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new gh(this.currentPoint.clone(),new rt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const s=new vh(this.currentPoint.clone(),new rt(t,e),new rt(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,o){const a=new mh(this.currentPoint.clone(),new rt(t,e),new rt(n,i),new rt(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new _h(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,s,o),this}absarc(t,e,n,i,s,o){return this.absellipse(t,e,n,n,i,s,o),this}ellipse(t,e,n,i,s,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,s,o,a,l),this}absellipse(t,e,n,i,s,o,a,l){const c=new za(t,e,n,i,s,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Xe extends De{constructor(t=1,e=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const h=[],u=[],d=[],f=[];let g=0;const v=[],m=n/2;let p=0;b(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ve(u,3)),this.setAttribute("normal",new ve(d,3)),this.setAttribute("uv",new ve(f,2));function b(){const _=new P,R=new P;let A=0;const C=(e-t)/n;for(let L=0;L<=s;L++){const w=[],M=L/s,I=M*(e-t)+t;for(let V=0;V<=i;V++){const k=V/i,O=k*l+a,K=Math.sin(O),G=Math.cos(O);R.x=I*K,R.y=-M*n+m,R.z=I*G,u.push(R.x,R.y,R.z),_.set(K,C,G).normalize(),d.push(_.x,_.y,_.z),f.push(k,1-M),w.push(g++)}v.push(w)}for(let L=0;L<i;L++)for(let w=0;w<s;w++){const M=v[w][L],I=v[w+1][L],V=v[w+1][L+1],k=v[w][L+1];(t>0||w!==0)&&(h.push(M,I,k),A+=3),(e>0||w!==s-1)&&(h.push(I,V,k),A+=3)}c.addGroup(p,A,0),p+=A}function y(_){const R=g,A=new rt,C=new P;let L=0;const w=_===!0?t:e,M=_===!0?1:-1;for(let V=1;V<=i;V++)u.push(0,m*M,0),d.push(0,M,0),f.push(.5,.5),g++;const I=g;for(let V=0;V<=i;V++){const O=V/i*l+a,K=Math.cos(O),G=Math.sin(O);C.x=w*G,C.y=m*M,C.z=w*K,u.push(C.x,C.y,C.z),d.push(0,M,0),A.x=K*.5+.5,A.y=G*.5*M+.5,f.push(A.x,A.y),g++}for(let V=0;V<i;V++){const k=R+V,O=I+V;_===!0?h.push(O,O+1,k):h.push(O+1,O,k),L+=3}c.addGroup(p,L,_===!0?1:2),p+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xe(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Va extends De{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const s=[],o=[];a(i),c(n),h(),this.setAttribute("position",new ve(s,3)),this.setAttribute("normal",new ve(s.slice(),3)),this.setAttribute("uv",new ve(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(b){const y=new P,_=new P,R=new P;for(let A=0;A<e.length;A+=3)f(e[A+0],y),f(e[A+1],_),f(e[A+2],R),l(y,_,R,b)}function l(b,y,_,R){const A=R+1,C=[];for(let L=0;L<=A;L++){C[L]=[];const w=b.clone().lerp(_,L/A),M=y.clone().lerp(_,L/A),I=A-L;for(let V=0;V<=I;V++)V===0&&L===A?C[L][V]=w:C[L][V]=w.clone().lerp(M,V/I)}for(let L=0;L<A;L++)for(let w=0;w<2*(A-L)-1;w++){const M=Math.floor(w/2);w%2===0?(d(C[L][M+1]),d(C[L+1][M]),d(C[L][M])):(d(C[L][M+1]),d(C[L+1][M+1]),d(C[L+1][M]))}}function c(b){const y=new P;for(let _=0;_<s.length;_+=3)y.x=s[_+0],y.y=s[_+1],y.z=s[_+2],y.normalize().multiplyScalar(b),s[_+0]=y.x,s[_+1]=y.y,s[_+2]=y.z}function h(){const b=new P;for(let y=0;y<s.length;y+=3){b.x=s[y+0],b.y=s[y+1],b.z=s[y+2];const _=m(b)/2/Math.PI+.5,R=p(b)/Math.PI+.5;o.push(_,1-R)}g(),u()}function u(){for(let b=0;b<o.length;b+=6){const y=o[b+0],_=o[b+2],R=o[b+4],A=Math.max(y,_,R),C=Math.min(y,_,R);A>.9&&C<.1&&(y<.2&&(o[b+0]+=1),_<.2&&(o[b+2]+=1),R<.2&&(o[b+4]+=1))}}function d(b){s.push(b.x,b.y,b.z)}function f(b,y){const _=b*3;y.x=t[_+0],y.y=t[_+1],y.z=t[_+2]}function g(){const b=new P,y=new P,_=new P,R=new P,A=new rt,C=new rt,L=new rt;for(let w=0,M=0;w<s.length;w+=9,M+=6){b.set(s[w+0],s[w+1],s[w+2]),y.set(s[w+3],s[w+4],s[w+5]),_.set(s[w+6],s[w+7],s[w+8]),A.set(o[M+0],o[M+1]),C.set(o[M+2],o[M+3]),L.set(o[M+4],o[M+5]),R.copy(b).add(y).add(_).divideScalar(3);const I=m(R);v(A,M+0,b,I),v(C,M+2,y,I),v(L,M+4,_,I)}}function v(b,y,_,R){R<0&&b.x===1&&(o[y]=b.x-1),_.x===0&&_.z===0&&(o[y]=R/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Va(t.vertices,t.indices,t.radius,t.details)}}class Is extends kl{constructor(t){super(t),this.uuid=mn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new kl().fromJSON(i))}return this}}const Gd={triangulate:function(r,t,e=2){const n=t&&t.length,i=n?t[0]*e:r.length;let s=yh(r,0,i,e,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,c,h,u,d,f;if(n&&(s=$d(r,t,s,e)),r.length>80*e){a=c=r[0],l=h=r[1];for(let g=e;g<i;g+=e)u=r[g],d=r[g+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return Ds(s,o,e,a,l,f,0),o}};function yh(r,t,e,n,i){let s,o;if(i===of(r,t,e,n)>0)for(s=t;s<e;s+=n)o=Ol(s,r[s],r[s+1],o);else for(s=e-n;s>=t;s-=n)o=Ol(s,r[s],r[s+1],o);return o&&Or(o,o.next)&&(Ns(o),o=o.next),o}function gi(r,t){if(!r)return r;t||(t=r);let e=r,n;do if(n=!1,!e.steiner&&(Or(e,e.next)||ge(e.prev,e,e.next)===0)){if(Ns(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ds(r,t,e,n,i,s,o){if(!r)return;!o&&s&&Qd(r,n,i,s);let a=r,l,c;for(;r.prev!==r.next;){if(l=r.prev,c=r.next,s?Xd(r,n,i,s):Wd(r)){t.push(l.i/e|0),t.push(r.i/e|0),t.push(c.i/e|0),Ns(r),r=c.next,a=c.next;continue}if(r=c,r===a){o?o===1?(r=Yd(gi(r),t,e),Ds(r,t,e,n,i,s,2)):o===2&&qd(r,t,e,n,i,s):Ds(gi(r),t,e,n,i,s,1);break}}}function Wd(r){const t=r.prev,e=r,n=r.next;if(ge(t,e,n)>=0)return!1;const i=t.x,s=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=i<s?i<o?i:o:s<o?s:o,u=a<l?a<c?a:c:l<c?l:c,d=i>s?i>o?i:o:s>o?s:o,f=a>l?a>c?a:c:l>c?l:c;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Wi(i,a,s,l,o,c,g.x,g.y)&&ge(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Xd(r,t,e,n){const i=r.prev,s=r,o=r.next;if(ge(i,s,o)>=0)return!1;const a=i.x,l=s.x,c=o.x,h=i.y,u=s.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,v=a>l?a>c?a:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,p=Sa(f,g,t,e,n),b=Sa(v,m,t,e,n);let y=r.prevZ,_=r.nextZ;for(;y&&y.z>=p&&_&&_.z<=b;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=m&&y!==i&&y!==o&&Wi(a,h,l,u,c,d,y.x,y.y)&&ge(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=f&&_.x<=v&&_.y>=g&&_.y<=m&&_!==i&&_!==o&&Wi(a,h,l,u,c,d,_.x,_.y)&&ge(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=p;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=m&&y!==i&&y!==o&&Wi(a,h,l,u,c,d,y.x,y.y)&&ge(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=b;){if(_.x>=f&&_.x<=v&&_.y>=g&&_.y<=m&&_!==i&&_!==o&&Wi(a,h,l,u,c,d,_.x,_.y)&&ge(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Yd(r,t,e){let n=r;do{const i=n.prev,s=n.next.next;!Or(i,s)&&xh(i,n,n.next,s)&&Us(i,s)&&Us(s,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(s.i/e|0),Ns(n),Ns(n.next),n=r=s),n=n.next}while(n!==r);return gi(n)}function qd(r,t,e,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&nf(o,a)){let l=Mh(o,a);o=gi(o,o.next),l=gi(l,l.next),Ds(o,t,e,n,i,s,0),Ds(l,t,e,n,i,s,0);return}a=a.next}o=o.next}while(o!==r)}function $d(r,t,e,n){const i=[];let s,o,a,l,c;for(s=0,o=t.length;s<o;s++)a=t[s]*n,l=s<o-1?t[s+1]*n:r.length,c=yh(r,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(ef(c));for(i.sort(Kd),s=0;s<i.length;s++)e=Zd(i[s],e);return e}function Kd(r,t){return r.x-t.x}function Zd(r,t){const e=jd(r,t);if(!e)return t;const n=Mh(e,r);return gi(n,n.next),gi(e,e.next)}function jd(r,t){let e=t,n=-1/0,i;const s=r.x,o=r.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=s&&d>n&&(n=d,i=e.x<e.next.x?e:e.next,d===s))return i}e=e.next}while(e!==t);if(!i)return null;const a=i,l=i.x,c=i.y;let h=1/0,u;e=i;do s>=e.x&&e.x>=l&&s!==e.x&&Wi(o<c?s:n,o,l,c,o<c?n:s,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(s-e.x),Us(e,r)&&(u<h||u===h&&(e.x>i.x||e.x===i.x&&Jd(i,e)))&&(i=e,h=u)),e=e.next;while(e!==a);return i}function Jd(r,t){return ge(r.prev,r,t.prev)<0&&ge(t.next,r,r.next)<0}function Qd(r,t,e,n){let i=r;do i.z===0&&(i.z=Sa(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,tf(i)}function tf(r){let t,e,n,i,s,o,a,l,c=1;do{for(e=r,r=null,s=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;e=n}s.nextZ=null,c*=2}while(o>1);return r}function Sa(r,t,e,n,i){return r=(r-e)*i|0,t=(t-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function ef(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function Wi(r,t,e,n,i,s,o,a){return(i-o)*(t-a)>=(r-o)*(s-a)&&(r-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(i-o)*(n-a)}function nf(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!sf(r,t)&&(Us(r,t)&&Us(t,r)&&rf(r,t)&&(ge(r.prev,r,t.prev)||ge(r,t.prev,t))||Or(r,t)&&ge(r.prev,r,r.next)>0&&ge(t.prev,t,t.next)>0)}function ge(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function Or(r,t){return r.x===t.x&&r.y===t.y}function xh(r,t,e,n){const i=pr(ge(r,t,e)),s=pr(ge(r,t,n)),o=pr(ge(e,n,r)),a=pr(ge(e,n,t));return!!(i!==s&&o!==a||i===0&&fr(r,e,t)||s===0&&fr(r,n,t)||o===0&&fr(e,r,n)||a===0&&fr(e,t,n))}function fr(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function pr(r){return r>0?1:r<0?-1:0}function sf(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&xh(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function Us(r,t){return ge(r.prev,r,r.next)<0?ge(r,t,r.next)>=0&&ge(r,r.prev,t)>=0:ge(r,t,r.prev)<0||ge(r,r.next,t)<0}function rf(r,t){let e=r,n=!1;const i=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==r);return n}function Mh(r,t){const e=new ba(r.i,r.x,r.y),n=new ba(t.i,t.x,t.y),i=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function Ol(r,t,e,n){const i=new ba(r,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ns(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function ba(r,t,e){this.i=r,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function of(r,t,e,n){let i=0;for(let s=t,o=e-n;s<e;s+=n)i+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return i}class Cs{static area(t){const e=t.length;let n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return Cs.area(t)<0}static triangulateShape(t,e){const n=[],i=[],s=[];Bl(t),zl(n,t);let o=t.length;e.forEach(Bl);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,zl(n,e[l]);const a=Gd.triangulate(n,i);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function Bl(r){const t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function zl(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}class Ga extends De{constructor(t=new Is([new rt(.5,.5),new rt(-.5,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],s=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new ve(i,3)),this.setAttribute("uv",new ve(s,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:af;let y,_=!1,R,A,C,L;p&&(y=p.getSpacedPoints(h),_=!0,d=!1,R=p.computeFrenetFrames(h,!1),A=new P,C=new P,L=new P),d||(m=0,f=0,g=0,v=0);const w=a.extractPoints(c);let M=w.shape;const I=w.holes;if(!Cs.isClockWise(M)){M=M.reverse();for(let j=0,it=I.length;j<it;j++){const T=I[j];Cs.isClockWise(T)&&(I[j]=T.reverse())}}const k=Cs.triangulateShape(M,I),O=M;for(let j=0,it=I.length;j<it;j++){const T=I[j];M=M.concat(T)}function K(j,it,T){return it||console.error("THREE.ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(it,T)}const G=M.length,nt=k.length;function W(j,it,T){let Rt,Q,yt;const st=j.x-it.x,Nt=j.y-it.y,pt=T.x-j.x,E=T.y-j.y,x=st*st+Nt*Nt,F=st*E-Nt*pt;if(Math.abs(F)>Number.EPSILON){const Y=Math.sqrt(x),J=Math.sqrt(pt*pt+E*E),q=it.x-Nt/Y,At=it.y+st/Y,ut=T.x-E/J,_t=T.y+pt/J,Kt=((ut-q)*E-(_t-At)*pt)/(st*E-Nt*pt);Rt=q+st*Kt-j.x,Q=At+Nt*Kt-j.y;const et=Rt*Rt+Q*Q;if(et<=2)return new rt(Rt,Q);yt=Math.sqrt(et/2)}else{let Y=!1;st>Number.EPSILON?pt>Number.EPSILON&&(Y=!0):st<-Number.EPSILON?pt<-Number.EPSILON&&(Y=!0):Math.sign(Nt)===Math.sign(E)&&(Y=!0),Y?(Rt=-Nt,Q=st,yt=Math.sqrt(x)):(Rt=st,Q=Nt,yt=Math.sqrt(x/2))}return new rt(Rt/yt,Q/yt)}const ct=[];for(let j=0,it=O.length,T=it-1,Rt=j+1;j<it;j++,T++,Rt++)T===it&&(T=0),Rt===it&&(Rt=0),ct[j]=W(O[j],O[T],O[Rt]);const vt=[];let wt,Vt=ct.concat();for(let j=0,it=I.length;j<it;j++){const T=I[j];wt=[];for(let Rt=0,Q=T.length,yt=Q-1,st=Rt+1;Rt<Q;Rt++,yt++,st++)yt===Q&&(yt=0),st===Q&&(st=0),wt[Rt]=W(T[Rt],T[yt],T[st]);vt.push(wt),Vt=Vt.concat(wt)}for(let j=0;j<m;j++){const it=j/m,T=f*Math.cos(it*Math.PI/2),Rt=g*Math.sin(it*Math.PI/2)+v;for(let Q=0,yt=O.length;Q<yt;Q++){const st=K(O[Q],ct[Q],Rt);at(st.x,st.y,-T)}for(let Q=0,yt=I.length;Q<yt;Q++){const st=I[Q];wt=vt[Q];for(let Nt=0,pt=st.length;Nt<pt;Nt++){const E=K(st[Nt],wt[Nt],Rt);at(E.x,E.y,-T)}}}const oe=g+v;for(let j=0;j<G;j++){const it=d?K(M[j],Vt[j],oe):M[j];_?(C.copy(R.normals[0]).multiplyScalar(it.x),A.copy(R.binormals[0]).multiplyScalar(it.y),L.copy(y[0]).add(C).add(A),at(L.x,L.y,L.z)):at(it.x,it.y,0)}for(let j=1;j<=h;j++)for(let it=0;it<G;it++){const T=d?K(M[it],Vt[it],oe):M[it];_?(C.copy(R.normals[j]).multiplyScalar(T.x),A.copy(R.binormals[j]).multiplyScalar(T.y),L.copy(y[j]).add(C).add(A),at(L.x,L.y,L.z)):at(T.x,T.y,u/h*j)}for(let j=m-1;j>=0;j--){const it=j/m,T=f*Math.cos(it*Math.PI/2),Rt=g*Math.sin(it*Math.PI/2)+v;for(let Q=0,yt=O.length;Q<yt;Q++){const st=K(O[Q],ct[Q],Rt);at(st.x,st.y,u+T)}for(let Q=0,yt=I.length;Q<yt;Q++){const st=I[Q];wt=vt[Q];for(let Nt=0,pt=st.length;Nt<pt;Nt++){const E=K(st[Nt],wt[Nt],Rt);_?at(E.x,E.y+y[h-1].y,y[h-1].x+T):at(E.x,E.y,u+T)}}}$(),ot();function $(){const j=i.length/3;if(d){let it=0,T=G*it;for(let Rt=0;Rt<nt;Rt++){const Q=k[Rt];Pt(Q[2]+T,Q[1]+T,Q[0]+T)}it=h+m*2,T=G*it;for(let Rt=0;Rt<nt;Rt++){const Q=k[Rt];Pt(Q[0]+T,Q[1]+T,Q[2]+T)}}else{for(let it=0;it<nt;it++){const T=k[it];Pt(T[2],T[1],T[0])}for(let it=0;it<nt;it++){const T=k[it];Pt(T[0]+G*h,T[1]+G*h,T[2]+G*h)}}n.addGroup(j,i.length/3-j,0)}function ot(){const j=i.length/3;let it=0;Et(O,it),it+=O.length;for(let T=0,Rt=I.length;T<Rt;T++){const Q=I[T];Et(Q,it),it+=Q.length}n.addGroup(j,i.length/3-j,1)}function Et(j,it){let T=j.length;for(;--T>=0;){const Rt=T;let Q=T-1;Q<0&&(Q=j.length-1);for(let yt=0,st=h+m*2;yt<st;yt++){const Nt=G*yt,pt=G*(yt+1),E=it+Rt+Nt,x=it+Q+Nt,F=it+Q+pt,Y=it+Rt+pt;kt(E,x,F,Y)}}}function at(j,it,T){l.push(j),l.push(it),l.push(T)}function Pt(j,it,T){Ft(j),Ft(it),Ft(T);const Rt=i.length/3,Q=b.generateTopUV(n,i,Rt-3,Rt-2,Rt-1);Qt(Q[0]),Qt(Q[1]),Qt(Q[2])}function kt(j,it,T,Rt){Ft(j),Ft(it),Ft(Rt),Ft(it),Ft(T),Ft(Rt);const Q=i.length/3,yt=b.generateSideWallUV(n,i,Q-6,Q-3,Q-2,Q-1);Qt(yt[0]),Qt(yt[1]),Qt(yt[3]),Qt(yt[1]),Qt(yt[2]),Qt(yt[3])}function Ft(j){i.push(l[j*3+0]),i.push(l[j*3+1]),i.push(l[j*3+2])}function Qt(j){s.push(j.x),s.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return lf(e,n,t)}static fromJSON(t,e){const n=[];for(let s=0,o=t.shapes.length;s<o;s++){const a=e[t.shapes[s]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Ma[i.type]().fromJSON(i)),new Ga(n,t.options)}}const af={generateTopUV:function(r,t,e,n,i){const s=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new rt(s,o),new rt(a,l),new rt(c,h)]},generateSideWallUV:function(r,t,e,n,i,s){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[i*3],f=t[i*3+1],g=t[i*3+2],v=t[s*3],m=t[s*3+1],p=t[s*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new rt(o,1-l),new rt(c,1-u),new rt(d,1-g),new rt(v,1-p)]:[new rt(a,1-l),new rt(h,1-u),new rt(f,1-g),new rt(m,1-p)]}};function lf(r,t,e){if(e.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){const s=r[n];e.shapes.push(s.uuid)}else e.shapes.push(r.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Wa extends Va{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Wa(t.radius,t.detail)}}class qn extends De{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const b=p*d-o;for(let y=0;y<c;y++){const _=y*u-s;g.push(_,-b,0),v.push(0,0,1),m.push(y/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<a;b++){const y=b+c*p,_=b+c*(p+1),R=b+1+c*(p+1),A=b+1+c*p;f.push(y,_,A),f.push(_,R,A)}this.setIndex(f),this.setAttribute("position",new ve(g,3)),this.setAttribute("normal",new ve(v,3)),this.setAttribute("uv",new ve(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qn(t.width,t.height,t.widthSegments,t.heightSegments)}}class ui extends De{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new P,d=new P,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const b=[],y=p/n;let _=0;p===0&&o===0?_=.5/e:p===n&&l===Math.PI&&(_=-.5/e);for(let R=0;R<=e;R++){const A=R/e;u.x=-t*Math.cos(i+A*s)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(i+A*s)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(A+_,1-y),b.push(c++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<e;b++){const y=h[p][b+1],_=h[p][b],R=h[p+1][b],A=h[p+1][b+1];(p!==0||o>0)&&f.push(y,_,A),(p!==n-1||l<Math.PI)&&f.push(_,R,A)}this.setIndex(f),this.setAttribute("position",new ve(g,3)),this.setAttribute("normal",new ve(v,3)),this.setAttribute("uv",new ve(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ui(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ss extends De{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],l=[],c=[],h=new P,u=new P,d=new P;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){const v=g/i*s,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){const v=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,p=(i+1)*(f-1)+g,b=(i+1)*f+g;o.push(v,m,b),o.push(m,p,b)}this.setIndex(o),this.setAttribute("position",new ve(a,3)),this.setAttribute("normal",new ve(l,3)),this.setAttribute("uv",new ve(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ss(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ee extends _i{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qc,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ze,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class cf extends _i{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class hf extends _i{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Xa extends xe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class uf extends Xa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const go=new Zt,Hl=new P,Vl=new P;class Sh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.map=null,this.mapPass=null,this.matrix=new Zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ba,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Hl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Hl),Vl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Vl),e.updateMatrixWorld(),go.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(go),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(go)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Gl=new Zt,xs=new P,vo=new P;class df extends Sh{constructor(){super(new Ye(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new rt(4,2),this._viewportCount=6,this._viewports=[new de(2,1,1,1),new de(0,1,1,1),new de(3,1,1,1),new de(1,1,1,1),new de(3,0,1,1),new de(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),xs.setFromMatrixPosition(t.matrixWorld),n.position.copy(xs),vo.copy(n.position),vo.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(vo),n.updateMatrixWorld(),i.makeTranslation(-xs.x,-xs.y,-xs.z),Gl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gl)}}class Wl extends Xa{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new df}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class bh extends ch{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class ff extends Sh{constructor(){super(new bh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Xl extends Xa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.target=new xe,this.shadow=new ff}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class pf extends Ye{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}function Yl(r,t,e,n){const i=mf(n);switch(e){case qc:return r*t;case Kc:return r*t;case Zc:return r*t*2;case Ia:return r*t/i.components*i.byteLength;case Da:return r*t/i.components*i.byteLength;case jc:return r*t*2/i.components*i.byteLength;case Ua:return r*t*2/i.components*i.byteLength;case $c:return r*t*3/i.components*i.byteLength;case hn:return r*t*4/i.components*i.byteLength;case Na:return r*t*4/i.components*i.byteLength;case br:case wr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Er:case Tr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Ko:case jo:return Math.max(r,16)*Math.max(t,8)/4;case $o:case Zo:return Math.max(r,8)*Math.max(t,8)/2;case Jo:case Qo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case ta:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case ea:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case na:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case ia:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case sa:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case ra:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case oa:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case aa:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case la:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case ca:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case ha:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case ua:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case da:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case fa:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case pa:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Ar:case ma:case ga:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Jc:case va:return Math.ceil(r/4)*Math.ceil(t/4)*8;case _a:case ya:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function mf(r){switch(r){case Ln:case Wc:return{byteLength:1,components:1};case Ps:case Xc:case Os:return{byteLength:2,components:1};case Pa:case La:return{byteLength:2,components:4};case pi:case Ca:case pn:return{byteLength:4,components:1};case Yc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ra}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ra);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function wh(){let r=null,t=!1,e=null,n=null;function i(s,o){e(s,o),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function gf(r){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=r.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(r.bindBuffer(c,a),u.length===0)r.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const v=u[f];r.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(r.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}var vf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_f=`#ifdef USE_ALPHAHASH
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
#endif`,yf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bf=`#ifdef USE_AOMAP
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
#endif`,wf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ef=`#ifdef USE_BATCHING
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
#endif`,Tf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Af=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Pf=`#ifdef USE_IRIDESCENCE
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
#endif`,Lf=`#ifdef USE_BUMPMAP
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
#endif`,If=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Df=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Uf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Nf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ff=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,kf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Of=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Bf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,zf=`#define PI 3.141592653589793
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
} // validated`,Hf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Vf=`vec3 transformedNormal = objectNormal;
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
#endif`,Gf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qf="gl_FragColor = linearToOutputTexel( gl_FragColor );",$f=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Kf=`#ifdef USE_ENVMAP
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
#endif`,Zf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,jf=`#ifdef USE_ENVMAP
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
#endif`,Jf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qf=`#ifdef USE_ENVMAP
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
#endif`,tp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ep=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,np=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ip=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sp=`#ifdef USE_GRADIENTMAP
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
}`,rp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,op=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lp=`uniform bool receiveShadow;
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
#endif`,cp=`#ifdef USE_ENVMAP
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
#endif`,hp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,up=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pp=`PhysicalMaterial material;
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
#endif`,mp=`struct PhysicalMaterial {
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
}`,gp=`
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
#endif`,vp=`#if defined( RE_IndirectDiffuse )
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
#endif`,_p=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ep=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tp=`#if defined( USE_POINTS_UV )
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
#endif`,Ap=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Lp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ip=`#ifdef USE_MORPHTARGETS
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
#endif`,Dp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Up=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Np=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Op=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Bp=`#ifdef USE_NORMALMAP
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
#endif`,zp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$p=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Kp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,em=`float getShadowMask() {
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
}`,nm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,im=`#ifdef USE_SKINNING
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
#endif`,sm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rm=`#ifdef USE_SKINNING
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
#endif`,om=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,am=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hm=`#ifdef USE_TRANSMISSION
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
#endif`,um=`#ifdef USE_TRANSMISSION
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
#endif`,dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const gm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vm=`uniform sampler2D t2D;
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
}`,_m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ym=`#ifdef ENVMAP_TYPE_CUBE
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
}`,xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sm=`#include <common>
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
}`,wm=`#define DISTANCE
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
}`,Em=`#define DISTANCE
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
}`,Tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Am=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rm=`uniform float scale;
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
}`,Cm=`uniform vec3 diffuse;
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
}`,Pm=`#include <common>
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
}`,Lm=`uniform vec3 diffuse;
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
}`,Dm=`#define LAMBERT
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
}`,Um=`#define MATCAP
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
}`,Nm=`#define MATCAP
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
}`,Fm=`#define NORMAL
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
}`,km=`#define NORMAL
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
}`,Om=`#define PHONG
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
}`,Bm=`#define PHONG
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
}`,zm=`#define STANDARD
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
}`,Hm=`#define STANDARD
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
}`,Vm=`#define TOON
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
}`,Gm=`#define TOON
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
}`,Wm=`uniform float size;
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
}`,Xm=`uniform vec3 diffuse;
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
}`,Ym=`#include <common>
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
}`,qm=`uniform vec3 color;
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
}`,$m=`uniform float rotation;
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
}`,Km=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:vf,alphahash_pars_fragment:_f,alphamap_fragment:yf,alphamap_pars_fragment:xf,alphatest_fragment:Mf,alphatest_pars_fragment:Sf,aomap_fragment:bf,aomap_pars_fragment:wf,batching_pars_vertex:Ef,batching_vertex:Tf,begin_vertex:Af,beginnormal_vertex:Rf,bsdfs:Cf,iridescence_fragment:Pf,bumpmap_pars_fragment:Lf,clipping_planes_fragment:If,clipping_planes_pars_fragment:Df,clipping_planes_pars_vertex:Uf,clipping_planes_vertex:Nf,color_fragment:Ff,color_pars_fragment:kf,color_pars_vertex:Of,color_vertex:Bf,common:zf,cube_uv_reflection_fragment:Hf,defaultnormal_vertex:Vf,displacementmap_pars_vertex:Gf,displacementmap_vertex:Wf,emissivemap_fragment:Xf,emissivemap_pars_fragment:Yf,colorspace_fragment:qf,colorspace_pars_fragment:$f,envmap_fragment:Kf,envmap_common_pars_fragment:Zf,envmap_pars_fragment:jf,envmap_pars_vertex:Jf,envmap_physical_pars_fragment:cp,envmap_vertex:Qf,fog_vertex:tp,fog_pars_vertex:ep,fog_fragment:np,fog_pars_fragment:ip,gradientmap_pars_fragment:sp,lightmap_pars_fragment:rp,lights_lambert_fragment:op,lights_lambert_pars_fragment:ap,lights_pars_begin:lp,lights_toon_fragment:hp,lights_toon_pars_fragment:up,lights_phong_fragment:dp,lights_phong_pars_fragment:fp,lights_physical_fragment:pp,lights_physical_pars_fragment:mp,lights_fragment_begin:gp,lights_fragment_maps:vp,lights_fragment_end:_p,logdepthbuf_fragment:yp,logdepthbuf_pars_fragment:xp,logdepthbuf_pars_vertex:Mp,logdepthbuf_vertex:Sp,map_fragment:bp,map_pars_fragment:wp,map_particle_fragment:Ep,map_particle_pars_fragment:Tp,metalnessmap_fragment:Ap,metalnessmap_pars_fragment:Rp,morphinstance_vertex:Cp,morphcolor_vertex:Pp,morphnormal_vertex:Lp,morphtarget_pars_vertex:Ip,morphtarget_vertex:Dp,normal_fragment_begin:Up,normal_fragment_maps:Np,normal_pars_fragment:Fp,normal_pars_vertex:kp,normal_vertex:Op,normalmap_pars_fragment:Bp,clearcoat_normal_fragment_begin:zp,clearcoat_normal_fragment_maps:Hp,clearcoat_pars_fragment:Vp,iridescence_pars_fragment:Gp,opaque_fragment:Wp,packing:Xp,premultiplied_alpha_fragment:Yp,project_vertex:qp,dithering_fragment:$p,dithering_pars_fragment:Kp,roughnessmap_fragment:Zp,roughnessmap_pars_fragment:jp,shadowmap_pars_fragment:Jp,shadowmap_pars_vertex:Qp,shadowmap_vertex:tm,shadowmask_pars_fragment:em,skinbase_vertex:nm,skinning_pars_vertex:im,skinning_vertex:sm,skinnormal_vertex:rm,specularmap_fragment:om,specularmap_pars_fragment:am,tonemapping_fragment:lm,tonemapping_pars_fragment:cm,transmission_fragment:hm,transmission_pars_fragment:um,uv_pars_fragment:dm,uv_pars_vertex:fm,uv_vertex:pm,worldpos_vertex:mm,background_vert:gm,background_frag:vm,backgroundCube_vert:_m,backgroundCube_frag:ym,cube_vert:xm,cube_frag:Mm,depth_vert:Sm,depth_frag:bm,distanceRGBA_vert:wm,distanceRGBA_frag:Em,equirect_vert:Tm,equirect_frag:Am,linedashed_vert:Rm,linedashed_frag:Cm,meshbasic_vert:Pm,meshbasic_frag:Lm,meshlambert_vert:Im,meshlambert_frag:Dm,meshmatcap_vert:Um,meshmatcap_frag:Nm,meshnormal_vert:Fm,meshnormal_frag:km,meshphong_vert:Om,meshphong_frag:Bm,meshphysical_vert:zm,meshphysical_frag:Hm,meshtoon_vert:Vm,meshtoon_frag:Gm,points_vert:Wm,points_frag:Xm,shadow_vert:Ym,shadow_frag:qm,sprite_vert:$m,sprite_frag:Km},ht={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},un={basic:{uniforms:Fe([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:Fe([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new Xt(0)}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:Fe([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:Fe([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:Fe([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new Xt(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:Fe([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:Fe([ht.points,ht.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:Fe([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:Fe([ht.common,ht.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:Fe([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:Fe([ht.sprite,ht.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distanceRGBA:{uniforms:Fe([ht.common,ht.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distanceRGBA_vert,fragmentShader:qt.distanceRGBA_frag},shadow:{uniforms:Fe([ht.lights,ht.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};un.physical={uniforms:Fe([un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};const mr={r:0,b:0,g:0},ei=new ze,Zm=new Zt;function jm(r,t,e,n,i,s,o){const a=new Xt(0);let l=s===!0?0:1,c,h,u=null,d=0,f=null;function g(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function v(y){let _=!1;const R=g(y);R===null?p(a,l):R&&R.isColor&&(p(R,1),_=!0);const A=r.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(y,_){const R=g(_);R&&(R.isCubeTexture||R.mapping===kr)?(h===void 0&&(h=new Tt(new pe(1,1,1),new Yn({name:"BackgroundCubeMaterial",uniforms:is(un.backgroundCube.uniforms),vertexShader:un.backgroundCube.vertexShader,fragmentShader:un.backgroundCube.fragmentShader,side:ke,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,C,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ei.copy(_.backgroundRotation),ei.x*=-1,ei.y*=-1,ei.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(ei.y*=-1,ei.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Zm.makeRotationFromEuler(ei)),h.material.toneMapped=ie.getTransfer(R.colorSpace)!==ue,(u!==R||d!==R.version||f!==r.toneMapping)&&(h.material.needsUpdate=!0,u=R,d=R.version,f=r.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new Tt(new qn(2,2),new Yn({name:"BackgroundMaterial",uniforms:is(un.background.uniforms),vertexShader:un.background.vertexShader,fragmentShader:un.background.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=ie.getTransfer(R.colorSpace)!==ue,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(u!==R||d!==R.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,u=R,d=R.version,f=r.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,_){y.getRGB(mr,lh(r)),n.buffers.color.setClear(mr.r,mr.g,mr.b,_,o)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),l=_,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:v,addToRenderList:m,dispose:b}}function Jm(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null);let s=i,o=!1;function a(M,I,V,k,O){let K=!1;const G=u(k,V,I);s!==G&&(s=G,c(s.object)),K=f(M,k,V,O),K&&g(M,k,V,O),O!==null&&t.update(O,r.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,_(M,I,V,k),O!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return r.createVertexArray()}function c(M){return r.bindVertexArray(M)}function h(M){return r.deleteVertexArray(M)}function u(M,I,V){const k=V.wireframe===!0;let O=n[M.id];O===void 0&&(O={},n[M.id]=O);let K=O[I.id];K===void 0&&(K={},O[I.id]=K);let G=K[k];return G===void 0&&(G=d(l()),K[k]=G),G}function d(M){const I=[],V=[],k=[];for(let O=0;O<e;O++)I[O]=0,V[O]=0,k[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:V,attributeDivisors:k,object:M,attributes:{},index:null}}function f(M,I,V,k){const O=s.attributes,K=I.attributes;let G=0;const nt=V.getAttributes();for(const W in nt)if(nt[W].location>=0){const vt=O[W];let wt=K[W];if(wt===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(wt=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(wt=M.instanceColor)),vt===void 0||vt.attribute!==wt||wt&&vt.data!==wt.data)return!0;G++}return s.attributesNum!==G||s.index!==k}function g(M,I,V,k){const O={},K=I.attributes;let G=0;const nt=V.getAttributes();for(const W in nt)if(nt[W].location>=0){let vt=K[W];vt===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(vt=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(vt=M.instanceColor));const wt={};wt.attribute=vt,vt&&vt.data&&(wt.data=vt.data),O[W]=wt,G++}s.attributes=O,s.attributesNum=G,s.index=k}function v(){const M=s.newAttributes;for(let I=0,V=M.length;I<V;I++)M[I]=0}function m(M){p(M,0)}function p(M,I){const V=s.newAttributes,k=s.enabledAttributes,O=s.attributeDivisors;V[M]=1,k[M]===0&&(r.enableVertexAttribArray(M),k[M]=1),O[M]!==I&&(r.vertexAttribDivisor(M,I),O[M]=I)}function b(){const M=s.newAttributes,I=s.enabledAttributes;for(let V=0,k=I.length;V<k;V++)I[V]!==M[V]&&(r.disableVertexAttribArray(V),I[V]=0)}function y(M,I,V,k,O,K,G){G===!0?r.vertexAttribIPointer(M,I,V,O,K):r.vertexAttribPointer(M,I,V,k,O,K)}function _(M,I,V,k){v();const O=k.attributes,K=V.getAttributes(),G=I.defaultAttributeValues;for(const nt in K){const W=K[nt];if(W.location>=0){let ct=O[nt];if(ct===void 0&&(nt==="instanceMatrix"&&M.instanceMatrix&&(ct=M.instanceMatrix),nt==="instanceColor"&&M.instanceColor&&(ct=M.instanceColor)),ct!==void 0){const vt=ct.normalized,wt=ct.itemSize,Vt=t.get(ct);if(Vt===void 0)continue;const oe=Vt.buffer,$=Vt.type,ot=Vt.bytesPerElement,Et=$===r.INT||$===r.UNSIGNED_INT||ct.gpuType===Ca;if(ct.isInterleavedBufferAttribute){const at=ct.data,Pt=at.stride,kt=ct.offset;if(at.isInstancedInterleavedBuffer){for(let Ft=0;Ft<W.locationSize;Ft++)p(W.location+Ft,at.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let Ft=0;Ft<W.locationSize;Ft++)m(W.location+Ft);r.bindBuffer(r.ARRAY_BUFFER,oe);for(let Ft=0;Ft<W.locationSize;Ft++)y(W.location+Ft,wt/W.locationSize,$,vt,Pt*ot,(kt+wt/W.locationSize*Ft)*ot,Et)}else{if(ct.isInstancedBufferAttribute){for(let at=0;at<W.locationSize;at++)p(W.location+at,ct.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let at=0;at<W.locationSize;at++)m(W.location+at);r.bindBuffer(r.ARRAY_BUFFER,oe);for(let at=0;at<W.locationSize;at++)y(W.location+at,wt/W.locationSize,$,vt,wt*ot,wt/W.locationSize*at*ot,Et)}}else if(G!==void 0){const vt=G[nt];if(vt!==void 0)switch(vt.length){case 2:r.vertexAttrib2fv(W.location,vt);break;case 3:r.vertexAttrib3fv(W.location,vt);break;case 4:r.vertexAttrib4fv(W.location,vt);break;default:r.vertexAttrib1fv(W.location,vt)}}}}b()}function R(){L();for(const M in n){const I=n[M];for(const V in I){const k=I[V];for(const O in k)h(k[O].object),delete k[O];delete I[V]}delete n[M]}}function A(M){if(n[M.id]===void 0)return;const I=n[M.id];for(const V in I){const k=I[V];for(const O in k)h(k[O].object),delete k[O];delete I[V]}delete n[M.id]}function C(M){for(const I in n){const V=n[I];if(V[M.id]===void 0)continue;const k=V[M.id];for(const O in k)h(k[O].object),delete k[O];delete V[M.id]}}function L(){w(),o=!0,s!==i&&(s=i,c(s.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:L,resetDefaultState:w,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:m,disableUnusedAttributes:b}}function Qm(r,t,e){let n;function i(c){n=c}function s(c,h){r.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(r.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];e.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function t0(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(C){return!(C!==hn&&n.convert(C)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const L=C===Os&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Ln&&n.convert(C)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==pn&&!L)}function l(C){if(C==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),b=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),y=r.getParameter(r.MAX_VARYING_VECTORS),_=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,A=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:R,maxSamples:A}}function e0(r){const t=this;let e=null,n=0,i=!1,s=!1;const o=new si,a=new Wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=r.get(u);if(!i||g===null||g.length===0||s&&!m)s?h(null):c();else{const b=s?0:n,y=b*4;let _=p.clippingState||null;l.value=_,_=h(g,d,y,f);for(let R=0;R!==y;++R)_[R]=e[R];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=f+v*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,_=f;y!==v;++y,_+=4)o.copy(u[y]).applyMatrix4(b,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function n0(r){let t=new WeakMap;function e(o,a){return a===Xo?o.mapping=Ji:a===Yo&&(o.mapping=Qi),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Xo||a===Yo)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Md(l.height);return c.fromEquirectangularTexture(r,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const Xi=4,ql=[.125,.215,.35,.446,.526,.582],li=20,_o=new bh,$l=new Xt;let yo=null,xo=0,Mo=0,So=!1;const ri=(1+Math.sqrt(5))/2,Bi=1/ri,Kl=[new P(-ri,Bi,0),new P(ri,Bi,0),new P(-Bi,0,ri),new P(Bi,0,ri),new P(0,ri,-Bi),new P(0,ri,Bi),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)];class Zl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){yo=this._renderer.getRenderTarget(),xo=this._renderer.getActiveCubeFace(),Mo=this._renderer.getActiveMipmapLevel(),So=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,i,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ql(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(yo,xo,Mo),this._renderer.xr.enabled=So,t.scissorTest=!1,gr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ji||t.mapping===Qi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),yo=this._renderer.getRenderTarget(),xo=this._renderer.getActiveCubeFace(),Mo=this._renderer.getActiveMipmapLevel(),So=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:fn,minFilter:fn,generateMipmaps:!1,type:Os,format:hn,colorSpace:ns,depthBuffer:!1},i=jl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=jl(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=i0(s)),this._blurMaterial=s0(s,t,e)}return i}_compileMaterial(t){const e=new Tt(this._lodPlanes[0],t);this._renderer.compile(e,_o)}_sceneToCubeUV(t,e,n,i){const a=new Ye(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor($l),h.toneMapping=Gn,h.autoClear=!1;const f=new Wn({name:"PMREM.Background",side:ke,depthWrite:!1,depthTest:!1}),g=new Tt(new pe,f);let v=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,v=!0):(f.color.copy($l),v=!0);for(let p=0;p<6;p++){const b=p%3;b===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):b===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const y=this._cubeSize;gr(i,b*y,p>2?y:0,y,y),h.setRenderTarget(i),v&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Ji||t.mapping===Qi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ql()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Jl());const s=i?this._cubemapMaterial:this._equirectMaterial,o=new Tt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const l=this._cubeSize;gr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,_o)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Kl[(i-s-1)%Kl.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,i,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",s),this._halfBlur(o,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Tt(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*li-1),v=s/g,m=isFinite(s)?1+Math.floor(h*v):li;m>li&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${li}`);const p=[];let b=0;for(let C=0;C<li;++C){const L=C/v,w=Math.exp(-L*L/2);p.push(w),C===0?b+=w:C<m&&(b+=2*w)}for(let C=0;C<p.length;C++)p[C]=p[C]/b;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-n;const _=this._sizeLods[i],R=3*_*(i>y-Xi?i-y+Xi:0),A=4*(this._cubeSize-_);gr(e,R,A,3*_,2*_),l.setRenderTarget(e),l.render(u,_o)}}function i0(r){const t=[],e=[],n=[];let i=r;const s=r-Xi+1+ql.length;for(let o=0;o<s;o++){const a=Math.pow(2,i);e.push(a);let l=1/a;o>r-Xi?l=ql[o-r+Xi-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,m=2,p=1,b=new Float32Array(v*g*f),y=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let A=0;A<f;A++){const C=A%3*2/3-1,L=A>2?0:-1,w=[C,L,0,C+2/3,L,0,C+2/3,L+1,0,C,L,0,C+2/3,L+1,0,C,L+1,0];b.set(w,v*g*A),y.set(d,m*g*A);const M=[A,A,A,A,A,A];_.set(M,p*g*A)}const R=new De;R.setAttribute("position",new Re(b,v)),R.setAttribute("uv",new Re(y,m)),R.setAttribute("faceIndex",new Re(_,p)),t.push(R),i>Xi&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function jl(r,t,e){const n=new mi(r,t,e);return n.texture.mapping=kr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function gr(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function s0(r,t,e){const n=new Float32Array(li),i=new P(0,1,0);return new Yn({name:"SphericalGaussianBlur",defines:{n:li,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ya(),fragmentShader:`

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
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function Jl(){return new Yn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ya(),fragmentShader:`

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
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function Ql(){return new Yn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ya(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function Ya(){return`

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
	`}function r0(r){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Xo||l===Yo,h=l===Ji||l===Qi;if(c||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Zl(r)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new Zl(r)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function o0(r){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Vi("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function a0(r,t,e,n){const i={},s=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete i[d.id];const f=s.get(d);f&&(t.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)t.update(d[f],r.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,g=u.attributes.position;let v=0;if(f!==null){const b=f.array;v=f.version;for(let y=0,_=b.length;y<_;y+=3){const R=b[y+0],A=b[y+1],C=b[y+2];d.push(R,A,A,C,C,R)}}else if(g!==void 0){const b=g.array;v=g.version;for(let y=0,_=b.length/3-1;y<_;y+=3){const R=y+0,A=y+1,C=y+2;d.push(R,A,A,C,C,R)}}else return;const m=new(eh(d)?ah:oh)(d,1);m.version=v;const p=s.get(u);p&&t.remove(p),s.set(u,m)}function h(u){const d=s.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function l0(r,t,e){let n;function i(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,f){r.drawElements(n,f,s,d*o),e.update(f,n,1)}function c(d,f,g){g!==0&&(r.drawElementsInstanced(n,f,s,d*o,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,v,0,g);let p=0;for(let b=0;b<g;b++)p+=f[b]*v[b];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function c0(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function h0(r,t,e){const n=new WeakMap,i=new de;function s(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let w=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();const f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[];let y=0;f===!0&&(y=1),g===!0&&(y=2),v===!0&&(y=3);let _=a.attributes.position.count*y,R=1;_>t.maxTextureSize&&(R=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);const A=new Float32Array(_*R*4*u),C=new ih(A,_,R,u);C.type=pn,C.needsUpdate=!0;const L=y*4;for(let M=0;M<u;M++){const I=m[M],V=p[M],k=b[M],O=_*R*4*M;for(let K=0;K<I.count;K++){const G=K*L;f===!0&&(i.fromBufferAttribute(I,K),A[O+G+0]=i.x,A[O+G+1]=i.y,A[O+G+2]=i.z,A[O+G+3]=0),g===!0&&(i.fromBufferAttribute(V,K),A[O+G+4]=i.x,A[O+G+5]=i.y,A[O+G+6]=i.z,A[O+G+7]=0),v===!0&&(i.fromBufferAttribute(k,K),A[O+G+8]=i.x,A[O+G+9]=i.y,A[O+G+10]=i.z,A[O+G+11]=k.itemSize===4?i.w:1)}}d={count:u,texture:C,size:new rt(_,R)},n.set(a,d),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];const g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(r,"morphTargetBaseInfluence",g),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function u0(r,t,e,n){let i=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}const Eh=new Ie,tc=new ph(1,1),Th=new ih,Ah=new rd,Rh=new hh,ec=[],nc=[],ic=new Float32Array(16),sc=new Float32Array(9),rc=new Float32Array(4);function as(r,t,e){const n=r[0];if(n<=0||n>0)return r;const i=t*e;let s=ec[i];if(s===void 0&&(s=new Float32Array(i),ec[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function we(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function Ee(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function Br(r,t){let e=nc[t];e===void 0&&(e=new Int32Array(t),nc[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function d0(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function f0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;r.uniform2fv(this.addr,t),Ee(e,t)}}function p0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(we(e,t))return;r.uniform3fv(this.addr,t),Ee(e,t)}}function m0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;r.uniform4fv(this.addr,t),Ee(e,t)}}function g0(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Ee(e,t)}else{if(we(e,n))return;rc.set(n),r.uniformMatrix2fv(this.addr,!1,rc),Ee(e,n)}}function v0(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Ee(e,t)}else{if(we(e,n))return;sc.set(n),r.uniformMatrix3fv(this.addr,!1,sc),Ee(e,n)}}function _0(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Ee(e,t)}else{if(we(e,n))return;ic.set(n),r.uniformMatrix4fv(this.addr,!1,ic),Ee(e,n)}}function y0(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function x0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;r.uniform2iv(this.addr,t),Ee(e,t)}}function M0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;r.uniform3iv(this.addr,t),Ee(e,t)}}function S0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;r.uniform4iv(this.addr,t),Ee(e,t)}}function b0(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function w0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;r.uniform2uiv(this.addr,t),Ee(e,t)}}function E0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;r.uniform3uiv(this.addr,t),Ee(e,t)}}function T0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;r.uniform4uiv(this.addr,t),Ee(e,t)}}function A0(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(tc.compareFunction=th,s=tc):s=Eh,e.setTexture2D(t||s,i)}function R0(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Ah,i)}function C0(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Rh,i)}function P0(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Th,i)}function L0(r){switch(r){case 5126:return d0;case 35664:return f0;case 35665:return p0;case 35666:return m0;case 35674:return g0;case 35675:return v0;case 35676:return _0;case 5124:case 35670:return y0;case 35667:case 35671:return x0;case 35668:case 35672:return M0;case 35669:case 35673:return S0;case 5125:return b0;case 36294:return w0;case 36295:return E0;case 36296:return T0;case 35678:case 36198:case 36298:case 36306:case 35682:return A0;case 35679:case 36299:case 36307:return R0;case 35680:case 36300:case 36308:case 36293:return C0;case 36289:case 36303:case 36311:case 36292:return P0}}function I0(r,t){r.uniform1fv(this.addr,t)}function D0(r,t){const e=as(t,this.size,2);r.uniform2fv(this.addr,e)}function U0(r,t){const e=as(t,this.size,3);r.uniform3fv(this.addr,e)}function N0(r,t){const e=as(t,this.size,4);r.uniform4fv(this.addr,e)}function F0(r,t){const e=as(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function k0(r,t){const e=as(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function O0(r,t){const e=as(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function B0(r,t){r.uniform1iv(this.addr,t)}function z0(r,t){r.uniform2iv(this.addr,t)}function H0(r,t){r.uniform3iv(this.addr,t)}function V0(r,t){r.uniform4iv(this.addr,t)}function G0(r,t){r.uniform1uiv(this.addr,t)}function W0(r,t){r.uniform2uiv(this.addr,t)}function X0(r,t){r.uniform3uiv(this.addr,t)}function Y0(r,t){r.uniform4uiv(this.addr,t)}function q0(r,t,e){const n=this.cache,i=t.length,s=Br(e,i);we(n,s)||(r.uniform1iv(this.addr,s),Ee(n,s));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Eh,s[o])}function $0(r,t,e){const n=this.cache,i=t.length,s=Br(e,i);we(n,s)||(r.uniform1iv(this.addr,s),Ee(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Ah,s[o])}function K0(r,t,e){const n=this.cache,i=t.length,s=Br(e,i);we(n,s)||(r.uniform1iv(this.addr,s),Ee(n,s));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Rh,s[o])}function Z0(r,t,e){const n=this.cache,i=t.length,s=Br(e,i);we(n,s)||(r.uniform1iv(this.addr,s),Ee(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Th,s[o])}function j0(r){switch(r){case 5126:return I0;case 35664:return D0;case 35665:return U0;case 35666:return N0;case 35674:return F0;case 35675:return k0;case 35676:return O0;case 5124:case 35670:return B0;case 35667:case 35671:return z0;case 35668:case 35672:return H0;case 35669:case 35673:return V0;case 5125:return G0;case 36294:return W0;case 36295:return X0;case 36296:return Y0;case 35678:case 36198:case 36298:case 36306:case 35682:return q0;case 35679:case 36299:case 36307:return $0;case 35680:case 36300:case 36308:case 36293:return K0;case 36289:case 36303:case 36311:case 36292:return Z0}}class J0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=L0(e.type)}}class Q0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=j0(e.type)}}class tg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,o=i.length;s!==o;++s){const a=i[s];a.setValue(t,e[a.id],n)}}}const bo=/(\w+)(\])?(\[|\.)?/g;function oc(r,t){r.seq.push(t),r.map[t.id]=t}function eg(r,t,e){const n=r.name,i=n.length;for(bo.lastIndex=0;;){const s=bo.exec(n),o=bo.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){oc(e,c===void 0?new J0(a,r,t):new Q0(a,r,t));break}else{let u=e.map[a];u===void 0&&(u=new tg(a),oc(e,u)),e=u}}}class Rr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),o=t.getUniformLocation(e,s.name);eg(s,o,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){const a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function ac(r,t,e){const n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}const ng=37297;let ig=0;function sg(r,t){const e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const lc=new Wt;function rg(r){ie._getMatrix(lc,ie.workingColorSpace,r);const t=`mat3( ${lc.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(r)){case Pr:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function cc(r,t,e){const n=r.getShaderParameter(t,r.COMPILE_STATUS),i=r.getShaderInfoLog(t).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const o=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+sg(r.getShaderSource(t),o)}else return i}function og(r,t){const e=rg(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function ag(r,t){let e;switch(t){case vu:e="Linear";break;case _u:e="Reinhard";break;case yu:e="Cineon";break;case Vc:e="ACESFilmic";break;case Mu:e="AgX";break;case Su:e="Neutral";break;case xu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const vr=new P;function lg(){ie.getLuminanceCoefficients(vr);const r=vr.x.toFixed(4),t=vr.y.toFixed(4),e=vr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cg(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ws).join(`
`)}function hg(r){const t=[];for(const e in r){const n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ug(r,t){const e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(t,i),o=s.name;let a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function ws(r){return r!==""}function hc(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function uc(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const dg=/^[ \t]*#include +<([\w\d./]+)>/gm;function wa(r){return r.replace(dg,pg)}const fg=new Map;function pg(r,t){let e=qt[t];if(e===void 0){const n=fg.get(t);if(n!==void 0)e=qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return wa(e)}const mg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dc(r){return r.replace(mg,gg)}function gg(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function fc(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function vg(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Bc?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===zc?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Tn&&(t="SHADOWMAP_TYPE_VSM"),t}function _g(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Ji:case Qi:t="ENVMAP_TYPE_CUBE";break;case kr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function yg(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case Qi:t="ENVMAP_MODE_REFRACTION";break}return t}function xg(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Hc:t="ENVMAP_BLENDING_MULTIPLY";break;case mu:t="ENVMAP_BLENDING_MIX";break;case gu:t="ENVMAP_BLENDING_ADD";break}return t}function Mg(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Sg(r,t,e,n){const i=r.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=vg(e),c=_g(e),h=yg(e),u=xg(e),d=Mg(e),f=cg(e),g=hg(s),v=i.createProgram();let m,p,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ws).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ws).join(`
`),p.length>0&&(p+=`
`)):(m=[fc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ws).join(`
`),p=[fc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Gn?"#define TONE_MAPPING":"",e.toneMapping!==Gn?qt.tonemapping_pars_fragment:"",e.toneMapping!==Gn?ag("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,og("linearToOutputTexel",e.outputColorSpace),lg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ws).join(`
`)),o=wa(o),o=hc(o,e),o=uc(o,e),a=wa(a),a=hc(a,e),a=uc(a,e),o=dc(o),a=dc(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===hl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===hl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=b+m+o,_=b+p+a,R=ac(i,i.VERTEX_SHADER,y),A=ac(i,i.FRAGMENT_SHADER,_);i.attachShader(v,R),i.attachShader(v,A),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function C(I){if(r.debug.checkShaderErrors){const V=i.getProgramInfoLog(v).trim(),k=i.getShaderInfoLog(R).trim(),O=i.getShaderInfoLog(A).trim();let K=!0,G=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(K=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,v,R,A);else{const nt=cc(i,R,"vertex"),W=cc(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+V+`
`+nt+`
`+W)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(k===""||O==="")&&(G=!1);G&&(I.diagnostics={runnable:K,programLog:V,vertexShader:{log:k,prefix:m},fragmentShader:{log:O,prefix:p}})}i.deleteShader(R),i.deleteShader(A),L=new Rr(i,v),w=ug(i,v)}let L;this.getUniforms=function(){return L===void 0&&C(this),L};let w;this.getAttributes=function(){return w===void 0&&C(this),w};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(v,ng)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ig++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=A,this}let bg=0;class wg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Eg(t),e.set(t,n)),n}}class Eg{constructor(t){this.id=bg++,this.code=t,this.usedTimes=0}}function Tg(r,t,e,n,i,s,o){const a=new sh,l=new wg,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,M,I,V,k){const O=V.fog,K=k.geometry,G=w.isMeshStandardMaterial?V.environment:null,nt=(w.isMeshStandardMaterial?e:t).get(w.envMap||G),W=nt&&nt.mapping===kr?nt.image.height:null,ct=g[w.type];w.precision!==null&&(f=i.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));const vt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,wt=vt!==void 0?vt.length:0;let Vt=0;K.morphAttributes.position!==void 0&&(Vt=1),K.morphAttributes.normal!==void 0&&(Vt=2),K.morphAttributes.color!==void 0&&(Vt=3);let oe,$,ot,Et;if(ct){const ce=un[ct];oe=ce.vertexShader,$=ce.fragmentShader}else oe=w.vertexShader,$=w.fragmentShader,l.update(w),ot=l.getVertexShaderID(w),Et=l.getFragmentShaderID(w);const at=r.getRenderTarget(),Pt=r.state.buffers.depth.getReversed(),kt=k.isInstancedMesh===!0,Ft=k.isBatchedMesh===!0,Qt=!!w.map,j=!!w.matcap,it=!!nt,T=!!w.aoMap,Rt=!!w.lightMap,Q=!!w.bumpMap,yt=!!w.normalMap,st=!!w.displacementMap,Nt=!!w.emissiveMap,pt=!!w.metalnessMap,E=!!w.roughnessMap,x=w.anisotropy>0,F=w.clearcoat>0,Y=w.dispersion>0,J=w.iridescence>0,q=w.sheen>0,At=w.transmission>0,ut=x&&!!w.anisotropyMap,_t=F&&!!w.clearcoatMap,Kt=F&&!!w.clearcoatNormalMap,et=F&&!!w.clearcoatRoughnessMap,Mt=J&&!!w.iridescenceMap,Dt=J&&!!w.iridescenceThicknessMap,Ot=q&&!!w.sheenColorMap,St=q&&!!w.sheenRoughnessMap,jt=!!w.specularMap,Yt=!!w.specularColorMap,fe=!!w.specularIntensityMap,D=At&&!!w.transmissionMap,dt=At&&!!w.thicknessMap,X=!!w.gradientMap,Z=!!w.alphaMap,gt=w.alphaTest>0,mt=!!w.alphaHash,Gt=!!w.extensions;let _e=Gn;w.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(_e=r.toneMapping);const Ce={shaderID:ct,shaderType:w.type,shaderName:w.name,vertexShader:oe,fragmentShader:$,defines:w.defines,customVertexShaderID:ot,customFragmentShaderID:Et,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:Ft,batchingColor:Ft&&k._colorsTexture!==null,instancing:kt,instancingColor:kt&&k.instanceColor!==null,instancingMorph:kt&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:at===null?r.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:ns,alphaToCoverage:!!w.alphaToCoverage,map:Qt,matcap:j,envMap:it,envMapMode:it&&nt.mapping,envMapCubeUVHeight:W,aoMap:T,lightMap:Rt,bumpMap:Q,normalMap:yt,displacementMap:d&&st,emissiveMap:Nt,normalMapObjectSpace:yt&&w.normalMapType===Tu,normalMapTangentSpace:yt&&w.normalMapType===Qc,metalnessMap:pt,roughnessMap:E,anisotropy:x,anisotropyMap:ut,clearcoat:F,clearcoatMap:_t,clearcoatNormalMap:Kt,clearcoatRoughnessMap:et,dispersion:Y,iridescence:J,iridescenceMap:Mt,iridescenceThicknessMap:Dt,sheen:q,sheenColorMap:Ot,sheenRoughnessMap:St,specularMap:jt,specularColorMap:Yt,specularIntensityMap:fe,transmission:At,transmissionMap:D,thicknessMap:dt,gradientMap:X,opaque:w.transparent===!1&&w.blending===di&&w.alphaToCoverage===!1,alphaMap:Z,alphaTest:gt,alphaHash:mt,combine:w.combine,mapUv:Qt&&v(w.map.channel),aoMapUv:T&&v(w.aoMap.channel),lightMapUv:Rt&&v(w.lightMap.channel),bumpMapUv:Q&&v(w.bumpMap.channel),normalMapUv:yt&&v(w.normalMap.channel),displacementMapUv:st&&v(w.displacementMap.channel),emissiveMapUv:Nt&&v(w.emissiveMap.channel),metalnessMapUv:pt&&v(w.metalnessMap.channel),roughnessMapUv:E&&v(w.roughnessMap.channel),anisotropyMapUv:ut&&v(w.anisotropyMap.channel),clearcoatMapUv:_t&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:Kt&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Mt&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:Dt&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ot&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:St&&v(w.sheenRoughnessMap.channel),specularMapUv:jt&&v(w.specularMap.channel),specularColorMapUv:Yt&&v(w.specularColorMap.channel),specularIntensityMapUv:fe&&v(w.specularIntensityMap.channel),transmissionMapUv:D&&v(w.transmissionMap.channel),thicknessMapUv:dt&&v(w.thicknessMap.channel),alphaMapUv:Z&&v(w.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(yt||x),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!K.attributes.uv&&(Qt||Z),fog:!!O,useFog:w.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Pt,skinning:k.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:wt,morphTextureStride:Vt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:r.shadowMap.enabled&&I.length>0,shadowMapType:r.shadowMap.type,toneMapping:_e,decodeVideoTexture:Qt&&w.map.isVideoTexture===!0&&ie.getTransfer(w.map.colorSpace)===ue,decodeVideoTextureEmissive:Nt&&w.emissiveMap.isVideoTexture===!0&&ie.getTransfer(w.emissiveMap.colorSpace)===ue,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===ln,flipSided:w.side===ke,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Gt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&w.extensions.multiDraw===!0||Ft)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ce.vertexUv1s=c.has(1),Ce.vertexUv2s=c.has(2),Ce.vertexUv3s=c.has(3),c.clear(),Ce}function p(w){const M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(const I in w.defines)M.push(I),M.push(w.defines[I]);return w.isRawShaderMaterial===!1&&(b(M,w),y(M,w),M.push(r.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function b(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function y(w,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),w.push(a.mask)}function _(w){const M=g[w.type];let I;if(M){const V=un[M];I=vd.clone(V.uniforms)}else I=w.uniforms;return I}function R(w,M){let I;for(let V=0,k=h.length;V<k;V++){const O=h[V];if(O.cacheKey===M){I=O,++I.usedTimes;break}}return I===void 0&&(I=new Sg(r,M,w,s),h.push(I)),I}function A(w){if(--w.usedTimes===0){const M=h.indexOf(w);h[M]=h[h.length-1],h.pop(),w.destroy()}}function C(w){l.remove(w)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:R,releaseProgram:A,releaseShaderCache:C,programs:h,dispose:L}}function Ag(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function Rg(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function pc(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function mc(){const r=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(u,d,f,g,v,m){let p=r[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},r[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function a(u,d,f,g,v,m){const p=o(u,d,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function l(u,d,f,g,v,m){const p=o(u,d,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||Rg),n.length>1&&n.sort(d||pc),i.length>1&&i.sort(d||pc)}function h(){for(let u=t,d=r.length;u<d;u++){const f=r[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:h,sort:c}}function Cg(){let r=new WeakMap;function t(n,i){const s=r.get(n);let o;return s===void 0?(o=new mc,r.set(n,[o])):i>=s.length?(o=new mc,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function Pg(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new Xt};break;case"SpotLight":e={position:new P,direction:new P,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new P,halfWidth:new P,halfHeight:new P};break}return r[t.id]=e,e}}}function Lg(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let Ig=0;function Dg(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function Ug(r){const t=new Pg,e=Lg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);const i=new P,s=new Zt,o=new Zt;function a(c){let h=0,u=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,b=0,y=0,_=0,R=0,A=0,C=0;c.sort(Dg);for(let w=0,M=c.length;w<M;w++){const I=c[w],V=I.color,k=I.intensity,O=I.distance,K=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=V.r*k,u+=V.g*k,d+=V.b*k;else if(I.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(I.sh.coefficients[G],k);C++}else if(I.isDirectionalLight){const G=t.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const nt=I.shadow,W=e.get(I);W.shadowIntensity=nt.intensity,W.shadowBias=nt.bias,W.shadowNormalBias=nt.normalBias,W.shadowRadius=nt.radius,W.shadowMapSize=nt.mapSize,n.directionalShadow[f]=W,n.directionalShadowMap[f]=K,n.directionalShadowMatrix[f]=I.shadow.matrix,b++}n.directional[f]=G,f++}else if(I.isSpotLight){const G=t.get(I);G.position.setFromMatrixPosition(I.matrixWorld),G.color.copy(V).multiplyScalar(k),G.distance=O,G.coneCos=Math.cos(I.angle),G.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),G.decay=I.decay,n.spot[v]=G;const nt=I.shadow;if(I.map&&(n.spotLightMap[R]=I.map,R++,nt.updateMatrices(I),I.castShadow&&A++),n.spotLightMatrix[v]=nt.matrix,I.castShadow){const W=e.get(I);W.shadowIntensity=nt.intensity,W.shadowBias=nt.bias,W.shadowNormalBias=nt.normalBias,W.shadowRadius=nt.radius,W.shadowMapSize=nt.mapSize,n.spotShadow[v]=W,n.spotShadowMap[v]=K,_++}v++}else if(I.isRectAreaLight){const G=t.get(I);G.color.copy(V).multiplyScalar(k),G.halfWidth.set(I.width*.5,0,0),G.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=G,m++}else if(I.isPointLight){const G=t.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),G.distance=I.distance,G.decay=I.decay,I.castShadow){const nt=I.shadow,W=e.get(I);W.shadowIntensity=nt.intensity,W.shadowBias=nt.bias,W.shadowNormalBias=nt.normalBias,W.shadowRadius=nt.radius,W.shadowMapSize=nt.mapSize,W.shadowCameraNear=nt.camera.near,W.shadowCameraFar=nt.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=K,n.pointShadowMatrix[g]=I.shadow.matrix,y++}n.point[g]=G,g++}else if(I.isHemisphereLight){const G=t.get(I);G.skyColor.copy(I.color).multiplyScalar(k),G.groundColor.copy(I.groundColor).multiplyScalar(k),n.hemi[p]=G,p++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ht.LTC_FLOAT_1,n.rectAreaLTC2=ht.LTC_FLOAT_2):(n.rectAreaLTC1=ht.LTC_HALF_1,n.rectAreaLTC2=ht.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const L=n.hash;(L.directionalLength!==f||L.pointLength!==g||L.spotLength!==v||L.rectAreaLength!==m||L.hemiLength!==p||L.numDirectionalShadows!==b||L.numPointShadows!==y||L.numSpotShadows!==_||L.numSpotMaps!==R||L.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+R-A,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=C,L.directionalLength=f,L.pointLength=g,L.spotLength=v,L.rectAreaLength=m,L.hemiLength=p,L.numDirectionalShadows=b,L.numPointShadows=y,L.numSpotShadows=_,L.numSpotMaps=R,L.numLightProbes=C,n.version=Ig++)}function l(c,h){let u=0,d=0,f=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){const y=c[p];if(y.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),u++}else if(y.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),f++}else if(y.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),o.identity(),s.copy(y.matrixWorld),s.premultiply(m),o.extractRotation(s),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){const _=n.point[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:n}}function gc(r){const t=new Ug(r),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function Ng(r){let t=new WeakMap;function e(i,s=0){const o=t.get(i);let a;return o===void 0?(a=new gc(r),t.set(i,[a])):s>=o.length?(a=new gc(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Fg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kg=`uniform sampler2D shadow_pass;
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
}`;function Og(r,t,e){let n=new Ba;const i=new rt,s=new rt,o=new de,a=new cf({depthPacking:Eu}),l=new hf,c={},h=e.maxTextureSize,u={[Xn]:ke,[ke]:Xn,[ln]:ln},d=new Yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:Fg,fragmentShader:kg}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new De;g.setAttribute("position",new Re(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Tt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bc;let p=this.type;this.render=function(A,C,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const w=r.getRenderTarget(),M=r.getActiveCubeFace(),I=r.getActiveMipmapLevel(),V=r.state;V.setBlending(Vn),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const k=p!==Tn&&this.type===Tn,O=p===Tn&&this.type!==Tn;for(let K=0,G=A.length;K<G;K++){const nt=A[K],W=nt.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",nt,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);const ct=W.getFrameExtents();if(i.multiply(ct),s.copy(W.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/ct.x),i.x=s.x*ct.x,W.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/ct.y),i.y=s.y*ct.y,W.mapSize.y=s.y)),W.map===null||k===!0||O===!0){const wt=this.type!==Tn?{minFilter:qe,magFilter:qe}:{};W.map!==null&&W.map.dispose(),W.map=new mi(i.x,i.y,wt),W.map.texture.name=nt.name+".shadowMap",W.camera.updateProjectionMatrix()}r.setRenderTarget(W.map),r.clear();const vt=W.getViewportCount();for(let wt=0;wt<vt;wt++){const Vt=W.getViewport(wt);o.set(s.x*Vt.x,s.y*Vt.y,s.x*Vt.z,s.y*Vt.w),V.viewport(o),W.updateMatrices(nt,wt),n=W.getFrustum(),_(C,L,W.camera,nt,this.type)}W.isPointLightShadow!==!0&&this.type===Tn&&b(W,L),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(w,M,I)};function b(A,C){const L=t.update(v);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new mi(i.x,i.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,r.setRenderTarget(A.mapPass),r.clear(),r.renderBufferDirect(C,null,L,d,v,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,r.setRenderTarget(A.map),r.clear(),r.renderBufferDirect(C,null,L,f,v,null)}function y(A,C,L,w){let M=null;const I=L.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)M=I;else if(M=L.isPointLight===!0?l:a,r.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const V=M.uuid,k=C.uuid;let O=c[V];O===void 0&&(O={},c[V]=O);let K=O[k];K===void 0&&(K=M.clone(),O[k]=K,C.addEventListener("dispose",R)),M=K}if(M.visible=C.visible,M.wireframe=C.wireframe,w===Tn?M.side=C.shadowSide!==null?C.shadowSide:C.side:M.side=C.shadowSide!==null?C.shadowSide:u[C.side],M.alphaMap=C.alphaMap,M.alphaTest=C.alphaTest,M.map=C.map,M.clipShadows=C.clipShadows,M.clippingPlanes=C.clippingPlanes,M.clipIntersection=C.clipIntersection,M.displacementMap=C.displacementMap,M.displacementScale=C.displacementScale,M.displacementBias=C.displacementBias,M.wireframeLinewidth=C.wireframeLinewidth,M.linewidth=C.linewidth,L.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const V=r.properties.get(M);V.light=L}return M}function _(A,C,L,w,M){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&M===Tn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,A.matrixWorld);const k=t.update(A),O=A.material;if(Array.isArray(O)){const K=k.groups;for(let G=0,nt=K.length;G<nt;G++){const W=K[G],ct=O[W.materialIndex];if(ct&&ct.visible){const vt=y(A,ct,w,M);A.onBeforeShadow(r,A,C,L,k,vt,W),r.renderBufferDirect(L,null,k,vt,A,W),A.onAfterShadow(r,A,C,L,k,vt,W)}}}else if(O.visible){const K=y(A,O,w,M);A.onBeforeShadow(r,A,C,L,k,K,null),r.renderBufferDirect(L,null,k,K,A,null),A.onAfterShadow(r,A,C,L,k,K,null)}}const V=A.children;for(let k=0,O=V.length;k<O;k++)_(V[k],C,L,w,M)}function R(A){A.target.removeEventListener("dispose",R);for(const L in c){const w=c[L],M=A.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}const Bg={[Oo]:Bo,[zo]:Go,[Ho]:Wo,[ji]:Vo,[Bo]:Oo,[Go]:zo,[Wo]:Ho,[Vo]:ji};function zg(r,t){function e(){let D=!1;const dt=new de;let X=null;const Z=new de(0,0,0,0);return{setMask:function(gt){X!==gt&&!D&&(r.colorMask(gt,gt,gt,gt),X=gt)},setLocked:function(gt){D=gt},setClear:function(gt,mt,Gt,_e,Ce){Ce===!0&&(gt*=_e,mt*=_e,Gt*=_e),dt.set(gt,mt,Gt,_e),Z.equals(dt)===!1&&(r.clearColor(gt,mt,Gt,_e),Z.copy(dt))},reset:function(){D=!1,X=null,Z.set(-1,0,0,0)}}}function n(){let D=!1,dt=!1,X=null,Z=null,gt=null;return{setReversed:function(mt){if(dt!==mt){const Gt=t.get("EXT_clip_control");dt?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT);const _e=gt;gt=null,this.setClear(_e)}dt=mt},getReversed:function(){return dt},setTest:function(mt){mt?at(r.DEPTH_TEST):Pt(r.DEPTH_TEST)},setMask:function(mt){X!==mt&&!D&&(r.depthMask(mt),X=mt)},setFunc:function(mt){if(dt&&(mt=Bg[mt]),Z!==mt){switch(mt){case Oo:r.depthFunc(r.NEVER);break;case Bo:r.depthFunc(r.ALWAYS);break;case zo:r.depthFunc(r.LESS);break;case ji:r.depthFunc(r.LEQUAL);break;case Ho:r.depthFunc(r.EQUAL);break;case Vo:r.depthFunc(r.GEQUAL);break;case Go:r.depthFunc(r.GREATER);break;case Wo:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Z=mt}},setLocked:function(mt){D=mt},setClear:function(mt){gt!==mt&&(dt&&(mt=1-mt),r.clearDepth(mt),gt=mt)},reset:function(){D=!1,X=null,Z=null,gt=null,dt=!1}}}function i(){let D=!1,dt=null,X=null,Z=null,gt=null,mt=null,Gt=null,_e=null,Ce=null;return{setTest:function(ce){D||(ce?at(r.STENCIL_TEST):Pt(r.STENCIL_TEST))},setMask:function(ce){dt!==ce&&!D&&(r.stencilMask(ce),dt=ce)},setFunc:function(ce,en,yn){(X!==ce||Z!==en||gt!==yn)&&(r.stencilFunc(ce,en,yn),X=ce,Z=en,gt=yn)},setOp:function(ce,en,yn){(mt!==ce||Gt!==en||_e!==yn)&&(r.stencilOp(ce,en,yn),mt=ce,Gt=en,_e=yn)},setLocked:function(ce){D=ce},setClear:function(ce){Ce!==ce&&(r.clearStencil(ce),Ce=ce)},reset:function(){D=!1,dt=null,X=null,Z=null,gt=null,mt=null,Gt=null,_e=null,Ce=null}}}const s=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,b=null,y=null,_=null,R=null,A=null,C=new Xt(0,0,0),L=0,w=!1,M=null,I=null,V=null,k=null,O=null;const K=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,nt=0;const W=r.getParameter(r.VERSION);W.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(W)[1]),G=nt>=1):W.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),G=nt>=2);let ct=null,vt={};const wt=r.getParameter(r.SCISSOR_BOX),Vt=r.getParameter(r.VIEWPORT),oe=new de().fromArray(wt),$=new de().fromArray(Vt);function ot(D,dt,X,Z){const gt=new Uint8Array(4),mt=r.createTexture();r.bindTexture(D,mt),r.texParameteri(D,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(D,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Gt=0;Gt<X;Gt++)D===r.TEXTURE_3D||D===r.TEXTURE_2D_ARRAY?r.texImage3D(dt,0,r.RGBA,1,1,Z,0,r.RGBA,r.UNSIGNED_BYTE,gt):r.texImage2D(dt+Gt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,gt);return mt}const Et={};Et[r.TEXTURE_2D]=ot(r.TEXTURE_2D,r.TEXTURE_2D,1),Et[r.TEXTURE_CUBE_MAP]=ot(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[r.TEXTURE_2D_ARRAY]=ot(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Et[r.TEXTURE_3D]=ot(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),at(r.DEPTH_TEST),o.setFunc(ji),Q(!1),yt(ol),at(r.CULL_FACE),T(Vn);function at(D){h[D]!==!0&&(r.enable(D),h[D]=!0)}function Pt(D){h[D]!==!1&&(r.disable(D),h[D]=!1)}function kt(D,dt){return u[D]!==dt?(r.bindFramebuffer(D,dt),u[D]=dt,D===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=dt),D===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=dt),!0):!1}function Ft(D,dt){let X=f,Z=!1;if(D){X=d.get(dt),X===void 0&&(X=[],d.set(dt,X));const gt=D.textures;if(X.length!==gt.length||X[0]!==r.COLOR_ATTACHMENT0){for(let mt=0,Gt=gt.length;mt<Gt;mt++)X[mt]=r.COLOR_ATTACHMENT0+mt;X.length=gt.length,Z=!0}}else X[0]!==r.BACK&&(X[0]=r.BACK,Z=!0);Z&&r.drawBuffers(X)}function Qt(D){return g!==D?(r.useProgram(D),g=D,!0):!1}const j={[ai]:r.FUNC_ADD,[Jh]:r.FUNC_SUBTRACT,[Qh]:r.FUNC_REVERSE_SUBTRACT};j[tu]=r.MIN,j[eu]=r.MAX;const it={[nu]:r.ZERO,[iu]:r.ONE,[su]:r.SRC_COLOR,[Fo]:r.SRC_ALPHA,[hu]:r.SRC_ALPHA_SATURATE,[lu]:r.DST_COLOR,[ou]:r.DST_ALPHA,[ru]:r.ONE_MINUS_SRC_COLOR,[ko]:r.ONE_MINUS_SRC_ALPHA,[cu]:r.ONE_MINUS_DST_COLOR,[au]:r.ONE_MINUS_DST_ALPHA,[uu]:r.CONSTANT_COLOR,[du]:r.ONE_MINUS_CONSTANT_COLOR,[fu]:r.CONSTANT_ALPHA,[pu]:r.ONE_MINUS_CONSTANT_ALPHA};function T(D,dt,X,Z,gt,mt,Gt,_e,Ce,ce){if(D===Vn){v===!0&&(Pt(r.BLEND),v=!1);return}if(v===!1&&(at(r.BLEND),v=!0),D!==jh){if(D!==m||ce!==w){if((p!==ai||_!==ai)&&(r.blendEquation(r.FUNC_ADD),p=ai,_=ai),ce)switch(D){case di:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case dn:r.blendFunc(r.ONE,r.ONE);break;case al:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case ll:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case di:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case dn:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case al:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case ll:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}b=null,y=null,R=null,A=null,C.set(0,0,0),L=0,m=D,w=ce}return}gt=gt||dt,mt=mt||X,Gt=Gt||Z,(dt!==p||gt!==_)&&(r.blendEquationSeparate(j[dt],j[gt]),p=dt,_=gt),(X!==b||Z!==y||mt!==R||Gt!==A)&&(r.blendFuncSeparate(it[X],it[Z],it[mt],it[Gt]),b=X,y=Z,R=mt,A=Gt),(_e.equals(C)===!1||Ce!==L)&&(r.blendColor(_e.r,_e.g,_e.b,Ce),C.copy(_e),L=Ce),m=D,w=!1}function Rt(D,dt){D.side===ln?Pt(r.CULL_FACE):at(r.CULL_FACE);let X=D.side===ke;dt&&(X=!X),Q(X),D.blending===di&&D.transparent===!1?T(Vn):T(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),s.setMask(D.colorWrite);const Z=D.stencilWrite;a.setTest(Z),Z&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Nt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?at(r.SAMPLE_ALPHA_TO_COVERAGE):Pt(r.SAMPLE_ALPHA_TO_COVERAGE)}function Q(D){M!==D&&(D?r.frontFace(r.CW):r.frontFace(r.CCW),M=D)}function yt(D){D!==Kh?(at(r.CULL_FACE),D!==I&&(D===ol?r.cullFace(r.BACK):D===Zh?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Pt(r.CULL_FACE),I=D}function st(D){D!==V&&(G&&r.lineWidth(D),V=D)}function Nt(D,dt,X){D?(at(r.POLYGON_OFFSET_FILL),(k!==dt||O!==X)&&(r.polygonOffset(dt,X),k=dt,O=X)):Pt(r.POLYGON_OFFSET_FILL)}function pt(D){D?at(r.SCISSOR_TEST):Pt(r.SCISSOR_TEST)}function E(D){D===void 0&&(D=r.TEXTURE0+K-1),ct!==D&&(r.activeTexture(D),ct=D)}function x(D,dt,X){X===void 0&&(ct===null?X=r.TEXTURE0+K-1:X=ct);let Z=vt[X];Z===void 0&&(Z={type:void 0,texture:void 0},vt[X]=Z),(Z.type!==D||Z.texture!==dt)&&(ct!==X&&(r.activeTexture(X),ct=X),r.bindTexture(D,dt||Et[D]),Z.type=D,Z.texture=dt)}function F(){const D=vt[ct];D!==void 0&&D.type!==void 0&&(r.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Y(){try{r.compressedTexImage2D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function J(){try{r.compressedTexImage3D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function q(){try{r.texSubImage2D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function At(){try{r.texSubImage3D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ut(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function _t(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Kt(){try{r.texStorage2D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function et(){try{r.texStorage3D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Mt(){try{r.texImage2D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Dt(){try{r.texImage3D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ot(D){oe.equals(D)===!1&&(r.scissor(D.x,D.y,D.z,D.w),oe.copy(D))}function St(D){$.equals(D)===!1&&(r.viewport(D.x,D.y,D.z,D.w),$.copy(D))}function jt(D,dt){let X=c.get(dt);X===void 0&&(X=new WeakMap,c.set(dt,X));let Z=X.get(D);Z===void 0&&(Z=r.getUniformBlockIndex(dt,D.name),X.set(D,Z))}function Yt(D,dt){const Z=c.get(dt).get(D);l.get(dt)!==Z&&(r.uniformBlockBinding(dt,Z,D.__bindingPointIndex),l.set(dt,Z))}function fe(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},ct=null,vt={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,b=null,y=null,_=null,R=null,A=null,C=new Xt(0,0,0),L=0,w=!1,M=null,I=null,V=null,k=null,O=null,oe.set(0,0,r.canvas.width,r.canvas.height),$.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:at,disable:Pt,bindFramebuffer:kt,drawBuffers:Ft,useProgram:Qt,setBlending:T,setMaterial:Rt,setFlipSided:Q,setCullFace:yt,setLineWidth:st,setPolygonOffset:Nt,setScissorTest:pt,activeTexture:E,bindTexture:x,unbindTexture:F,compressedTexImage2D:Y,compressedTexImage3D:J,texImage2D:Mt,texImage3D:Dt,updateUBOMapping:jt,uniformBlockBinding:Yt,texStorage2D:Kt,texStorage3D:et,texSubImage2D:q,texSubImage3D:At,compressedTexSubImage2D:ut,compressedTexSubImage3D:_t,scissor:Ot,viewport:St,reset:fe}}function Hg(r,t,e,n,i,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new rt,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,x){return f?new OffscreenCanvas(E,x):Ir("canvas")}function v(E,x,F){let Y=1;const J=pt(E);if((J.width>F||J.height>F)&&(Y=F/Math.max(J.width,J.height)),Y<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const q=Math.floor(Y*J.width),At=Math.floor(Y*J.height);u===void 0&&(u=g(q,At));const ut=x?g(q,At):u;return ut.width=q,ut.height=At,ut.getContext("2d").drawImage(E,0,0,q,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+q+"x"+At+")."),ut}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),E;return E}function m(E){return E.generateMipmaps}function p(E){r.generateMipmap(E)}function b(E){return E.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?r.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function y(E,x,F,Y,J=!1){if(E!==null){if(r[E]!==void 0)return r[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let q=x;if(x===r.RED&&(F===r.FLOAT&&(q=r.R32F),F===r.HALF_FLOAT&&(q=r.R16F),F===r.UNSIGNED_BYTE&&(q=r.R8)),x===r.RED_INTEGER&&(F===r.UNSIGNED_BYTE&&(q=r.R8UI),F===r.UNSIGNED_SHORT&&(q=r.R16UI),F===r.UNSIGNED_INT&&(q=r.R32UI),F===r.BYTE&&(q=r.R8I),F===r.SHORT&&(q=r.R16I),F===r.INT&&(q=r.R32I)),x===r.RG&&(F===r.FLOAT&&(q=r.RG32F),F===r.HALF_FLOAT&&(q=r.RG16F),F===r.UNSIGNED_BYTE&&(q=r.RG8)),x===r.RG_INTEGER&&(F===r.UNSIGNED_BYTE&&(q=r.RG8UI),F===r.UNSIGNED_SHORT&&(q=r.RG16UI),F===r.UNSIGNED_INT&&(q=r.RG32UI),F===r.BYTE&&(q=r.RG8I),F===r.SHORT&&(q=r.RG16I),F===r.INT&&(q=r.RG32I)),x===r.RGB_INTEGER&&(F===r.UNSIGNED_BYTE&&(q=r.RGB8UI),F===r.UNSIGNED_SHORT&&(q=r.RGB16UI),F===r.UNSIGNED_INT&&(q=r.RGB32UI),F===r.BYTE&&(q=r.RGB8I),F===r.SHORT&&(q=r.RGB16I),F===r.INT&&(q=r.RGB32I)),x===r.RGBA_INTEGER&&(F===r.UNSIGNED_BYTE&&(q=r.RGBA8UI),F===r.UNSIGNED_SHORT&&(q=r.RGBA16UI),F===r.UNSIGNED_INT&&(q=r.RGBA32UI),F===r.BYTE&&(q=r.RGBA8I),F===r.SHORT&&(q=r.RGBA16I),F===r.INT&&(q=r.RGBA32I)),x===r.RGB&&F===r.UNSIGNED_INT_5_9_9_9_REV&&(q=r.RGB9_E5),x===r.RGBA){const At=J?Pr:ie.getTransfer(Y);F===r.FLOAT&&(q=r.RGBA32F),F===r.HALF_FLOAT&&(q=r.RGBA16F),F===r.UNSIGNED_BYTE&&(q=At===ue?r.SRGB8_ALPHA8:r.RGBA8),F===r.UNSIGNED_SHORT_4_4_4_4&&(q=r.RGBA4),F===r.UNSIGNED_SHORT_5_5_5_1&&(q=r.RGB5_A1)}return(q===r.R16F||q===r.R32F||q===r.RG16F||q===r.RG32F||q===r.RGBA16F||q===r.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function _(E,x){let F;return E?x===null||x===pi||x===ts?F=r.DEPTH24_STENCIL8:x===pn?F=r.DEPTH32F_STENCIL8:x===Ps&&(F=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===pi||x===ts?F=r.DEPTH_COMPONENT24:x===pn?F=r.DEPTH_COMPONENT32F:x===Ps&&(F=r.DEPTH_COMPONENT16),F}function R(E,x){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==qe&&E.minFilter!==fn?Math.log2(Math.max(x.width,x.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?x.mipmaps.length:1}function A(E){const x=E.target;x.removeEventListener("dispose",A),L(x),x.isVideoTexture&&h.delete(x)}function C(E){const x=E.target;x.removeEventListener("dispose",C),M(x)}function L(E){const x=n.get(E);if(x.__webglInit===void 0)return;const F=E.source,Y=d.get(F);if(Y){const J=Y[x.__cacheKey];J.usedTimes--,J.usedTimes===0&&w(E),Object.keys(Y).length===0&&d.delete(F)}n.remove(E)}function w(E){const x=n.get(E);r.deleteTexture(x.__webglTexture);const F=E.source,Y=d.get(F);delete Y[x.__cacheKey],o.memory.textures--}function M(E){const x=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(x.__webglFramebuffer[Y]))for(let J=0;J<x.__webglFramebuffer[Y].length;J++)r.deleteFramebuffer(x.__webglFramebuffer[Y][J]);else r.deleteFramebuffer(x.__webglFramebuffer[Y]);x.__webglDepthbuffer&&r.deleteRenderbuffer(x.__webglDepthbuffer[Y])}else{if(Array.isArray(x.__webglFramebuffer))for(let Y=0;Y<x.__webglFramebuffer.length;Y++)r.deleteFramebuffer(x.__webglFramebuffer[Y]);else r.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&r.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&r.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Y=0;Y<x.__webglColorRenderbuffer.length;Y++)x.__webglColorRenderbuffer[Y]&&r.deleteRenderbuffer(x.__webglColorRenderbuffer[Y]);x.__webglDepthRenderbuffer&&r.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const F=E.textures;for(let Y=0,J=F.length;Y<J;Y++){const q=n.get(F[Y]);q.__webglTexture&&(r.deleteTexture(q.__webglTexture),o.memory.textures--),n.remove(F[Y])}n.remove(E)}let I=0;function V(){I=0}function k(){const E=I;return E>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+i.maxTextures),I+=1,E}function O(E){const x=[];return x.push(E.wrapS),x.push(E.wrapT),x.push(E.wrapR||0),x.push(E.magFilter),x.push(E.minFilter),x.push(E.anisotropy),x.push(E.internalFormat),x.push(E.format),x.push(E.type),x.push(E.generateMipmaps),x.push(E.premultiplyAlpha),x.push(E.flipY),x.push(E.unpackAlignment),x.push(E.colorSpace),x.join()}function K(E,x){const F=n.get(E);if(E.isVideoTexture&&st(E),E.isRenderTargetTexture===!1&&E.version>0&&F.__version!==E.version){const Y=E.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(F,E,x);return}}e.bindTexture(r.TEXTURE_2D,F.__webglTexture,r.TEXTURE0+x)}function G(E,x){const F=n.get(E);if(E.version>0&&F.__version!==E.version){$(F,E,x);return}e.bindTexture(r.TEXTURE_2D_ARRAY,F.__webglTexture,r.TEXTURE0+x)}function nt(E,x){const F=n.get(E);if(E.version>0&&F.__version!==E.version){$(F,E,x);return}e.bindTexture(r.TEXTURE_3D,F.__webglTexture,r.TEXTURE0+x)}function W(E,x){const F=n.get(E);if(E.version>0&&F.__version!==E.version){ot(F,E,x);return}e.bindTexture(r.TEXTURE_CUBE_MAP,F.__webglTexture,r.TEXTURE0+x)}const ct={[fi]:r.REPEAT,[ci]:r.CLAMP_TO_EDGE,[qo]:r.MIRRORED_REPEAT},vt={[qe]:r.NEAREST,[bu]:r.NEAREST_MIPMAP_NEAREST,[Vs]:r.NEAREST_MIPMAP_LINEAR,[fn]:r.LINEAR,[Vr]:r.LINEAR_MIPMAP_NEAREST,[hi]:r.LINEAR_MIPMAP_LINEAR},wt={[Au]:r.NEVER,[Du]:r.ALWAYS,[Ru]:r.LESS,[th]:r.LEQUAL,[Cu]:r.EQUAL,[Iu]:r.GEQUAL,[Pu]:r.GREATER,[Lu]:r.NOTEQUAL};function Vt(E,x){if(x.type===pn&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===fn||x.magFilter===Vr||x.magFilter===Vs||x.magFilter===hi||x.minFilter===fn||x.minFilter===Vr||x.minFilter===Vs||x.minFilter===hi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(E,r.TEXTURE_WRAP_S,ct[x.wrapS]),r.texParameteri(E,r.TEXTURE_WRAP_T,ct[x.wrapT]),(E===r.TEXTURE_3D||E===r.TEXTURE_2D_ARRAY)&&r.texParameteri(E,r.TEXTURE_WRAP_R,ct[x.wrapR]),r.texParameteri(E,r.TEXTURE_MAG_FILTER,vt[x.magFilter]),r.texParameteri(E,r.TEXTURE_MIN_FILTER,vt[x.minFilter]),x.compareFunction&&(r.texParameteri(E,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(E,r.TEXTURE_COMPARE_FUNC,wt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===qe||x.minFilter!==Vs&&x.minFilter!==hi||x.type===pn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const F=t.get("EXT_texture_filter_anisotropic");r.texParameterf(E,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,i.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function oe(E,x){let F=!1;E.__webglInit===void 0&&(E.__webglInit=!0,x.addEventListener("dispose",A));const Y=x.source;let J=d.get(Y);J===void 0&&(J={},d.set(Y,J));const q=O(x);if(q!==E.__cacheKey){J[q]===void 0&&(J[q]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,F=!0),J[q].usedTimes++;const At=J[E.__cacheKey];At!==void 0&&(J[E.__cacheKey].usedTimes--,At.usedTimes===0&&w(x)),E.__cacheKey=q,E.__webglTexture=J[q].texture}return F}function $(E,x,F){let Y=r.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Y=r.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Y=r.TEXTURE_3D);const J=oe(E,x),q=x.source;e.bindTexture(Y,E.__webglTexture,r.TEXTURE0+F);const At=n.get(q);if(q.version!==At.__version||J===!0){e.activeTexture(r.TEXTURE0+F);const ut=ie.getPrimaries(ie.workingColorSpace),_t=x.colorSpace===zn?null:ie.getPrimaries(x.colorSpace),Kt=x.colorSpace===zn||ut===_t?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,x.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,x.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);let et=v(x.image,!1,i.maxTextureSize);et=Nt(x,et);const Mt=s.convert(x.format,x.colorSpace),Dt=s.convert(x.type);let Ot=y(x.internalFormat,Mt,Dt,x.colorSpace,x.isVideoTexture);Vt(Y,x);let St;const jt=x.mipmaps,Yt=x.isVideoTexture!==!0,fe=At.__version===void 0||J===!0,D=q.dataReady,dt=R(x,et);if(x.isDepthTexture)Ot=_(x.format===es,x.type),fe&&(Yt?e.texStorage2D(r.TEXTURE_2D,1,Ot,et.width,et.height):e.texImage2D(r.TEXTURE_2D,0,Ot,et.width,et.height,0,Mt,Dt,null));else if(x.isDataTexture)if(jt.length>0){Yt&&fe&&e.texStorage2D(r.TEXTURE_2D,dt,Ot,jt[0].width,jt[0].height);for(let X=0,Z=jt.length;X<Z;X++)St=jt[X],Yt?D&&e.texSubImage2D(r.TEXTURE_2D,X,0,0,St.width,St.height,Mt,Dt,St.data):e.texImage2D(r.TEXTURE_2D,X,Ot,St.width,St.height,0,Mt,Dt,St.data);x.generateMipmaps=!1}else Yt?(fe&&e.texStorage2D(r.TEXTURE_2D,dt,Ot,et.width,et.height),D&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,et.width,et.height,Mt,Dt,et.data)):e.texImage2D(r.TEXTURE_2D,0,Ot,et.width,et.height,0,Mt,Dt,et.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Yt&&fe&&e.texStorage3D(r.TEXTURE_2D_ARRAY,dt,Ot,jt[0].width,jt[0].height,et.depth);for(let X=0,Z=jt.length;X<Z;X++)if(St=jt[X],x.format!==hn)if(Mt!==null)if(Yt){if(D)if(x.layerUpdates.size>0){const gt=Yl(St.width,St.height,x.format,x.type);for(const mt of x.layerUpdates){const Gt=St.data.subarray(mt*gt/St.data.BYTES_PER_ELEMENT,(mt+1)*gt/St.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,X,0,0,mt,St.width,St.height,1,Mt,Gt)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,X,0,0,0,St.width,St.height,et.depth,Mt,St.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,X,Ot,St.width,St.height,et.depth,0,St.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Yt?D&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,X,0,0,0,St.width,St.height,et.depth,Mt,Dt,St.data):e.texImage3D(r.TEXTURE_2D_ARRAY,X,Ot,St.width,St.height,et.depth,0,Mt,Dt,St.data)}else{Yt&&fe&&e.texStorage2D(r.TEXTURE_2D,dt,Ot,jt[0].width,jt[0].height);for(let X=0,Z=jt.length;X<Z;X++)St=jt[X],x.format!==hn?Mt!==null?Yt?D&&e.compressedTexSubImage2D(r.TEXTURE_2D,X,0,0,St.width,St.height,Mt,St.data):e.compressedTexImage2D(r.TEXTURE_2D,X,Ot,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Yt?D&&e.texSubImage2D(r.TEXTURE_2D,X,0,0,St.width,St.height,Mt,Dt,St.data):e.texImage2D(r.TEXTURE_2D,X,Ot,St.width,St.height,0,Mt,Dt,St.data)}else if(x.isDataArrayTexture)if(Yt){if(fe&&e.texStorage3D(r.TEXTURE_2D_ARRAY,dt,Ot,et.width,et.height,et.depth),D)if(x.layerUpdates.size>0){const X=Yl(et.width,et.height,x.format,x.type);for(const Z of x.layerUpdates){const gt=et.data.subarray(Z*X/et.data.BYTES_PER_ELEMENT,(Z+1)*X/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Z,et.width,et.height,1,Mt,Dt,gt)}x.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,Mt,Dt,et.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Ot,et.width,et.height,et.depth,0,Mt,Dt,et.data);else if(x.isData3DTexture)Yt?(fe&&e.texStorage3D(r.TEXTURE_3D,dt,Ot,et.width,et.height,et.depth),D&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,Mt,Dt,et.data)):e.texImage3D(r.TEXTURE_3D,0,Ot,et.width,et.height,et.depth,0,Mt,Dt,et.data);else if(x.isFramebufferTexture){if(fe)if(Yt)e.texStorage2D(r.TEXTURE_2D,dt,Ot,et.width,et.height);else{let X=et.width,Z=et.height;for(let gt=0;gt<dt;gt++)e.texImage2D(r.TEXTURE_2D,gt,Ot,X,Z,0,Mt,Dt,null),X>>=1,Z>>=1}}else if(jt.length>0){if(Yt&&fe){const X=pt(jt[0]);e.texStorage2D(r.TEXTURE_2D,dt,Ot,X.width,X.height)}for(let X=0,Z=jt.length;X<Z;X++)St=jt[X],Yt?D&&e.texSubImage2D(r.TEXTURE_2D,X,0,0,Mt,Dt,St):e.texImage2D(r.TEXTURE_2D,X,Ot,Mt,Dt,St);x.generateMipmaps=!1}else if(Yt){if(fe){const X=pt(et);e.texStorage2D(r.TEXTURE_2D,dt,Ot,X.width,X.height)}D&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,Mt,Dt,et)}else e.texImage2D(r.TEXTURE_2D,0,Ot,Mt,Dt,et);m(x)&&p(Y),At.__version=q.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function ot(E,x,F){if(x.image.length!==6)return;const Y=oe(E,x),J=x.source;e.bindTexture(r.TEXTURE_CUBE_MAP,E.__webglTexture,r.TEXTURE0+F);const q=n.get(J);if(J.version!==q.__version||Y===!0){e.activeTexture(r.TEXTURE0+F);const At=ie.getPrimaries(ie.workingColorSpace),ut=x.colorSpace===zn?null:ie.getPrimaries(x.colorSpace),_t=x.colorSpace===zn||At===ut?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,x.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,x.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);const Kt=x.isCompressedTexture||x.image[0].isCompressedTexture,et=x.image[0]&&x.image[0].isDataTexture,Mt=[];for(let Z=0;Z<6;Z++)!Kt&&!et?Mt[Z]=v(x.image[Z],!0,i.maxCubemapSize):Mt[Z]=et?x.image[Z].image:x.image[Z],Mt[Z]=Nt(x,Mt[Z]);const Dt=Mt[0],Ot=s.convert(x.format,x.colorSpace),St=s.convert(x.type),jt=y(x.internalFormat,Ot,St,x.colorSpace),Yt=x.isVideoTexture!==!0,fe=q.__version===void 0||Y===!0,D=J.dataReady;let dt=R(x,Dt);Vt(r.TEXTURE_CUBE_MAP,x);let X;if(Kt){Yt&&fe&&e.texStorage2D(r.TEXTURE_CUBE_MAP,dt,jt,Dt.width,Dt.height);for(let Z=0;Z<6;Z++){X=Mt[Z].mipmaps;for(let gt=0;gt<X.length;gt++){const mt=X[gt];x.format!==hn?Ot!==null?Yt?D&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,gt,0,0,mt.width,mt.height,Ot,mt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,gt,jt,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Yt?D&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,gt,0,0,mt.width,mt.height,Ot,St,mt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,gt,jt,mt.width,mt.height,0,Ot,St,mt.data)}}}else{if(X=x.mipmaps,Yt&&fe){X.length>0&&dt++;const Z=pt(Mt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,dt,jt,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(et){Yt?D&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Mt[Z].width,Mt[Z].height,Ot,St,Mt[Z].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,jt,Mt[Z].width,Mt[Z].height,0,Ot,St,Mt[Z].data);for(let gt=0;gt<X.length;gt++){const Gt=X[gt].image[Z].image;Yt?D&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,gt+1,0,0,Gt.width,Gt.height,Ot,St,Gt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,gt+1,jt,Gt.width,Gt.height,0,Ot,St,Gt.data)}}else{Yt?D&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Ot,St,Mt[Z]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,jt,Ot,St,Mt[Z]);for(let gt=0;gt<X.length;gt++){const mt=X[gt];Yt?D&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,gt+1,0,0,Ot,St,mt.image[Z]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,gt+1,jt,Ot,St,mt.image[Z])}}}m(x)&&p(r.TEXTURE_CUBE_MAP),q.__version=J.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function Et(E,x,F,Y,J,q){const At=s.convert(F.format,F.colorSpace),ut=s.convert(F.type),_t=y(F.internalFormat,At,ut,F.colorSpace),Kt=n.get(x),et=n.get(F);if(et.__renderTarget=x,!Kt.__hasExternalTextures){const Mt=Math.max(1,x.width>>q),Dt=Math.max(1,x.height>>q);J===r.TEXTURE_3D||J===r.TEXTURE_2D_ARRAY?e.texImage3D(J,q,_t,Mt,Dt,x.depth,0,At,ut,null):e.texImage2D(J,q,_t,Mt,Dt,0,At,ut,null)}e.bindFramebuffer(r.FRAMEBUFFER,E),yt(x)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Y,J,et.__webglTexture,0,Q(x)):(J===r.TEXTURE_2D||J>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,Y,J,et.__webglTexture,q),e.bindFramebuffer(r.FRAMEBUFFER,null)}function at(E,x,F){if(r.bindRenderbuffer(r.RENDERBUFFER,E),x.depthBuffer){const Y=x.depthTexture,J=Y&&Y.isDepthTexture?Y.type:null,q=_(x.stencilBuffer,J),At=x.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ut=Q(x);yt(x)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ut,q,x.width,x.height):F?r.renderbufferStorageMultisample(r.RENDERBUFFER,ut,q,x.width,x.height):r.renderbufferStorage(r.RENDERBUFFER,q,x.width,x.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,At,r.RENDERBUFFER,E)}else{const Y=x.textures;for(let J=0;J<Y.length;J++){const q=Y[J],At=s.convert(q.format,q.colorSpace),ut=s.convert(q.type),_t=y(q.internalFormat,At,ut,q.colorSpace),Kt=Q(x);F&&yt(x)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Kt,_t,x.width,x.height):yt(x)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Kt,_t,x.width,x.height):r.renderbufferStorage(r.RENDERBUFFER,_t,x.width,x.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Pt(E,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,E),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=n.get(x.depthTexture);Y.__renderTarget=x,(!Y.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),K(x.depthTexture,0);const J=Y.__webglTexture,q=Q(x);if(x.depthTexture.format===Yi)yt(x)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,J,0,q):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,J,0);else if(x.depthTexture.format===es)yt(x)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,J,0,q):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function kt(E){const x=n.get(E),F=E.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==E.depthTexture){const Y=E.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),Y){const J=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,Y.removeEventListener("dispose",J)};Y.addEventListener("dispose",J),x.__depthDisposeCallback=J}x.__boundDepthTexture=Y}if(E.depthTexture&&!x.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");Pt(x.__webglFramebuffer,E)}else if(F){x.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(r.FRAMEBUFFER,x.__webglFramebuffer[Y]),x.__webglDepthbuffer[Y]===void 0)x.__webglDepthbuffer[Y]=r.createRenderbuffer(),at(x.__webglDepthbuffer[Y],E,!1);else{const J=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,q=x.__webglDepthbuffer[Y];r.bindRenderbuffer(r.RENDERBUFFER,q),r.framebufferRenderbuffer(r.FRAMEBUFFER,J,r.RENDERBUFFER,q)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=r.createRenderbuffer(),at(x.__webglDepthbuffer,E,!1);else{const Y=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,J=x.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,J),r.framebufferRenderbuffer(r.FRAMEBUFFER,Y,r.RENDERBUFFER,J)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Ft(E,x,F){const Y=n.get(E);x!==void 0&&Et(Y.__webglFramebuffer,E,E.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),F!==void 0&&kt(E)}function Qt(E){const x=E.texture,F=n.get(E),Y=n.get(x);E.addEventListener("dispose",C);const J=E.textures,q=E.isWebGLCubeRenderTarget===!0,At=J.length>1;if(At||(Y.__webglTexture===void 0&&(Y.__webglTexture=r.createTexture()),Y.__version=x.version,o.memory.textures++),q){F.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(x.mipmaps&&x.mipmaps.length>0){F.__webglFramebuffer[ut]=[];for(let _t=0;_t<x.mipmaps.length;_t++)F.__webglFramebuffer[ut][_t]=r.createFramebuffer()}else F.__webglFramebuffer[ut]=r.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){F.__webglFramebuffer=[];for(let ut=0;ut<x.mipmaps.length;ut++)F.__webglFramebuffer[ut]=r.createFramebuffer()}else F.__webglFramebuffer=r.createFramebuffer();if(At)for(let ut=0,_t=J.length;ut<_t;ut++){const Kt=n.get(J[ut]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=r.createTexture(),o.memory.textures++)}if(E.samples>0&&yt(E)===!1){F.__webglMultisampledFramebuffer=r.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let ut=0;ut<J.length;ut++){const _t=J[ut];F.__webglColorRenderbuffer[ut]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,F.__webglColorRenderbuffer[ut]);const Kt=s.convert(_t.format,_t.colorSpace),et=s.convert(_t.type),Mt=y(_t.internalFormat,Kt,et,_t.colorSpace,E.isXRRenderTarget===!0),Dt=Q(E);r.renderbufferStorageMultisample(r.RENDERBUFFER,Dt,Mt,E.width,E.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ut,r.RENDERBUFFER,F.__webglColorRenderbuffer[ut])}r.bindRenderbuffer(r.RENDERBUFFER,null),E.depthBuffer&&(F.__webglDepthRenderbuffer=r.createRenderbuffer(),at(F.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(q){e.bindTexture(r.TEXTURE_CUBE_MAP,Y.__webglTexture),Vt(r.TEXTURE_CUBE_MAP,x);for(let ut=0;ut<6;ut++)if(x.mipmaps&&x.mipmaps.length>0)for(let _t=0;_t<x.mipmaps.length;_t++)Et(F.__webglFramebuffer[ut][_t],E,x,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ut,_t);else Et(F.__webglFramebuffer[ut],E,x,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);m(x)&&p(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let ut=0,_t=J.length;ut<_t;ut++){const Kt=J[ut],et=n.get(Kt);e.bindTexture(r.TEXTURE_2D,et.__webglTexture),Vt(r.TEXTURE_2D,Kt),Et(F.__webglFramebuffer,E,Kt,r.COLOR_ATTACHMENT0+ut,r.TEXTURE_2D,0),m(Kt)&&p(r.TEXTURE_2D)}e.unbindTexture()}else{let ut=r.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ut=E.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(ut,Y.__webglTexture),Vt(ut,x),x.mipmaps&&x.mipmaps.length>0)for(let _t=0;_t<x.mipmaps.length;_t++)Et(F.__webglFramebuffer[_t],E,x,r.COLOR_ATTACHMENT0,ut,_t);else Et(F.__webglFramebuffer,E,x,r.COLOR_ATTACHMENT0,ut,0);m(x)&&p(ut),e.unbindTexture()}E.depthBuffer&&kt(E)}function j(E){const x=E.textures;for(let F=0,Y=x.length;F<Y;F++){const J=x[F];if(m(J)){const q=b(E),At=n.get(J).__webglTexture;e.bindTexture(q,At),p(q),e.unbindTexture()}}}const it=[],T=[];function Rt(E){if(E.samples>0){if(yt(E)===!1){const x=E.textures,F=E.width,Y=E.height;let J=r.COLOR_BUFFER_BIT;const q=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,At=n.get(E),ut=x.length>1;if(ut)for(let _t=0;_t<x.length;_t++)e.bindFramebuffer(r.FRAMEBUFFER,At.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+_t,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,At.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+_t,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let _t=0;_t<x.length;_t++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(J|=r.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(J|=r.STENCIL_BUFFER_BIT)),ut){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,At.__webglColorRenderbuffer[_t]);const Kt=n.get(x[_t]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Kt,0)}r.blitFramebuffer(0,0,F,Y,0,0,F,Y,J,r.NEAREST),l===!0&&(it.length=0,T.length=0,it.push(r.COLOR_ATTACHMENT0+_t),E.depthBuffer&&E.resolveDepthBuffer===!1&&(it.push(q),T.push(q),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,T)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,it))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ut)for(let _t=0;_t<x.length;_t++){e.bindFramebuffer(r.FRAMEBUFFER,At.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+_t,r.RENDERBUFFER,At.__webglColorRenderbuffer[_t]);const Kt=n.get(x[_t]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,At.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+_t,r.TEXTURE_2D,Kt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){const x=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[x])}}}function Q(E){return Math.min(i.maxSamples,E.samples)}function yt(E){const x=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function st(E){const x=o.render.frame;h.get(E)!==x&&(h.set(E,x),E.update())}function Nt(E,x){const F=E.colorSpace,Y=E.format,J=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||F!==ns&&F!==zn&&(ie.getTransfer(F)===ue?(Y!==hn||J!==Ln)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),x}function pt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=V,this.setTexture2D=K,this.setTexture2DArray=G,this.setTexture3D=nt,this.setTextureCube=W,this.rebindTextures=Ft,this.setupRenderTarget=Qt,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=kt,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=yt}function Vg(r,t){function e(n,i=zn){let s;const o=ie.getTransfer(i);if(n===Ln)return r.UNSIGNED_BYTE;if(n===Pa)return r.UNSIGNED_SHORT_4_4_4_4;if(n===La)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Yc)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Wc)return r.BYTE;if(n===Xc)return r.SHORT;if(n===Ps)return r.UNSIGNED_SHORT;if(n===Ca)return r.INT;if(n===pi)return r.UNSIGNED_INT;if(n===pn)return r.FLOAT;if(n===Os)return r.HALF_FLOAT;if(n===qc)return r.ALPHA;if(n===$c)return r.RGB;if(n===hn)return r.RGBA;if(n===Kc)return r.LUMINANCE;if(n===Zc)return r.LUMINANCE_ALPHA;if(n===Yi)return r.DEPTH_COMPONENT;if(n===es)return r.DEPTH_STENCIL;if(n===Ia)return r.RED;if(n===Da)return r.RED_INTEGER;if(n===jc)return r.RG;if(n===Ua)return r.RG_INTEGER;if(n===Na)return r.RGBA_INTEGER;if(n===br||n===wr||n===Er||n===Tr)if(o===ue)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===br)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Er)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Tr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===br)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Er)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Tr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$o||n===Ko||n===Zo||n===jo)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===$o)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ko)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Zo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===jo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Jo||n===Qo||n===ta)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Jo||n===Qo)return o===ue?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===ta)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ea||n===na||n===ia||n===sa||n===ra||n===oa||n===aa||n===la||n===ca||n===ha||n===ua||n===da||n===fa||n===pa)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ea)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===na)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ia)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===sa)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ra)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===oa)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===aa)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===la)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ca)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ha)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ua)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===da)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fa)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===pa)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ar||n===ma||n===ga)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Ar)return o===ue?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ma)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ga)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Jc||n===va||n===_a||n===ya)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Ar)return s.COMPRESSED_RED_RGTC1_EXT;if(n===va)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_a)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ya)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ts?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}const Gg={type:"move"};class wo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Gg)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new re;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Wg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xg=`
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

}`;class Yg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Ie,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Yn({vertexShader:Wg,fragmentShader:Xg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Tt(new qn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class qg extends rs{constructor(t,e){super();const n=this;let i=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const v=new Yg,m=e.getContextAttributes();let p=null,b=null;const y=[],_=[],R=new rt;let A=null;const C=new Ye;C.viewport=new de;const L=new Ye;L.viewport=new de;const w=[C,L],M=new pf;let I=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ot=y[$];return ot===void 0&&(ot=new wo,y[$]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function($){let ot=y[$];return ot===void 0&&(ot=new wo,y[$]=ot),ot.getGripSpace()},this.getHand=function($){let ot=y[$];return ot===void 0&&(ot=new wo,y[$]=ot),ot.getHandSpace()};function k($){const ot=_.indexOf($.inputSource);if(ot===-1)return;const Et=y[ot];Et!==void 0&&(Et.update($.inputSource,$.frame,c||o),Et.dispatchEvent({type:$.type,data:$.inputSource}))}function O(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",O),i.removeEventListener("inputsourceschange",K);for(let $=0;$<y.length;$++){const ot=_[$];ot!==null&&(_[$]=null,y[$].disconnect(ot))}I=null,V=null,v.reset(),t.setRenderTarget(p),f=null,d=null,u=null,i=null,b=null,oe.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",O),i.addEventListener("inputsourceschange",K),m.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(R),i.enabledFeatures!==void 0&&i.enabledFeatures.includes("layers")){let Et=null,at=null,Pt=null;m.depth&&(Pt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=m.stencil?es:Yi,at=m.stencil?ts:pi);const kt={colorFormat:e.RGBA8,depthFormat:Pt,scaleFactor:s};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(kt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new mi(d.textureWidth,d.textureHeight,{format:hn,type:Ln,depthTexture:new ph(d.textureWidth,d.textureHeight,at,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{const Et={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,Et),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new mi(f.framebufferWidth,f.framebufferHeight,{format:hn,type:Ln,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),oe.setContext(i),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function K($){for(let ot=0;ot<$.removed.length;ot++){const Et=$.removed[ot],at=_.indexOf(Et);at>=0&&(_[at]=null,y[at].disconnect(Et))}for(let ot=0;ot<$.added.length;ot++){const Et=$.added[ot];let at=_.indexOf(Et);if(at===-1){for(let kt=0;kt<y.length;kt++)if(kt>=_.length){_.push(Et),at=kt;break}else if(_[kt]===null){_[kt]=Et,at=kt;break}if(at===-1)break}const Pt=y[at];Pt&&Pt.connect(Et)}}const G=new P,nt=new P;function W($,ot,Et){G.setFromMatrixPosition(ot.matrixWorld),nt.setFromMatrixPosition(Et.matrixWorld);const at=G.distanceTo(nt),Pt=ot.projectionMatrix.elements,kt=Et.projectionMatrix.elements,Ft=Pt[14]/(Pt[10]-1),Qt=Pt[14]/(Pt[10]+1),j=(Pt[9]+1)/Pt[5],it=(Pt[9]-1)/Pt[5],T=(Pt[8]-1)/Pt[0],Rt=(kt[8]+1)/kt[0],Q=Ft*T,yt=Ft*Rt,st=at/(-T+Rt),Nt=st*-T;if(ot.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Nt),$.translateZ(st),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Pt[10]===-1)$.projectionMatrix.copy(ot.projectionMatrix),$.projectionMatrixInverse.copy(ot.projectionMatrixInverse);else{const pt=Ft+st,E=Qt+st,x=Q-Nt,F=yt+(at-Nt),Y=j*Qt/E*pt,J=it*Qt/E*pt;$.projectionMatrix.makePerspective(x,F,Y,J,pt,E),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function ct($,ot){ot===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ot.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let ot=$.near,Et=$.far;v.texture!==null&&(v.depthNear>0&&(ot=v.depthNear),v.depthFar>0&&(Et=v.depthFar)),M.near=L.near=C.near=ot,M.far=L.far=C.far=Et,(I!==M.near||V!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),I=M.near,V=M.far),C.layers.mask=$.layers.mask|2,L.layers.mask=$.layers.mask|4,M.layers.mask=C.layers.mask|L.layers.mask;const at=$.parent,Pt=M.cameras;ct(M,at);for(let kt=0;kt<Pt.length;kt++)ct(Pt[kt],at);Pt.length===2?W(M,C,L):M.projectionMatrix.copy(C.projectionMatrix),vt($,M,at)};function vt($,ot,Et){Et===null?$.matrix.copy(ot.matrixWorld):($.matrix.copy(Et.matrixWorld),$.matrix.invert(),$.matrix.multiply(ot.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ot.projectionMatrix),$.projectionMatrixInverse.copy(ot.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Ls*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let wt=null;function Vt($,ot){if(h=ot.getViewerPose(c||o),g=ot,h!==null){const Et=h.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let at=!1;Et.length!==M.cameras.length&&(M.cameras.length=0,at=!0);for(let kt=0;kt<Et.length;kt++){const Ft=Et[kt];let Qt=null;if(f!==null)Qt=f.getViewport(Ft);else{const it=u.getViewSubImage(d,Ft);Qt=it.viewport,kt===0&&(t.setRenderTargetTextures(b,it.colorTexture,d.ignoreDepthValues?void 0:it.depthStencilTexture),t.setRenderTarget(b))}let j=w[kt];j===void 0&&(j=new Ye,j.layers.enable(kt),j.viewport=new de,w[kt]=j),j.matrix.fromArray(Ft.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(Ft.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(Qt.x,Qt.y,Qt.width,Qt.height),kt===0&&(M.matrix.copy(j.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),at===!0&&M.cameras.push(j)}const Pt=i.enabledFeatures;if(Pt&&Pt.includes("depth-sensing")){const kt=u.getDepthInformation(Et[0]);kt&&kt.isValid&&kt.texture&&v.init(t,kt,i.renderState)}}for(let Et=0;Et<y.length;Et++){const at=_[Et],Pt=y[Et];at!==null&&Pt!==void 0&&Pt.update(at,ot,c||o)}wt&&wt($,ot),ot.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ot}),g=null}const oe=new wh;oe.setAnimationLoop(Vt),this.setAnimationLoop=function($){wt=$},this.dispose=function(){}}}const ni=new ze,$g=new Zt;function Kg(r,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,lh(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,b,y,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),v(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,b,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===ke&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===ke&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const b=t.get(p),y=b.envMap,_=b.envMapRotation;y&&(m.envMap.value=y,ni.copy(_),ni.x*=-1,ni.y*=-1,ni.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ni.y*=-1,ni.z*=-1),m.envMapRotation.value.setFromMatrix4($g.makeRotationFromEuler(ni)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ke&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const b=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Zg(r,t,e,n){let i={},s={},o=[];const a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,y){const _=y.program;n.uniformBlockBinding(b,_)}function c(b,y){let _=i[b.id];_===void 0&&(g(b),_=h(b),i[b.id]=_,b.addEventListener("dispose",m));const R=y.program;n.updateUBOMapping(b,R);const A=t.render.frame;s[b.id]!==A&&(d(b),s[b.id]=A)}function h(b){const y=u();b.__bindingPointIndex=y;const _=r.createBuffer(),R=b.__size,A=b.usage;return r.bindBuffer(r.UNIFORM_BUFFER,_),r.bufferData(r.UNIFORM_BUFFER,R,A),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,y,_),_}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){const y=i[b.id],_=b.uniforms,R=b.__cache;r.bindBuffer(r.UNIFORM_BUFFER,y);for(let A=0,C=_.length;A<C;A++){const L=Array.isArray(_[A])?_[A]:[_[A]];for(let w=0,M=L.length;w<M;w++){const I=L[w];if(f(I,A,w,R)===!0){const V=I.__offset,k=Array.isArray(I.value)?I.value:[I.value];let O=0;for(let K=0;K<k.length;K++){const G=k[K],nt=v(G);typeof G=="number"||typeof G=="boolean"?(I.__data[0]=G,r.bufferSubData(r.UNIFORM_BUFFER,V+O,I.__data)):G.isMatrix3?(I.__data[0]=G.elements[0],I.__data[1]=G.elements[1],I.__data[2]=G.elements[2],I.__data[3]=0,I.__data[4]=G.elements[3],I.__data[5]=G.elements[4],I.__data[6]=G.elements[5],I.__data[7]=0,I.__data[8]=G.elements[6],I.__data[9]=G.elements[7],I.__data[10]=G.elements[8],I.__data[11]=0):(G.toArray(I.__data,O),O+=nt.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,V,I.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(b,y,_,R){const A=b.value,C=y+"_"+_;if(R[C]===void 0)return typeof A=="number"||typeof A=="boolean"?R[C]=A:R[C]=A.clone(),!0;{const L=R[C];if(typeof A=="number"||typeof A=="boolean"){if(L!==A)return R[C]=A,!0}else if(L.equals(A)===!1)return L.copy(A),!0}return!1}function g(b){const y=b.uniforms;let _=0;const R=16;for(let C=0,L=y.length;C<L;C++){const w=Array.isArray(y[C])?y[C]:[y[C]];for(let M=0,I=w.length;M<I;M++){const V=w[M],k=Array.isArray(V.value)?V.value:[V.value];for(let O=0,K=k.length;O<K;O++){const G=k[O],nt=v(G),W=_%R,ct=W%nt.boundary,vt=W+ct;_+=ct,vt!==0&&R-vt<nt.storage&&(_+=R-vt),V.__data=new Float32Array(nt.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=_,_+=nt.storage}}}const A=_%R;return A>0&&(_+=R-A),b.__size=_,b.__cache={},this}function v(b){const y={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(y.boundary=4,y.storage=4):b.isVector2?(y.boundary=8,y.storage=8):b.isVector3||b.isColor?(y.boundary=16,y.storage=12):b.isVector4?(y.boundary=16,y.storage=16):b.isMatrix3?(y.boundary=48,y.storage=48):b.isMatrix4?(y.boundary=64,y.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),y}function m(b){const y=b.target;y.removeEventListener("dispose",m);const _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),r.deleteBuffer(i[y.id]),delete i[y.id],delete s[y.id]}function p(){for(const b in i)r.deleteBuffer(i[b]);o=[],i={},s={}}return{bind:l,update:c,dispose:p}}class jg{constructor(t={}){const{canvas:e=Zu(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const b=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Be,this.toneMapping=Gn,this.toneMappingExposure=1;const _=this;let R=!1,A=0,C=0,L=null,w=-1,M=null;const I=new de,V=new de;let k=null;const O=new Xt(0);let K=0,G=e.width,nt=e.height,W=1,ct=null,vt=null;const wt=new de(0,0,G,nt),Vt=new de(0,0,G,nt);let oe=!1;const $=new Ba;let ot=!1,Et=!1;this.transmissionResolutionScale=1;const at=new Zt,Pt=new Zt,kt=new P,Ft=new de,Qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let j=!1;function it(){return L===null?W:1}let T=n;function Rt(S,U){return e.getContext(S,U)}try{const S={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ra}`),e.addEventListener("webglcontextlost",Z,!1),e.addEventListener("webglcontextrestored",gt,!1),e.addEventListener("webglcontextcreationerror",mt,!1),T===null){const U="webgl2";if(T=Rt(U,S),T===null)throw Rt(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Q,yt,st,Nt,pt,E,x,F,Y,J,q,At,ut,_t,Kt,et,Mt,Dt,Ot,St,jt,Yt,fe,D;function dt(){Q=new o0(T),Q.init(),Yt=new Vg(T,Q),yt=new t0(T,Q,t,Yt),st=new zg(T,Q),yt.reverseDepthBuffer&&d&&st.buffers.depth.setReversed(!0),Nt=new c0(T),pt=new Ag,E=new Hg(T,Q,st,pt,yt,Yt,Nt),x=new n0(_),F=new r0(_),Y=new gf(T),fe=new Jm(T,Y),J=new a0(T,Y,Nt,fe),q=new u0(T,J,Y,Nt),Ot=new h0(T,yt,E),et=new e0(pt),At=new Tg(_,x,F,Q,yt,fe,et),ut=new Kg(_,pt),_t=new Cg,Kt=new Ng(Q),Dt=new jm(_,x,F,st,q,f,l),Mt=new Og(_,q,yt),D=new Zg(T,Nt,yt,st),St=new Qm(T,Q,Nt),jt=new l0(T,Q,Nt),Nt.programs=At.programs,_.capabilities=yt,_.extensions=Q,_.properties=pt,_.renderLists=_t,_.shadowMap=Mt,_.state=st,_.info=Nt}dt();const X=new qg(_,T);this.xr=X,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){const S=Q.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=Q.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(S){S!==void 0&&(W=S,this.setSize(G,nt,!1))},this.getSize=function(S){return S.set(G,nt)},this.setSize=function(S,U,B=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=S,nt=U,e.width=Math.floor(S*W),e.height=Math.floor(U*W),B===!0&&(e.style.width=S+"px",e.style.height=U+"px"),this.setViewport(0,0,S,U)},this.getDrawingBufferSize=function(S){return S.set(G*W,nt*W).floor()},this.setDrawingBufferSize=function(S,U,B){G=S,nt=U,W=B,e.width=Math.floor(S*B),e.height=Math.floor(U*B),this.setViewport(0,0,S,U)},this.getCurrentViewport=function(S){return S.copy(I)},this.getViewport=function(S){return S.copy(wt)},this.setViewport=function(S,U,B,z){S.isVector4?wt.set(S.x,S.y,S.z,S.w):wt.set(S,U,B,z),st.viewport(I.copy(wt).multiplyScalar(W).round())},this.getScissor=function(S){return S.copy(Vt)},this.setScissor=function(S,U,B,z){S.isVector4?Vt.set(S.x,S.y,S.z,S.w):Vt.set(S,U,B,z),st.scissor(V.copy(Vt).multiplyScalar(W).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(S){st.setScissorTest(oe=S)},this.setOpaqueSort=function(S){ct=S},this.setTransparentSort=function(S){vt=S},this.getClearColor=function(S){return S.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor.apply(Dt,arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha.apply(Dt,arguments)},this.clear=function(S=!0,U=!0,B=!0){let z=0;if(S){let N=!1;if(L!==null){const tt=L.texture.format;N=tt===Na||tt===Ua||tt===Da}if(N){const tt=L.texture.type,ft=tt===Ln||tt===pi||tt===Ps||tt===ts||tt===Pa||tt===La,xt=Dt.getClearColor(),bt=Dt.getClearAlpha(),Bt=xt.r,zt=xt.g,Lt=xt.b;ft?(g[0]=Bt,g[1]=zt,g[2]=Lt,g[3]=bt,T.clearBufferuiv(T.COLOR,0,g)):(v[0]=Bt,v[1]=zt,v[2]=Lt,v[3]=bt,T.clearBufferiv(T.COLOR,0,v))}else z|=T.COLOR_BUFFER_BIT}U&&(z|=T.DEPTH_BUFFER_BIT),B&&(z|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Z,!1),e.removeEventListener("webglcontextrestored",gt,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),Dt.dispose(),_t.dispose(),Kt.dispose(),pt.dispose(),x.dispose(),F.dispose(),q.dispose(),fe.dispose(),D.dispose(),At.dispose(),X.dispose(),X.removeEventListener("sessionstart",Qa),X.removeEventListener("sessionend",tl),Kn.stop()};function Z(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function gt(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const S=Nt.autoReset,U=Mt.enabled,B=Mt.autoUpdate,z=Mt.needsUpdate,N=Mt.type;dt(),Nt.autoReset=S,Mt.enabled=U,Mt.autoUpdate=B,Mt.needsUpdate=z,Mt.type=N}function mt(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Gt(S){const U=S.target;U.removeEventListener("dispose",Gt),_e(U)}function _e(S){Ce(S),pt.remove(S)}function Ce(S){const U=pt.get(S).programs;U!==void 0&&(U.forEach(function(B){At.releaseProgram(B)}),S.isShaderMaterial&&At.releaseShaderCache(S))}this.renderBufferDirect=function(S,U,B,z,N,tt){U===null&&(U=Qt);const ft=N.isMesh&&N.matrixWorld.determinant()<0,xt=Gh(S,U,B,z,N);st.setMaterial(z,ft);let bt=B.index,Bt=1;if(z.wireframe===!0){if(bt=J.getWireframeAttribute(B),bt===void 0)return;Bt=2}const zt=B.drawRange,Lt=B.attributes.position;let te=zt.start*Bt,ae=(zt.start+zt.count)*Bt;tt!==null&&(te=Math.max(te,tt.start*Bt),ae=Math.min(ae,(tt.start+tt.count)*Bt)),bt!==null?(te=Math.max(te,0),ae=Math.min(ae,bt.count)):Lt!=null&&(te=Math.max(te,0),ae=Math.min(ae,Lt.count));const Me=ae-te;if(Me<0||Me===1/0)return;fe.setup(N,z,xt,B,bt);let ye,ne=St;if(bt!==null&&(ye=Y.get(bt),ne=jt,ne.setIndex(ye)),N.isMesh)z.wireframe===!0?(st.setLineWidth(z.wireframeLinewidth*it()),ne.setMode(T.LINES)):ne.setMode(T.TRIANGLES);else if(N.isLine){let It=z.linewidth;It===void 0&&(It=1),st.setLineWidth(It*it()),N.isLineSegments?ne.setMode(T.LINES):N.isLineLoop?ne.setMode(T.LINE_LOOP):ne.setMode(T.LINE_STRIP)}else N.isPoints?ne.setMode(T.POINTS):N.isSprite&&ne.setMode(T.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)ne.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))ne.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const It=N._multiDrawStarts,Ae=N._multiDrawCounts,le=N._multiDrawCount,nn=bt?Y.get(bt).bytesPerElement:1,xi=pt.get(z).currentProgram.getUniforms();for(let Ve=0;Ve<le;Ve++)xi.setValue(T,"_gl_DrawID",Ve),ne.render(It[Ve]/nn,Ae[Ve])}else if(N.isInstancedMesh)ne.renderInstances(te,Me,N.count);else if(B.isInstancedBufferGeometry){const It=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,Ae=Math.min(B.instanceCount,It);ne.renderInstances(te,Me,Ae)}else ne.render(te,Me)};function ce(S,U,B){S.transparent===!0&&S.side===ln&&S.forceSinglePass===!1?(S.side=ke,S.needsUpdate=!0,Hs(S,U,B),S.side=Xn,S.needsUpdate=!0,Hs(S,U,B),S.side=ln):Hs(S,U,B)}this.compile=function(S,U,B=null){B===null&&(B=S),p=Kt.get(B),p.init(U),y.push(p),B.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),S!==B&&S.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();const z=new Set;return S.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const tt=N.material;if(tt)if(Array.isArray(tt))for(let ft=0;ft<tt.length;ft++){const xt=tt[ft];ce(xt,B,N),z.add(xt)}else ce(tt,B,N),z.add(tt)}),y.pop(),p=null,z},this.compileAsync=function(S,U,B=null){const z=this.compile(S,U,B);return new Promise(N=>{function tt(){if(z.forEach(function(ft){pt.get(ft).currentProgram.isReady()&&z.delete(ft)}),z.size===0){N(S);return}setTimeout(tt,10)}Q.get("KHR_parallel_shader_compile")!==null?tt():setTimeout(tt,10)})};let en=null;function yn(S){en&&en(S)}function Qa(){Kn.stop()}function tl(){Kn.start()}const Kn=new wh;Kn.setAnimationLoop(yn),typeof self<"u"&&Kn.setContext(self),this.setAnimationLoop=function(S){en=S,X.setAnimationLoop(S),S===null?Kn.stop():Kn.start()},X.addEventListener("sessionstart",Qa),X.addEventListener("sessionend",tl),this.render=function(S,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(U),U=X.getCamera()),S.isScene===!0&&S.onBeforeRender(_,S,U,L),p=Kt.get(S,y.length),p.init(U),y.push(p),Pt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),$.setFromProjectionMatrix(Pt),Et=this.localClippingEnabled,ot=et.init(this.clippingPlanes,Et),m=_t.get(S,b.length),m.init(),b.push(m),X.enabled===!0&&X.isPresenting===!0){const tt=_.xr.getDepthSensingMesh();tt!==null&&zr(tt,U,-1/0,_.sortObjects)}zr(S,U,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(ct,vt),j=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,j&&Dt.addToRenderList(m,S),this.info.render.frame++,ot===!0&&et.beginShadows();const B=p.state.shadowsArray;Mt.render(B,S,U),ot===!0&&et.endShadows(),this.info.autoReset===!0&&this.info.reset();const z=m.opaque,N=m.transmissive;if(p.setupLights(),U.isArrayCamera){const tt=U.cameras;if(N.length>0)for(let ft=0,xt=tt.length;ft<xt;ft++){const bt=tt[ft];nl(z,N,S,bt)}j&&Dt.render(S);for(let ft=0,xt=tt.length;ft<xt;ft++){const bt=tt[ft];el(m,S,bt,bt.viewport)}}else N.length>0&&nl(z,N,S,U),j&&Dt.render(S),el(m,S,U);L!==null&&C===0&&(E.updateMultisampleRenderTarget(L),E.updateRenderTargetMipmap(L)),S.isScene===!0&&S.onAfterRender(_,S,U),fe.resetDefaultState(),w=-1,M=null,y.pop(),y.length>0?(p=y[y.length-1],ot===!0&&et.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function zr(S,U,B,z){if(S.visible===!1)return;if(S.layers.test(U.layers)){if(S.isGroup)B=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(U);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||$.intersectsSprite(S)){z&&Ft.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Pt);const ft=q.update(S),xt=S.material;xt.visible&&m.push(S,ft,xt,B,Ft.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||$.intersectsObject(S))){const ft=q.update(S),xt=S.material;if(z&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ft.copy(S.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Ft.copy(ft.boundingSphere.center)),Ft.applyMatrix4(S.matrixWorld).applyMatrix4(Pt)),Array.isArray(xt)){const bt=ft.groups;for(let Bt=0,zt=bt.length;Bt<zt;Bt++){const Lt=bt[Bt],te=xt[Lt.materialIndex];te&&te.visible&&m.push(S,ft,te,B,Ft.z,Lt)}}else xt.visible&&m.push(S,ft,xt,B,Ft.z,null)}}const tt=S.children;for(let ft=0,xt=tt.length;ft<xt;ft++)zr(tt[ft],U,B,z)}function el(S,U,B,z){const N=S.opaque,tt=S.transmissive,ft=S.transparent;p.setupLightsView(B),ot===!0&&et.setGlobalState(_.clippingPlanes,B),z&&st.viewport(I.copy(z)),N.length>0&&zs(N,U,B),tt.length>0&&zs(tt,U,B),ft.length>0&&zs(ft,U,B),st.buffers.depth.setTest(!0),st.buffers.depth.setMask(!0),st.buffers.color.setMask(!0),st.setPolygonOffset(!1)}function nl(S,U,B,z){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[z.id]===void 0&&(p.state.transmissionRenderTarget[z.id]=new mi(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?Os:Ln,minFilter:hi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ie.workingColorSpace}));const tt=p.state.transmissionRenderTarget[z.id],ft=z.viewport||I;tt.setSize(ft.z*_.transmissionResolutionScale,ft.w*_.transmissionResolutionScale);const xt=_.getRenderTarget();_.setRenderTarget(tt),_.getClearColor(O),K=_.getClearAlpha(),K<1&&_.setClearColor(16777215,.5),_.clear(),j&&Dt.render(B);const bt=_.toneMapping;_.toneMapping=Gn;const Bt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),p.setupLightsView(z),ot===!0&&et.setGlobalState(_.clippingPlanes,z),zs(S,B,z),E.updateMultisampleRenderTarget(tt),E.updateRenderTargetMipmap(tt),Q.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let Lt=0,te=U.length;Lt<te;Lt++){const ae=U[Lt],Me=ae.object,ye=ae.geometry,ne=ae.material,It=ae.group;if(ne.side===ln&&Me.layers.test(z.layers)){const Ae=ne.side;ne.side=ke,ne.needsUpdate=!0,il(Me,B,z,ye,ne,It),ne.side=Ae,ne.needsUpdate=!0,zt=!0}}zt===!0&&(E.updateMultisampleRenderTarget(tt),E.updateRenderTargetMipmap(tt))}_.setRenderTarget(xt),_.setClearColor(O,K),Bt!==void 0&&(z.viewport=Bt),_.toneMapping=bt}function zs(S,U,B){const z=U.isScene===!0?U.overrideMaterial:null;for(let N=0,tt=S.length;N<tt;N++){const ft=S[N],xt=ft.object,bt=ft.geometry,Bt=z===null?ft.material:z,zt=ft.group;xt.layers.test(B.layers)&&il(xt,U,B,bt,Bt,zt)}}function il(S,U,B,z,N,tt){S.onBeforeRender(_,U,B,z,N,tt),S.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),N.onBeforeRender(_,U,B,z,S,tt),N.transparent===!0&&N.side===ln&&N.forceSinglePass===!1?(N.side=ke,N.needsUpdate=!0,_.renderBufferDirect(B,U,z,N,S,tt),N.side=Xn,N.needsUpdate=!0,_.renderBufferDirect(B,U,z,N,S,tt),N.side=ln):_.renderBufferDirect(B,U,z,N,S,tt),S.onAfterRender(_,U,B,z,N,tt)}function Hs(S,U,B){U.isScene!==!0&&(U=Qt);const z=pt.get(S),N=p.state.lights,tt=p.state.shadowsArray,ft=N.state.version,xt=At.getParameters(S,N.state,tt,U,B),bt=At.getProgramCacheKey(xt);let Bt=z.programs;z.environment=S.isMeshStandardMaterial?U.environment:null,z.fog=U.fog,z.envMap=(S.isMeshStandardMaterial?F:x).get(S.envMap||z.environment),z.envMapRotation=z.environment!==null&&S.envMap===null?U.environmentRotation:S.envMapRotation,Bt===void 0&&(S.addEventListener("dispose",Gt),Bt=new Map,z.programs=Bt);let zt=Bt.get(bt);if(zt!==void 0){if(z.currentProgram===zt&&z.lightsStateVersion===ft)return rl(S,xt),zt}else xt.uniforms=At.getUniforms(S),S.onBeforeCompile(xt,_),zt=At.acquireProgram(xt,bt),Bt.set(bt,zt),z.uniforms=xt.uniforms;const Lt=z.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Lt.clippingPlanes=et.uniform),rl(S,xt),z.needsLights=Xh(S),z.lightsStateVersion=ft,z.needsLights&&(Lt.ambientLightColor.value=N.state.ambient,Lt.lightProbe.value=N.state.probe,Lt.directionalLights.value=N.state.directional,Lt.directionalLightShadows.value=N.state.directionalShadow,Lt.spotLights.value=N.state.spot,Lt.spotLightShadows.value=N.state.spotShadow,Lt.rectAreaLights.value=N.state.rectArea,Lt.ltc_1.value=N.state.rectAreaLTC1,Lt.ltc_2.value=N.state.rectAreaLTC2,Lt.pointLights.value=N.state.point,Lt.pointLightShadows.value=N.state.pointShadow,Lt.hemisphereLights.value=N.state.hemi,Lt.directionalShadowMap.value=N.state.directionalShadowMap,Lt.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Lt.spotShadowMap.value=N.state.spotShadowMap,Lt.spotLightMatrix.value=N.state.spotLightMatrix,Lt.spotLightMap.value=N.state.spotLightMap,Lt.pointShadowMap.value=N.state.pointShadowMap,Lt.pointShadowMatrix.value=N.state.pointShadowMatrix),z.currentProgram=zt,z.uniformsList=null,zt}function sl(S){if(S.uniformsList===null){const U=S.currentProgram.getUniforms();S.uniformsList=Rr.seqWithValue(U.seq,S.uniforms)}return S.uniformsList}function rl(S,U){const B=pt.get(S);B.outputColorSpace=U.outputColorSpace,B.batching=U.batching,B.batchingColor=U.batchingColor,B.instancing=U.instancing,B.instancingColor=U.instancingColor,B.instancingMorph=U.instancingMorph,B.skinning=U.skinning,B.morphTargets=U.morphTargets,B.morphNormals=U.morphNormals,B.morphColors=U.morphColors,B.morphTargetsCount=U.morphTargetsCount,B.numClippingPlanes=U.numClippingPlanes,B.numIntersection=U.numClipIntersection,B.vertexAlphas=U.vertexAlphas,B.vertexTangents=U.vertexTangents,B.toneMapping=U.toneMapping}function Gh(S,U,B,z,N){U.isScene!==!0&&(U=Qt),E.resetTextureUnits();const tt=U.fog,ft=z.isMeshStandardMaterial?U.environment:null,xt=L===null?_.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:ns,bt=(z.isMeshStandardMaterial?F:x).get(z.envMap||ft),Bt=z.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,zt=!!B.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Lt=!!B.morphAttributes.position,te=!!B.morphAttributes.normal,ae=!!B.morphAttributes.color;let Me=Gn;z.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Me=_.toneMapping);const ye=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ne=ye!==void 0?ye.length:0,It=pt.get(z),Ae=p.state.lights;if(ot===!0&&(Et===!0||S!==M)){const Ue=S===M&&z.id===w;et.setState(z,S,Ue)}let le=!1;z.version===It.__version?(It.needsLights&&It.lightsStateVersion!==Ae.state.version||It.outputColorSpace!==xt||N.isBatchedMesh&&It.batching===!1||!N.isBatchedMesh&&It.batching===!0||N.isBatchedMesh&&It.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&It.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&It.instancing===!1||!N.isInstancedMesh&&It.instancing===!0||N.isSkinnedMesh&&It.skinning===!1||!N.isSkinnedMesh&&It.skinning===!0||N.isInstancedMesh&&It.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&It.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&It.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&It.instancingMorph===!1&&N.morphTexture!==null||It.envMap!==bt||z.fog===!0&&It.fog!==tt||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==et.numPlanes||It.numIntersection!==et.numIntersection)||It.vertexAlphas!==Bt||It.vertexTangents!==zt||It.morphTargets!==Lt||It.morphNormals!==te||It.morphColors!==ae||It.toneMapping!==Me||It.morphTargetsCount!==ne)&&(le=!0):(le=!0,It.__version=z.version);let nn=It.currentProgram;le===!0&&(nn=Hs(z,U,N));let xi=!1,Ve=!1,cs=!1;const me=nn.getUniforms(),Ke=It.uniforms;if(st.useProgram(nn.program)&&(xi=!0,Ve=!0,cs=!0),z.id!==w&&(w=z.id,Ve=!0),xi||M!==S){st.buffers.depth.getReversed()?(at.copy(S.projectionMatrix),Ju(at),Qu(at),me.setValue(T,"projectionMatrix",at)):me.setValue(T,"projectionMatrix",S.projectionMatrix),me.setValue(T,"viewMatrix",S.matrixWorldInverse);const Oe=me.map.cameraPosition;Oe!==void 0&&Oe.setValue(T,kt.setFromMatrixPosition(S.matrixWorld)),yt.logarithmicDepthBuffer&&me.setValue(T,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&me.setValue(T,"isOrthographic",S.isOrthographicCamera===!0),M!==S&&(M=S,Ve=!0,cs=!0)}if(N.isSkinnedMesh){me.setOptional(T,N,"bindMatrix"),me.setOptional(T,N,"bindMatrixInverse");const Ue=N.skeleton;Ue&&(Ue.boneTexture===null&&Ue.computeBoneTexture(),me.setValue(T,"boneTexture",Ue.boneTexture,E))}N.isBatchedMesh&&(me.setOptional(T,N,"batchingTexture"),me.setValue(T,"batchingTexture",N._matricesTexture,E),me.setOptional(T,N,"batchingIdTexture"),me.setValue(T,"batchingIdTexture",N._indirectTexture,E),me.setOptional(T,N,"batchingColorTexture"),N._colorsTexture!==null&&me.setValue(T,"batchingColorTexture",N._colorsTexture,E));const Ze=B.morphAttributes;if((Ze.position!==void 0||Ze.normal!==void 0||Ze.color!==void 0)&&Ot.update(N,B,nn),(Ve||It.receiveShadow!==N.receiveShadow)&&(It.receiveShadow=N.receiveShadow,me.setValue(T,"receiveShadow",N.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(Ke.envMap.value=bt,Ke.flipEnvMap.value=bt.isCubeTexture&&bt.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&U.environment!==null&&(Ke.envMapIntensity.value=U.environmentIntensity),Ve&&(me.setValue(T,"toneMappingExposure",_.toneMappingExposure),It.needsLights&&Wh(Ke,cs),tt&&z.fog===!0&&ut.refreshFogUniforms(Ke,tt),ut.refreshMaterialUniforms(Ke,z,W,nt,p.state.transmissionRenderTarget[S.id]),Rr.upload(T,sl(It),Ke,E)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Rr.upload(T,sl(It),Ke,E),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&me.setValue(T,"center",N.center),me.setValue(T,"modelViewMatrix",N.modelViewMatrix),me.setValue(T,"normalMatrix",N.normalMatrix),me.setValue(T,"modelMatrix",N.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){const Ue=z.uniformsGroups;for(let Oe=0,Hr=Ue.length;Oe<Hr;Oe++){const Zn=Ue[Oe];D.update(Zn,nn),D.bind(Zn,nn)}}return nn}function Wh(S,U){S.ambientLightColor.needsUpdate=U,S.lightProbe.needsUpdate=U,S.directionalLights.needsUpdate=U,S.directionalLightShadows.needsUpdate=U,S.pointLights.needsUpdate=U,S.pointLightShadows.needsUpdate=U,S.spotLights.needsUpdate=U,S.spotLightShadows.needsUpdate=U,S.rectAreaLights.needsUpdate=U,S.hemisphereLights.needsUpdate=U}function Xh(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(S,U,B){pt.get(S.texture).__webglTexture=U,pt.get(S.depthTexture).__webglTexture=B;const z=pt.get(S);z.__hasExternalTextures=!0,z.__autoAllocateDepthBuffer=B===void 0,z.__autoAllocateDepthBuffer||Q.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,U){const B=pt.get(S);B.__webglFramebuffer=U,B.__useDefaultFramebuffer=U===void 0};const Yh=T.createFramebuffer();this.setRenderTarget=function(S,U=0,B=0){L=S,A=U,C=B;let z=!0,N=null,tt=!1,ft=!1;if(S){const bt=pt.get(S);if(bt.__useDefaultFramebuffer!==void 0)st.bindFramebuffer(T.FRAMEBUFFER,null),z=!1;else if(bt.__webglFramebuffer===void 0)E.setupRenderTarget(S);else if(bt.__hasExternalTextures)E.rebindTextures(S,pt.get(S.texture).__webglTexture,pt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Lt=S.depthTexture;if(bt.__boundDepthTexture!==Lt){if(Lt!==null&&pt.has(Lt)&&(S.width!==Lt.image.width||S.height!==Lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(S)}}const Bt=S.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(ft=!0);const zt=pt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(zt[U])?N=zt[U][B]:N=zt[U],tt=!0):S.samples>0&&E.useMultisampledRTT(S)===!1?N=pt.get(S).__webglMultisampledFramebuffer:Array.isArray(zt)?N=zt[B]:N=zt,I.copy(S.viewport),V.copy(S.scissor),k=S.scissorTest}else I.copy(wt).multiplyScalar(W).floor(),V.copy(Vt).multiplyScalar(W).floor(),k=oe;if(B!==0&&(N=Yh),st.bindFramebuffer(T.FRAMEBUFFER,N)&&z&&st.drawBuffers(S,N),st.viewport(I),st.scissor(V),st.setScissorTest(k),tt){const bt=pt.get(S.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+U,bt.__webglTexture,B)}else if(ft){const bt=pt.get(S.texture),Bt=U;T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,bt.__webglTexture,B,Bt)}else if(S!==null&&B!==0){const bt=pt.get(S.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,bt.__webglTexture,B)}w=-1},this.readRenderTargetPixels=function(S,U,B,z,N,tt,ft){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=pt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ft!==void 0&&(xt=xt[ft]),xt){st.bindFramebuffer(T.FRAMEBUFFER,xt);try{const bt=S.texture,Bt=bt.format,zt=bt.type;if(!yt.textureFormatReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!yt.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=S.width-z&&B>=0&&B<=S.height-N&&T.readPixels(U,B,z,N,Yt.convert(Bt),Yt.convert(zt),tt)}finally{const bt=L!==null?pt.get(L).__webglFramebuffer:null;st.bindFramebuffer(T.FRAMEBUFFER,bt)}}},this.readRenderTargetPixelsAsync=async function(S,U,B,z,N,tt,ft){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=pt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ft!==void 0&&(xt=xt[ft]),xt){const bt=S.texture,Bt=bt.format,zt=bt.type;if(!yt.textureFormatReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!yt.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=S.width-z&&B>=0&&B<=S.height-N){st.bindFramebuffer(T.FRAMEBUFFER,xt);const Lt=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,Lt),T.bufferData(T.PIXEL_PACK_BUFFER,tt.byteLength,T.STREAM_READ),T.readPixels(U,B,z,N,Yt.convert(Bt),Yt.convert(zt),0);const te=L!==null?pt.get(L).__webglFramebuffer:null;st.bindFramebuffer(T.FRAMEBUFFER,te);const ae=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await ju(T,ae,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,Lt),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,tt),T.deleteBuffer(Lt),T.deleteSync(ae),tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,U=null,B=0){S.isTexture!==!0&&(Vi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,S=arguments[1]);const z=Math.pow(2,-B),N=Math.floor(S.image.width*z),tt=Math.floor(S.image.height*z),ft=U!==null?U.x:0,xt=U!==null?U.y:0;E.setTexture2D(S,0),T.copyTexSubImage2D(T.TEXTURE_2D,B,0,0,ft,xt,N,tt),st.unbindTexture()};const qh=T.createFramebuffer(),$h=T.createFramebuffer();this.copyTextureToTexture=function(S,U,B=null,z=null,N=0,tt=null){S.isTexture!==!0&&(Vi("WebGLRenderer: copyTextureToTexture function signature has changed."),z=arguments[0]||null,S=arguments[1],U=arguments[2],tt=arguments[3]||0,B=null),tt===null&&(N!==0?(Vi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),tt=N,N=0):tt=0);let ft,xt,bt,Bt,zt,Lt,te,ae,Me;const ye=S.isCompressedTexture?S.mipmaps[tt]:S.image;if(B!==null)ft=B.max.x-B.min.x,xt=B.max.y-B.min.y,bt=B.isBox3?B.max.z-B.min.z:1,Bt=B.min.x,zt=B.min.y,Lt=B.isBox3?B.min.z:0;else{const Ze=Math.pow(2,-N);ft=Math.floor(ye.width*Ze),xt=Math.floor(ye.height*Ze),S.isDataArrayTexture?bt=ye.depth:S.isData3DTexture?bt=Math.floor(ye.depth*Ze):bt=1,Bt=0,zt=0,Lt=0}z!==null?(te=z.x,ae=z.y,Me=z.z):(te=0,ae=0,Me=0);const ne=Yt.convert(U.format),It=Yt.convert(U.type);let Ae;U.isData3DTexture?(E.setTexture3D(U,0),Ae=T.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(E.setTexture2DArray(U,0),Ae=T.TEXTURE_2D_ARRAY):(E.setTexture2D(U,0),Ae=T.TEXTURE_2D),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,U.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,U.unpackAlignment);const le=T.getParameter(T.UNPACK_ROW_LENGTH),nn=T.getParameter(T.UNPACK_IMAGE_HEIGHT),xi=T.getParameter(T.UNPACK_SKIP_PIXELS),Ve=T.getParameter(T.UNPACK_SKIP_ROWS),cs=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,ye.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,ye.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,Bt),T.pixelStorei(T.UNPACK_SKIP_ROWS,zt),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Lt);const me=S.isDataArrayTexture||S.isData3DTexture,Ke=U.isDataArrayTexture||U.isData3DTexture;if(S.isDepthTexture){const Ze=pt.get(S),Ue=pt.get(U),Oe=pt.get(Ze.__renderTarget),Hr=pt.get(Ue.__renderTarget);st.bindFramebuffer(T.READ_FRAMEBUFFER,Oe.__webglFramebuffer),st.bindFramebuffer(T.DRAW_FRAMEBUFFER,Hr.__webglFramebuffer);for(let Zn=0;Zn<bt;Zn++)me&&(T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,pt.get(S).__webglTexture,N,Lt+Zn),T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,pt.get(U).__webglTexture,tt,Me+Zn)),T.blitFramebuffer(Bt,zt,ft,xt,te,ae,ft,xt,T.DEPTH_BUFFER_BIT,T.NEAREST);st.bindFramebuffer(T.READ_FRAMEBUFFER,null),st.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(N!==0||S.isRenderTargetTexture||pt.has(S)){const Ze=pt.get(S),Ue=pt.get(U);st.bindFramebuffer(T.READ_FRAMEBUFFER,qh),st.bindFramebuffer(T.DRAW_FRAMEBUFFER,$h);for(let Oe=0;Oe<bt;Oe++)me?T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Ze.__webglTexture,N,Lt+Oe):T.framebufferTexture2D(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Ze.__webglTexture,N),Ke?T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Ue.__webglTexture,tt,Me+Oe):T.framebufferTexture2D(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Ue.__webglTexture,tt),N!==0?T.blitFramebuffer(Bt,zt,ft,xt,te,ae,ft,xt,T.COLOR_BUFFER_BIT,T.NEAREST):Ke?T.copyTexSubImage3D(Ae,tt,te,ae,Me+Oe,Bt,zt,ft,xt):T.copyTexSubImage2D(Ae,tt,te,ae,Bt,zt,ft,xt);st.bindFramebuffer(T.READ_FRAMEBUFFER,null),st.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else Ke?S.isDataTexture||S.isData3DTexture?T.texSubImage3D(Ae,tt,te,ae,Me,ft,xt,bt,ne,It,ye.data):U.isCompressedArrayTexture?T.compressedTexSubImage3D(Ae,tt,te,ae,Me,ft,xt,bt,ne,ye.data):T.texSubImage3D(Ae,tt,te,ae,Me,ft,xt,bt,ne,It,ye):S.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,tt,te,ae,ft,xt,ne,It,ye.data):S.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,tt,te,ae,ye.width,ye.height,ne,ye.data):T.texSubImage2D(T.TEXTURE_2D,tt,te,ae,ft,xt,ne,It,ye);T.pixelStorei(T.UNPACK_ROW_LENGTH,le),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,nn),T.pixelStorei(T.UNPACK_SKIP_PIXELS,xi),T.pixelStorei(T.UNPACK_SKIP_ROWS,Ve),T.pixelStorei(T.UNPACK_SKIP_IMAGES,cs),tt===0&&U.generateMipmaps&&T.generateMipmap(Ae),st.unbindTexture()},this.copyTextureToTexture3D=function(S,U,B=null,z=null,N=0){return S.isTexture!==!0&&(Vi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),B=arguments[0]||null,z=arguments[1]||null,S=arguments[2],U=arguments[3],N=arguments[4]||0),Vi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,U,B,z,N)},this.initRenderTarget=function(S){pt.get(S).__webglFramebuffer===void 0&&E.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?E.setTextureCube(S,0):S.isData3DTexture?E.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?E.setTexture2DArray(S,0):E.setTexture2D(S,0),st.unbindTexture()},this.resetState=function(){A=0,C=0,L=null,st.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return An}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}}globalThis.__summerInstallGameAudio=function(r){if(r.__summerGameAudioInstalled)return;const t=r.__summerGameAudioState??{muted:!1,volume:1};let e=!1;const n=()=>e||t.muted||t.volume<=.001?0:t.volume,i=new WeakMap,s=new Set;let o;r.__summerRecordMix=g=>{let v;const m=p=>{const b=p.context;if(v||b.state==="closed"||!b.createScriptProcessor)return;const y=b.createScriptProcessor(2048,2,2);y.onaudioprocess=({inputBuffer:_})=>{const R=_.getChannelData(0),A=_.getChannelData(1),C=new Float32Array(R.length*2);for(let L=0;L<R.length;++L)C[2*L]=R[L],C[2*L+1]=A[L];g(_.sampleRate,C.buffer)},p.connect(y),l.call(y,b.destination),v=()=>{y.onaudioprocess=null,p.disconnect(y),y.disconnect()}};o=m;for(const p of s)m(p);return()=>{o===m&&(o=void 0),v?.()}};const a=globalThis.AudioNode?.prototype,l=a?.connect;if(a){const{connect:g,disconnect:v}=a;a.connect=function(m,...p){const b=this.context;if(m!==b.destination)return g.call(this,m,...p);let y=i.get(b);if(!y){try{y=b.createGain(),y.gain.value=n(),g.call(y,m)}catch{return g.call(this,m,...p)}i.set(b,y),s.add(y),o?.(y)}return g.call(this,y,...p),m},a.disconnect=function(...m){const p=i.get(this.context);if(!p||m[0]!==this.context.destination)return v.apply(this,m);try{v.call(this,p,...m.slice(1))}catch(b){if(b.name!=="InvalidAccessError")throw b;return v.apply(this,m)}try{return v.apply(this,m)}catch(b){if(b.name!=="InvalidAccessError")throw b}}}const c=globalThis.HTMLMediaElement?.prototype,h=new WeakMap,u=new Set;let d;if(c){let m=function(y){let _=h.get(y);return _||(_={volume:g.get.call(y),muted:v.get.call(y)},h.set(y,_),u.add(new WeakRef(y))),_},p=function(y){const _=m(y),R=n(),A=_.volume*R,C=_.muted||R===0;g.get.call(y)!==A&&g.set.call(y,A),v.get.call(y)!==C&&v.set.call(y,C)};const g=Object.getOwnPropertyDescriptor(c,"volume"),v=Object.getOwnPropertyDescriptor(c,"muted");for(const[y,_]of[["volume",g],["muted",v]])Object.defineProperty(c,y,{..._,set(R){const A=m(this);_.set.call(this,R),A[y]=_.get.call(this),p(this)}});const b=c.play;c.play=function(...y){return p(this),b.apply(this,y)},d=()=>{for(const y of document.querySelectorAll("audio, video"))m(y);for(const y of u){const _=y.deref();_?p(_):u.delete(y)}}}const f=()=>{for(const g of s)g.context.state==="closed"?s.delete(g):g.gain.value=n();d?.()};r.__summerSetBoardSilent=g=>{e!==g&&(e=g,f())},r.__summerSetGameAudio=(g,v)=>(t.muted=!!g,t.volume=Number.isFinite(v)?Math.max(0,Math.min(1,v)):1,r.__summerGameAudioState={...t},f(),{...t}),r.__summerGameAudioInstalled=!0,r.__summerSetGameAudio(t.muted,t.volume)};function Jg(r){let t=0;return{getMode:()=>"play",getActiveCamera:()=>r.camera,getSceneTree:()=>[],setActiveScene:()=>{},refreshSceneTree:()=>{},tick(e,n){const i=Math.min(Math.max(e,0),.1);t+=i,n(i,t),r.renderer.render(r.scene,r.camera)},dispose:()=>{}}}function Qg(r){return Jg(r)}const vc=22,zi=3.2,Eo=1.2,To=4,Jt={SOBR:{id:"SOBR",short:"SOBR",buttonLabel:"SOBR",fullName:"SOBR",color:"#37a7ff",dark:"#0b355d",glow:"#69cbff",objective:"Охрана и зачистка",primary:["akr12","sv98"],defaultPrimary:"akr12",pistol:"pya",knife:"kerambit"},RR:{id:"RR",short:"R-R",buttonLabel:"R-R",fullName:"R-R",color:"#ff4d47",dark:"#5f1618",glow:"#ff8d77",objective:"R-R · захват крыш",primary:["ak47","mosin"],defaultPrimary:"ak47",pistol:"tt",knife:"kitchen"}},se={akr12:{id:"akr12",name:"АКР-12",kind:"ar",team:"SOBR",damage:31,headMultiplier:1.65,fireRate:.102,magSize:30,reserve:90,reload:2.05,spread:.012,adsSpread:.0045,range:95,auto:!0,recoil:.009,zoomFov:44,moveScale:1,inspectText:"АКР-12 · модульная штурмовая винтовка",traceColor:16765562},sv98:{id:"sv98",name:"СВ-98",kind:"sniper",team:"SOBR",damage:94,headMultiplier:1.85,fireRate:1.18,magSize:5,reserve:25,reload:2.7,spread:.0022,adsSpread:35e-5,range:180,auto:!1,recoil:.034,zoomFov:20,moveScale:.9,inspectText:"СВ-98 · снайперская винтовка",traceColor:13234175},ak47:{id:"ak47",name:"АК-47",kind:"ar",team:"RR",damage:37,headMultiplier:1.7,fireRate:.115,magSize:30,reserve:90,reload:2.25,spread:.014,adsSpread:.0055,range:92,auto:!0,recoil:.012,zoomFov:46,moveScale:.98,inspectText:"АК-47 · винтовка со скотчем",traceColor:16760166},mosin:{id:"mosin",name:"Мосин-Наган",kind:"sniper",team:"RR",damage:100,headMultiplier:1.8,fireRate:1.38,magSize:5,reserve:20,reload:2.95,spread:.0018,adsSpread:3e-4,range:180,auto:!1,recoil:.038,zoomFov:21,moveScale:.88,inspectText:"Мосин-Наган · синий скотч на ложе",traceColor:12115199},pya:{id:"pya",name:"ПЯ «Грач»",kind:"pistol",team:"SOBR",damage:25,headMultiplier:1.55,fireRate:.19,magSize:12,reserve:48,reload:1.45,spread:.015,adsSpread:.006,range:65,auto:!1,recoil:.016,zoomFov:48,moveScale:1.05,inspectText:"ПЯ «Грач» · 9×19 мм",traceColor:16768138},tt:{id:"tt",name:"Пистолет ТТ",kind:"pistol",team:"RR",damage:32,headMultiplier:1.65,fireRate:.24,magSize:8,reserve:32,reload:1.55,spread:.017,adsSpread:.0065,range:68,auto:!1,recoil:.02,zoomFov:48,moveScale:1.04,inspectText:"Пистолет ТТ · 7,62×25 мм",traceColor:16766080},kerambit:{id:"kerambit",name:"Керамбит",kind:"knife",team:"SOBR",damage:62,headMultiplier:1.8,fireRate:.48,magSize:0,reserve:0,reload:0,spread:0,adsSpread:0,range:2.65,auto:!1,recoil:0,zoomFov:58,moveScale:1.18,inspectText:"Керамбит · сталь 440C",traceColor:16777215},kitchen:{id:"kitchen",name:"Кухонный нож",kind:"knife",team:"RR",damage:56,headMultiplier:1.85,fireRate:.43,magSize:0,reserve:0,reload:0,spread:0,adsSpread:0,range:2.55,auto:!1,recoil:0,zoomFov:58,moveScale:1.2,inspectText:"Кухонный нож · пора выходить из тени",traceColor:16777215}},En={rgd5:{id:"rgd5",name:"РГД-5",shortName:"РГД-5",kind:"frag",description:"Осколочная · взрыв 6,5 м",fuse:2.6,radius:6.5,damage:105,throwSpeed:15,color:5201987},zarya3:{id:"zarya3",name:"Заря-3",shortName:"Заря-3",kind:"flash",description:"Светошумовая · ослепление 8 м",fuse:1.75,radius:8.5,damage:10,throwSpeed:16,color:14276024},dm11:{id:"dm11",name:"ДМ-11",shortName:"ДМ-11",kind:"smoke",description:"Дымовая · завеса 10 секунд",fuse:1.5,radius:5.8,damage:0,throwSpeed:14.5,color:8227467},molotov:{id:"molotov",name:"Молотов",shortName:"Молотов",kind:"fire",description:"Огонь · поджигает участок крыши",fuse:2.1,radius:4.1,damage:20,throwSpeed:13,color:15169572}},an=["rgd5","zarya3","dm11","molotov"],Cr={akr12:[{id:"standard",name:"Стандарт",description:"Матовый графит и анодированный ствол",swatch:["#20262d","#4b5660","#f0b84d"]},{id:"night",name:"Ночной город",description:"Тёмно-синий камуфляж и неоновые огни",swatch:["#091a3a","#17406e","#45c8ff"]},{id:"titan",name:"Титан",description:"Матовый графит с белыми полосами",swatch:["#272b30","#7d858c","#f2f4f5"]}],sv98:[{id:"standard",name:"Стандарт",description:"Оливковая ложа и воронёная сталь",swatch:["#354331","#757b69","#171a1c"]},{id:"altitude",name:"Высота",description:"Серо-голубой геометрический узор",swatch:["#819cb4","#c7d6e2","#263a54"]},{id:"spetsnaz",name:"Спецназ",description:"Оливково-чёрная тактическая раскраска",swatch:["#1b211a","#43523a","#94a56f"]}],ak47:[{id:"standard",name:"Стандарт",description:"Классическое дерево и тёмная сталь",swatch:["#7b3f1d","#bd6b32","#24272a"]},{id:"rust",name:"Ржавчина",description:"Потёртый металл и красная изолента",swatch:["#6d321e","#bb5129","#c21f24"]},{id:"concrete",name:"Бетон",description:"Серый уличный граффити-паттерн",swatch:["#6b7273","#b8bcb7","#f36a32"]}],mosin:[{id:"standard",name:"Стандарт",description:"Старое дерево и синий скотч",swatch:["#6f3e21","#b8733c","#2774d8"]},{id:"frost",name:"Мороз",description:"Выцветшее дерево с инеем",swatch:["#8fa6b6","#dbe8ee","#3a7cb7"]},{id:"night",name:"Ночной дозор",description:"Тёмный лак и стальная фурнитура",swatch:["#17222a","#314c5b","#2d7dc4"]}],kerambit:[{id:"standard",name:"Стандарт",description:"Воронёная сталь и чёрная рукоять",swatch:["#1f252b","#7f8c96","#dfe9ef"]},{id:"gradient",name:"Градиент",description:"Перелив фиолетового, розового и золотого",swatch:["#6932ff","#ff4fc8","#ffd166"]},{id:"raven",name:"Ворона",description:"Чёрный глянец с холодным отблеском",swatch:["#050608","#202733","#9fb8ff"]}],kitchen:[{id:"standard",name:"Стандарт",description:"Кухонная сталь и тёмный пластик",swatch:["#929ca1","#d6dde0","#24272a"]},{id:"tape",name:"Изолента",description:"Синяя обмотка рукояти и царапины на лезвии",swatch:["#195bcc","#57a0ff","#dbe6ef"]},{id:"sunset",name:"Закат",description:"Оранжево-красный металлик",swatch:["#ff6a1a","#ff2e4d","#ffd06b"]}]},Ch=["akr12","sv98","ak47","mosin","kerambit","kitchen"],Fs=[{id:"left",name:"Крыша SOBR",x:-27,y:9,z:0,w:12,d:14,buildingDepth:27,facade:"glass"},{id:"right",name:"Крыша R-R",x:27,y:9,z:0,w:12,d:14,buildingDepth:27,facade:"brick"},{id:"center",name:"Центральная крыша",x:0,y:9.5,z:0,w:20,d:24,buildingDepth:31,facade:"panel"},{id:"north",name:"Северный пентхаус",x:0,y:9,z:-23,w:13,d:11,buildingDepth:24,facade:"dark"},{id:"south",name:"Южная терраса",x:0,y:9.7,z:23,w:13,d:11,buildingDepth:28,facade:"sand"}],Ao=Object.fromEntries(Fs.map(r=>[r.id,r])),tv=[{id:"l1",x:-30.2,y:9,z:4.8,rotY:.2,tier:"start",title:"Ящик SOBR · настилы",loot:[{kind:"blocks",amount:4},{kind:"ammo",amount:30},{kind:"grenades",counts:{zarya3:1}}]},{id:"l2",x:-30.1,y:9,z:-4.8,rotY:-.15,tier:"start",title:"Ящик SOBR · гранаты",loot:[{kind:"blocks",amount:4},{kind:"grenades",counts:{rgd5:1,dm11:1}}]},{id:"r1",x:30.2,y:9,z:-4.8,rotY:-.2,tier:"start",title:"Ящик R-R · настилы",loot:[{kind:"blocks",amount:4},{kind:"ammo",amount:30},{kind:"grenades",counts:{zarya3:1}}]},{id:"r2",x:30.1,y:9,z:4.8,rotY:.15,tier:"start",title:"Ящик R-R · гранаты",loot:[{kind:"blocks",amount:4},{kind:"grenades",counts:{rgd5:1,dm11:1}}]},{id:"c1",x:-6.8,y:9.5,z:-7.9,rotY:.25,tier:"main",title:"Оружейный ящик · снайперская винтовка",loot:[{kind:"altWeapon"},{kind:"ammo",amount:45},{kind:"grenades",counts:{rgd5:1,zarya3:1}}]},{id:"c2",x:6.8,y:9.5,z:7.9,rotY:-.22,tier:"main",title:"Оружейный ящик · штурмовой набор",loot:[{kind:"altWeapon"},{kind:"ammo",amount:45},{kind:"blocks",amount:5},{kind:"grenades",counts:{molotov:1,dm11:1}}]},{id:"c3",x:6.7,y:9.5,z:-7.9,rotY:.16,tier:"main",title:"Ящик снабжения · настилы",loot:[{kind:"blocks",amount:5},{kind:"grenades",counts:{rgd5:1,molotov:1}},{kind:"heal",amount:40}]},{id:"c4",x:-6.7,y:9.5,z:7.6,rotY:-.2,tier:"main",title:"Ящик снабжения · боеприпасы",loot:[{kind:"ammo",amount:60},{kind:"grenades",counts:{zarya3:1,dm11:1}},{kind:"blocks",amount:4}]},{id:"n1",x:4.6,y:9,z:-25,rotY:.1,tier:"side",title:"Северный ящик · дым",loot:[{kind:"blocks",amount:3},{kind:"grenades",counts:{dm11:1}},{kind:"heal",amount:25}]},{id:"n2",x:-4.6,y:9,z:-21,rotY:-.1,tier:"side",title:"Северный ящик · патроны",loot:[{kind:"blocks",amount:3},{kind:"ammo",amount:30}]},{id:"s1",x:-4.6,y:9.7,z:25,rotY:.14,tier:"side",title:"Южный ящик · коктейли",loot:[{kind:"blocks",amount:3},{kind:"grenades",counts:{molotov:1}},{kind:"ammo",amount:30}]},{id:"s2",x:4.6,y:9.7,z:21,rotY:-.16,tier:"side",title:"Южный ящик · настилы",loot:[{kind:"blocks",amount:3},{kind:"ammo",amount:30}]}],Ea=[{id:"left-center",from:"left",to:"center",edgeFrom:[-20.9,0],edgeTo:[-9.7,0],points:[{x:-19.4,y:9.2,z:0},{x:-16.4,y:9.2,z:0},{x:-13.4,y:9.2,z:0},{x:-10.4,y:9.2,z:0}]},{id:"right-center",from:"right",to:"center",edgeFrom:[20.9,0],edgeTo:[9.7,0],points:[{x:19.4,y:9.2,z:0},{x:16.4,y:9.2,z:0},{x:13.4,y:9.2,z:0},{x:10.4,y:9.2,z:0}]},{id:"north-center",from:"center",to:"north",edgeFrom:[0,-11.9],edgeTo:[0,-17.4],points:[{x:0,y:9.27,z:-13.5},{x:0,y:9.27,z:-16.5}]},{id:"south-center",from:"center",to:"south",edgeFrom:[0,11.9],edgeTo:[0,17.4],points:[{x:0,y:9.48,z:13.5},{x:0,y:9.48,z:16.5}]}],ev="Скай Ган",_c="skygun.skins.v2",yc="skygun.loadout.v2";function qa(r,t=!1){const e=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},o={},a=r[0].morphTargetsRelative,l=new De;let c=0;for(let h=0;h<r.length;++h){const u=r[h];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0;const u=[];for(let d=0;d<r.length;++d){const f=r[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=r[d].attributes.position.count}l.setIndex(u)}for(const h in s){const u=xc(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let v=0;v<o[h].length;++v)f.push(o[h][v][d]);const g=xc(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function xc(r){let t,e,n,i=-1,s=0;for(let c=0;c<r.length;++c){const h=r[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}const o=new t(s),a=new Re(o,e,n);let l=0;for(let c=0;c<r.length;++c){const h=r[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){const v=h.getComponent(d,g);a.setComponent(d+u,g,v)}}else o.set(h.array,l);l+=h.count*e}return i!==void 0&&(a.gpuType=i),a}function nv(){if(typeof window>"u")return null;const r=new URLSearchParams(window.location.search).get("quality");return r==="high"||r==="medium"||r==="low"?r:null}function iv(){const r=nv();if(r)return r;if(typeof navigator>"u"||typeof window>"u")return"high";const t=navigator.userAgent||"",e=/Android|iPhone|iPad|iPod|Mobile|HarmonyOS/i.test(t),n=typeof window.matchMedia=="function"&&window.matchMedia("(pointer: coarse)").matches;if(!e&&!n)return"high";const i=navigator.hardwareConcurrency||4,s=navigator.deviceMemory??4;return i>=8&&s>=4||i>=6&&s>=4?"medium":"low"}const He=iv(),sv=He==="high",$a=He==="high",Mc=He==="high"?2048:1024,Ph=He==="high"?2:He==="medium"?1.2:1,rv=He==="high"?.8:.62,ov=He==="high"?8:He==="medium"?4:1,Sc=He==="low"?.5:1,av=He==="high"?1:He==="medium"?.75:.5,lv=He==="high"?2:1,bc=new Map;function cv(r){let t=r>>>0;return()=>{t+=1831565813;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function _n(r,t,e,n,i={}){const s=bc.get(r);if(s)return s;const o=document.createElement("canvas"),a=Math.max(16,Math.round(t*Sc)),l=Math.max(16,Math.round(e*Sc));o.width=a,o.height=l;const c=o.getContext("2d");if(!c)throw new Error("2D canvas is unavailable");n(c,a,l,cv(i.seed??1337));const h=new Cd(o);return h.colorSpace=Be,h.anisotropy=ov,(i.repeatX||i.repeatY)&&(h.wrapS=fi,h.wrapT=fi,h.repeat.set(i.repeatX??1,i.repeatY??1)),h.needsUpdate=!0,bc.set(r,h),h}function $i(r,t,e,n,i,s,o=3){for(let a=0;a<i;a+=1){r.fillStyle=s[Math.floor(n()*s.length)]??s[0]??"#fff",r.globalAlpha=.15+n()*.35;const l=1+n()*o;r.fillRect(n()*t,n()*e,l,l)}r.globalAlpha=1}function Ro(r="roof",t=1,e=1){const n={roof:["#777b7e","#8d9193","#5c6064"],dark:["#505862","#65717d","#343b44"],warm:["#8a8278","#a0988b","#675f57"],light:["#9ca4aa","#b4bdc2","#747e86"]},[i,s,o]=n[r]??n.roof;return _n(`concrete-${r}-${t}-${e}`,512,512,(a,l,c,h)=>{const u=a.createLinearGradient(0,0,l,c);u.addColorStop(0,s),u.addColorStop(.5,i),u.addColorStop(1,o),a.fillStyle=u,a.fillRect(0,0,l,c),$i(a,l,c,h,4200,["#ffffff","#1b1f24",i,s],2.4);for(let d=0;d<16;d+=1)a.fillStyle=`rgba(20,25,30,${.02+h()*.06})`,a.beginPath(),a.ellipse(h()*l,h()*c,18+h()*85,8+h()*35,h()*Math.PI,0,Math.PI*2),a.fill();a.strokeStyle="rgba(28,32,36,0.28)",a.lineWidth=3;for(let d=1;d<4;d+=1)a.beginPath(),a.moveTo(0,c/4*d),a.lineTo(l,c/4*d),a.stroke(),a.beginPath(),a.moveTo(l/4*d,0),a.lineTo(l/4*d,c),a.stroke();a.strokeStyle="rgba(230,235,236,0.15)",a.lineWidth=1;for(let d=1;d<4;d+=1)a.beginPath(),a.moveTo(0,c/4*d+3),a.lineTo(l,c/4*d+3),a.stroke();a.strokeStyle="rgba(25,28,30,0.38)",a.lineWidth=1.5;for(let d=0;d<7;d+=1){let f=h()*l,g=h()*c;a.beginPath(),a.moveTo(f,g);for(let v=0;v<5;v+=1)f+=(h()-.5)*35,g+=8+h()*28,a.lineTo(f,g);a.stroke()}},{repeatX:t,repeatY:e,seed:120+r.length})}function hv(r){const t={glass:["#263f5b","#0e1d31","#78c8ef","#172638"],brick:["#55352d","#2d1c19","#ffd38a","#6e4438"],panel:["#4c5660","#232b34","#9cdcff","#667582"],dark:["#1d2838","#0d121c","#57b7ff","#2c3b52"],sand:["#726a5e","#35312c","#ffd28b","#8e8372"]},[e,n,i,s]=t[r];return _n(`facade-${r}`,512,512,(o,a,l,c)=>{o.fillStyle=n,o.fillRect(0,0,a,l),o.fillStyle=e,o.fillRect(5,5,a-10,l-10),$i(o,a,l,c,1500,["#000","#fff",e],2);const h=8,u=10,d=a/h,f=l/u;for(let g=0;g<u;g+=1){o.fillStyle=s,o.fillRect(0,g*f-2,a,5);for(let v=0;v<h;v+=1){const m=v*d+9,p=g*f+10,b=c(),y=o.createLinearGradient(m,p,m,p+f-22);b>.7?(y.addColorStop(0,i),y.addColorStop(1,b>.9?"#ff9a57":"#315d83")):(y.addColorStop(0,b>.35?"#29445f":"#101a27"),y.addColorStop(1,"#0b111c")),o.fillStyle=y,o.fillRect(m,p,d-18,f-23),o.fillStyle="rgba(0,0,0,0.35)",o.fillRect(m+(d-18)/2-1,p,2,f-23),o.fillStyle="rgba(255,255,255,0.08)",o.fillRect(m,p,d-18,3)}}},{seed:260+r.length})}function Lh(){return _n("wood-deck",512,512,(r,t,e,n)=>{for(let s=0;s<6;s+=1){const o=e/6*s,a=r.createLinearGradient(0,o,0,o+e/6);a.addColorStop(0,s%2?"#9a6338":"#885731"),a.addColorStop(.5,s%2?"#b17845":"#a66c3c"),a.addColorStop(1,s%2?"#724423":"#6c401f"),r.fillStyle=a,r.fillRect(0,o+2,t,e/6-4),r.strokeStyle="rgba(48,23,8,0.48)",r.lineWidth=2,r.strokeRect(0,o+1,t,e/6-2);for(let l=0;l<14;l+=1){r.strokeStyle=`rgba(55,26,10,${.12+n()*.22})`,r.beginPath();const c=o+8+n()*(e/6-16);r.moveTo(0,c),r.bezierCurveTo(t*.3,c+n()*8-4,t*.7,c+n()*8-4,t,c),r.stroke()}r.fillStyle="rgba(35,20,14,0.85)";for(let l=0;l<2;l+=1){const c=l===0?14:t-14,h=o+e/6/2;r.beginPath(),r.arc(c,h,5,0,Math.PI*2),r.fill()}}r.fillStyle="rgba(35,42,50,0.7)",r.fillRect(0,0,22,e),r.fillRect(t-22,0,22,e),r.fillStyle="rgba(220,230,235,0.3)";for(let s=0;s<8;s+=1)r.beginPath(),r.arc(11,e/8*(s+.5),3,0,Math.PI*2),r.arc(t-11,e/8*(s+.5),3,0,Math.PI*2),r.fill()},{seed:442})}function uv(r){const t=r==="main"?["#b98a3d","#e5b65d","#5e4220"]:r==="side"?["#416c7f","#73a6bb","#233d4a"]:["#4d6650","#7b9a70","#2c3b2d"],[e,n,i]=t;return _n(`crate-${r}`,512,512,(s,o,a,l)=>{const c=s.createLinearGradient(0,0,o,a);c.addColorStop(0,n),c.addColorStop(.45,e),c.addColorStop(1,i),s.fillStyle=c,s.fillRect(0,0,o,a),$i(s,o,a,l,1600,["#fff","#000",e],2.2),s.strokeStyle=i,s.lineWidth=34,s.strokeRect(17,17,o-34,a-34),s.lineWidth=13,s.beginPath(),s.moveTo(36,36),s.lineTo(o-36,a-36),s.moveTo(o-36,36),s.lineTo(36,a-36),s.stroke(),s.strokeStyle="rgba(255,255,255,0.22)",s.lineWidth=3,s.strokeRect(42,42,o-84,a-84),s.fillStyle="rgba(15,19,23,0.82)",s.fillRect(150,210,212,92),s.strokeStyle=r==="main"?"#ffd26d":"#d2e0e4",s.lineWidth=6,s.strokeRect(156,216,200,80),s.fillStyle=r==="main"?"#ffe1a0":"#eef6f8",s.font="900 50px Arial, sans-serif",s.textAlign="center",s.textBaseline="middle",s.fillText(r==="main"?"SKY":r==="side"?"R-R":"SOBR",256,258);for(const[h,u]of[[45,45],[o-45,45],[45,a-45],[o-45,a-45]])s.fillStyle="#d8e4e8",s.beginPath(),s.arc(h,u,11,0,Math.PI*2),s.fill(),s.fillStyle="#36434b",s.beginPath(),s.arc(h,u,5,0,Math.PI*2),s.fill()},{seed:r==="main"?81:r==="side"?82:83})}function be(r,t,e,n,i=!0){const s=r.createLinearGradient(0,0,i?0:t,i?e:0);n.forEach((o,a)=>s.addColorStop(a/Math.max(1,n.length-1),o)),r.fillStyle=s,r.fillRect(0,0,t,e)}function Je(r,t,e,n,i,s){r.strokeStyle=s;for(let o=0;o<i;o+=1){r.lineWidth=.5+n()*1.5;const a=n()*t,l=n()*e;r.beginPath(),r.moveTo(a,l),r.lineTo(a+(n()-.5)*70,l+(n()-.5)*22),r.stroke()}}function _r(r,t,e,n,i,s){r.fillStyle=i,r.fillRect(t,0,e,n),r.strokeStyle=s,r.lineWidth=2;for(let o=-10;o<n+20;o+=13)r.beginPath(),r.moveTo(t,o),r.lineTo(t+e,o-e*.22),r.stroke()}function dv(r,t){const e=`skin-${r}-${t}`;return _n(e,512,256,(n,i,s,o)=>{if(r==="akr12"&&t==="night"){be(n,i,s,["#07152c","#0b2b54","#06101d"],!1);for(let a=0;a<30;a+=1)n.fillStyle=["#0b3260","#164d82","#091f43","#2378b4"][Math.floor(o()*4)]??"#0b3260",n.globalAlpha=.7,n.beginPath(),n.ellipse(o()*i,o()*s,20+o()*65,10+o()*35,o()*Math.PI,0,Math.PI*2),n.fill();n.globalAlpha=1,n.fillStyle="rgba(75,211,255,0.8)";for(let a=0;a<24;a+=1)n.fillRect(18+a*21,214+a%3*7,9+o()*8,4);Je(n,i,s,o,28,"rgba(119,215,255,0.4)")}else if(r==="akr12"&&t==="titan")be(n,i,s,["#2e3237","#20242a","#13161a"],!1),n.fillStyle="#f0f2f2",n.fillRect(76,0,58,s),n.fillRect(306,0,28,s),n.fillStyle="#abb2b8",n.fillRect(142,0,8,s),n.fillRect(344,0,6,s),n.fillStyle="#101317",n.font="900 34px Arial, sans-serif",n.fillText("TITAN // 12",190,70),Je(n,i,s,o,22,"rgba(255,255,255,0.22)");else if(r==="akr12"){be(n,i,s,["#343d46","#1c2228","#11161b"],!1),n.fillStyle="rgba(240,184,77,0.9)",n.fillRect(24,0,10,s),n.fillStyle="#b7c2c8",n.font="900 28px Arial, sans-serif",n.fillText("АКР-12",315,52),n.font="700 15px Arial, sans-serif",n.fillText("SOBR · 5.45",330,76),n.fillStyle="rgba(255,255,255,0.06)";for(let a=12;a<s;a+=18)n.fillRect(0,a,i,2);Je(n,i,s,o,18,"rgba(230,240,245,0.18)")}else if(r==="sv98"&&t==="altitude"){be(n,i,s,["#9fb9d0","#567595","#bcd3e5"],!1);for(let a=0;a<22;a+=1){n.fillStyle=["#243d59","#e3edf5","#6f90ae","#f5c766"][Math.floor(o()*4)]??"#243d59",n.globalAlpha=.72;const l=o()*i,c=o()*s;n.beginPath(),n.moveTo(l,c),n.lineTo(l+50+o()*90,c+(o()-.5)*45),n.lineTo(l+20+o()*50,c+35+o()*55),n.closePath(),n.fill()}n.globalAlpha=1,n.strokeStyle="rgba(240,248,255,0.75)",n.lineWidth=3,n.beginPath(),n.moveTo(0,170),n.lineTo(148,68),n.lineTo(312,122),n.lineTo(512,36),n.stroke()}else if(r==="sv98"&&t==="spetsnaz"){be(n,i,s,["#182017","#2a3526","#0d110d"],!1);for(let a=0;a<26;a+=1)n.fillStyle=["#46553a","#0d120d","#6a7750","#252c20"][Math.floor(o()*4)]??"#46553a",n.globalAlpha=.8,n.beginPath(),n.ellipse(o()*i,o()*s,22+o()*56,10+o()*34,o()*Math.PI,0,Math.PI*2),n.fill();n.globalAlpha=1,n.fillStyle="rgba(173,193,134,0.8)",n.font="900 25px Arial, sans-serif",n.fillText("СПЕЦНАЗ",326,62)}else if(r==="sv98")be(n,i,s,["#505e47","#303b2b","#68735b"],!1),$i(n,i,s,o,2200,["#1b2118","#899273","#11150f"],4),Je(n,i,s,o,25,"rgba(210,220,190,0.2)");else if(r==="ak47"&&t==="rust")be(n,i,s,["#6b3522","#302d2e","#a5522b"],!1),$i(n,i,s,o,3600,["#c66b32","#1d2226","#7f2d1d","#d39852"],7),_r(n,180,72,s,"#bd2028","rgba(45,10,14,0.55)"),_r(n,388,62,s,"#a81c24","rgba(49,10,13,0.5)"),Je(n,i,s,o,50,"rgba(235,214,192,0.38)");else if(r==="ak47"&&t==="concrete")be(n,i,s,["#9da4a5","#5b6366","#b9bdb9"],!1),$i(n,i,s,o,3e3,["#e3e4df","#2c3237","#7c8385"],6),n.save(),n.translate(70,170),n.rotate(-.12),n.font="900 84px Impact, Arial Black, sans-serif",n.lineWidth=9,n.strokeStyle="#22282d",n.strokeText("R-R",0,0),n.fillStyle="#ff6b2e",n.fillText("R-R",0,0),n.restore(),n.strokeStyle="#22b8d6",n.lineWidth=12,n.beginPath(),n.moveTo(310,90),n.bezierCurveTo(390,20,360,215,470,130),n.stroke(),Je(n,i,s,o,35,"rgba(25,28,30,0.42)");else if(r==="ak47"){be(n,i,s,["#7a3f21","#a76032","#542816"],!1);for(let a=0;a<60;a+=1){n.strokeStyle=`rgba(50,20,8,${.15+o()*.25})`,n.lineWidth=1+o()*2;const l=o()*s;n.beginPath(),n.moveTo(0,l),n.bezierCurveTo(170,l+o()*22-11,340,l+o()*22-11,i,l),n.stroke()}n.fillStyle="#262a2d",n.fillRect(0,0,46,s),_r(n,205,52,s,"#b99c73","rgba(76,58,36,0.42)")}else if(r==="mosin"){be(n,i,s,t==="frost"?["#c4d5df","#7895a8","#e2edf1"]:t==="night"?["#17232d","#334957","#0b1016"]:["#6b3a1f","#a56434","#3d2014"],!1);for(let l=0;l<48;l+=1){n.strokeStyle=t==="standard"?`rgba(48,20,8,${.14+o()*.25})`:"rgba(255,255,255,0.12)",n.lineWidth=1+o()*1.5;const c=o()*s;n.beginPath(),n.moveTo(0,c),n.bezierCurveTo(180,c+o()*18-9,330,c+o()*18-9,i,c),n.stroke()}}else if(r==="kerambit"&&t==="gradient")be(n,i,s,["#5b2cff","#b33dff","#ff4bbd","#ffb42e"],!1),n.fillStyle="rgba(255,255,255,0.16)",n.beginPath(),n.moveTo(0,40),n.lineTo(i,110),n.lineTo(i,150),n.lineTo(0,85),n.closePath(),n.fill(),Je(n,i,s,o,22,"rgba(255,255,255,0.35)");else if(r==="kerambit"&&t==="raven")be(n,i,s,["#030405","#11151e","#06070a"],!1),n.fillStyle="rgba(121,163,255,0.28)",n.beginPath(),n.moveTo(0,82),n.lineTo(i,58),n.lineTo(i,80),n.lineTo(0,108),n.closePath(),n.fill(),Je(n,i,s,o,16,"rgba(165,194,255,0.25)");else if(r==="kerambit")be(n,i,s,["#20262d","#87929a","#dbe5eb","#515b64"],!1),Je(n,i,s,o,32,"rgba(255,255,255,0.35)");else if(r==="kitchen"&&t==="sunset")be(n,i,s,["#ffd16c","#ff7a20","#ff2445","#7c1532"],!1),n.fillStyle="rgba(255,255,255,0.3)",n.fillRect(0,62,i,12),Je(n,i,s,o,20,"rgba(255,238,183,0.3)");else if(r==="kitchen"&&t==="tape"){be(n,i,s,["#ccd6da","#85939a","#f0f4f5","#66737a"],!1),Je(n,i,s,o,44,"rgba(45,58,68,0.55)"),_r(n,235,190,s,"#1557c5","rgba(7,33,88,0.5)"),n.strokeStyle="rgba(93,160,255,0.65)",n.lineWidth=3;for(let a=8;a<s;a+=28)n.beginPath(),n.moveTo(235,a),n.lineTo(425,a+16),n.stroke()}else r==="kitchen"?(be(n,i,s,["#b6c1c7","#7e8b92","#eef2f3","#66747c"],!1),Je(n,i,s,o,26,"rgba(45,58,68,0.35)"),n.fillStyle="#22272b",n.fillRect(244,0,180,s)):be(n,i,s,["#444b52","#1d2328","#0c1014"],!1);n.strokeStyle="rgba(255,255,255,0.13)",n.lineWidth=2,n.strokeRect(5,5,i-10,s-10)},{seed:1e3+r.length*17+t.length*3})}function Hn(){return _n("glow",128,128,(r,t,e)=>{const n=r.createRadialGradient(t/2,e/2,0,t/2,e/2,t/2);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.22,"rgba(255,255,255,0.75)"),n.addColorStop(.55,"rgba(255,255,255,0.18)"),n.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=n,r.fillRect(0,0,t,e)})}function Ih(){return _n("smoke-puff",128,128,(r,t,e,n)=>{for(let i=0;i<26;i+=1){const s=25+n()*78,o=25+n()*78,a=12+n()*22,l=r.createRadialGradient(s,o,0,s,o,a);l.addColorStop(0,"rgba(255,255,255,0.25)"),l.addColorStop(.65,"rgba(255,255,255,0.12)"),l.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=l,r.fillRect(s-a,o-a,a*2,a*2)}})}function fv(){return _n("tape",128,128,(r,t,e,n)=>{be(r,t,e,["#d5caad","#ab9e80","#c3b696"],!1);for(let i=-10;i<e+20;i+=16)r.strokeStyle=`rgba(65,53,35,${.25+n()*.3})`,r.lineWidth=2,r.beginPath(),r.moveTo(0,i),r.lineTo(t,i-18),r.stroke()})}function pv(){return _n("blue-tape",128,128,(r,t,e,n)=>{be(r,t,e,["#2f83e9","#1352b9","#1e6bd3"],!1);for(let i=-10;i<e+20;i+=15)r.strokeStyle=`rgba(5,24,65,${.35+n()*.22})`,r.lineWidth=2,r.beginPath(),r.moveTo(0,i),r.lineTo(t,i-19),r.stroke()})}function Ta(r,t){return _n(`team-label-${r}-${t}`,512,160,(e,n,i)=>{e.clearRect(0,0,n,i),e.fillStyle=t?"#8e1f23":"#0e4d85",e.fillRect(4,12,n-8,i-24),e.strokeStyle=t?"#ff9b84":"#7bcfff",e.lineWidth=8,e.strokeRect(8,16,n-16,i-32),e.fillStyle="#f5f8fa",e.font="900 84px Arial, sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(r,n/2,i/2+3)})}const wc=new Map;function Ka(r,t,e){const n=`${r}:${t}:${e}`;let i=wc.get(n);return i||(i=new ee({vertexColors:!0,roughness:t,metalness:e}),wc.set(n,i)),i}function Dh(r,t){const e=r.geometry.index?r.geometry.toNonIndexed():r.geometry.clone();e.applyMatrix4(t);for(const i of Object.keys(e.attributes))i!=="position"&&i!=="normal"&&i!=="uv"&&i!=="color"&&e.deleteAttribute(i);const n=e.getAttribute("position").count;return e.getAttribute("normal")||e.computeVertexNormals(),e.getAttribute("uv")||e.setAttribute("uv",new Re(new Float32Array(n*2),2)),e}function mv(r,t){let e=r;for(;e;){if(e===t)return!0;e=e.parent}return!1}function Qe(r,t){r.updateMatrixWorld(!0);const e=new Zt().copy(r.matrixWorld).invert(),n=new Map;r.traverse(i=>{if(!i.isMesh||i.isInstancedMesh)return;const s=i;if(t&&t(s))return;const o=Array.isArray(s.material)?null:s.material;if(!o)return;const a=new Zt().multiplyMatrices(e,s.matrixWorld),l=o.vertexColors===!0,c=Dh(s,a);if(l&&!c.getAttribute("color")){const u=c.getAttribute("position").count;c.setAttribute("color",new Re(new Float32Array(u*3).fill(1),3))}l||c.deleteAttribute("color");let h=n.get(o);h||(h={geometries:[],meshes:[],cast:!1,receive:!1},n.set(o,h)),h.geometries.push(c),h.meshes.push(s),h.cast=h.cast||s.castShadow,h.receive=h.receive||s.receiveShadow});for(const[i,s]of n){if(s.meshes.length<2){for(const l of s.geometries)l.dispose();continue}const o=qa(s.geometries,!1);for(const l of s.geometries)l.dispose();if(!o)continue;for(const l of s.meshes)l.parent?.remove(l);const a=new Tt(o,i);a.castShadow=s.cast,a.receiveShadow=s.receive,r.add(a)}}function Bn(r,t){r.updateMatrixWorld(!0);const e=new Zt().copy(r.matrixWorld).invert(),n=[],i=[];let s=!1,o=!1;if(r.traverse(c=>{if(!c.isMesh||c.isInstancedMesh)return;const h=c,u=h.material;if(!(u instanceof ee)||u.map||u.transparent||u.opacity<1||u.vertexColors||u.emissive.r+u.emissive.g+u.emissive.b>.001&&u.emissiveIntensity>.6)return;const d=new Zt().multiplyMatrices(e,h.matrixWorld),f=Dh(h,d),g=f.getAttribute("position").count,v=new Float32Array(g*3);for(let m=0;m<g;m+=1)v[m*3]=u.color.r,v[m*3+1]=u.color.g,v[m*3+2]=u.color.b;f.deleteAttribute("uv"),f.setAttribute("color",new Re(v,3)),n.push(f),i.push(h),s=s||h.castShadow,o=o||h.receiveShadow}),i.length<2){for(const c of n)c.dispose();return}const a=qa(n,!1);for(const c of n)c.dispose();if(!a)return;for(const c of i)c.parent?.remove(c);const l=new Tt(a,t);l.castShadow=s,l.receiveShadow=o,r.add(l)}function lt(r,t=.62,e=.18,n={}){return new ee({color:r,roughness:t,metalness:e,...n})}function H(r,t,e,n,i=[0,0,0]){const s=new Tt(new pe(t[0],t[1],t[2]),n);return s.position.set(e[0],e[1],e[2]),s.rotation.set(i[0],i[1],i[2]),s.castShadow=!0,s.receiveShadow=!0,r.add(s),s}function Ht(r,t,e,n,i,s,o=[0,0,0],a=12){const l=new Tt(new Xe(t,e,n,a),s);return l.position.set(i[0],i[1],i[2]),l.rotation.set(o[0],o[1],o[2]),l.castShadow=!0,l.receiveShadow=!0,r.add(l),l}function gn(r,t,e,n,i=[1,1,1],s=16){const o=new Tt(new ui(t,s,Math.max(8,s-4)),n);return o.position.set(e[0],e[1],e[2]),o.scale.set(i[0],i[1],i[2]),o.castShadow=!0,o.receiveShadow=!0,r.add(o),o}function ls(r,t){const e=r==="kerambit"&&t==="raven"||r==="kitchen"&&t==="sunset",n={akr12:.52,sv98:.42,ak47:.32,mosin:.22,kerambit:.86,kitchen:.78};return new ee({map:dv(r,t),color:16777215,roughness:e?.2:r==="ak47"||r==="mosin"?.5:.4,metalness:n[r]})}function Za(r){return new ee({map:r?pv():fv(),roughness:.86,metalness:.02})}function Fr(r,t,e,n=!1,i=24){const s=new Ga(r,{depth:t,bevelEnabled:n,bevelThickness:n?.003:0,bevelSize:n?.003:0,bevelSegments:n?2:0,curveSegments:i});s.translate(0,0,-t/2),s.computeBoundingBox();const o=s.boundingBox,a=s.getAttribute("position"),l=s.getAttribute("uv");if(o&&l){const h=Math.max(1e-4,o.max.x-o.min.x),u=Math.max(1e-4,o.max.y-o.min.y);for(let d=0;d<a.count;d+=1)l.setXY(d,(a.getX(d)-o.min.x)/h,(a.getY(d)-o.min.y)/u);l.needsUpdate=!0}const c=new Tt(s,e);return c.castShadow=!0,c.receiveShadow=!0,c}function yi(r,t){const e=new xe;e.name="Muzzle",e.position.set(t[0],t[1],t[2]),r.add(e),r.userData.muzzle=e}function gv(r){const t=new re,e=ls("akr12",r),n=lt(1514272,.32,.82),i=lt(5068126,.3,.86),s=lt(r==="night"?4509439:15840077,.35,.45,{emissive:r==="night"?1806025:7160596,emissiveIntensity:.35});H(t,[.125,.18,.43],[0,.035,-.04],e),H(t,[.11,.07,.36],[0,.145,-.13],n),H(t,[.125,.105,.3],[0,.028,-.4],e),H(t,[.1,.045,.27],[0,-.058,-.39],n);for(let f=0;f<5;f+=1)H(t,[.132,.016,.035],[0,.02,-.3-f*.05],n);Ht(t,.021,.021,.3,[0,.03,-.68],i,[Math.PI/2,0,0]),Ht(t,.034,.03,.095,[0,.03,-.82],n,[Math.PI/2,0,0]),H(t,[.075,.15,.27],[0,-.005,.32],e),H(t,[.085,.185,.035],[0,-.02,.46],n),H(t,[.09,.095,.16],[0,.015,.29],n),H(t,[.075,.2,.09],[0,-.15,.09],n,[-.25,0,0]),H(t,[.07,.15,.1],[0,-.27,-.09],n,[.16,0,0]),H(t,[.072,.16,.105],[0,-.42,-.17],e,[.3,0,0]),H(t,[.08,.065,.105],[0,-.53,-.23],s,[.3,0,0]),H(t,[.06,.03,.22],[0,.195,-.12],n);const o=r==="night"?5035775:16758092,a=r==="night"?1806025:14775589,l=lt(1909546,.34,.8),c=lt(1119771,.42,.72),h=lt(10475775,.08,.05,{transparent:!0,opacity:.12,depthWrite:!1,side:ln}),u=lt(o,.15,.2,{emissive:a,emissiveIntensity:1.6});H(t,[.082,.014,.11],[0,.216,-.175],l),H(t,[.078,.008,.052],[0,.288,-.175],c),H(t,[.078,.01,.052],[0,.219,-.175],c),H(t,[.009,.077,.052],[.0375,.254,-.175],c),H(t,[.009,.077,.052],[-.0375,.254,-.175],c);const d=H(t,[.066,.062,.003],[0,.254,-.175],h);return d.castShadow=!1,gn(t,.0036,[0,.254,-.181],u,[1,1,1],10),H(t,[.0028,.012,.0025],[0,.244,-.181],u),Ht(t,.018,.018,.11,[.09,.1,-.06],i,[0,0,Math.PI/2]),H(t,[.135,.022,.15],[0,-.005,-.34],s),yi(t,[0,.03,-.885]),t}function vv(r){const t=new re,e=ls("sv98",r),n=lt(1646115,.3,.86),i=lt(5858156,.28,.9),s=lt(6469864,.08,.35,{emissive:1797025,emissiveIntensity:.55,transparent:!0,opacity:.22,depthWrite:!1});return H(t,[.115,.15,.52],[0,.005,.06],e),H(t,[.105,.12,.34],[0,.045,-.29],e),H(t,[.125,.11,.4],[0,.005,-.61],e),H(t,[.09,.09,.14],[0,-.085,-.24],n),H(t,[.08,.19,.09],[0,-.15,.12],n,[-.24,0,0]),H(t,[.1,.075,.08],[0,-.005,-.29],n),H(t,[.08,.12,.2],[0,-.03,.37],n),H(t,[.09,.19,.045],[0,.005,.49],lt(856341,.68,.08)),H(t,[.1,.045,.2],[0,.095,.28],lt(1975595,.72,.05)),Ht(t,.023,.023,.68,[0,.06,-1.04],i,[Math.PI/2,0,0]),Ht(t,.035,.031,.13,[0,.06,-1.38],n,[Math.PI/2,0,0]),H(t,[.07,.035,.4],[0,.13,-.3],n),H(t,[.055,.085,.05],[0,.19,-.13],n),H(t,[.055,.085,.05],[0,.19,-.43],n),Ht(t,.047,.047,.44,[0,.265,-.27],n,[Math.PI/2,0,0],16),Ht(t,.058,.05,.13,[0,.265,-.52],n,[Math.PI/2,0,0],16),Ht(t,.052,.04,.09,[0,.265,-.035],n,[Math.PI/2,0,0],16),Ht(t,.041,.041,.012,[0,.265,-.588],s,[Math.PI/2,0,0],16),Ht(t,.036,.036,.012,[0,.265,.012],s,[Math.PI/2,0,0],16),Ht(t,.021,.021,.06,[0,.25,-.27],n,[0,0,Math.PI/2]),Ht(t,.016,.016,.09,[.07,.11,.02],i,[0,0,Math.PI/2]),gn(t,.032,[.13,.11,.02],i,[1,1,1],10),Ht(t,.014,.014,.42,[-.065,-.09,-.92],n,[.22,0,-.26]),Ht(t,.014,.014,.42,[.065,-.09,-.92],n,[.22,0,.26]),H(t,[.135,.025,.12],[0,-.08,-.68],e),yi(t,[0,.06,-1.46]),t}function _v(r){const t=new re,e=ls("ak47",r),n=Za(!1),i=lt(2435372,.38,.82),s=lt(5659485,.34,.86);return H(t,[.13,.17,.44],[0,.025,-.035],e),H(t,[.105,.075,.33],[0,.13,-.08],i),H(t,[.125,.115,.32],[0,.035,-.41],e),H(t,[.15,.055,.075],[0,.035,-.35],n,[.02,0,.03]),H(t,[.148,.05,.065],[0,.03,-.47],n,[.02,0,-.025]),Ht(t,.02,.02,.42,[0,.065,-.77],s,[Math.PI/2,0,0]),Ht(t,.03,.024,.08,[0,.065,-1],i,[Math.PI/2,0,0]),H(t,[.085,.085,.35],[0,.08,-.43],i),H(t,[.07,.19,.09],[0,-.15,.08],e,[-.23,0,0]),H(t,[.072,.14,.105],[0,-.27,-.07],i,[.14,0,0]),H(t,[.072,.15,.11],[0,-.41,-.15],e,[.27,0,0]),H(t,[.074,.055,.11],[0,-.52,-.21],i,[.27,0,0]),H(t,[.115,.16,.27],[0,-.005,.33],e,[-.08,0,0]),H(t,[.128,.18,.085],[0,-.01,.36],n,[-.08,0,.02]),H(t,[.12,.18,.035],[0,-.025,.48],i),H(t,[.12,.025,.08],[0,.18,-.08],i),H(t,[.008,.09,.03],[-.0115,.22,.03],i),H(t,[.008,.09,.03],[.0115,.22,.03],i),H(t,[.031,.012,.03],[0,.181,.03],i),H(t,[.035,.08,.025],[0,.205,-.16],i),H(t,[.012,.065,.018],[0,.182,-.91],i),H(t,[.08,.05,.025],[0,.17,-.91],i),H(t,[.02,.07,.12],[-.08,.07,.02],s),yi(t,[0,.065,-1.055]),t}function yv(r){const t=new re,e=ls("mosin",r),n=Za(!0),i=lt(2304044,.42,.82),s=lt(7239291,.34,.88),o=lt(7849709,.1,.3,{emissive:2321044,emissiveIntensity:.55,transparent:!0,opacity:.22,depthWrite:!1});return H(t,[.105,.16,.5],[0,-.015,.17],e,[-.06,0,0]),H(t,[.095,.115,.65],[0,.005,-.42],e),H(t,[.11,.085,.46],[0,-.065,.24],e,[-.08,0,0]),H(t,[.115,.18,.045],[0,-.015,.48],i),H(t,[.116,.132,.1],[0,.008,-.35],n,[.03,0,.045]),H(t,[.118,.126,.095],[0,.008,-.47],n,[-.045,0,-.08]),H(t,[.12,.175,.11],[0,-.015,.25],n,[-.06,0,.03]),H(t,[.112,.08,.095],[0,.09,.27],n,[-.06,0,-.03]),Ht(t,.021,.021,.7,[0,.092,-.98],s,[Math.PI/2,0,0]),Ht(t,.03,.028,.06,[0,.092,-1.33],i,[Math.PI/2,0,0]),H(t,[.072,.07,.29],[0,.09,-.18],i),H(t,[.085,.025,.29],[0,.16,-.17],i),H(t,[.055,.08,.055],[0,.19,-.03],i),H(t,[.055,.08,.055],[0,.19,-.3],i),Ht(t,.045,.045,.36,[0,.225,-.17],i,[Math.PI/2,0,0],16),Ht(t,.054,.047,.1,[0,.225,-.37],i,[Math.PI/2,0,0],16),Ht(t,.043,.035,.075,[0,.225,.03],i,[Math.PI/2,0,0],16),Ht(t,.038,.038,.012,[0,.225,-.425],o,[Math.PI/2,0,0],16),Ht(t,.017,.017,.14,[.09,.075,.02],s,[0,0,Math.PI/2]),gn(t,.034,[.17,.065,.02],s,[1,1,1],10),H(t,[.055,.095,.075],[0,.012,-.02],i),H(t,[.018,.08,.026],[0,.185,-1.28],i),yi(t,[0,.092,-1.37]),t}function Ec(r){const t=new re,e=r==="pya",n=lt(e?2764855:2106408,.3,.86),i=lt(e?1382943:6108192,.52,.35),s=lt(8884633,.26,.9);return H(t,[.072,.09,.34],[0,.055,-.08],n),H(t,[.068,.05,.28],[0,-.005,-.07],i),Ht(t,.022,.022,.17,[0,.06,-.33],s,[Math.PI/2,0,0]),H(t,[.082,.235,.12],[0,-.155,.055],e?lt(1711909,.78,.08):i,[-.18,0,0]),H(t,[.058,.018,.11],[0,-.044,-.095],s),H(t,[.025,.035,.026],[0,.112,-.24],n),H(t,[.04,.022,.03],[0,.112,.06],n),H(t,[.03,.034,.07],[.052,.06,-.06],s),yi(t,[0,.06,-.43]),t}function xv(r){const t=new re,e=new re,n=ls("kerambit",r),i=lt(1185307,r==="gradient"?.34:.64,.35),s=lt(r==="gradient"?15647839:8095120,.28,.9),o=new Is;o.moveTo(0,.06),o.bezierCurveTo(.18,.092,.41,-.013,.5,-.12),o.bezierCurveTo(.429,-.036,.22,-.005,0,-.048),o.closePath(),e.add(Fr(o,.018,n,!0,28));const a=new Is;a.moveTo(0,.058),a.lineTo(0,-.046),a.lineTo(-.006,-.052),a.quadraticCurveTo(-.019,-.03,-.032,-.052),a.lineTo(-.038,-.058),a.quadraticCurveTo(-.051,-.034,-.064,-.056),a.lineTo(-.069,-.06),a.quadraticCurveTo(-.081,-.037,-.093,-.054),a.quadraticCurveTo(-.112,-.039,-.112,.004),a.quadraticCurveTo(-.109,.047,-.082,.052),a.quadraticCurveTo(-.041,.066,0,.058),a.closePath(),e.add(Fr(a,.032,i,!1,16));const l=new Tt(new ss(.062,.018,12,28),s);return l.position.set(-.121,-.002,0),l.castShadow=!0,l.receiveShadow=!0,e.add(l),e.rotation.y=Math.PI/2,t.add(e),yi(t,[0,-.115,-.49]),t}function Mv(r){const t=new re,e=new re,n=ls("kitchen",r),i=new Is;i.moveTo(0,.06),i.lineTo(.62,.06),i.bezierCurveTo(.56,.012,.45,-.065,.24,-.07),i.lineTo(.02,-.07),i.quadraticCurveTo(0,-.07,0,-.052),i.closePath(),e.add(Fr(i,.01,n,!1,32));const s=new Is;s.moveTo(0,-.04),s.lineTo(-.255,-.036),s.bezierCurveTo(-.285,-.032,-.305,-.012,-.305,.004),s.bezierCurveTo(-.305,.022,-.282,.036,-.255,.038),s.lineTo(0,.036),s.closePath(),e.add(Fr(s,.03,n,!1,16));const o=new Tt(new Xe(1,1,1,24,1,!0),Za(!0));return o.rotation.z=Math.PI/2,o.scale.set(.044,.044,.022),o.position.set(-.02,-.002,0),o.castShadow=!0,o.receiveShadow=!0,e.add(o),e.rotation.y=Math.PI/2,t.add(e),yi(t,[0,0,-.64]),t}function Uh(r,t){let e;switch(r){case"akr12":e=gv(t);break;case"sv98":e=vv(t);break;case"ak47":e=_v(t);break;case"mosin":e=yv(t);break;case"pya":e=Ec("pya");break;case"tt":e=Ec("tt");break;case"kerambit":e=xv(t);break;default:e=Mv(t);break}return Bn(e,Ka("weapon",.5,.35)),Qe(e),e.userData.weaponId=r,e}function Aa(r){const t=new re,e=lt(5199965,.35,.8);if(r==="rgd5"){const n=lt(5662024,.7,.22);gn(t,.065,[0,0,0],n,[1,1.28,1],16),Ht(t,.03,.036,.055,[0,.095,0],e),H(t,[.022,.1,.035],[.045,.075,.01],e,[0,0,-.35]),H(t,[.018,.03,.07],[0,.115,-.045],e,[.2,0,0])}else if(r==="zarya3"){const n=lt(13092013,.56,.45),i=lt(2566956,.4,.6);Ht(t,.052,.052,.17,[0,0,0],n,[0,0,0],16),Ht(t,.058,.058,.022,[0,.045,0],i),Ht(t,.058,.058,.022,[0,-.025,0],i),Ht(t,.032,.038,.055,[0,.105,0],e),H(t,[.02,.09,.035],[.046,.09,.01],e,[0,0,-.35]);for(let s=0;s<6;s+=1){const o=s/6*Math.PI*2;H(t,[.022,.022,.01],[Math.cos(o)*.05,.02,Math.sin(o)*.05],i,[0,-o+Math.PI/2,0])}}else if(r==="dm11"){const n=lt(8885142,.6,.42);Ht(t,.054,.054,.18,[0,0,0],n,[0,0,0],16),Ht(t,.057,.057,.024,[0,.02,0],lt(2587044,.5,.35)),Ht(t,.03,.038,.055,[0,.112,0],e),H(t,[.02,.09,.035],[.048,.095,.01],e,[0,0,-.35])}else{const n=lt(3562298,.16,.18,{transparent:!0,opacity:.9}),i=lt(16747306,.6,.05,{emissive:16734994,emissiveIntensity:1.5});Ht(t,.055,.065,.17,[0,-.015,0],n,[0,0,0],16),Ht(t,.022,.028,.105,[0,.115,0],n,[0,0,0],12),Ht(t,.018,.025,.055,[0,.19,0],lt(14206114,.9,.02)),gn(t,.04,[0,.01,.045],lt(15165474,.5,.1),[1,1.35,.8],10),gn(t,.025,[0,-.045,.045],i,[1,1,1],8)}return Bn(t,Ka("grenade",.55,.35)),Qe(t),t.userData.grenadeId=r,t}function Nh(){const r=new re,t=new ee({map:Lh(),roughness:.82,metalness:.08}),e=lt(4015951,.36,.82);return H(r,[.82,.09,.56],[0,0,0],t),H(r,[.74,.085,.52],[0,.085,.02],t,[0,.08,0]),H(r,[.68,.08,.48],[0,.165,-.01],t,[0,-.05,0]),H(r,[.085,.28,.6],[-.26,.08,0],e),H(r,[.085,.28,.6],[.26,.08,0],e),Qe(r),r}function Sv(){const r=new re,t=Lh().clone();t.wrapS=fi,t.wrapT=fi,t.repeat.set(1.2,1.2),t.needsUpdate=!0;const e=new ee({map:t,roughness:.84,metalness:.08}),n=lt(3621193,.38,.78),i=H(r,[3,.22,3],[0,-.11,0],e);return i.name="DeckSurface",H(r,[.14,.25,3.04],[-.92,-.105,0],n),H(r,[.14,.25,3.04],[.92,-.105,0],n),H(r,[3.04,.1,.12],[0,-.18,-1.1],n),H(r,[3.04,.1,.12],[0,-.18,1.1],n),Qe(r),r}function bv(r){const t=new re,e=new ee({map:uv(r),roughness:.7,metalness:.3}),n=lt(r==="main"?6046239:2701374,.42,.72),i=H(t,[1.55,.96,1.16],[0,.48,0],e);i.castShadow=!0,H(t,[1.62,.1,1.22],[0,.06,0],n),H(t,[.09,1.02,1.2],[-.76,.5,0],n),H(t,[.09,1.02,1.2],[.76,.5,0],n);const s=new re;s.position.set(0,.98,.58),t.add(s),H(s,[1.62,.17,1.22],[0,.085,-.58],e),H(s,[1.66,.085,.1],[0,.13,-.08],n),H(s,[.24,.2,.12],[0,0,-1.16],lt(r==="main"?16763223:8310770,.3,.6,{emissive:r==="main"?13203479:2855099,emissiveIntensity:.85}));const o=new Wn({map:Hn(),color:r==="main"?16763230:7853823,transparent:!0,opacity:.9,depthWrite:!1,blending:dn}),a=new Cn(new Rn({map:Hn(),color:r==="main"?16763230:7853823,transparent:!0,opacity:.85,depthWrite:!1,blending:dn}));return a.position.set(0,1.75,0),a.scale.set(1.35,1.35,1.35),t.add(a),o&&o.dispose(),Qe(t,l=>mv(l,s)),Qe(s),t.userData.lid=s,t.userData.beacon=a,t}function wv(){const r=new re,t=lt(2107437,.88,.02),e=lt(1581353,.48,.42),n=lt(3426363,.9,.02),i=lt(5425663,.08,.35,{emissive:1937090,emissiveIntensity:.65}),s=lt(725270,.35,.65);return gn(r,.195,[0,0,0],t,[.95,1.08,.94],16),gn(r,.235,[0,.075,.015],e,[1.04,.82,1.04],18),H(r,[.45,.06,.4],[0,.035,.02],e),H(r,[.12,.05,.08],[0,.105,-.24],s),H(r,[.34,.115,.065],[0,.035,-.178],s),Ht(r,.052,.052,.028,[-.086,.037,-.22],i,[Math.PI/2,0,0],16),Ht(r,.052,.052,.028,[.086,.037,-.22],i,[Math.PI/2,0,0],16),H(r,[.33,.115,.105],[0,-.088,-.155],n,[.08,0,0]),H(r,[.295,.035,.12],[0,-.065,-.168],lt(5465426,.92,.01),[.08,0,.02]),H(r,[.36,.1,.13],[0,-.045,-.13],n,[.08,0,0]),H(r,[.055,.22,.12],[-.195,-.085,-.02],n,[0,0,-.16]),Ht(r,.065,.07,.08,[.19,.05,.015],s,[0,0,Math.PI/2],12),r}function Ev(){const r=new re,t=lt(6054245,.94,.01),e=lt(4475213,.95,.01),n=lt(2369836,.42,.15),i=lt(1645855,.66,.08),s=lt(8166037,.12,.45,{emissive:1982523,emissiveIntensity:.45}),o=lt(6910583,.36,.8);gn(r,.18,[0,0,-.012],n,[.96,1.08,.95],16),gn(r,.28,[0,.015,.075],t,[1.02,1.06,.93],18);const a=new Tt(new ss(.205,.058,10,26),e);a.position.set(0,.005,-.145),a.scale.set(1.08,1.2,1),a.castShadow=!0,r.add(a),H(r,[.45,.14,.26],[0,-.22,.07],t,[.1,0,0]),Ht(r,.082,.062,.145,[0,-.068,-.235],i,[Math.PI/2,0,0],16),Ht(r,.05,.05,.085,[0,-.075,-.335],o,[Math.PI/2,0,0],16),Ht(r,.042,.042,.02,[0,-.075,-.385],n,[Math.PI/2,0,0],16);for(const l of[-1,1]){const c=new Tt(new ss(.064,.018,8,20),i);c.position.set(l*.086,.04,-.19),r.add(c),Ht(r,.052,.052,.022,[l*.086,.04,-.2],s,[Math.PI/2,0,0],16),Ht(r,.047,.052,.095,[l*.19,-.035,-.075],n,[0,0,Math.PI/2],14),Ht(r,.056,.056,.022,[l*.242,-.035,-.075],o,[0,0,Math.PI/2],14)}return H(r,[.19,.035,.035],[0,-.012,-.23],i),r}function Tv(r){const t=new re;t.name=r==="SOBR"?"SoldierSOBR":"SoldierRR";const e=new re;t.add(e);const n=r==="SOBR",i=lt(n?1922973:6449003,.9,.01),s=lt(n?1193311:5067350,.92,.01),o=lt(n?4477502:3561335,.9,.01),a=lt(n?6242347:1777185,.74,.06),l=lt(n?3234619:1514270,.82,.04),c=lt(r==="SOBR"?3516405:14235703,.45,.35,{emissive:r==="SOBR"?810395:7607830,emissiveIntensity:.35}),h=_=>{const R=new re;if(R.position.set(_*.165,.83,0),H(R,[.225,.7,.26],[0,-.35,0],o),H(R,[.235,.09,.27],[0,-.05,0],lt(n?5069638:4811661,.9,.01)),H(R,[.255,.105,.42],[0,-.76,-.065],a),H(R,[.25,.065,.18],[0,-.69,-.13],a,[.15,0,0]),n)H(R,[.26,.045,.43],[0,-.82,-.065],lt(2826266,.82,.02)),H(R,[.09,.42,.035],[_*.08,-.33,-.15],lt(5595981,.9,.02));else{H(R,[.262,.04,.43],[0,-.82,-.065],lt(592653,.7,.05));for(let A=0;A<3;A+=1)H(R,[.19,.018,.025],[0,-.72-A*.035,-.215+A*.012],lt(12629661,.8,.02));H(R,[.11,.25,.025],[-.05,-.34,-.145],lt(4549005,.9,.02))}return e.add(R),R},u=h(-1),d=h(1),f=new re;if(e.add(f),H(f,[.54,.6,.34],[0,1.17,0],i),H(f,[.64,.17,.37],[0,1.41,0],i),H(f,[.5,.15,.35],[0,.89,0],s),n){H(f,[.47,.48,.095],[0,1.2,-.205],lt(1451571,.72,.25)),H(f,[.49,.48,.08],[0,1.2,.2],lt(1451571,.72,.25)),H(f,[.12,.53,.385],[-.225,1.18,0],lt(2504518,.76,.2)),H(f,[.12,.53,.385],[.225,1.18,0],lt(2504518,.76,.2)),H(f,[.34,.035,.03],[0,1.36,-.268],c),H(f,[.24,.13,.085],[-.1,1.04,-.285],lt(2306623,.74,.16)),H(f,[.24,.13,.085],[.14,1.04,-.285],lt(2306623,.74,.16));const _=new Tt(new qn(.31,.1),new Wn({map:Ta("SOBR",!1),transparent:!0}));_.position.set(0,1.28,-.259),_.rotation.y=Math.PI,f.add(_)}else{H(f,[.38,.22,.035],[0,1.04,-.18],s),H(f,[.42,.06,.035],[0,1.18,-.183],lt(7370105,.92,.01)),H(f,[.22,.11,.04],[.15,1.33,-.183],lt(10234667,.86,.02)),H(f,[.11,.04,.042],[-.16,1.15,-.185],lt(13685456,.86,.02)),H(f,[.14,.34,.375],[-.17,1.18,0],lt(7238519,.92,.01)),H(f,[.14,.34,.375],[.17,1.18,0],lt(7238519,.92,.01));const _=new Tt(new qn(.3,.096),new Wn({map:Ta("R-R",!0),transparent:!0}));_.position.set(-.02,1.22,-.176),_.rotation.y=Math.PI,f.add(_)}const g=n?wv():Ev();g.position.set(0,1.62,0),e.add(g);const v=_=>{const R=new re;return R.position.set(_*.385,1.4,-.01),R.rotation.set(1.08,0,_*-.3),H(R,[.18,.52,.2],[0,-.23,0],i),H(R,[.19,.1,.21],[0,-.44,0],s),H(R,[.17,.15,.18],[0,-.55,0],l),n?(H(R,[.18,.095,.195],[0,-.51,0],lt(3828805,.86,.03)),H(R,[.19,.075,.052],[0,-.35,-.115],c)):(H(R,[.16,.085,.1],[0,-.62,0],lt(11635827,.88,.01)),H(R,[.19,.065,.21],[0,-.53,-.01],lt(3357248,.42,.64)),H(R,[.1,.12,.035],[0,-.3,-.11],lt(11089205,.88,.01))),e.add(R),R},m=v(-1),p=v(1),b=new re;b.position.set(0,1.22,-.36),e.add(b);const y=Ka(r,.85,.06);return Bn(u,y),Bn(d,y),Bn(f,y),Bn(m,y),Bn(p,y),Bn(g,y),Qe(u),Qe(d),Qe(f),Qe(m),Qe(p),Qe(g),t.userData.rig={body:e,head:g,legL:u,legR:d,armL:m,armR:p,weaponMount:b,torso:f},t.userData.team=r,t}function Fh(r){return r.userData.rig}function Av(r,t,e,n,i,s="rgd5"){const o=Fh(r);for(;o.weaponMount.children.length>0;)o.weaponMount.remove(o.weaponMount.children[0]);let a,l=.68;if(e==="grenade")a=Aa(s),l=1;else if(e==="blocks")a=Nh(),a.rotation.set(.2,.2,Math.PI/2),l=.36;else{a=Uh(e,i);const c=se[e].kind;l=c==="sniper"?.58:c==="ar"?.72:c==="pistol"?.9:1}a.scale.setScalar(l),o.weaponMount.add(a),o.weaponMount.userData.held=e,o.weaponMount.userData.team=t}const Rv=`
<div id="menu" class="screen active">
  <div class="title-wrap">
    <div class="title-kicker">3D FPS · БИТВА НА КРЫШАХ В НЕБЕ</div>
    <h1 class="game-title">СКАЙ <span>ГАН</span></h1>
    <div class="title-sub">SKY GUN · <b>SOBR</b> ПРОТИВ <b>R-R</b></div>
  </div>
  <div class="menu-center">
    <div class="team-grid">
      <div class="team-card selected" data-team="SOBR">
        <button class="team-select clickable" id="team-sobr" data-team="SOBR" type="button">
          <span class="team-main"><span class="team-name">SOBR</span><span class="team-full">Синяя команда · защита и зачистка крыш</span></span>
          <span class="team-check">✓</span>
        </button>
        <div class="weapon-pick" id="pick-SOBR"></div>
      </div>
      <div class="team-card" data-team="RR">
        <button class="team-select clickable" id="team-rr" data-team="RR" type="button">
          <span class="team-main"><span class="team-name">R-R</span><span class="team-full">Красная команда · штурм и захват крыш</span></span>
          <span class="team-check">✓</span>
        </button>
        <div class="weapon-pick" id="pick-RR"></div>
      </div>
    </div>
    <div class="mp-panel glass">
      <button id="btn-bots" class="btn btn-primary" type="button">▶ Играть с ботами</button>
      <span class="mp-sep"></span>
      <button id="btn-create-room" class="btn btn-blue" type="button">Создать комнату</button>
      <input id="room-code" class="room-input" type="text" inputmode="numeric" maxlength="4" placeholder="КОД" autocomplete="off" aria-label="Код комнаты" />
      <button id="btn-join-room" class="btn" type="button">Войти по коду</button>
      <span class="mp-sep"></span>
      <button id="btn-skins" class="btn btn-ghost" type="button">✦ Скины</button>
    </div>
    <div id="menu-status" class="menu-status">Выберите команду и оружие. В онлайне свободные места занимают боты.</div>
  </div>
  <div class="menu-footer">
    <span><b>Телефон:</b> левый джойстик — ходьба и бег, свайп справа — обзор</span>
    <span><b>ПК:</b> WASD · мышь · Пробел · R · E · 1–5 · Tab</span>
    <button id="btn-sound" class="menu-sound" type="button">Звук: вкл</button>
  </div>
</div>

<div id="hud">
  <div class="hud-top">
    <div class="hud-left">
      <button id="btn-leave" class="hud-pill" type="button">← В меню</button>
      <span id="room-pill" class="hud-pill">Комната <b id="room-code-hud">0000</b></span>
    </div>
    <div class="alive-bar">
      <span class="alive-team blue">SOBR <b id="alive-blue" class="alive-count">4</b></span>
      <span class="score-core"><b id="score-blue">0</b><i>:</i><b id="score-red">0</b><small id="match-clock">05:00</small></span>
      <span class="alive-team red"><b id="alive-red" class="alive-count">4</b> R-R</span>
    </div>
    <div class="hud-right">
      <button id="btn-score" class="hud-pill clickable" type="button">СЧЁТ</button>
    </div>
  </div>

  <div id="joy-zone" class="joystick-zone" aria-label="Виртуальный джойстик"></div>
  <div id="look-zone" class="look-zone" aria-label="Зона обзора"></div>
  <div id="joystick-hint">Джойстик · ходьба и бег</div>
  <div id="joystick"><div id="joystick-knob"></div></div>

  <div id="scope-overlay" class="scope-overlay" aria-hidden="true">
    <div class="scope-lens">
      <div class="scope-lines">
        <div class="scope-ring"></div>
        <span class="scope-dot"></span>
      </div>
    </div>
  </div>
  <div id="crosshair" class="crosshair"><span class="ch-top"></span><span class="ch-right"></span><span class="ch-bottom"></span><span class="ch-left"></span><span class="ch-dot"></span></div>
  <div id="hitmarker"></div>
  <div id="damage-vignette" class="damage-vignette"></div>
  <div id="flash-overlay" class="flash-overlay"></div>
  <div id="scope-note">Оптика · касание «Прицел» меняет приближение</div>

  <button id="btn-fire" class="touch-btn" type="button"><span class="tb-icon">✹</span><span class="tb-label">Огонь</span></button>
  <button id="btn-aim" class="touch-btn" type="button"><span class="tb-icon">⌖</span><span class="tb-label">Прицел</span></button>
  <button id="btn-jump" class="touch-btn" type="button"><span class="tb-icon">▲</span><span class="tb-label">Прыжок</span></button>
  <button id="btn-crouch" class="touch-btn" type="button"><span class="tb-icon">▼</span><span class="tb-label">Присед</span></button>
  <button id="btn-reload" class="touch-btn" type="button"><span class="tb-icon">↻</span><span class="tb-label">Перезар.</span></button>
  <button id="btn-inspect" class="touch-btn" type="button"><span class="tb-icon">◎</span><span class="tb-label">Осмотр</span></button>
  <button id="btn-open-context" type="button">Открыть (E) <span id="open-context-text">ящик</span></button>

  <div id="health-panel" class="glass">
    <div class="hp-top"><span class="hud-caption">Здоровье</span><span id="health-number">100</span></div>
    <div class="health-track"><div id="health-bar"></div></div>
    <div id="armor-line"><span>БРОНЯ</span><div id="armor-bar"><i></i></div><b id="armor-number">0</b></div>
  </div>

  <div id="weapon-panel" class="glass">
    <div id="item-name">АКР-12</div>
    <div id="skin-name">Стандарт</div>
    <div id="ammo-line"><b id="ammo-mag">30</b><span>/</span><span id="ammo-reserve">90</span><small id="spare-mags">запас · 3 маг.</small></div>
  </div>

  <div id="slot-bar">
    <button class="slot-btn clickable" data-slot="primary" type="button"><span class="slot-key">1</span><span class="slot-icon">▰</span><span class="slot-name">Основное</span><span class="slot-count">30</span></button>
    <button class="slot-btn clickable" data-slot="pistol" type="button"><span class="slot-key">2</span><span class="slot-icon">▸</span><span class="slot-name">Пистолет</span><span class="slot-count">12</span></button>
    <button class="slot-btn clickable" data-slot="knife" type="button"><span class="slot-key">3</span><span class="slot-icon">◆</span><span class="slot-name">Нож</span></button>
    <button class="slot-btn clickable" data-slot="grenade" type="button"><span class="slot-key">4</span><span class="slot-icon">●</span><span class="slot-name">Гранаты</span><span class="slot-count">2</span></button>
    <button class="slot-btn clickable" data-slot="blocks" type="button"><span class="slot-key">5</span><span class="slot-icon">▤</span><span class="slot-name">Настилы</span><span class="slot-count">4</span></button>
  </div>

  <div id="respawn-overlay">
    <div class="respawn-card"><h2 id="respawn-title">ВЫ ВЫБЫЛИ</h2><p id="respawn-text">Возрождение через <b>3.0 с</b></p></div>
  </div>
  <div id="toast-stack"></div>
</div>

<div id="skins-modal" class="modal" role="dialog" aria-modal="true" aria-label="Скины оружия">
  <div class="modal-card skins-card">
    <div class="modal-head">
      <h2 class="modal-title">Скины арсенала<small>Выбор сохраняется на этом устройстве</small></h2>
      <button id="btn-close-skins" class="modal-close" type="button" aria-label="Закрыть">×</button>
    </div>
    <div id="skins-content" class="skins-grid"></div>
    <div class="skins-hint">Раскраски создаются процедурно и сохраняются в localStorage. Скотч на АК-47 и синяя изолента на «Мосине» остаются поверх любого скина.</div>
  </div>
</div>

<div id="score-modal" class="modal" role="dialog" aria-modal="true" aria-label="Таблица счёта">
  <div class="modal-card score-card">
    <div class="modal-head">
      <h2 class="modal-title">Счёт матча<small>Бой до 22 убийств · таблица обновляется в реальном времени</small></h2>
      <button id="btn-close-score" class="modal-close" type="button" aria-label="Закрыть">×</button>
    </div>
    <div id="score-content"></div>
  </div>
</div>

<div id="end-modal" class="modal" role="dialog" aria-modal="true" aria-label="Итог матча">
  <div class="modal-card end-card">
    <div class="end-emblem" id="end-emblem">★</div>
    <h2 class="end-title" id="end-title">ПОБЕДА</h2>
    <p class="end-sub" id="end-sub">SOBR захватывает крыши</p>
    <div class="end-score" id="end-score"></div>
    <div class="end-actions">
      <button id="btn-rematch" class="btn btn-primary" type="button">Реванш</button>
      <button id="btn-end-menu" class="btn" type="button">В меню</button>
    </div>
    <p class="end-note" id="end-note"></p>
  </div>
</div>

<div class="rotate-hint">
  <div class="rotate-phone"></div>
  <b>Поверните телефон</b>
  <span>«Скай Ган» создан для горизонтальной ориентации.</span>
</div>
`;function Ct(r,t){const e=r.querySelector(`#${t}`);if(!e)throw new Error(`UI element #${t} is missing`);return e}class Cv{root;actions;menu;menuStatus;skinsModal;skinsContent;scoreModal;scoreContent;endModal;roomPill;roomCodeHud;joystick;joystickKnob;joystickHint;hitmarker;damageVignette;flashOverlay;scopeOverlay;scopeNote;crosshair;respawnOverlay;respawnTitle;respawnText;toastStack;openButton;openContextText;fireButton;aimButton;soundButton;team="SOBR";primaryByTeam={SOBR:"akr12",RR:"ak47"};soundEnabled=!0;skins={akr12:"standard",sv98:"standard",ak47:"standard",mosin:"standard",kerambit:"standard",kitchen:"standard"};screen="menu";scoreOpen=!1;endOpen=!1;busy=!1;joystickPointer=null;joyBaseX=0;joyBaseY=0;lookPointer=null;lookLastX=0;lookLastY=0;lookFiring=!1;fireHoldPointer=null;hitTimer=0;damageTimer=0;flashTimer=0;lastHudKeys=new Map;constructor(t,e){this.actions=e,this.root=document.createElement("div"),this.root.className="sky-ui",this.root.innerHTML=Rv,t.appendChild(this.root),this.menu=Ct(this.root,"menu"),this.menuStatus=Ct(this.root,"menu-status"),this.skinsModal=Ct(this.root,"skins-modal"),this.skinsContent=Ct(this.root,"skins-content"),this.scoreModal=Ct(this.root,"score-modal"),this.scoreContent=Ct(this.root,"score-content"),this.endModal=Ct(this.root,"end-modal"),this.roomPill=Ct(this.root,"room-pill"),this.roomCodeHud=Ct(this.root,"room-code-hud"),this.joystick=Ct(this.root,"joystick"),this.joystickKnob=Ct(this.root,"joystick-knob"),this.joystickHint=Ct(this.root,"joystick-hint"),this.hitmarker=Ct(this.root,"hitmarker"),this.damageVignette=Ct(this.root,"damage-vignette"),this.flashOverlay=Ct(this.root,"flash-overlay"),this.scopeOverlay=Ct(this.root,"scope-overlay"),this.scopeNote=Ct(this.root,"scope-note"),this.crosshair=Ct(this.root,"crosshair"),this.respawnOverlay=Ct(this.root,"respawn-overlay"),this.respawnTitle=Ct(this.root,"respawn-title"),this.respawnText=Ct(this.root,"respawn-text"),this.toastStack=Ct(this.root,"toast-stack"),this.openButton=Ct(this.root,"btn-open-context"),this.openContextText=Ct(this.root,"open-context-text"),this.fireButton=Ct(this.root,"btn-fire"),this.aimButton=Ct(this.root,"btn-aim"),this.soundButton=Ct(this.root,"btn-sound"),this.bindMenu(),this.bindTouchControls(),this.bindModals(),this.renderWeaponPicks(),this.renderSkins(),this.setSoundEnabled(!0)}bindMenu(){for(const e of["SOBR","RR"])Ct(this.root,e==="SOBR"?"team-sobr":"team-rr").addEventListener("click",()=>{this.actions.onSelectTeam(e)}),this.root.querySelectorAll(`.weapon-pick#pick-${e}`).forEach(i=>{i.addEventListener("click",s=>{const o=s.target.closest("[data-weapon]");o&&this.actions.onSelectPrimary(e,o.dataset.weapon)})});Ct(this.root,"btn-bots").addEventListener("click",()=>this.actions.onBots()),Ct(this.root,"btn-create-room").addEventListener("click",()=>this.actions.onCreateRoom());const t=Ct(this.root,"room-code");t.addEventListener("input",()=>{t.value=t.value.replace(/\D/g,"").slice(0,4)}),t.addEventListener("keydown",e=>{e.key==="Enter"&&this.submitJoin()}),Ct(this.root,"btn-join-room").addEventListener("click",()=>this.submitJoin()),Ct(this.root,"btn-skins").addEventListener("click",()=>{this.renderSkins(),this.skinsModal.classList.add("open")}),this.soundButton.addEventListener("click",()=>this.actions.onSoundToggle())}submitJoin(){if(this.busy)return;const t=Ct(this.root,"room-code"),e=t.value.trim();if(!/^\d{4}$/.test(e)){this.setMenuStatus("Введите 4 цифры кода комнаты.","error"),t.focus();return}this.actions.onJoinRoom(e)}bindTouchControls(){const t=Ct(this.root,"joy-zone"),e=Ct(this.root,"look-zone"),n=46,i=(h,u)=>{let d=h-this.joyBaseX,f=u-this.joyBaseY;const g=Math.hypot(d,f);g>n&&(d=d/g*n,f=f/g*n),this.joystickKnob.style.transform=`translate(${d}px, ${f}px)`;const v=.09;let m=d/n,p=-f/n;const b=Math.hypot(m,p);b<v?(m=0,p=0):b>1&&(m/=b,p/=b),this.actions.onJoystick(m,p)},s=h=>{this.joystickPointer===h.pointerId&&(this.joystickPointer=null,this.joystick.classList.remove("visible"),this.joystickKnob.style.transform="translate(0px, 0px)",this.actions.onJoystick(0,0))};t.addEventListener("pointerdown",h=>{if(this.screen!=="playing"||this.scoreOpen||this.endOpen||this.joystickPointer!==null)return;h.preventDefault(),this.joystickPointer=h.pointerId,t.setPointerCapture(h.pointerId);const u=66;this.joyBaseX=Math.min(Math.max(h.clientX,u),Math.max(u,Math.min(window.innerWidth*.39-10,window.innerWidth-u))),this.joyBaseY=Math.min(Math.max(h.clientY,106),Math.max(106,window.innerHeight-86)),this.joystick.style.left=`${this.joyBaseX}px`,this.joystick.style.top=`${this.joyBaseY}px`,this.joystick.classList.add("visible"),this.joystickHint.classList.add("hidden"),i(h.clientX,h.clientY)}),t.addEventListener("pointermove",h=>{this.joystickPointer===h.pointerId&&(h.preventDefault(),i(h.clientX,h.clientY))}),t.addEventListener("pointerup",s),t.addEventListener("pointercancel",s);const o=h=>{this.lookPointer===h.pointerId&&(this.lookPointer=null,this.lookFiring&&(this.lookFiring=!1,this.actions.onFireUp()))};e.addEventListener("pointerdown",h=>{if(!(this.screen!=="playing"||this.scoreOpen||this.endOpen||this.lookPointer!==null)){if(h.pointerType==="mouse"&&h.button===2){h.preventDefault(),this.actions.onAim();return}h.pointerType==="mouse"&&h.button!==0||(h.preventDefault(),this.lookPointer=h.pointerId,this.lookLastX=h.clientX,this.lookLastY=h.clientY,e.setPointerCapture(h.pointerId),h.pointerType==="mouse"&&(this.lookFiring=!0,this.actions.onFireDown()))}}),e.addEventListener("pointermove",h=>{if(this.lookPointer!==h.pointerId)return;h.preventDefault();const u=h.clientX-this.lookLastX,d=h.clientY-this.lookLastY;this.lookLastX=h.clientX,this.lookLastY=h.clientY,this.actions.onLook(u,d)}),e.addEventListener("pointerup",o),e.addEventListener("pointercancel",o),e.addEventListener("contextmenu",h=>h.preventDefault());const a=h=>{h.preventDefault(),h.stopPropagation(),this.fireHoldPointer===null&&(this.fireHoldPointer=h.pointerId,this.fireButton.setPointerCapture(h.pointerId),this.fireButton.classList.add("pressed"),this.actions.onFireDown())},l=h=>{this.fireHoldPointer===h.pointerId&&(this.fireHoldPointer=null,this.fireButton.classList.remove("pressed"),this.actions.onFireUp())};this.fireButton.addEventListener("pointerdown",a),this.fireButton.addEventListener("pointerup",l),this.fireButton.addEventListener("pointercancel",l),this.fireButton.addEventListener("lostpointercapture",h=>{this.fireHoldPointer===h.pointerId&&(this.fireHoldPointer=null,this.fireButton.classList.remove("pressed"),this.actions.onFireUp())});const c=(h,u)=>{const d=Ct(this.root,h);d.addEventListener("pointerdown",f=>{f.preventDefault(),f.stopPropagation(),d.classList.add("pressed"),window.setTimeout(()=>d.classList.remove("pressed"),110),u()})};c("btn-aim",()=>this.actions.onAim()),c("btn-jump",()=>this.actions.onJump()),c("btn-crouch",()=>this.actions.onCrouch()),c("btn-reload",()=>this.actions.onReload()),c("btn-inspect",()=>this.actions.onInspect()),this.openButton.addEventListener("pointerdown",h=>{h.preventDefault(),h.stopPropagation(),this.actions.onOpenCrate()}),this.root.querySelectorAll(".slot-btn").forEach(h=>{h.addEventListener("pointerdown",u=>{u.preventDefault(),u.stopPropagation(),this.actions.onSlot(h.dataset.slot)})}),Ct(this.root,"btn-leave").addEventListener("click",()=>this.actions.onLeave())}bindModals(){const t=()=>{this.skinsModal.classList.remove("open")},e=()=>{this.setScoreOpen(!1),this.actions.onScoreToggle(!1)};Ct(this.root,"btn-close-skins").addEventListener("click",t),this.skinsModal.addEventListener("pointerdown",n=>{n.target===this.skinsModal&&t()}),Ct(this.root,"btn-close-score").addEventListener("click",e),this.scoreModal.addEventListener("pointerdown",n=>{n.target===this.scoreModal&&e()}),Ct(this.root,"btn-score").addEventListener("click",()=>{const n=!this.scoreOpen;this.setScoreOpen(n),this.actions.onScoreToggle(n)}),this.skinsContent.addEventListener("click",n=>{const i=n.target.closest("[data-skin-weapon]");if(!i)return;const s=i.dataset.skinWeapon,o=i.dataset.skinId??"standard";this.skins[s]=o,this.renderSkins(),this.actions.onSelectSkin(s,o)}),Ct(this.root,"btn-rematch").addEventListener("click",()=>{this.endOpen&&this.actions.onRematch()}),Ct(this.root,"btn-end-menu").addEventListener("click",()=>this.actions.onLeave())}setEditorVisible(t){this.root.classList.toggle("is-editor-hidden",!t)}dispose(){this.hitTimer&&window.clearTimeout(this.hitTimer),this.damageTimer&&window.clearTimeout(this.damageTimer),this.flashTimer&&window.clearTimeout(this.flashTimer),this.root.remove()}setScreen(t){this.screen=t,this.root.classList.toggle("is-playing",t==="playing"||t==="ended"),this.menu.classList.toggle("active",t==="menu"),t!=="ended"&&(this.endOpen=!1,this.endModal.classList.remove("open")),t==="menu"&&(this.setScoreOpen(!1),this.skinsModal.classList.remove("open"),this.resetInputs()),t==="playing"&&this.joystickHint.classList.remove("hidden")}resetInputs(){this.joystickPointer!==null&&(this.joystickPointer=null,this.joystick.classList.remove("visible"),this.joystickKnob.style.transform="translate(0px, 0px)",this.actions.onJoystick(0,0)),this.lookPointer!==null&&(this.lookPointer=null,this.lookFiring&&(this.lookFiring=!1,this.actions.onFireUp())),this.fireHoldPointer!==null&&(this.fireHoldPointer=null,this.fireButton.classList.remove("pressed"),this.actions.onFireUp())}setTeam(t){this.team=t,this.root.querySelectorAll(".team-card").forEach(e=>{e.classList.toggle("selected",e.dataset.team===t)}),this.renderWeaponPicks()}setLoadout(t,e,n,i){this.team=t,this.primaryByTeam={...e},this.skins={...n},this.soundEnabled=i,this.setTeam(t),this.setSoundEnabled(i)}setSoundEnabled(t){this.soundEnabled=t,this.soundButton.textContent=t?"Звук: вкл":"Звук: выкл"}renderWeaponPicks(){for(const t of["SOBR","RR"]){const e=Ct(this.root,`pick-${t}`),n=Jt[t].primary;e.innerHTML=n.map(i=>{const s=se[i],o=s.kind==="sniper"?"Снайперская":"Штурмовая";return`<button class="weapon-chip clickable${this.primaryByTeam[t]===i?" active":""}" data-weapon="${i}" type="button">${s.name}<small>${o}</small></button>`}).join("")}}renderSkins(){this.skinsContent.innerHTML=Ch.map(t=>{const e=se[t],n=e.team?Jt[e.team].short:"Обе команды",i=Cr[t].map(s=>{const o=this.skins[t]===s.id?" selected":"",a=s.swatch.map(l=>`<i style="background:${l}"></i>`).join("");return`<button class="skin-option clickable${o}" data-skin-weapon="${t}" data-skin-id="${s.id}" type="button">
          <span class="skin-swatch">${a}</span>
          <span class="skin-option-text"><b>${s.name}</b><span>${s.description}</span></span>
          <span class="skin-check">✓</span>
        </button>`}).join("");return`<section class="skin-weapon-card">
        <div class="skin-weapon-title"><b>${e.name}</b><span>${n}</span></div>
        <div class="skin-options">${i}</div>
      </section>`}).join("")}setMenuStatus(t,e="info"){this.menuStatus.textContent=t,this.menuStatus.dataset.tone=e}setMenuBusy(t){this.busy=t;for(const e of["btn-create-room","btn-join-room","btn-bots"]){const n=Ct(this.root,e);n.disabled=t}}setRoomBadge(t,e){if(!t||e==="bots"){this.roomPill.classList.remove("visible");return}this.roomCodeHud.textContent=t,this.roomPill.classList.add("visible"),this.roomPill.title=e==="host"?"Код вашей комнаты — передайте друзьям":"Комната, к которой вы подключены"}get isScoreOpen(){return this.scoreOpen}setScoreOpen(t){this.scoreOpen=t,this.scoreModal.classList.toggle("open",t)}renderScoreboard(t){const e=s=>{const o=Jt[s],a=t.roster.filter(c=>c.team===s).sort((c,h)=>h.kills-c.kills||c.deaths-h.deaths||c.name.localeCompare(h.name,"ru")),l=a.map(c=>{const h=[];c.id===t.localId?h.push("вы"):c.isBot&&h.push("бот");const u=`${c.id===t.localId?"local ":""}${t.alive[c.id]===!1?"dead":""}`,d=c.isBot?`${c.ping} мс`:`${c.ping} мс`;return`<tr class="${u}"><td>${Tc(c.name)}${h.map(f=>`<span class="player-tag">${f}</span>`).join("")}</td><td>${c.kills}</td><td>${c.deaths}</td><td>${d}</td></tr>`}).join("");return`<section class="score-team ${s==="SOBR"?"sobr":"rr"}">
        <div class="score-team-head">${o.fullName}<span>${a.length} / 4</span></div>
        <table class="score-table">
          <thead><tr><th>Игрок</th><th>Убийства</th><th>Смерти</th><th>Пинг</th></tr></thead>
          <tbody>${l}</tbody>
        </table>
      </section>`},n=t.matchKind==="bots"?"Локальный матч с ботами · 4 на 4":`Комната <b>${Tc(t.roomCode)}</b> · ${t.matchKind==="host"?"вы хост":"вы подключены по WebRTC"} · свободные слоты заняты ботами`;this.scoreContent.innerHTML=`
      <div class="score-summary">
        <div class="score-summary-team blue">SOBR <b>${t.scores.SOBR}</b></div>
        <div class="score-vs">:</div>
        <div class="score-summary-team red"><b>${t.scores.RR}</b> R-R</div>
      </div>
      <div class="score-tables">${e("SOBR")}${e("RR")}</div>
      <div class="score-room-line">${n}<button id="btn-score-leave" class="btn btn-ghost" type="button" style="min-height:30px;padding:4px 12px">Выйти в меню</button></div>`,this.scoreContent.querySelector("#btn-score-leave")?.addEventListener("click",()=>this.actions.onLeave())}openEnd(t){const e=t.winner===t.localTeam,n=Ct(this.root,"end-title"),i=Ct(this.root,"end-sub"),s=Ct(this.root,"end-emblem"),o=Ct(this.root,"end-note"),a=Ct(this.root,"btn-rematch");n.textContent=e?"ПОБЕДА":"ПОРАЖЕНИЕ",n.style.color=e?"#ffe4a8":"#ff9d94",s.textContent=e?"★":"×",i.textContent=`${Jt[t.winner].fullName} ${e?"удерживают небо":"забирают матч"}`,Ct(this.root,"end-score").innerHTML=`
      <div class="blue">SOBR<b>${t.scores.SOBR}</b></div><div class="score-vs">:</div><div class="red">R-R<b>${t.scores.RR}</b></div>`,a.disabled=!t.isHost,a.textContent=t.isHost?"Реванш":"Ждать хоста",o.textContent=t.isHost?"Реванш сбросит ящики, настилы, счёт и вернёт всех на стартовые крыши.":"Реванш запускает хост комнаты. Можно вернуться в меню.",this.endOpen=!0,this.setScoreOpen(!1),this.endModal.classList.add("open")}closeEnd(){this.endOpen=!1,this.endModal.classList.remove("open")}setCached(t,e,n){this.lastHudKeys.get(t)!==e&&(this.lastHudKeys.set(t,e),n())}setText(t,e){this.setCached(`text:${t}`,e,()=>{const n=this.root.querySelector(`#${t}`);n&&(n.textContent=e)})}setHud(t){const e=Math.max(0,Math.ceil(t.health)),n=Math.max(0,Math.min(100,t.health/Math.max(1,t.maxHealth)*100));this.setText("health-number",String(e)),this.setCached("health-class",e<=30?"low":"ok",()=>{Ct(this.root,"health-number").classList.toggle("low",e<=30)}),this.setCached("health-bar",`${n.toFixed(0)}-${e<=30?"low":"ok"}`,()=>{const a=Ct(this.root,"health-bar");a.style.width=`${n}%`,a.style.background=e<=30?"linear-gradient(90deg, #e2332d, #ff8174)":e<=60?"linear-gradient(90deg, #e59a2c, #ffd06d)":"linear-gradient(90deg, #20c88b, #7ee8b1)"});const i=Math.max(0,Math.min(100,t.armor/Math.max(1,t.maxArmor)*100));this.setCached("armor-visible",t.maxArmor>0&&t.armor>0?"1":"0",()=>{Ct(this.root,"armor-line").classList.toggle("visible",t.maxArmor>0&&t.armor>0)}),this.setCached("armor-pct",i.toFixed(0),()=>{const a=Ct(this.root,"armor-bar").firstElementChild;a&&(a.style.width=`${i}%`)}),this.setText("armor-number",String(Math.max(0,Math.ceil(t.armor)))),this.setText("item-name",t.itemName),this.setText("skin-name",t.skinName),this.setText("ammo-mag",t.reloading?"···":t.ammoMag),this.setText("ammo-reserve",t.reloading?"":t.ammoReserve),this.setText("spare-mags",t.reloading?"перезарядка…":t.spareMags),this.setText("alive-blue",String(t.aliveSobr)),this.setText("alive-red",String(t.aliveRr)),this.setText("score-blue",String(t.scoreSobr)),this.setText("score-red",String(t.scoreRr)),this.setText("match-clock",t.clock);const s=[{slot:"primary",name:t.primaryLabel,icon:t.primaryIcon,count:t.primaryCount,empty:t.primaryEmpty},{slot:"pistol",name:t.pistolLabel,icon:"▸",count:t.pistolCount,empty:!1},{slot:"knife",name:"Нож",icon:"◆",count:null,empty:!1},{slot:"grenade",name:"Гранаты",icon:"●",count:t.grenadeCount,empty:Number(t.grenadeCount)<=0},{slot:"blocks",name:"Настилы",icon:"▤",count:t.blocksCount,empty:t.blocksEmpty}];for(const a of s){const l=this.root.querySelector(`.slot-btn[data-slot="${a.slot}"]`);l&&(this.setCached(`slot:${a.slot}:active`,t.slot===a.slot?"1":"0",()=>{l.classList.toggle("active",t.slot===a.slot)}),this.setCached(`slot:${a.slot}:empty`,a.empty?"1":"0",()=>{l.classList.toggle("empty",a.empty)}),this.setCached(`slot:${a.slot}:name`,a.name,()=>{const c=l.querySelector(".slot-name");c&&(c.textContent=a.name)}),this.setCached(`slot:${a.slot}:icon`,a.icon,()=>{const c=l.querySelector(".slot-icon");c&&(c.textContent=a.icon)}),a.count!==null&&this.setCached(`slot:${a.slot}:count`,a.count,()=>{let c=l.querySelector(".slot-count");c||(c=document.createElement("span"),c.className="slot-count",l.appendChild(c)),c.textContent=a.count}),a.slot==="grenade"&&this.setCached("slot:grenade:title",t.grenadeLabel,()=>{l.title=`Гранаты: ${t.grenadeLabel} · нажмите ещё раз, чтобы сменить`}))}this.setCached("fire-label",`${t.fireIcon}|${t.fireLabel}`,()=>{const a=this.fireButton.querySelector(".tb-icon"),l=this.fireButton.querySelector(".tb-label");a&&(a.textContent=t.fireIcon),l&&(l.textContent=t.fireLabel)}),this.setCached("aim-label",`${t.aimIcon}|${t.aimLabel}`,()=>{const a=this.aimButton.querySelector(".tb-icon"),l=this.aimButton.querySelector(".tb-label");a&&(a.textContent=t.aimIcon),l&&(l.textContent=t.aimLabel)}),this.setCached("open-prompt",t.openPrompt?`1|${t.openPromptText}`:"0",()=>{this.openButton.classList.toggle("visible",t.openPrompt),t.openPrompt&&(this.openContextText.textContent=t.openPromptText)}),this.setCached("scope",t.scope?"1":"0",()=>{this.scopeOverlay.classList.toggle("active",t.scope),this.scopeNote.classList.toggle("visible",t.scope)}),this.setCached("crosshair-visible",t.alive&&t.crosshairVisible&&!t.scope?"1":"0",()=>{this.crosshair.style.opacity=t.alive&&t.crosshairVisible&&!t.scope?"1":"0"});const o=Math.max(2,Math.min(16,t.crosshairGap));this.setCached("crosshair-gap",o.toFixed(1),()=>{this.crosshair.style.setProperty("--gap",`${o.toFixed(1)}px`)})}showRespawn(t,e){this.respawnTitle.textContent=t,this.respawnText.innerHTML=`Возрождение через <b>${Math.max(0,e).toFixed(1)} с</b>`,this.respawnOverlay.classList.add("visible")}hideRespawn(){this.respawnOverlay.classList.remove("visible")}hitmark(t=!1,e=!1){this.hitmarker.classList.add("show"),this.hitmarker.classList.toggle("head",t||e),window.clearTimeout(this.hitTimer),this.hitTimer=window.setTimeout(()=>{this.hitmarker.classList.remove("show","head")},t||e?240:150)}damagePulse(){this.damageVignette.classList.add("active"),window.clearTimeout(this.damageTimer),this.damageTimer=window.setTimeout(()=>this.damageVignette.classList.remove("active"),170)}flash(t=900){this.flashOverlay.style.transition="none",this.flashOverlay.classList.add("active"),window.clearTimeout(this.flashTimer),this.flashTimer=window.setTimeout(()=>{this.flashOverlay.style.transition="",this.flashOverlay.classList.remove("active")},Math.max(80,t))}toast(t,e="info",n=2600){const i=document.createElement("div");for(i.className=`toast ${e}`,i.textContent=t,this.toastStack.appendChild(i);this.toastStack.children.length>4;)this.toastStack.firstElementChild?.remove();window.setTimeout(()=>i.classList.add("out"),n),window.setTimeout(()=>i.remove(),n+240)}}function Tc(r){return r.replace(/[&<>'"]/g,t=>{switch(t){case"&":return"&amp;";case"<":return"&lt;";case">":return"&gt;";case"'":return"&#39;";default:return"&quot;"}})}class Pv{ctx=null;master=null;noise=null;enabled=!0;unlock(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}const t=window.AudioContext??window.webkitAudioContext;if(t)try{this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=.48,this.master.connect(this.ctx.destination);const e=this.ctx.sampleRate*1.2;this.noise=this.ctx.createBuffer(1,e,this.ctx.sampleRate);const n=this.noise.getChannelData(0);for(let i=0;i<e;i+=1)n[i]=Math.random()*2-1}catch{this.ctx=null,this.master=null}}setEnabled(t){this.enabled=t,this.master&&this.ctx&&this.master.gain.setTargetAtTime(t?.48:0,this.ctx.currentTime,.02)}dispose(){try{this.ctx&&this.ctx.state!=="closed"&&this.ctx.close()}catch{}this.ctx=null,this.master=null,this.noise=null}tone(t,e,n,i,s,o=0){if(!this.enabled||!this.ctx||!this.master)return;const a=this.ctx.currentTime+o,l=this.ctx.createOscillator(),c=this.ctx.createGain();l.type=i,l.frequency.setValueAtTime(t,a),s!==void 0&&l.frequency.exponentialRampToValueAtTime(Math.max(20,s),a+e),c.gain.setValueAtTime(1e-4,a),c.gain.exponentialRampToValueAtTime(Math.max(2e-4,n),a+.006),c.gain.exponentialRampToValueAtTime(1e-4,a+e),l.connect(c).connect(this.master),l.start(a),l.stop(a+e+.02)}burst(t,e,n,i="lowpass",s=0,o=.8){if(!this.enabled||!this.ctx||!this.master||!this.noise)return;const a=this.ctx.currentTime+s,l=this.ctx.createBufferSource();l.buffer=this.noise,l.playbackRate.value=.9+Math.random()*.25;const c=this.ctx.createBiquadFilter();c.type=i,c.frequency.setValueAtTime(n,a),c.frequency.exponentialRampToValueAtTime(Math.max(70,n*.32),a+t),c.Q.value=o;const h=this.ctx.createGain();h.gain.setValueAtTime(Math.max(2e-4,e),a),h.gain.exponentialRampToValueAtTime(1e-4,a+t),l.connect(c).connect(h).connect(this.master),l.start(a,Math.random()*.25,t+.02)}ui(){this.tone(560,.07,.1,"sine",760)}click(){this.tone(190,.045,.08,"square",100)}shoot(t,e=!1){const n=e?.34:1;t==="sv98"||t==="mosin"?(this.burst(.42,.62*n,3800),this.tone(130,.26,.34*n,"sawtooth",42),this.burst(.55,.16*n,820,"lowpass",.045)):t==="akr12"||t==="ak47"?(this.burst(.15,.38*n,2800),this.tone(155,.1,.22*n,"square",54),this.burst(.23,.09*n,640,"lowpass",.025)):(this.burst(.11,.28*n,2400),this.tone(195,.08,.17*n,"triangle",68))}knife(){this.burst(.16,.22,3600,"bandpass",0,1.5),this.tone(920,.1,.04,"sine",320)}empty(){this.tone(720,.035,.08,"square",410),this.tone(440,.04,.06,"square",310,.065)}reload(){this.tone(260,.05,.12,"square",180),this.burst(.07,.18,1800,"bandpass",.12,2),this.tone(190,.06,.12,"square",310,.72),this.burst(.06,.18,2300,"bandpass",1,2)}hit(t=!1){this.tone(t?1300:780,.065,.22,"triangle",t?1850:560),t&&this.tone(1760,.1,.13,"sine",2300,.04)}hurt(){this.burst(.18,.3,700,"lowpass"),this.tone(110,.2,.17,"sawtooth",55)}jump(){this.tone(220,.11,.07,"sine",360)}land(){this.burst(.09,.12,320,"lowpass")}throwItem(){this.burst(.17,.13,1600,"bandpass",0,1.2)}pickup(){this.tone(480,.08,.13,"sine",760),this.tone(720,.12,.11,"sine",1040,.075)}crate(){this.burst(.22,.22,980,"bandpass",0,1.6),this.tone(170,.22,.12,"sawtooth",90)}explosion(t,e=!1){const n=e?.42:1;t==="rgd5"?(this.burst(.78,.72*n,1300),this.tone(78,.65,.5*n,"sine",28),this.burst(1,.2*n,280,"lowpass",.08)):t==="zarya3"?(this.burst(.28,.6*n,5600,"highpass"),this.tone(1680,.7,.2*n,"sine",420)):t==="dm11"?(this.burst(1.3,.24*n,720,"lowpass"),this.tone(95,.65,.16*n,"sine",55)):(this.burst(.55,.48*n,1800),this.tone(110,.35,.25*n,"sawtooth",46))}fireCrackle(){this.burst(.12,.06,1600,"bandpass",0,2.5)}matchEnd(t){(t?[392,523,659,784]:[330,294,247,196]).forEach((n,i)=>this.tone(n,.34,.16,"triangle",n*1.01,i*.16))}}const Lv="modulepreload",Iv=function(r,t){return new URL(r,t).href},Ac={},Rc=function(t,e,n){let i=Promise.resolve();if(e&&e.length>0){let o=function(h){return Promise.all(h.map(u=>Promise.resolve(u).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};const a=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),c=l?.nonce||l?.getAttribute("nonce");i=o(e.map(h=>{if(h=Iv(h,n),h in Ac)return;Ac[h]=!0;const u=h.endsWith(".css"),d=u?'[rel="stylesheet"]':"";if(!!n)for(let v=a.length-1;v>=0;v--){const m=a[v];if(m.href===h&&(!u||m.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${d}`))return;const g=document.createElement("link");if(g.rel=u?"stylesheet":Lv,u||(g.as="script"),g.crossOrigin="",g.href=h,c&&g.setAttribute("nonce",c),document.head.appendChild(g),u)return new Promise((v,m)=>{g.addEventListener("load",v),g.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${h}`)))})}))}function s(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return i.then(o=>{for(const a of o||[])a.status==="rejected"&&s(a.reason);return t().catch(s)})};function Ms(r){const t=r??{};switch(t.type){case"peer-unavailable":return"Комната не найдена. Проверьте код.";case"unavailable-id":return"Код комнаты уже занят.";case"browser-incompatible":return"Браузер не поддерживает WebRTC.";case"network":case"server-error":case"socket-error":case"socket-closed":return"Сервер комнат недоступен. Попробуйте ещё раз или играйте с ботами.";case"webrtc":return"Не удалось установить WebRTC-соединение.";case"timeout":return"Сервер комнат не ответил. Проверьте интернет.";default:return t.message?`Ошибка комнаты: ${t.message}`:"Не удалось подключиться к комнате."}}function kh(){return String(1e3+Math.floor(Math.random()*9e3))}class Dv{peer=null;role="none";conns=new Map;hostConn=null;callbacks=null;pingTimer=null;closedNotified=!1;get mode(){return this.role}get peerId(){return this.peer?.id??""}get peerIds(){return[...this.conns.keys()]}async openHost(t,e){await this.shutdown(),this.callbacks=e,this.closedNotified=!1;for(let n=0;n<7;n+=1){const i=n===0?t:kh();try{const s=await this.createHostPeer(`skygun4-${i}`);return this.peer=s,this.role="host",this.attachHostPeer(s,i),e.onHostOpen(i,s.id),i}catch(s){if(s.type==="unavailable-id")continue;throw this.role="none",new Error(Ms(s))}}throw this.role="none",new Error("Не удалось подобрать свободный код комнаты. Попробуйте ещё раз.")}async createHostPeer(t){const{default:e}=await Rc(async()=>{const{default:n}=await import("./bundler-C4Olv8ig.js");return{default:n}},[],import.meta.url);return new Promise((n,i)=>{let s=!1;const o=new e(t,{debug:0}),a=window.setTimeout(()=>{s||(s=!0,o.destroy(),i({type:"timeout"}))},11e3);o.once("open",()=>{s||(s=!0,window.clearTimeout(a),n(o))}),o.once("error",l=>{s||(s=!0,window.clearTimeout(a),o.destroy(),i(l))})})}attachHostPeer(t,e){t.on("connection",n=>this.acceptConnection(n)),t.on("error",n=>this.failClosed(Ms(n))),t.on("disconnected",()=>{if(this.role==="host"&&this.peer&&!this.peer.destroyed)try{this.peer.reconnect()}catch{}}),this.pingTimer=window.setInterval(()=>{const n=performance.now();for(const i of this.conns.values())i.open&&i.send({t:"ping",ts:n})},2200)}acceptConnection(t){t.on("data",e=>this.routeFromPeer(t.peer,e)),t.on("open",()=>{this.conns.set(t.peer,t),this.callbacks?.onPeerConnected(t.peer)}),t.on("close",()=>{this.conns.delete(t.peer)&&this.callbacks?.onPeerDisconnected(t.peer)}),t.on("error",()=>{this.conns.delete(t.peer)&&this.callbacks?.onPeerDisconnected(t.peer)})}async openClient(t,e){await this.shutdown(),this.callbacks=e,this.closedNotified=!1;const{default:n}=await Rc(async()=>{const{default:a}=await import("./bundler-C4Olv8ig.js");return{default:a}},[],import.meta.url),i=await new Promise((a,l)=>{let c=!1;const h=new n({debug:0}),u=window.setTimeout(()=>{c||(c=!0,h.destroy(),l({type:"timeout"}))},11e3);h.once("open",()=>{c||(c=!0,window.clearTimeout(u),a(h))}),h.once("error",d=>{c||(c=!0,window.clearTimeout(u),h.destroy(),l(d))})}).catch(a=>{throw new Error(Ms(a))});this.peer=i;const s=`skygun4-${t}`,o=i.connect(s,{reliable:!0,serialization:"json"});await new Promise((a,l)=>{let c=!1;const h=window.setTimeout(()=>{c||(c=!0,l(new Error("Комната не ответила. Проверьте код и интернет.")))},11e3),u=d=>{c||(c=!0,window.clearTimeout(h),l(new Error(Ms(d))))};o.on("open",()=>{c||(c=!0,window.clearTimeout(h),a())}),i.once("error",u)}).catch(a=>{throw i.destroy(),this.peer=null,a}),this.role="client",this.hostConn=o,o.on("data",a=>this.routeFromHost(a)),o.on("close",()=>this.failClosed("Соединение с хостом потеряно.")),o.on("error",()=>this.failClosed("Ошибка соединения с хостом.")),i.on("error",a=>this.failClosed(Ms(a))),e.onClientOpen(s)}routeFromPeer(t,e){const n=e;if(!(!n||typeof n!="object"||typeof n.t!="string")){if(n.t==="pong"){this.callbacks?.onPing(t,Math.max(1,Math.round(performance.now()-n.ts)));return}if(n.t==="ping"){this.sendToPeer(t,{t:"pong",ts:n.ts});return}this.callbacks?.onMessage(t,n)}}routeFromHost(t){const e=t;if(!(!e||typeof e!="object"||typeof e.t!="string")){if(e.t==="ping"){this.hostConn?.open&&this.hostConn.send({t:"pong",ts:e.ts});return}if(e.t==="pong"){this.callbacks?.onPing(this.hostConn?.peer??"host",Math.max(1,Math.round(performance.now()-e.ts)));return}if(e.t==="roomClosed"){this.failClosed(e.reason||"Хост закрыл комнату.");return}this.callbacks?.onMessage(this.hostConn?.peer??"host",e)}}sendToHost(t){this.role==="client"&&this.hostConn?.open&&this.hostConn.send(t)}sendToPeer(t,e){if(this.role!=="host")return;const n=this.conns.get(t);n?.open&&n.send(e)}broadcast(t,e){if(this.role==="host")for(const[n,i]of this.conns)n!==e&&i.open&&i.send(t)}failClosed(t){this.closedNotified||(this.closedNotified=!0,this.shutdown(),this.callbacks?.onClosed(t))}async shutdown(){this.pingTimer!==null&&(window.clearInterval(this.pingTimer),this.pingTimer=null);for(const e of this.conns.values())try{e.close()}catch{}if(this.conns.clear(),this.hostConn){try{this.hostConn.close()}catch{}this.hostConn=null}const t=this.peer;if(this.peer=null,this.role="none",t&&!t.destroyed)try{t.destroy()}catch{}this.callbacks=null}close(t=!0,e="Хост закрыл комнату."){this.closedNotified=!0,t&&this.role==="host"&&this.broadcast({t:"roomClosed",reason:e}),this.shutdown()}}const Co=new $n,Po=new ka,Cc=.28;function Pc(r,t,e,n,i){Co.min.copy(e),Co.max.copy(n),Po.origin.copy(r),Po.direction.copy(t);const s=Po.intersectBox(Co,new P);if(!s)return null;const o=s.distanceTo(r);return o<.001||o>i?null:o}function Lo(r,t,e,n,i,s){let o=e,a=!1;for(const l of n){const c=Pc(r,t,new P(l.minX,l.minY,l.minZ),new P(l.maxX,l.maxY,l.maxZ),o);c!==null&&c<o&&(o=c,a=!0)}for(const l of i){if(l.id===s)continue;const c=Pc(r,t,new P(l.x-l.w/2,l.y-.48,l.z-l.d/2),new P(l.x+l.w/2,l.y,l.z+l.d/2),o);c!==null&&c<o&&(o=c,a=!0)}return a?{dist:o,point:r.clone().addScaledVector(t,o)}:null}class Uv{constructor(t){this.scene=t,this.group.name="SkyGunArena",t.add(this.group),t.background=new Xt(8829157),t.fog=new Oa(12112872,58,235),this.hemi=new uf(12376319,4411754,1.45),this.group.add(this.hemi),this.sun=new Xl(16769716,3.2),this.sun.position.set(-34,52,28),this.sun.target.position.set(0,8,0),this.sun.castShadow=$a,this.sun.shadow.mapSize.set(Mc,Mc),this.sun.shadow.camera.left=-49,this.sun.shadow.camera.right=49,this.sun.shadow.camera.top=49,this.sun.shadow.camera.bottom=-49,this.sun.shadow.camera.near=1,this.sun.shadow.camera.far=130,this.sun.shadow.bias=-35e-5,this.group.add(this.sun,this.sun.target);const e=new Xl(7380479,.62);e.position.set(28,18,-32),this.group.add(e),this.ventMat=new ee({color:8819354,roughness:.58,metalness:.55}),this.metalMat=new ee({color:6517371,roughness:.38,metalness:.82}),this.darkMetalMat=new ee({color:2239283,roughness:.45,metalness:.72}),this.pipeMat=new ee({color:8217165,roughness:.5,metalness:.58}),this.trimMat=new ee({color:10660010,roughness:.86,metalness:.05}),this.propMat=new ee({color:6845821,roughness:.74,metalness:.22}),this.parapetMats={dark:new ee({map:Ro("dark",2,1),roughness:.9,metalness:.06}),roof:new ee({map:Ro("roof",2,1),roughness:.9,metalness:.06})},this.parapetCapMat=new ee({color:11581113,roughness:.72,metalness:.16}),this.stripeMats={blue:new ee({color:2854885,roughness:.62,metalness:.3}),red:new ee({color:14367547,roughness:.62,metalness:.3}),gold:new ee({color:13739594,roughness:.62,metalness:.3})},this.tankMat=new ee({color:7108992,roughness:.46,metalness:.64}),this.dishMat=new ee({color:12897488,roughness:.42,metalness:.5,side:ln}),this.towerCapMats=[new ee({color:7104352,roughness:.84,metalness:.08}),new ee({color:5465461,roughness:.84,metalness:.08})],this.beaconRedMat=new ee({color:16731446,emissive:16724251,emissiveIntensity:2.3,roughness:.3}),this.beaconCyanMat=new ee({color:5818367,emissive:2138088,emissiveIntensity:2.3,roughness:.3}),this.baseSurfaces=Fs.map(n=>({id:n.id,x:n.x,y:n.y,z:n.z,w:n.w,d:n.d,dynamic:!1})),this.buildSky(),this.buildClouds();for(const n of Fs)this.buildRoof(n);this.buildSkyline(),this.buildCrates(),this.rebuildSurfaces(),this.batchStatic()}group=new re;crates=new Map;blocks=new Map;colliders=[];sun;hemi;baseSurfaces;blockSurfaces=new Map;cloudGroup=new re;beaconSprites=[];roofMats=new Map;facadeMats=new Map;ventMat;metalMat;darkMetalMat;pipeMat;trimMat;propMat;crateBoxGeo=new pe(1,1,1);surfacesCache=[];parapetMats;parapetCapMat;stripeMats;tankMat;dishMat;towerCapMats;beaconRedMat;beaconCyanMat;get surfaces(){return this.surfacesCache}rebuildSurfaces(){this.surfacesCache.length=0;for(const t of this.baseSurfaces)this.surfacesCache.push(t);for(const t of this.blockSurfaces.values())this.surfacesCache.push(t)}batchStatic(){const t=new Set([this.cloudGroup]);for(const s of this.crates.values())t.add(s.group);const e=s=>{let o=s;for(;o&&o!==this.group;){if(t.has(o))return!0;o=o.parent}return!1};this.group.updateMatrixWorld(!0);const n=new Zt().copy(this.group.matrixWorld).invert(),i=new Map;this.group.traverse(s=>{if(!s.isMesh||s.isInstancedMesh)return;const o=s;if(o.renderOrder!==0||e(o))return;const a=Array.isArray(o.material)?null:o.material;if(!a||a.transparent||a.depthWrite===!1)return;const l=new Zt().multiplyMatrices(n,o.matrixWorld),c=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();c.applyMatrix4(l);for(const u of Object.keys(c.attributes))u!=="position"&&u!=="normal"&&u!=="uv"&&c.deleteAttribute(u);if(!c.getAttribute("uv")){const u=c.getAttribute("position").count;c.setAttribute("uv",new Re(new Float32Array(u*2),2))}let h=i.get(a);h||(h={geometries:[],meshes:[],cast:!1,receive:!1},i.set(a,h)),h.geometries.push(c),h.meshes.push(o),h.cast=h.cast||o.castShadow,h.receive=h.receive||o.receiveShadow});for(const[s,o]of i){const a=o.geometries.length===1?o.geometries[0]:qa(o.geometries,!1);if(!a)continue;for(const c of o.geometries)c!==a&&c.dispose();for(const c of o.meshes)c.parent?.remove(c);const l=new Tt(a,s);l.castShadow=o.cast,l.receiveShadow=o.receive,l.matrixAutoUpdate=!1,l.name=`StaticBatch_${s.name||s.type}`,this.group.add(l)}}buildSky(){const t=new ui(260,36,22),e=t.attributes.position,n=[],i=new Xt(1990574),s=new Xt(8238821),o=new Xt(16762766),a=new Xt(14411759);for(let f=0;f<e.count;f+=1){const g=e.getY(f)/260,v=new Xt;g>.1?v.copy(s).lerp(i,Gr.smoothstep(g,.1,.85)):g>-.08?v.copy(o).lerp(s,Gr.smoothstep(g,-.08,.1)):v.copy(a).lerp(o,Gr.smoothstep(g,-.35,-.08)),n.push(v.r,v.g,v.b)}t.setAttribute("color",new ve(n,3));const l=new Wn({vertexColors:!0,side:ke,fog:!1,depthWrite:!1}),c=new Tt(t,l);c.renderOrder=-20,this.group.add(c);const h=new P(-.52,.26,-.81).normalize(),u=new Cn(new Rn({map:Hn(),color:16770736,transparent:!0,opacity:.95,depthWrite:!1,depthTest:!1,blending:dn,fog:!1}));u.position.copy(h.multiplyScalar(205)),u.scale.set(78,78,1),u.renderOrder=-15,this.group.add(u);const d=new Tt(new qn(600,600),new Wn({color:14543345,fog:!0,transparent:!0,opacity:.96}));d.rotation.x=-Math.PI/2,d.position.y=-15.5,this.group.add(d)}buildClouds(){this.group.add(this.cloudGroup);const t=new Wa(1,lv),e=new ee({color:15857403,roughness:1,metalness:0,transparent:!0,opacity:.94}),n=[],i=[{radius:24,count:10,y:-9.5,size:5.4},{radius:45,count:16,y:-9.8,size:8.5},{radius:76,count:22,y:-10.2,size:12.5},{radius:112,count:24,y:-10.8,size:17}];for(const l of i){const c=Math.max(4,Math.round(l.count*av));for(let h=0;h<c;h+=1){const u=h/c*Math.PI*2+l.radius*.07,d=l.radius+Math.sin(h*3.7)*5,f=Math.cos(u)*d,g=Math.sin(u)*d*.78,v=l.y+Math.sin(h*2.1)*1.3,m=l.size*(.72+h*17%10/22);n.push([f,v,g,m,m*.42,m]),n.push([f+m*.72,v+.4,g+m*.25,m*.68,m*.37,m*.7])}}const s=new Td(t,e,n.length),o=new xe;n.forEach(([l,c,h,u,d,f],g)=>{o.position.set(l,c,h),o.scale.set(u,d,f),o.rotation.set(0,g*.73,0),o.updateMatrix(),s.setMatrixAt(g,o.matrix)}),s.instanceMatrix.needsUpdate=!0,s.receiveShadow=!1,s.frustumCulled=!1,this.cloudGroup.add(s);const a=He==="low"?4:8;for(let l=0;l<a;l+=1){const c=new Cn(new Rn({map:Ih(),color:16777215,transparent:!0,opacity:.36,depthWrite:!1,fog:!0})),h=l/a*Math.PI*2;c.position.set(Math.cos(h)*52,-6.8+l%2,Math.sin(h)*42),c.scale.set(38,18,1),this.cloudGroup.add(c)}}roofMaterial(t,e,n){const i=Math.max(2,Math.round(e/5)),s=Math.max(2,Math.round(n/5)),o=`${t}-${i}-${s}`,a=this.roofMats.get(o);if(a)return a;const l=new ee({map:Ro(t,i,s),roughness:.93,metalness:.05});return this.roofMats.set(o,l),l}facadeMaterial(t){const e=this.facadeMats.get(t);if(e)return e;const n=hv(t),i=new ee({map:n,roughness:.74,metalness:.14,emissive:2503488,emissiveMap:n,emissiveIntensity:.3});return this.facadeMats.set(t,i),i}addBoxProp(t,e,n,i,s,o,a,l="prop",c="box"){const h=new Tt(this.crateBoxGeo,a);return h.scale.set(i,s,o),h.position.set(t.x+e,t.y+s/2,t.z+n),h.castShadow=!0,h.receiveShadow=!0,this.group.add(h),this.colliders.push({id:`${t.id}-${c}-${this.colliders.length}`,minX:t.x+e-i/2,maxX:t.x+e+i/2,minY:t.y,maxY:t.y+s,minZ:t.z+n-o/2,maxZ:t.z+n+o/2,kind:l}),h}buildRoof(t){const e=t.id==="center"?"light":t.id==="left"?"dark":t.id==="right"?"warm":t.id==="north"?"dark":"roof",n=this.roofMaterial(e,t.w,t.d),i=new Tt(new pe(t.w+.45,.48,t.d+.45),n);i.position.set(t.x,t.y-.24,t.z),i.castShadow=!0,i.receiveShadow=!0,i.name=`Roof_${t.id}`,this.group.add(i);const s=this.facadeMaterial(t.facade),o=new Tt(new pe(t.w-.8,t.buildingDepth,t.d-.8),s);o.position.set(t.x,t.y-.48-t.buildingDepth/2,t.z),o.castShadow=!0,o.receiveShadow=!0,this.group.add(o);const a=new Tt(new pe(t.w+.16,.34,t.d+.16),this.trimMat);a.position.set(t.x,t.y-.62,t.z),a.castShadow=!0,this.group.add(a);const l=a.clone();l.position.y=t.y-4.2,this.group.add(l);const c=new Tt(new pe(t.w-.76,.24,t.d-.76),t.id==="left"?this.stripeMats.blue:t.id==="right"?this.stripeMats.red:this.stripeMats.gold);c.position.set(t.x,t.y-1.05,t.z),this.group.add(c),this.buildParapets(t,e),this.buildDecor(t)}buildParapets(t,e){const n=this.parapetMats[e==="dark"?"dark":"roof"],i=this.parapetCapMat,s=.95,o=.38,a=4.5,l={west:t.id==="right"||t.id==="center",east:t.id==="left"||t.id==="center",north:t.id==="south"||t.id==="center",south:t.id==="north"||t.id==="center"},c=(d,f,g,v,m)=>{if(v<=.05||m<=.05)return;const p=new Tt(new pe(v,s,m),n);p.position.set(f,t.y+s/2,g),p.castShadow=!0,p.receiveShadow=!0,this.group.add(p);const b=new Tt(new pe(v+.08,.085,m+.08),i);b.position.set(f,t.y+s+.04,g),b.castShadow=!0,this.group.add(b),this.colliders.push({id:`${t.id}-parapet-${d}`,minX:f-v/2,maxX:f+v/2,minY:t.y,maxY:t.y+s+.08,minZ:g-m/2,maxZ:g+m/2,kind:"parapet"})},h=(d,f,g)=>{if(!g)c(d,f,t.z,o,t.d);else{const v=(t.d-a)/2;c(`${d}-n`,f,t.z-a/2-v/2,o,v),c(`${d}-s`,f,t.z+a/2+v/2,o,v)}},u=(d,f,g)=>{if(!g)c(d,t.x,f,t.w,o);else{const v=(t.w-a)/2;c(`${d}-w`,t.x-a/2-v/2,f,v,o),c(`${d}-e`,t.x+a/2+v/2,f,v,o)}};h("west",t.x-t.w/2+o/2,l.west),h("east",t.x+t.w/2-o/2,l.east),u("north",t.z-t.d/2+o/2,l.north),u("south",t.z+t.d/2-o/2,l.south)}addVent(t,e,n,i,s,o){this.addBoxProp(t,e,n,i,s,o,this.ventMat,"prop","vent");const a=new Tt(new Xe(Math.min(i,o)*.34,Math.min(i,o)*.34,.09,20),this.darkMetalMat);a.position.set(t.x+e,t.y+s+.055,t.z+n),a.castShadow=!0,this.group.add(a);const l=new Tt(new Xe(.11,.11,.11,12),this.metalMat);l.position.copy(a.position),l.position.y+=.03,this.group.add(l);for(let c=0;c<4;c+=1){const h=new Tt(new pe(i+.025,.045,.07),this.darkMetalMat);h.position.set(t.x+e-i/2+i/4*(c+.5),t.y+s/2,t.z+n-o/2-.02),this.group.add(h);const u=h.clone();u.rotation.y=Math.PI/2,u.position.set(t.x+e-i/2-.02,t.y+s/2,t.z+n-o/2+o/4*(c+.5)),this.group.add(u)}for(const c of[-1,1])for(const h of[-1,1]){const u=new Tt(new pe(.16,.08,.16),this.darkMetalMat);u.position.set(t.x+e+c*(i/2-.1),t.y+.04,t.z+n+h*(o/2-.1)),this.group.add(u)}}addHut(t,e,n,i,s,o,a){this.addBoxProp(t,e,n,i,s,o,this.propMat,"prop","hut");const l=new Tt(new pe(i+.24,.16,o+.24),this.darkMetalMat);l.position.set(t.x+e,t.y+s+.08,t.z+n),l.castShadow=!0,l.receiveShadow=!0,this.group.add(l);const c=new Tt(new pe(Math.min(1,i*.58),Math.min(2.02,s*.82),.08),this.darkMetalMat);c.position.set(t.x+e,t.y+Math.min(2.02,s*.82)/2,t.z+n-o/2-.045),this.group.add(c);const h=new Tt(new pe(.06,.16,.08),this.metalMat);if(h.position.set(t.x+e+Math.min(.36,i*.23),t.y+s*.48,t.z+n-o/2-.095),this.group.add(h),a){const u=new Tt(new qn(.72,.22),new Wn({map:Ta(a,a==="R-R")}));u.position.set(t.x+e,t.y+s*.72,t.z+n-o/2-.092),u.rotation.y=Math.PI,this.group.add(u)}}addAntenna(t,e,n,i,s=!0){const o=t.x+e,a=t.z+n,l=new Tt(new pe(.5,.26,.5),this.darkMetalMat);l.position.set(o,t.y+.13,a),l.castShadow=!0,this.group.add(l);const c=new Tt(new Xe(.055,.085,i,10),this.metalMat);c.position.set(o,t.y+.26+i/2,a),c.castShadow=!0,this.group.add(c);for(let d=0;d<3;d+=1){const f=new Tt(new pe(.08,.065,1.5-d*.35),this.darkMetalMat);f.position.set(o,t.y+.7+d*(i*.24),a),this.group.add(f);const g=f.clone();g.rotation.y=Math.PI/2,g.scale.z=.72,this.group.add(g)}const h=new Tt(new ui(.09,12,8),s?this.beaconRedMat:this.beaconCyanMat);h.position.set(o,t.y+.3+i,a),this.group.add(h);const u=new Cn(new Rn({map:Hn(),color:s?16731190:5490687,transparent:!0,opacity:.7,depthWrite:!1,blending:dn}));u.position.copy(h.position),u.scale.set(.85,.85,1),this.group.add(u),this.beaconSprites.push({sprite:u,phase:this.beaconSprites.length*1.73,baseY:u.position.y}),this.colliders.push({id:`${t.id}-antenna-base`,minX:o-.25,maxX:o+.25,minY:t.y,maxY:t.y+.4,minZ:a-.25,maxZ:a+.25,kind:"prop"})}addPipe(t,e,n,i,s,o=.34){const a=t.x+e,l=t.z+n,c=new Tt(new Xe(.13,.13,i,12),this.pipeMat);c.rotation.set(s==="z"?Math.PI/2:0,0,s==="x"?Math.PI/2:0),c.position.set(a,t.y+o,l),c.castShadow=!0,this.group.add(c);const h=Math.max(2,Math.round(i/2.4));for(let d=0;d<h;d+=1){const f=h===1?0:d/(h-1)-.5,g=new Tt(new pe(.34,o,.34),this.darkMetalMat);g.position.set(a+(s==="x"?f*i:0),t.y+o/2,l+(s==="z"?f*i:0)),g.castShadow=!0,this.group.add(g)}const u=new Tt(new ui(.19,12,8),this.metalMat);u.position.set(a+(s==="x"?i/2:0),t.y+o,l+(s==="z"?i/2:0)),this.group.add(u)}addTank(t,e,n,i,s){const o=t.x+e,a=t.z+n,l=this.tankMat,c=new Tt(new Xe(i,i,s,18),l);c.position.set(o,t.y+.45+s/2,a),c.castShadow=!0,c.receiveShadow=!0,this.group.add(c);const h=new Tt(new Xe(i*.72,i,.36,18),this.metalMat);h.position.set(o,t.y+.45+s+.18,a),this.group.add(h);for(const u of[-1,1]){const d=new Tt(new pe(.14,.5,i*1.45),this.darkMetalMat);d.position.set(o+u*i*.58,t.y+.25,a),this.group.add(d)}for(const u of[.9,s*.78]){const d=new Tt(new ss(i+.015,.035,6,22),this.darkMetalMat);d.rotation.x=Math.PI/2,d.position.set(o,t.y+.45+u,a),this.group.add(d)}this.colliders.push({id:`${t.id}-tank-${this.colliders.length}`,minX:o-i*.78,maxX:o+i*.78,minY:t.y,maxY:t.y+.5+s,minZ:a-i*.78,maxZ:a+i*.78,kind:"prop"})}addDish(t,e,n){const i=t.x+e,s=t.z+n,o=new Tt(new Xe(.06,.09,1.3,10),this.metalMat);o.position.set(i,t.y+.65,s),o.castShadow=!0,this.group.add(o);const a=new Tt(new ui(.72,18,10,0,Math.PI*2,0,Math.PI*.42),this.dishMat);a.position.set(i,t.y+1.25,s),a.rotation.set(-1.05,.2,-.35),a.castShadow=!0,this.group.add(a);const l=new Tt(new Xe(.025,.025,.78,8),this.darkMetalMat);l.position.set(i-.1,t.y+1.54,s-.04),l.rotation.set(.2,0,-.35),this.group.add(l),this.colliders.push({id:`${t.id}-dish`,minX:i-.46,maxX:i+.46,minY:t.y,maxY:t.y+1.9,minZ:s-.46,maxZ:s+.46,kind:"prop"})}buildDecor(t){t.id==="left"?(this.addHut(t,3.2,4.1,1.7,1.9,2.6,"SOBR"),this.addVent(t,2.9,-3.8,1.75,1.12,1.8),this.addVent(t,2.9,2.5,1.05,.7,1.1),this.addPipe(t,-5.25,0,8.2,"z"),this.addAntenna(t,-5.1,-6.15,4.2)):t.id==="right"?(this.addHut(t,-3.2,4.1,1.7,1.9,2.6,"R-R"),this.addVent(t,-2.9,-3.8,1.75,1.12,1.8),this.addVent(t,-2.9,2.4,1.05,.7,1.1),this.addPipe(t,5.25,0,8.2,"z"),this.addAntenna(t,5.1,6.15,4.2)):t.id==="center"?(this.addHut(t,6.3,4.75,3.2,2.7,3),this.addHut(t,-6.3,-4.55,2.7,2.35,2.8),this.addVent(t,2.9,4.15,1.55,1.1,1.7),this.addVent(t,-2.9,-4.15,1.55,1.1,1.7),this.addVent(t,2.9,-9.1,1.25,.9,1.35),this.addVent(t,-2.9,9.1,1.25,.9,1.35),this.addAntenna(t,8.65,10.65,5.4),this.addAntenna(t,-8.65,-10.65,4.7,!1),this.addPipe(t,0,-10.95,5.2,"x",.26),this.addPipe(t,0,10.95,5.2,"x",.26)):t.id==="north"?(this.addHut(t,-5.35,-4.45,1.5,1.95,1.35),this.addVent(t,2.75,3.55,1.35,1,1.45),this.addVent(t,-2.75,-.2,1.15,.8,1.25),this.addTank(t,-2.65,-4.45,.92,1.8),this.addAntenna(t,5.65,-5,3.9),this.addPipe(t,5.55,.8,2.6,"z",.28)):(this.addHut(t,5.3,4.35,1.5,1.85,1.4),this.addVent(t,-2.75,-3.5,1.35,1,1.45),this.addVent(t,2.75,-.65,1.15,.8,1.25),this.addTank(t,-2.65,4.3,.92,1.8),this.addDish(t,5.7,-3.9),this.addAntenna(t,-5.65,-4.7,4.4,!1))}buildSkyline(){const t=["glass","brick","panel","dark","sand"],e=new Map;for(let n=0;n<16;n+=1){const i=n/16*Math.PI*2+.19,s=68+n%4*13+Math.sin(n*2.4)*7,o=9+n%3*4,a=9+(n+1)%3*4,l=24+n%5*5,c=2.5+n*7%5-1.2,h=t[n%t.length]??"panel";let u=e.get(h);u||(u=this.facadeMaterial(h),e.set(h,u));const d=new Tt(new pe(o,l,a),u);d.position.set(Math.cos(i)*s,c-l/2,Math.sin(i)*s),d.rotation.y=i*.31,this.group.add(d);const f=new Tt(new pe(o+.5,.45,a+.5),this.towerCapMats[n%2]);f.position.set(d.position.x,c+.2,d.position.z),f.rotation.y=d.rotation.y,this.group.add(f);const g=new Tt(new Xe(.06,.11,5+n%4*2,8),this.darkMetalMat);g.position.set(d.position.x+1.6,c+3.5+n%4,d.position.z),this.group.add(g)}}buildCrates(){for(const t of tv){const e=bv(t.tier);e.position.set(t.x,t.y,t.z),e.rotation.y=t.rotY,e.scale.setScalar(.92),e.name=`Crate_${t.id}`,this.group.add(e),this.crates.set(t.id,{def:t,group:e,opened:!1,openedBy:"",lid:0});const n=e.userData.beacon;this.beaconSprites.push({sprite:n,phase:1+this.crates.size*.91,baseY:n.position.y}),this.colliders.push({id:`crate-${t.id}`,minX:t.x-.74,maxX:t.x+.74,minY:t.y,maxY:t.y+.98,minZ:t.z-.57,maxZ:t.z+.57,kind:"crate"})}}addBlock(t){if(this.blocks.has(t.id))return;const e=Sv();e.position.set(t.x,t.y,t.z),e.rotation.y=t.rotY,e.name=`Deck_${t.id}`,this.group.add(e);const n=Math.abs(Math.cos(t.rotY)),i=Math.abs(Math.sin(t.rotY)),s=1.5*(n+i)+Cc,o=1.5*(i+n)+Cc;this.blockSurfaces.set(t.id,{id:t.id,x:t.x,y:t.y,z:t.z,w:s*2,d:o*2,dynamic:!0}),this.blocks.set(t.id,{block:t,group:e}),this.rebuildSurfaces()}clearBlocks(){for(const t of this.blocks.values())this.group.remove(t.group);this.blocks.clear(),this.blockSurfaces.clear(),this.rebuildSurfaces()}removeBlock(t){const e=this.blocks.get(t);e&&(this.group.remove(e.group),this.blocks.delete(t),this.blockSurfaces.delete(t),this.rebuildSurfaces())}setCrateState(t,e,n=""){const i=this.crates.get(t);if(!i)return;i.opened=e,i.openedBy=e?n:"";const s=i.group.userData.beacon;s&&(s.visible=!e)}resetDynamic(){this.clearBlocks();for(const t of this.crates.keys())this.setCrateState(t,!1)}update(t,e){this.cloudGroup.position.x=Math.sin(e*.025)*2.2;const n=1-Math.exp(-t*9);for(const i of this.crates.values()){const s=i.opened?1:0;i.lid+=(s-i.lid)*n;const o=i.group.userData.lid;o&&(o.rotation.x=-i.lid*1.34)}for(const i of this.beaconSprites){if(!i.sprite.visible)continue;const s=.5+.5*Math.sin(e*3.1+i.phase);i.sprite.position.y=i.baseY+Math.sin(e*2.2+i.phase)*.1;const o=i.sprite.material;o.opacity=.42+s*.42;const a=.85+s*.25;i.sprite.scale.set(a,a,1)}}getFireRadiusAt(t,e,n,i){for(const s of n){if(s.endsAt<=i)continue;const o=t-s.x,a=e-s.z;if(o*o+a*a<=s.radius*s.radius)return!0}return!1}dispose(){this.scene.remove(this.group)}}const yr=300*1e3,Io=72,Nv=.34,Fv=.54,Lc=18.5,kv=6.75,xr=1.66,Ic=1.04,Hi=40,Do={SOBR:["Сокол","Барс","Штурм","Вектор","Клинок","Штурман","Гром","Тайфун"],RR:["Рокот","Искра","Циклон","Фантом","Кир","Скайлер","Шум","Койот"]},Mr=["Гром","Сокол","Вектор","Феникс","Импульс","Коршун","Шторм","Тайфун","Буран"];function Ut(r,t,e){return Math.max(t,Math.min(e,r))}function Oh(r,t){let e=(t-r)%(Math.PI*2);return e>Math.PI&&(e-=Math.PI*2),e<-Math.PI&&(e+=Math.PI*2),e}function Ss(r,t,e){return r+Oh(r,t)*e}function Ov(r,t,e,n,i,s,o,a,l){let c=0,h=l;const u=[[r.x,t.x,e,s],[r.y,t.y,n,o],[r.z,t.z,i,a]];for(const[d,f,g,v]of u)if(Math.abs(f)<1e-6){if(d<g||d>v)return null}else{let m=(g-d)/f,p=(v-d)/f;if(m>p){const b=m;m=p,p=b}if(c=Math.max(c,m),h=Math.min(h,p),c>h)return null}return c>.05&&c<l?c:null}const Dc={left:"left-hub",right:"right-hub",center:"center-hub",north:"north-hub",south:"south-hub"};function On(r){return{...r}}function Gi(r){return typeof r=="string"&&r in se}function Bv(r){return r==="grenade"||r==="blocks"||Gi(r)}function Uo(r){return r==="rgd5"||r==="zarya3"||r==="dm11"||r==="molotov"}function zv(r){return r==="primary"||r==="pistol"||r==="knife"||r==="grenade"||r==="blocks"}function Uc(r){return typeof r=="string"&&/^[a-z0-9_-]{1,20}$/i.test(r)?r:"standard"}function Hv(r){const t=Math.max(0,Math.ceil(r/1e3)),e=Math.floor(t/60),n=t%60;return`${String(e).padStart(2,"0")}:${String(n).padStart(2,"0")}`}function Vv(){const r=new Map,t=new Map,e=(i,s,o,a,l=null)=>{r.set(i,{id:i,x:s,y:o,z:a,platform:l})},n=(i,s,o)=>{t.has(i)||t.set(i,[]),t.has(s)||t.set(s,[]),t.get(i).push({to:s,block:o}),t.get(s).push({to:i,block:o})};e("left-hub",-27,9,0,"left"),e("left-door",-21.6,9,0,"left"),e("center-west",-9.3,9.5,0,"center"),e("center-hub",0,9.5,0,"center"),e("center-east",9.3,9.5,0,"center"),e("center-north",0,9.5,-10.6,"center"),e("center-south",0,9.5,10.6,"center"),e("right-door",21.6,9,0,"right"),e("right-hub",27,9,0,"right"),e("north-door",0,9,-18.8,"north"),e("north-hub",0,9,-22.4,"north"),e("south-door",0,9.7,18.8,"south"),e("south-hub",0,9.7,22.6,"south"),n("left-hub","left-door"),n("right-door","right-hub"),n("center-west","center-hub"),n("center-hub","center-east"),n("center-hub","center-north"),n("center-hub","center-south");for(const i of Ea){const s=i.points,o=s.map((u,d)=>`deck-${i.id}-${d}`);s.forEach((u,d)=>e(o[d],u.x,u.y,u.z));for(let u=1;u<o.length;u+=1)n(o[u-1],o[u],`bridge-${i.id}-${u}`);const a=o[0],l=o[o.length-1],c=`bridge-${i.id}-0`,h=`bridge-${i.id}-${o.length-1}`;i.id==="left-center"?(n("left-door",a,c),n("center-west",l,h)):i.id==="right-center"?(n("right-door",a,c),n("center-east",l,h)):i.id==="north-center"?(n("center-north",a,c),n("north-door",l,h)):(n("center-south",a,c),n("south-door",l,h))}return{nodes:r,edges:t}}const bs=Vv(),Nc={l1:[[-27,4.6],[-29,4.7]],l2:[[-27,-4.6],[-29,-4.7]],r1:[[27,-4.6],[29,-4.7]],r2:[[27,4.6],[29,4.7]],c1:[[0,-7.9],[-5.4,-7.8]],c2:[[0,7.9],[5.4,7.8]],c3:[[0,-7.9],[5.3,-7.8]],c4:[[0,7.6],[-5.3,7.5]],n1:[[0,-25],[3.5,-25]],n2:[[0,-21],[-3.5,-21.2]],s1:[[0,25],[-3.5,25]],s2:[[0,21],[3.5,21]]};function ii(r){r.traverse(t=>{const e=t;if(!e.isMesh&&!(t instanceof Cn)&&!(t instanceof fh))return;e.geometry&&e.geometry.dispose();const n=e.material,i=Array.isArray(n)?n:n?[n]:[];for(const s of i)s.dispose()})}class Gv{ui;arena;audio;net;scene;camera;viewRoot;viewWeapon;viewModel=null;muzzleFlash=null;screen="menu";matchKind="bots";roomCode="";hostId="local";localId="local";joinName="";serverOffset=0;welcomeTimer=null;team="SOBR";primaryByTeam={SOBR:"akr12",RR:"ak47"};skins={akr12:"standard",sv98:"standard",ak47:"standard",mosin:"standard",kerambit:"standard",kitchen:"standard"};soundEnabled=!0;fighters=new Map;scores={SOBR:0,RR:0};matchRemainingMs=yr;winner=null;overtimeUsed=!1;lastSnapshotSent=0;lastStateSent=0;stateSeq=0;fires=new Map;zoneVisuals=new Map;zoneTickAt=new Map;grenades=new Map;effects=[];localInventory=null;slot="primary";localYaw=0;localPitch=0;localBodyYaw=0;localBodyTarget=0;recoilPitch=0;crouchAmount=0;crouchToggle=!1;grounded=!0;jumpRequested=!1;keys=new Set;joyX=0;joyForward=0;firingHeld=!1;aimRequested=!1;nextFireAt=0;reloading=!1;reloadStart=0;reloadEnd=0;reloadWeaponId=null;inspectStart=0;inspectUntil=0;localFlashUntil=0;openCandidateId=null;nextBlockAt=0;nextOpenRequestAt=0;lastFallDeathAt=0;lastHudAt=0;viewKey="";viewBasePos=new P;viewBaseRot=new ze;viewAdsPos=new P;viewAdsRot=new ze;adsBlend=0;viewKick=0;switchKick=0;muzzleLife=0;bobPhase=0;bloom=0;localPing=0;respawnTitle="Вы ликвидированы";roomBusy=!1;grenadeSeq=0;nextScoreAt=0;nextPingAt=0;onKeyDown=t=>{if(this.screen!=="playing")return;const e=t.target;if(e&&(e.tagName==="INPUT"||e.tagName==="TEXTAREA"))return;const n=t.key.toLowerCase();if(n==="tab"){t.preventDefault(),this.handleScoreToggle(!this.ui.isScoreOpen);return}if(n==="escape"){this.ui.isScoreOpen&&this.handleScoreToggle(!1);return}if(!this.ui.isScoreOpen&&(this.keys.add(n),!t.repeat)){if(n===" ")t.preventDefault(),this.jumpRequested=!0;else if(n==="c"||n==="control")this.toggleCrouch();else if(n==="r")this.startReload(performance.now());else if(n==="q")this.startInspect(performance.now());else if(n==="e")this.tryOpenNearestCrate();else if(n==="f")this.handleAimAction();else if(n==="1"||n==="2"||n==="3"||n==="4"||n==="5"){const i=["primary","pistol","knife","grenade","blocks"];this.selectSlot(i[Number(n)-1],performance.now())}}};onKeyUp=t=>{this.keys.delete(t.key.toLowerCase())};onWindowBlur=()=>{this.keys.clear(),this.firingHeld=!1,this.joyX=0,this.joyForward=0};onContextMenu=t=>{this.screen==="playing"&&t.preventDefault()};tmpA=new P;tmpB=new P;constructor(t,e,n){this.scene=e,this.camera=n,this.camera.rotation.order="YXZ",this.camera.near=.06,this.camera.far=420,e.add(this.camera),this.loadPreferences(),this.arena=new Uv(e),this.audio=new Pv,this.audio.setEnabled(this.soundEnabled),this.net=new Dv;const i={onSelectTeam:s=>this.selectTeam(s),onSelectPrimary:(s,o)=>this.selectPrimary(s,o),onBots:()=>this.startBotsMatch(),onCreateRoom:()=>{this.startHostedRoom()},onJoinRoom:s=>{this.startJoinedRoom(s)},onSelectSkin:(s,o)=>this.selectSkin(s,o),onSlot:s=>this.selectSlot(s,performance.now()),onFireDown:()=>this.handleFireDown(),onFireUp:()=>{this.firingHeld=!1},onAim:()=>this.handleAimAction(),onJump:()=>{this.jumpRequested=!0},onCrouch:()=>this.toggleCrouch(),onReload:()=>this.startReload(performance.now()),onInspect:()=>this.startInspect(performance.now()),onOpenCrate:()=>this.tryOpenNearestCrate(),onJoystick:(s,o)=>{this.joyX=s,this.joyForward=o},onLook:(s,o)=>this.applyLook(s,o),onScoreToggle:s=>this.handleScoreToggle(s),onLeave:()=>this.leaveToMenu("left"),onRematch:()=>this.rematch(),onSoundToggle:()=>this.toggleSound()};this.ui=new Cv(t,i),this.ui.setLoadout(this.team,this.primaryByTeam,this.skins,this.soundEnabled),this.ui.setScreen("menu"),this.ui.setRoomBadge(null,"bots"),this.ui.setMenuStatus("Выберите команду и оружие. В онлайне свободные места занимают боты."),this.viewRoot=new re,this.viewRoot.name="FirstPersonView",this.camera.add(this.viewRoot),this.viewWeapon=new re,this.viewWeapon.name="ViewWeapon",this.viewRoot.add(this.viewWeapon),this.viewRoot.visible=!1,this.bindWindowEvents(),this.rebuildViewModel(!0),this.camera.fov=48,this.camera.updateProjectionMatrix()}loadPreferences(){try{const t=localStorage.getItem(_c);if(t){const n=JSON.parse(t);for(const i of Ch){const s=n[i];typeof s=="string"&&Cr[i].some(o=>o.id===s)&&(this.skins[i]=s)}}const e=localStorage.getItem(yc);if(e){const n=JSON.parse(e);(n.team==="SOBR"||n.team==="RR")&&(this.team=n.team);for(const i of["SOBR","RR"]){const s=n.primaryByTeam?.[i];Gi(s)&&Jt[i].primary.includes(s)&&(this.primaryByTeam[i]=s)}typeof n.sound=="boolean"&&(this.soundEnabled=n.sound)}}catch{}}savePreferences(){try{localStorage.setItem(_c,JSON.stringify(this.skins)),localStorage.setItem(yc,JSON.stringify({team:this.team,primaryByTeam:this.primaryByTeam,sound:this.soundEnabled}))}catch{}}selectTeam(t){this.screen==="menu"&&(this.audio.unlock(),this.audio.ui(),this.team=t,this.ui.setTeam(t),this.savePreferences())}selectPrimary(t,e){this.screen!=="menu"||!Jt[t].primary.includes(e)||(this.audio.unlock(),this.audio.ui(),this.primaryByTeam[t]=e,this.ui.setLoadout(this.team,this.primaryByTeam,this.skins,this.soundEnabled),this.savePreferences())}selectSkin(t,e){if(!Cr[t].some(i=>i.id===e))return;this.audio.unlock(),this.audio.ui(),this.skins[t]=e,this.savePreferences();const n=this.fighters.get(this.localId);n&&(n.pose.skinId=this.currentSkinId(),this.rebuildViewModel(!1))}toggleSound(){this.soundEnabled=!this.soundEnabled,this.audio.unlock(),this.audio.setEnabled(this.soundEnabled),this.ui.setSoundEnabled(this.soundEnabled),this.savePreferences(),this.soundEnabled&&this.audio.ui()}updateMenuCamera(t){const e=t*.045+.35;this.camera.position.set(Math.sin(e)*39,14.2+Math.sin(t*.11)*1.2,Math.cos(e)*35+3),this.camera.lookAt(0,10.2,0),Math.abs(this.camera.fov-48)>.01&&(this.camera.fov=48,this.camera.updateProjectionMatrix()),this.viewRoot.visible=!1}getViewTransform(t,e){const n=(o,a,l)=>new P(o,a,l),i=(o,a,l)=>new ze(o,a,l);if(t==="grenade")return{pos:n(.29,-.22,-.49),rot:i(.15,-.45,.08),scale:1.28,adsPos:n(.29,-.22,-.49),adsRot:i(.15,-.45,.08)};if(t==="blocks")return{pos:n(.24,-.27,-.51),rot:i(.18,.3,.04),scale:.58,adsPos:n(.2,-.25,-.5),adsRot:i(.15,.25,.02)};const s=se[t];return t==="kerambit"?{pos:n(.3,-.24,-.43),rot:i(-.42,.72,.24),scale:1.08,adsPos:n(.3,-.24,-.43),adsRot:i(-.42,.72,.24)}:t==="kitchen"?{pos:n(.26,-.27,-.43),rot:i(-.1,.92,-.32),scale:.98,adsPos:n(.26,-.27,-.43),adsRot:i(-.1,.92,-.32)}:s.kind==="knife"?{pos:n(.31,-.25,-.46),rot:i(.08,.26,.4),scale:1.05,adsPos:n(.31,-.25,-.46),adsRot:i(.08,.26,.4)}:s.kind==="pistol"?{pos:n(.25,-.235,-.46),rot:i(0,.04,-.02),scale:1.04,adsPos:n(0,-.145,-.37),adsRot:i(0,0,0)}:s.kind==="sniper"?{pos:n(.26,-.3,-.33),rot:i(.015,.045,-.018),scale:.6,adsPos:n(0,-.21,-.2),adsRot:i(0,0,0)}:t==="akr12"?{pos:n(.25,-.265,-.45),rot:i(.01,.055,-.025),scale:.7,adsPos:n(0,-.178,-.168),adsRot:i(0,0,0)}:t==="ak47"?{pos:n(.25,-.265,-.45),rot:i(.01,.055,-.025),scale:.7,adsPos:n(0,-.186,-.24),adsRot:i(0,0,0)}:{pos:n(.25,-.265,-.45),rot:i(.01,.055,-.025),scale:.7,adsPos:n(0,-.175,-.36),adsRot:i(0,0,0)}}clearViewWeapon(){for(;this.viewWeapon.children.length>0;){const t=this.viewWeapon.children[0];this.viewWeapon.remove(t),t.traverse(e=>{if(e instanceof Tt){e.geometry.dispose();const n=Array.isArray(e.material)?e.material:[e.material];for(const i of n)i.dispose()}})}this.viewModel=null,this.muzzleFlash=null,this.muzzleLife=0}rebuildViewModel(t=!1){const e=this.localInventory?this.currentHeld():this.primaryByTeam[this.team],n=this.currentSkinId(e),i=this.currentGrenadeId(),s=`${e}|${n}|${i}|${this.team}`;if(!t&&s===this.viewKey&&this.viewModel)return;this.viewKey=s,this.clearViewWeapon();const o=this.getViewTransform(e,this.team);let a;e==="grenade"?a=Aa(i):e==="blocks"?a=Nh():a=Uh(e,n),a.scale.setScalar(o.scale),this.viewWeapon.add(a),this.viewModel=a,this.viewBasePos.copy(o.pos),this.viewBaseRot.copy(o.rot),this.viewAdsPos.copy(o.adsPos),this.viewAdsRot.copy(o.adsRot),this.buildViewHands(e);const l=a.userData.muzzle,c=e!=="grenade"&&e!=="blocks"&&se[e].kind!=="knife";if(l&&c){const h=new Cn(new Rn({map:Hn(),color:16765306,transparent:!0,opacity:0,depthTest:!1,depthWrite:!1,blending:dn}));h.position.copy(l.position),h.scale.set(.75,.75,1),h.visible=!1,h.renderOrder=900,a.add(h),this.muzzleFlash=h}this.viewWeapon.position.copy(this.viewBasePos),this.viewWeapon.rotation.copy(this.viewBaseRot)}buildViewHands(t){const e=this.team==="SOBR",n=new ee({color:e?1857438:6449003,roughness:.9,metalness:.01}),i=new ee({color:e?3960903:3357506,roughness:.82,metalness:e?.03:.4}),s=new ee({color:e?3960903:11109741,roughness:.86,metalness:.01}),o=new ee({color:2896954,roughness:.42,metalness:.68}),a=(u,d,f,g=[0,0,0])=>{const v=new Tt(new pe(u[0],u[1],u[2]),f);return v.position.set(d[0],d[1],d[2]),v.rotation.set(g[0],g[1],g[2]),v.castShadow=!1,v.receiveShadow=!1,this.viewWeapon.add(v),v},l=(u,d=[0,0,0])=>{a([.105,.13,.14],u,s,d),a([.115,.06,.15],[u[0],u[1]+.055,u[2]],i,d),e||a([.12,.035,.11],[u[0],u[1]+.045,u[2]-.015],o,d)},c=(u,d)=>{a([.12,.12,.48],u,n,d),a([.13,.13,.075],[u[0]-Math.sin(d[2])*.02,u[1]+.11,u[2]+.15],i,d)},h=t==="grenade"||t==="blocks"?t:se[t].kind;h==="ar"||h==="sniper"?(l([.245,-.355,-.47],[-.1,.05,-.08]),c([.36,-.52,-.22],[-.48,.05,-.14]),l([.205,-.365,-.76],[-.12,.08,.05]),c([.38,-.52,-.5],[-.66,.08,-.15])):h==="pistol"?(l([.245,-.35,-.45],[-.1,.05,-.06]),c([.36,-.52,-.22],[-.48,.05,-.14]),l([.155,-.41,-.43],[-.1,.3,.45]),c([.27,-.55,-.2],[-.5,.2,-.35])):h==="knife"?(l([.305,-.26,-.42],[-.15,.25,.35]),c([.42,-.45,-.2],[-.48,.1,-.2])):h==="grenade"?(l([.29,-.255,-.46],[-.1,-.2,.1]),c([.4,-.47,-.23],[-.48,-.05,-.2])):(l([.33,-.29,-.49],[-.1,.15,-.05]),c([.45,-.48,-.23],[-.48,.08,-.2]),l([.105,-.24,-.5],[-.05,-.2,.05]),c([0,-.48,-.26],[-.54,-.05,.17]))}onBridgeMode(t){const e=t==="play";this.ui.setEditorVisible(e),!e&&this.screen==="playing"&&(this.keys.clear(),this.firingHeld=!1,this.jumpRequested=!1,this.viewRoot.visible=!1)}dispose(){window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keyup",this.onKeyUp),window.removeEventListener("blur",this.onWindowBlur),window.removeEventListener("contextmenu",this.onContextMenu),this.welcomeTimer!==null&&(window.clearTimeout(this.welcomeTimer),this.welcomeTimer=null),this.net.close(!1),this.clearMatchObjects(),this.arena.dispose(),this.ui.dispose(),this.audio.dispose()}debugState(){const t=this.fighters.get(this.localId),e=this.localInventory,n=e&&t?this.currentHeld():null,i=e&&n&&n!=="grenade"&&n!=="blocks"&&se[n].kind!=="knife"?e.ammo[n]:null;let s=0,o=0;for(const a of this.fighters.values())a.pose.alive&&a.isBot&&(s+=1),a.isBot||(o+=1);return{game:ev,screen:this.screen,match_kind:this.matchKind,local_team:this.team,local_id:this.localId,room_code:this.roomCode,player_position:t?[Math.round(t.pose.x*100)/100,Math.round(t.pose.y*100)/100,Math.round(t.pose.z*100)/100]:null,yaw:Math.round(this.localYaw*1e3)/1e3,pitch:Math.round((this.localPitch+this.recoilPitch)*1e3)/1e3,health:t?Math.round(t.pose.hp):null,armor:t?Math.round(t.pose.armor):null,alive:t?t.pose.alive:!1,score:{...this.scores},kills:t?t.kills:0,deaths:t?t.deaths:0,weapon:n,slot:this.slot,ammo:i?{mag:i.mag,reserve:i.reserve}:null,grenades:e?{...e.grenades}:null,grenade_index:e?e.grenadeIndex:0,blocks:e?e.blocks:0,blocks_placed:this.arena.blocks.size,crates_opened:[...this.arena.crates.values()].filter(a=>a.opened).length,bots_alive:s,humans:o,match_time_ms:Math.round(this.matchRemainingMs),winner:this.winner,score_open:this.ui.isScoreOpen,aiming:this.aimRequested,reloading:this.reloading,open_candidate:this.openCandidateId}}isHost(){return this.matchKind!=="client"}startBotsMatch(){this.roomBusy||(this.audio.unlock(),this.audio.ui(),this.net.mode!=="none"&&this.net.close(!1),this.matchKind="bots",this.roomCode="",this.hostId="local",this.localId="local",this.ui.setRoomBadge(null,"bots"),this.ui.setMenuBusy(!1),this.beginMatch())}async startHostedRoom(){if(!(this.roomBusy||this.screen!=="menu")){this.roomBusy=!0,this.audio.unlock(),this.audio.ui(),this.ui.setMenuBusy(!0),this.ui.setMenuStatus("Создаём комнату через PeerJS…","info");try{await this.net.openHost(kh(),this.makeNetCallbacks())}catch(t){this.roomBusy=!1;const e=t instanceof Error?t.message:"Не удалось создать комнату.";this.ui.setMenuBusy(!1),this.ui.setMenuStatus(e,"error"),this.ui.toast(e,"bad",3400)}}}async startJoinedRoom(t){if(this.roomBusy||this.screen!=="menu")return;const e=t.trim();if(!/^\d{4}$/.test(e)){this.ui.setMenuStatus("Введите 4-значный код комнаты (только цифры).","error");return}this.roomBusy=!0,this.audio.unlock(),this.audio.ui(),this.ui.setMenuBusy(!0),this.ui.setMenuStatus(`Подключаемся к комнате ${e}…`,"info"),this.joinName=Mr[Math.floor(Math.random()*Mr.length)],this.hostId="",this.localId="local";try{await this.net.openClient(e,this.makeNetCallbacks())}catch(n){this.roomBusy=!1;const i=n instanceof Error?n.message:"Не удалось войти в комнату.";this.ui.setMenuBusy(!1),this.ui.setMenuStatus(i,"error"),this.ui.toast(i,"bad",3400);return}this.roomCode=e,this.matchKind="client",this.net.sendToHost({t:"join",name:this.joinName,team:this.team}),this.ui.setMenuStatus(`Ждём подтверждения хоста комнаты ${e}…`,"info"),this.welcomeTimer=window.setTimeout(()=>{this.welcomeTimer=null,this.matchKind==="client"&&this.screen==="menu"&&(this.roomBusy=!1,this.matchKind="bots",this.roomCode="",this.net.close(!1),this.ui.setMenuBusy(!1),this.ui.setMenuStatus("Хост комнаты не ответил. Проверьте код и попробуйте снова.","error"))},9e3)}beginMatch(){const t=performance.now();this.clearMatchObjects(),this.arena.resetDynamic(),this.fighters.clear(),this.scores={SOBR:0,RR:0},this.winner=null,this.overtimeUsed=!1,this.matchRemainingMs=yr,this.lastSnapshotSent=0,this.lastStateSent=0,this.nextFireAt=0,this.nextBlockAt=0,this.nextPingAt=0,this.localPing=0,this.buildBotRoster(t),this.screen="playing",this.ui.closeEnd(),this.ui.setScoreOpen(!1),this.ui.setScreen("playing"),this.ui.hideRespawn();const e=this.fighters.get(this.localId);e&&this.resetLocalViewFromPose(e.pose,t),this.ui.toast("Матч начался · 4 на 4 до 22 убийств","info",2600)}buildBotRoster(t){const e=["SOBR","RR"];for(const n of e)for(let i=0;i<To;i+=1){const s=n===this.team&&i===0,o=s?"local":`bot-${n}-${i}`,a=!s&&i===1?Jt[n].primary[1]:Jt[n].primary[0],l=this.spawnPose(n,i,a),c={id:o,name:s?"Вы":Do[n][i]??`Бот ${i+1}`,team:n,isBot:!s,isLocal:s,pose:l,kills:0,deaths:0,ping:s?4:this.botPing(n,i),connected:!0,spawnSlot:i,respawnAt:0,invulnUntil:t+2400,flashUntil:0,inventory:null,model:null,visualKey:"",animPhase:Math.random()*Math.PI*2,walkBlend:0,prevX:l.x,prevZ:l.z,fireKick:0};c.isBot&&(c.bot=this.createBotBrain(c,a,t)),this.fighters.set(o,c)}}botPing(t,e){return 12+e*7+(t==="SOBR"?3:9)+e*13%11}spawnPose(t,e,n){const i=t==="SOBR"?[[-27.4,-1.3],[-27.4,1.6],[-25.6,.2],[-29,2.7]]:[[27.4,1.3],[27.4,-1.6],[25.6,-.2],[29,-2.7]],s=i[e%i.length]??i[0],o=t==="SOBR"?-Math.PI/2:Math.PI/2,a=n??(Jt[t].primary.includes(this.primaryByTeam[t])?this.primaryByTeam[t]:Jt[t].defaultPrimary);return{x:s[0],y:9,z:s[1],vy:0,yaw:o,pitch:0,bodyYaw:o,held:a,grenadeId:"rgd5",skinId:this.currentSkinId(a),slot:"primary",alive:!0,hp:100,armor:t==="SOBR"?100:0,crouch:0}}createInventory(t){const e=Jt[t].primary.includes(this.primaryByTeam[t])?this.primaryByTeam[t]:Jt[t].defaultPrimary,n=Jt[t].pistol,i=se[e],s=se[n];return{primaryId:e,unlockedPrimaries:[e],ammo:{[e]:{mag:i.magSize,reserve:i.reserve},[n]:{mag:s.magSize,reserve:s.reserve}},grenades:{rgd5:2,zarya3:1,dm11:1,molotov:0},grenadeIndex:0,blocks:4}}resetLocalViewFromPose(t,e){const n=this.fighters.get(this.localId);n&&(n.pose.x=t.x,n.pose.y=t.y,n.pose.z=t.z,n.pose.vy=0,n.pose.alive=!0,n.pose.hp=t.hp,n.pose.armor=t.armor,n.prevX=t.x,n.prevZ=t.z),this.currentMoveSpeed=0,this.lastSlotPressAt=0,this.slashUntil=0,this.localInventory=this.createInventory(this.team),this.slot="primary",this.aimRequested=!1,this.reloading=!1,this.reloadWeaponId=null,this.inspectStart=0,this.inspectUntil=0,this.firingHeld=!1,this.recoilPitch=0,this.crouchToggle=!1,this.crouchAmount=0,this.grounded=!0,this.jumpRequested=!1,this.nextFireAt=0,this.nextBlockAt=0,this.localFlashUntil=0,this.viewKick=0,this.switchKick=0,this.adsBlend=0,this.bloom=0,this.localYaw=t.yaw,this.localPitch=t.pitch,this.localBodyYaw=t.yaw,this.localBodyTarget=t.yaw,this.openCandidateId=null,this.keys.clear(),this.joyX=0,this.joyForward=0,this.respawnTitle="Вы ликвидированы",this.camera.fov=Io,this.camera.updateProjectionMatrix(),this.rebuildViewModel(!0),this.ui.hideRespawn(),this.writeLocalPose()}writeLocalPose(){const t=this.fighters.get(this.localId);if(!t)return;const e=this.currentHeld();t.pose.slot=this.slot,t.pose.held=e,t.pose.grenadeId=this.currentGrenadeId(),t.pose.skinId=this.currentSkinId(e),t.pose.crouch=this.crouchAmount,t.pose.yaw=this.localYaw,t.pose.pitch=Ut(this.localPitch+this.recoilPitch,-1.45,1.45),t.pose.bodyYaw=this.localBodyYaw}currentHeld(){const t=this.localInventory;return t?this.slot==="primary"?t.primaryId:this.slot==="pistol"?Jt[this.team].pistol:this.slot==="knife"?Jt[this.team].knife:this.slot==="grenade"?"grenade":"blocks":this.primaryByTeam[this.team]}currentGrenadeId(){const t=this.localInventory;return t?an[Ut(t.grenadeIndex,0,an.length-1)]??"rgd5":"rgd5"}skinFamilyOf(t){return t in this.skins?t:null}currentSkinId(t){const e=t??(this.localInventory?this.currentHeld():this.primaryByTeam[this.team]);if(e==="grenade"||e==="blocks")return"standard";const n=this.skinFamilyOf(e);return n?this.skins[n]:"standard"}leaveToMenu(t="left"){this.net.mode==="host"?this.net.close(!0,"Хост закрыл комнату."):this.net.mode==="client"&&this.net.close(!1),this.welcomeTimer!==null&&(window.clearTimeout(this.welcomeTimer),this.welcomeTimer=null),this.clearMatchObjects(),this.arena.resetDynamic(),this.fighters.clear(),this.winner=null,this.roomBusy=!1,this.screen="menu",this.matchKind="bots",this.roomCode="",this.hostId="local",this.localId="local",this.localInventory=null,this.firingHeld=!1,this.reloading=!1,this.aimRequested=!1,this.keys.clear(),this.joyX=0,this.joyForward=0,this.viewRoot.visible=!1,this.ui.closeEnd(),this.ui.setScoreOpen(!1),this.ui.hideRespawn(),this.ui.setScreen("menu"),this.ui.setRoomBadge(null,"bots"),this.ui.setMenuBusy(!1),this.ui.setLoadout(this.team,this.primaryByTeam,this.skins,this.soundEnabled),this.ui.setMenuStatus(t==="closed"?"Соединение с комнатой потеряно. Можно создать новую комнату или играть с ботами.":"Выберите команду и оружие. В онлайне свободные места занимают боты.",t==="closed"?"error":"info"),this.rebuildViewModel(!0)}rematch(){if(!this.isHost()||this.screen!=="ended")return;const t=performance.now();this.startAuthorityRematch(t),this.matchKind==="host"&&(this.net.broadcast({t:"rematch"}),this.sendSnapshot(t))}startAuthorityRematch(t){this.clearMatchObjects(),this.arena.resetDynamic(),this.scores={SOBR:0,RR:0},this.winner=null,this.overtimeUsed=!1,this.matchRemainingMs=yr,this.lastSnapshotSent=0;for(const n of this.fighters.values()){n.kills=0,n.deaths=0,n.flashUntil=0,n.respawnAt=0,n.invulnUntil=t+1800,n.targetPose=void 0;const i=n.spawnSlot===1?Jt[n.team].primary[1]:Jt[n.team].primary[0];n.pose=this.spawnPose(n.team,n.spawnSlot,n.isBot?i:void 0),n.prevX=n.pose.x,n.prevZ=n.pose.z,n.walkBlend=0,n.fireKick=0,n.isBot?n.bot=this.createBotBrain(n,i,t):n.isLocal||(n.pose.held=Jt[n.team].defaultPrimary)}const e=this.fighters.get(this.localId);e&&this.resetLocalViewFromPose(e.pose,t),this.screen="playing",this.ui.closeEnd(),this.ui.setScoreOpen(!1),this.ui.setScreen("playing"),this.ui.hideRespawn()}handleRemoteRematch(t){this.clearMatchObjects(),this.arena.resetDynamic(),this.scores={SOBR:0,RR:0},this.winner=null,this.matchRemainingMs=yr;for(const e of this.fighters.values())e.kills=0,e.deaths=0,e.pose.alive=!1,e.respawnAt=0;this.screen="playing",this.ui.closeEnd(),this.ui.setScoreOpen(!1),this.ui.setScreen("playing"),this.ui.hideRespawn()}pickWinner(t,e){if(t!==e)return t>e?"SOBR":"RR";let n=0,i=0;for(const s of this.fighters.values())s.pose.alive&&(s.team==="SOBR"?n+=1:i+=1);return n!==i?n>i?"SOBR":"RR":"SOBR"}endMatch(t,e){this.winner===null&&(this.winner=t,this.screen="ended",this.firingHeld=!1,this.aimRequested=!1,this.reloading=!1,this.inspectUntil=0,this.keys.clear(),this.joyX=0,this.joyForward=0,this.viewRoot.visible=!1,this.ui.setScoreOpen(!1),this.ui.hideRespawn(),this.ui.setScreen("ended"),this.ui.openEnd({winner:t,scores:{...this.scores},localTeam:this.team,isHost:this.isHost(),roster:this.buildRoster(),localId:this.localId}),this.audio.matchEnd(t===this.team),this.matchKind==="host"&&this.sendSnapshot(e))}buildRoster(){const t=[];for(const e of this.fighters.values())t.push({id:e.id,name:e.name,team:e.team,isBot:e.isBot,isLocal:e.id===this.localId,ping:e.id===this.localId&&this.matchKind==="client"?Math.max(1,Math.round(this.localPing||e.ping)):e.ping,kills:e.kills,deaths:e.deaths,connected:e.connected});return t}handleScoreToggle(t){if(this.screen!=="playing"){this.ui.setScoreOpen(!1);return}this.ui.setScoreOpen(t),t&&(this.nextScoreAt=0,this.firingHeld=!1,this.joyX=0,this.joyForward=0,this.keys.clear(),this.updateScoreboard(performance.now()))}updateScoreboard(t){if(!this.ui.isScoreOpen||t<this.nextScoreAt)return;this.nextScoreAt=t+400;const e={};for(const[n,i]of this.fighters)e[n]=i.pose.alive;this.ui.renderScoreboard({roster:this.buildRoster(),localId:this.localId,scores:{...this.scores},roomCode:this.roomCode,matchKind:this.matchKind,alive:e})}makeNetCallbacks(){return{onHostOpen:t=>{this.roomCode=t,this.hostId="local",this.localId="local",this.matchKind="host",this.roomBusy=!1,this.ui.setRoomBadge(t,"host"),this.ui.setMenuBusy(!1),this.ui.setMenuStatus(`Комната ${t} создана. Передайте код друзьям — свободные места займут боты.`,"ok"),this.audio.ui(),this.beginMatch(),this.ui.toast(`Комната ${t} создана`,"good",3200)},onClientOpen:t=>{this.hostId=t},onPeerConnected:()=>{},onPeerDisconnected:t=>this.handlePeerLeft(t),onMessage:(t,e)=>this.handleNetMessage(t,e),onPing:(t,e)=>{if(this.matchKind==="client"&&t===this.hostId){this.localPing=e;const i=this.fighters.get(this.localId);i&&(i.ping=e);return}const n=this.fighters.get(t);n&&!n.isBot&&(n.ping=e)},onClosed:t=>this.handleNetClosed(t)}}handleNetMessage(t,e){const n=performance.now();if(e.t==="join"){if(this.matchKind!=="host"||this.screen!=="playing"&&this.screen!=="ended"){this.net.sendToPeer(t,{t:"joinRejected",reason:"Матч уже завершён или недоступен."});return}this.acceptPeerJoin(t,e.name,e.team,n);return}if(e.t==="state"){if(this.matchKind!=="host"||this.screen!=="playing")return;this.applyClientState(t,e.pose,n);return}if(e.t==="event"){this.matchKind==="host"?this.handleWireEvent(e.event,t):this.matchKind==="client"&&this.handleWireEvent(e.event);return}if(e.t==="welcome"){if(this.matchKind!=="client"||this.screen!=="menu")return;this.acceptWelcome(e,n);return}if(e.t==="joinRejected"){this.handleJoinRejected(e.reason);return}if(e.t==="snapshot"){if(this.matchKind!=="client"||this.screen!=="playing")return;this.syncRosterFromSnapshot(e.snapshot,n);return}if(e.t==="rematch"){this.matchKind==="client"&&this.screen==="ended"&&this.handleRemoteRematch(n);return}}findBotSlot(t){for(let e=0;e<To;e+=1)if(this.fighters.has(`bot-${t}-${e}`))return e;return null}findJoinTeam(t){if(this.findBotSlot(t)!==null)return t;const e=t==="SOBR"?"RR":"SOBR";return this.findBotSlot(e)!==null?e:null}acceptPeerJoin(t,e,n,i){if(this.fighters.has(t))return;if(this.fighters.size>=To*2){this.net.sendToPeer(t,{t:"joinRejected",reason:"Комната заполнена: 4 на 4."});return}const s=n==="RR"?"RR":"SOBR",o=this.findJoinTeam(s);if(o===null){this.net.sendToPeer(t,{t:"joinRejected",reason:"Свободных мест нет."});return}const a=this.findBotSlot(o);if(a===null){this.net.sendToPeer(t,{t:"joinRejected",reason:"Свободных мест нет."});return}const l=this.fighters.get(`bot-${o}-${a}`);l&&(this.removeFighterModel(l),this.fighters.delete(l.id));const c=typeof e=="string"&&e.trim().length>0?e.trim().slice(0,16):Mr[a%Mr.length],h=this.spawnPose(o,a,Jt[o].defaultPrimary),u={id:t,name:c,team:o,isBot:!1,isLocal:!1,peerId:t,pose:h,kills:0,deaths:0,ping:40,connected:!0,spawnSlot:a,respawnAt:0,invulnUntil:i+2200,flashUntil:0,inventory:null,model:null,visualKey:"",animPhase:0,walkBlend:0,prevX:h.x,prevZ:h.z,fireKick:0};this.fighters.set(t,u);const d=this.buildSnapshot(i);this.net.sendToPeer(t,{t:"welcome",yourId:t,hostId:this.net.peerId||"local",roomCode:this.roomCode,snapshot:d}),this.net.broadcast({t:"snapshot",snapshot:d},t),this.ui.toast(`${c} присоединился к команде ${Jt[o].short}`,"info",2800)}applyClientState(t,e,n){const i=this.fighters.get(t);if(!i||i.isBot||!e||typeof e!="object"||!Number.isFinite(e.x)||!Number.isFinite(e.y)||!Number.isFinite(e.z)||!i.pose.alive)return;if(e.y<Eo||Math.abs(e.x)>45||Math.abs(e.z)>45){this.killByFall(t,n);return}const s=i.pose;s.x=Ut(e.x,-45,45),s.y=Ut(e.y,Eo,30),s.z=Ut(e.z,-45,45),s.vy=Number.isFinite(e.vy)?Ut(e.vy,-30,30):0,Number.isFinite(e.yaw)&&(s.yaw=e.yaw),Number.isFinite(e.pitch)&&(s.pitch=Ut(e.pitch,-1.5,1.5)),Number.isFinite(e.bodyYaw)&&(s.bodyYaw=e.bodyYaw),Bv(e.held)&&(s.held=e.held),Uo(e.grenadeId)&&(s.grenadeId=e.grenadeId),typeof e.skinId=="string"&&(s.skinId=Uc(e.skinId)),zv(e.slot)&&(s.slot=e.slot),Number.isFinite(e.crouch)&&(s.crouch=Ut(e.crouch,0,1))}handleJoinRejected(t){this.welcomeTimer!==null&&(window.clearTimeout(this.welcomeTimer),this.welcomeTimer=null),this.roomBusy=!1,this.matchKind="bots",this.roomCode="",this.net.close(!1),this.ui.setMenuBusy(!1),this.ui.setMenuStatus(t||"Хост отклонил подключение.","error"),this.ui.toast(t||"Хост отклонил подключение.","bad",3200)}handleNetClosed(t){this.screen==="playing"||this.screen==="ended"?(this.ui.toast(t,"bad",3600),this.leaveToMenu("closed")):(this.welcomeTimer!==null&&(window.clearTimeout(this.welcomeTimer),this.welcomeTimer=null),this.roomBusy=!1,this.matchKind="bots",this.roomCode="",this.ui.setMenuBusy(!1),this.ui.setMenuStatus(t,"error"))}handlePeerLeft(t){const e=this.fighters.get(t);if(!e||e.isBot||(this.removeFighterModel(e),this.fighters.delete(t),this.matchKind!=="host"||this.screen!=="playing"&&this.screen!=="ended"))return;const n=performance.now(),i=`bot-${e.team}-${e.spawnSlot}`;if(!this.fighters.has(i)){const s=e.spawnSlot===1?Jt[e.team].primary[1]:Jt[e.team].primary[0],o=this.spawnPose(e.team,e.spawnSlot,s),a={id:i,name:Do[e.team][e.spawnSlot%Do[e.team].length]??"Бот",team:e.team,isBot:!0,isLocal:!1,pose:o,kills:e.kills,deaths:e.deaths,ping:this.botPing(e.team,e.spawnSlot),connected:!0,spawnSlot:e.spawnSlot,respawnAt:0,invulnUntil:n+1400,flashUntil:0,model:null,visualKey:"",animPhase:0,walkBlend:0,prevX:o.x,prevZ:o.z,fireKick:0};a.bot=this.createBotBrain(a,s,n),this.fighters.set(i,a)}this.ui.toast(`${e.name} покинул комнату — место занял бот`,"info",2800),this.sendSnapshot(n)}lastSlotPressAt=0;slashUntil=0;currentMoveSpeed=0;blockSeq=0;viewTmpPos=new P;viewTmpRot=new ze;roamPoints={left:[[-27,0],[-27,4.6],[-27,-4.6],[-28.8,2.1],[-28.8,-2.1],[-23.1,0],[-26.2,2.8],[-26.2,-2.8]],right:[[27,0],[27,-4.6],[27,4.6],[28.8,2.1],[28.8,-2.1],[23.1,0],[26.2,-2.8],[26.2,2.8]],center:[[0,0],[-3.4,1.1],[3.4,-1.1],[-1.4,6.4],[1.4,-6.4],[-8.1,1.2],[8.1,-1.2],[0,-9.5],[0,9.5]],north:[[0,-23],[0,-25.5],[1.9,-21.5],[-1.2,-21.2],[0,-18.4],[2.9,-24.4],[-1.6,-25]],south:[[0,23],[0,25.5],[-1.9,21.5],[1.2,21.2],[0,18.4],[2.9,24.4],[-1.6,24.8]]};bindWindowEvents(){window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keyup",this.onKeyUp),window.addEventListener("blur",this.onWindowBlur),window.addEventListener("contextmenu",this.onContextMenu)}clearMatchObjects(){for(const t of this.fighters.values())this.removeFighterModel(t);for(const t of this.zoneVisuals.values())this.scene.remove(t.group),ii(t.group);this.zoneVisuals.clear(),this.zoneTickAt.clear(),this.fires.clear();for(const t of this.grenades.values())this.scene.remove(t.mesh),ii(t.mesh);this.grenades.clear(),this.clearEffects()}removeFighterModel(t){t.model&&(this.scene.remove(t.model),ii(t.model),t.model=null,t.visualKey="")}clearEffects(){for(const t of this.effects)this.scene.remove(t.object),t.dispose?.(),ii(t.object);this.effects.length=0}update(t,e){const n=performance.now(),i=Math.min(Math.max(t,0),.05),s=this.fighters.get(this.localId);if(this.screen==="menu"){this.updateMenuCamera(e),this.arena.update(i,e),this.viewRoot.visible=!1;return}if(this.screen==="ended"){this.arena.update(i,e),this.updateFighterVisuals(i,n),this.updateGrenades(i,n),this.updateZones(i,e,n),this.updateEffects(i),this.viewRoot.visible=!1;return}if(this.arena.update(i,e),s&&s.pose.alive){if(this.updateLocalMovement(i,n),this.reloading&&n>=this.reloadEnd&&this.finishReload(),s.pose.alive&&this.firingHeld&&!this.ui.isScoreOpen&&n>=this.nextFireAt){const o=this.currentHeld();if(o!=="grenade"&&o!=="blocks"&&this.localInventory){const a=se[o];(a.auto||a.kind==="knife")&&this.tryUseWeapon(n)}}s.pose.alive&&s.pose.y<Eo&&this.lastFallDeathAt+400<n&&(this.lastFallDeathAt=n,this.localFall(n))}else s&&(this.firingHeld=!1,this.reloading=!1,this.aimRequested=!1,this.currentMoveSpeed=0);s&&this.updateCamera(i,n,s),this.updateOpenCandidate(n),this.isHost()?(this.updateBots(i,n),this.updateRespawns(n),this.matchRemainingMs=Math.max(0,this.matchRemainingMs-i*1e3),this.checkMatchEnd(n)):this.matchRemainingMs=Math.max(0,this.matchRemainingMs-i*1e3),this.matchKind==="client"&&s?(n>=this.nextPingAt&&(this.nextPingAt=n+2200,this.net.sendToHost({t:"ping",ts:n})),n-this.lastStateSent>=66&&(this.lastStateSent=n,this.writeLocalPose(),this.stateSeq+=1,this.net.sendToHost({t:"state",pose:On(s.pose),seq:this.stateSeq}))):this.matchKind==="host"?(s&&this.writeLocalPose(),this.sendSnapshot(n)):s&&this.writeLocalPose(),this.updateFighterVisuals(i,n),this.updateGrenades(i,n),this.updateZones(i,e,n),this.updateEffects(i),n-this.lastHudAt>=40&&(this.lastHudAt=n,this.updateHud(n)),this.updateScoreboard(n)}checkMatchEnd(t){if(this.winner!==null||this.screen!=="playing")return;const e=this.scores.SOBR,n=this.scores.RR;if(e>=vc||n>=vc){this.endMatch(e===n?this.pickWinner(e,n):e>n?"SOBR":"RR",t);return}if(this.matchRemainingMs<=0){if(e===n&&!this.overtimeUsed){this.overtimeUsed=!0,this.matchRemainingMs=9e4,this.ui.toast("Овертайм! 90 секунд до победы","info",3200);return}this.endMatch(this.pickWinner(e,n),t)}}updateLocalMovement(t,e){const n=this.fighters.get(this.localId),i=this.localInventory;if(!n||!i||!n.pose.alive)return;const s=n.pose;this.crouchAmount=Ut(this.crouchAmount+Ut((this.crouchToggle?1:0)-this.crouchAmount,-t*7,t*7),0,1);const o=this.ui.isScoreOpen||e<this.localFlashUntil,a=(this.keys.has("d")||this.keys.has("arrowright")?1:0)-(this.keys.has("a")||this.keys.has("arrowleft")?1:0),l=(this.keys.has("w")||this.keys.has("arrowup")?1:0)-(this.keys.has("s")||this.keys.has("arrowdown")?1:0);let c=o?0:Ut(a+this.joyX,-1,1),h=o?0:Ut(l+this.joyForward,-1,1);const u=Math.hypot(c,h);u>1&&(c/=u,h/=u);const d=this.currentHeld();let f=4.2;(this.keys.has("shift")||Math.hypot(this.joyX,this.joyForward)>.78)&&h>.25&&(f=6.3),this.crouchAmount>.5&&(f*=.56),d!=="grenade"&&d!=="blocks"&&(f*=se[d].moveScale),this.reloading&&(f*=.86);const v=-Math.sin(this.localYaw),m=-Math.cos(this.localYaw),p=Math.cos(this.localYaw),b=-Math.sin(this.localYaw),y=(p*c+v*h)*f,_=(b*c+m*h)*f;this.currentMoveSpeed+=(Math.hypot(y,_)-this.currentMoveSpeed)*Math.min(1,t*10);const R=y*t,A=_*t;if(R!==0&&!this.localBlocked(s.x+R,s.z,s.y)&&(s.x+=R),A!==0&&!this.localBlocked(s.x,s.z+A,s.y)&&(s.z+=A),this.jumpRequested&&(this.grounded&&(s.vy=kv,this.grounded=!1,this.audio.jump()),this.jumpRequested=!1),this.grounded){const C=this.findSupport(s.x,s.z,s.y+Fv);C===null||C<s.y-.55?(this.grounded=!1,s.vy=0):(s.y=C,s.vy=0)}if(!this.grounded){const C=s.y;if(s.vy-=Lc*t,s.y+=s.vy*t,s.vy<=0){const L=this.findSupport(s.x,s.z,C+.14);L!==null&&s.y<=L&&C>=L-.06&&(s.y=L,s.vy=0,this.grounded=!0,this.audio.land())}}this.localBodyYaw=Ss(this.localBodyYaw,this.localBodyTarget,1-Math.exp(-t*14)),this.recoilPitch*=Math.exp(-t*5.2),Math.abs(this.recoilPitch)<4e-4&&(this.recoilPitch=0),this.bloom*=Math.exp(-t*4.2),this.viewKick*=Math.exp(-t*13),this.switchKick*=Math.exp(-t*10),this.muzzleLife=Math.max(0,this.muzzleLife-t),this.grounded&&(this.bobPhase+=t*(3.5+this.currentMoveSpeed*1.7))}localBlocked(t,e,n){const i=Nv;for(const s of this.arena.colliders)if(!(n+1.68<=s.minY||n+.28>=s.maxY)&&t+i>s.minX&&t-i<s.maxX&&e+i>s.minZ&&e-i<s.maxZ)return!0;return!1}findSupport(t,e,n){let i=null;for(const s of this.arena.surfaces)Math.abs(t-s.x)>s.w/2-.04||Math.abs(e-s.z)>s.d/2-.04||s.y>n+.001||(i===null||s.y>i)&&(i=s.y);return i}findSurfaceYAt(t,e,n){let i=null,s=1/0;for(const o of this.arena.surfaces){if(Math.abs(t-o.x)>o.w/2||Math.abs(e-o.z)>o.d/2||o.y>n+.6)continue;const a=Math.abs(n-o.y);a<s&&(s=a,i=o.y)}return i}getHeldGun(t){if(t==="grenade"||t==="blocks")return null;const e=se[t];return e.kind==="knife"?null:e}updateCamera(t,e,n){const i=n.pose.alive&&this.screen==="playing",s=xr-(xr-Ic)*this.crouchAmount;if(i&&(this.camera.position.set(n.pose.x,n.pose.y+s,n.pose.z),this.camera.rotation.set(Ut(this.localPitch+this.recoilPitch,-1.48,1.48),this.localYaw,0,"YXZ")),this.viewRoot.visible=i,!i)return;this.rebuildViewModel();const o=this.currentHeld(),a=this.getHeldGun(o),l=a!==null&&!this.reloading&&e>=this.inspectUntil,c=this.aimRequested&&l?1:0;this.adsBlend+=(c-this.adsBlend)*(1-Math.exp(-t*13));const h=i&&a!==null&&a.kind==="sniper"&&this.aimRequested&&this.adsBlend>.55&&!this.reloading&&!this.ui.isScoreOpen&&e>=this.inspectUntil;this.viewRoot.visible=i&&!h;const u=c>0&&a?a.zoomFov:Io;Math.abs(this.camera.fov-u)>.03&&(this.camera.fov+=(u-this.camera.fov)*(1-Math.exp(-t*14)),this.camera.updateProjectionMatrix());const d=this.viewTmpPos.copy(this.viewBasePos).lerp(this.viewAdsPos,this.adsBlend),f=this.viewTmpRot.set(this.viewBaseRot.x+(this.viewAdsRot.x-this.viewBaseRot.x)*this.adsBlend,this.viewBaseRot.y+(this.viewAdsRot.y-this.viewBaseRot.y)*this.adsBlend,this.viewBaseRot.z+(this.viewAdsRot.z-this.viewBaseRot.z)*this.adsBlend),g=(this.grounded?1:.15)*Ut(this.currentMoveSpeed/5,0,1)*(1-this.adsBlend*.72);if(d.x+=Math.sin(this.bobPhase)*.013*g,d.y+=-Math.abs(Math.cos(this.bobPhase))*.012*g,this.reloading){const v=Ut((e-this.reloadStart)/Math.max(1,this.reloadEnd-this.reloadStart),0,1),m=Math.sin(v*Math.PI);d.y-=m*.3,f.x-=m*.55,f.z+=m*.3}if(d.y-=this.switchKick*.55,f.z+=this.switchKick*.35,e<this.inspectUntil&&this.inspectUntil>this.inspectStart){const v=Ut((e-this.inspectStart)/(this.inspectUntil-this.inspectStart),0,1),m=Math.sin(v*Math.PI);f.y+=m*1.35,f.x+=m*.3,f.z+=m*.55,d.x-=m*.07,d.y+=m*.04}if(e<this.slashUntil){const v=Ut(1-(this.slashUntil-e)/240,0,1),m=Math.sin(v*Math.PI);f.y-=m*1,f.z+=m*.65,d.x-=m*.13,d.z-=m*.12}if(f.x+=this.viewKick*.55,d.z+=this.viewKick*.26,d.y+=this.viewKick*.035,this.viewWeapon.position.copy(d),this.viewWeapon.rotation.copy(f),this.muzzleFlash){const v=this.muzzleLife>0;if(this.muzzleFlash.visible=v,v){const m=this.muzzleFlash.material;m.opacity=Ut(this.muzzleLife/.055,0,1);const p=.5+Math.random()*.5;this.muzzleFlash.scale.set(p*.9,p*.9,1),this.muzzleFlash.rotation.z=Math.random()*Math.PI*2}}}applyLook(t,e){if(this.screen!=="playing"||this.ui.isScoreOpen)return;const n=this.fighters.get(this.localId);if(!n||!n.pose.alive)return;const s=.0031*Ut(this.camera.fov/Io,.35,1);this.localYaw-=t*s,this.localPitch=Ut(this.localPitch-e*s,-1.45,1.45),this.localBodyTarget=this.localYaw,this.localYaw>Math.PI&&(this.localYaw-=Math.PI*2),this.localYaw<-Math.PI&&(this.localYaw+=Math.PI*2)}toggleCrouch(){if(this.screen!=="playing"||this.ui.isScoreOpen)return;const t=this.fighters.get(this.localId);!t||!t.pose.alive||(this.crouchToggle=!this.crouchToggle)}selectSlot(t,e){if(this.screen!=="playing"||this.ui.isScoreOpen)return;const n=this.localInventory,i=this.fighters.get(this.localId);if(!(!n||!i||!i.pose.alive)){if(this.audio.unlock(),t==="grenade"){const s=this.currentGrenadeId();(this.slot==="grenade"&&e-this.lastSlotPressAt<4e3||(n.grenades[s]??0)<=0)&&this.cycleGrenade(1,!0)}this.lastSlotPressAt=e,t==="blocks"&&n.blocks<=0&&this.ui.toast("Настилов нет — ищите ящики","bad",1500),this.slot=t,this.reloading=!1,this.reloadWeaponId=null,this.aimRequested=!1,this.inspectUntil=0,this.switchKick=.3,this.writeLocalPose(),this.rebuildViewModel(!1),this.audio.click()}}cycleGrenade(t=1,e=!1){const n=this.localInventory;if(!n)return;const i=Ut(n.grenadeIndex,0,an.length-1);for(let s=1;s<=an.length;s+=1){const o=(i+t*s+an.length*4)%an.length,a=an[o];if(!e||(n.grenades[a]??0)>0){n.grenadeIndex=o;return}}e||(n.grenadeIndex=(i+t+an.length)%an.length)}startReload(t){if(this.screen!=="playing"||this.ui.isScoreOpen)return;const e=this.localInventory,n=this.fighters.get(this.localId);if(!e||!n||!n.pose.alive||this.reloading)return;const i=this.currentHeld();if(i==="grenade"||i==="blocks")return;const s=se[i];if(s.magSize<=0)return;const o=e.ammo[i];if(o&&!(o.mag>=s.magSize)){if(o.reserve<=0){this.audio.empty(),this.ui.toast("Запасные патроны закончились","bad",1400);return}this.reloading=!0,this.reloadStart=t,this.reloadEnd=t+s.reload*1e3,this.reloadWeaponId=i,this.inspectUntil=0,this.audio.reload()}}finishReload(){const t=this.localInventory,e=this.reloadWeaponId;if(this.reloading=!1,this.reloadWeaponId=null,!t||!e)return;const n=se[e],i=t.ammo[e];if(!i||n.magSize<=0)return;const s=n.magSize-i.mag,o=Math.min(s,i.reserve);i.mag+=o,i.reserve-=o}startInspect(t){if(this.screen!=="playing"||this.ui.isScoreOpen)return;const e=this.fighters.get(this.localId);if(!e||!e.pose.alive||this.reloading)return;const n=this.currentHeld();this.aimRequested=!1,this.inspectStart=t,this.inspectUntil=t+1500,this.audio.click();const i=n==="grenade"?En[this.currentGrenadeId()].description:n==="blocks"?"Настилы 3×3 м для мостов между крышами":se[n].inspectText;this.ui.toast(i,"info",1600)}handleFireDown(){if(this.screen!=="playing"||this.ui.isScoreOpen)return;this.audio.unlock();const t=this.fighters.get(this.localId);if(!t||!t.pose.alive)return;this.firingHeld=!0;const e=this.currentHeld();if(e==="grenade"){this.tryUseWeapon(performance.now());return}if(e!=="blocks"&&this.localInventory){const n=se[e];(!n.auto||n.kind==="knife")&&this.tryUseWeapon(performance.now())}}handleAimAction(){if(this.screen!=="playing"||this.ui.isScoreOpen)return;this.audio.unlock();const t=this.fighters.get(this.localId);if(!t||!t.pose.alive)return;const e=this.currentHeld();if(e==="blocks"){this.tryPlaceBlock(performance.now());return}e==="grenade"||se[e].kind==="knife"||(this.aimRequested=!this.aimRequested,this.aimRequested&&(this.inspectUntil=0),this.audio.click())}viewForward(t,e,n){const i=Math.cos(t);return n.set(-Math.sin(e)*i,Math.sin(t),-Math.cos(e)*i).normalize()}localEyePosition(t){const e=this.fighters.get(this.localId);if(!e)return t.set(0,10,0);const n=xr-(xr-Ic)*this.crouchAmount;return t.set(e.pose.x,e.pose.y+n,e.pose.z)}raycastShot(t,e){const n=this.fighters.get(this.localId),i=this.localEyePosition(new P);if(!n)return{targetId:null,headshot:!1,hitPoint:i.clone().add(new P(0,0,-t)),dist:t,worldHit:!1};const s=this.localYaw+(Math.random()*2-1)*e*.5,o=Ut(this.localPitch+this.recoilPitch,-1.48,1.48)+(Math.random()*2-1)*e*.5,a=this.viewForward(o,s,new P);return this.traceShot(n,i,a,t)}traceShot(t,e,n,i){const s=Lo(e,n,i,this.arena.colliders,this.arena.surfaces);let o=s?s.dist:i,a=!!s,l=null,c=!1;const h=this.hostNow();for(const d of this.fires.values()){if(d.kind!=="smoke"||d.endsAt<=h)continue;const f=d.x-e.x,g=d.y+1.1-e.y,v=d.z-e.z,m=Ut(f*n.x+g*n.y+v*n.z,0,o),p=e.x+n.x*m-d.x,b=e.y+n.y*m-(d.y+1.1),y=e.z+n.z*m-d.z;p*p+b*b+y*y<2.1*2.1&&m<o&&(o=m,a=!0)}for(const d of this.fighters.values()){if(d.id===t.id||!d.connected||!d.pose.alive||d.team===t.team)continue;const f=d.pose,g=1.78-.42*Ut(f.crouch,0,1),v=this.tmpA.set(f.x,f.y+g-.17,f.z),m=this.tmpB.copy(e).sub(v),p=m.dot(n),b=m.dot(m)-.27*.27,y=p*p-b;let _=null,R=!1;if(y>=0){const L=-p-Math.sqrt(y);L>.05&&L<o&&(_=L,R=!0)}const A=Math.min(o,_??o),C=Ov(e,n,f.x-.34,f.y+.15,f.z-.32,f.x+.34,f.y+g-.34,f.z+.32,A);C!==null&&(_===null||C<_)&&(_=C,R=!1),_!==null&&_<o&&(o=_,l=d.id,c=R,a=!1)}const u=e.clone().addScaledVector(n,o);return{targetId:l,headshot:c,hitPoint:u,dist:o,worldHit:l===null&&a}}dealLocalHit(t,e,n,i){t.targetId&&(this.isHost()?this.applyDamage(this.localId,t.targetId,e,n,i,"bullet"):this.net.sendToHost({t:"event",event:{type:"hitRequest",attackerId:this.localId,targetId:t.targetId,damage:Math.round(e),headshot:i,weaponId:n}}))}sendShotEvent(t,e,n,i,s){const o={type:"shot",shooterId:this.localId,weaponId:t,origin:[e.x,e.y,e.z],end:[n.x,n.y,n.z],hit:i,melee:s};this.matchKind==="host"?this.net.broadcast({t:"event",event:o}):this.matchKind==="client"&&this.net.sendToHost({t:"event",event:o})}tryUseWeapon(t){if(this.screen!=="playing"||this.ui.isScoreOpen||t<this.localFlashUntil)return;const e=this.localInventory,n=this.fighters.get(this.localId);if(!e||!n||!n.pose.alive||this.reloading||t<this.nextFireAt)return;const i=this.currentHeld();if(i==="grenade"){this.throwGrenade(t);return}if(i==="blocks"){this.tryPlaceBlock(t);return}const s=se[i];if(s.kind==="knife"){this.nextFireAt=t+s.fireRate*1e3,this.slashUntil=t+240,this.inspectUntil=0,this.audio.knife();const m=this.raycastShot(s.range,0),p=s.damage*(m.headshot?s.headMultiplier:1);m.targetId&&this.dealLocalHit(m,p,i,m.headshot);const b=this.localEyePosition(new P);this.sendShotEvent(i,b,m.hitPoint,m.targetId!==null,!0),this.writeLocalPose();return}const o=e.ammo[i];if(!o)return;if(o.mag<=0){this.audio.empty(),this.nextFireAt=t+260,o.reserve>0?this.startReload(t):this.ui.toast("Патроны закончились — откройте ящик","bad",1400);return}o.mag-=1,this.nextFireAt=t+s.fireRate*1e3,this.inspectUntil=0;const a=this.aimRequested,l=Ut(this.currentMoveSpeed/6,0,1),c=(a?s.adsSpread:s.spread)*(1+this.bloom*2.2+l*.8+(this.grounded?0:1.4)),h=this.raycastShot(s.range,c),u=this.localEyePosition(new P),d=this.viewForward(Ut(this.localPitch+this.recoilPitch,-1.48,1.48),this.localYaw,new P),f=u.clone().addScaledVector(d,.9);this.spawnTracer(f,h.hitPoint,s.traceColor,!1),this.audio.shoot(i,!1),this.recoilPitch+=s.recoil*(a?.8:1),this.bloom=Math.min(1.2,this.bloom+s.recoil*4.5),this.viewKick=Math.min(1.4,this.viewKick+(s.kind==="sniper"?1.1:.55)),this.muzzleLife=.055,this.localBodyTarget=this.localYaw;const g=s.kind==="sniper"?Ut(1-h.dist/(s.range*2.5),.7,1):1,v=s.damage*(h.headshot?s.headMultiplier:1)*g;h.targetId&&this.dealLocalHit(h,v,i,h.headshot),this.sendShotEvent(i,f,h.hitPoint,h.targetId!==null,!1),this.writeLocalPose(),this.stateSeq+=1,this.matchKind==="client"&&(this.net.sendToHost({t:"state",pose:On(n.pose),seq:this.stateSeq}),this.lastStateSent=t)}applyDamage(t,e,n,i,s,o="bullet"){if(this.matchKind==="client"||this.screen!=="playing")return;const a=this.fighters.get(e);if(!a||!a.pose.alive)return;const l=performance.now();if(t!==e&&l<a.invulnUntil&&o==="bullet")return;const c=Number(n);if(!Number.isFinite(c)||c<=0)return;const h=Math.round(c);if(h<=0)return;const u=a.pose.armor>0?Math.min(a.pose.armor,Math.round(h*.55)):0;a.pose.armor=Math.max(0,a.pose.armor-u);const d=Math.max(0,h-u);a.pose.hp=Math.max(0,a.pose.hp-d);const f=a.pose.hp<=0;a.isLocal&&(this.audio.hurt(),this.ui.damagePulse()),t===this.localId&&e!==this.localId&&(this.audio.hit(s),this.ui.hitmark(s,f)),f&&this.killFighter(a,t,i,s,l),this.matchKind==="host"&&this.net.broadcast({t:"event",event:{type:"damage",targetId:e,hp:a.pose.hp,armor:a.pose.armor,killed:f,attackerId:t,weaponId:i,headshot:s}})}killFighter(t,e,n,i,s){if(!t.pose.alive)return;t.pose.alive=!1,t.pose.hp=0,t.pose.vy=0,t.deaths+=1,t.respawnAt=s+zi*1e3;const o=e?this.fighters.get(e):void 0;if(o&&o.id!==t.id&&o.team!==t.team&&(o.kills+=1,this.scores[o.team]+=1),t.isLocal&&this.writeLocalPose(),this.spawnEliminationFx(t),t.isLocal){const a=o&&o.id!==t.id?`Вас ликвидировал ${o.name}`:"Вы сорвались в пустоту";this.onLocalDeathVisual(a)}else o&&o.isLocal&&o.id!==t.id&&this.ui.toast(`Ликвидирован: ${t.name}`,"good",1700);t.isBot&&(t.bot=void 0)}onLocalDeathVisual(t){this.respawnTitle=t||"Вы ликвидированы",this.firingHeld=!1,this.reloading=!1,this.reloadWeaponId=null,this.aimRequested=!1,this.inspectUntil=0,this.keys.clear(),this.joyX=0,this.joyForward=0,this.jumpRequested=!1,this.viewRoot.visible=!1}localFall(t){const e=this.fighters.get(this.localId);!e||!e.pose.alive||(this.matchKind==="client"?(this.net.sendToHost({t:"event",event:{type:"fall",victimId:this.localId}}),e.pose.alive=!1,e.pose.hp=0,e.deaths+=1,e.respawnAt=this.hostNow(t)+zi*1e3,this.onLocalDeathVisual("Вы сорвались в пустоту")):this.killByFall(this.localId,t))}killByFall(t,e){if(!this.isHost())return;const n=this.fighters.get(t);!n||!n.pose.alive||(n.pose.alive=!1,n.pose.hp=0,n.pose.armor=0,n.pose.vy=0,n.deaths+=1,n.respawnAt=e+zi*1e3,n.bot&&(n.bot=void 0),n.isLocal&&this.onLocalDeathVisual("Вы сорвались в пустоту"),this.matchKind==="host"&&this.net.broadcast({t:"event",event:{type:"fall",victimId:t}}))}updateRespawns(t){if(!(!this.isHost()||this.screen!=="playing"))for(const e of this.fighters.values())e.pose.alive||e.respawnAt<=0||t<e.respawnAt||this.respawnFighter(e,t)}respawnFighter(t,e){const n=t.spawnSlot===1?Jt[t.team].primary[1]:Jt[t.team].primary[0],i=this.spawnPose(t.team,t.spawnSlot,t.isBot?n:void 0);t.pose=i,t.targetPose=void 0,t.prevX=i.x,t.prevZ=i.z,t.respawnAt=0,t.invulnUntil=e+1800,t.flashUntil=0,t.walkBlend=0,t.fireKick=0,t.isBot&&(t.bot=this.createBotBrain(t,n,e)),t.isLocal?(this.resetLocalViewFromPose(i,e),this.ui.hideRespawn(),this.ui.toast("Возрождение на стартовой крыше","info",1600)):t.model&&(t.model.visible=!0)}updateOpenCandidate(t){if(this.openCandidateId=null,this.screen!=="playing"||this.ui.isScoreOpen)return;const e=this.fighters.get(this.localId);if(!e||!e.pose.alive)return;let n=null,i=3.1;for(const s of this.arena.crates.values()){if(s.opened)continue;const o=s.def;if(Math.abs(e.pose.y-o.y)>2.2)continue;const a=Math.hypot(e.pose.x-o.x,e.pose.z-o.z);a<i&&(i=a,n=o.id)}this.openCandidateId=n}tryOpenNearestCrate(){if(this.screen!=="playing"||this.ui.isScoreOpen)return;const t=performance.now();if(t<this.nextOpenRequestAt)return;const e=this.fighters.get(this.localId);if(!e||!e.pose.alive)return;this.updateOpenCandidate(t);const n=this.openCandidateId;if(!n)return;const i=this.arena.crates.get(n);if(!(!i||i.opened)){if(this.audio.unlock(),this.nextOpenRequestAt=t+380,this.matchKind==="client"){this.net.sendToHost({t:"event",event:{type:"crateRequest",crateId:n,byId:this.localId}});return}this.hostOpenCrate(n,this.localId,t)}}lootSummary(t,e){const n=[];for(const i of t)if(i.kind==="altWeapon"){const s=Jt[e].primary.find(o=>o!==this.primaryByTeam[e])??Jt[e].primary[1];n.push(se[s].name)}else if(i.kind==="ammo")n.push(`патроны +${i.amount}`);else if(i.kind==="blocks")n.push(`настилы +${i.amount}`);else if(i.kind==="heal")n.push(`здоровье +${i.amount}`);else if(i.kind==="grenades"){const s=[];for(const o of an){const a=i.counts[o]??0;a>0&&s.push(`${En[o].shortName}${a>1?` ×${a}`:""}`)}s.length>0&&n.push(s.join(", "))}return n.join(" · ")}hostOpenCrate(t,e,n){if(!this.isHost())return;const i=this.arena.crates.get(t);if(!i||i.opened)return;const s=this.fighters.get(e);if(!s||!s.pose.alive||Math.hypot(s.pose.x-i.def.x,s.pose.z-i.def.z)>3.4||Math.abs(s.pose.y-i.def.y)>2.4)return;i.opened=!0,i.openedBy=e,this.arena.setCrateState(t,!0,e);const a=this.lootSummary(i.def.loot,s.team);if(e===this.localId&&this.localInventory){const l=this.applyLoot(this.localInventory,i.def.loot,s.team,n);this.audio.crate(),this.audio.pickup(),this.ui.toast(`Открыто: ${i.def.title} · ${l||a}`,"good",2800),this.openCandidateId=null}else if(s.isBot&&s.bot){const l=se[s.bot.weaponId];s.bot.ammoMag=l.magSize,s.bot.reloading=!1,s.bot.burstLeft=0}this.matchKind==="host"&&this.net.broadcast({t:"event",event:{type:"crateOpened",crateId:t,byId:e,lootText:a}})}applyLoot(t,e,n,i){const s=[],o=this.fighters.get(this.localId);let a=!1;for(const l of e)if(l.kind==="altWeapon"){const c=Jt[n].primary.find(u=>u!==t.primaryId)??Jt[n].primary[1],h=se[c];if(!t.unlockedPrimaries.includes(c))t.unlockedPrimaries.push(c),t.ammo[c]={mag:h.magSize,reserve:h.reserve};else{const u=t.ammo[c]??(t.ammo[c]={mag:h.magSize,reserve:0});u.reserve+=h.reserve}t.primaryId=c,a=!0,s.push(se[c].name)}else if(l.kind==="ammo"){const c=Jt[n].pistol;for(const u of t.unlockedPrimaries){const d=t.ammo[u];d&&(d.reserve+=u===t.primaryId?l.amount:Math.round(l.amount*.5))}const h=t.ammo[c];h&&(h.reserve+=Math.round(l.amount*.5)),s.push(`патроны +${l.amount}`)}else if(l.kind==="grenades"){const c=[];for(const h of an){const u=l.counts[h]??0;u<=0||(t.grenades[h]=(t.grenades[h]??0)+u,c.push(`${En[h].shortName}${u>1?` ×${u}`:""}`))}c.length>0&&s.push(c.join(", "))}else l.kind==="blocks"?(t.blocks+=l.amount,s.push(`настилы +${l.amount}`)):l.kind==="heal"&&(o&&o.pose.alive&&(o.pose.hp=Math.min(100,o.pose.hp+l.amount)),s.push(`здоровье +${l.amount}`));return t===this.localInventory&&(a&&(this.slot==="primary"&&this.rebuildViewModel(!0),this.switchKick=.35),this.writeLocalPose()),s.join(" · ")}isValidBlock(t){return!t||typeof t!="object"||typeof t.id!="string"||!/^[a-z0-9_-]{1,70}$/i.test(t.id)||typeof t.ownerId!="string"||!Number.isFinite(t.x)||!Number.isFinite(t.y)||!Number.isFinite(t.z)||!Number.isFinite(t.rotY)?!1:Math.abs(t.x)<=42&&Math.abs(t.z)<=42&&t.y>=7&&t.y<=12.5}tryPlaceBlock(t){if(this.screen!=="playing"||this.ui.isScoreOpen)return;const e=this.localInventory,n=this.fighters.get(this.localId);if(!e||!n||!n.pose.alive||t<this.nextBlockAt)return;if(this.nextBlockAt=t+320,e.blocks<=0){this.audio.empty(),this.ui.toast("Настилы закончились — найдите ящик","bad",1600);return}if(this.arena.blocks.size>=Hi){this.audio.empty(),this.ui.toast("Достигнут лимит настилов на матч","bad",1600);return}const i=n.pose;let s=null,o=3.6;for(const l of Ea)for(let c=0;c<l.points.length;c+=1){const h=l.points[c],u=`bridge-${l.id}-${c}`;if(this.arena.blocks.has(u))continue;const d=Math.hypot(h.x-i.x,h.z-i.z);d<o&&Math.abs(h.y-i.y)<2.3&&(o=d,s={id:u,x:h.x,y:h.y,z:h.z,rotY:0,ownerId:this.localId})}if(!s){const l=-Math.sin(this.localYaw),c=-Math.cos(this.localYaw),h=Ut(Math.round((i.x+l*2.7)/1.5)*1.5,-39,39),u=Ut(Math.round((i.z+c*2.7)/1.5)*1.5,-39,39),d=Math.round(i.y*100)/100,f=Math.hypot(h-i.x,u-i.z)<1.4,g=this.arena.surfaces.some(m=>Math.abs(h-m.x)<=m.w/2-.2&&Math.abs(u-m.z)<=m.d/2-.2&&Math.abs(m.y-d)<.45),v=[...this.arena.blocks.values()].some(m=>Math.hypot(m.block.x-h,m.block.z-u)<1.8);if(f||g||v){this.audio.empty(),this.ui.toast(g?"Здесь крыша — встаньте у края":"Место занято — выберите точку впереди","bad",1500);return}s={id:`free-${this.localId}-${this.blockSeq++}`,x:h,y:d,z:u,rotY:0,ownerId:this.localId}}const a=s;this.arena.blocks.size>=Hi||(e.blocks-=1,this.arena.addBlock(a),this.audio.pickup(),this.ui.toast(`Настил поставлен · осталось ${e.blocks}`,"info",1300),this.matchKind==="host"?this.net.broadcast({t:"event",event:{type:"blockPlaced",block:a}}):this.matchKind==="client"&&this.net.sendToHost({t:"event",event:{type:"blockRequest",block:a}}),this.writeLocalPose(),this.rebuildViewModel(!1))}hostNow(t=performance.now()){return t+(this.matchKind==="client"?this.serverOffset:0)}spawnLocalGrenade(t,e){if(this.grenades.has(t.id))return;const n=Aa(t.kind);n.scale.setScalar(2),n.position.set(t.x,t.y,t.z),this.scene.add(n),this.grenades.set(t.id,{...t,mesh:n,fromLocal:e,exploded:!1})}removeGrenade(t){const e=this.grenades.get(t);e&&(this.grenades.delete(t),this.scene.remove(e.mesh),ii(e.mesh))}throwGrenade(t){const e=this.localInventory,n=this.fighters.get(this.localId);if(!e||!n||!n.pose.alive||t<this.nextFireAt)return;const i=this.currentGrenadeId(),s=e.grenades[i]??0;if(s<=0){this.audio.empty(),this.ui.toast(`Гранат ${En[i].shortName} нет — нажмите слот ещё раз`,"bad",1600),this.nextFireAt=t+300;return}e.grenades[i]=s-1,this.nextFireAt=t+750,this.inspectUntil=0;const o=En[i],a=this.localEyePosition(new P),l=Ut(this.localPitch+this.recoilPitch,-1.4,1.3)+.14,c=this.viewForward(l,this.localYaw,new P),h=Math.cos(this.localYaw),u=-Math.sin(this.localYaw),d=-Math.sin(this.localYaw),f=-Math.cos(this.localYaw),g={id:`g-${this.localId}-${++this.grenadeSeq}`,kind:i,ownerId:this.localId,x:a.x+c.x*.5+h*.18,y:a.y+c.y*.5-.1,z:a.z+c.z*.5+u*.18,vx:c.x*o.throwSpeed+d*this.currentMoveSpeed*.6,vy:c.y*o.throwSpeed+1.6,vz:c.z*o.throwSpeed+f*this.currentMoveSpeed*.6,fuse:this.hostNow(t)+o.fuse*1e3};this.audio.throwItem(),this.spawnLocalGrenade(g,!0),this.viewKick=Math.max(this.viewKick,.25),this.writeLocalPose(),this.matchKind==="host"?this.net.broadcast({t:"event",event:{type:"grenade",grenade:g}}):this.matchKind==="client"&&this.net.sendToHost({t:"event",event:{type:"grenade",grenade:g}})}updateGrenades(t,e){if(this.screen==="menu")return;const n=this.hostNow(e),i=[],s=[];for(const o of this.grenades.values())if(!o.exploded){if(t>0){const a=o.x,l=o.y,c=o.z;o.vy-=Lc*.82*t;const h=o.x+o.vx*t,u=o.y+o.vy*t,d=o.z+o.vz*t;let f=!1;for(const v of this.arena.colliders)if(h>v.minX-.14&&h<v.maxX+.14&&d>v.minZ-.14&&d<v.maxZ+.14&&u-.1<v.maxY&&u+.1>v.minY){f=!0;break}f?(o.vx*=-.35,o.vz*=-.35,o.vy=Math.max(0,o.vy*-.25),o.x=a+o.vx*t,o.z=c+o.vz*t):(o.x=h,o.y=u,o.z=d);const g=this.findSurfaceYAt(o.x,o.z,l+.25);if(g!==null&&o.vy<=0&&o.y<=g+.16&&l>=g-.1)if(o.y=g+.16,Math.abs(o.vy)>1.1)o.vy=-o.vy*.32,o.vx*=.62,o.vz*=.62;else{o.vy=0;const v=Math.exp(-4.2*t);o.vx*=v,o.vz*=v}o.mesh.position.set(o.x,o.y,o.z),o.mesh.rotation.x+=o.vz*t*1.3,o.mesh.rotation.z-=o.vx*t*1.3}if(o.y<-8){s.push(o.id);continue}this.isHost()&&n>=o.fuse&&i.push(o)}for(const o of s)this.removeGrenade(o);for(const o of i)this.explodeGrenade(o,e)}explodeGrenade(t,e){if(!this.isHost()||t.exploded)return;t.exploded=!0,this.removeGrenade(t.id);const n=En[t.kind],i=this.hostNow(e);this.playExplosionFx(t.kind,t.x,t.y,t.z,e),this.matchKind==="host"&&this.net.broadcast({t:"event",event:{type:"explode",id:t.id,kind:t.kind,x:t.x,y:t.y,z:t.z,ownerId:t.ownerId}});const s=this.fighters.get(this.localId);if(t.kind==="rgd5"||t.kind==="zarya3"){const o=new P(t.x,t.y+.35,t.z);for(const a of[...this.fighters.values()]){if(!a.pose.alive)continue;const l=Math.hypot(a.pose.x-t.x,a.pose.z-t.z);if(l>n.radius)continue;const c=Ut(1-l/n.radius,0,1);if(t.kind==="rgd5"){const u=new P(a.pose.x,a.pose.y+1,a.pose.z).sub(o),d=u.length();let f=1;if(d>.4){u.multiplyScalar(1/d);const g=Lo(o,u,d,this.arena.colliders,this.arena.surfaces);g&&g.dist<d-.45&&(f=.28)}this.applyDamage(t.ownerId,a.id,n.damage*(.32+.68*c)*f,"rgd5",!1,"explosion")}else{const h=Math.round(600+2700*c);if(s&&a.id===s.id){const u=Math.min(h,4200);this.localFlashUntil=Math.max(this.localFlashUntil,e+u),this.ui.flash(u)}else a.flashUntil=Math.max(a.flashUntil,e+h);this.matchKind==="host"&&this.net.broadcast({t:"event",event:{type:"flash",targetId:a.id,durationMs:h}})}}}else if(t.kind==="dm11"){const o={id:`smoke-${t.id}`,x:t.x,y:this.findSurfaceYAt(t.x,t.z,t.y)??Math.max(t.y,9),z:t.z,radius:n.radius,ownerId:t.ownerId,endsAt:i+1e4,kind:"smoke"};this.addFireZone(o),this.matchKind==="host"&&this.net.broadcast({t:"event",event:{type:"fire",fire:o}})}else{const o={id:`fire-${t.id}`,x:t.x,y:this.findSurfaceYAt(t.x,t.z,t.y)??Math.max(t.y,9),z:t.z,radius:n.radius,ownerId:t.ownerId,endsAt:i+6500,kind:"fire"};this.addFireZone(o),this.matchKind==="host"&&this.net.broadcast({t:"event",event:{type:"fire",fire:o}});for(const a of[...this.fighters.values()])a.pose.alive&&Math.hypot(a.pose.x-t.x,a.pose.z-t.z)<=n.radius*.72&&this.applyDamage(t.ownerId,a.id,18,"molotov",!1,"explosion")}}addFireZone(t){this.fires.set(t.id,{...t}),this.ensureZoneVisual(t),this.zoneTickAt.set(t.id,0)}playExplosionFx(t,e,n,i,s){const o=this.localDistance(e,i);this.audio.explosion(t,o>26),this.spawnExplosion(e,n+.35,i,t)}ensureZoneVisual(t){if(this.zoneVisuals.has(t.id)||t.endsAt<=this.hostNow())return;const e=new re;e.position.set(t.x,t.y,t.z);const n=[],i=t.kind==="fire",s=i?7:9,o=Math.random()*Math.PI*2;for(let l=0;l<s;l+=1){const c=o+l/s*Math.PI*2+Math.random()*.7,h=Math.sqrt((l+.5)/s)*t.radius*.62,u=new Rn({map:i?Hn():Ih(),color:i?l%3===0?16765803:l%3===1?16743202:14764057:l%2===0?11055801:8358546,transparent:!0,opacity:i?.8:.72,depthWrite:!1,blending:i?dn:di}),d=new Cn(u),f=i?.5+Math.random()*1.1:.8+Math.random()*1.6;d.position.set(Math.cos(c)*h,f,Math.sin(c)*h);const g=i?1.3+Math.random()*1.2:2.8+Math.random()*1.8;d.scale.set(g,g,1),d.userData.baseY=f,e.add(d),n.push(d)}let a=null;i&&(a=new Wl(16742950,3.4,t.radius*3.4,2),a.position.set(0,1.2,0),e.add(a)),this.scene.add(e),this.zoneVisuals.set(t.id,{group:e,kind:t.kind,sprites:n,light:a,phase:o})}removeZoneVisual(t){const e=this.zoneVisuals.get(t);e&&(this.zoneVisuals.delete(t),this.scene.remove(e.group),ii(e.group))}updateZones(t,e,n){const i=this.hostNow(n);for(const[o,a]of[...this.fires])a.endsAt<=i?(this.fires.delete(o),this.zoneTickAt.delete(o),this.removeZoneVisual(o)):this.ensureZoneVisual(a);for(const o of this.zoneVisuals.values()){o.phase+=t;const a=o.kind==="fire";for(let l=0;l<o.sprites.length;l+=1){const c=o.sprites[l],h=c.userData.baseY??c.position.y;c.position.y=h+Math.sin(o.phase*(a?3.2:.9)+l*1.7)*(a?.28:.18);const u=c.material,d=.72+.28*Math.sin(o.phase*(a?9:1.4)+l*2.1);u.opacity=(a?.78:.66)*d,u.rotation+=t*(a?.7:.25)*(l%2===0?1:-1)}o.light&&(o.light.intensity=3.2*(.78+.22*Math.sin(e*13+o.phase)))}if(this.screen!=="playing")return;if(this.isHost()){for(const o of this.fires.values())if(o.kind==="fire"&&!(n<(this.zoneTickAt.get(o.id)??0))){this.zoneTickAt.set(o.id,n+360);for(const a of[...this.fighters.values()])!a.pose.alive||Math.abs(a.pose.y-o.y)>2.4||Math.hypot(a.pose.x-o.x,a.pose.z-o.z)<=o.radius&&this.applyDamage(o.ownerId,a.id,7,"molotov",!1,"fire")}}const s=this.fighters.get(this.localId);if(s&&s.pose.alive&&Math.random()<t*1.6){for(const o of this.fires.values())if(o.kind==="fire"&&Math.hypot(s.pose.x-o.x,s.pose.z-o.z)<8){this.audio.fireCrackle();break}}}spawnTracer(t,e,n,i){if(i||t.distanceTo(e)<.6)return;const s=new De().setFromPoints([t.clone(),e.clone()]),o=new dh({color:n,transparent:!0,opacity:.82,depthWrite:!1}),a=new fh(s,o);this.scene.add(a),this.effects.push({object:a,life:.11,maxLife:.11,update:l=>{o.opacity=.82*(1-l)}})}spawnExplosion(t,e,n,i){const s=En[i],o=i==="rgd5"?16756832:i==="zarya3"?16777215:i==="dm11"?11055800:16740388,a=new Rn({map:Hn(),color:o,transparent:!0,opacity:.95,depthWrite:!1,blending:dn}),l=new Cn(a);l.position.set(t,e,n);const c=i==="dm11"?s.radius*1.4:s.radius*(i==="molotov"?.9:1.25);l.scale.set(1.4,1.4,1),this.scene.add(l);const h=i==="rgd5"||i==="zarya3"?.5:.7;if(this.effects.push({object:l,life:h,maxLife:h,update:u=>{const d=1.4+(c-1.4)*Math.sqrt(u);l.scale.set(d,d,1),a.opacity=(1-u)*.95}}),i==="rgd5"||i==="zarya3"||i==="molotov"){const u=new Wl(o,9,s.radius*3,2);u.position.set(t,e+.6,n),this.scene.add(u),this.effects.push({object:u,life:.28,maxLife:.28,update:d=>{u.intensity=9*(1-d)}})}}spawnEliminationFx(t){const e=t.team==="SOBR"?5814783:16736856,n=new Rn({map:Hn(),color:e,transparent:!0,opacity:.85,depthWrite:!1,blending:dn}),i=new Cn(n);i.position.set(t.pose.x,t.pose.y+1,t.pose.z),i.scale.set(1.2,1.2,1),this.scene.add(i),this.effects.push({object:i,life:.45,maxLife:.45,update:s=>{const o=1.2+s*2.2;i.scale.set(o,o,1),n.opacity=(1-s)*.85}})}updateEffects(t){for(let e=this.effects.length-1;e>=0;e-=1){const n=this.effects[e];n.life-=t;const i=Ut(1-n.life/Math.max(.001,n.maxLife),0,1);n.update(i,t),n.life<=0&&(this.scene.remove(n.object),n.dispose?.(),ii(n.object),this.effects.splice(e,1))}}localDistance(t,e){const n=this.fighters.get(this.localId);return n?Math.hypot(n.pose.x-t,n.pose.z-e):999}botEye=new P;botTargetVec=new P;botDir=new P;createBotBrain(t,e,n){const i=se[e],s=t.team==="SOBR"?"left":"right";return{home:s,currentPlatform:s,route:[],routeIndex:0,routeGoal:null,roamX:t.pose.x,roamZ:t.pose.z,nextThink:n+350+Math.random()*700,nextTarget:n+250+Math.random()*600,targetId:null,nextFire:n+800+Math.random()*900,burstLeft:0,reloading:!1,reloadUntil:0,nextLoot:n+1500+Math.random()*2e3,lootCrateId:null,nextBuild:n+2200+Math.random()*2200,flashUntil:0,aimYaw:t.pose.yaw,aimPitch:0,stuckX:t.pose.x,stuckZ:t.pose.z,stuckSince:n,skill:.36+Math.random()*.46,nextRoam:n+400+Math.random()*900,weaponId:e,ammoMag:Math.max(1,i.magSize),nextGrenade:n+9e3+Math.random()*8e3,lane:t.spawnSlot%3-1,lootStep:0}}updateBots(t,e){if(!(!this.isHost()||this.screen!=="playing")){for(const n of this.fighters.values())if(!(!n.isBot||!n.pose.alive)){if(!n.bot){const i=n.spawnSlot===1?Jt[n.team].primary[1]:Jt[n.team].primary[0];n.bot=this.createBotBrain(n,i,e)}n.bot&&this.updateBot(n,n.bot,t,e)}}}updateBot(t,e,n,i){const s=t.pose;if(!s.alive)return;const o=se[e.weaponId];if(s.held=e.weaponId,s.vy=0,i<e.flashUntil)return;if(e.reloading&&i>=e.reloadUntil&&(e.reloading=!1,e.ammoMag=o.magSize),i>=e.nextTarget){e.nextTarget=i+330+Math.random()*280;const h=e.targetId;let u=null,d=1/0;this.botEye.set(s.x,s.y+1.44-.36*s.crouch,s.z);for(const f of this.fighters.values()){if(f.id===t.id||f.team===t.team||!f.pose.alive||!f.connected)continue;const g=f.pose.x-s.x,v=f.pose.z-s.z,m=f.pose.y-s.y,p=Math.hypot(g,m,v);if(p>68||p>=d)continue;this.botTargetVec.set(f.pose.x,f.pose.y+1.18-.32*f.pose.crouch,f.pose.z),this.botDir.copy(this.botTargetVec).sub(this.botEye);const b=this.botDir.length();if(b<.05||(this.botDir.multiplyScalar(1/b),Lo(this.botEye,this.botDir,b-.45,this.arena.colliders,this.arena.surfaces)))continue;let _=!1;const R=this.hostNow(i);for(const A of this.fires.values()){if(A.kind!=="smoke"||A.endsAt<=R)continue;const C=Ut((A.x-this.botEye.x)*this.botDir.x+(A.z-this.botEye.z)*this.botDir.z,0,b);if(C>.5&&C<b-1.2){const L=this.botEye.x+this.botDir.x*C-A.x,w=this.botEye.z+this.botDir.z*C-A.z;if(L*L+w*w<A.radius*A.radius*.55){_=!0;break}}}_||(d=p,u=f)}e.targetId=u?u.id:null,e.targetId&&e.targetId!==h&&(e.nextFire=Math.max(e.nextFire,i+240+(1-e.skill)*420))}const a=e.targetId?this.fighters.get(e.targetId):void 0;let l=1/0,c=!1;if(a&&a.pose.alive){const h=s.y+1.44-.36*s.crouch,u=a.pose.y+1.16-.34*a.pose.crouch,d=a.pose.x-s.x,f=a.pose.z-s.z,g=u-h;l=Math.hypot(d,g,f);const v=Math.atan2(-d,-f),m=Math.atan2(g,Math.max(.001,Math.hypot(d,f))),p=1-Math.exp(-n*(5+e.skill*5));e.aimYaw=Ss(e.aimYaw,v,p),e.aimPitch+=(m-e.aimPitch)*p,c=l<=o.range*.96&&Math.abs(Oh(e.aimYaw,v))<.16&&Math.abs(e.aimPitch-m)<.18}if(e.reloading)e.ammoMag=Math.max(0,e.ammoMag);else if(e.ammoMag<=0&&o.magSize>0)e.reloading=!0,e.reloadUntil=i+o.reload*1e3+340,e.burstLeft=0;else if(a&&c&&i>=e.nextFire){e.ammoMag-=1,o.auto&&o.kind!=="sniper"?e.burstLeft<=0?(e.burstLeft=3+Math.floor(Math.random()*4),e.nextFire=i+460+Math.random()*600):(e.burstLeft-=1,e.nextFire=i+o.fireRate*1e3*(1.05+Math.random()*.2)):e.nextFire=i+o.fireRate*1e3*(1.35-e.skill*.35)+240+Math.random()*360;const d=(.011+(1-e.skill)*.04)*(o.kind==="sniper"?.45:1)*(l>22?1.3:1),f=e.aimYaw+(Math.random()*2-1)*d,g=Ut(e.aimPitch,-1.2,1.2)+(Math.random()*2-1)*d;this.botEye.set(s.x,s.y+1.44-.36*s.crouch,s.z);const v=this.viewForward(g,f,this.botDir),m=this.botTargetVec.copy(this.botEye).addScaledVector(v,.8).clone(),p=this.traceShot(t,this.botEye,v,o.range);if(this.spawnTracer(m,p.hitPoint,o.traceColor,!1),this.audio.shoot(e.weaponId,this.localDistance(s.x,s.z)>15),t.fireKick=1,p.targetId){const b=o.kind==="sniper"?Ut(1-p.dist/(o.range*2.5),.7,1):1;this.applyDamage(t.id,p.targetId,o.damage*(p.headshot?o.headMultiplier:1)*b,e.weaponId,p.headshot,"bullet")}if(this.matchKind==="host"){const b={type:"shot",shooterId:t.id,weaponId:e.weaponId,origin:[m.x,m.y,m.z],end:[p.hitPoint.x,p.hitPoint.y,p.hitPoint.z],hit:p.targetId!==null,melee:!1};this.net.broadcast({t:"event",event:b})}e.ammoMag<=0&&(e.reloading=!0,e.reloadUntil=i+o.reload*1e3+340)}if(a&&l>7&&l<26&&i>=e.nextGrenade&&!e.reloading){e.nextGrenade=i+11e3+Math.random()*9e3;const h=Math.random(),u=h<.55?"rgd5":h<.72?"zarya3":h<.87?"dm11":"molotov",d=-Math.sin(e.aimYaw),f=-Math.cos(e.aimYaw),g={id:`g-${t.id}-${++this.grenadeSeq}`,kind:u,ownerId:t.id,x:s.x+d*.55,y:s.y+1.5,z:s.z+f*.55,vx:d*12.5,vy:4.9,vz:f*12.5,fuse:this.hostNow(i)+En[u].fuse*1e3};this.spawnLocalGrenade(g,!1),this.audio.throwItem(),this.matchKind==="host"&&this.net.broadcast({t:"event",event:{type:"grenade",grenade:g}})}if(i>=e.nextBuild&&e.route.length===0){const h=this.findBotBuildSpot(e);if(h)if(Math.hypot(s.x-h.x,s.z-h.z)<3.5&&Math.abs(s.y-h.y)<2.4&&this.arena.blocks.size<Hi){const d={id:h.id,x:h.x,y:h.y,z:h.z,rotY:0,ownerId:t.id};!this.arena.blocks.has(d.id)&&this.isValidBlock(d)&&(this.arena.addBlock(d),this.matchKind==="host"&&this.net.broadcast({t:"event",event:{type:"blockPlaced",block:d}}),e.nextBuild=i+1700+Math.random()*1600,e.nextThink=Math.min(e.nextThink,i+450))}else e.roamX=h.approachX,e.roamZ=h.approachZ,e.lootCrateId=null,e.nextRoam=Math.max(e.nextRoam,i+1300);else e.nextBuild=i+4200}if(e.route.length>0){const h=e.route[Math.min(e.routeIndex,e.route.length-1)];if(!h)e.route=[],e.routeIndex=0,e.routeGoal=null;else{const u=this.botMoveToward(t,e,h.x,h.z,a?3.5:2.9,n);if(Math.hypot(h.x-s.x,h.z-s.z)<.5||u==="arrived")e.routeIndex+=1,e.routeIndex>=e.route.length&&(e.currentPlatform=e.routeGoal??e.currentPlatform,e.route=[],e.routeIndex=0,e.routeGoal=null,e.nextThink=i+240+Math.random()*520,e.nextRoam=i+220);else if(u==="blocked"){const f=this.botPlatformAt(s.x,s.z,s.y);f&&(e.currentPlatform=f),i-e.stuckSince>2400&&(e.stuckSince=i,e.route=[],e.routeIndex=0,e.routeGoal=null)}}}else{const h=e.currentPlatform;if(i>=e.nextLoot&&i>=e.nextThink&&!e.lootCrateId){const u=this.findBotCrateSpot(t,h);u?(e.lootCrateId=u.id,e.roamX=u.x,e.roamZ=u.z,e.nextThink=i+650,e.lootStep=0):e.nextLoot=i+2500}if(e.lootCrateId){const u=this.arena.crates.get(e.lootCrateId);if(!u||u.opened)e.lootCrateId=null,e.lootStep=0,e.nextLoot=i+4200+Math.random()*3200,e.nextThink=i+300;else if(Math.hypot(s.x-u.def.x,s.z-u.def.z)<3.15&&Math.abs(s.y-u.def.y)<2.2)this.hostOpenCrate(u.def.id,t.id,i),e.lootCrateId=null,e.lootStep=0,e.nextLoot=i+4200+Math.random()*3200,e.nextThink=i+320;else if(this.botMoveToward(t,e,e.roamX,e.roamZ,3,n)==="blocked"&&i-e.stuckSince>1300){const g=Nc[u.def.id];if(g&&g.length>1){e.lootStep=(e.lootStep+1)%g.length;const v=g[e.lootStep];e.roamX=v[0],e.roamZ=v[1]}e.stuckSince=i}}if(!e.lootCrateId){if(i>=e.nextThink){e.nextThink=i+850+Math.random()*700;const u=!a||l>16||Math.random()<.3,d=Math.hypot(e.roamX-s.x,e.roamZ-s.z)<.6;u&&(i>=e.nextRoam||d)&&(Math.random()<.6||h===e.home?this.botStartRoute(e)||this.pickBotRoamPoint(t,e):this.pickBotRoamPoint(t,e))}if(e.route.length===0){if(a&&l<22&&i>=e.nextRoam){e.nextRoam=i+750+Math.random()*650;const d=e.lane>=0?1:-1,f=Math.cos(e.aimYaw)*d,g=-Math.sin(e.aimYaw)*d,v=this.botPlatformRect(h);v&&this.botPlatformAt(s.x,s.z,s.y)===h?(e.roamX=Ut(s.x+f*2.6,v.minX,v.maxX),e.roamZ=Ut(s.z+g*2.6,v.minZ,v.maxZ),e.lane=-e.lane):this.pickBotRoamPoint(t,e)}this.botMoveToward(t,e,e.roamX,e.roamZ,a?3:2.55,n)==="blocked"&&i-e.stuckSince>1200&&(this.pickBotRoamPoint(t,e),e.stuckSince=i)}}}Math.hypot(s.x-e.stuckX,s.z-e.stuckZ)>.9&&(e.stuckX=s.x,e.stuckZ=s.z,e.stuckSince=i),s.yaw=e.aimYaw,s.pitch=Ut(e.aimPitch,-1.2,1.2),s.bodyYaw=e.aimYaw,s.crouch=0}botPlatformAt(t,e,n){for(const i of Fs)if(Math.abs(t-i.x)<=i.w/2-.15&&Math.abs(e-i.z)<=i.d/2-.15&&Math.abs(n-i.y)<1.15)return i.id;return null}botPlatformRect(t){const e=Ao[t];if(!e)return null;const n=Math.min(e.w/2-.7,1.4),i=Math.min(e.d/2-.7,1.4);return{minX:e.x-e.w/2+n,maxX:e.x+e.w/2-n,minZ:e.z-e.d/2+i,maxZ:e.z+e.d/2-i}}botSurfaceAt(t,e,n){let i=null;for(const s of this.arena.surfaces)Math.abs(t-s.x)>s.w/2+.42||Math.abs(e-s.z)>s.d/2+.42||Math.abs(s.y-n)>.9||(i===null||s.y>i)&&(i=s.y);return i}botBlocked(t,e,n){for(const s of this.arena.colliders)if(!(n+1.6<=s.minY||n+.3>=s.maxY)&&t+.3>s.minX&&t-.3<s.maxX&&e+.3>s.minZ&&e-.3<s.maxZ)return!0;return!1}botMoveToward(t,e,n,i,s,o){const a=t.pose,l=n-a.x,c=i-a.z,h=Math.hypot(l,c);if(h<.1)return"arrived";const u=l/h,d=c/h,f=Math.min(h,Math.max(1e-4,s*o)),g=(m,p)=>{const b=a.x+m*f,y=a.z+p*f;if(this.botBlocked(b,y,a.y))return!1;const _=this.botSurfaceAt(b,y,a.y);return _===null?!1:(a.x=b,a.z=y,a.y+=Ut(_-a.y,-.25,.25),!0)};let v=g(u,d);if(!v&&Math.abs(u)>.05&&(v=g(u,0)),!v&&Math.abs(d)>.05&&(v=g(0,d)),!v){const m=e.lane>=0?1:-1;v=g(-d*m*.85,u*m*.85)}return e.targetId||(e.aimYaw=Ss(e.aimYaw,Math.atan2(-l,-c),1-Math.exp(-o*7))),v?"moved":"blocked"}pickBotRoamPoint(t,e){e.lootCrateId=null;const n=this.botPlatformRect(e.currentPlatform),i=this.roamPoints[e.currentPlatform];if(i&&i.length>0&&Math.random()<.65){const s=i[Math.floor(Math.random()*i.length)];e.roamX=s[0],e.roamZ=s[1]}else n?(e.roamX=n.minX+Math.random()*(n.maxX-n.minX),e.roamZ=n.minZ+Math.random()*(n.maxZ-n.minZ)):(e.roamX=t.pose.x,e.roamZ=t.pose.z);e.nextRoam=performance.now()+1500+Math.random()*2400}findBotCrateSpot(t,e){const n=Ao[e];if(!n)return null;let i=null,s=1/0;for(const o of this.arena.crates.values()){if(o.opened)continue;const a=o.def;if(Math.abs(a.y-n.y)>.9||Math.abs(a.x-n.x)>n.w/2-.3||Math.abs(a.z-n.z)>n.d/2-.3)continue;const l=Nc[a.id]??[[a.x,a.z]];for(const c of l){const h=Math.hypot(c[0]-t.pose.x,c[1]-t.pose.z);h<s&&(s=h,i={id:a.id,x:c[0],z:c[1]})}}return i}findBotBuildSpot(t){const e=Ao[t.currentPlatform];if(!e)return null;const n=this.botPlatformRect(t.currentPlatform);for(const i of Ea)if(!(i.from!==t.currentPlatform&&i.to!==t.currentPlatform))for(let s=0;s<i.points.length;s+=1){const o=i.points[s],a=`bridge-${i.id}-${s}`;if(this.arena.blocks.has(a))continue;let l=o.x-e.x,c=o.z-e.z;const h=Math.hypot(l,c)||1;return l=o.x-l/h*2.25,c=o.z-c/h*2.25,n&&(l=Ut(l,n.minX,n.maxX),c=Ut(c,n.minZ,n.maxZ)),{id:a,x:o.x,y:o.y,z:o.z,approachX:l,approachZ:c}}return null}botStartRoute(t){const e=t.currentPlatform,n=[];e!=="center"&&n.push("center");for(const s of Fs)s.id!==e&&s.id!=="center"&&n.push(s.id);const i=(()=>{for(const s of n){const o=this.botFindRoute(e,s);if(o&&o.length>0)return t.routeGoal=s,o}return null})();return i?(t.route=i,t.routeIndex=0,t.lootCrateId=null,!0):!1}botFindRoute(t,e){if(t===e)return null;const n=Dc[t],i=Dc[e];if(!n||!i||!bs.nodes.has(n)||!bs.nodes.has(i))return null;const s=[n],o=new Map([[n,null]]);let a=0;for(;a<s.length;){const u=s[a];if(a+=1,u===i)break;const d=bs.edges.get(u)??[];for(const f of d)f.block&&!this.arena.blocks.has(f.block)||!bs.nodes.has(f.to)||o.has(f.to)||(o.set(f.to,u),s.push(f.to))}if(!o.has(i))return null;const l=[];let c=i;for(;c!==null&&c!==n;)l.push(c),c=o.get(c)??null;if(c!==n)return null;l.reverse();const h=[];for(const u of l){const d=bs.nodes.get(u);d&&h.push({x:d.x,z:d.z,y:d.y,kind:d.platform?"roof":"deck",platform:d.platform??void 0})}return h}buildSnapshot(t){const e=this.hostNow(t),n={};for(const s of this.arena.crates.values())n[s.def.id]={opened:s.opened,openedBy:s.openedBy};const i=[];for(const s of this.fighters.values())i.push({id:s.id,name:s.name,team:s.team,isBot:s.isBot,peerId:s.peerId,pose:On(s.pose),kills:s.kills,deaths:s.deaths,ping:s.ping,respawnAt:s.respawnAt,spawnSlot:s.spawnSlot});return{serverTime:e,matchEndsAt:e+Math.max(0,this.matchRemainingMs),scores:{...this.scores},winner:this.winner,fighters:i,crates:n,blocks:[...this.arena.blocks.values()].map(s=>({...s.block})),fires:[...this.fires.values()].map(s=>({...s}))}}sendSnapshot(t){this.matchKind==="host"&&(this.screen==="playing"&&t-this.lastSnapshotSent<110||(this.lastSnapshotSent=t,this.net.broadcast({t:"snapshot",snapshot:this.buildSnapshot(t)})))}acceptWelcome(t,e){this.welcomeTimer!==null&&(window.clearTimeout(this.welcomeTimer),this.welcomeTimer=null);const n=t.snapshot;this.roomBusy=!1,this.matchKind="client",this.localId=t.yourId,this.hostId=t.hostId,this.roomCode=t.roomCode,this.serverOffset=n.serverTime-e,this.clearMatchObjects(),this.arena.resetDynamic(),this.fighters.clear();for(const s of n.fighters){const o=s.id===this.localId,a={id:s.id,name:s.name,team:s.team,isBot:s.isBot,isLocal:o,peerId:s.peerId??(s.isBot?void 0:s.id),pose:On(s.pose),targetPose:o?void 0:On(s.pose),kills:s.kills,deaths:s.deaths,ping:s.ping,connected:!0,spawnSlot:s.spawnSlot??0,respawnAt:s.respawnAt,invulnUntil:e+900,flashUntil:0,inventory:null,model:null,visualKey:"",animPhase:Math.random()*Math.PI*2,walkBlend:0,prevX:s.pose.x,prevZ:s.pose.z,fireKick:0};this.fighters.set(s.id,a)}const i=this.fighters.get(this.localId);if(!i){this.handleJoinRejected("Хост не прислал данные игрока.");return}this.team=i.team,Gi(i.pose.held)&&Jt[this.team].primary.includes(i.pose.held)&&(this.primaryByTeam[this.team]=i.pose.held),this.scores={SOBR:n.scores.SOBR??0,RR:n.scores.RR??0},this.winner=n.winner,this.overtimeUsed=!1,this.matchRemainingMs=Math.max(0,n.matchEndsAt-n.serverTime),this.lastSnapshotSent=0,this.lastStateSent=0,this.nextPingAt=0,this.localPing=0,this.applySnapshotWorld(n,e,!0),this.screen="playing",this.ui.closeEnd(),this.ui.setScoreOpen(!1),this.ui.setRoomBadge(this.roomCode,"client"),this.ui.setMenuBusy(!1),this.ui.setScreen("playing"),this.ui.hideRespawn(),i.pose.alive?this.resetLocalViewFromPose(i.pose,e):(this.localInventory=this.createInventory(this.team),this.onLocalDeathVisual(this.respawnTitle)),this.ui.toast(`Комната ${this.roomCode} · команда ${Jt[this.team].short}`,"good",2800)}applySnapshotWorld(t,e,n){for(const a of Object.keys(t.crates)){const l=t.crates[a];if(!l)continue;const c=this.arena.crates.get(a);c&&(c.opened!==l.opened||c.openedBy!==l.openedBy)&&this.arena.setCrateState(a,l.opened,l.openedBy)}const i=new Set;for(const a of t.blocks)this.isValidBlock(a)&&(i.add(a.id),!this.arena.blocks.has(a.id)&&this.arena.blocks.size<Hi&&this.arena.addBlock(a));if(n)for(const a of[...this.arena.blocks.keys()])i.has(a)||this.arena.removeBlock(a);const s=new Set,o=this.hostNow(e);for(const a of t.fires){if(!a||typeof a.id!="string"||a.kind!=="fire"&&a.kind!=="smoke"||![a.x,a.y,a.z,a.endsAt].every(Number.isFinite)||(s.add(a.id),a.endsAt<=o))continue;const l=this.fires.get(a.id);l?l.endsAt=a.endsAt:this.addFireZone(a)}if(n)for(const[a]of[...this.fires])s.has(a)||(this.fires.delete(a),this.zoneTickAt.delete(a),this.removeZoneVisual(a))}syncRosterFromSnapshot(t,e){if(this.matchKind!=="client"||this.screen!=="playing")return;this.serverOffset=t.serverTime-e;const n=new Set;for(const i of t.fighters){n.add(i.id);let s=this.fighters.get(i.id);if(!s){const o=i.id===this.localId;s={id:i.id,name:i.name,team:i.team,isBot:i.isBot,isLocal:o,peerId:i.peerId??(i.isBot?void 0:i.id),pose:On(i.pose),targetPose:o?void 0:On(i.pose),kills:i.kills,deaths:i.deaths,ping:i.ping,connected:!0,spawnSlot:i.spawnSlot??0,respawnAt:i.respawnAt,invulnUntil:e+600,flashUntil:0,inventory:null,model:null,visualKey:"",animPhase:Math.random()*Math.PI*2,walkBlend:0,prevX:i.pose.x,prevZ:i.pose.z,fireKick:0},this.fighters.set(i.id,s)}if(s.name=i.name,s.team=i.team,s.isBot=i.isBot,s.kills=i.kills,s.deaths=i.deaths,s.ping=i.ping,typeof i.spawnSlot=="number"&&(s.spawnSlot=i.spawnSlot),s.isLocal){const o=s.pose.alive;s.pose.hp=i.pose.hp,s.pose.armor=i.pose.armor,i.pose.alive?o?s.respawnAt=0:(s.respawnAt<=0||this.hostNow(e)>=s.respawnAt-100)&&(s.respawnAt=0,this.resetLocalViewFromPose(i.pose,e),this.ui.hideRespawn(),this.ui.toast("Возрождение на стартовой крыше","info",1600)):(i.respawnAt>0&&(s.respawnAt=i.respawnAt),o&&(s.pose.alive=!1,s.pose.hp=0,s.pose.vy=0,s.respawnAt<=0&&(s.respawnAt=this.hostNow(e)+zi*1e3),this.onLocalDeathVisual(this.respawnTitle)))}else s.respawnAt=i.respawnAt,s.targetPose=On(i.pose),s.pose.alive=i.pose.alive,s.pose.hp=i.pose.hp,s.pose.armor=i.pose.armor,s.pose.held=i.pose.held,s.pose.skinId=i.pose.skinId,s.pose.grenadeId=i.pose.grenadeId,s.pose.slot=i.pose.slot,s.pose.crouch=i.pose.crouch,i.pose.alive||(s.fireKick=0)}for(const[i,s]of[...this.fighters])n.has(i)||s.isLocal||(this.removeFighterModel(s),this.fighters.delete(i));this.scores={SOBR:t.scores.SOBR??0,RR:t.scores.RR??0},this.matchRemainingMs=Math.max(0,t.matchEndsAt-t.serverTime),this.applySnapshotWorld(t,e,!0),t.winner!==null&&this.winner===null&&this.endMatch(t.winner,e)}handleWireEvent(t,e){const n=performance.now();if(!(!t||typeof t!="object"))switch(t.type){case"shot":{if(e&&t.shooterId!==e)return;const i=this.fighters.get(t.shooterId);if(!i)return;if(t.shooterId!==this.localId&&(i.fireKick=1,Gi(t.weaponId)&&Array.isArray(t.origin)&&Array.isArray(t.end))){const s=new P(t.origin[0],t.origin[1],t.origin[2]),o=new P(t.end[0],t.end[1],t.end[2]);[s.x,s.y,s.z,o.x,o.y,o.z].every(Number.isFinite)&&(this.spawnTracer(s,o,se[t.weaponId].traceColor,!!t.melee),t.melee?this.localDistance(i.pose.x,i.pose.z)<12&&this.audio.knife():this.audio.shoot(t.weaponId,this.localDistance(i.pose.x,i.pose.z)>15))}this.matchKind==="host"&&e&&this.net.broadcast({t:"event",event:t},e);return}case"hitRequest":{if(this.matchKind!=="host"||!e||t.attackerId!==e||!Gi(t.weaponId))return;const i=this.fighters.get(t.attackerId),s=this.fighters.get(t.targetId);if(!i||!s||!i.pose.alive||!s.pose.alive||i.team===s.team)return;const o=se[t.weaponId];if(Math.hypot(s.pose.x-i.pose.x,s.pose.z-i.pose.z)>o.range*1.4+3)return;const l=o.damage*(t.headshot?o.headMultiplier:1)*1.3+2,c=Ut(Number(t.damage)||0,0,l);if(c<=0)return;this.applyDamage(t.attackerId,t.targetId,c,t.weaponId,!!t.headshot,"bullet");return}case"damage":{if(this.matchKind!=="client")return;const i=this.fighters.get(t.targetId);if(!i)return;const s=this.hostNow(n),o=i.pose.hp,a=i.pose.armor;if(i.pose.hp=Ut(Number(t.hp)||0,0,100),i.pose.armor=Ut(Number(t.armor)||0,0,100),t.killed&&i.pose.alive){if(i.pose.alive=!1,i.pose.hp=0,i.pose.vy=0,i.deaths+=1,i.respawnAt=s+zi*1e3,this.spawnEliminationFx(i),i.isLocal){const l=this.fighters.get(t.attackerId),c=l&&l.id!==i.id?`Вас ликвидировал ${l.name}`:"Вы ликвидированы";this.respawnTitle=c,this.onLocalDeathVisual(c),this.audio.hurt(),this.ui.damagePulse()}}else i.pose.alive&&(i.pose.hp<o||i.pose.armor<a)&&i.isLocal&&(this.audio.hurt(),this.ui.damagePulse());t.attackerId===this.localId&&t.targetId!==this.localId&&(this.audio.hit(!!t.headshot),this.ui.hitmark(!!t.headshot,!!t.killed));return}case"crateRequest":{if(this.matchKind!=="host"||!e||t.byId!==e)return;this.hostOpenCrate(t.crateId,e,n);return}case"crateOpened":{if(this.matchKind!=="client")return;const i=this.arena.crates.get(t.crateId);if(!i)return;if(this.arena.setCrateState(t.crateId,!0,t.byId),t.byId===this.localId&&this.localInventory){const s=this.applyLoot(this.localInventory,i.def.loot,this.team,n);this.audio.crate(),this.audio.pickup(),this.ui.toast(`Открыто: ${i.def.title} · ${s||t.lootText}`,"good",2800),this.openCandidateId=null}else this.localDistance(i.def.x,i.def.z)<12&&this.audio.crate();return}case"blockRequest":{if(this.matchKind!=="host"||!e)return;const i=t.block;if(!i||i.ownerId!==e||!this.isValidBlock(i)||this.arena.blocks.has(i.id)||this.arena.blocks.size>=Hi)return;this.arena.addBlock(i),this.net.broadcast({t:"event",event:{type:"blockPlaced",block:i}},e);return}case"blockPlaced":{const i=t.block;if(!this.isValidBlock(i))return;!this.arena.blocks.has(i.id)&&this.arena.blocks.size<Hi&&(this.arena.addBlock(i),this.localDistance(i.x,i.z)<12&&this.audio.pickup());return}case"grenade":{const i=t.grenade;if(!i||typeof i.id!="string"||!Uo(i.kind)||![i.x,i.y,i.z,i.vx,i.vy,i.vz,i.fuse].every(Number.isFinite)||e&&i.ownerId!==e)return;this.spawnLocalGrenade(i,!1),this.matchKind==="host"&&e&&this.net.broadcast({t:"event",event:{type:"grenade",grenade:i}},e);return}case"explode":{if(this.matchKind==="host")return;this.removeGrenade(t.id),Uo(t.kind)&&[t.x,t.y,t.z].every(Number.isFinite)&&this.playExplosionFx(t.kind,t.x,t.y,t.z,n);return}case"fire":{const i=t.fire;if(!i||typeof i.id!="string"||i.kind!=="fire"&&i.kind!=="smoke"||![i.x,i.y,i.z,i.endsAt].every(Number.isFinite))return;this.addFireZone(i);return}case"flash":{if(this.matchKind!=="client")return;const i=Ut(Number(t.durationMs)||0,0,4500);if(i<=0)return;if(t.targetId===this.localId)this.localFlashUntil=Math.max(this.localFlashUntil,n+i),this.ui.flash(i);else{const s=this.fighters.get(t.targetId);s&&(s.flashUntil=Math.max(s.flashUntil,n+i))}return}case"fall":{if(this.matchKind==="host"){e&&t.victimId===e&&this.killByFall(t.victimId,n);return}const i=this.fighters.get(t.victimId);if(!i||!i.pose.alive)return;i.pose.alive=!1,i.pose.hp=0,i.pose.armor=0,i.pose.vy=0,i.deaths+=1,i.respawnAt=this.hostNow(n)+zi*1e3,this.spawnEliminationFx(i),i.isLocal&&(this.respawnTitle="Вы сорвались в пустоту",this.onLocalDeathVisual(this.respawnTitle));return}}}updateFighterVisuals(t,e){for(const n of this.fighters.values()){if(n.isLocal||!n.pose.alive||this.screen==="menu"){n.model&&(n.model.visible=!1);continue}if(!n.model){const d=Tv(n.team);d.traverse(f=>{const g=f;g.isMesh&&(g.castShadow=$a,g.receiveShadow=!0)}),this.scene.add(d),n.model=d,n.visualKey="",n.prevX=n.pose.x,n.prevZ=n.pose.z}const i=n.pose;if(n.targetPose){const d=n.targetPose,f=1-Math.exp(-t*13);i.x+=(d.x-i.x)*f,i.y+=(d.y-i.y)*f,i.z+=(d.z-i.z)*f,i.yaw=Ss(i.yaw,d.yaw,f),i.bodyYaw=Ss(i.bodyYaw,d.bodyYaw,f),i.pitch+=(d.pitch-i.pitch)*f,i.vy=d.vy}const s=n.model;s.visible=!0;const o=Fh(s),a=Ut(i.crouch,0,1),l=t>1e-4?Math.hypot(i.x-n.prevX,i.z-n.prevZ)/t:0;n.prevX=i.x,n.prevZ=i.z;const c=Ut(l/4.2,0,1.15);n.walkBlend+=(c-n.walkBlend)*Math.min(1,t*10),n.animPhase+=t*(2.2+l*1.85),n.fireKick*=Math.exp(-t*9);const h=Math.sin(n.animPhase)*.72*n.walkBlend;o.legL.rotation.x=h+a*.35,o.legR.rotation.x=-h-a*.35,o.body.scale.y=1-.24*a,o.body.position.y=0,o.torso.position.y=Math.abs(Math.sin(n.animPhase))*.025*n.walkBlend,o.head.rotation.x=Ut(i.pitch,-.85,.85)*.75,o.armL.rotation.x=1.08+Math.sin(n.animPhase)*.07*n.walkBlend-n.fireKick*.16,o.armR.rotation.x=1.08-Math.sin(n.animPhase)*.07*n.walkBlend-n.fireKick*.22,s.position.set(i.x,i.y,i.z),s.rotation.y=i.bodyYaw;const u=`${n.team}|${i.held}|${i.skinId}|${i.grenadeId}`;if(u!==n.visualKey){n.visualKey=u;const d=Gi(i.held)?i.held:n.team==="SOBR"?"akr12":"ak47";Av(s,n.team,i.held,d,Uc(i.skinId),i.grenadeId)}}}updateHud(t){const e=this.fighters.get(this.localId),n=this.localInventory;if(!e||!n)return;const i=this.currentHeld(),s=this.currentSkinId(i),o=i==="grenade"||i==="blocks"?null:this.skinFamilyOf(i),a=o?Cr[o].find(O=>O.id===s)?.name??"Стандарт":"Стандарт";let l="Настилы",c="",h="",u="";if(i==="grenade"){const O=this.currentGrenadeId();l=En[O].name,c=String(n.grenades[O]??0),h="шт.",u="сменить тип — нажать слот ещё раз"}else if(i==="blocks")l="Строительные настилы",c=String(n.blocks),h="шт.",u="мост 3×3 м до соседней крыши";else{const O=se[i];if(l=O.name,O.kind==="knife")c="∞",h="",u="ближний бой";else{const K=n.ammo[i]??{mag:0,reserve:0};c=String(K.mag),h=String(K.reserve),u=`запас · ${Math.floor(K.reserve/Math.max(1,O.magSize))} маг.`}}const d=n.primaryId,f=se[d],g=n.ammo[d]??{mag:0,reserve:0},v=Jt[this.team].pistol,m=se[v],p=n.ammo[v]??{mag:0,reserve:0},b=this.currentGrenadeId();let y=0,_=0;for(const O of this.fighters.values())O.pose.alive&&(O.team==="SOBR"?y+=1:_+=1);const R=i==="grenade"||i==="blocks"?null:se[i].kind;let A="Огонь",C="✹";i==="grenade"?(A="Бросок",C="●"):i==="blocks"?(A="Поставить",C="▤"):R==="knife"&&(A="Удар",C="◆");let L="Прицел",w="⌖";i==="blocks"?(L="Настил",w="▤"):R==="sniper"&&(L="Оптика");const M=this.openCandidateId?this.arena.crates.get(this.openCandidateId):null,I=M&&M.def.title.split("·").pop()?.trim()||"ящик",V=R==="sniper"&&this.aimRequested&&this.adsBlend>.55&&!this.reloading&&e.pose.alive&&!this.ui.isScoreOpen&&t>=this.inspectUntil,k={team:this.team,health:e.pose.hp,maxHealth:100,armor:e.pose.armor,maxArmor:this.team==="SOBR"?100:0,alive:e.pose.alive,itemName:l,skinName:a,ammoMag:c,ammoReserve:h,spareMags:u,reloading:this.reloading,slot:this.slot,primaryLabel:f.name,primaryCount:`${g.mag}/${g.reserve}`,primaryIcon:f.kind==="sniper"?"⌖":"▰",primaryEmpty:g.mag+g.reserve<=0,pistolLabel:m.name,pistolCount:`${p.mag}/${p.reserve}`,grenadeLabel:"Гранаты",grenadeCount:String(n.grenades[b]??0),blocksCount:String(n.blocks),blocksEmpty:n.blocks<=0,aliveSobr:y,aliveRr:_,scoreSobr:this.scores.SOBR,scoreRr:this.scores.RR,clock:Hv(this.matchRemainingMs),openPrompt:this.openCandidateId!==null&&!this.ui.isScoreOpen,openPromptText:I,scope:V,fireLabel:A,fireIcon:C,aimLabel:L,aimIcon:w,crosshairGap:Ut(5+this.bloom*10+this.currentMoveSpeed*.85,4,22),crosshairVisible:e.pose.alive&&!this.ui.isScoreOpen&&!V};if(this.ui.setHud(k),!e.pose.alive&&this.screen==="playing"){const O=Math.max(0,(e.respawnAt-this.hostNow(t))/1e3);this.ui.showRespawn(this.respawnTitle,O)}else this.ui.hideRespawn()}}const vi=document.getElementById("app")??document.body;let Ki=Math.max(1,vi.clientWidth||window.innerWidth),Zi=Math.max(1,vi.clientHeight||window.innerHeight);const $e=new jg({antialias:sv,alpha:!1,powerPreference:"high-performance",stencil:!1});$e.setPixelRatio(Math.min(window.devicePixelRatio||1,Ph));$e.setSize(Ki,Zi,!1);$e.shadowMap.enabled=$a;$e.shadowMap.type=zc;$e.outputColorSpace=Be;$e.toneMapping=Vc;$e.toneMappingExposure=1.05;$e.domElement.setAttribute("aria-label","Скай Ган — 3D-шутер на крышах");vi.appendChild($e.domElement);const ja=new Sd;ja.name="SkyGunWorld";const ks=new Ye(72,Ki/Zi,.06,420);ks.name="PlayCamera";const Bh=new Gv(vi,ja,ks),zh=Qg({scene:ja,camera:ks,renderer:$e});Bh.onBridgeMode(zh.getMode());let oi=He==="low"?.9:1;const Hh=()=>{const r=Math.min(window.devicePixelRatio||1,Ph);$e.setPixelRatio(Math.max(.5,r*oi))},Ja=()=>{Ki=Math.max(1,vi.clientWidth||window.innerWidth),Zi=Math.max(1,vi.clientHeight||window.innerHeight),ks.aspect=Ki/Zi,ks.updateProjectionMatrix(),Hh(),$e.setSize(Ki,Zi,!1)};window.addEventListener("resize",Ja);window.addEventListener("orientationchange",Ja);let Fc=null;typeof ResizeObserver<"u"&&(Fc=new ResizeObserver(Ja),Fc.observe(vi));let kc=performance.now(),Oc=!1,Sr=0,No=0;function Wv(r){if(r<=0||r>.25||document.hidden||(Sr+=r,No+=1,Sr<1.5))return;const t=Sr/No;Sr=0,No=0;let e=oi;t>1/42?e=Math.max(rv,oi*.84):t<1/56&&oi<1&&(e=Math.min(1,oi+.07)),!(Math.abs(e-oi)<.005)&&(oi=e,Hh(),$e.setSize(Ki,Zi,!1))}function Xv(){const r=document.getElementById("summer-loader");if(!r)return;r.classList.add("is-hidden"),r.setAttribute("aria-hidden","true");const t=()=>{r.parentNode&&r.remove()};r.addEventListener("transitionend",t,{once:!0}),window.setTimeout(t,320)}function Vh(r){requestAnimationFrame(Vh);const t=(r-kc)/1e3;kc=r,zh.tick(t,(e,n)=>{Bh.update(e,n)}),Wv(t),Oc||(Oc=!0,Xv())}requestAnimationFrame(Vh);
