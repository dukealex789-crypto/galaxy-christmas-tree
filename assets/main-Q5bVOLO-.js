(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ad="170",c_=0,Bf=1,h_=2,Ym=1,u_=2,Hi=3,xs=0,Sn=1,Pn=2,vs=0,Fr=1,nn=2,Nf=3,Of=4,d_=5,ks=100,f_=101,p_=102,m_=103,g_=104,__=200,v_=201,y_=202,x_=203,Gh=204,Vh=205,S_=206,M_=207,w_=208,b_=209,E_=210,T_=211,A_=212,C_=213,P_=214,Wh=0,Xh=1,qh=2,Gr=3,Yh=4,jh=5,$h=6,Kh=7,ld=0,R_=1,L_=2,$i=0,I_=1,D_=2,U_=3,k_=4,F_=5,B_=6,N_=7,jm=300,Vr=301,Wr=302,Zh=303,Jh=304,Yl=306,Qh=1e3,Wi=1001,tu=1002,Rn=1003,O_=1004,Ea=1005,Qe=1006,bc=1007,Xi=1008,wi=1009,$m=1010,Km=1011,ea=1012,cd=1013,$s=1014,vi=1015,ao=1016,hd=1017,ud=1018,Xr=1020,Zm=35902,Jm=1021,Qm=1022,Yn=1023,tg=1024,eg=1025,Br=1026,qr=1027,ng=1028,dd=1029,ig=1030,fd=1031,pd=1033,yl=33776,xl=33777,Sl=33778,Ml=33779,eu=35840,nu=35841,iu=35842,su=35843,ru=36196,ou=37492,au=37496,lu=37808,cu=37809,hu=37810,uu=37811,du=37812,fu=37813,pu=37814,mu=37815,gu=37816,_u=37817,vu=37818,yu=37819,xu=37820,Su=37821,wl=36492,Mu=36494,wu=36495,sg=36283,bu=36284,Eu=36285,Tu=36286,z_=3200,H_=3201,rg=0,G_=1,gs="",Ke="srgb",lo="srgb-linear",jl="linear",de="srgb",ar=7680,zf=519,V_=512,W_=513,X_=514,og=515,q_=516,Y_=517,j_=518,$_=519,Au=35044,K_=35048,qi="300 es",Yi=2e3,Ll=2001;class co{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Hf=1234567;const Xo=Math.PI/180,na=180/Math.PI;function xi(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]+"-"+on[t&255]+on[t>>8&255]+"-"+on[t>>16&15|64]+on[t>>24&255]+"-"+on[e&63|128]+on[e>>8&255]+"-"+on[e>>16&255]+on[e>>24&255]+on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]).toLowerCase()}function Ze(n,t,e){return Math.max(t,Math.min(e,n))}function md(n,t){return(n%t+t)%t}function Z_(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function J_(n,t,e){return n!==t?(e-n)/(t-n):0}function qo(n,t,e){return(1-e)*n+e*t}function Q_(n,t,e,i){return qo(n,t,1-Math.exp(-e*i))}function tv(n,t=1){return t-Math.abs(md(n,t*2)-t)}function ev(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function nv(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function iv(n,t){return n+Math.floor(Math.random()*(t-n+1))}function sv(n,t){return n+Math.random()*(t-n)}function rv(n){return n*(.5-Math.random())}function ov(n){n!==void 0&&(Hf=n);let t=Hf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function av(n){return n*Xo}function lv(n){return n*na}function cv(n){return(n&n-1)===0&&n!==0}function hv(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function uv(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function dv(n,t,e,i,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),d=r((t-i)/2),u=o((t-i)/2),f=r((i-t)/2),p=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*d,l*u,a*c);break;case"YZY":n.set(l*u,a*h,l*d,a*c);break;case"ZXZ":n.set(l*d,l*u,a*h,a*c);break;case"XZX":n.set(a*h,l*p,l*f,a*c);break;case"YXY":n.set(l*f,a*h,l*p,a*c);break;case"ZYZ":n.set(l*p,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function si(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function he(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Hs={DEG2RAD:Xo,RAD2DEG:na,generateUUID:xi,clamp:Ze,euclideanModulo:md,mapLinear:Z_,inverseLerp:J_,lerp:qo,damp:Q_,pingpong:tv,smoothstep:ev,smootherstep:nv,randInt:iv,randFloat:sv,randFloatSpread:rv,seededRandom:ov,degToRad:av,radToDeg:lv,isPowerOfTwo:cv,ceilPowerOfTwo:hv,floorPowerOfTwo:uv,setQuaternionFromProperEuler:dv,normalize:he,denormalize:si};class nt{constructor(t=0,e=0){nt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Ze(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class jt{constructor(t,e,i,s,r,o,a,l,c){jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],p=i[8],g=s[0],_=s[3],m=s[6],w=s[1],x=s[4],y=s[7],T=s[2],v=s[5],b=s[8];return r[0]=o*g+a*w+l*T,r[3]=o*_+a*x+l*v,r[6]=o*m+a*y+l*b,r[1]=c*g+h*w+d*T,r[4]=c*_+h*x+d*v,r[7]=c*m+h*y+d*b,r[2]=u*g+f*w+p*T,r[5]=u*_+f*x+p*v,r[8]=u*m+f*y+p*b,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,p=e*d+i*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/p;return t[0]=d*g,t[1]=(s*c-h*i)*g,t[2]=(a*i-s*o)*g,t[3]=u*g,t[4]=(h*e-s*l)*g,t[5]=(s*r-a*e)*g,t[6]=f*g,t[7]=(i*l-c*e)*g,t[8]=(o*e-i*r)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ec.makeScale(t,e)),this}rotate(t){return this.premultiply(Ec.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ec.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ec=new jt;function ag(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Il(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function fv(){const n=Il("canvas");return n.style.display="block",n}const Gf={};function zo(n){n in Gf||(Gf[n]=!0,console.warn(n))}function pv(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function mv(n){const t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function gv(n){const t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ne={enabled:!0,workingColorSpace:lo,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===de&&(n.r=Ki(n.r),n.g=Ki(n.g),n.b=Ki(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===de&&(n.r=Nr(n.r),n.g=Nr(n.g),n.b=Nr(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===gs?jl:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Ki(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Nr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const Vf=[.64,.33,.3,.6,.15,.06],Wf=[.2126,.7152,.0722],Xf=[.3127,.329],qf=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yf=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ne.define({[lo]:{primaries:Vf,whitePoint:Xf,transfer:jl,toXYZ:qf,fromXYZ:Yf,luminanceCoefficients:Wf,workingColorSpaceConfig:{unpackColorSpace:Ke},outputColorSpaceConfig:{drawingBufferColorSpace:Ke}},[Ke]:{primaries:Vf,whitePoint:Xf,transfer:de,toXYZ:qf,fromXYZ:Yf,luminanceCoefficients:Wf,outputColorSpaceConfig:{drawingBufferColorSpace:Ke}}});let lr;class _v{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{lr===void 0&&(lr=Il("canvas")),lr.width=t.width,lr.height=t.height;const i=lr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=lr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Il("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ki(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ki(e[i]/255)*255):e[i]=Ki(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let vv=0;class lg{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:vv++}),this.uuid=xi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Tc(s[o].image)):r.push(Tc(s[o]))}else r=Tc(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function Tc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?_v.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let yv=0;class ze extends co{constructor(t=ze.DEFAULT_IMAGE,e=ze.DEFAULT_MAPPING,i=Wi,s=Wi,r=Qe,o=Xi,a=Yn,l=wi,c=ze.DEFAULT_ANISOTROPY,h=gs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yv++}),this.uuid=xi(),this.name="",this.source=new lg(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==jm)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Qh:t.x=t.x-Math.floor(t.x);break;case Wi:t.x=t.x<0?0:1;break;case tu:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Qh:t.y=t.y-Math.floor(t.y);break;case Wi:t.y=t.y<0?0:1;break;case tu:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ze.DEFAULT_IMAGE=null;ze.DEFAULT_MAPPING=jm;ze.DEFAULT_ANISOTROPY=1;class fe{constructor(t=0,e=0,i=0,s=1){fe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],g=l[2],_=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-g)<.01&&Math.abs(p-_)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+g)<.1&&Math.abs(p+_)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(c+1)/2,y=(f+1)/2,T=(m+1)/2,v=(h+u)/4,b=(d+g)/4,E=(p+_)/4;return x>y&&x>T?x<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(x),s=v/i,r=b/i):y>T?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=v/s,r=E/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=b/r,s=E/r),this.set(i,s,r,e),this}let w=Math.sqrt((_-p)*(_-p)+(d-g)*(d-g)+(u-h)*(u-h));return Math.abs(w)<.001&&(w=1),this.x=(_-p)/w,this.y=(d-g)/w,this.z=(u-h)/w,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class xv extends co{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e);const s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qe,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new ze(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new lg(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ss extends xv{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class cg extends ze{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Sv extends ze{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ua{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3];const u=r[o+0],f=r[o+1],p=r[o+2],g=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=p,t[e+3]=g;return}if(d!==g||l!==u||c!==f||h!==p){let _=1-a;const m=l*u+c*f+h*p+d*g,w=m>=0?1:-1,x=1-m*m;if(x>Number.EPSILON){const T=Math.sqrt(x),v=Math.atan2(T,m*w);_=Math.sin(_*v)/T,a=Math.sin(a*v)/T}const y=a*w;if(l=l*_+u*y,c=c*_+f*y,h=h*_+p*y,d=d*_+g*y,_===1-a){const T=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=T,c*=T,h*=T,d*=T}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,o){const a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[o],u=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*d+l*f-c*u,t[e+1]=l*p+h*u+c*d-a*f,t[e+2]=c*p+h*f+a*u-l*d,t[e+3]=h*p-a*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),d=a(r/2),u=l(i/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+a+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>d){const f=2*Math.sqrt(1+i-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){const f=2*Math.sqrt(1+a-i-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ze(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*d+this._w*u,this._x=i*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class R{constructor(t=0,e=0,i=0){R.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(jf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(jf.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),d=2*(r*i-o*e);return this.x=e+l*c+o*d-a*h,this.y=i+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ac.copy(this).projectOnVector(t),this.sub(Ac)}reflect(t){return this.sub(Ac.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Ze(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ac=new R,jf=new ua;class da{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Qn):Qn.fromBufferAttribute(r,o),Qn.applyMatrix4(t.matrixWorld),this.expandByPoint(Qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ta.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ta.copy(i.boundingBox)),Ta.applyMatrix4(t.matrixWorld),this.union(Ta)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Qn),Qn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(To),Aa.subVectors(this.max,To),cr.subVectors(t.a,To),hr.subVectors(t.b,To),ur.subVectors(t.c,To),is.subVectors(hr,cr),ss.subVectors(ur,hr),Ts.subVectors(cr,ur);let e=[0,-is.z,is.y,0,-ss.z,ss.y,0,-Ts.z,Ts.y,is.z,0,-is.x,ss.z,0,-ss.x,Ts.z,0,-Ts.x,-is.y,is.x,0,-ss.y,ss.x,0,-Ts.y,Ts.x,0];return!Cc(e,cr,hr,ur,Aa)||(e=[1,0,0,0,1,0,0,0,1],!Cc(e,cr,hr,ur,Aa))?!1:(Ca.crossVectors(is,ss),e=[Ca.x,Ca.y,Ca.z],Cc(e,cr,hr,ur,Aa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Ui=[new R,new R,new R,new R,new R,new R,new R,new R],Qn=new R,Ta=new da,cr=new R,hr=new R,ur=new R,is=new R,ss=new R,Ts=new R,To=new R,Aa=new R,Ca=new R,As=new R;function Cc(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){As.fromArray(n,r);const a=s.x*Math.abs(As.x)+s.y*Math.abs(As.y)+s.z*Math.abs(As.z),l=t.dot(As),c=e.dot(As),h=i.dot(As);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Mv=new da,Ao=new R,Pc=new R;class $l{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Mv.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ao.subVectors(t,this.center);const e=Ao.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ao,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Pc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ao.copy(t.center).add(Pc)),this.expandByPoint(Ao.copy(t.center).sub(Pc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ki=new R,Rc=new R,Pa=new R,rs=new R,Lc=new R,Ra=new R,Ic=new R;class Kl{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ki)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ki.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ki.copy(this.origin).addScaledVector(this.direction,e),ki.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Rc.copy(t).add(e).multiplyScalar(.5),Pa.copy(e).sub(t).normalize(),rs.copy(this.origin).sub(Rc);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Pa),a=rs.dot(this.direction),l=-rs.dot(Pa),c=rs.lengthSq(),h=Math.abs(1-o*o);let d,u,f,p;if(h>0)if(d=o*l-a,u=o*a-l,p=r*h,d>=0)if(u>=-p)if(u<=p){const g=1/h;d*=g,u*=g,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Rc).addScaledVector(Pa,u),f}intersectSphere(t,e){ki.subVectors(t.center,this.origin);const i=ki.dot(this.direction),s=ki.dot(ki)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ki)!==null}intersectTriangle(t,e,i,s,r){Lc.subVectors(e,t),Ra.subVectors(i,t),Ic.crossVectors(Lc,Ra);let o=this.direction.dot(Ic),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;rs.subVectors(this.origin,t);const l=a*this.direction.dot(Ra.crossVectors(rs,Ra));if(l<0)return null;const c=a*this.direction.dot(Lc.cross(rs));if(c<0||l+c>o)return null;const h=-a*rs.dot(Ic);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class me{constructor(t,e,i,s,r,o,a,l,c,h,d,u,f,p,g,_){me.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,d,u,f,p,g,_)}set(t,e,i,s,r,o,a,l,c,h,d,u,f,p,g,_){const m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=p,m[11]=g,m[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new me().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/dr.setFromMatrixColumn(t,0).length(),r=1/dr.setFromMatrixColumn(t,1).length(),o=1/dr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const u=o*h,f=o*d,p=a*h,g=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=u-g*c,e[9]=-a*l,e[2]=g-u*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){const u=l*h,f=l*d,p=c*h,g=c*d;e[0]=u+g*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=g+u*a,e[10]=o*l}else if(t.order==="ZXY"){const u=l*h,f=l*d,p=c*h,g=c*d;e[0]=u-g*a,e[4]=-o*d,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=g-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const u=o*h,f=o*d,p=a*h,g=a*d;e[0]=l*h,e[4]=p*c-f,e[8]=u*c+g,e[1]=l*d,e[5]=g*c+u,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const u=o*l,f=o*c,p=a*l,g=a*c;e[0]=l*h,e[4]=g-u*d,e[8]=p*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*d+p,e[10]=u-g*d}else if(t.order==="XZY"){const u=o*l,f=o*c,p=a*l,g=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+g,e[5]=o*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=a*h,e[10]=g*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(wv,t,bv)}lookAt(t,e,i){const s=this.elements;return bn.subVectors(t,e),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),os.crossVectors(i,bn),os.lengthSq()===0&&(Math.abs(i.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),os.crossVectors(i,bn)),os.normalize(),La.crossVectors(bn,os),s[0]=os.x,s[4]=La.x,s[8]=bn.x,s[1]=os.y,s[5]=La.y,s[9]=bn.y,s[2]=os.z,s[6]=La.z,s[10]=bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],p=i[2],g=i[6],_=i[10],m=i[14],w=i[3],x=i[7],y=i[11],T=i[15],v=s[0],b=s[4],E=s[8],M=s[12],S=s[1],C=s[5],D=s[9],I=s[13],k=s[2],z=s[6],O=s[10],Y=s[14],G=s[3],it=s[7],rt=s[11],Z=s[15];return r[0]=o*v+a*S+l*k+c*G,r[4]=o*b+a*C+l*z+c*it,r[8]=o*E+a*D+l*O+c*rt,r[12]=o*M+a*I+l*Y+c*Z,r[1]=h*v+d*S+u*k+f*G,r[5]=h*b+d*C+u*z+f*it,r[9]=h*E+d*D+u*O+f*rt,r[13]=h*M+d*I+u*Y+f*Z,r[2]=p*v+g*S+_*k+m*G,r[6]=p*b+g*C+_*z+m*it,r[10]=p*E+g*D+_*O+m*rt,r[14]=p*M+g*I+_*Y+m*Z,r[3]=w*v+x*S+y*k+T*G,r[7]=w*b+x*C+y*z+T*it,r[11]=w*E+x*D+y*O+T*rt,r[15]=w*M+x*I+y*Y+T*Z,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],g=t[7],_=t[11],m=t[15];return p*(+r*l*d-s*c*d-r*a*u+i*c*u+s*a*f-i*l*f)+g*(+e*l*f-e*c*u+r*o*u-s*o*f+s*c*h-r*l*h)+_*(+e*c*d-e*a*f-r*o*d+i*o*f+r*a*h-i*c*h)+m*(-s*a*h-e*l*d+e*a*u+s*o*d-i*o*u+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],g=t[13],_=t[14],m=t[15],w=d*_*c-g*u*c+g*l*f-a*_*f-d*l*m+a*u*m,x=p*u*c-h*_*c-p*l*f+o*_*f+h*l*m-o*u*m,y=h*g*c-p*d*c+p*a*f-o*g*f-h*a*m+o*d*m,T=p*d*l-h*g*l-p*a*u+o*g*u+h*a*_-o*d*_,v=e*w+i*x+s*y+r*T;if(v===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const b=1/v;return t[0]=w*b,t[1]=(g*u*r-d*_*r-g*s*f+i*_*f+d*s*m-i*u*m)*b,t[2]=(a*_*r-g*l*r+g*s*c-i*_*c-a*s*m+i*l*m)*b,t[3]=(d*l*r-a*u*r-d*s*c+i*u*c+a*s*f-i*l*f)*b,t[4]=x*b,t[5]=(h*_*r-p*u*r+p*s*f-e*_*f-h*s*m+e*u*m)*b,t[6]=(p*l*r-o*_*r-p*s*c+e*_*c+o*s*m-e*l*m)*b,t[7]=(o*u*r-h*l*r+h*s*c-e*u*c-o*s*f+e*l*f)*b,t[8]=y*b,t[9]=(p*d*r-h*g*r-p*i*f+e*g*f+h*i*m-e*d*m)*b,t[10]=(o*g*r-p*a*r+p*i*c-e*g*c-o*i*m+e*a*m)*b,t[11]=(h*a*r-o*d*r-h*i*c+e*d*c+o*i*f-e*a*f)*b,t[12]=T*b,t[13]=(h*g*s-p*d*s+p*i*u-e*g*u-h*i*_+e*d*_)*b,t[14]=(p*a*s-o*g*s-p*i*l+e*g*l+o*i*_-e*a*_)*b,t[15]=(o*d*s-h*a*s+h*i*l-e*d*l-o*i*u+e*a*u)*b,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,p=r*d,g=o*h,_=o*d,m=a*d,w=l*c,x=l*h,y=l*d,T=i.x,v=i.y,b=i.z;return s[0]=(1-(g+m))*T,s[1]=(f+y)*T,s[2]=(p-x)*T,s[3]=0,s[4]=(f-y)*v,s[5]=(1-(u+m))*v,s[6]=(_+w)*v,s[7]=0,s[8]=(p+x)*b,s[9]=(_-w)*b,s[10]=(1-(u+g))*b,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=dr.set(s[0],s[1],s[2]).length();const o=dr.set(s[4],s[5],s[6]).length(),a=dr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ti.copy(this);const c=1/r,h=1/o,d=1/a;return ti.elements[0]*=c,ti.elements[1]*=c,ti.elements[2]*=c,ti.elements[4]*=h,ti.elements[5]*=h,ti.elements[6]*=h,ti.elements[8]*=d,ti.elements[9]*=d,ti.elements[10]*=d,e.setFromRotationMatrix(ti),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Yi){const l=this.elements,c=2*r/(e-t),h=2*r/(i-s),d=(e+t)/(e-t),u=(i+s)/(i-s);let f,p;if(a===Yi)f=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===Ll)f=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Yi){const l=this.elements,c=1/(e-t),h=1/(i-s),d=1/(o-r),u=(e+t)*c,f=(i+s)*h;let p,g;if(a===Yi)p=(o+r)*d,g=-2*d;else if(a===Ll)p=r*d,g=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=g,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const dr=new R,ti=new me,wv=new R(0,0,0),bv=new R(1,1,1),os=new R,La=new R,bn=new R,$f=new me,Kf=new ua;class bi{constructor(t=0,e=0,i=0,s=bi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ze(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return $f.makeRotationFromQuaternion(t),this.setFromRotationMatrix($f,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Kf.setFromEuler(this),this.setFromQuaternion(Kf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}bi.DEFAULT_ORDER="XYZ";class gd{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Ev=0;const Zf=new R,fr=new ua,Fi=new me,Ia=new R,Co=new R,Tv=new R,Av=new ua,Jf=new R(1,0,0),Qf=new R(0,1,0),tp=new R(0,0,1),ep={type:"added"},Cv={type:"removed"},pr={type:"childadded",child:null},Dc={type:"childremoved",child:null};class He extends co{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ev++}),this.uuid=xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=He.DEFAULT_UP.clone();const t=new R,e=new bi,i=new ua,s=new R(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new me},normalMatrix:{value:new jt}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=He.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=He.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return fr.setFromAxisAngle(t,e),this.quaternion.multiply(fr),this}rotateOnWorldAxis(t,e){return fr.setFromAxisAngle(t,e),this.quaternion.premultiply(fr),this}rotateX(t){return this.rotateOnAxis(Jf,t)}rotateY(t){return this.rotateOnAxis(Qf,t)}rotateZ(t){return this.rotateOnAxis(tp,t)}translateOnAxis(t,e){return Zf.copy(t).applyQuaternion(this.quaternion),this.position.add(Zf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Jf,t)}translateY(t){return this.translateOnAxis(Qf,t)}translateZ(t){return this.translateOnAxis(tp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Fi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ia.copy(t):Ia.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Co.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fi.lookAt(Co,Ia,this.up):Fi.lookAt(Ia,Co,this.up),this.quaternion.setFromRotationMatrix(Fi),s&&(Fi.extractRotation(s.matrixWorld),fr.setFromRotationMatrix(Fi),this.quaternion.premultiply(fr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ep),pr.child=t,this.dispatchEvent(pr),pr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Cv),Dc.child=t,this.dispatchEvent(Dc),Dc.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Fi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ep),pr.child=t,this.dispatchEvent(pr),pr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Co,t,Tv),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Co,Av,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}He.DEFAULT_UP=new R(0,1,0);He.DEFAULT_MATRIX_AUTO_UPDATE=!0;He.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ei=new R,Bi=new R,Uc=new R,Ni=new R,mr=new R,gr=new R,np=new R,kc=new R,Fc=new R,Bc=new R,Nc=new fe,Oc=new fe,zc=new fe;class qn{constructor(t=new R,e=new R,i=new R){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ei.subVectors(t,e),s.cross(ei);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ei.subVectors(s,e),Bi.subVectors(i,e),Uc.subVectors(t,e);const o=ei.dot(ei),a=ei.dot(Bi),l=ei.dot(Uc),c=Bi.dot(Bi),h=Bi.dot(Uc),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;const u=1/d,f=(c*l-a*h)*u,p=(o*h-a*l)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ni.x),l.addScaledVector(o,Ni.y),l.addScaledVector(a,Ni.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Nc.setScalar(0),Oc.setScalar(0),zc.setScalar(0),Nc.fromBufferAttribute(t,e),Oc.fromBufferAttribute(t,i),zc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Nc,r.x),o.addScaledVector(Oc,r.y),o.addScaledVector(zc,r.z),o}static isFrontFacing(t,e,i,s){return ei.subVectors(i,e),Bi.subVectors(t,e),ei.cross(Bi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ei.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),ei.cross(Bi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return qn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return qn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return qn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return qn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return qn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let o,a;mr.subVectors(s,i),gr.subVectors(r,i),kc.subVectors(t,i);const l=mr.dot(kc),c=gr.dot(kc);if(l<=0&&c<=0)return e.copy(i);Fc.subVectors(t,s);const h=mr.dot(Fc),d=gr.dot(Fc);if(h>=0&&d<=h)return e.copy(s);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(mr,o);Bc.subVectors(t,r);const f=mr.dot(Bc),p=gr.dot(Bc);if(p>=0&&f<=p)return e.copy(r);const g=f*c-l*p;if(g<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(i).addScaledVector(gr,a);const _=h*p-f*d;if(_<=0&&d-h>=0&&f-p>=0)return np.subVectors(r,s),a=(d-h)/(d-h+(f-p)),e.copy(s).addScaledVector(np,a);const m=1/(_+g+u);return o=g*m,a=u*m,e.copy(i).addScaledVector(mr,o).addScaledVector(gr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const hg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},as={h:0,s:0,l:0},Da={h:0,s:0,l:0};function Hc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Ht{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=i,ne.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ne.workingColorSpace){if(t=md(t,1),e=Ze(e,0,1),i=Ze(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Hc(o,r,t+1/3),this.g=Hc(o,r,t),this.b=Hc(o,r,t-1/3)}return ne.toWorkingColorSpace(this,s),this}setStyle(t,e=Ke){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ke){const i=hg[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ki(t.r),this.g=Ki(t.g),this.b=Ki(t.b),this}copyLinearToSRGB(t){return this.r=Nr(t.r),this.g=Nr(t.g),this.b=Nr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ke){return ne.fromWorkingColorSpace(an.copy(this),t),Math.round(Ze(an.r*255,0,255))*65536+Math.round(Ze(an.g*255,0,255))*256+Math.round(Ze(an.b*255,0,255))}getHexString(t=Ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.fromWorkingColorSpace(an.copy(this),e);const i=an.r,s=an.g,r=an.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ne.workingColorSpace){return ne.fromWorkingColorSpace(an.copy(this),e),t.r=an.r,t.g=an.g,t.b=an.b,t}getStyle(t=Ke){ne.fromWorkingColorSpace(an.copy(this),t);const e=an.r,i=an.g,s=an.b;return t!==Ke?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(as),this.setHSL(as.h+t,as.s+e,as.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(as),t.getHSL(Da);const i=qo(as.h,Da.h,e),s=qo(as.s,Da.s,e),r=qo(as.l,Da.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const an=new Ht;Ht.NAMES=hg;let Pv=0;class tr extends co{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pv++}),this.uuid=xi(),this.name="",this.blending=Fr,this.side=xs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gh,this.blendDst=Vh,this.blendEquation=ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=Gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ar,this.stencilZFail=ar,this.stencilZPass=ar,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Fr&&(i.blending=this.blending),this.side!==xs&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Gh&&(i.blendSrc=this.blendSrc),this.blendDst!==Vh&&(i.blendDst=this.blendDst),this.blendEquation!==ks&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Gr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ar&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ar&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ar&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Xn extends tr{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.combine=ld,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ke=new R,Ua=new nt;class ue{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Au,this.updateRanges=[],this.gpuType=vi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ua.fromBufferAttribute(this,e),Ua.applyMatrix3(t),this.setXY(e,Ua.x,Ua.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=si(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=he(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=si(e,this.array)),e}setX(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=si(e,this.array)),e}setY(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=si(e,this.array)),e}setZ(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=si(e,this.array)),e}setW(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),i=he(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),i=he(i,this.array),s=he(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),i=he(i,this.array),s=he(s,this.array),r=he(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Au&&(t.usage=this.usage),t}}class ug extends ue{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class dg extends ue{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Zt extends ue{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Rv=0;const On=new me,Gc=new He,_r=new R,En=new da,Po=new da,Ye=new R;class _e extends co{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rv++}),this.uuid=xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ag(t)?dg:ug)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new jt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return On.makeRotationFromQuaternion(t),this.applyMatrix4(On),this}rotateX(t){return On.makeRotationX(t),this.applyMatrix4(On),this}rotateY(t){return On.makeRotationY(t),this.applyMatrix4(On),this}rotateZ(t){return On.makeRotationZ(t),this.applyMatrix4(On),this}translate(t,e,i){return On.makeTranslation(t,e,i),this.applyMatrix4(On),this}scale(t,e,i){return On.makeScale(t,e,i),this.applyMatrix4(On),this}lookAt(t){return Gc.lookAt(t),Gc.updateMatrix(),this.applyMatrix4(Gc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_r).negate(),this.translate(_r.x,_r.y,_r.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Zt(i,3))}else{for(let i=0,s=e.count;i<s;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new da);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];En.setFromBufferAttribute(r),this.morphTargetsRelative?(Ye.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(Ye),Ye.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(Ye)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $l);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){const i=this.boundingSphere.center;if(En.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Po.setFromBufferAttribute(a),this.morphTargetsRelative?(Ye.addVectors(En.min,Po.min),En.expandByPoint(Ye),Ye.addVectors(En.max,Po.max),En.expandByPoint(Ye)):(En.expandByPoint(Po.min),En.expandByPoint(Po.max))}En.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Ye.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ye));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ye.fromBufferAttribute(a,c),l&&(_r.fromBufferAttribute(t,c),Ye.add(_r)),s=Math.max(s,i.distanceToSquared(Ye))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ue(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let E=0;E<i.count;E++)a[E]=new R,l[E]=new R;const c=new R,h=new R,d=new R,u=new nt,f=new nt,p=new nt,g=new R,_=new R;function m(E,M,S){c.fromBufferAttribute(i,E),h.fromBufferAttribute(i,M),d.fromBufferAttribute(i,S),u.fromBufferAttribute(r,E),f.fromBufferAttribute(r,M),p.fromBufferAttribute(r,S),h.sub(c),d.sub(c),f.sub(u),p.sub(u);const C=1/(f.x*p.y-p.x*f.y);isFinite(C)&&(g.copy(h).multiplyScalar(p.y).addScaledVector(d,-f.y).multiplyScalar(C),_.copy(d).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(C),a[E].add(g),a[M].add(g),a[S].add(g),l[E].add(_),l[M].add(_),l[S].add(_))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let E=0,M=w.length;E<M;++E){const S=w[E],C=S.start,D=S.count;for(let I=C,k=C+D;I<k;I+=3)m(t.getX(I+0),t.getX(I+1),t.getX(I+2))}const x=new R,y=new R,T=new R,v=new R;function b(E){T.fromBufferAttribute(s,E),v.copy(T);const M=a[E];x.copy(M),x.sub(T.multiplyScalar(T.dot(M))).normalize(),y.crossVectors(v,M);const C=y.dot(l[E])<0?-1:1;o.setXYZW(E,x.x,x.y,x.z,C)}for(let E=0,M=w.length;E<M;++E){const S=w[E],C=S.start,D=S.count;for(let I=C,k=C+D;I<k;I+=3)b(t.getX(I+0)),b(t.getX(I+1)),b(t.getX(I+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ue(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);const s=new R,r=new R,o=new R,a=new R,l=new R,c=new R,h=new R,d=new R;if(t)for(let u=0,f=t.count;u<f;u+=3){const p=t.getX(u+0),g=t.getX(u+1),_=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,_),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(_,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ye.fromBufferAttribute(t,e),Ye.normalize(),t.setXYZ(e,Ye.x,Ye.y,Ye.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h);let f=0,p=0;for(let g=0,_=l.length;g<_;g++){a.isInterleavedBufferAttribute?f=l[g]*a.data.stride+a.offset:f=l[g]*h;for(let m=0;m<h;m++)u[p++]=c[f++]}return new ue(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new _e,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,i);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=t(u,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ip=new me,Cs=new Kl,ka=new $l,sp=new R,Fa=new R,Ba=new R,Na=new R,Vc=new R,Oa=new R,rp=new R,za=new R;class Et extends He{constructor(t=new _e,e=new Xn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Oa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],d=r[l];h!==0&&(Vc.fromBufferAttribute(d,t),o?Oa.addScaledVector(Vc,h):Oa.addScaledVector(Vc.sub(e),h))}e.add(Oa)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ka.copy(i.boundingSphere),ka.applyMatrix4(r),Cs.copy(t.ray).recast(t.near),!(ka.containsPoint(Cs.origin)===!1&&(Cs.intersectSphere(ka,sp)===null||Cs.origin.distanceToSquared(sp)>(t.far-t.near)**2))&&(ip.copy(r).invert(),Cs.copy(t.ray).applyMatrix4(ip),!(i.boundingBox!==null&&Cs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Cs)))}_computeIntersections(t,e,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,g=u.length;p<g;p++){const _=u[p],m=o[_.materialIndex],w=Math.max(_.start,f.start),x=Math.min(a.count,Math.min(_.start+_.count,f.start+f.count));for(let y=w,T=x;y<T;y+=3){const v=a.getX(y),b=a.getX(y+1),E=a.getX(y+2);s=Ha(this,m,t,i,c,h,d,v,b,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{const p=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let _=p,m=g;_<m;_+=3){const w=a.getX(_),x=a.getX(_+1),y=a.getX(_+2);s=Ha(this,o,t,i,c,h,d,w,x,y),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,g=u.length;p<g;p++){const _=u[p],m=o[_.materialIndex],w=Math.max(_.start,f.start),x=Math.min(l.count,Math.min(_.start+_.count,f.start+f.count));for(let y=w,T=x;y<T;y+=3){const v=y,b=y+1,E=y+2;s=Ha(this,m,t,i,c,h,d,v,b,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{const p=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let _=p,m=g;_<m;_+=3){const w=_,x=_+1,y=_+2;s=Ha(this,o,t,i,c,h,d,w,x,y),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}}}function Lv(n,t,e,i,s,r,o,a){let l;if(t.side===Sn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===xs,a),l===null)return null;za.copy(a),za.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(za);return c<e.near||c>e.far?null:{distance:c,point:za.clone(),object:n}}function Ha(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Fa),n.getVertexPosition(l,Ba),n.getVertexPosition(c,Na);const h=Lv(n,t,e,i,Fa,Ba,Na,rp);if(h){const d=new R;qn.getBarycoord(rp,Fa,Ba,Na,d),s&&(h.uv=qn.getInterpolatedAttribute(s,a,l,c,d,new nt)),r&&(h.uv1=qn.getInterpolatedAttribute(r,a,l,c,d,new nt)),o&&(h.normal=qn.getInterpolatedAttribute(o,a,l,c,d,new R),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new R,materialIndex:0};qn.getNormal(Fa,Ba,Na,u.normal),h.face=u,h.barycoord=d}return h}class fa extends _e{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],d=[];let u=0,f=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,s,o,2),p("x","z","y",1,-1,t,i,-e,s,o,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(d,2));function p(g,_,m,w,x,y,T,v,b,E,M){const S=y/b,C=T/E,D=y/2,I=T/2,k=v/2,z=b+1,O=E+1;let Y=0,G=0;const it=new R;for(let rt=0;rt<O;rt++){const Z=rt*C-I;for(let ct=0;ct<z;ct++){const Dt=ct*S-D;it[g]=Dt*w,it[_]=Z*x,it[m]=k,c.push(it.x,it.y,it.z),it[g]=0,it[_]=0,it[m]=v>0?1:-1,h.push(it.x,it.y,it.z),d.push(ct/b),d.push(1-rt/E),Y+=1}}for(let rt=0;rt<E;rt++)for(let Z=0;Z<b;Z++){const ct=u+Z+z*rt,Dt=u+Z+z*(rt+1),X=u+(Z+1)+z*(rt+1),j=u+(Z+1)+z*rt;l.push(ct,Dt,j),l.push(Dt,X,j),G+=6}a.addGroup(f,G,M),f+=G,u+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fa(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Yr(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function pn(n){const t={};for(let e=0;e<n.length;e++){const i=Yr(n[e]);for(const s in i)t[s]=i[s]}return t}function Iv(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function fg(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}const Dv={clone:Yr,merge:pn};var Uv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ue extends tr{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Uv,this.fragmentShader=kv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Yr(t.uniforms),this.uniformsGroups=Iv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class pg extends He{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=Yi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ls=new R,op=new nt,ap=new nt;class xn extends pg{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=na*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Xo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return na*2*Math.atan(Math.tan(Xo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ls.x,ls.y).multiplyScalar(-t/ls.z),ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ls.x,ls.y).multiplyScalar(-t/ls.z)}getViewSize(t,e){return this.getViewBounds(t,op,ap),e.subVectors(ap,op)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Xo*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const vr=-90,yr=1;class Fv extends He{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new xn(vr,yr,t,e);s.layers=this.layers,this.add(s);const r=new xn(vr,yr,t,e);r.layers=this.layers,this.add(r);const o=new xn(vr,yr,t,e);o.layers=this.layers,this.add(o);const a=new xn(vr,yr,t,e);a.layers=this.layers,this.add(a);const l=new xn(vr,yr,t,e);l.layers=this.layers,this.add(l);const c=new xn(vr,yr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===Yi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ll)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=g,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}}class mg extends ze{constructor(t,e,i,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Vr,super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Bv extends Ss{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new mg(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Qe}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new fa(5,5,5),r=new Ue({name:"CubemapFromEquirect",uniforms:Yr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Sn,blending:vs});r.uniforms.tEquirect.value=e;const o=new Et(s,r),a=e.minFilter;return e.minFilter===Xi&&(e.minFilter=Qe),new Fv(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}}const Wc=new R,Nv=new R,Ov=new jt;class fs{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=Wc.subVectors(i,e).cross(Nv.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Wc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Ov.getNormalMatrix(t),s=this.coplanarPoint(Wc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ps=new $l,Ga=new R;class _d{constructor(t=new fs,e=new fs,i=new fs,s=new fs,r=new fs,o=new fs){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Yi){const i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],f=s[8],p=s[9],g=s[10],_=s[11],m=s[12],w=s[13],x=s[14],y=s[15];if(i[0].setComponents(l-r,u-c,_-f,y-m).normalize(),i[1].setComponents(l+r,u+c,_+f,y+m).normalize(),i[2].setComponents(l+o,u+h,_+p,y+w).normalize(),i[3].setComponents(l-o,u-h,_-p,y-w).normalize(),i[4].setComponents(l-a,u-d,_-g,y-x).normalize(),e===Yi)i[5].setComponents(l+a,u+d,_+g,y+x).normalize();else if(e===Ll)i[5].setComponents(a,d,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ps.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ps.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ps)}intersectsSprite(t){return Ps.center.set(0,0,0),Ps.radius=.7071067811865476,Ps.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ps)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(Ga.x=s.normal.x>0?t.max.x:t.min.x,Ga.y=s.normal.y>0?t.max.y:t.min.y,Ga.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ga)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function gg(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function zv(n){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,d=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){const h=l.array,d=l.updateRanges;if(n.bindBuffer(c,a),d.length===0)n.bufferSubData(c,0,h);else{d.sort((f,p)=>f.start-p.start);let u=0;for(let f=1;f<d.length;f++){const p=d[u],g=d[f];g.start<=p.start+p.count+1?p.count=Math.max(p.count,g.start+g.count-p.start):(++u,d[u]=g)}d.length=u+1;for(let f=0,p=d.length;f<p;f++){const g=d[f];n.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}class Si extends _e{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,d=t/a,u=e/l,f=[],p=[],g=[],_=[];for(let m=0;m<h;m++){const w=m*u-o;for(let x=0;x<c;x++){const y=x*d-r;p.push(y,-w,0),g.push(0,0,1),_.push(x/a),_.push(1-m/l)}}for(let m=0;m<l;m++)for(let w=0;w<a;w++){const x=w+c*m,y=w+c*(m+1),T=w+1+c*(m+1),v=w+1+c*m;f.push(x,y,v),f.push(y,T,v)}this.setIndex(f),this.setAttribute("position",new Zt(p,3)),this.setAttribute("normal",new Zt(g,3)),this.setAttribute("uv",new Zt(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Si(t.width,t.height,t.widthSegments,t.heightSegments)}}var Hv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gv=`#ifdef USE_ALPHAHASH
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
#endif`,Vv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yv=`#ifdef USE_AOMAP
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
#endif`,jv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$v=`#ifdef USE_BATCHING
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
#endif`,Kv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ty=`#ifdef USE_IRIDESCENCE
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
#endif`,ey=`#ifdef USE_BUMPMAP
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
#endif`,ny=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,iy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ry=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,oy=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ay=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ly=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,cy=`#if defined( USE_COLOR_ALPHA )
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
#endif`,hy=`#define PI 3.141592653589793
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
} // validated`,uy=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,dy=`vec3 transformedNormal = objectNormal;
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
#endif`,fy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,py=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,my=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_y="gl_FragColor = linearToOutputTexel( gl_FragColor );",vy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yy=`#ifdef USE_ENVMAP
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
#endif`,xy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Sy=`#ifdef USE_ENVMAP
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
#endif`,My=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wy=`#ifdef USE_ENVMAP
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
#endif`,by=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ey=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ty=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ay=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cy=`#ifdef USE_GRADIENTMAP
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
}`,Py=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ry=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ly=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Iy=`uniform bool receiveShadow;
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
#endif`,Dy=`#ifdef USE_ENVMAP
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
#endif`,Uy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ky=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,By=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ny=`PhysicalMaterial material;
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
#endif`,Oy=`struct PhysicalMaterial {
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
}`,zy=`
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
#endif`,Hy=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vy=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wy=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xy=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qy=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$y=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ky=`#if defined( USE_POINTS_UV )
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
#endif`,Zy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ex=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nx=`#ifdef USE_MORPHTARGETS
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
#endif`,ix=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ox=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ax=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,cx=`#ifdef USE_NORMALMAP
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
#endif`,hx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ux=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,px=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_x=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ex=`float getShadowMask() {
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
}`,Tx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ax=`#ifdef USE_SKINNING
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
#endif`,Cx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Px=`#ifdef USE_SKINNING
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
#endif`,Rx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ix=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ux=`#ifdef USE_TRANSMISSION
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
#endif`,kx=`#ifdef USE_TRANSMISSION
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
#endif`,Fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ox=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const zx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hx=`uniform sampler2D t2D;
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
}`,Gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qx=`#include <common>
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
}`,Yx=`#if DEPTH_PACKING == 3200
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
}`,jx=`#define DISTANCE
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
}`,$x=`#define DISTANCE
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
}`,Kx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jx=`uniform float scale;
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
}`,Qx=`uniform vec3 diffuse;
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
}`,t3=`#include <common>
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
}`,e3=`uniform vec3 diffuse;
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
}`,n3=`#define LAMBERT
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
}`,i3=`#define LAMBERT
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
}`,s3=`#define MATCAP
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
}`,r3=`#define MATCAP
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
}`,o3=`#define NORMAL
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
}`,a3=`#define NORMAL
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
}`,l3=`#define PHONG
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
}`,c3=`#define PHONG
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
}`,h3=`#define STANDARD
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
}`,u3=`#define STANDARD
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
}`,d3=`#define TOON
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
}`,f3=`#define TOON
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
}`,p3=`uniform float size;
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
}`,m3=`uniform vec3 diffuse;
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
}`,g3=`#include <common>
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
}`,_3=`uniform vec3 color;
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
}`,v3=`uniform float rotation;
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
}`,y3=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:Hv,alphahash_pars_fragment:Gv,alphamap_fragment:Vv,alphamap_pars_fragment:Wv,alphatest_fragment:Xv,alphatest_pars_fragment:qv,aomap_fragment:Yv,aomap_pars_fragment:jv,batching_pars_vertex:$v,batching_vertex:Kv,begin_vertex:Zv,beginnormal_vertex:Jv,bsdfs:Qv,iridescence_fragment:ty,bumpmap_pars_fragment:ey,clipping_planes_fragment:ny,clipping_planes_pars_fragment:iy,clipping_planes_pars_vertex:sy,clipping_planes_vertex:ry,color_fragment:oy,color_pars_fragment:ay,color_pars_vertex:ly,color_vertex:cy,common:hy,cube_uv_reflection_fragment:uy,defaultnormal_vertex:dy,displacementmap_pars_vertex:fy,displacementmap_vertex:py,emissivemap_fragment:my,emissivemap_pars_fragment:gy,colorspace_fragment:_y,colorspace_pars_fragment:vy,envmap_fragment:yy,envmap_common_pars_fragment:xy,envmap_pars_fragment:Sy,envmap_pars_vertex:My,envmap_physical_pars_fragment:Dy,envmap_vertex:wy,fog_vertex:by,fog_pars_vertex:Ey,fog_fragment:Ty,fog_pars_fragment:Ay,gradientmap_pars_fragment:Cy,lightmap_pars_fragment:Py,lights_lambert_fragment:Ry,lights_lambert_pars_fragment:Ly,lights_pars_begin:Iy,lights_toon_fragment:Uy,lights_toon_pars_fragment:ky,lights_phong_fragment:Fy,lights_phong_pars_fragment:By,lights_physical_fragment:Ny,lights_physical_pars_fragment:Oy,lights_fragment_begin:zy,lights_fragment_maps:Hy,lights_fragment_end:Gy,logdepthbuf_fragment:Vy,logdepthbuf_pars_fragment:Wy,logdepthbuf_pars_vertex:Xy,logdepthbuf_vertex:qy,map_fragment:Yy,map_pars_fragment:jy,map_particle_fragment:$y,map_particle_pars_fragment:Ky,metalnessmap_fragment:Zy,metalnessmap_pars_fragment:Jy,morphinstance_vertex:Qy,morphcolor_vertex:tx,morphnormal_vertex:ex,morphtarget_pars_vertex:nx,morphtarget_vertex:ix,normal_fragment_begin:sx,normal_fragment_maps:rx,normal_pars_fragment:ox,normal_pars_vertex:ax,normal_vertex:lx,normalmap_pars_fragment:cx,clearcoat_normal_fragment_begin:hx,clearcoat_normal_fragment_maps:ux,clearcoat_pars_fragment:dx,iridescence_pars_fragment:fx,opaque_fragment:px,packing:mx,premultiplied_alpha_fragment:gx,project_vertex:_x,dithering_fragment:vx,dithering_pars_fragment:yx,roughnessmap_fragment:xx,roughnessmap_pars_fragment:Sx,shadowmap_pars_fragment:Mx,shadowmap_pars_vertex:wx,shadowmap_vertex:bx,shadowmask_pars_fragment:Ex,skinbase_vertex:Tx,skinning_pars_vertex:Ax,skinning_vertex:Cx,skinnormal_vertex:Px,specularmap_fragment:Rx,specularmap_pars_fragment:Lx,tonemapping_fragment:Ix,tonemapping_pars_fragment:Dx,transmission_fragment:Ux,transmission_pars_fragment:kx,uv_pars_fragment:Fx,uv_pars_vertex:Bx,uv_vertex:Nx,worldpos_vertex:Ox,background_vert:zx,background_frag:Hx,backgroundCube_vert:Gx,backgroundCube_frag:Vx,cube_vert:Wx,cube_frag:Xx,depth_vert:qx,depth_frag:Yx,distanceRGBA_vert:jx,distanceRGBA_frag:$x,equirect_vert:Kx,equirect_frag:Zx,linedashed_vert:Jx,linedashed_frag:Qx,meshbasic_vert:t3,meshbasic_frag:e3,meshlambert_vert:n3,meshlambert_frag:i3,meshmatcap_vert:s3,meshmatcap_frag:r3,meshnormal_vert:o3,meshnormal_frag:a3,meshphong_vert:l3,meshphong_frag:c3,meshphysical_vert:h3,meshphysical_frag:u3,meshtoon_vert:d3,meshtoon_frag:f3,points_vert:p3,points_frag:m3,shadow_vert:g3,shadow_frag:_3,sprite_vert:v3,sprite_frag:y3},dt={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},_i={basic:{uniforms:pn([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:pn([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Ht(0)}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:pn([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:pn([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:pn([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new Ht(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:pn([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:pn([dt.points,dt.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:pn([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:pn([dt.common,dt.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:pn([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:pn([dt.sprite,dt.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distanceRGBA:{uniforms:pn([dt.common,dt.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distanceRGBA_vert,fragmentShader:Kt.distanceRGBA_frag},shadow:{uniforms:pn([dt.lights,dt.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};_i.physical={uniforms:pn([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};const Va={r:0,b:0,g:0},Rs=new bi,x3=new me;function S3(n,t,e,i,s,r,o){const a=new Ht(0);let l=r===!0?0:1,c,h,d=null,u=0,f=null;function p(w){let x=w.isScene===!0?w.background:null;return x&&x.isTexture&&(x=(w.backgroundBlurriness>0?e:t).get(x)),x}function g(w){let x=!1;const y=p(w);y===null?m(a,l):y&&y.isColor&&(m(y,1),x=!0);const T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(w,x){const y=p(x);y&&(y.isCubeTexture||y.mapping===Yl)?(h===void 0&&(h=new Et(new fa(1,1,1),new Ue({name:"BackgroundCubeMaterial",uniforms:Yr(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,v,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Rs.copy(x.backgroundRotation),Rs.x*=-1,Rs.y*=-1,Rs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Rs.y*=-1,Rs.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(x3.makeRotationFromEuler(Rs)),h.material.toneMapped=ne.getTransfer(y.colorSpace)!==de,(d!==y||u!==y.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,d=y,u=y.version,f=n.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Et(new Si(2,2),new Ue({name:"BackgroundMaterial",uniforms:Yr(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:xs,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=ne.getTransfer(y.colorSpace)!==de,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||u!==y.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,d=y,u=y.version,f=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function m(w,x){w.getRGB(Va,fg(n)),i.buffers.color.setClear(Va.r,Va.g,Va.b,x,o)}return{getClearColor:function(){return a},setClearColor:function(w,x=1){a.set(w),l=x,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,m(a,l)},render:g,addToRenderList:_}}function M3(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null);let r=s,o=!1;function a(S,C,D,I,k){let z=!1;const O=d(I,D,C);r!==O&&(r=O,c(r.object)),z=f(S,I,D,k),z&&p(S,I,D,k),k!==null&&t.update(k,n.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,y(S,C,D,I),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function h(S){return n.deleteVertexArray(S)}function d(S,C,D){const I=D.wireframe===!0;let k=i[S.id];k===void 0&&(k={},i[S.id]=k);let z=k[C.id];z===void 0&&(z={},k[C.id]=z);let O=z[I];return O===void 0&&(O=u(l()),z[I]=O),O}function u(S){const C=[],D=[],I=[];for(let k=0;k<e;k++)C[k]=0,D[k]=0,I[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:D,attributeDivisors:I,object:S,attributes:{},index:null}}function f(S,C,D,I){const k=r.attributes,z=C.attributes;let O=0;const Y=D.getAttributes();for(const G in Y)if(Y[G].location>=0){const rt=k[G];let Z=z[G];if(Z===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(Z=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(Z=S.instanceColor)),rt===void 0||rt.attribute!==Z||Z&&rt.data!==Z.data)return!0;O++}return r.attributesNum!==O||r.index!==I}function p(S,C,D,I){const k={},z=C.attributes;let O=0;const Y=D.getAttributes();for(const G in Y)if(Y[G].location>=0){let rt=z[G];rt===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(rt=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(rt=S.instanceColor));const Z={};Z.attribute=rt,rt&&rt.data&&(Z.data=rt.data),k[G]=Z,O++}r.attributes=k,r.attributesNum=O,r.index=I}function g(){const S=r.newAttributes;for(let C=0,D=S.length;C<D;C++)S[C]=0}function _(S){m(S,0)}function m(S,C){const D=r.newAttributes,I=r.enabledAttributes,k=r.attributeDivisors;D[S]=1,I[S]===0&&(n.enableVertexAttribArray(S),I[S]=1),k[S]!==C&&(n.vertexAttribDivisor(S,C),k[S]=C)}function w(){const S=r.newAttributes,C=r.enabledAttributes;for(let D=0,I=C.length;D<I;D++)C[D]!==S[D]&&(n.disableVertexAttribArray(D),C[D]=0)}function x(S,C,D,I,k,z,O){O===!0?n.vertexAttribIPointer(S,C,D,k,z):n.vertexAttribPointer(S,C,D,I,k,z)}function y(S,C,D,I){g();const k=I.attributes,z=D.getAttributes(),O=C.defaultAttributeValues;for(const Y in z){const G=z[Y];if(G.location>=0){let it=k[Y];if(it===void 0&&(Y==="instanceMatrix"&&S.instanceMatrix&&(it=S.instanceMatrix),Y==="instanceColor"&&S.instanceColor&&(it=S.instanceColor)),it!==void 0){const rt=it.normalized,Z=it.itemSize,ct=t.get(it);if(ct===void 0)continue;const Dt=ct.buffer,X=ct.type,j=ct.bytesPerElement,mt=X===n.INT||X===n.UNSIGNED_INT||it.gpuType===cd;if(it.isInterleavedBufferAttribute){const st=it.data,xt=st.stride,Nt=it.offset;if(st.isInstancedInterleavedBuffer){for(let Ft=0;Ft<G.locationSize;Ft++)m(G.location+Ft,st.meshPerAttribute);S.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Ft=0;Ft<G.locationSize;Ft++)_(G.location+Ft);n.bindBuffer(n.ARRAY_BUFFER,Dt);for(let Ft=0;Ft<G.locationSize;Ft++)x(G.location+Ft,Z/G.locationSize,X,rt,xt*j,(Nt+Z/G.locationSize*Ft)*j,mt)}else{if(it.isInstancedBufferAttribute){for(let st=0;st<G.locationSize;st++)m(G.location+st,it.meshPerAttribute);S.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let st=0;st<G.locationSize;st++)_(G.location+st);n.bindBuffer(n.ARRAY_BUFFER,Dt);for(let st=0;st<G.locationSize;st++)x(G.location+st,Z/G.locationSize,X,rt,Z*j,Z/G.locationSize*st*j,mt)}}else if(O!==void 0){const rt=O[Y];if(rt!==void 0)switch(rt.length){case 2:n.vertexAttrib2fv(G.location,rt);break;case 3:n.vertexAttrib3fv(G.location,rt);break;case 4:n.vertexAttrib4fv(G.location,rt);break;default:n.vertexAttrib1fv(G.location,rt)}}}}w()}function T(){E();for(const S in i){const C=i[S];for(const D in C){const I=C[D];for(const k in I)h(I[k].object),delete I[k];delete C[D]}delete i[S]}}function v(S){if(i[S.id]===void 0)return;const C=i[S.id];for(const D in C){const I=C[D];for(const k in I)h(I[k].object),delete I[k];delete C[D]}delete i[S.id]}function b(S){for(const C in i){const D=i[C];if(D[S.id]===void 0)continue;const I=D[S.id];for(const k in I)h(I[k].object),delete I[k];delete D[S.id]}}function E(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:M,dispose:T,releaseStatesOfGeometry:v,releaseStatesOfProgram:b,initAttributes:g,enableAttribute:_,disableUnusedAttributes:w}}function w3(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,d){d!==0&&(n.drawArraysInstanced(i,c,h,d),e.update(h,i,d))}function a(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,d);let f=0;for(let p=0;p<d;p++)f+=h[p];e.update(f,i,1)}function l(c,h,d,u){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<c.length;p++)o(c[p],h[p],u[p]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,d);let p=0;for(let g=0;g<d;g++)p+=h[g]*u[g];e.update(p,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function b3(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const b=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(b){return!(b!==Yn&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){const E=b===ao&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==wi&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==vi&&!E)}function l(b){if(b==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),_=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=p>0,v=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:_,maxAttributes:m,maxVertexUniforms:w,maxVaryings:x,maxFragmentUniforms:y,vertexTextures:T,maxSamples:v}}function E3(n){const t=this;let e=null,i=0,s=!1,r=!1;const o=new fs,a=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const p=d.clippingPlanes,g=d.clipIntersection,_=d.clipShadows,m=n.get(d);if(!s||p===null||p.length===0||r&&!_)r?h(null):c();else{const w=r?0:i,x=w*4;let y=m.clippingState||null;l.value=y,y=h(p,u,x,f);for(let T=0;T!==x;++T)y[T]=e[T];m.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,p){const g=d!==null?d.length:0;let _=null;if(g!==0){if(_=l.value,p!==!0||_===null){const m=f+g*4,w=u.matrixWorldInverse;a.getNormalMatrix(w),(_===null||_.length<m)&&(_=new Float32Array(m));for(let x=0,y=f;x!==g;++x,y+=4)o.copy(d[x]).applyMatrix4(w,a),o.normal.toArray(_,y),_[y+3]=o.constant}l.value=_,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,_}}function T3(n){let t=new WeakMap;function e(o,a){return a===Zh?o.mapping=Vr:a===Jh&&(o.mapping=Wr),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Zh||a===Jh)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Bv(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}class _g extends pg{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Dr=4,lp=[.125,.215,.35,.446,.526,.582],Fs=20,Xc=new _g,cp=new Ht;let qc=null,Yc=0,jc=0,$c=!1;const Ds=(1+Math.sqrt(5))/2,xr=1/Ds,hp=[new R(-Ds,xr,0),new R(Ds,xr,0),new R(-xr,0,Ds),new R(xr,0,Ds),new R(0,Ds,-xr),new R(0,Ds,xr),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)];class up{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){qc=this._renderer.getRenderTarget(),Yc=this._renderer.getActiveCubeFace(),jc=this._renderer.getActiveMipmapLevel(),$c=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(qc,Yc,jc),this._renderer.xr.enabled=$c,t.scissorTest=!1,Wa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Vr||t.mapping===Wr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),qc=this._renderer.getRenderTarget(),Yc=this._renderer.getActiveCubeFace(),jc=this._renderer.getActiveMipmapLevel(),$c=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Qe,minFilter:Qe,generateMipmaps:!1,type:ao,format:Yn,colorSpace:lo,depthBuffer:!1},s=dp(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=dp(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=A3(r)),this._blurMaterial=C3(r,t,e)}return s}_compileMaterial(t){const e=new Et(this._lodPlanes[0],t);this._renderer.compile(e,Xc)}_sceneToCubeUV(t,e,i,s){const a=new xn(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(cp),h.toneMapping=$i,h.autoClear=!1;const f=new Xn({name:"PMREM.Background",side:Sn,depthWrite:!1,depthTest:!1}),p=new Et(new fa,f);let g=!1;const _=t.background;_?_.isColor&&(f.color.copy(_),t.background=null,g=!0):(f.color.copy(cp),g=!0);for(let m=0;m<6;m++){const w=m%3;w===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):w===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));const x=this._cubeSize;Wa(s,w*x,m>2?x:0,x,x),h.setRenderTarget(s),g&&h.render(p,a),h.render(t,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=_}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===Vr||t.mapping===Wr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=pp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=fp());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Et(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;Wa(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Xc)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=hp[(s-r-1)%hp.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new Et(this._lodPlanes[s],c),u=c.uniforms,f=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Fs-1),g=r/p,_=isFinite(r)?1+Math.floor(h*g):Fs;_>Fs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${_} samples when the maximum is set to ${Fs}`);const m=[];let w=0;for(let b=0;b<Fs;++b){const E=b/g,M=Math.exp(-E*E/2);m.push(M),b===0?w+=M:b<_&&(w+=2*M)}for(let b=0;b<m.length;b++)m[b]=m[b]/w;u.envMap.value=t.texture,u.samples.value=_,u.weights.value=m,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:x}=this;u.dTheta.value=p,u.mipInt.value=x-i;const y=this._sizeLods[s],T=3*y*(s>x-Dr?s-x+Dr:0),v=4*(this._cubeSize-y);Wa(e,T,v,3*y,2*y),l.setRenderTarget(e),l.render(d,Xc)}}function A3(n){const t=[],e=[],i=[];let s=n;const r=n-Dr+1+lp.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>n-Dr?l=lp[o-n+Dr-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,p=6,g=3,_=2,m=1,w=new Float32Array(g*p*f),x=new Float32Array(_*p*f),y=new Float32Array(m*p*f);for(let v=0;v<f;v++){const b=v%3*2/3-1,E=v>2?0:-1,M=[b,E,0,b+2/3,E,0,b+2/3,E+1,0,b,E,0,b+2/3,E+1,0,b,E+1,0];w.set(M,g*p*v),x.set(u,_*p*v);const S=[v,v,v,v,v,v];y.set(S,m*p*v)}const T=new _e;T.setAttribute("position",new ue(w,g)),T.setAttribute("uv",new ue(x,_)),T.setAttribute("faceIndex",new ue(y,m)),t.push(T),s>Dr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function dp(n,t,e){const i=new Ss(n,t,e);return i.texture.mapping=Yl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Wa(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function C3(n,t,e){const i=new Float32Array(Fs),s=new R(0,1,0);return new Ue({name:"SphericalGaussianBlur",defines:{n:Fs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:vd(),fragmentShader:`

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
		`,blending:vs,depthTest:!1,depthWrite:!1})}function fp(){return new Ue({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vd(),fragmentShader:`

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
		`,blending:vs,depthTest:!1,depthWrite:!1})}function pp(){return new Ue({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vs,depthTest:!1,depthWrite:!1})}function vd(){return`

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
	`}function P3(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===Zh||l===Jh,h=l===Vr||l===Wr;if(c||h){let d=t.get(a);const u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new up(n)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new up(n)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function R3(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&zo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function L3(n,t,e,i){const s={},r=new WeakMap;function o(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const p in u.attributes)t.remove(u.attributes[p]);for(const p in u.morphAttributes){const g=u.morphAttributes[p];for(let _=0,m=g.length;_<m;_++)t.remove(g[_])}u.removeEventListener("dispose",o),delete s[u.id];const f=r.get(u);f&&(t.remove(f),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(d){const u=d.attributes;for(const p in u)t.update(u[p],n.ARRAY_BUFFER);const f=d.morphAttributes;for(const p in f){const g=f[p];for(let _=0,m=g.length;_<m;_++)t.update(g[_],n.ARRAY_BUFFER)}}function c(d){const u=[],f=d.index,p=d.attributes.position;let g=0;if(f!==null){const w=f.array;g=f.version;for(let x=0,y=w.length;x<y;x+=3){const T=w[x+0],v=w[x+1],b=w[x+2];u.push(T,v,v,b,b,T)}}else if(p!==void 0){const w=p.array;g=p.version;for(let x=0,y=w.length/3-1;x<y;x+=3){const T=x+0,v=x+1,b=x+2;u.push(T,v,v,b,b,T)}}else return;const _=new(ag(u)?dg:ug)(u,1);_.version=g;const m=r.get(d);m&&t.remove(m),r.set(d,_)}function h(d){const u=r.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function I3(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){n.drawElements(i,f,r,u*o),e.update(f,i,1)}function c(u,f,p){p!==0&&(n.drawElementsInstanced(i,f,r,u*o,p),e.update(f,i,p))}function h(u,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,p);let _=0;for(let m=0;m<p;m++)_+=f[m];e.update(_,i,1)}function d(u,f,p,g){if(p===0)return;const _=t.get("WEBGL_multi_draw");if(_===null)for(let m=0;m<u.length;m++)c(u[m]/o,f[m],g[m]);else{_.multiDrawElementsInstancedWEBGL(i,f,0,r,u,0,g,0,p);let m=0;for(let w=0;w<p;w++)m+=f[w]*g[w];e.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function D3(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function U3(n,t,e){const i=new WeakMap,s=new fe;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let u=i.get(a);if(u===void 0||u.count!==d){let S=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",S)};var f=S;u!==void 0&&u.texture.dispose();const p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],w=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let y=0;p===!0&&(y=1),g===!0&&(y=2),_===!0&&(y=3);let T=a.attributes.position.count*y,v=1;T>t.maxTextureSize&&(v=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const b=new Float32Array(T*v*4*d),E=new cg(b,T,v,d);E.type=vi,E.needsUpdate=!0;const M=y*4;for(let C=0;C<d;C++){const D=m[C],I=w[C],k=x[C],z=T*v*4*C;for(let O=0;O<D.count;O++){const Y=O*M;p===!0&&(s.fromBufferAttribute(D,O),b[z+Y+0]=s.x,b[z+Y+1]=s.y,b[z+Y+2]=s.z,b[z+Y+3]=0),g===!0&&(s.fromBufferAttribute(I,O),b[z+Y+4]=s.x,b[z+Y+5]=s.y,b[z+Y+6]=s.z,b[z+Y+7]=0),_===!0&&(s.fromBufferAttribute(k,O),b[z+Y+8]=s.x,b[z+Y+9]=s.y,b[z+Y+10]=s.z,b[z+Y+11]=k.itemSize===4?s.w:1)}}u={count:d,texture:E,size:new nt(T,v)},i.set(a,u),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];const g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function k3(n,t,e,i){let s=new WeakMap;function r(l){const c=i.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return d}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}class vg extends ze{constructor(t,e,i,s,r,o,a,l,c,h=Br){if(h!==Br&&h!==qr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Br&&(i=$s),i===void 0&&h===qr&&(i=Xr),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Rn,this.minFilter=l!==void 0?l:Rn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const yg=new ze,mp=new vg(1,1),xg=new cg,Sg=new Sv,Mg=new mg,gp=[],_p=[],vp=new Float32Array(16),yp=new Float32Array(9),xp=new Float32Array(4);function ho(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=gp[s];if(r===void 0&&(r=new Float32Array(s),gp[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function We(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Xe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Zl(n,t){let e=_p[t];e===void 0&&(e=new Int32Array(t),_p[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function F3(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function B3(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;n.uniform2fv(this.addr,t),Xe(e,t)}}function N3(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(We(e,t))return;n.uniform3fv(this.addr,t),Xe(e,t)}}function O3(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;n.uniform4fv(this.addr,t),Xe(e,t)}}function z3(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(We(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,i))return;xp.set(i),n.uniformMatrix2fv(this.addr,!1,xp),Xe(e,i)}}function H3(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(We(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,i))return;yp.set(i),n.uniformMatrix3fv(this.addr,!1,yp),Xe(e,i)}}function G3(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(We(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,i))return;vp.set(i),n.uniformMatrix4fv(this.addr,!1,vp),Xe(e,i)}}function V3(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function W3(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;n.uniform2iv(this.addr,t),Xe(e,t)}}function X3(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;n.uniform3iv(this.addr,t),Xe(e,t)}}function q3(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;n.uniform4iv(this.addr,t),Xe(e,t)}}function Y3(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function j3(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;n.uniform2uiv(this.addr,t),Xe(e,t)}}function $3(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;n.uniform3uiv(this.addr,t),Xe(e,t)}}function K3(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;n.uniform4uiv(this.addr,t),Xe(e,t)}}function Z3(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(mp.compareFunction=og,r=mp):r=yg,e.setTexture2D(t||r,s)}function J3(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Sg,s)}function Q3(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Mg,s)}function tS(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||xg,s)}function eS(n){switch(n){case 5126:return F3;case 35664:return B3;case 35665:return N3;case 35666:return O3;case 35674:return z3;case 35675:return H3;case 35676:return G3;case 5124:case 35670:return V3;case 35667:case 35671:return W3;case 35668:case 35672:return X3;case 35669:case 35673:return q3;case 5125:return Y3;case 36294:return j3;case 36295:return $3;case 36296:return K3;case 35678:case 36198:case 36298:case 36306:case 35682:return Z3;case 35679:case 36299:case 36307:return J3;case 35680:case 36300:case 36308:case 36293:return Q3;case 36289:case 36303:case 36311:case 36292:return tS}}function nS(n,t){n.uniform1fv(this.addr,t)}function iS(n,t){const e=ho(t,this.size,2);n.uniform2fv(this.addr,e)}function sS(n,t){const e=ho(t,this.size,3);n.uniform3fv(this.addr,e)}function rS(n,t){const e=ho(t,this.size,4);n.uniform4fv(this.addr,e)}function oS(n,t){const e=ho(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function aS(n,t){const e=ho(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function lS(n,t){const e=ho(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function cS(n,t){n.uniform1iv(this.addr,t)}function hS(n,t){n.uniform2iv(this.addr,t)}function uS(n,t){n.uniform3iv(this.addr,t)}function dS(n,t){n.uniform4iv(this.addr,t)}function fS(n,t){n.uniform1uiv(this.addr,t)}function pS(n,t){n.uniform2uiv(this.addr,t)}function mS(n,t){n.uniform3uiv(this.addr,t)}function gS(n,t){n.uniform4uiv(this.addr,t)}function _S(n,t,e){const i=this.cache,s=t.length,r=Zl(e,s);We(i,r)||(n.uniform1iv(this.addr,r),Xe(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||yg,r[o])}function vS(n,t,e){const i=this.cache,s=t.length,r=Zl(e,s);We(i,r)||(n.uniform1iv(this.addr,r),Xe(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Sg,r[o])}function yS(n,t,e){const i=this.cache,s=t.length,r=Zl(e,s);We(i,r)||(n.uniform1iv(this.addr,r),Xe(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Mg,r[o])}function xS(n,t,e){const i=this.cache,s=t.length,r=Zl(e,s);We(i,r)||(n.uniform1iv(this.addr,r),Xe(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||xg,r[o])}function SS(n){switch(n){case 5126:return nS;case 35664:return iS;case 35665:return sS;case 35666:return rS;case 35674:return oS;case 35675:return aS;case 35676:return lS;case 5124:case 35670:return cS;case 35667:case 35671:return hS;case 35668:case 35672:return uS;case 35669:case 35673:return dS;case 5125:return fS;case 36294:return pS;case 36295:return mS;case 36296:return gS;case 35678:case 36198:case 36298:case 36306:case 35682:return _S;case 35679:case 36299:case 36307:return vS;case 35680:case 36300:case 36308:case 36293:return yS;case 36289:case 36303:case 36311:case 36292:return xS}}class MS{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=eS(e.type)}}class wS{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=SS(e.type)}}class bS{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],i)}}}const Kc=/(\w+)(\])?(\[|\.)?/g;function Sp(n,t){n.seq.push(t),n.map[t.id]=t}function ES(n,t,e){const i=n.name,s=i.length;for(Kc.lastIndex=0;;){const r=Kc.exec(i),o=Kc.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Sp(e,c===void 0?new MS(a,n,t):new wS(a,n,t));break}else{let d=e.map[a];d===void 0&&(d=new bS(a),Sp(e,d)),e=d}}}class bl{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);ES(r,o,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function Mp(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const TS=37297;let AS=0;function CS(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const wp=new jt;function PS(n){ne._getMatrix(wp,ne.workingColorSpace,n);const t=`mat3( ${wp.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(n)){case jl:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function bp(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+CS(n.getShaderSource(t),o)}else return s}function RS(n,t){const e=PS(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function LS(n,t){let e;switch(t){case I_:e="Linear";break;case D_:e="Reinhard";break;case U_:e="Cineon";break;case k_:e="ACESFilmic";break;case B_:e="AgX";break;case N_:e="Neutral";break;case F_:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Xa=new R;function IS(){ne.getLuminanceCoefficients(Xa);const n=Xa.x.toFixed(4),t=Xa.y.toFixed(4),e=Xa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function DS(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ho).join(`
`)}function US(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function kS(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Ho(n){return n!==""}function Ep(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Tp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const FS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cu(n){return n.replace(FS,NS)}const BS=new Map;function NS(n,t){let e=Kt[t];if(e===void 0){const i=BS.get(t);if(i!==void 0)e=Kt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Cu(e)}const OS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ap(n){return n.replace(OS,zS)}function zS(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cp(n){let t=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function HS(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ym?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===u_?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Hi&&(t="SHADOWMAP_TYPE_VSM"),t}function GS(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Vr:case Wr:t="ENVMAP_TYPE_CUBE";break;case Yl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function VS(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Wr:t="ENVMAP_MODE_REFRACTION";break}return t}function WS(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ld:t="ENVMAP_BLENDING_MULTIPLY";break;case R_:t="ENVMAP_BLENDING_MIX";break;case L_:t="ENVMAP_BLENDING_ADD";break}return t}function XS(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function qS(n,t,e,i){const s=n.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=HS(e),c=GS(e),h=VS(e),d=WS(e),u=XS(e),f=DS(e),p=US(r),g=s.createProgram();let _,m,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ho).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ho).join(`
`),m.length>0&&(m+=`
`)):(_=[Cp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ho).join(`
`),m=[Cp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==$i?"#define TONE_MAPPING":"",e.toneMapping!==$i?Kt.tonemapping_pars_fragment:"",e.toneMapping!==$i?LS("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,RS("linearToOutputTexel",e.outputColorSpace),IS(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ho).join(`
`)),o=Cu(o),o=Ep(o,e),o=Tp(o,e),a=Cu(a),a=Ep(a,e),a=Tp(a,e),o=Ap(o),a=Ap(a),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===qi?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===qi?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const x=w+_+o,y=w+m+a,T=Mp(s,s.VERTEX_SHADER,x),v=Mp(s,s.FRAGMENT_SHADER,y);s.attachShader(g,T),s.attachShader(g,v),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function b(C){if(n.debug.checkShaderErrors){const D=s.getProgramInfoLog(g).trim(),I=s.getShaderInfoLog(T).trim(),k=s.getShaderInfoLog(v).trim();let z=!0,O=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,T,v);else{const Y=bp(s,T,"vertex"),G=bp(s,v,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+D+`
`+Y+`
`+G)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(I===""||k==="")&&(O=!1);O&&(C.diagnostics={runnable:z,programLog:D,vertexShader:{log:I,prefix:_},fragmentShader:{log:k,prefix:m}})}s.deleteShader(T),s.deleteShader(v),E=new bl(s,g),M=kS(s,g)}let E;this.getUniforms=function(){return E===void 0&&b(this),E};let M;this.getAttributes=function(){return M===void 0&&b(this),M};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(g,TS)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=AS++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=T,this.fragmentShader=v,this}let YS=0;class jS{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new $S(t),e.set(t,i)),i}}class $S{constructor(t){this.id=YS++,this.code=t,this.usedTimes=0}}function KS(n,t,e,i,s,r,o){const a=new gd,l=new jS,c=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures;let f=s.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(M){return c.add(M),M===0?"uv":`uv${M}`}function _(M,S,C,D,I){const k=D.fog,z=I.geometry,O=M.isMeshStandardMaterial?D.environment:null,Y=(M.isMeshStandardMaterial?e:t).get(M.envMap||O),G=Y&&Y.mapping===Yl?Y.image.height:null,it=p[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));const rt=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Z=rt!==void 0?rt.length:0;let ct=0;z.morphAttributes.position!==void 0&&(ct=1),z.morphAttributes.normal!==void 0&&(ct=2),z.morphAttributes.color!==void 0&&(ct=3);let Dt,X,j,mt;if(it){const ce=_i[it];Dt=ce.vertexShader,X=ce.fragmentShader}else Dt=M.vertexShader,X=M.fragmentShader,l.update(M),j=l.getVertexShaderID(M),mt=l.getFragmentShaderID(M);const st=n.getRenderTarget(),xt=n.state.buffers.depth.getReversed(),Nt=I.isInstancedMesh===!0,Ft=I.isBatchedMesh===!0,Jt=!!M.map,J=!!M.matcap,ot=!!Y,U=!!M.aoMap,At=!!M.lightMap,Q=!!M.bumpMap,ut=!!M.normalMap,ht=!!M.displacementMap,Ot=!!M.emissiveMap,gt=!!M.metalnessMap,L=!!M.roughnessMap,A=M.anisotropy>0,H=M.clearcoat>0,$=M.dispersion>0,et=M.iridescence>0,K=M.sheen>0,Tt=M.transmission>0,ft=A&&!!M.anisotropyMap,St=H&&!!M.clearcoatMap,Qt=H&&!!M.clearcoatNormalMap,at=H&&!!M.clearcoatRoughnessMap,wt=et&&!!M.iridescenceMap,Gt=et&&!!M.iridescenceThicknessMap,Vt=K&&!!M.sheenColorMap,bt=K&&!!M.sheenRoughnessMap,te=!!M.specularMap,$t=!!M.specularColorMap,ve=!!M.specularIntensityMap,F=Tt&&!!M.transmissionMap,pt=Tt&&!!M.thicknessMap,q=!!M.gradientMap,tt=!!M.alphaMap,yt=M.alphaTest>0,_t=!!M.alphaHash,qt=!!M.extensions;let Le=$i;M.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(Le=n.toneMapping);const rn={shaderID:it,shaderType:M.type,shaderName:M.name,vertexShader:Dt,fragmentShader:X,defines:M.defines,customVertexShaderID:j,customFragmentShaderID:mt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Ft,batchingColor:Ft&&I._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&I.instanceColor!==null,instancingMorph:Nt&&I.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:st===null?n.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:lo,alphaToCoverage:!!M.alphaToCoverage,map:Jt,matcap:J,envMap:ot,envMapMode:ot&&Y.mapping,envMapCubeUVHeight:G,aoMap:U,lightMap:At,bumpMap:Q,normalMap:ut,displacementMap:u&&ht,emissiveMap:Ot,normalMapObjectSpace:ut&&M.normalMapType===G_,normalMapTangentSpace:ut&&M.normalMapType===rg,metalnessMap:gt,roughnessMap:L,anisotropy:A,anisotropyMap:ft,clearcoat:H,clearcoatMap:St,clearcoatNormalMap:Qt,clearcoatRoughnessMap:at,dispersion:$,iridescence:et,iridescenceMap:wt,iridescenceThicknessMap:Gt,sheen:K,sheenColorMap:Vt,sheenRoughnessMap:bt,specularMap:te,specularColorMap:$t,specularIntensityMap:ve,transmission:Tt,transmissionMap:F,thicknessMap:pt,gradientMap:q,opaque:M.transparent===!1&&M.blending===Fr&&M.alphaToCoverage===!1,alphaMap:tt,alphaTest:yt,alphaHash:_t,combine:M.combine,mapUv:Jt&&g(M.map.channel),aoMapUv:U&&g(M.aoMap.channel),lightMapUv:At&&g(M.lightMap.channel),bumpMapUv:Q&&g(M.bumpMap.channel),normalMapUv:ut&&g(M.normalMap.channel),displacementMapUv:ht&&g(M.displacementMap.channel),emissiveMapUv:Ot&&g(M.emissiveMap.channel),metalnessMapUv:gt&&g(M.metalnessMap.channel),roughnessMapUv:L&&g(M.roughnessMap.channel),anisotropyMapUv:ft&&g(M.anisotropyMap.channel),clearcoatMapUv:St&&g(M.clearcoatMap.channel),clearcoatNormalMapUv:Qt&&g(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&g(M.clearcoatRoughnessMap.channel),iridescenceMapUv:wt&&g(M.iridescenceMap.channel),iridescenceThicknessMapUv:Gt&&g(M.iridescenceThicknessMap.channel),sheenColorMapUv:Vt&&g(M.sheenColorMap.channel),sheenRoughnessMapUv:bt&&g(M.sheenRoughnessMap.channel),specularMapUv:te&&g(M.specularMap.channel),specularColorMapUv:$t&&g(M.specularColorMap.channel),specularIntensityMapUv:ve&&g(M.specularIntensityMap.channel),transmissionMapUv:F&&g(M.transmissionMap.channel),thicknessMapUv:pt&&g(M.thicknessMap.channel),alphaMapUv:tt&&g(M.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(ut||A),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!z.attributes.uv&&(Jt||tt),fog:!!k,useFog:M.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:xt,skinning:I.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:ct,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:Le,decodeVideoTexture:Jt&&M.map.isVideoTexture===!0&&ne.getTransfer(M.map.colorSpace)===de,decodeVideoTextureEmissive:Ot&&M.emissiveMap.isVideoTexture===!0&&ne.getTransfer(M.emissiveMap.colorSpace)===de,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Pn,flipSided:M.side===Sn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:qt&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&M.extensions.multiDraw===!0||Ft)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return rn.vertexUv1s=c.has(1),rn.vertexUv2s=c.has(2),rn.vertexUv3s=c.has(3),c.clear(),rn}function m(M){const S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(const C in M.defines)S.push(C),S.push(M.defines[C]);return M.isRawShaderMaterial===!1&&(w(S,M),x(S,M),S.push(n.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function w(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function x(M,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),M.push(a.mask)}function y(M){const S=p[M.type];let C;if(S){const D=_i[S];C=Dv.clone(D.uniforms)}else C=M.uniforms;return C}function T(M,S){let C;for(let D=0,I=h.length;D<I;D++){const k=h[D];if(k.cacheKey===S){C=k,++C.usedTimes;break}}return C===void 0&&(C=new qS(n,S,M,r),h.push(C)),C}function v(M){if(--M.usedTimes===0){const S=h.indexOf(M);h[S]=h[h.length-1],h.pop(),M.destroy()}}function b(M){l.remove(M)}function E(){l.dispose()}return{getParameters:_,getProgramCacheKey:m,getUniforms:y,acquireProgram:T,releaseProgram:v,releaseShaderCache:b,programs:h,dispose:E}}function ZS(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function JS(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Pp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Rp(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(d,u,f,p,g,_){let m=n[t];return m===void 0?(m={id:d.id,object:d,geometry:u,material:f,groupOrder:p,renderOrder:d.renderOrder,z:g,group:_},n[t]=m):(m.id=d.id,m.object=d,m.geometry=u,m.material=f,m.groupOrder=p,m.renderOrder=d.renderOrder,m.z=g,m.group=_),t++,m}function a(d,u,f,p,g,_){const m=o(d,u,f,p,g,_);f.transmission>0?i.push(m):f.transparent===!0?s.push(m):e.push(m)}function l(d,u,f,p,g,_){const m=o(d,u,f,p,g,_);f.transmission>0?i.unshift(m):f.transparent===!0?s.unshift(m):e.unshift(m)}function c(d,u){e.length>1&&e.sort(d||JS),i.length>1&&i.sort(u||Pp),s.length>1&&s.sort(u||Pp)}function h(){for(let d=t,u=n.length;d<u;d++){const f=n[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function QS(){let n=new WeakMap;function t(i,s){const r=n.get(i);let o;return r===void 0?(o=new Rp,n.set(i,[o])):s>=r.length?(o=new Rp,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function tM(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new Ht};break;case"SpotLight":e={position:new R,direction:new R,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":e={color:new Ht,position:new R,halfWidth:new R,halfHeight:new R};break}return n[t.id]=e,e}}}function eM(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let nM=0;function iM(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function sM(n){const t=new tM,e=eM(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new R);const s=new R,r=new me,o=new me;function a(c){let h=0,d=0,u=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let f=0,p=0,g=0,_=0,m=0,w=0,x=0,y=0,T=0,v=0,b=0;c.sort(iM);for(let M=0,S=c.length;M<S;M++){const C=c[M],D=C.color,I=C.intensity,k=C.distance,z=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=D.r*I,d+=D.g*I,u+=D.b*I;else if(C.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(C.sh.coefficients[O],I);b++}else if(C.isDirectionalLight){const O=t.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const Y=C.shadow,G=e.get(C);G.shadowIntensity=Y.intensity,G.shadowBias=Y.bias,G.shadowNormalBias=Y.normalBias,G.shadowRadius=Y.radius,G.shadowMapSize=Y.mapSize,i.directionalShadow[f]=G,i.directionalShadowMap[f]=z,i.directionalShadowMatrix[f]=C.shadow.matrix,w++}i.directional[f]=O,f++}else if(C.isSpotLight){const O=t.get(C);O.position.setFromMatrixPosition(C.matrixWorld),O.color.copy(D).multiplyScalar(I),O.distance=k,O.coneCos=Math.cos(C.angle),O.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),O.decay=C.decay,i.spot[g]=O;const Y=C.shadow;if(C.map&&(i.spotLightMap[T]=C.map,T++,Y.updateMatrices(C),C.castShadow&&v++),i.spotLightMatrix[g]=Y.matrix,C.castShadow){const G=e.get(C);G.shadowIntensity=Y.intensity,G.shadowBias=Y.bias,G.shadowNormalBias=Y.normalBias,G.shadowRadius=Y.radius,G.shadowMapSize=Y.mapSize,i.spotShadow[g]=G,i.spotShadowMap[g]=z,y++}g++}else if(C.isRectAreaLight){const O=t.get(C);O.color.copy(D).multiplyScalar(I),O.halfWidth.set(C.width*.5,0,0),O.halfHeight.set(0,C.height*.5,0),i.rectArea[_]=O,_++}else if(C.isPointLight){const O=t.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),O.distance=C.distance,O.decay=C.decay,C.castShadow){const Y=C.shadow,G=e.get(C);G.shadowIntensity=Y.intensity,G.shadowBias=Y.bias,G.shadowNormalBias=Y.normalBias,G.shadowRadius=Y.radius,G.shadowMapSize=Y.mapSize,G.shadowCameraNear=Y.camera.near,G.shadowCameraFar=Y.camera.far,i.pointShadow[p]=G,i.pointShadowMap[p]=z,i.pointShadowMatrix[p]=C.shadow.matrix,x++}i.point[p]=O,p++}else if(C.isHemisphereLight){const O=t.get(C);O.skyColor.copy(C.color).multiplyScalar(I),O.groundColor.copy(C.groundColor).multiplyScalar(I),i.hemi[m]=O,m++}}_>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=dt.LTC_FLOAT_1,i.rectAreaLTC2=dt.LTC_FLOAT_2):(i.rectAreaLTC1=dt.LTC_HALF_1,i.rectAreaLTC2=dt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;const E=i.hash;(E.directionalLength!==f||E.pointLength!==p||E.spotLength!==g||E.rectAreaLength!==_||E.hemiLength!==m||E.numDirectionalShadows!==w||E.numPointShadows!==x||E.numSpotShadows!==y||E.numSpotMaps!==T||E.numLightProbes!==b)&&(i.directional.length=f,i.spot.length=g,i.rectArea.length=_,i.point.length=p,i.hemi.length=m,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=y+T-v,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=v,i.numLightProbes=b,E.directionalLength=f,E.pointLength=p,E.spotLength=g,E.rectAreaLength=_,E.hemiLength=m,E.numDirectionalShadows=w,E.numPointShadows=x,E.numSpotShadows=y,E.numSpotMaps=T,E.numLightProbes=b,i.version=nM++)}function l(c,h){let d=0,u=0,f=0,p=0,g=0;const _=h.matrixWorldInverse;for(let m=0,w=c.length;m<w;m++){const x=c[m];if(x.isDirectionalLight){const y=i.directional[d];y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(_),d++}else if(x.isSpotLight){const y=i.spot[f];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(_),y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(_),f++}else if(x.isRectAreaLight){const y=i.rectArea[p];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(_),o.identity(),r.copy(x.matrixWorld),r.premultiply(_),o.extractRotation(r),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),p++}else if(x.isPointLight){const y=i.point[u];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(_),u++}else if(x.isHemisphereLight){const y=i.hemi[g];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(_),g++}}}return{setup:a,setupView:l,state:i}}function Lp(n){const t=new sM(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function rM(n){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Lp(n),t.set(s,[a])):r>=o.length?(a=new Lp(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}class oM extends tr{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=z_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class aM extends tr{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const lM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cM=`uniform sampler2D shadow_pass;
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
}`;function hM(n,t,e){let i=new _d;const s=new nt,r=new nt,o=new fe,a=new oM({depthPacking:H_}),l=new aM,c={},h=e.maxTextureSize,d={[xs]:Sn,[Sn]:xs,[Pn]:Pn},u=new Ue({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:lM,fragmentShader:cM}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const p=new _e;p.setAttribute("position",new ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new Et(p,u),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ym;let m=this.type;this.render=function(v,b,E){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||v.length===0)return;const M=n.getRenderTarget(),S=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),D=n.state;D.setBlending(vs),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const I=m!==Hi&&this.type===Hi,k=m===Hi&&this.type!==Hi;for(let z=0,O=v.length;z<O;z++){const Y=v[z],G=Y.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const it=G.getFrameExtents();if(s.multiply(it),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/it.x),s.x=r.x*it.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/it.y),s.y=r.y*it.y,G.mapSize.y=r.y)),G.map===null||I===!0||k===!0){const Z=this.type!==Hi?{minFilter:Rn,magFilter:Rn}:{};G.map!==null&&G.map.dispose(),G.map=new Ss(s.x,s.y,Z),G.map.texture.name=Y.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();const rt=G.getViewportCount();for(let Z=0;Z<rt;Z++){const ct=G.getViewport(Z);o.set(r.x*ct.x,r.y*ct.y,r.x*ct.z,r.y*ct.w),D.viewport(o),G.updateMatrices(Y,Z),i=G.getFrustum(),y(b,E,G.camera,Y,this.type)}G.isPointLightShadow!==!0&&this.type===Hi&&w(G,E),G.needsUpdate=!1}m=this.type,_.needsUpdate=!1,n.setRenderTarget(M,S,C)};function w(v,b){const E=t.update(g);u.defines.VSM_SAMPLES!==v.blurSamples&&(u.defines.VSM_SAMPLES=v.blurSamples,f.defines.VSM_SAMPLES=v.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),v.mapPass===null&&(v.mapPass=new Ss(s.x,s.y)),u.uniforms.shadow_pass.value=v.map.texture,u.uniforms.resolution.value=v.mapSize,u.uniforms.radius.value=v.radius,n.setRenderTarget(v.mapPass),n.clear(),n.renderBufferDirect(b,null,E,u,g,null),f.uniforms.shadow_pass.value=v.mapPass.texture,f.uniforms.resolution.value=v.mapSize,f.uniforms.radius.value=v.radius,n.setRenderTarget(v.map),n.clear(),n.renderBufferDirect(b,null,E,f,g,null)}function x(v,b,E,M){let S=null;const C=E.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(C!==void 0)S=C;else if(S=E.isPointLight===!0?l:a,n.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){const D=S.uuid,I=b.uuid;let k=c[D];k===void 0&&(k={},c[D]=k);let z=k[I];z===void 0&&(z=S.clone(),k[I]=z,b.addEventListener("dispose",T)),S=z}if(S.visible=b.visible,S.wireframe=b.wireframe,M===Hi?S.side=b.shadowSide!==null?b.shadowSide:b.side:S.side=b.shadowSide!==null?b.shadowSide:d[b.side],S.alphaMap=b.alphaMap,S.alphaTest=b.alphaTest,S.map=b.map,S.clipShadows=b.clipShadows,S.clippingPlanes=b.clippingPlanes,S.clipIntersection=b.clipIntersection,S.displacementMap=b.displacementMap,S.displacementScale=b.displacementScale,S.displacementBias=b.displacementBias,S.wireframeLinewidth=b.wireframeLinewidth,S.linewidth=b.linewidth,E.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const D=n.properties.get(S);D.light=E}return S}function y(v,b,E,M,S){if(v.visible===!1)return;if(v.layers.test(b.layers)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&S===Hi)&&(!v.frustumCulled||i.intersectsObject(v))){v.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,v.matrixWorld);const I=t.update(v),k=v.material;if(Array.isArray(k)){const z=I.groups;for(let O=0,Y=z.length;O<Y;O++){const G=z[O],it=k[G.materialIndex];if(it&&it.visible){const rt=x(v,it,M,S);v.onBeforeShadow(n,v,b,E,I,rt,G),n.renderBufferDirect(E,null,I,rt,v,G),v.onAfterShadow(n,v,b,E,I,rt,G)}}}else if(k.visible){const z=x(v,k,M,S);v.onBeforeShadow(n,v,b,E,I,z,null),n.renderBufferDirect(E,null,I,z,v,null),v.onAfterShadow(n,v,b,E,I,z,null)}}const D=v.children;for(let I=0,k=D.length;I<k;I++)y(D[I],b,E,M,S)}function T(v){v.target.removeEventListener("dispose",T);for(const E in c){const M=c[E],S=v.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}const uM={[Wh]:Xh,[qh]:$h,[Yh]:Kh,[Gr]:jh,[Xh]:Wh,[$h]:qh,[Kh]:Yh,[jh]:Gr};function dM(n,t){function e(){let F=!1;const pt=new fe;let q=null;const tt=new fe(0,0,0,0);return{setMask:function(yt){q!==yt&&!F&&(n.colorMask(yt,yt,yt,yt),q=yt)},setLocked:function(yt){F=yt},setClear:function(yt,_t,qt,Le,rn){rn===!0&&(yt*=Le,_t*=Le,qt*=Le),pt.set(yt,_t,qt,Le),tt.equals(pt)===!1&&(n.clearColor(yt,_t,qt,Le),tt.copy(pt))},reset:function(){F=!1,q=null,tt.set(-1,0,0,0)}}}function i(){let F=!1,pt=!1,q=null,tt=null,yt=null;return{setReversed:function(_t){if(pt!==_t){const qt=t.get("EXT_clip_control");pt?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT);const Le=yt;yt=null,this.setClear(Le)}pt=_t},getReversed:function(){return pt},setTest:function(_t){_t?st(n.DEPTH_TEST):xt(n.DEPTH_TEST)},setMask:function(_t){q!==_t&&!F&&(n.depthMask(_t),q=_t)},setFunc:function(_t){if(pt&&(_t=uM[_t]),tt!==_t){switch(_t){case Wh:n.depthFunc(n.NEVER);break;case Xh:n.depthFunc(n.ALWAYS);break;case qh:n.depthFunc(n.LESS);break;case Gr:n.depthFunc(n.LEQUAL);break;case Yh:n.depthFunc(n.EQUAL);break;case jh:n.depthFunc(n.GEQUAL);break;case $h:n.depthFunc(n.GREATER);break;case Kh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}tt=_t}},setLocked:function(_t){F=_t},setClear:function(_t){yt!==_t&&(pt&&(_t=1-_t),n.clearDepth(_t),yt=_t)},reset:function(){F=!1,q=null,tt=null,yt=null,pt=!1}}}function s(){let F=!1,pt=null,q=null,tt=null,yt=null,_t=null,qt=null,Le=null,rn=null;return{setTest:function(ce){F||(ce?st(n.STENCIL_TEST):xt(n.STENCIL_TEST))},setMask:function(ce){pt!==ce&&!F&&(n.stencilMask(ce),pt=ce)},setFunc:function(ce,Zn,Ii){(q!==ce||tt!==Zn||yt!==Ii)&&(n.stencilFunc(ce,Zn,Ii),q=ce,tt=Zn,yt=Ii)},setOp:function(ce,Zn,Ii){(_t!==ce||qt!==Zn||Le!==Ii)&&(n.stencilOp(ce,Zn,Ii),_t=ce,qt=Zn,Le=Ii)},setLocked:function(ce){F=ce},setClear:function(ce){rn!==ce&&(n.clearStencil(ce),rn=ce)},reset:function(){F=!1,pt=null,q=null,tt=null,yt=null,_t=null,qt=null,Le=null,rn=null}}}const r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap;let h={},d={},u=new WeakMap,f=[],p=null,g=!1,_=null,m=null,w=null,x=null,y=null,T=null,v=null,b=new Ht(0,0,0),E=0,M=!1,S=null,C=null,D=null,I=null,k=null;const z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,Y=0;const G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(G)[1]),O=Y>=1):G.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),O=Y>=2);let it=null,rt={};const Z=n.getParameter(n.SCISSOR_BOX),ct=n.getParameter(n.VIEWPORT),Dt=new fe().fromArray(Z),X=new fe().fromArray(ct);function j(F,pt,q,tt){const yt=new Uint8Array(4),_t=n.createTexture();n.bindTexture(F,_t),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let qt=0;qt<q;qt++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(pt,0,n.RGBA,1,1,tt,0,n.RGBA,n.UNSIGNED_BYTE,yt):n.texImage2D(pt+qt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,yt);return _t}const mt={};mt[n.TEXTURE_2D]=j(n.TEXTURE_2D,n.TEXTURE_2D,1),mt[n.TEXTURE_CUBE_MAP]=j(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),mt[n.TEXTURE_2D_ARRAY]=j(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),mt[n.TEXTURE_3D]=j(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),st(n.DEPTH_TEST),o.setFunc(Gr),Q(!1),ut(Bf),st(n.CULL_FACE),U(vs);function st(F){h[F]!==!0&&(n.enable(F),h[F]=!0)}function xt(F){h[F]!==!1&&(n.disable(F),h[F]=!1)}function Nt(F,pt){return d[F]!==pt?(n.bindFramebuffer(F,pt),d[F]=pt,F===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=pt),F===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=pt),!0):!1}function Ft(F,pt){let q=f,tt=!1;if(F){q=u.get(pt),q===void 0&&(q=[],u.set(pt,q));const yt=F.textures;if(q.length!==yt.length||q[0]!==n.COLOR_ATTACHMENT0){for(let _t=0,qt=yt.length;_t<qt;_t++)q[_t]=n.COLOR_ATTACHMENT0+_t;q.length=yt.length,tt=!0}}else q[0]!==n.BACK&&(q[0]=n.BACK,tt=!0);tt&&n.drawBuffers(q)}function Jt(F){return p!==F?(n.useProgram(F),p=F,!0):!1}const J={[ks]:n.FUNC_ADD,[f_]:n.FUNC_SUBTRACT,[p_]:n.FUNC_REVERSE_SUBTRACT};J[m_]=n.MIN,J[g_]=n.MAX;const ot={[__]:n.ZERO,[v_]:n.ONE,[y_]:n.SRC_COLOR,[Gh]:n.SRC_ALPHA,[E_]:n.SRC_ALPHA_SATURATE,[w_]:n.DST_COLOR,[S_]:n.DST_ALPHA,[x_]:n.ONE_MINUS_SRC_COLOR,[Vh]:n.ONE_MINUS_SRC_ALPHA,[b_]:n.ONE_MINUS_DST_COLOR,[M_]:n.ONE_MINUS_DST_ALPHA,[T_]:n.CONSTANT_COLOR,[A_]:n.ONE_MINUS_CONSTANT_COLOR,[C_]:n.CONSTANT_ALPHA,[P_]:n.ONE_MINUS_CONSTANT_ALPHA};function U(F,pt,q,tt,yt,_t,qt,Le,rn,ce){if(F===vs){g===!0&&(xt(n.BLEND),g=!1);return}if(g===!1&&(st(n.BLEND),g=!0),F!==d_){if(F!==_||ce!==M){if((m!==ks||y!==ks)&&(n.blendEquation(n.FUNC_ADD),m=ks,y=ks),ce)switch(F){case Fr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case nn:n.blendFunc(n.ONE,n.ONE);break;case Nf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Of:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Fr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case nn:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Nf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Of:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}w=null,x=null,T=null,v=null,b.set(0,0,0),E=0,_=F,M=ce}return}yt=yt||pt,_t=_t||q,qt=qt||tt,(pt!==m||yt!==y)&&(n.blendEquationSeparate(J[pt],J[yt]),m=pt,y=yt),(q!==w||tt!==x||_t!==T||qt!==v)&&(n.blendFuncSeparate(ot[q],ot[tt],ot[_t],ot[qt]),w=q,x=tt,T=_t,v=qt),(Le.equals(b)===!1||rn!==E)&&(n.blendColor(Le.r,Le.g,Le.b,rn),b.copy(Le),E=rn),_=F,M=!1}function At(F,pt){F.side===Pn?xt(n.CULL_FACE):st(n.CULL_FACE);let q=F.side===Sn;pt&&(q=!q),Q(q),F.blending===Fr&&F.transparent===!1?U(vs):U(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);const tt=F.stencilWrite;a.setTest(tt),tt&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Ot(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?st(n.SAMPLE_ALPHA_TO_COVERAGE):xt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Q(F){S!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),S=F)}function ut(F){F!==c_?(st(n.CULL_FACE),F!==C&&(F===Bf?n.cullFace(n.BACK):F===h_?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):xt(n.CULL_FACE),C=F}function ht(F){F!==D&&(O&&n.lineWidth(F),D=F)}function Ot(F,pt,q){F?(st(n.POLYGON_OFFSET_FILL),(I!==pt||k!==q)&&(n.polygonOffset(pt,q),I=pt,k=q)):xt(n.POLYGON_OFFSET_FILL)}function gt(F){F?st(n.SCISSOR_TEST):xt(n.SCISSOR_TEST)}function L(F){F===void 0&&(F=n.TEXTURE0+z-1),it!==F&&(n.activeTexture(F),it=F)}function A(F,pt,q){q===void 0&&(it===null?q=n.TEXTURE0+z-1:q=it);let tt=rt[q];tt===void 0&&(tt={type:void 0,texture:void 0},rt[q]=tt),(tt.type!==F||tt.texture!==pt)&&(it!==q&&(n.activeTexture(q),it=q),n.bindTexture(F,pt||mt[F]),tt.type=F,tt.texture=pt)}function H(){const F=rt[it];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function $(){try{n.compressedTexImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function et(){try{n.compressedTexImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function K(){try{n.texSubImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Tt(){try{n.texSubImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ft(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function St(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Qt(){try{n.texStorage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function at(){try{n.texStorage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function wt(){try{n.texImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Gt(){try{n.texImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Vt(F){Dt.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),Dt.copy(F))}function bt(F){X.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),X.copy(F))}function te(F,pt){let q=c.get(pt);q===void 0&&(q=new WeakMap,c.set(pt,q));let tt=q.get(F);tt===void 0&&(tt=n.getUniformBlockIndex(pt,F.name),q.set(F,tt))}function $t(F,pt){const tt=c.get(pt).get(F);l.get(pt)!==tt&&(n.uniformBlockBinding(pt,tt,F.__bindingPointIndex),l.set(pt,tt))}function ve(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},it=null,rt={},d={},u=new WeakMap,f=[],p=null,g=!1,_=null,m=null,w=null,x=null,y=null,T=null,v=null,b=new Ht(0,0,0),E=0,M=!1,S=null,C=null,D=null,I=null,k=null,Dt.set(0,0,n.canvas.width,n.canvas.height),X.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:st,disable:xt,bindFramebuffer:Nt,drawBuffers:Ft,useProgram:Jt,setBlending:U,setMaterial:At,setFlipSided:Q,setCullFace:ut,setLineWidth:ht,setPolygonOffset:Ot,setScissorTest:gt,activeTexture:L,bindTexture:A,unbindTexture:H,compressedTexImage2D:$,compressedTexImage3D:et,texImage2D:wt,texImage3D:Gt,updateUBOMapping:te,uniformBlockBinding:$t,texStorage2D:Qt,texStorage3D:at,texSubImage2D:K,texSubImage3D:Tt,compressedTexSubImage2D:ft,compressedTexSubImage3D:St,scissor:Vt,viewport:bt,reset:ve}}function Ip(n,t,e,i){const s=fM(i);switch(e){case Jm:return n*t;case tg:return n*t;case eg:return n*t*2;case ng:return n*t/s.components*s.byteLength;case dd:return n*t/s.components*s.byteLength;case ig:return n*t*2/s.components*s.byteLength;case fd:return n*t*2/s.components*s.byteLength;case Qm:return n*t*3/s.components*s.byteLength;case Yn:return n*t*4/s.components*s.byteLength;case pd:return n*t*4/s.components*s.byteLength;case yl:case xl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Sl:case Ml:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case nu:case su:return Math.max(n,16)*Math.max(t,8)/4;case eu:case iu:return Math.max(n,8)*Math.max(t,8)/2;case ru:case ou:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case au:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case lu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case cu:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case hu:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case uu:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case du:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case fu:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case pu:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case mu:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case gu:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case _u:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case vu:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case yu:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case xu:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Su:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case wl:case Mu:case wu:return Math.ceil(n/4)*Math.ceil(t/4)*16;case sg:case bu:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Eu:case Tu:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function fM(n){switch(n){case wi:case $m:return{byteLength:1,components:1};case ea:case Km:case ao:return{byteLength:2,components:1};case hd:case ud:return{byteLength:2,components:4};case $s:case cd:case vi:return{byteLength:4,components:1};case Zm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function pM(n,t,e,i,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new nt,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(L,A){return f?new OffscreenCanvas(L,A):Il("canvas")}function g(L,A,H){let $=1;const et=gt(L);if((et.width>H||et.height>H)&&($=H/Math.max(et.width,et.height)),$<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const K=Math.floor($*et.width),Tt=Math.floor($*et.height);d===void 0&&(d=p(K,Tt));const ft=A?p(K,Tt):d;return ft.width=K,ft.height=Tt,ft.getContext("2d").drawImage(L,0,0,K,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+K+"x"+Tt+")."),ft}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),L;return L}function _(L){return L.generateMipmaps}function m(L){n.generateMipmap(L)}function w(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(L,A,H,$,et=!1){if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let K=A;if(A===n.RED&&(H===n.FLOAT&&(K=n.R32F),H===n.HALF_FLOAT&&(K=n.R16F),H===n.UNSIGNED_BYTE&&(K=n.R8)),A===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(K=n.R8UI),H===n.UNSIGNED_SHORT&&(K=n.R16UI),H===n.UNSIGNED_INT&&(K=n.R32UI),H===n.BYTE&&(K=n.R8I),H===n.SHORT&&(K=n.R16I),H===n.INT&&(K=n.R32I)),A===n.RG&&(H===n.FLOAT&&(K=n.RG32F),H===n.HALF_FLOAT&&(K=n.RG16F),H===n.UNSIGNED_BYTE&&(K=n.RG8)),A===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(K=n.RG8UI),H===n.UNSIGNED_SHORT&&(K=n.RG16UI),H===n.UNSIGNED_INT&&(K=n.RG32UI),H===n.BYTE&&(K=n.RG8I),H===n.SHORT&&(K=n.RG16I),H===n.INT&&(K=n.RG32I)),A===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(K=n.RGB8UI),H===n.UNSIGNED_SHORT&&(K=n.RGB16UI),H===n.UNSIGNED_INT&&(K=n.RGB32UI),H===n.BYTE&&(K=n.RGB8I),H===n.SHORT&&(K=n.RGB16I),H===n.INT&&(K=n.RGB32I)),A===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),H===n.UNSIGNED_INT&&(K=n.RGBA32UI),H===n.BYTE&&(K=n.RGBA8I),H===n.SHORT&&(K=n.RGBA16I),H===n.INT&&(K=n.RGBA32I)),A===n.RGB&&H===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),A===n.RGBA){const Tt=et?jl:ne.getTransfer($);H===n.FLOAT&&(K=n.RGBA32F),H===n.HALF_FLOAT&&(K=n.RGBA16F),H===n.UNSIGNED_BYTE&&(K=Tt===de?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function y(L,A){let H;return L?A===null||A===$s||A===Xr?H=n.DEPTH24_STENCIL8:A===vi?H=n.DEPTH32F_STENCIL8:A===ea&&(H=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===$s||A===Xr?H=n.DEPTH_COMPONENT24:A===vi?H=n.DEPTH_COMPONENT32F:A===ea&&(H=n.DEPTH_COMPONENT16),H}function T(L,A){return _(L)===!0||L.isFramebufferTexture&&L.minFilter!==Rn&&L.minFilter!==Qe?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function v(L){const A=L.target;A.removeEventListener("dispose",v),E(A),A.isVideoTexture&&h.delete(A)}function b(L){const A=L.target;A.removeEventListener("dispose",b),S(A)}function E(L){const A=i.get(L);if(A.__webglInit===void 0)return;const H=L.source,$=u.get(H);if($){const et=$[A.__cacheKey];et.usedTimes--,et.usedTimes===0&&M(L),Object.keys($).length===0&&u.delete(H)}i.remove(L)}function M(L){const A=i.get(L);n.deleteTexture(A.__webglTexture);const H=L.source,$=u.get(H);delete $[A.__cacheKey],o.memory.textures--}function S(L){const A=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(A.__webglFramebuffer[$]))for(let et=0;et<A.__webglFramebuffer[$].length;et++)n.deleteFramebuffer(A.__webglFramebuffer[$][et]);else n.deleteFramebuffer(A.__webglFramebuffer[$]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[$])}else{if(Array.isArray(A.__webglFramebuffer))for(let $=0;$<A.__webglFramebuffer.length;$++)n.deleteFramebuffer(A.__webglFramebuffer[$]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let $=0;$<A.__webglColorRenderbuffer.length;$++)A.__webglColorRenderbuffer[$]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[$]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const H=L.textures;for(let $=0,et=H.length;$<et;$++){const K=i.get(H[$]);K.__webglTexture&&(n.deleteTexture(K.__webglTexture),o.memory.textures--),i.remove(H[$])}i.remove(L)}let C=0;function D(){C=0}function I(){const L=C;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),C+=1,L}function k(L){const A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function z(L,A){const H=i.get(L);if(L.isVideoTexture&&ht(L),L.isRenderTargetTexture===!1&&L.version>0&&H.__version!==L.version){const $=L.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(H,L,A);return}}e.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+A)}function O(L,A){const H=i.get(L);if(L.version>0&&H.__version!==L.version){X(H,L,A);return}e.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+A)}function Y(L,A){const H=i.get(L);if(L.version>0&&H.__version!==L.version){X(H,L,A);return}e.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+A)}function G(L,A){const H=i.get(L);if(L.version>0&&H.__version!==L.version){j(H,L,A);return}e.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+A)}const it={[Qh]:n.REPEAT,[Wi]:n.CLAMP_TO_EDGE,[tu]:n.MIRRORED_REPEAT},rt={[Rn]:n.NEAREST,[O_]:n.NEAREST_MIPMAP_NEAREST,[Ea]:n.NEAREST_MIPMAP_LINEAR,[Qe]:n.LINEAR,[bc]:n.LINEAR_MIPMAP_NEAREST,[Xi]:n.LINEAR_MIPMAP_LINEAR},Z={[V_]:n.NEVER,[$_]:n.ALWAYS,[W_]:n.LESS,[og]:n.LEQUAL,[X_]:n.EQUAL,[j_]:n.GEQUAL,[q_]:n.GREATER,[Y_]:n.NOTEQUAL};function ct(L,A){if(A.type===vi&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Qe||A.magFilter===bc||A.magFilter===Ea||A.magFilter===Xi||A.minFilter===Qe||A.minFilter===bc||A.minFilter===Ea||A.minFilter===Xi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,it[A.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,it[A.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,it[A.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,rt[A.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,rt[A.minFilter]),A.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,Z[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Rn||A.minFilter!==Ea&&A.minFilter!==Xi||A.type===vi&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");n.texParameterf(L,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function Dt(L,A){let H=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",v));const $=A.source;let et=u.get($);et===void 0&&(et={},u.set($,et));const K=k(A);if(K!==L.__cacheKey){et[K]===void 0&&(et[K]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,H=!0),et[K].usedTimes++;const Tt=et[L.__cacheKey];Tt!==void 0&&(et[L.__cacheKey].usedTimes--,Tt.usedTimes===0&&M(A)),L.__cacheKey=K,L.__webglTexture=et[K].texture}return H}function X(L,A,H){let $=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&($=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&($=n.TEXTURE_3D);const et=Dt(L,A),K=A.source;e.bindTexture($,L.__webglTexture,n.TEXTURE0+H);const Tt=i.get(K);if(K.version!==Tt.__version||et===!0){e.activeTexture(n.TEXTURE0+H);const ft=ne.getPrimaries(ne.workingColorSpace),St=A.colorSpace===gs?null:ne.getPrimaries(A.colorSpace),Qt=A.colorSpace===gs||ft===St?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt);let at=g(A.image,!1,s.maxTextureSize);at=Ot(A,at);const wt=r.convert(A.format,A.colorSpace),Gt=r.convert(A.type);let Vt=x(A.internalFormat,wt,Gt,A.colorSpace,A.isVideoTexture);ct($,A);let bt;const te=A.mipmaps,$t=A.isVideoTexture!==!0,ve=Tt.__version===void 0||et===!0,F=K.dataReady,pt=T(A,at);if(A.isDepthTexture)Vt=y(A.format===qr,A.type),ve&&($t?e.texStorage2D(n.TEXTURE_2D,1,Vt,at.width,at.height):e.texImage2D(n.TEXTURE_2D,0,Vt,at.width,at.height,0,wt,Gt,null));else if(A.isDataTexture)if(te.length>0){$t&&ve&&e.texStorage2D(n.TEXTURE_2D,pt,Vt,te[0].width,te[0].height);for(let q=0,tt=te.length;q<tt;q++)bt=te[q],$t?F&&e.texSubImage2D(n.TEXTURE_2D,q,0,0,bt.width,bt.height,wt,Gt,bt.data):e.texImage2D(n.TEXTURE_2D,q,Vt,bt.width,bt.height,0,wt,Gt,bt.data);A.generateMipmaps=!1}else $t?(ve&&e.texStorage2D(n.TEXTURE_2D,pt,Vt,at.width,at.height),F&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,at.width,at.height,wt,Gt,at.data)):e.texImage2D(n.TEXTURE_2D,0,Vt,at.width,at.height,0,wt,Gt,at.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){$t&&ve&&e.texStorage3D(n.TEXTURE_2D_ARRAY,pt,Vt,te[0].width,te[0].height,at.depth);for(let q=0,tt=te.length;q<tt;q++)if(bt=te[q],A.format!==Yn)if(wt!==null)if($t){if(F)if(A.layerUpdates.size>0){const yt=Ip(bt.width,bt.height,A.format,A.type);for(const _t of A.layerUpdates){const qt=bt.data.subarray(_t*yt/bt.data.BYTES_PER_ELEMENT,(_t+1)*yt/bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,_t,bt.width,bt.height,1,wt,qt)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,bt.width,bt.height,at.depth,wt,bt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,q,Vt,bt.width,bt.height,at.depth,0,bt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $t?F&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,bt.width,bt.height,at.depth,wt,Gt,bt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,q,Vt,bt.width,bt.height,at.depth,0,wt,Gt,bt.data)}else{$t&&ve&&e.texStorage2D(n.TEXTURE_2D,pt,Vt,te[0].width,te[0].height);for(let q=0,tt=te.length;q<tt;q++)bt=te[q],A.format!==Yn?wt!==null?$t?F&&e.compressedTexSubImage2D(n.TEXTURE_2D,q,0,0,bt.width,bt.height,wt,bt.data):e.compressedTexImage2D(n.TEXTURE_2D,q,Vt,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$t?F&&e.texSubImage2D(n.TEXTURE_2D,q,0,0,bt.width,bt.height,wt,Gt,bt.data):e.texImage2D(n.TEXTURE_2D,q,Vt,bt.width,bt.height,0,wt,Gt,bt.data)}else if(A.isDataArrayTexture)if($t){if(ve&&e.texStorage3D(n.TEXTURE_2D_ARRAY,pt,Vt,at.width,at.height,at.depth),F)if(A.layerUpdates.size>0){const q=Ip(at.width,at.height,A.format,A.type);for(const tt of A.layerUpdates){const yt=at.data.subarray(tt*q/at.data.BYTES_PER_ELEMENT,(tt+1)*q/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,tt,at.width,at.height,1,wt,Gt,yt)}A.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,wt,Gt,at.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Vt,at.width,at.height,at.depth,0,wt,Gt,at.data);else if(A.isData3DTexture)$t?(ve&&e.texStorage3D(n.TEXTURE_3D,pt,Vt,at.width,at.height,at.depth),F&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,wt,Gt,at.data)):e.texImage3D(n.TEXTURE_3D,0,Vt,at.width,at.height,at.depth,0,wt,Gt,at.data);else if(A.isFramebufferTexture){if(ve)if($t)e.texStorage2D(n.TEXTURE_2D,pt,Vt,at.width,at.height);else{let q=at.width,tt=at.height;for(let yt=0;yt<pt;yt++)e.texImage2D(n.TEXTURE_2D,yt,Vt,q,tt,0,wt,Gt,null),q>>=1,tt>>=1}}else if(te.length>0){if($t&&ve){const q=gt(te[0]);e.texStorage2D(n.TEXTURE_2D,pt,Vt,q.width,q.height)}for(let q=0,tt=te.length;q<tt;q++)bt=te[q],$t?F&&e.texSubImage2D(n.TEXTURE_2D,q,0,0,wt,Gt,bt):e.texImage2D(n.TEXTURE_2D,q,Vt,wt,Gt,bt);A.generateMipmaps=!1}else if($t){if(ve){const q=gt(at);e.texStorage2D(n.TEXTURE_2D,pt,Vt,q.width,q.height)}F&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,wt,Gt,at)}else e.texImage2D(n.TEXTURE_2D,0,Vt,wt,Gt,at);_(A)&&m($),Tt.__version=K.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function j(L,A,H){if(A.image.length!==6)return;const $=Dt(L,A),et=A.source;e.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+H);const K=i.get(et);if(et.version!==K.__version||$===!0){e.activeTexture(n.TEXTURE0+H);const Tt=ne.getPrimaries(ne.workingColorSpace),ft=A.colorSpace===gs?null:ne.getPrimaries(A.colorSpace),St=A.colorSpace===gs||Tt===ft?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);const Qt=A.isCompressedTexture||A.image[0].isCompressedTexture,at=A.image[0]&&A.image[0].isDataTexture,wt=[];for(let tt=0;tt<6;tt++)!Qt&&!at?wt[tt]=g(A.image[tt],!0,s.maxCubemapSize):wt[tt]=at?A.image[tt].image:A.image[tt],wt[tt]=Ot(A,wt[tt]);const Gt=wt[0],Vt=r.convert(A.format,A.colorSpace),bt=r.convert(A.type),te=x(A.internalFormat,Vt,bt,A.colorSpace),$t=A.isVideoTexture!==!0,ve=K.__version===void 0||$===!0,F=et.dataReady;let pt=T(A,Gt);ct(n.TEXTURE_CUBE_MAP,A);let q;if(Qt){$t&&ve&&e.texStorage2D(n.TEXTURE_CUBE_MAP,pt,te,Gt.width,Gt.height);for(let tt=0;tt<6;tt++){q=wt[tt].mipmaps;for(let yt=0;yt<q.length;yt++){const _t=q[yt];A.format!==Yn?Vt!==null?$t?F&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,yt,0,0,_t.width,_t.height,Vt,_t.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,yt,te,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$t?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,yt,0,0,_t.width,_t.height,Vt,bt,_t.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,yt,te,_t.width,_t.height,0,Vt,bt,_t.data)}}}else{if(q=A.mipmaps,$t&&ve){q.length>0&&pt++;const tt=gt(wt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,pt,te,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(at){$t?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,wt[tt].width,wt[tt].height,Vt,bt,wt[tt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,te,wt[tt].width,wt[tt].height,0,Vt,bt,wt[tt].data);for(let yt=0;yt<q.length;yt++){const qt=q[yt].image[tt].image;$t?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,yt+1,0,0,qt.width,qt.height,Vt,bt,qt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,yt+1,te,qt.width,qt.height,0,Vt,bt,qt.data)}}else{$t?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Vt,bt,wt[tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,te,Vt,bt,wt[tt]);for(let yt=0;yt<q.length;yt++){const _t=q[yt];$t?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,yt+1,0,0,Vt,bt,_t.image[tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,yt+1,te,Vt,bt,_t.image[tt])}}}_(A)&&m(n.TEXTURE_CUBE_MAP),K.__version=et.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function mt(L,A,H,$,et,K){const Tt=r.convert(H.format,H.colorSpace),ft=r.convert(H.type),St=x(H.internalFormat,Tt,ft,H.colorSpace),Qt=i.get(A),at=i.get(H);if(at.__renderTarget=A,!Qt.__hasExternalTextures){const wt=Math.max(1,A.width>>K),Gt=Math.max(1,A.height>>K);et===n.TEXTURE_3D||et===n.TEXTURE_2D_ARRAY?e.texImage3D(et,K,St,wt,Gt,A.depth,0,Tt,ft,null):e.texImage2D(et,K,St,wt,Gt,0,Tt,ft,null)}e.bindFramebuffer(n.FRAMEBUFFER,L),ut(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,$,et,at.__webglTexture,0,Q(A)):(et===n.TEXTURE_2D||et>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,$,et,at.__webglTexture,K),e.bindFramebuffer(n.FRAMEBUFFER,null)}function st(L,A,H){if(n.bindRenderbuffer(n.RENDERBUFFER,L),A.depthBuffer){const $=A.depthTexture,et=$&&$.isDepthTexture?$.type:null,K=y(A.stencilBuffer,et),Tt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=Q(A);ut(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ft,K,A.width,A.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,ft,K,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,K,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Tt,n.RENDERBUFFER,L)}else{const $=A.textures;for(let et=0;et<$.length;et++){const K=$[et],Tt=r.convert(K.format,K.colorSpace),ft=r.convert(K.type),St=x(K.internalFormat,Tt,ft,K.colorSpace),Qt=Q(A);H&&ut(A)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Qt,St,A.width,A.height):ut(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Qt,St,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,St,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function xt(L,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=i.get(A.depthTexture);$.__renderTarget=A,(!$.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),z(A.depthTexture,0);const et=$.__webglTexture,K=Q(A);if(A.depthTexture.format===Br)ut(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,et,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,et,0);else if(A.depthTexture.format===qr)ut(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,et,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function Nt(L){const A=i.get(L),H=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){const $=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),$){const et=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,$.removeEventListener("dispose",et)};$.addEventListener("dispose",et),A.__depthDisposeCallback=et}A.__boundDepthTexture=$}if(L.depthTexture&&!A.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");xt(A.__webglFramebuffer,L)}else if(H){A.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[$]),A.__webglDepthbuffer[$]===void 0)A.__webglDepthbuffer[$]=n.createRenderbuffer(),st(A.__webglDepthbuffer[$],L,!1);else{const et=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=A.__webglDepthbuffer[$];n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,K)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),st(A.__webglDepthbuffer,L,!1);else{const $=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,et=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,et),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,et)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ft(L,A,H){const $=i.get(L);A!==void 0&&mt($.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&Nt(L)}function Jt(L){const A=L.texture,H=i.get(L),$=i.get(A);L.addEventListener("dispose",b);const et=L.textures,K=L.isWebGLCubeRenderTarget===!0,Tt=et.length>1;if(Tt||($.__webglTexture===void 0&&($.__webglTexture=n.createTexture()),$.__version=A.version,o.memory.textures++),K){H.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(A.mipmaps&&A.mipmaps.length>0){H.__webglFramebuffer[ft]=[];for(let St=0;St<A.mipmaps.length;St++)H.__webglFramebuffer[ft][St]=n.createFramebuffer()}else H.__webglFramebuffer[ft]=n.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){H.__webglFramebuffer=[];for(let ft=0;ft<A.mipmaps.length;ft++)H.__webglFramebuffer[ft]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(Tt)for(let ft=0,St=et.length;ft<St;ft++){const Qt=i.get(et[ft]);Qt.__webglTexture===void 0&&(Qt.__webglTexture=n.createTexture(),o.memory.textures++)}if(L.samples>0&&ut(L)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ft=0;ft<et.length;ft++){const St=et[ft];H.__webglColorRenderbuffer[ft]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[ft]);const Qt=r.convert(St.format,St.colorSpace),at=r.convert(St.type),wt=x(St.internalFormat,Qt,at,St.colorSpace,L.isXRRenderTarget===!0),Gt=Q(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,Gt,wt,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.RENDERBUFFER,H.__webglColorRenderbuffer[ft])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),st(H.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(K){e.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture),ct(n.TEXTURE_CUBE_MAP,A);for(let ft=0;ft<6;ft++)if(A.mipmaps&&A.mipmaps.length>0)for(let St=0;St<A.mipmaps.length;St++)mt(H.__webglFramebuffer[ft][St],L,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,St);else mt(H.__webglFramebuffer[ft],L,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);_(A)&&m(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Tt){for(let ft=0,St=et.length;ft<St;ft++){const Qt=et[ft],at=i.get(Qt);e.bindTexture(n.TEXTURE_2D,at.__webglTexture),ct(n.TEXTURE_2D,Qt),mt(H.__webglFramebuffer,L,Qt,n.COLOR_ATTACHMENT0+ft,n.TEXTURE_2D,0),_(Qt)&&m(n.TEXTURE_2D)}e.unbindTexture()}else{let ft=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ft=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ft,$.__webglTexture),ct(ft,A),A.mipmaps&&A.mipmaps.length>0)for(let St=0;St<A.mipmaps.length;St++)mt(H.__webglFramebuffer[St],L,A,n.COLOR_ATTACHMENT0,ft,St);else mt(H.__webglFramebuffer,L,A,n.COLOR_ATTACHMENT0,ft,0);_(A)&&m(ft),e.unbindTexture()}L.depthBuffer&&Nt(L)}function J(L){const A=L.textures;for(let H=0,$=A.length;H<$;H++){const et=A[H];if(_(et)){const K=w(L),Tt=i.get(et).__webglTexture;e.bindTexture(K,Tt),m(K),e.unbindTexture()}}}const ot=[],U=[];function At(L){if(L.samples>0){if(ut(L)===!1){const A=L.textures,H=L.width,$=L.height;let et=n.COLOR_BUFFER_BIT;const K=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Tt=i.get(L),ft=A.length>1;if(ft)for(let St=0;St<A.length;St++)e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let St=0;St<A.length;St++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(et|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(et|=n.STENCIL_BUFFER_BIT)),ft){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Tt.__webglColorRenderbuffer[St]);const Qt=i.get(A[St]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Qt,0)}n.blitFramebuffer(0,0,H,$,0,0,H,$,et,n.NEAREST),l===!0&&(ot.length=0,U.length=0,ot.push(n.COLOR_ATTACHMENT0+St),L.depthBuffer&&L.resolveDepthBuffer===!1&&(ot.push(K),U.push(K),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,U)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ot))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ft)for(let St=0;St<A.length;St++){e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.RENDERBUFFER,Tt.__webglColorRenderbuffer[St]);const Qt=i.get(A[St]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.TEXTURE_2D,Qt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){const A=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function Q(L){return Math.min(s.maxSamples,L.samples)}function ut(L){const A=i.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function ht(L){const A=o.render.frame;h.get(L)!==A&&(h.set(L,A),L.update())}function Ot(L,A){const H=L.colorSpace,$=L.format,et=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||H!==lo&&H!==gs&&(ne.getTransfer(H)===de?($!==Yn||et!==wi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),A}function gt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=D,this.setTexture2D=z,this.setTexture2DArray=O,this.setTexture3D=Y,this.setTextureCube=G,this.rebindTextures=Ft,this.setupRenderTarget=Jt,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=At,this.setupDepthRenderbuffer=Nt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=ut}function mM(n,t){function e(i,s=gs){let r;const o=ne.getTransfer(s);if(i===wi)return n.UNSIGNED_BYTE;if(i===hd)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ud)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Zm)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===$m)return n.BYTE;if(i===Km)return n.SHORT;if(i===ea)return n.UNSIGNED_SHORT;if(i===cd)return n.INT;if(i===$s)return n.UNSIGNED_INT;if(i===vi)return n.FLOAT;if(i===ao)return n.HALF_FLOAT;if(i===Jm)return n.ALPHA;if(i===Qm)return n.RGB;if(i===Yn)return n.RGBA;if(i===tg)return n.LUMINANCE;if(i===eg)return n.LUMINANCE_ALPHA;if(i===Br)return n.DEPTH_COMPONENT;if(i===qr)return n.DEPTH_STENCIL;if(i===ng)return n.RED;if(i===dd)return n.RED_INTEGER;if(i===ig)return n.RG;if(i===fd)return n.RG_INTEGER;if(i===pd)return n.RGBA_INTEGER;if(i===yl||i===xl||i===Sl||i===Ml)if(o===de)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===yl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===xl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Sl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ml)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===yl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===xl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Sl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ml)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===eu||i===nu||i===iu||i===su)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===eu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===nu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===iu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===su)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ru||i===ou||i===au)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ru||i===ou)return o===de?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===au)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===lu||i===cu||i===hu||i===uu||i===du||i===fu||i===pu||i===mu||i===gu||i===_u||i===vu||i===yu||i===xu||i===Su)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===lu)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===cu)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===hu)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===uu)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===du)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===fu)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===pu)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===mu)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===gu)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===_u)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===vu)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===yu)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===xu)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Su)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===wl||i===Mu||i===wu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===wl)return o===de?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Mu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===wu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===sg||i===bu||i===Eu||i===Tu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===wl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===bu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Eu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Tu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Xr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}class gM extends xn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Je extends He{constructor(){super(),this.isGroup=!0,this.type="Group"}}const _M={type:"move"};class Zc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Je,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Je,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Je,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const g of t.hand.values()){const _=e.getJointPose(g,i),m=this._getHandJoint(c,g);_!==null&&(m.matrix.fromArray(_.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=_.radius),m.visible=_!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(_M)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Je;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const vM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yM=`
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

}`;class xM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const s=new ze,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Ue({vertexShader:vM,fragmentShader:yM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Et(new Si(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class SM extends co{constructor(t,e){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null;const g=new xM,_=e.getContextAttributes();let m=null,w=null;const x=[],y=[],T=new nt;let v=null;const b=new xn;b.viewport=new fe;const E=new xn;E.viewport=new fe;const M=[b,E],S=new gM;let C=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let j=x[X];return j===void 0&&(j=new Zc,x[X]=j),j.getTargetRaySpace()},this.getControllerGrip=function(X){let j=x[X];return j===void 0&&(j=new Zc,x[X]=j),j.getGripSpace()},this.getHand=function(X){let j=x[X];return j===void 0&&(j=new Zc,x[X]=j),j.getHandSpace()};function I(X){const j=y.indexOf(X.inputSource);if(j===-1)return;const mt=x[j];mt!==void 0&&(mt.update(X.inputSource,X.frame,c||o),mt.dispatchEvent({type:X.type,data:X.inputSource}))}function k(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",z);for(let X=0;X<x.length;X++){const j=y[X];j!==null&&(y[X]=null,x[X].disconnect(j))}C=null,D=null,g.reset(),t.setRenderTarget(m),f=null,u=null,d=null,s=null,w=null,Dt.stop(),i.isPresenting=!1,t.setPixelRatio(v),t.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",k),s.addEventListener("inputsourceschange",z),_.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(T),s.renderState.layers===void 0){const j={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,j),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new Ss(f.framebufferWidth,f.framebufferHeight,{format:Yn,type:wi,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil})}else{let j=null,mt=null,st=null;_.depth&&(st=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=_.stencil?qr:Br,mt=_.stencil?Xr:$s);const xt={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:r};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(xt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),w=new Ss(u.textureWidth,u.textureHeight,{format:Yn,type:wi,depthTexture:new vg(u.textureWidth,u.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Dt.setContext(s),Dt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function z(X){for(let j=0;j<X.removed.length;j++){const mt=X.removed[j],st=y.indexOf(mt);st>=0&&(y[st]=null,x[st].disconnect(mt))}for(let j=0;j<X.added.length;j++){const mt=X.added[j];let st=y.indexOf(mt);if(st===-1){for(let Nt=0;Nt<x.length;Nt++)if(Nt>=y.length){y.push(mt),st=Nt;break}else if(y[Nt]===null){y[Nt]=mt,st=Nt;break}if(st===-1)break}const xt=x[st];xt&&xt.connect(mt)}}const O=new R,Y=new R;function G(X,j,mt){O.setFromMatrixPosition(j.matrixWorld),Y.setFromMatrixPosition(mt.matrixWorld);const st=O.distanceTo(Y),xt=j.projectionMatrix.elements,Nt=mt.projectionMatrix.elements,Ft=xt[14]/(xt[10]-1),Jt=xt[14]/(xt[10]+1),J=(xt[9]+1)/xt[5],ot=(xt[9]-1)/xt[5],U=(xt[8]-1)/xt[0],At=(Nt[8]+1)/Nt[0],Q=Ft*U,ut=Ft*At,ht=st/(-U+At),Ot=ht*-U;if(j.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Ot),X.translateZ(ht),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),xt[10]===-1)X.projectionMatrix.copy(j.projectionMatrix),X.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{const gt=Ft+ht,L=Jt+ht,A=Q-Ot,H=ut+(st-Ot),$=J*Jt/L*gt,et=ot*Jt/L*gt;X.projectionMatrix.makePerspective(A,H,$,et,gt,L),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function it(X,j){j===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(j.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let j=X.near,mt=X.far;g.texture!==null&&(g.depthNear>0&&(j=g.depthNear),g.depthFar>0&&(mt=g.depthFar)),S.near=E.near=b.near=j,S.far=E.far=b.far=mt,(C!==S.near||D!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),C=S.near,D=S.far),b.layers.mask=X.layers.mask|2,E.layers.mask=X.layers.mask|4,S.layers.mask=b.layers.mask|E.layers.mask;const st=X.parent,xt=S.cameras;it(S,st);for(let Nt=0;Nt<xt.length;Nt++)it(xt[Nt],st);xt.length===2?G(S,b,E):S.projectionMatrix.copy(b.projectionMatrix),rt(X,S,st)};function rt(X,j,mt){mt===null?X.matrix.copy(j.matrixWorld):(X.matrix.copy(mt.matrixWorld),X.matrix.invert(),X.matrix.multiply(j.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(j.projectionMatrix),X.projectionMatrixInverse.copy(j.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=na*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(X){l=X,u!==null&&(u.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(S)};let Z=null;function ct(X,j){if(h=j.getViewerPose(c||o),p=j,h!==null){const mt=h.views;f!==null&&(t.setRenderTargetFramebuffer(w,f.framebuffer),t.setRenderTarget(w));let st=!1;mt.length!==S.cameras.length&&(S.cameras.length=0,st=!0);for(let Nt=0;Nt<mt.length;Nt++){const Ft=mt[Nt];let Jt=null;if(f!==null)Jt=f.getViewport(Ft);else{const ot=d.getViewSubImage(u,Ft);Jt=ot.viewport,Nt===0&&(t.setRenderTargetTextures(w,ot.colorTexture,u.ignoreDepthValues?void 0:ot.depthStencilTexture),t.setRenderTarget(w))}let J=M[Nt];J===void 0&&(J=new xn,J.layers.enable(Nt),J.viewport=new fe,M[Nt]=J),J.matrix.fromArray(Ft.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(Ft.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(Jt.x,Jt.y,Jt.width,Jt.height),Nt===0&&(S.matrix.copy(J.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),st===!0&&S.cameras.push(J)}const xt=s.enabledFeatures;if(xt&&xt.includes("depth-sensing")){const Nt=d.getDepthInformation(mt[0]);Nt&&Nt.isValid&&Nt.texture&&g.init(t,Nt,s.renderState)}}for(let mt=0;mt<x.length;mt++){const st=y[mt],xt=x[mt];st!==null&&xt!==void 0&&xt.update(st,j,c||o)}Z&&Z(X,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),p=null}const Dt=new gg;Dt.setAnimationLoop(ct),this.setAnimationLoop=function(X){Z=X},this.dispose=function(){}}}const Ls=new bi,MM=new me;function wM(n,t){function e(_,m){_.matrixAutoUpdate===!0&&_.updateMatrix(),m.value.copy(_.matrix)}function i(_,m){m.color.getRGB(_.fogColor.value,fg(n)),m.isFog?(_.fogNear.value=m.near,_.fogFar.value=m.far):m.isFogExp2&&(_.fogDensity.value=m.density)}function s(_,m,w,x,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(_,m):m.isMeshToonMaterial?(r(_,m),d(_,m)):m.isMeshPhongMaterial?(r(_,m),h(_,m)):m.isMeshStandardMaterial?(r(_,m),u(_,m),m.isMeshPhysicalMaterial&&f(_,m,y)):m.isMeshMatcapMaterial?(r(_,m),p(_,m)):m.isMeshDepthMaterial?r(_,m):m.isMeshDistanceMaterial?(r(_,m),g(_,m)):m.isMeshNormalMaterial?r(_,m):m.isLineBasicMaterial?(o(_,m),m.isLineDashedMaterial&&a(_,m)):m.isPointsMaterial?l(_,m,w,x):m.isSpriteMaterial?c(_,m):m.isShadowMaterial?(_.color.value.copy(m.color),_.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(_,m){_.opacity.value=m.opacity,m.color&&_.diffuse.value.copy(m.color),m.emissive&&_.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(_.map.value=m.map,e(m.map,_.mapTransform)),m.alphaMap&&(_.alphaMap.value=m.alphaMap,e(m.alphaMap,_.alphaMapTransform)),m.bumpMap&&(_.bumpMap.value=m.bumpMap,e(m.bumpMap,_.bumpMapTransform),_.bumpScale.value=m.bumpScale,m.side===Sn&&(_.bumpScale.value*=-1)),m.normalMap&&(_.normalMap.value=m.normalMap,e(m.normalMap,_.normalMapTransform),_.normalScale.value.copy(m.normalScale),m.side===Sn&&_.normalScale.value.negate()),m.displacementMap&&(_.displacementMap.value=m.displacementMap,e(m.displacementMap,_.displacementMapTransform),_.displacementScale.value=m.displacementScale,_.displacementBias.value=m.displacementBias),m.emissiveMap&&(_.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,_.emissiveMapTransform)),m.specularMap&&(_.specularMap.value=m.specularMap,e(m.specularMap,_.specularMapTransform)),m.alphaTest>0&&(_.alphaTest.value=m.alphaTest);const w=t.get(m),x=w.envMap,y=w.envMapRotation;x&&(_.envMap.value=x,Ls.copy(y),Ls.x*=-1,Ls.y*=-1,Ls.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ls.y*=-1,Ls.z*=-1),_.envMapRotation.value.setFromMatrix4(MM.makeRotationFromEuler(Ls)),_.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,_.reflectivity.value=m.reflectivity,_.ior.value=m.ior,_.refractionRatio.value=m.refractionRatio),m.lightMap&&(_.lightMap.value=m.lightMap,_.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,_.lightMapTransform)),m.aoMap&&(_.aoMap.value=m.aoMap,_.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,_.aoMapTransform))}function o(_,m){_.diffuse.value.copy(m.color),_.opacity.value=m.opacity,m.map&&(_.map.value=m.map,e(m.map,_.mapTransform))}function a(_,m){_.dashSize.value=m.dashSize,_.totalSize.value=m.dashSize+m.gapSize,_.scale.value=m.scale}function l(_,m,w,x){_.diffuse.value.copy(m.color),_.opacity.value=m.opacity,_.size.value=m.size*w,_.scale.value=x*.5,m.map&&(_.map.value=m.map,e(m.map,_.uvTransform)),m.alphaMap&&(_.alphaMap.value=m.alphaMap,e(m.alphaMap,_.alphaMapTransform)),m.alphaTest>0&&(_.alphaTest.value=m.alphaTest)}function c(_,m){_.diffuse.value.copy(m.color),_.opacity.value=m.opacity,_.rotation.value=m.rotation,m.map&&(_.map.value=m.map,e(m.map,_.mapTransform)),m.alphaMap&&(_.alphaMap.value=m.alphaMap,e(m.alphaMap,_.alphaMapTransform)),m.alphaTest>0&&(_.alphaTest.value=m.alphaTest)}function h(_,m){_.specular.value.copy(m.specular),_.shininess.value=Math.max(m.shininess,1e-4)}function d(_,m){m.gradientMap&&(_.gradientMap.value=m.gradientMap)}function u(_,m){_.metalness.value=m.metalness,m.metalnessMap&&(_.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,_.metalnessMapTransform)),_.roughness.value=m.roughness,m.roughnessMap&&(_.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,_.roughnessMapTransform)),m.envMap&&(_.envMapIntensity.value=m.envMapIntensity)}function f(_,m,w){_.ior.value=m.ior,m.sheen>0&&(_.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),_.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(_.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,_.sheenColorMapTransform)),m.sheenRoughnessMap&&(_.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,_.sheenRoughnessMapTransform))),m.clearcoat>0&&(_.clearcoat.value=m.clearcoat,_.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(_.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,_.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(_.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Sn&&_.clearcoatNormalScale.value.negate())),m.dispersion>0&&(_.dispersion.value=m.dispersion),m.iridescence>0&&(_.iridescence.value=m.iridescence,_.iridescenceIOR.value=m.iridescenceIOR,_.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],_.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(_.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,_.iridescenceMapTransform)),m.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),m.transmission>0&&(_.transmission.value=m.transmission,_.transmissionSamplerMap.value=w.texture,_.transmissionSamplerSize.value.set(w.width,w.height),m.transmissionMap&&(_.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,_.transmissionMapTransform)),_.thickness.value=m.thickness,m.thicknessMap&&(_.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=m.attenuationDistance,_.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(_.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(_.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=m.specularIntensity,_.specularColor.value.copy(m.specularColor),m.specularColorMap&&(_.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,_.specularColorMapTransform)),m.specularIntensityMap&&(_.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,_.specularIntensityMapTransform))}function p(_,m){m.matcap&&(_.matcap.value=m.matcap)}function g(_,m){const w=t.get(m).light;_.referencePosition.value.setFromMatrixPosition(w.matrixWorld),_.nearDistance.value=w.shadow.camera.near,_.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function bM(n,t,e,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,x){const y=x.program;i.uniformBlockBinding(w,y)}function c(w,x){let y=s[w.id];y===void 0&&(p(w),y=h(w),s[w.id]=y,w.addEventListener("dispose",_));const T=x.program;i.updateUBOMapping(w,T);const v=t.render.frame;r[w.id]!==v&&(u(w),r[w.id]=v)}function h(w){const x=d();w.__bindingPointIndex=x;const y=n.createBuffer(),T=w.__size,v=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,T,v),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,y),y}function d(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(w){const x=s[w.id],y=w.uniforms,T=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let v=0,b=y.length;v<b;v++){const E=Array.isArray(y[v])?y[v]:[y[v]];for(let M=0,S=E.length;M<S;M++){const C=E[M];if(f(C,v,M,T)===!0){const D=C.__offset,I=Array.isArray(C.value)?C.value:[C.value];let k=0;for(let z=0;z<I.length;z++){const O=I[z],Y=g(O);typeof O=="number"||typeof O=="boolean"?(C.__data[0]=O,n.bufferSubData(n.UNIFORM_BUFFER,D+k,C.__data)):O.isMatrix3?(C.__data[0]=O.elements[0],C.__data[1]=O.elements[1],C.__data[2]=O.elements[2],C.__data[3]=0,C.__data[4]=O.elements[3],C.__data[5]=O.elements[4],C.__data[6]=O.elements[5],C.__data[7]=0,C.__data[8]=O.elements[6],C.__data[9]=O.elements[7],C.__data[10]=O.elements[8],C.__data[11]=0):(O.toArray(C.__data,k),k+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,D,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(w,x,y,T){const v=w.value,b=x+"_"+y;if(T[b]===void 0)return typeof v=="number"||typeof v=="boolean"?T[b]=v:T[b]=v.clone(),!0;{const E=T[b];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return T[b]=v,!0}else if(E.equals(v)===!1)return E.copy(v),!0}return!1}function p(w){const x=w.uniforms;let y=0;const T=16;for(let b=0,E=x.length;b<E;b++){const M=Array.isArray(x[b])?x[b]:[x[b]];for(let S=0,C=M.length;S<C;S++){const D=M[S],I=Array.isArray(D.value)?D.value:[D.value];for(let k=0,z=I.length;k<z;k++){const O=I[k],Y=g(O),G=y%T,it=G%Y.boundary,rt=G+it;y+=it,rt!==0&&T-rt<Y.storage&&(y+=T-rt),D.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=y,y+=Y.storage}}}const v=y%T;return v>0&&(y+=T-v),w.__size=y,w.__cache={},this}function g(w){const x={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(x.boundary=4,x.storage=4):w.isVector2?(x.boundary=8,x.storage=8):w.isVector3||w.isColor?(x.boundary=16,x.storage=12):w.isVector4?(x.boundary=16,x.storage=16):w.isMatrix3?(x.boundary=48,x.storage=48):w.isMatrix4?(x.boundary=64,x.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),x}function _(w){const x=w.target;x.removeEventListener("dispose",_);const y=o.indexOf(x.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function m(){for(const w in s)n.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}class EM{constructor(t={}){const{canvas:e=fv(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;const p=new Uint32Array(4),g=new Int32Array(4);let _=null,m=null;const w=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ke,this.toneMapping=$i,this.toneMappingExposure=1;const y=this;let T=!1,v=0,b=0,E=null,M=-1,S=null;const C=new fe,D=new fe;let I=null;const k=new Ht(0);let z=0,O=e.width,Y=e.height,G=1,it=null,rt=null;const Z=new fe(0,0,O,Y),ct=new fe(0,0,O,Y);let Dt=!1;const X=new _d;let j=!1,mt=!1;const st=new me,xt=new me,Nt=new R,Ft=new fe,Jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let J=!1;function ot(){return E===null?G:1}let U=i;function At(P,B){return e.getContext(P,B)}try{const P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ad}`),e.addEventListener("webglcontextlost",tt,!1),e.addEventListener("webglcontextrestored",yt,!1),e.addEventListener("webglcontextcreationerror",_t,!1),U===null){const B="webgl2";if(U=At(B,P),U===null)throw At(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let Q,ut,ht,Ot,gt,L,A,H,$,et,K,Tt,ft,St,Qt,at,wt,Gt,Vt,bt,te,$t,ve,F;function pt(){Q=new R3(U),Q.init(),$t=new mM(U,Q),ut=new b3(U,Q,t,$t),ht=new dM(U,Q),ut.reverseDepthBuffer&&u&&ht.buffers.depth.setReversed(!0),Ot=new D3(U),gt=new ZS,L=new pM(U,Q,ht,gt,ut,$t,Ot),A=new T3(y),H=new P3(y),$=new zv(U),ve=new M3(U,$),et=new L3(U,$,Ot,ve),K=new k3(U,et,$,Ot),Vt=new U3(U,ut,L),at=new E3(gt),Tt=new KS(y,A,H,Q,ut,ve,at),ft=new wM(y,gt),St=new QS,Qt=new rM(Q),Gt=new S3(y,A,H,ht,K,f,l),wt=new hM(y,K,ut),F=new bM(U,Ot,ut,ht),bt=new w3(U,Q,Ot),te=new I3(U,Q,Ot),Ot.programs=Tt.programs,y.capabilities=ut,y.extensions=Q,y.properties=gt,y.renderLists=St,y.shadowMap=wt,y.state=ht,y.info=Ot}pt();const q=new SM(y,U);this.xr=q,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const P=Q.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=Q.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(P){P!==void 0&&(G=P,this.setSize(O,Y,!1))},this.getSize=function(P){return P.set(O,Y)},this.setSize=function(P,B,V=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=P,Y=B,e.width=Math.floor(P*G),e.height=Math.floor(B*G),V===!0&&(e.style.width=P+"px",e.style.height=B+"px"),this.setViewport(0,0,P,B)},this.getDrawingBufferSize=function(P){return P.set(O*G,Y*G).floor()},this.setDrawingBufferSize=function(P,B,V){O=P,Y=B,G=V,e.width=Math.floor(P*V),e.height=Math.floor(B*V),this.setViewport(0,0,P,B)},this.getCurrentViewport=function(P){return P.copy(C)},this.getViewport=function(P){return P.copy(Z)},this.setViewport=function(P,B,V,W){P.isVector4?Z.set(P.x,P.y,P.z,P.w):Z.set(P,B,V,W),ht.viewport(C.copy(Z).multiplyScalar(G).round())},this.getScissor=function(P){return P.copy(ct)},this.setScissor=function(P,B,V,W){P.isVector4?ct.set(P.x,P.y,P.z,P.w):ct.set(P,B,V,W),ht.scissor(D.copy(ct).multiplyScalar(G).round())},this.getScissorTest=function(){return Dt},this.setScissorTest=function(P){ht.setScissorTest(Dt=P)},this.setOpaqueSort=function(P){it=P},this.setTransparentSort=function(P){rt=P},this.getClearColor=function(P){return P.copy(Gt.getClearColor())},this.setClearColor=function(){Gt.setClearColor.apply(Gt,arguments)},this.getClearAlpha=function(){return Gt.getClearAlpha()},this.setClearAlpha=function(){Gt.setClearAlpha.apply(Gt,arguments)},this.clear=function(P=!0,B=!0,V=!0){let W=0;if(P){let N=!1;if(E!==null){const lt=E.texture.format;N=lt===pd||lt===fd||lt===dd}if(N){const lt=E.texture.type,vt=lt===wi||lt===$s||lt===ea||lt===Xr||lt===hd||lt===ud,Ct=Gt.getClearColor(),Pt=Gt.getClearAlpha(),Wt=Ct.r,Yt=Ct.g,Rt=Ct.b;vt?(p[0]=Wt,p[1]=Yt,p[2]=Rt,p[3]=Pt,U.clearBufferuiv(U.COLOR,0,p)):(g[0]=Wt,g[1]=Yt,g[2]=Rt,g[3]=Pt,U.clearBufferiv(U.COLOR,0,g))}else W|=U.COLOR_BUFFER_BIT}B&&(W|=U.DEPTH_BUFFER_BIT),V&&(W|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",tt,!1),e.removeEventListener("webglcontextrestored",yt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),St.dispose(),Qt.dispose(),gt.dispose(),A.dispose(),H.dispose(),K.dispose(),ve.dispose(),F.dispose(),Tt.dispose(),q.dispose(),q.removeEventListener("sessionstart",Pf),q.removeEventListener("sessionend",Rf),Es.stop()};function tt(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function yt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const P=Ot.autoReset,B=wt.enabled,V=wt.autoUpdate,W=wt.needsUpdate,N=wt.type;pt(),Ot.autoReset=P,wt.enabled=B,wt.autoUpdate=V,wt.needsUpdate=W,wt.type=N}function _t(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function qt(P){const B=P.target;B.removeEventListener("dispose",qt),Le(B)}function Le(P){rn(P),gt.remove(P)}function rn(P){const B=gt.get(P).programs;B!==void 0&&(B.forEach(function(V){Tt.releaseProgram(V)}),P.isShaderMaterial&&Tt.releaseShaderCache(P))}this.renderBufferDirect=function(P,B,V,W,N,lt){B===null&&(B=Jt);const vt=N.isMesh&&N.matrixWorld.determinant()<0,Ct=o_(P,B,V,W,N);ht.setMaterial(W,vt);let Pt=V.index,Wt=1;if(W.wireframe===!0){if(Pt=et.getWireframeAttribute(V),Pt===void 0)return;Wt=2}const Yt=V.drawRange,Rt=V.attributes.position;let se=Yt.start*Wt,ye=(Yt.start+Yt.count)*Wt;lt!==null&&(se=Math.max(se,lt.start*Wt),ye=Math.min(ye,(lt.start+lt.count)*Wt)),Pt!==null?(se=Math.max(se,0),ye=Math.min(ye,Pt.count)):Rt!=null&&(se=Math.max(se,0),ye=Math.min(ye,Rt.count));const xe=ye-se;if(xe<0||xe===1/0)return;ve.setup(N,W,Ct,V,Pt);let gn,ae=bt;if(Pt!==null&&(gn=$.get(Pt),ae=te,ae.setIndex(gn)),N.isMesh)W.wireframe===!0?(ht.setLineWidth(W.wireframeLinewidth*ot()),ae.setMode(U.LINES)):ae.setMode(U.TRIANGLES);else if(N.isLine){let kt=W.linewidth;kt===void 0&&(kt=1),ht.setLineWidth(kt*ot()),N.isLineSegments?ae.setMode(U.LINES):N.isLineLoop?ae.setMode(U.LINE_LOOP):ae.setMode(U.LINE_STRIP)}else N.isPoints?ae.setMode(U.POINTS):N.isSprite&&ae.setMode(U.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)ae.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))ae.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const kt=N._multiDrawStarts,Di=N._multiDrawCounts,le=N._multiDrawCount,Jn=Pt?$.get(Pt).bytesPerElement:1,or=gt.get(W).currentProgram.getUniforms();for(let wn=0;wn<le;wn++)or.setValue(U,"_gl_DrawID",wn),ae.render(kt[wn]/Jn,Di[wn])}else if(N.isInstancedMesh)ae.renderInstances(se,xe,N.count);else if(V.isInstancedBufferGeometry){const kt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Di=Math.min(V.instanceCount,kt);ae.renderInstances(se,xe,Di)}else ae.render(se,xe)};function ce(P,B,V){P.transparent===!0&&P.side===Pn&&P.forceSinglePass===!1?(P.side=Sn,P.needsUpdate=!0,ba(P,B,V),P.side=xs,P.needsUpdate=!0,ba(P,B,V),P.side=Pn):ba(P,B,V)}this.compile=function(P,B,V=null){V===null&&(V=P),m=Qt.get(V),m.init(B),x.push(m),V.traverseVisible(function(N){N.isLight&&N.layers.test(B.layers)&&(m.pushLight(N),N.castShadow&&m.pushShadow(N))}),P!==V&&P.traverseVisible(function(N){N.isLight&&N.layers.test(B.layers)&&(m.pushLight(N),N.castShadow&&m.pushShadow(N))}),m.setupLights();const W=new Set;return P.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const lt=N.material;if(lt)if(Array.isArray(lt))for(let vt=0;vt<lt.length;vt++){const Ct=lt[vt];ce(Ct,V,N),W.add(Ct)}else ce(lt,V,N),W.add(lt)}),x.pop(),m=null,W},this.compileAsync=function(P,B,V=null){const W=this.compile(P,B,V);return new Promise(N=>{function lt(){if(W.forEach(function(vt){gt.get(vt).currentProgram.isReady()&&W.delete(vt)}),W.size===0){N(P);return}setTimeout(lt,10)}Q.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let Zn=null;function Ii(P){Zn&&Zn(P)}function Pf(){Es.stop()}function Rf(){Es.start()}const Es=new gg;Es.setAnimationLoop(Ii),typeof self<"u"&&Es.setContext(self),this.setAnimationLoop=function(P){Zn=P,q.setAnimationLoop(P),P===null?Es.stop():Es.start()},q.addEventListener("sessionstart",Pf),q.addEventListener("sessionend",Rf),this.render=function(P,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(B),B=q.getCamera()),P.isScene===!0&&P.onBeforeRender(y,P,B,E),m=Qt.get(P,x.length),m.init(B),x.push(m),xt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),X.setFromProjectionMatrix(xt),mt=this.localClippingEnabled,j=at.init(this.clippingPlanes,mt),_=St.get(P,w.length),_.init(),w.push(_),q.enabled===!0&&q.isPresenting===!0){const lt=y.xr.getDepthSensingMesh();lt!==null&&wc(lt,B,-1/0,y.sortObjects)}wc(P,B,0,y.sortObjects),_.finish(),y.sortObjects===!0&&_.sort(it,rt),J=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,J&&Gt.addToRenderList(_,P),this.info.render.frame++,j===!0&&at.beginShadows();const V=m.state.shadowsArray;wt.render(V,P,B),j===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=_.opaque,N=_.transmissive;if(m.setupLights(),B.isArrayCamera){const lt=B.cameras;if(N.length>0)for(let vt=0,Ct=lt.length;vt<Ct;vt++){const Pt=lt[vt];If(W,N,P,Pt)}J&&Gt.render(P);for(let vt=0,Ct=lt.length;vt<Ct;vt++){const Pt=lt[vt];Lf(_,P,Pt,Pt.viewport)}}else N.length>0&&If(W,N,P,B),J&&Gt.render(P),Lf(_,P,B);E!==null&&(L.updateMultisampleRenderTarget(E),L.updateRenderTargetMipmap(E)),P.isScene===!0&&P.onAfterRender(y,P,B),ve.resetDefaultState(),M=-1,S=null,x.pop(),x.length>0?(m=x[x.length-1],j===!0&&at.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,w.pop(),w.length>0?_=w[w.length-1]:_=null};function wc(P,B,V,W){if(P.visible===!1)return;if(P.layers.test(B.layers)){if(P.isGroup)V=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(B);else if(P.isLight)m.pushLight(P),P.castShadow&&m.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||X.intersectsSprite(P)){W&&Ft.setFromMatrixPosition(P.matrixWorld).applyMatrix4(xt);const vt=K.update(P),Ct=P.material;Ct.visible&&_.push(P,vt,Ct,V,Ft.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||X.intersectsObject(P))){const vt=K.update(P),Ct=P.material;if(W&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Ft.copy(P.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),Ft.copy(vt.boundingSphere.center)),Ft.applyMatrix4(P.matrixWorld).applyMatrix4(xt)),Array.isArray(Ct)){const Pt=vt.groups;for(let Wt=0,Yt=Pt.length;Wt<Yt;Wt++){const Rt=Pt[Wt],se=Ct[Rt.materialIndex];se&&se.visible&&_.push(P,vt,se,V,Ft.z,Rt)}}else Ct.visible&&_.push(P,vt,Ct,V,Ft.z,null)}}const lt=P.children;for(let vt=0,Ct=lt.length;vt<Ct;vt++)wc(lt[vt],B,V,W)}function Lf(P,B,V,W){const N=P.opaque,lt=P.transmissive,vt=P.transparent;m.setupLightsView(V),j===!0&&at.setGlobalState(y.clippingPlanes,V),W&&ht.viewport(C.copy(W)),N.length>0&&wa(N,B,V),lt.length>0&&wa(lt,B,V),vt.length>0&&wa(vt,B,V),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function If(P,B,V,W){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[W.id]===void 0&&(m.state.transmissionRenderTarget[W.id]=new Ss(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?ao:wi,minFilter:Xi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ne.workingColorSpace}));const lt=m.state.transmissionRenderTarget[W.id],vt=W.viewport||C;lt.setSize(vt.z,vt.w);const Ct=y.getRenderTarget();y.setRenderTarget(lt),y.getClearColor(k),z=y.getClearAlpha(),z<1&&y.setClearColor(16777215,.5),y.clear(),J&&Gt.render(V);const Pt=y.toneMapping;y.toneMapping=$i;const Wt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),m.setupLightsView(W),j===!0&&at.setGlobalState(y.clippingPlanes,W),wa(P,V,W),L.updateMultisampleRenderTarget(lt),L.updateRenderTargetMipmap(lt),Q.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let Rt=0,se=B.length;Rt<se;Rt++){const ye=B[Rt],xe=ye.object,gn=ye.geometry,ae=ye.material,kt=ye.group;if(ae.side===Pn&&xe.layers.test(W.layers)){const Di=ae.side;ae.side=Sn,ae.needsUpdate=!0,Df(xe,V,W,gn,ae,kt),ae.side=Di,ae.needsUpdate=!0,Yt=!0}}Yt===!0&&(L.updateMultisampleRenderTarget(lt),L.updateRenderTargetMipmap(lt))}y.setRenderTarget(Ct),y.setClearColor(k,z),Wt!==void 0&&(W.viewport=Wt),y.toneMapping=Pt}function wa(P,B,V){const W=B.isScene===!0?B.overrideMaterial:null;for(let N=0,lt=P.length;N<lt;N++){const vt=P[N],Ct=vt.object,Pt=vt.geometry,Wt=W===null?vt.material:W,Yt=vt.group;Ct.layers.test(V.layers)&&Df(Ct,B,V,Pt,Wt,Yt)}}function Df(P,B,V,W,N,lt){P.onBeforeRender(y,B,V,W,N,lt),P.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),N.onBeforeRender(y,B,V,W,P,lt),N.transparent===!0&&N.side===Pn&&N.forceSinglePass===!1?(N.side=Sn,N.needsUpdate=!0,y.renderBufferDirect(V,B,W,N,P,lt),N.side=xs,N.needsUpdate=!0,y.renderBufferDirect(V,B,W,N,P,lt),N.side=Pn):y.renderBufferDirect(V,B,W,N,P,lt),P.onAfterRender(y,B,V,W,N,lt)}function ba(P,B,V){B.isScene!==!0&&(B=Jt);const W=gt.get(P),N=m.state.lights,lt=m.state.shadowsArray,vt=N.state.version,Ct=Tt.getParameters(P,N.state,lt,B,V),Pt=Tt.getProgramCacheKey(Ct);let Wt=W.programs;W.environment=P.isMeshStandardMaterial?B.environment:null,W.fog=B.fog,W.envMap=(P.isMeshStandardMaterial?H:A).get(P.envMap||W.environment),W.envMapRotation=W.environment!==null&&P.envMap===null?B.environmentRotation:P.envMapRotation,Wt===void 0&&(P.addEventListener("dispose",qt),Wt=new Map,W.programs=Wt);let Yt=Wt.get(Pt);if(Yt!==void 0){if(W.currentProgram===Yt&&W.lightsStateVersion===vt)return kf(P,Ct),Yt}else Ct.uniforms=Tt.getUniforms(P),P.onBeforeCompile(Ct,y),Yt=Tt.acquireProgram(Ct,Pt),Wt.set(Pt,Yt),W.uniforms=Ct.uniforms;const Rt=W.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Rt.clippingPlanes=at.uniform),kf(P,Ct),W.needsLights=l_(P),W.lightsStateVersion=vt,W.needsLights&&(Rt.ambientLightColor.value=N.state.ambient,Rt.lightProbe.value=N.state.probe,Rt.directionalLights.value=N.state.directional,Rt.directionalLightShadows.value=N.state.directionalShadow,Rt.spotLights.value=N.state.spot,Rt.spotLightShadows.value=N.state.spotShadow,Rt.rectAreaLights.value=N.state.rectArea,Rt.ltc_1.value=N.state.rectAreaLTC1,Rt.ltc_2.value=N.state.rectAreaLTC2,Rt.pointLights.value=N.state.point,Rt.pointLightShadows.value=N.state.pointShadow,Rt.hemisphereLights.value=N.state.hemi,Rt.directionalShadowMap.value=N.state.directionalShadowMap,Rt.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Rt.spotShadowMap.value=N.state.spotShadowMap,Rt.spotLightMatrix.value=N.state.spotLightMatrix,Rt.spotLightMap.value=N.state.spotLightMap,Rt.pointShadowMap.value=N.state.pointShadowMap,Rt.pointShadowMatrix.value=N.state.pointShadowMatrix),W.currentProgram=Yt,W.uniformsList=null,Yt}function Uf(P){if(P.uniformsList===null){const B=P.currentProgram.getUniforms();P.uniformsList=bl.seqWithValue(B.seq,P.uniforms)}return P.uniformsList}function kf(P,B){const V=gt.get(P);V.outputColorSpace=B.outputColorSpace,V.batching=B.batching,V.batchingColor=B.batchingColor,V.instancing=B.instancing,V.instancingColor=B.instancingColor,V.instancingMorph=B.instancingMorph,V.skinning=B.skinning,V.morphTargets=B.morphTargets,V.morphNormals=B.morphNormals,V.morphColors=B.morphColors,V.morphTargetsCount=B.morphTargetsCount,V.numClippingPlanes=B.numClippingPlanes,V.numIntersection=B.numClipIntersection,V.vertexAlphas=B.vertexAlphas,V.vertexTangents=B.vertexTangents,V.toneMapping=B.toneMapping}function o_(P,B,V,W,N){B.isScene!==!0&&(B=Jt),L.resetTextureUnits();const lt=B.fog,vt=W.isMeshStandardMaterial?B.environment:null,Ct=E===null?y.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:lo,Pt=(W.isMeshStandardMaterial?H:A).get(W.envMap||vt),Wt=W.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Yt=!!V.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Rt=!!V.morphAttributes.position,se=!!V.morphAttributes.normal,ye=!!V.morphAttributes.color;let xe=$i;W.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(xe=y.toneMapping);const gn=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ae=gn!==void 0?gn.length:0,kt=gt.get(W),Di=m.state.lights;if(j===!0&&(mt===!0||P!==S)){const Nn=P===S&&W.id===M;at.setState(W,P,Nn)}let le=!1;W.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==Di.state.version||kt.outputColorSpace!==Ct||N.isBatchedMesh&&kt.batching===!1||!N.isBatchedMesh&&kt.batching===!0||N.isBatchedMesh&&kt.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&kt.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&kt.instancing===!1||!N.isInstancedMesh&&kt.instancing===!0||N.isSkinnedMesh&&kt.skinning===!1||!N.isSkinnedMesh&&kt.skinning===!0||N.isInstancedMesh&&kt.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&kt.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&kt.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&kt.instancingMorph===!1&&N.morphTexture!==null||kt.envMap!==Pt||W.fog===!0&&kt.fog!==lt||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==at.numPlanes||kt.numIntersection!==at.numIntersection)||kt.vertexAlphas!==Wt||kt.vertexTangents!==Yt||kt.morphTargets!==Rt||kt.morphNormals!==se||kt.morphColors!==ye||kt.toneMapping!==xe||kt.morphTargetsCount!==ae)&&(le=!0):(le=!0,kt.__version=W.version);let Jn=kt.currentProgram;le===!0&&(Jn=ba(W,B,N));let or=!1,wn=!1,bo=!1;const Se=Jn.getUniforms(),ci=kt.uniforms;if(ht.useProgram(Jn.program)&&(or=!0,wn=!0,bo=!0),W.id!==M&&(M=W.id,wn=!0),or||S!==P){ht.buffers.depth.getReversed()?(st.copy(P.projectionMatrix),mv(st),gv(st),Se.setValue(U,"projectionMatrix",st)):Se.setValue(U,"projectionMatrix",P.projectionMatrix),Se.setValue(U,"viewMatrix",P.matrixWorldInverse);const es=Se.map.cameraPosition;es!==void 0&&es.setValue(U,Nt.setFromMatrixPosition(P.matrixWorld)),ut.logarithmicDepthBuffer&&Se.setValue(U,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Se.setValue(U,"isOrthographic",P.isOrthographicCamera===!0),S!==P&&(S=P,wn=!0,bo=!0)}if(N.isSkinnedMesh){Se.setOptional(U,N,"bindMatrix"),Se.setOptional(U,N,"bindMatrixInverse");const Nn=N.skeleton;Nn&&(Nn.boneTexture===null&&Nn.computeBoneTexture(),Se.setValue(U,"boneTexture",Nn.boneTexture,L))}N.isBatchedMesh&&(Se.setOptional(U,N,"batchingTexture"),Se.setValue(U,"batchingTexture",N._matricesTexture,L),Se.setOptional(U,N,"batchingIdTexture"),Se.setValue(U,"batchingIdTexture",N._indirectTexture,L),Se.setOptional(U,N,"batchingColorTexture"),N._colorsTexture!==null&&Se.setValue(U,"batchingColorTexture",N._colorsTexture,L));const Eo=V.morphAttributes;if((Eo.position!==void 0||Eo.normal!==void 0||Eo.color!==void 0)&&Vt.update(N,V,Jn),(wn||kt.receiveShadow!==N.receiveShadow)&&(kt.receiveShadow=N.receiveShadow,Se.setValue(U,"receiveShadow",N.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(ci.envMap.value=Pt,ci.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&B.environment!==null&&(ci.envMapIntensity.value=B.environmentIntensity),wn&&(Se.setValue(U,"toneMappingExposure",y.toneMappingExposure),kt.needsLights&&a_(ci,bo),lt&&W.fog===!0&&ft.refreshFogUniforms(ci,lt),ft.refreshMaterialUniforms(ci,W,G,Y,m.state.transmissionRenderTarget[P.id]),bl.upload(U,Uf(kt),ci,L)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(bl.upload(U,Uf(kt),ci,L),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Se.setValue(U,"center",N.center),Se.setValue(U,"modelViewMatrix",N.modelViewMatrix),Se.setValue(U,"normalMatrix",N.normalMatrix),Se.setValue(U,"modelMatrix",N.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const Nn=W.uniformsGroups;for(let es=0,ns=Nn.length;es<ns;es++){const Ff=Nn[es];F.update(Ff,Jn),F.bind(Ff,Jn)}}return Jn}function a_(P,B){P.ambientLightColor.needsUpdate=B,P.lightProbe.needsUpdate=B,P.directionalLights.needsUpdate=B,P.directionalLightShadows.needsUpdate=B,P.pointLights.needsUpdate=B,P.pointLightShadows.needsUpdate=B,P.spotLights.needsUpdate=B,P.spotLightShadows.needsUpdate=B,P.rectAreaLights.needsUpdate=B,P.hemisphereLights.needsUpdate=B}function l_(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return v},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(P,B,V){gt.get(P.texture).__webglTexture=B,gt.get(P.depthTexture).__webglTexture=V;const W=gt.get(P);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=V===void 0,W.__autoAllocateDepthBuffer||Q.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,B){const V=gt.get(P);V.__webglFramebuffer=B,V.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(P,B=0,V=0){E=P,v=B,b=V;let W=!0,N=null,lt=!1,vt=!1;if(P){const Pt=gt.get(P);if(Pt.__useDefaultFramebuffer!==void 0)ht.bindFramebuffer(U.FRAMEBUFFER,null),W=!1;else if(Pt.__webglFramebuffer===void 0)L.setupRenderTarget(P);else if(Pt.__hasExternalTextures)L.rebindTextures(P,gt.get(P.texture).__webglTexture,gt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const Rt=P.depthTexture;if(Pt.__boundDepthTexture!==Rt){if(Rt!==null&&gt.has(Rt)&&(P.width!==Rt.image.width||P.height!==Rt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(P)}}const Wt=P.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(vt=!0);const Yt=gt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Yt[B])?N=Yt[B][V]:N=Yt[B],lt=!0):P.samples>0&&L.useMultisampledRTT(P)===!1?N=gt.get(P).__webglMultisampledFramebuffer:Array.isArray(Yt)?N=Yt[V]:N=Yt,C.copy(P.viewport),D.copy(P.scissor),I=P.scissorTest}else C.copy(Z).multiplyScalar(G).floor(),D.copy(ct).multiplyScalar(G).floor(),I=Dt;if(ht.bindFramebuffer(U.FRAMEBUFFER,N)&&W&&ht.drawBuffers(P,N),ht.viewport(C),ht.scissor(D),ht.setScissorTest(I),lt){const Pt=gt.get(P.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+B,Pt.__webglTexture,V)}else if(vt){const Pt=gt.get(P.texture),Wt=B||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Pt.__webglTexture,V||0,Wt)}M=-1},this.readRenderTargetPixels=function(P,B,V,W,N,lt,vt){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=gt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&vt!==void 0&&(Ct=Ct[vt]),Ct){ht.bindFramebuffer(U.FRAMEBUFFER,Ct);try{const Pt=P.texture,Wt=Pt.format,Yt=Pt.type;if(!ut.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ut.textureTypeReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=P.width-W&&V>=0&&V<=P.height-N&&U.readPixels(B,V,W,N,$t.convert(Wt),$t.convert(Yt),lt)}finally{const Pt=E!==null?gt.get(E).__webglFramebuffer:null;ht.bindFramebuffer(U.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(P,B,V,W,N,lt,vt){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=gt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&vt!==void 0&&(Ct=Ct[vt]),Ct){const Pt=P.texture,Wt=Pt.format,Yt=Pt.type;if(!ut.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ut.textureTypeReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=P.width-W&&V>=0&&V<=P.height-N){ht.bindFramebuffer(U.FRAMEBUFFER,Ct);const Rt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Rt),U.bufferData(U.PIXEL_PACK_BUFFER,lt.byteLength,U.STREAM_READ),U.readPixels(B,V,W,N,$t.convert(Wt),$t.convert(Yt),0);const se=E!==null?gt.get(E).__webglFramebuffer:null;ht.bindFramebuffer(U.FRAMEBUFFER,se);const ye=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await pv(U,ye,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Rt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,lt),U.deleteBuffer(Rt),U.deleteSync(ye),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,B=null,V=0){P.isTexture!==!0&&(zo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,P=arguments[1]);const W=Math.pow(2,-V),N=Math.floor(P.image.width*W),lt=Math.floor(P.image.height*W),vt=B!==null?B.x:0,Ct=B!==null?B.y:0;L.setTexture2D(P,0),U.copyTexSubImage2D(U.TEXTURE_2D,V,0,0,vt,Ct,N,lt),ht.unbindTexture()},this.copyTextureToTexture=function(P,B,V=null,W=null,N=0){P.isTexture!==!0&&(zo("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,P=arguments[1],B=arguments[2],N=arguments[3]||0,V=null);let lt,vt,Ct,Pt,Wt,Yt,Rt,se,ye;const xe=P.isCompressedTexture?P.mipmaps[N]:P.image;V!==null?(lt=V.max.x-V.min.x,vt=V.max.y-V.min.y,Ct=V.isBox3?V.max.z-V.min.z:1,Pt=V.min.x,Wt=V.min.y,Yt=V.isBox3?V.min.z:0):(lt=xe.width,vt=xe.height,Ct=xe.depth||1,Pt=0,Wt=0,Yt=0),W!==null?(Rt=W.x,se=W.y,ye=W.z):(Rt=0,se=0,ye=0);const gn=$t.convert(B.format),ae=$t.convert(B.type);let kt;B.isData3DTexture?(L.setTexture3D(B,0),kt=U.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(L.setTexture2DArray(B,0),kt=U.TEXTURE_2D_ARRAY):(L.setTexture2D(B,0),kt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,B.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,B.unpackAlignment);const Di=U.getParameter(U.UNPACK_ROW_LENGTH),le=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Jn=U.getParameter(U.UNPACK_SKIP_PIXELS),or=U.getParameter(U.UNPACK_SKIP_ROWS),wn=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,xe.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,xe.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Pt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Wt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Yt);const bo=P.isDataArrayTexture||P.isData3DTexture,Se=B.isDataArrayTexture||B.isData3DTexture;if(P.isRenderTargetTexture||P.isDepthTexture){const ci=gt.get(P),Eo=gt.get(B),Nn=gt.get(ci.__renderTarget),es=gt.get(Eo.__renderTarget);ht.bindFramebuffer(U.READ_FRAMEBUFFER,Nn.__webglFramebuffer),ht.bindFramebuffer(U.DRAW_FRAMEBUFFER,es.__webglFramebuffer);for(let ns=0;ns<Ct;ns++)bo&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,gt.get(P).__webglTexture,N,Yt+ns),P.isDepthTexture?(Se&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,gt.get(B).__webglTexture,N,ye+ns),U.blitFramebuffer(Pt,Wt,lt,vt,Rt,se,lt,vt,U.DEPTH_BUFFER_BIT,U.NEAREST)):Se?U.copyTexSubImage3D(kt,N,Rt,se,ye+ns,Pt,Wt,lt,vt):U.copyTexSubImage2D(kt,N,Rt,se,ye+ns,Pt,Wt,lt,vt);ht.bindFramebuffer(U.READ_FRAMEBUFFER,null),ht.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Se?P.isDataTexture||P.isData3DTexture?U.texSubImage3D(kt,N,Rt,se,ye,lt,vt,Ct,gn,ae,xe.data):B.isCompressedArrayTexture?U.compressedTexSubImage3D(kt,N,Rt,se,ye,lt,vt,Ct,gn,xe.data):U.texSubImage3D(kt,N,Rt,se,ye,lt,vt,Ct,gn,ae,xe):P.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,N,Rt,se,lt,vt,gn,ae,xe.data):P.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,N,Rt,se,xe.width,xe.height,gn,xe.data):U.texSubImage2D(U.TEXTURE_2D,N,Rt,se,lt,vt,gn,ae,xe);U.pixelStorei(U.UNPACK_ROW_LENGTH,Di),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,le),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Jn),U.pixelStorei(U.UNPACK_SKIP_ROWS,or),U.pixelStorei(U.UNPACK_SKIP_IMAGES,wn),N===0&&B.generateMipmaps&&U.generateMipmap(kt),ht.unbindTexture()},this.copyTextureToTexture3D=function(P,B,V=null,W=null,N=0){return P.isTexture!==!0&&(zo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,W=arguments[1]||null,P=arguments[2],B=arguments[3],N=arguments[4]||0),zo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,B,V,W,N)},this.initRenderTarget=function(P){gt.get(P).__webglFramebuffer===void 0&&L.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?L.setTextureCube(P,0):P.isData3DTexture?L.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?L.setTexture2DArray(P,0):L.setTexture2D(P,0),ht.unbindTexture()},this.resetState=function(){v=0,b=0,E=null,ht.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}}class El extends He{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bi,this.environmentIntensity=1,this.environmentRotation=new bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class TM{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Au,this.updateRanges=[],this.version=0,this.uuid=xi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const fn=new R;class Dl{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix4(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)fn.fromBufferAttribute(this,e),fn.applyNormalMatrix(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)fn.fromBufferAttribute(this,e),fn.transformDirection(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=si(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=he(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=si(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=si(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=si(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=si(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),i=he(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),i=he(i,this.array),s=he(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),i=he(i,this.array),s=he(s,this.array),r=he(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ue(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Dl(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ul extends tr{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Ht(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Sr;const Ro=new R,Mr=new R,wr=new R,br=new nt,Lo=new nt,wg=new me,qa=new R,Io=new R,Ya=new R,Dp=new nt,Jc=new nt,Up=new nt;class Pu extends He{constructor(t=new Ul){if(super(),this.isSprite=!0,this.type="Sprite",Sr===void 0){Sr=new _e;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new TM(e,5);Sr.setIndex([0,1,2,0,2,3]),Sr.setAttribute("position",new Dl(i,3,0,!1)),Sr.setAttribute("uv",new Dl(i,2,3,!1))}this.geometry=Sr,this.material=t,this.center=new nt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Mr.setFromMatrixScale(this.matrixWorld),wg.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),wr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Mr.multiplyScalar(-wr.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const o=this.center;ja(qa.set(-.5,-.5,0),wr,o,Mr,s,r),ja(Io.set(.5,-.5,0),wr,o,Mr,s,r),ja(Ya.set(.5,.5,0),wr,o,Mr,s,r),Dp.set(0,0),Jc.set(1,0),Up.set(1,1);let a=t.ray.intersectTriangle(qa,Io,Ya,!1,Ro);if(a===null&&(ja(Io.set(-.5,.5,0),wr,o,Mr,s,r),Jc.set(0,1),a=t.ray.intersectTriangle(qa,Ya,Io,!1,Ro),a===null))return;const l=t.ray.origin.distanceTo(Ro);l<t.near||l>t.far||e.push({distance:l,point:Ro.clone(),uv:qn.getInterpolation(Ro,qa,Io,Ya,Dp,Jc,Up,new nt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function ja(n,t,e,i,s,r){br.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Lo.x=r*br.x-s*br.y,Lo.y=s*br.x+r*br.y):Lo.copy(br),n.copy(t),n.x+=Lo.x,n.y+=Lo.y,n.applyMatrix4(wg)}class AM extends ze{constructor(t=null,e=1,i=1,s,r,o,a,l,c=Rn,h=Rn,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class yd extends tr{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Ht(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const kp=new me,Ru=new Kl,$a=new $l,Ka=new R;class ji extends He{constructor(t=new _e,e=new yd){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),$a.copy(i.boundingSphere),$a.applyMatrix4(s),$a.radius+=r,t.ray.intersectsSphere($a)===!1)return;kp.copy(s).invert(),Ru.copy(t.ray).applyMatrix4(kp);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,d=i.attributes.position;if(c!==null){const u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=u,g=f;p<g;p++){const _=c.getX(p);Ka.fromBufferAttribute(d,_),Fp(Ka,_,l,s,t,e,this)}}else{const u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let p=u,g=f;p<g;p++)Ka.fromBufferAttribute(d,p),Fp(Ka,p,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Fp(n,t,e,i,s,r,o){const a=Ru.distanceSqToPoint(n);if(a<e){const l=new R;Ru.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class CM extends ze{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isVideoTexture=!0,this.minFilter=o!==void 0?o:Qe,this.magFilter=r!==void 0?r:Qe,this.generateMipmaps=!1;const h=this;function d(){h.needsUpdate=!0,t.requestVideoFrameCallback(d)}"requestVideoFrameCallback"in t&&t.requestVideoFrameCallback(d)}clone(){return new this.constructor(this.image).copy(this)}update(){const t=this.image;"requestVideoFrameCallback"in t===!1&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}}class pa extends ze{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ti{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let s=0;const r=i.length;let o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);const h=i[s],u=i[s+1]-h,f=(o-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new nt:new R);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new R,s=[],r=[],o=[],a=new R,l=new me;for(let f=0;f<=t;f++){const p=f/t;s[f]=this.getTangentAt(p,new R)}r[0]=new R,o[0]=new R;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(Ze(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Ze(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class xd extends Ti{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new nt){const i=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class PM extends xd{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Sd(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,s(o,a,u,f)},calc:function(r){const o=r*r,a=o*r;return n+t*r+e*o+i*a}}}const Za=new R,Qc=new Sd,th=new Sd,eh=new Sd;class mi extends Ti{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new R){const i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Za.subVectors(s[0],s[1]).add(s[0]),c=Za);const d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Za.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Za),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(h),f);g<1e-4&&(g=1),p<1e-4&&(p=g),_<1e-4&&(_=g),Qc.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,g,_),th.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,g,_),eh.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,g,_)}else this.curveType==="catmullrom"&&(Qc.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),th.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),eh.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return i.set(Qc.calc(l),th.calc(l),eh.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new R().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Bp(n,t,e,i,s){const r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function RM(n,t){const e=1-n;return e*e*t}function LM(n,t){return 2*(1-n)*n*t}function IM(n,t){return n*n*t}function Yo(n,t,e,i){return RM(n,t)+LM(n,e)+IM(n,i)}function DM(n,t){const e=1-n;return e*e*e*t}function UM(n,t){const e=1-n;return 3*e*e*n*t}function kM(n,t){return 3*(1-n)*n*n*t}function FM(n,t){return n*n*n*t}function jo(n,t,e,i,s){return DM(n,t)+UM(n,e)+kM(n,i)+FM(n,s)}class bg extends Ti{constructor(t=new nt,e=new nt,i=new nt,s=new nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new nt){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(jo(t,s.x,r.x,o.x,a.x),jo(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class BM extends Ti{constructor(t=new R,e=new R,i=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new R){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(jo(t,s.x,r.x,o.x,a.x),jo(t,s.y,r.y,o.y,a.y),jo(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Eg extends Ti{constructor(t=new nt,e=new nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new nt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class NM extends Ti{constructor(t=new R,e=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new R){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new R){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Tg extends Ti{constructor(t=new nt,e=new nt,i=new nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new nt){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Yo(t,s.x,r.x,o.x),Yo(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ag extends Ti{constructor(t=new R,e=new R,i=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new R){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Yo(t,s.x,r.x,o.x),Yo(t,s.y,r.y,o.y),Yo(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Cg extends Ti{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new nt){const i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return i.set(Bp(a,l.x,c.x,h.x,d.x),Bp(a,l.y,c.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new nt().fromArray(s))}return this}}var kl=Object.freeze({__proto__:null,ArcCurve:PM,CatmullRomCurve3:mi,CubicBezierCurve:bg,CubicBezierCurve3:BM,EllipseCurve:xd,LineCurve:Eg,LineCurve3:NM,QuadraticBezierCurve:Tg,QuadraticBezierCurve3:Ag,SplineCurve:Cg});class OM extends Ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new kl[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new kl[s.type]().fromJSON(s))}return this}}class Np extends OM{constructor(t){super(),this.type="Path",this.currentPoint=new nt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new Eg(this.currentPoint.clone(),new nt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const r=new Tg(this.currentPoint.clone(),new nt(t,e),new nt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){const a=new bg(this.currentPoint.clone(),new nt(t,e),new nt(i,s),new nt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new Cg(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){const c=new xd(t,e,i,s,r,o,a,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Md extends _e{constructor(t=[new nt(0,-.5),new nt(.5,0),new nt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Ze(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],h=1/e,d=new R,u=new nt,f=new R,p=new R,g=new R;let _=0,m=0;for(let w=0;w<=t.length-1;w++)switch(w){case 0:_=t[w+1].x-t[w].x,m=t[w+1].y-t[w].y,f.x=m*1,f.y=-_,f.z=m*0,g.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(g.x,g.y,g.z);break;default:_=t[w+1].x-t[w].x,m=t[w+1].y-t[w].y,f.x=m*1,f.y=-_,f.z=m*0,p.copy(f),f.x+=g.x,f.y+=g.y,f.z+=g.z,f.normalize(),l.push(f.x,f.y,f.z),g.copy(p)}for(let w=0;w<=e;w++){const x=i+w*h*s,y=Math.sin(x),T=Math.cos(x);for(let v=0;v<=t.length-1;v++){d.x=t[v].x*y,d.y=t[v].y,d.z=t[v].x*T,o.push(d.x,d.y,d.z),u.x=w/e,u.y=v/(t.length-1),a.push(u.x,u.y);const b=l[3*v+0]*y,E=l[3*v+1],M=l[3*v+0]*T;c.push(b,E,M)}}for(let w=0;w<e;w++)for(let x=0;x<t.length-1;x++){const y=x+w*t.length,T=y,v=y+t.length,b=y+t.length+1,E=y+1;r.push(T,v,E),r.push(b,E,v)}this.setIndex(r),this.setAttribute("position",new Zt(o,3)),this.setAttribute("uv",new Zt(a,2)),this.setAttribute("normal",new Zt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Md(t.points,t.segments,t.phiStart,t.phiLength)}}class Fl extends _e{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new R,h=new nt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){const f=i+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Zt(o,3)),this.setAttribute("normal",new Zt(a,3)),this.setAttribute("uv",new Zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fl(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Gi extends _e{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],u=[],f=[];let p=0;const g=[],_=i/2;let m=0;w(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Zt(d,3)),this.setAttribute("normal",new Zt(u,3)),this.setAttribute("uv",new Zt(f,2));function w(){const y=new R,T=new R;let v=0;const b=(e-t)/i;for(let E=0;E<=r;E++){const M=[],S=E/r,C=S*(e-t)+t;for(let D=0;D<=s;D++){const I=D/s,k=I*l+a,z=Math.sin(k),O=Math.cos(k);T.x=C*z,T.y=-S*i+_,T.z=C*O,d.push(T.x,T.y,T.z),y.set(z,b,O).normalize(),u.push(y.x,y.y,y.z),f.push(I,1-S),M.push(p++)}g.push(M)}for(let E=0;E<s;E++)for(let M=0;M<r;M++){const S=g[M][E],C=g[M+1][E],D=g[M+1][E+1],I=g[M][E+1];(t>0||M!==0)&&(h.push(S,C,I),v+=3),(e>0||M!==r-1)&&(h.push(C,D,I),v+=3)}c.addGroup(m,v,0),m+=v}function x(y){const T=p,v=new nt,b=new R;let E=0;const M=y===!0?t:e,S=y===!0?1:-1;for(let D=1;D<=s;D++)d.push(0,_*S,0),u.push(0,S,0),f.push(.5,.5),p++;const C=p;for(let D=0;D<=s;D++){const k=D/s*l+a,z=Math.cos(k),O=Math.sin(k);b.x=M*O,b.y=_*S,b.z=M*z,d.push(b.x,b.y,b.z),u.push(0,S,0),v.x=z*.5+.5,v.y=O*.5*S+.5,f.push(v.x,v.y),p++}for(let D=0;D<s;D++){const I=T+D,k=C+D;y===!0?h.push(k,k+1,I):h.push(k+1,k,I),E+=3}c.addGroup(m,E,y===!0?1:2),m+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gi(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class wd extends Gi{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new wd(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class bd extends Np{constructor(t){super(t),this.uuid=xi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new Np().fromJSON(s))}return this}}const zM={triangulate:function(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let r=Pg(n,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,d,u,f;if(i&&(r=XM(n,t,r,e)),n.length>80*e){a=c=n[0],l=h=n[1];for(let p=e;p<s;p+=e)d=n[p],u=n[p+1],d<a&&(a=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return ia(r,o,e,a,l,f,0),o}};function Pg(n,t,e,i,s){let r,o;if(s===nw(n,t,e,i)>0)for(r=t;r<e;r+=i)o=Op(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=Op(r,n[r],n[r+1],o);return o&&Jl(o,o.next)&&(ra(o),o=o.next),o}function Ks(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Jl(e,e.next)||Ae(e.prev,e,e.next)===0)){if(ra(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function ia(n,t,e,i,s,r,o){if(!n)return;!o&&r&&KM(n,i,s,r);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?GM(n,i,s,r):HM(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),ra(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=VM(Ks(n),t,e),ia(n,t,e,i,s,r,2)):o===2&&WM(n,t,e,i,s,r):ia(Ks(n),t,e,i,s,r,1);break}}}function HM(n){const t=n.prev,e=n,i=n.next;if(Ae(t,e,i)>=0)return!1;const s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=s<r?s<o?s:o:r<o?r:o,d=a<l?a<c?a:c:l<c?l:c,u=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c;let p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&Ur(s,a,r,l,o,c,p.x,p.y)&&Ae(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function GM(n,t,e,i){const s=n.prev,r=n,o=n.next;if(Ae(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,u=o.y,f=a<l?a<c?a:c:l<c?l:c,p=h<d?h<u?h:u:d<u?d:u,g=a>l?a>c?a:c:l>c?l:c,_=h>d?h>u?h:u:d>u?d:u,m=Lu(f,p,t,e,i),w=Lu(g,_,t,e,i);let x=n.prevZ,y=n.nextZ;for(;x&&x.z>=m&&y&&y.z<=w;){if(x.x>=f&&x.x<=g&&x.y>=p&&x.y<=_&&x!==s&&x!==o&&Ur(a,h,l,d,c,u,x.x,x.y)&&Ae(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=f&&y.x<=g&&y.y>=p&&y.y<=_&&y!==s&&y!==o&&Ur(a,h,l,d,c,u,y.x,y.y)&&Ae(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=m;){if(x.x>=f&&x.x<=g&&x.y>=p&&x.y<=_&&x!==s&&x!==o&&Ur(a,h,l,d,c,u,x.x,x.y)&&Ae(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=w;){if(y.x>=f&&y.x<=g&&y.y>=p&&y.y<=_&&y!==s&&y!==o&&Ur(a,h,l,d,c,u,y.x,y.y)&&Ae(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function VM(n,t,e){let i=n;do{const s=i.prev,r=i.next.next;!Jl(s,r)&&Rg(s,i,i.next,r)&&sa(s,r)&&sa(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),ra(i),ra(i.next),i=n=r),i=i.next}while(i!==n);return Ks(i)}function WM(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&QM(o,a)){let l=Lg(o,a);o=Ks(o,o.next),l=Ks(l,l.next),ia(o,t,e,i,s,r,0),ia(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function XM(n,t,e,i){const s=[];let r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=Pg(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(JM(c));for(s.sort(qM),r=0;r<s.length;r++)e=YM(s[r],e);return e}function qM(n,t){return n.x-t.x}function YM(n,t){const e=jM(n,t);if(!e)return t;const i=Lg(e,n);return Ks(i,i.next),Ks(e,e.next)}function jM(n,t){let e=t,i=-1/0,s;const r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>i&&(i=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,l=s.x,c=s.y;let h=1/0,d;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Ur(o<c?r:i,o,l,c,o<c?i:r,o,e.x,e.y)&&(d=Math.abs(o-e.y)/(r-e.x),sa(e,n)&&(d<h||d===h&&(e.x>s.x||e.x===s.x&&$M(s,e)))&&(s=e,h=d)),e=e.next;while(e!==a);return s}function $M(n,t){return Ae(n.prev,n,t.prev)<0&&Ae(t.next,n,n.next)<0}function KM(n,t,e,i){let s=n;do s.z===0&&(s.z=Lu(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,ZM(s)}function ZM(n){let t,e,i,s,r,o,a,l,c=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<c&&(a++,i=i.nextZ,!!i);t++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,c*=2}while(o>1);return n}function Lu(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function JM(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Ur(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function QM(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!tw(n,t)&&(sa(n,t)&&sa(t,n)&&ew(n,t)&&(Ae(n.prev,n,t.prev)||Ae(n,t.prev,t))||Jl(n,t)&&Ae(n.prev,n,n.next)>0&&Ae(t.prev,t,t.next)>0)}function Ae(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Jl(n,t){return n.x===t.x&&n.y===t.y}function Rg(n,t,e,i){const s=Qa(Ae(n,t,e)),r=Qa(Ae(n,t,i)),o=Qa(Ae(e,i,n)),a=Qa(Ae(e,i,t));return!!(s!==r&&o!==a||s===0&&Ja(n,e,t)||r===0&&Ja(n,i,t)||o===0&&Ja(e,n,i)||a===0&&Ja(e,t,i))}function Ja(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Qa(n){return n>0?1:n<0?-1:0}function tw(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Rg(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function sa(n,t){return Ae(n.prev,n,n.next)<0?Ae(n,t,n.next)>=0&&Ae(n,n.prev,t)>=0:Ae(n,t,n.prev)<0||Ae(n,n.next,t)<0}function ew(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Lg(n,t){const e=new Iu(n.i,n.x,n.y),i=new Iu(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Op(n,t,e,i){const s=new Iu(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ra(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Iu(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function nw(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}class $o{static area(t){const e=t.length;let i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return $o.area(t)<0}static triangulateShape(t,e){const i=[],s=[],r=[];zp(t),Hp(i,t);let o=t.length;e.forEach(zp);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Hp(i,e[l]);const a=zM.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function zp(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Hp(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class Ql extends _e{constructor(t=new bd([new nt(.5,.5),new nt(-.5,.5),new nt(-.5,-.5),new nt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new Zt(s,3)),this.setAttribute("uv",new Zt(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,_=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:iw;let x,y=!1,T,v,b,E;m&&(x=m.getSpacedPoints(h),y=!0,u=!1,T=m.computeFrenetFrames(h,!1),v=new R,b=new R,E=new R),u||(_=0,f=0,p=0,g=0);const M=a.extractPoints(c);let S=M.shape;const C=M.holes;if(!$o.isClockWise(S)){S=S.reverse();for(let J=0,ot=C.length;J<ot;J++){const U=C[J];$o.isClockWise(U)&&(C[J]=U.reverse())}}const I=$o.triangulateShape(S,C),k=S;for(let J=0,ot=C.length;J<ot;J++){const U=C[J];S=S.concat(U)}function z(J,ot,U){return ot||console.error("THREE.ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(ot,U)}const O=S.length,Y=I.length;function G(J,ot,U){let At,Q,ut;const ht=J.x-ot.x,Ot=J.y-ot.y,gt=U.x-J.x,L=U.y-J.y,A=ht*ht+Ot*Ot,H=ht*L-Ot*gt;if(Math.abs(H)>Number.EPSILON){const $=Math.sqrt(A),et=Math.sqrt(gt*gt+L*L),K=ot.x-Ot/$,Tt=ot.y+ht/$,ft=U.x-L/et,St=U.y+gt/et,Qt=((ft-K)*L-(St-Tt)*gt)/(ht*L-Ot*gt);At=K+ht*Qt-J.x,Q=Tt+Ot*Qt-J.y;const at=At*At+Q*Q;if(at<=2)return new nt(At,Q);ut=Math.sqrt(at/2)}else{let $=!1;ht>Number.EPSILON?gt>Number.EPSILON&&($=!0):ht<-Number.EPSILON?gt<-Number.EPSILON&&($=!0):Math.sign(Ot)===Math.sign(L)&&($=!0),$?(At=-Ot,Q=ht,ut=Math.sqrt(A)):(At=ht,Q=Ot,ut=Math.sqrt(A/2))}return new nt(At/ut,Q/ut)}const it=[];for(let J=0,ot=k.length,U=ot-1,At=J+1;J<ot;J++,U++,At++)U===ot&&(U=0),At===ot&&(At=0),it[J]=G(k[J],k[U],k[At]);const rt=[];let Z,ct=it.concat();for(let J=0,ot=C.length;J<ot;J++){const U=C[J];Z=[];for(let At=0,Q=U.length,ut=Q-1,ht=At+1;At<Q;At++,ut++,ht++)ut===Q&&(ut=0),ht===Q&&(ht=0),Z[At]=G(U[At],U[ut],U[ht]);rt.push(Z),ct=ct.concat(Z)}for(let J=0;J<_;J++){const ot=J/_,U=f*Math.cos(ot*Math.PI/2),At=p*Math.sin(ot*Math.PI/2)+g;for(let Q=0,ut=k.length;Q<ut;Q++){const ht=z(k[Q],it[Q],At);st(ht.x,ht.y,-U)}for(let Q=0,ut=C.length;Q<ut;Q++){const ht=C[Q];Z=rt[Q];for(let Ot=0,gt=ht.length;Ot<gt;Ot++){const L=z(ht[Ot],Z[Ot],At);st(L.x,L.y,-U)}}}const Dt=p+g;for(let J=0;J<O;J++){const ot=u?z(S[J],ct[J],Dt):S[J];y?(b.copy(T.normals[0]).multiplyScalar(ot.x),v.copy(T.binormals[0]).multiplyScalar(ot.y),E.copy(x[0]).add(b).add(v),st(E.x,E.y,E.z)):st(ot.x,ot.y,0)}for(let J=1;J<=h;J++)for(let ot=0;ot<O;ot++){const U=u?z(S[ot],ct[ot],Dt):S[ot];y?(b.copy(T.normals[J]).multiplyScalar(U.x),v.copy(T.binormals[J]).multiplyScalar(U.y),E.copy(x[J]).add(b).add(v),st(E.x,E.y,E.z)):st(U.x,U.y,d/h*J)}for(let J=_-1;J>=0;J--){const ot=J/_,U=f*Math.cos(ot*Math.PI/2),At=p*Math.sin(ot*Math.PI/2)+g;for(let Q=0,ut=k.length;Q<ut;Q++){const ht=z(k[Q],it[Q],At);st(ht.x,ht.y,d+U)}for(let Q=0,ut=C.length;Q<ut;Q++){const ht=C[Q];Z=rt[Q];for(let Ot=0,gt=ht.length;Ot<gt;Ot++){const L=z(ht[Ot],Z[Ot],At);y?st(L.x,L.y+x[h-1].y,x[h-1].x+U):st(L.x,L.y,d+U)}}}X(),j();function X(){const J=s.length/3;if(u){let ot=0,U=O*ot;for(let At=0;At<Y;At++){const Q=I[At];xt(Q[2]+U,Q[1]+U,Q[0]+U)}ot=h+_*2,U=O*ot;for(let At=0;At<Y;At++){const Q=I[At];xt(Q[0]+U,Q[1]+U,Q[2]+U)}}else{for(let ot=0;ot<Y;ot++){const U=I[ot];xt(U[2],U[1],U[0])}for(let ot=0;ot<Y;ot++){const U=I[ot];xt(U[0]+O*h,U[1]+O*h,U[2]+O*h)}}i.addGroup(J,s.length/3-J,0)}function j(){const J=s.length/3;let ot=0;mt(k,ot),ot+=k.length;for(let U=0,At=C.length;U<At;U++){const Q=C[U];mt(Q,ot),ot+=Q.length}i.addGroup(J,s.length/3-J,1)}function mt(J,ot){let U=J.length;for(;--U>=0;){const At=U;let Q=U-1;Q<0&&(Q=J.length-1);for(let ut=0,ht=h+_*2;ut<ht;ut++){const Ot=O*ut,gt=O*(ut+1),L=ot+At+Ot,A=ot+Q+Ot,H=ot+Q+gt,$=ot+At+gt;Nt(L,A,H,$)}}}function st(J,ot,U){l.push(J),l.push(ot),l.push(U)}function xt(J,ot,U){Ft(J),Ft(ot),Ft(U);const At=s.length/3,Q=w.generateTopUV(i,s,At-3,At-2,At-1);Jt(Q[0]),Jt(Q[1]),Jt(Q[2])}function Nt(J,ot,U,At){Ft(J),Ft(ot),Ft(At),Ft(ot),Ft(U),Ft(At);const Q=s.length/3,ut=w.generateSideWallUV(i,s,Q-6,Q-3,Q-2,Q-1);Jt(ut[0]),Jt(ut[1]),Jt(ut[3]),Jt(ut[1]),Jt(ut[2]),Jt(ut[3])}function Ft(J){s.push(l[J*3+0]),s.push(l[J*3+1]),s.push(l[J*3+2])}function Jt(J){r.push(J.x),r.push(J.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return sw(e,i,t)}static fromJSON(t,e){const i=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];i.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new kl[s.type]().fromJSON(s)),new Ql(i,t.options)}}const iw={generateTopUV:function(n,t,e,i,s){const r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new nt(r,o),new nt(a,l),new nt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],d=t[i*3+2],u=t[s*3],f=t[s*3+1],p=t[s*3+2],g=t[r*3],_=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new nt(o,1-l),new nt(c,1-d),new nt(u,1-p),new nt(g,1-m)]:[new nt(a,1-l),new nt(h,1-d),new nt(f,1-p),new nt(_,1-m)]}};function sw(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class tn extends _e{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const h=[],d=new R,u=new R,f=[],p=[],g=[],_=[];for(let m=0;m<=i;m++){const w=[],x=m/i;let y=0;m===0&&o===0?y=.5/e:m===i&&l===Math.PI&&(y=-.5/e);for(let T=0;T<=e;T++){const v=T/e;d.x=-t*Math.cos(s+v*r)*Math.sin(o+x*a),d.y=t*Math.cos(o+x*a),d.z=t*Math.sin(s+v*r)*Math.sin(o+x*a),p.push(d.x,d.y,d.z),u.copy(d).normalize(),g.push(u.x,u.y,u.z),_.push(v+y,1-x),w.push(c++)}h.push(w)}for(let m=0;m<i;m++)for(let w=0;w<e;w++){const x=h[m][w+1],y=h[m][w],T=h[m+1][w],v=h[m+1][w+1];(m!==0||o>0)&&f.push(x,y,v),(m!==i-1||l<Math.PI)&&f.push(y,T,v)}this.setIndex(f),this.setAttribute("position",new Zt(p,3)),this.setAttribute("normal",new Zt(g,3)),this.setAttribute("uv",new Zt(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ps extends _e{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const o=[],a=[],l=[],c=[],h=new R,d=new R,u=new R;for(let f=0;f<=i;f++)for(let p=0;p<=s;p++){const g=p/s*r,_=f/i*Math.PI*2;d.x=(t+e*Math.cos(_))*Math.cos(g),d.y=(t+e*Math.cos(_))*Math.sin(g),d.z=e*Math.sin(_),a.push(d.x,d.y,d.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(p/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let p=1;p<=s;p++){const g=(s+1)*f+p-1,_=(s+1)*(f-1)+p-1,m=(s+1)*(f-1)+p,w=(s+1)*f+p;o.push(g,_,w),o.push(_,m,w)}this.setIndex(o),this.setAttribute("position",new Zt(a,3)),this.setAttribute("normal",new Zt(l,3)),this.setAttribute("uv",new Zt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ps(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ni extends _e{constructor(t=new Ag(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new R,l=new R,c=new nt;let h=new R;const d=[],u=[],f=[],p=[];g(),this.setIndex(p),this.setAttribute("position",new Zt(d,3)),this.setAttribute("normal",new Zt(u,3)),this.setAttribute("uv",new Zt(f,2));function g(){for(let x=0;x<e;x++)_(x);_(r===!1?e:0),w(),m()}function _(x){h=t.getPointAt(x/e,h);const y=o.normals[x],T=o.binormals[x];for(let v=0;v<=s;v++){const b=v/s*Math.PI*2,E=Math.sin(b),M=-Math.cos(b);l.x=M*y.x+E*T.x,l.y=M*y.y+E*T.y,l.z=M*y.z+E*T.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,d.push(a.x,a.y,a.z)}}function m(){for(let x=1;x<=e;x++)for(let y=1;y<=s;y++){const T=(s+1)*(x-1)+(y-1),v=(s+1)*x+(y-1),b=(s+1)*x+y,E=(s+1)*(x-1)+y;p.push(T,v,E),p.push(v,b,E)}}function w(){for(let x=0;x<=e;x++)for(let y=0;y<=s;y++)c.x=x/e,c.y=y/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new ni(new kl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class zn extends tr{static get type(){return"MeshPhongMaterial"}constructor(t){super(),this.isMeshPhongMaterial=!0,this.color=new Ht(16777215),this.specular=new Ht(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rg,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.combine=ld,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ig extends He{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ht(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class rw extends Ig{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ht(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const nh=new me,Gp=new R,Vp=new R;class ow{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new nt(512,512),this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _d,this._frameExtents=new nt(1,1),this._viewportCount=1,this._viewports=[new fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Gp.setFromMatrixPosition(t.matrixWorld),e.position.copy(Gp),Vp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Vp),e.updateMatrixWorld(),nh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nh),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(nh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Wp=new me,Do=new R,ih=new R;class aw extends ow{constructor(){super(new xn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new nt(4,2),this._viewportCount=6,this._viewports=[new fe(2,1,1,1),new fe(0,1,1,1),new fe(3,1,1,1),new fe(1,1,1,1),new fe(3,0,1,1),new fe(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Do.setFromMatrixPosition(t.matrixWorld),i.position.copy(Do),ih.copy(i.position),ih.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(ih),i.updateMatrixWorld(),s.makeTranslation(-Do.x,-Do.y,-Do.z),Wp.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wp)}}class Xp extends Ig{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new aw}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}const qp=new me;class Ed{constructor(t,e,i=0,s=1/0){this.ray=new Kl(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new gd,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return qp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(qp),this}intersectObject(t,e=!0,i=[]){return Du(t,this,i,e),i.sort(Yp),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Du(t[s],this,i,e);return i.sort(Yp),i}}function Yp(n,t){return n.distance-t.distance}function Du(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let o=0,a=r.length;o<a;o++)Du(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ad}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ad);const Gs={violetNebula:{id:"violetNebula",name:"紫罗兰星云",swatch:"linear-gradient(135deg, #c9a0ff 0%, #ff7ec9 100%)",accent:"#dbb6ff",accentSoft:"rgba(219, 182, 255, 0.24)",palette:[[1.92,1.42,2.75],[2.32,1.15,2.38],[3.12,2.76,3.45],[1.18,.72,2.05],[2.65,2.35,3.95]],starBody:[2.85,2.05,3.65],starCore:[9.4,8.8,10.2],skyBase:[.008,.004,.016],skyGlow:[.018,.008,.032],floorHaze:[.028,.012,.044],ribbonColor:[2.58,1.92,3.15],textColor:"#f3e7ff",textShadow:"0 1px 2px #000, 0 0 6px #d6a4ff, 0 0 18px #a15eff",sparkColors:[[3.2,2.1,4.2],[3.8,1.9,3.3],[4.1,3.8,4.5]]},classicEmerald:{id:"classicEmerald",name:"经典绿金",swatch:"linear-gradient(135deg, #f8d47b 0%, #37b874 100%)",accent:"#f8d47b",accentSoft:"rgba(248, 212, 123, 0.24)",palette:[[2.55,2,.88],[.82,2.05,1.18],[3.15,2.95,2.35],[.48,1.38,.76],[3.65,1.72,1.15]],starBody:[3.65,2.35,.72],starCore:[9.8,8.9,6.5],skyBase:[.004,.007,.005],skyGlow:[.007,.015,.008],floorHaze:[.02,.024,.009],ribbonColor:[2.95,2.48,1.48],textColor:"#fdf2d6",textShadow:"0 1px 2px #000, 0 0 6px #f6d37b, 0 0 18px #d78a35",sparkColors:[[3.9,2.9,1.1],[1.6,3.3,1.9],[4,2,1.4]]},pinkGold:{id:"pinkGold",name:"粉金星河",swatch:"linear-gradient(135deg, #f9dda0 0%, #f3a6d2 100%)",accent:"#f9dda0",accentSoft:"rgba(249, 221, 160, 0.24)",palette:[[2.35,1.85,.96],[2.15,1.18,1.72],[3.15,2.86,3],[1.65,.78,1.32],[3.65,2.85,1.65]],starBody:[3.55,2.26,.75],starCore:[9.5,8.6,6.8],skyBase:[.006,.004,.006],skyGlow:[.015,.007,.005],floorHaze:[.03,.015,.008],ribbonColor:[2.75,2.18,2.52],textColor:"#f7e4f0",textShadow:"0 1px 2px #000, 0 0 6px #f5c9e9, 0 0 18px #e79abc",sparkColors:[[3.8,2.8,1.4],[3.6,2.1,2.9],[4.2,3.9,3.5]]},auroraIce:{id:"auroraIce",name:"冰蓝极光",swatch:"linear-gradient(135deg, #a8f5ff 0%, #6d9bff 100%)",accent:"#9eeeff",accentSoft:"rgba(158, 238, 255, 0.24)",palette:[[1.35,2.3,2.85],[.95,2.35,2.05],[2.85,3.15,3.45],[.68,1.28,2.15],[2.6,3.55,3.85]],starBody:[1.65,2.85,3.85],starCore:[8.4,9.5,10.2],skyBase:[.003,.006,.011],skyGlow:[.005,.013,.02],floorHaze:[.008,.022,.036],ribbonColor:[1.85,2.85,3.35],textColor:"#e4f6ff",textShadow:"0 1px 2px #000, 0 0 6px #9ae8ff, 0 0 18px #58a6ff",sparkColors:[[1.9,3.4,4.1],[1.6,3.8,3.1],[3.8,4.1,4.4]]},crimsonWinter:{id:"crimsonWinter",name:"绯红暖冬",swatch:"linear-gradient(135deg, #ff5e7e 0%, #fbbf24 100%)",accent:"#ffb3c1",accentSoft:"rgba(255, 179, 193, 0.24)",palette:[[2.65,.72,1.02],[2.85,1.85,.78],[3.35,2.75,2.45],[1.65,.36,.62],[3.85,2.55,1.22]],starBody:[3.75,2.15,.85],starCore:[9.8,8.2,6.4],skyBase:[.01,.003,.006],skyGlow:[.022,.007,.01],floorHaze:[.036,.012,.014],ribbonColor:[3.15,1.85,1.35],textColor:"#ffe4ea",textShadow:"0 1px 2px #000, 0 0 6px #ff7b9c, 0 0 18px #e11d48",sparkColors:[[4,1.8,2],[3.9,2.8,1.2],[4.2,3.6,3.2]]},moonFrost:{id:"moonFrost",name:"月华流霜",swatch:"linear-gradient(135deg, #e2e8f0 0%, #93c5fd 100%)",accent:"#e2e8f0",accentSoft:"rgba(226, 232, 240, 0.24)",palette:[[2.45,2.65,3.05],[1.55,2.05,2.95],[3.35,3.45,3.65],[.95,1.25,2.15],[3.15,3.35,3.95]],starBody:[2.95,3.15,3.75],starCore:[9.6,9.8,10.4],skyBase:[.004,.005,.01],skyGlow:[.01,.012,.022],floorHaze:[.016,.02,.034],ribbonColor:[2.75,2.95,3.45],textColor:"#f1f5f9",textShadow:"0 1px 2px #000, 0 0 6px #cbd5e1, 0 0 18px #60a5fa",sparkColors:[[3.4,3.6,4.2],[2.6,3.2,4.1],[4.2,4.3,4.5]]},amberGold:{id:"amberGold",name:"琥珀熔金",swatch:"linear-gradient(135deg, #fde047 0%, #ea580c 100%)",accent:"#fcd34d",accentSoft:"rgba(252, 211, 77, 0.24)",palette:[[2.95,1.95,.65],[2.65,1.25,.55],[3.45,2.95,2.05],[1.75,.85,.35],[3.95,2.75,1.15]],starBody:[3.85,2.45,.72],starCore:[10,9.1,6.6],skyBase:[.009,.005,.003],skyGlow:[.02,.011,.004],floorHaze:[.036,.02,.008],ribbonColor:[3.25,2.35,1.15],textColor:"#fef3c7",textShadow:"0 1px 2px #000, 0 0 6px #fbbf24, 0 0 18px #d97706",sparkColors:[[4.1,2.9,1],[3.9,2.1,.9],[4.3,3.8,2.6]]},jadePhoenix:{id:"jadePhoenix",name:"青鸾翡翠",swatch:"linear-gradient(135deg, #2dd4bf 0%, #fbbf24 100%)",accent:"#5eead4",accentSoft:"rgba(94, 234, 212, 0.24)",palette:[[.72,2.35,1.95],[1.15,2.45,1.35],[2.75,3.25,2.95],[.35,1.45,1.25],[3.45,2.75,1.35]],starBody:[2.85,3.25,2.15],starCore:[9.2,9.8,8.6],skyBase:[.003,.008,.008],skyGlow:[.006,.018,.016],floorHaze:[.01,.028,.024],ribbonColor:[1.85,3.05,2.55],textColor:"#ccfbf1",textShadow:"0 1px 2px #000, 0 0 6px #5eead4, 0 0 18px #0d9488",sparkColors:[[1.5,3.8,3.2],[3.6,3,1.4],[3.8,4.2,4]]},twilightRose:{id:"twilightRose",name:"暮光蔷薇",swatch:"linear-gradient(135deg, #c026d3 0%, #fb7185 55%, #fbbf24 100%)",accent:"#f9a8d4",accentSoft:"rgba(249, 168, 212, 0.24)",palette:[[2.35,.85,2.15],[2.65,1.15,1.45],[3.25,2.55,2.65],[1.45,.45,1.35],[3.65,2.35,1.35]],starBody:[3.45,1.95,2.35],starCore:[9.8,8.6,8.9],skyBase:[.01,.004,.01],skyGlow:[.022,.008,.018],floorHaze:[.034,.012,.026],ribbonColor:[3.05,1.75,2.35],textColor:"#fce7f3",textShadow:"0 1px 2px #000, 0 0 6px #f472b6, 0 0 18px #c026d3",sparkColors:[[3.8,1.6,3.2],[4,2.4,1.6],[4.2,3.6,3.8]]},polarNight:{id:"polarNight",name:"极夜星穹",swatch:"linear-gradient(135deg, #22c55e 0%, #3b82f6 55%, #a855f7 100%)",accent:"#67e8f9",accentSoft:"rgba(103, 232, 249, 0.24)",palette:[[.75,2.45,1.65],[.95,1.55,2.95],[2.65,3.15,3.55],[.85,.65,2.25],[2.25,3.45,2.95]],starBody:[1.75,3.15,3.55],starCore:[8.8,9.8,10.2],skyBase:[.003,.006,.012],skyGlow:[.006,.014,.024],floorHaze:[.01,.024,.036],ribbonColor:[1.55,2.95,3.25],textColor:"#e0f2fe",textShadow:"0 1px 2px #000, 0 0 6px #34d399, 0 0 18px #6366f1",sparkColors:[[1.4,3.8,2.6],[1.8,2.6,4.2],[3.6,4,4.4]]},sakuraSnow:{id:"sakuraSnow",name:"初雪樱落",swatch:"linear-gradient(135deg, #fbcfe8 0%, #c4b5fd 55%, #ffffff 100%)",accent:"#fbcfe8",accentSoft:"rgba(251, 207, 232, 0.24)",palette:[[2.75,1.85,2.35],[2.15,1.75,2.95],[3.45,3.25,3.45],[1.55,1.05,1.85],[3.65,2.95,3.35]],starBody:[3.45,2.55,3.15],starCore:[9.9,9.4,9.8],skyBase:[.008,.005,.011],skyGlow:[.018,.01,.022],floorHaze:[.028,.016,.032],ribbonColor:[3.15,2.45,2.95],textColor:"#fdf2f8",textShadow:"0 1px 2px #000, 0 0 6px #fbcfe8, 0 0 18px #c084fc",sparkColors:[[4,2.8,3.4],[3.2,2.6,4.1],[4.4,4.2,4.4]]},starGlaze:{id:"starGlaze",name:"星穹琉璃",swatch:"linear-gradient(135deg, #2563eb 0%, #8b5cf6 52%, #f5d08a 100%)",accent:"#93c5fd",accentSoft:"rgba(147, 197, 253, 0.24)",palette:[[1.05,1.65,3.05],[1.85,1.15,2.95],[3.15,2.95,3.55],[.58,.85,2.15],[3.55,2.85,1.65]],starBody:[2.65,2.45,3.65],starCore:[9.5,9.2,10.2],skyBase:[.004,.005,.014],skyGlow:[.009,.01,.028],floorHaze:[.014,.018,.042],ribbonColor:[2.25,2.35,3.45],textColor:"#dbeafe",textShadow:"0 1px 2px #000, 0 0 6px #60a5fa, 0 0 18px #8b5cf6",sparkColors:[[1.8,2.8,4.2],[3,2,4.2],[4,3.3,2]]}},lw=["violetNebula","classicEmerald","pinkGold","auroraIce","crimsonWinter","moonFrost","amberGold","jadePhoenix","twilightRose","polarNight","sakuraSnow","starGlaze"],Tl={purple:{id:"purple",name:"紫韵极光",dot:"#b56bff",c1:[.46,.14,.82],c2:[.78,.24,.66],c3:[.18,.06,.38],bgTop:[.032,.012,.088],bgBot:[.082,.025,.155]},gold:{id:"gold",name:"鎏金极光",dot:"#fbbf24",c1:[.82,.58,.14],c2:[.78,.34,.12],c3:[.32,.18,.05],bgTop:[.052,.032,.012],bgBot:[.118,.065,.022]},green:{id:"green",name:"翡翠极光",dot:"#34d399",c1:[.08,.72,.44],c2:[.08,.56,.68],c3:[.04,.24,.18],bgTop:[.012,.048,.055],bgBot:[.025,.095,.092]},lightBlue:{id:"lightBlue",name:"浅蓝极光",dot:"#38bdf8",c1:[.22,.68,.9],c2:[.48,.82,.94],c3:[.1,.3,.52],bgTop:[.018,.055,.115],bgBot:[.048,.12,.21]},darkBlue:{id:"darkBlue",name:"深蓝极光",dot:"#3b82f6",c1:[.14,.28,.82],c2:[.28,.16,.74],c3:[.04,.09,.32],bgTop:[.012,.02,.085],bgBot:[.026,.052,.165]},red:{id:"red",name:"绯红极光",dot:"#f43f5e",c1:[.8,.14,.32],c2:[.84,.38,.24],c3:[.34,.04,.14],bgTop:[.068,.012,.038],bgBot:[.145,.026,.075]}},cw=["purple","gold","green","lightBlue","darkBlue","red"],tl={low:{id:"low",label:"流畅",scaleDesktop:.18,scaleMobile:.16,maxDpr:1.5,maxDim:1600,sizeBoost:1.22},medium:{id:"medium",label:"标准",scaleDesktop:.3,scaleMobile:.24,maxDpr:2,maxDim:2160,sizeBoost:1.14},high:{id:"high",label:"精细",scaleDesktop:.44,scaleMobile:.34,maxDpr:2.5,maxDim:2880,sizeBoost:1.08},ultra:{id:"ultra",label:"4K超清",scaleDesktop:.52,scaleMobile:.38,maxDpr:3,maxDim:3840,sizeBoost:1.05}};function hw(){const n=document.createElement("canvas");n.width=64,n.height=64;const t=n.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.32,"rgba(255,240,190,0.85)"),e.addColorStop(.68,"rgba(255,210,120,0.22)"),e.addColorStop(1,"rgba(255,200,90,0)"),t.fillStyle=e,t.fillRect(0,0,64,64);const i=new pa(n);return i.needsUpdate=!0,i}class uw{constructor(){this.group=new Je,this.group.visible=!1,this.active=!1,this.handSteering=!1,this.handSteerUntil=0,this.targetPos=new R(0,6.2,5.2),this.currentPos=new R(0,6.2,5.2),this.reindeerLegs=[];const t=hw();this._glowTex=t,this.sleigh=new Je,this.sleigh.scale.setScalar(1.05);const e=new Xp(16770744,3.8,14,1.4);e.position.set(1.2,2.4,2.2),this.sleigh.add(e);const i=new Xp(16751052,2.2,12,1.6);i.position.set(-2,1.4,-1.8),this.sleigh.add(i);const s=new rw(16774368,3874644,1.35);this.sleigh.add(s);const r=new zn({color:12131356,emissive:3802887,specular:16766896,shininess:65}),o=new zn({color:8330525,emissive:2229252,specular:16770244,shininess:48}),a=new zn({color:16106818,emissive:6044936,specular:16777215,shininess:110}),l=new zn({color:16317180,emissive:3684420,specular:16777215,shininess:22}),c=new zn({color:16569781,emissive:3809300,specular:16772829,shininess:24}),h=new zn({color:1579035,specular:7829367,shininess:60}),d=new zn({color:9589803,emissive:2626312,specular:14066810,shininess:30}),u=new zn({color:14069900,emissive:2759698,shininess:18}),f=new zn({color:15127221,emissive:2497810,shininess:35}),p=new bd;p.moveTo(-1.05,-.18),p.lineTo(.75,-.18),p.bezierCurveTo(1.15,-.18,1.32,.22,1.05,.56),p.bezierCurveTo(.88,.72,.68,.52,.76,.36),p.bezierCurveTo(.55,.24,.22,.2,-.15,.22),p.bezierCurveTo(-.55,.24,-.82,.52,-.96,.78),p.bezierCurveTo(-1.14,.72,-1.2,.28,-1.05,-.18);const g=new Ql(p,{depth:.08,bevelEnabled:!0,bevelThickness:.025,bevelSize:.02,bevelSegments:3}),_=new Et(g,r);_.position.z=.36;const m=new Et(g,r);m.position.z=-.44,this.sleigh.add(_,m);const w=new Et(new Gi(.42,.42,1.75,16,1,!1,0,Math.PI),o);w.rotation.z=Math.PI/2,w.rotation.x=Math.PI,w.scale.set(.35,1,1),w.position.set(-.1,-.12,0),this.sleigh.add(w);const x=new Et(new tn(.4,16,12),o);x.scale.set(.95,.38,.92),x.position.set(-.32,.06,0),this.sleigh.add(x),[-.38,.38].forEach(Z=>{const ct=new mi([new R(-1.25,-.34,Z),new R(-.3,-.38,Z),new R(.75,-.36,Z),new R(1.25,-.12,Z),new R(1.38,.24,Z),new R(1.16,.4,Z)]),Dt=new Et(new ni(ct,28,.036,10,!1),a);this.sleigh.add(Dt),[-.65,.32].forEach(X=>{const j=new Et(new Gi(.025,.025,.24,8),a);j.position.set(X,-.25,Z),this.sleigh.add(j)})});const y=new Et(new tn(.38,18,16),new zn({color:8736014,emissive:2495492,shininess:22}));y.scale.set(.95,1.12,.95),y.position.set(-.68,.38,0),this.sleigh.add(y),[15485081,3900150,1096065].forEach((Z,ct)=>{const Dt=new Et(new Gi(.11,.11,.18,12),new zn({color:Z,emissive:1118481,shininess:65}));Dt.position.set(-.68+(ct-1)*.14,.72+ct%2*.06,(ct-1)*.11),Dt.rotation.z=(ct-1)*.25,this.sleigh.add(Dt)});const v=new Je;v.position.set(-.08,.26,0);const b=[new nt(0,0),new nt(.32,.05),new nt(.36,.26),new nt(.3,.5),new nt(.18,.62),new nt(0,.64)],E=new Et(new Md(b,20),r);v.add(E);const M=new Et(new ps(.345,.042,10,24),h);M.rotation.x=Math.PI/2,M.position.y=.24,v.add(M);const S=new Et(new ps(.068,.018,8,16),a);S.rotation.y=Math.PI/2,S.position.set(.365,.24,0),v.add(S);const C=new Et(new ps(.19,.055,10,20),l);C.rotation.x=Math.PI/2,C.position.y=.6,v.add(C);const D=new Et(new tn(.185,20,18),c);D.position.set(.02,.78,0),v.add(D);const I=new Et(new tn(.036,12,12),new zn({color:16020096,shininess:40}));I.position.set(.19,.78,0),v.add(I),[-.06,.06].forEach(Z=>{const ct=new Et(new tn(.02,8,8),h);ct.position.set(.17,.83,Z),v.add(ct)}),[[.14,.67,0,.13],[.12,.58,0,.11],[.16,.72,-.07,.075],[.16,.72,.07,.075],[.19,.74,-.04,.048],[.19,.74,.04,.048]].forEach(([Z,ct,Dt,X])=>{const j=new Et(new tn(X,12,12),l);j.position.set(Z,ct,Dt),v.add(j)});const z=new Et(new ps(.18,.048,10,20),l);z.rotation.x=Math.PI/2,z.rotation.y=-.15,z.position.set(.01,.9,0),v.add(z);const O=new mi([new R(0,.92,0),new R(-.06,1.12,0),new R(-.22,1.18,.04),new R(-.32,1.06,.08)]),Y=new Et(new ni(O,16,.11,12,!1),r);v.add(Y);const G=new Et(new tn(.068,12,12),l);G.position.set(-.34,1.04,.09),v.add(G),[-.26,.26].forEach(Z=>{const ct=new mi([new R(0,.52,Z),new R(.24,.44,Z*.85),new R(.46,.42,Z*.55)]),Dt=new Et(new ni(ct,12,.075,10,!1),r),X=new Et(new ps(.072,.028,8,14),l);X.rotation.y=Math.PI/2,X.position.set(.44,.42,Z*.55);const j=new Et(new tn(.068,10,10),h);j.position.set(.5,.42,Z*.52),v.add(Dt,X,j)}),this.sleigh.add(v);const it=(Z,ct,Dt,X)=>{const j=new Je;j.position.set(Z,.16,ct);const mt=new Et(new tn(.32,18,14),d);mt.scale.set(1.55,.78,.72),j.add(mt);const st=new Et(new tn(.24,14,12),u);st.scale.set(1.3,.55,.62),st.position.set(0,-.09,0),j.add(st);const xt=new mi([new R(.34,.08,0),new R(.48,.28,0),new R(.56,.46,0)]),Nt=new Et(new ni(xt,12,.11,10,!1),d);j.add(Nt);const Ft=new Et(new tn(.14,14,12),d);Ft.scale.set(1.35,.88,.82),Ft.position.set(.66,.52,0),j.add(Ft);const Jt=new Et(new tn(.085,12,10),u);Jt.scale.set(1.25,.82,.82),Jt.position.set(.8,.49,0),j.add(Jt),[-.09,.09].forEach(Q=>{const ut=new Et(new wd(.04,.14,8),d);ut.position.set(.58,.64,Q),ut.rotation.z=.5,ut.rotation.x=Q>0?.35:-.35,j.add(ut)}),[-.07,.07].forEach(Q=>{const ut=Q>0?1:-1,ht=new mi([new R(.6,.62,Q),new R(.56,.82,Q+ut*.08),new R(.66,.98,Q+ut*.14)]);j.add(new Et(new ni(ht,10,.018,6,!1),f));const Ot=new mi([new R(.58,.78,Q+ut*.06),new R(.72,.86,Q+ut*.11)]);j.add(new Et(new ni(Ot,6,.013,6,!1),f))});const J=new Et(new ps(.24,.028,8,18),r);J.rotation.y=Math.PI/2,J.position.set(.22,.02,0),j.add(J);const ot=new Et(new tn(.045,10,10),a);ot.position.set(.45,.18,0),j.add(ot);const U=new Et(new tn(.07,10,10),l);if(U.position.set(-.48,.1,0),j.add(U),Dt){const Q=new Et(new tn(.042,12,12),new Xn({color:new Ht(4,.35,.45)}));Q.position.set(.89,.5,0),j.add(Q);const ut=new Pu(new Ul({map:t,color:new Ht(4.5,.35,.5),transparent:!0,opacity:.9,blending:nn,depthWrite:!1}));ut.scale.set(.65,.65,1),ut.position.set(.91,.5,0),j.add(ut)}[[.26,-.14,.12,0],[.26,-.14,-.12,.4],[-.28,-.14,.12,Math.PI],[-.28,-.14,-.12,Math.PI+.4]].forEach(([Q,ut,ht,Ot])=>{const gt=new Je;gt.position.set(Q,ut,ht);const L=new Et(new Gi(.042,.026,.44,8),d);L.position.y=-.2;const A=new Et(new Gi(.03,.035,.06,8),h);A.position.y=-.43,gt.add(L,A),j.add(gt),this.reindeerLegs.push({pivot:gt,phase:X+Ot})}),this.sleigh.add(j)};it(2.05,-.34,!1,0),it(2.35,.34,!0,.9),[-.34,.34].forEach((Z,ct)=>{const Dt=ct===0?2.25:2.55,X=new mi([new R(.42,.68,Z*.45),new R(1.25,.46,Z*.78),new R(Dt,.48,Z)]);this.sleigh.add(new Et(new ni(X,16,.014,6,!1),a))});const rt=new Pu(new Ul({map:t,color:new Ht(2.6,1.9,1),transparent:!0,opacity:.42,blending:nn,depthWrite:!1}));rt.scale.set(5.4,2.8,1),rt.position.set(.6,.4,0),this.sleigh.add(rt),this.group.add(this.sleigh),this.trailCount=90,this.trailPositions=new Float32Array(this.trailCount*3),this.trailGeo=new _e,this.trailGeo.setAttribute("position",new ue(this.trailPositions,3)),this.trailMesh=new ji(this.trailGeo,new yd({size:.4,map:t,color:new Ht(3.4,2.5,1.15),transparent:!0,opacity:.85,blending:nn,depthWrite:!1})),this.group.add(this.trailMesh)}setActive(t){if(this.active=!!t,this.group.visible=this.active,this.active){for(let e=0;e<this.trailCount;e++)this.trailPositions[e*3]=this.currentPos.x,this.trailPositions[e*3+1]=this.currentPos.y,this.trailPositions[e*3+2]=this.currentPos.z;this.trailGeo.attributes.position.needsUpdate=!0}else this.handSteering=!1}steerByHand(t,e){this.active&&(this.handSteering=!0,this.handSteerUntil=performance.now()+500,this.targetPos.set(t*8.5,5.2+e*4.5,4.8))}update(t,e){if(!this.active)return;if(performance.now()>this.handSteerUntil&&(this.handSteering=!1),!this.handSteering){const h=t*.68;this.targetPos.set(Math.sin(h)*7.2,5.5+Math.sin(h*2)*1.85,Math.cos(h)*6.5)}const s=this.currentPos.x,r=this.currentPos.z,o=Math.min(1,e*4.5);this.currentPos.lerp(this.targetPos,o),this.sleigh.position.copy(this.currentPos);const a=this.currentPos.x-s,l=this.currentPos.z-r;Math.hypot(a,l)>.002&&(this.sleigh.rotation.y=Math.atan2(-l,a)),this.sleigh.rotation.z=Math.sin(t*4.5)*.05;for(const h of this.reindeerLegs)h.pivot.rotation.z=Math.sin(t*8.5+h.phase)*.55;const c=this.trailGeo.attributes.position.array;for(let h=this.trailCount-1;h>0;h--)c[h*3]=c[(h-1)*3]+(Math.random()-.5)*.03,c[h*3+1]=c[(h-1)*3+1]-.01,c[h*3+2]=c[(h-1)*3+2]+(Math.random()-.5)*.03;c[0]=this.currentPos.x,c[1]=this.currentPos.y-.22,c[2]=this.currentPos.z,this.trailGeo.attributes.position.needsUpdate=!0}dispose(){var t,e,i,s;(e=(t=this._glowTex)==null?void 0:t.dispose)==null||e.call(t),(s=(i=this.trailGeo)==null?void 0:i.dispose)==null||s.call(i)}}const en=Math.PI*2,oa=9.5,Vs=.88,dw=4.85,Td=3.72,Lr=512,sh=["M -30 -42 C -13 -62 31 -57 28 -31 C 27 -15 12 -7 -7 -5 C 15 -8 37 1 35 24 C 32 53 -9 60 -33 41","M -34 -32 C -26 -58 27 -62 33 -33 C 39 -10 -3 9 -31 48 Q -2 43 34 48","M -21 -25 Q -4 -34 8 -52 Q 3 -3 4 47"],Ko=(n,t,e)=>Math.max(t,Math.min(e,n)),_n=n=>{const t=Ko(n,0,1);return t*t*(3-2*t)};function fw(){const n=new Float32Array(Lr*sh.length*4),t=document.createElementNS("http://www.w3.org/2000/svg","path");sh.forEach((i,s)=>{t.setAttribute("d",i);const r=t.getTotalLength();for(let o=0;o<Lr;o++){const a=t.getPointAtLength(r*o/(Lr-1)),l=(s*Lr+o)*4;n[l]=a.x*.01,n[l+1]=-a.y*.01}});const e=new AM(n,Lr,sh.length,Yn,vi);return e.needsUpdate=!0,e}class el{constructor(t=2026){this.s=t|0||1}rand(){let t=this.s;return t^=t<<13,t^=t>>>17,t^=t<<5,this.s=t,(t>>>0)/4294967296}between(t,e){return t+(e-t)*this.rand()}int(t){return Math.floor(this.rand()*t)}normal(t=0,e=1){const i=Math.max(1e-7,this.rand()),s=this.rand();return t+e*Math.sqrt(-2*Math.log(i))*Math.cos(en*s)}pick(t,e){if(!e)return t[this.int(t.length)];let i=this.rand();for(let s=0;s<t.length;s++)if(i-=e[s],i<=0)return t[s];return t[t.length-1]}}function Wn(n,t=0){const e=Math.max(0,1-n),i=Td*Math.pow(e,.9),s=en*dw*n+.35+t,r=Vs+(oa-Vs)*n;return[i,s,r]}function Al(n){const t=Math.max(0,1-n),e=.32+.095*Math.pow(Math.sin(n*en*2.4+.6),2);return Math.min(e*Math.sqrt(t),.72*(oa-Vs)/.9*t)}const Bs=1600,Er=(()=>{const n=new Float64Array(Bs+1),[t,e,i]=Wn(0);let s=[t*Math.cos(e),i,t*Math.sin(e)],r=0;for(let o=1;o<=Bs;o++){const[a,l,c]=Wn(o/Bs),h=[a*Math.cos(l),c,a*Math.sin(l)];r+=Math.hypot(h[0]-s[0],h[1]-s[1],h[2]-s[2]),n[o]=r,s=h}return n})();function nl(n,t=0,e=1){let i=Math.max(0,Math.floor(t*Bs)),s=Math.min(Bs,Math.ceil(e*Bs));const r=n.between(Er[i],Er[s]);for(;i+1<s;){const a=i+s>>1;Er[a]<r?i=a:s=a}const o=Math.max(1e-9,Er[s]-Er[i]);return Ko((i+(r-Er[i])/o)/Bs,t,e)}const pw=`
uniform float u_time;
uniform float u_pixelScale;
uniform float u_hwPointLimit;
uniform float u_sizeBoost;
uniform float u_scatter;
uniform float u_scatterTwist;
uniform float u_heart;
uniform float u_blizzard;
uniform float u_snowTime;
uniform float u_windTime;
uniform float u_countdown;
uniform float u_countdownRestore;
uniform bool u_treeVisible;
uniform highp sampler2D u_digits;
uniform float u_intro;
uniform vec3 u_palette[5];
uniform vec3 u_skyAtmo;
uniform vec3 u_pulseOrigin;
uniform float u_pulseAge;
uniform float u_pulseStrength;

attribute vec3 aScatterPos;
attribute vec3 aHeartPos;
attribute vec3 aColorSpec; // x: 主色调索引(0..4), y: 亮度增益, z: 辅助色混合权重
attribute float aSize;
attribute float aPhase;
attribute float aKind;
attribute float aSpeed;

out vec3 v_color;
out float v_phase;
out float v_speed;
out float v_rippleBoost;
flat out int v_kind;

vec2 rot2(vec2 v, float a) {
  float c = cos(a);
  float s = sin(a);
  return mat2(c, -s, s, c) * v;
}

vec3 resolveRoleColor(float role, float secondaryBlend, float yPos) {
  int idx = int(clamp(floor(role + 0.5), 0.0, 4.0));
  vec3 c0 = u_palette[0];
  vec3 base = c0;
  if (idx == 1) base = u_palette[1];
  else if (idx == 2) base = u_palette[2];
  else if (idx == 3) base = u_palette[3];
  else if (idx == 4) base = u_palette[4];

  base = mix(base, c0, secondaryBlend * 0.45);
  float crown = smoothstep(7.4, 9.4, yPos);
  return mix(base, c0 * 1.18 + vec3(0.25, 0.16, 0.04), crown * 0.36);
}

void main() {
  int kind = int(aKind + 0.5);
  bool treeBody = kind == 1 || kind == 2 || kind == 3 || kind == 8 || kind == 11
    || (kind == 10 && position.y >= 0.4);
  if (!u_treeVisible && (treeBody || kind == 6)) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }
  if (kind == 15 && u_blizzard <= 0.004) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }
  vec3 pTree = position;

  // 1. 树体模式动态（Y-up）与吹气暴风雪气流物理
  if (kind == 5 || kind == 12 || kind == 15) {
    float spanY = (kind == 15) ? 31.0 : 29.0;
    pTree.y = mod(position.y - u_snowTime * aSpeed + 38.0, spanY) - 4.0;
    float gustSway = 1.0 + u_blizzard * 2.1;
    float windX = u_windTime * (0.55 + aSpeed * 0.42) + sin(u_time * (0.39 + u_blizzard * 1.1) + aPhase) * (0.85 * gustSway);
    float windZ = u_windTime * 0.24 * sin(aPhase) + cos(u_time * (0.28 + u_blizzard * 0.85) + aPhase * 0.81) * (0.48 * gustSway);
    pTree.x = mod(position.x + windX + 20.0, 40.0) - 20.0;
    pTree.z = mod(position.z + windZ + 20.0, 40.0) - 20.0;
  } else if (kind == 1 || kind == 2 || kind == 3 || kind == 7 || kind == 8 || kind == 10 || kind == 11) {
    float spin = u_time * ((pTree.y < 0.40) ? 0.014 : 0.065);
    pTree.xz = rot2(pTree.xz, spin);
    float taper = clamp((9.50 - pTree.y) / 2.5, 0.0, 1.0);
    pTree.xz += (0.012 + u_blizzard * 0.055) * taper * vec2(sin(u_time * (1.2 + u_blizzard * 2.2) + aPhase), cos(u_time * 1.1 + aPhase));
  } else if (kind == 0 || kind == 13 || kind == 14) {
    pTree.xz = rot2(pTree.xz, u_time * 0.014);
    if (kind == 14) {
      pTree.y += 0.13 * sin(u_time * aSpeed + aPhase);
      pTree.xz += 0.18 * vec2(sin(u_time * 0.19 + aPhase), cos(u_time * 0.17 + aPhase));
    }
  }

  // 2. 开场自底向上螺旋生长动画
  float introFade = 1.0;
  float introLead = 0.0;
  float introScale = 1.0;

  if (u_intro < 0.999) {
    if (kind == 4 || kind == 5 || kind == 12 || kind == 15) {
      introFade = smoothstep(0.0, 0.22, u_intro);
    } else if (kind == 0 || kind == 6 || kind == 7 || kind == 13 || kind == 14) {
      float floorP = smoothstep(0.0, 0.38, u_intro);
      if (floorP <= 0.001) {
        gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        gl_PointSize = 0.0;
        return;
      }
      pTree.xz = rot2(pTree.xz * mix(0.06, 1.0, floorP), (1.0 - floorP) * 2.1);
      introFade = floorP;
      introScale = mix(0.45, 1.0, floorP);
    } else {
      float h = clamp((position.y - 0.5) / 9.2, 0.0, 1.0);
      float front = smoothstep(0.14, 0.78, u_intro);
      float appear = smoothstep(h - 0.07, h + 0.06, front * 1.07);
      if (appear <= 0.001) {
        gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        gl_PointSize = 0.0;
        return;
      }
      pTree.xz = rot2(pTree.xz * mix(1.42, 1.0, appear), (1.0 - appear) * 1.9);
      pTree.y -= (1.0 - appear) * 0.35;
      introFade = appear;
      introScale = mix(0.35, 1.0, appear);
      introLead = sin(appear * 3.14159265) * 1.35 * (1.0 - smoothstep(0.76, 0.92, u_intro));
    }
  }

  // 仅树身粒子重组。数字随相机朝向排列，保留薄薄一层景深。
  float digitAmount = 0.0;
  float sparkle = 0.0;
  if (u_countdown >= 0.0 && treeBody) {
    float phase = min(u_countdown, 2.999);
    int digit = int(phase);
    float seed = fract(aPhase * 19.431 + aSpeed * 0.391);
    int sampleId = int(seed * ${Lr}.0);
    sparkle = fract(aPhase * 37.127 + aSpeed * 5.391);
    float delay = 0.12 * sparkle;
    float fly = smoothstep(delay, delay + 0.56, fract(phase));
    vec2 stroke = texelFetch(u_digits, ivec2(sampleId, digit), 0).rg;
    if (digit > 0) {
      vec2 previous = texelFetch(u_digits, ivec2(sampleId, digit - 1), 0).rg;
      stroke = mix(previous, stroke, fly);
    }

    float aspect = projectionMatrix[1][1] / projectionMatrix[0][0];
    float scale = mix(5.55, 6.9, smoothstep(0.5, 1.3, aspect));
    float spreadRadius = 0.069 * sqrt(fract(aPhase * 77.75 + aSpeed * 56.33));
    vec2 spread = vec2(cos(aPhase * 12.4), sin(aPhase * 12.4)) * spreadRadius;
    vec3 target = vec3((stroke + spread) * scale, (seed - 0.5) * 0.7);
    target += vec3(cos(aPhase), sin(aPhase * 2.7), sin(aPhase * 1.8)) * sin(fly * 3.14159265) * 0.48;
    vec3 digitPos = vec3(0.0, 5.43, 0.0) + transpose(mat3(modelViewMatrix)) * target;
    digitAmount = (digit == 0 ? fly : 1.0) * (1.0 - u_countdownRestore);
    pTree = mix(pTree, digitPos, digitAmount);
  }

  if (kind == 15) {
    float stormAppear = smoothstep(fract(aPhase * 7.13) * 0.68, fract(aPhase * 7.13) * 0.68 + 0.28, u_blizzard);
    if (stormAppear <= 0.002) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      gl_PointSize = 0.0;
      return;
    }
    introFade *= stormAppear;
    introScale *= mix(0.45, 1.22, stormAppear);
  }

  // 3. 树 <-> 星云 平滑变形（u_scatter <= 0.001 时直接走快速路径跳过星云运算）
  vec3 p = pTree;
  float morph = 0.0;
  if (u_scatter > 0.001) {
    morph = smoothstep(0.0, 1.0, u_scatter);
    if (kind != 4 && kind != 5 && kind != 12 && kind != 15) {
      // 星云散开态只保留 75% 粒子，兼顾通透美感与高帧率
      float scatterHash = fract(aPhase * 13.719 + float(kind) * 0.173);
      if (scatterHash > 0.75 && u_heart < 0.01) {
        float keepFade = 1.0 - smoothstep(0.08, 0.55, morph);
        if (keepFade <= 0.001) {
          gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
          gl_PointSize = 0.0;
          return;
        }
        introFade *= keepFade;
        introScale *= mix(0.3, 1.0, keepFade);
      }
    }
    vec3 pScatter = aScatterPos;
    if (kind != 4 && kind != 5 && kind != 12 && kind != 15) {
      float sSpin = u_time * 0.025 + aSpeed * 0.02;
      pScatter.xz = rot2(pScatter.xz, sSpin);
      pScatter.y += 0.18 * sin(u_time * 0.7 + aPhase);
    } else if (kind == 5 || kind == 12 || kind == 15) {
      pScatter.y = pTree.y;
      pScatter.xz = pTree.xz;
    }
    p = mix(pTree, pScatter, morph);
    if (kind != 4 && kind != 5 && kind != 12 && kind != 15) {
      float swirl = sin(morph * 3.14159265) * u_scatterTwist;
      float radialAtten = clamp(length(p.xz) * 0.16, 0.15, 1.45);
      p.xz = rot2(p.xz, swirl * radialAtten);
    }
  }

  // 3b. 🫰🏻 比心召唤 3D 星河爱心（优雅缓慢自转 + 真实心脏般柔和清晰的微搏动）
  float heartMorph = 0.0;
  float heartPulse = 0.0;
  if (u_heart > 0.001 && kind != 4 && kind != 5 && kind != 12 && kind != 15) {
    heartMorph = smoothstep(0.0, 1.0, u_heart);
    float cyc = fract(u_time * 1.10);
    float lub = exp(-pow((cyc - 0.14) / 0.058, 2.0)) * 0.068;
    float dub = exp(-pow((cyc - 0.30) / 0.068, 2.0)) * 0.040;
    heartPulse = (lub + dub) * heartMorph;
    float beatScale = 1.0 + heartPulse;
    vec3 pHeart = aHeartPos;
    pHeart.y -= 5.2;
    pHeart *= beatScale;
    pHeart.xz = rot2(pHeart.xz, u_time * 0.24);
    pHeart.y += 5.2 + 0.06 * sin(u_time * 1.15 + aPhase * 0.25);
    p = mix(p, pHeart, heartMorph);
  }

  // 4. 点击 / 捏合触发的 3D 星光脉冲波纹
  v_rippleBoost = introLead + heartPulse * 3.1;
  if (u_pulseStrength > 0.001 && kind != 4 && kind != 5 && kind != 12 && kind != 15) {
    vec3 diff = p - u_pulseOrigin;
    float dist = length(diff);
    float waveRadius = u_pulseAge * 13.0;
    float band = exp(-pow((dist - waveRadius) * 0.72, 2.0));
    float env = exp(-u_pulseAge * 1.45) * u_pulseStrength;
    float wave = band * env;
    vec3 pushDir = dist > 0.001 ? diff / dist : vec3(0.0, 1.0, 0.0);
    p += pushDir * wave * 0.36;
    v_rippleBoost += wave * 1.55;
  }

  // 4b. 丝带粒子同步流光脉冲
  if ((kind == 1 || kind == 2) && u_intro > 0.85 && morph < 0.85) {
    float hNorm = clamp((pTree.y - 0.55) / 9.2, 0.0, 1.0);
    float c1 = fract(u_time * 0.155);
    float c2 = fract(u_time * 0.155 + 0.5);
    float d1 = hNorm - c1;
    if (d1 > 0.5) d1 -= 1.0; else if (d1 < -0.5) d1 += 1.0;
    float d2 = hNorm - c2;
    if (d2 > 0.5) d2 -= 1.0; else if (d2 < -0.5) d2 += 1.0;
    float w1 = exp(-pow(d1 * (d1 > 0.0 ? 28.0 : 10.5), 2.0));
    float w2 = exp(-pow(d2 * (d2 > 0.0 ? 28.0 : 10.5), 2.0)) * 0.65;
    float cometBoost = (w1 + w2) * smoothstep(0.85, 1.0, u_intro) * (1.0 - smoothstep(0.15, 0.85, morph));
    v_rippleBoost += cometBoost * (kind == 2 ? 0.92 : 0.52);
  }

  vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
  vec4 clip = projectionMatrix * mvPos;
  gl_Position = clip;

  float sz = aSize * u_pixelScale * u_sizeBoost * introScale / max(clip.w, 0.1);
  if (kind == 6) sz *= 1.0 + 0.11 * sin(u_time * 3.4 + aPhase);
  else if (kind == 0) sz *= 1.36;
  else if (kind == 13) sz *= 1.15;
  else if (kind == 1) sz *= 1.12;
  else if (kind == 5 || kind == 15) sz *= 1.25 + u_blizzard * 0.36;

  if (v_rippleBoost > 0.01) sz *= 1.0 + min(0.55, v_rippleBoost * 0.30);

  // 4K / 高分 Retina 屏幕自适应点精灵尺寸上限，保持 4K 下与 1080p 完全一致的饱满视觉比例且边缘锐利如刀
  float resScale = clamp(u_pixelScale / 520.0, 1.0, 2.8);
  float baseMax = (kind == 6) ? 96.0
    : ((kind == 12) ? 52.0
    : ((kind == 5 || kind == 15) ? 20.0
    : ((kind == 13) ? 10.0
    : ((kind == 11 || kind == 10) ? 24.0
    : ((kind == 4 || kind == 7) ? 9.0 : 12.0)))));
  float minPx = 1.5 * sqrt(resScale);
  float maxPx = min(baseMax * resScale, max(64.0, u_hwPointLimit));
  gl_PointSize = clamp(sz, minPx, maxPx);

  vec3 col = resolveRoleColor(aColorSpec.x, aColorSpec.z, p.y) * aColorSpec.y * introFade;

  // 利用 modelViewMatrix 第 2 列 + 第 4 列直接求轴心 clip.w，避免额外矩阵乘法
  vec4 axisClip = projectionMatrix * vec4(modelViewMatrix[3].xyz + modelViewMatrix[1].xyz * p.y, 1.0);
  float facing = clamp((axisClip.w - clip.w) / max(length(p.xz), 0.05), -1.0, 1.0);

  if (kind == 1 || kind == 2 || kind == 8) {
    col *= mix(0.48 + 0.52 * smoothstep(-0.65, 0.65, facing), 1.0, morph * 0.65);
  } else if (kind == 3 || kind == 11) {
    col *= mix(0.78 + 0.22 * smoothstep(-0.65, 0.65, facing), 1.0, morph * 0.65);
  }

  // 大气透视：远端粒子略暗并向主题夜空色调融合，增强空间纵深感
  if (kind != 4 && kind != 6) {
    float depthNorm = clamp((clip.w - 8.0) / 28.0, 0.0, 1.0);
    float depthAtten = mix(1.12, 0.72, depthNorm);
    float luma = dot(col, vec3(0.299, 0.587, 0.114));
    vec3 atmoTint = vec3(luma) * 0.82 + u_skyAtmo * 14.0;
    col = mix(col, atmoTint, depthNorm * 0.22) * depthAtten;
  }

  // 保留树脚内六圈光纹，外盘和画面底缘的星尘柔和渐暗。
  if (kind == 0 || kind == 13 || kind == 14 || kind == 7 || (kind == 10 && position.y < 0.4)) {
    float outer = smoothstep(6.8, 13.0, length(position.xz));
    float foreground = smoothstep(0.35, 1.0, -clip.y / max(clip.w, 0.1));
    col *= 1.0 - outer * (0.32 + 0.14 * foreground) * (1.0 - morph);
  }
  float digitLight = digitAmount * (1.0 - morph);
  if (digitLight > 0.0) {
    float glint = pow(sparkle, 8.0);
    vec3 gold = vec3(1.0, 0.81, 0.49);
    col = mix(col, gold * (0.18 + 3.0 * glint), digitLight);
    float digitSize = mix(2.25, 6.7, glint) * clamp(u_pixelScale / 850.0, 0.92, 1.40);
    gl_PointSize = mix(gl_PointSize, digitSize, digitLight);
    v_rippleBoost *= 1.0 - digitLight;
  }
  if (heartMorph > 0.001 && kind != 4 && kind != 5 && kind != 12 && kind != 15) {
    float heartHash = fract(aPhase * 17.31 + aSpeed * 3.17);
    vec3 hPink = vec3(1.65, 0.52, 0.96);
    vec3 hRose = vec3(1.75, 0.36, 0.68);
    vec3 hGold = vec3(1.85, 1.42, 0.78);
    vec3 hCol = heartHash < 0.18 ? hGold : mix(hPink, hRose, heartHash);
    col = mix(col, hCol * (0.78 + 0.42 * aColorSpec.y + heartPulse * 2.2), heartMorph * 0.78);
  }
  v_color = col;
  v_phase = aPhase;
  v_speed = aSpeed;
  v_kind = digitLight > 0.5 ? 1 : kind;
}
`,mw=`
uniform float u_time;
uniform float u_densityNormalizer;
uniform vec3 u_starCore;

in vec3 v_color;
in float v_phase;
in float v_speed;
in float v_rippleBoost;
flat in int v_kind;

out vec4 fragColor;

void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float rr = dot(p, p);
  if (rr > 1.0) discard;

  float glow = 0.0;
  float gain = 0.46;
  float pulse = 0.84 + 0.16 * sin(u_time * (1.5 + v_speed) + v_phase * 7.2);

  // 高占比圆点粒子的快速合并路径（避免深层分支发散）
  if (v_kind <= 3 || v_kind == 8 || v_kind == 13 || v_kind == 14) {
    float expK = (v_kind == 2) ? 18.0 : ((v_kind == 0) ? 15.0 : 13.0);
    float haloK = (v_kind == 8) ? 0.045 : ((v_kind == 1) ? 0.035 : 0.018);
    glow = 0.92 * exp(-rr * expK) + haloK * exp(-rr * 2.8);
    if (v_kind == 1) gain = 0.34;
    else if (v_kind == 2) gain = 0.38;
    else if (v_kind == 3) gain = 0.42;
    else if (v_kind == 8) gain = 0.33;
    else if (v_kind == 13) gain = 0.72;
    else if (v_kind == 14) gain = 0.76;
  } else if (v_kind == 4) {
    glow = 0.90 * exp(-rr * 12.0) + 0.018 * exp(-rr * 3.0);
    pulse = 0.70 + 0.30 * pow(0.5 + 0.5 * sin(u_time * 2.3 + v_phase * 6.8), 3.0);
    gain = 1.05;
  } else if (v_kind == 5 || v_kind == 15) {
    float a = v_phase * 1.9;
    vec2 q = mat2(cos(a), -sin(a), sin(a), cos(a)) * p;
    float diamond = 1.0 - smoothstep(0.32, 0.63, abs(q.x) + 0.80 * abs(q.y));
    float shape = fract(v_phase * 3.34) > 0.72 ? diamond : exp(-rr * 9.0);
    glow = 0.64 * exp(-rr * 9.5) + 0.22 * shape;
    gain = (v_kind == 15) ? 0.72 : 0.58;
  } else if (v_kind == 7 || v_kind == 10) {
    float sharp = (v_kind == 10) ? 30.0 : 24.0;
    float crossRay = exp(-abs(p.x) * sharp) * exp(-abs(p.y) * 2.6)
                   + exp(-abs(p.y) * sharp) * exp(-abs(p.x) * 2.6);
    glow = 1.05 * exp(-rr * (v_kind == 10 ? 35.0 : 25.0)) + (v_kind == 10 ? 0.20 : 0.075) * crossRay;
    if (v_kind == 10) {
      pulse = 0.35 + 0.65 * pow(0.5 + 0.5 * sin(u_time * (1.4 + v_speed) + v_phase), 5.0);
      gain = 1.12;
    } else {
      gain = 0.88;
    }
  } else if (v_kind == 11) {
    glow = 0.95 * exp(-rr * 9.0) + 0.07 * exp(-rr * 2.7);
    pulse = 0.80 + 0.20 * sin(u_time * (1.1 + v_speed) + v_phase);
    gain = 0.80;
  } else if (v_kind == 12) {
    glow = 0.25 * (1.0 - smoothstep(0.55, 1.0, sqrt(rr))) + 0.18 * exp(-rr * 3.0);
    pulse = 0.95 + 0.05 * sin(u_time * 1.3 + v_phase);
    gain = 0.45;
  } else {
    glow = 0.95 * exp(-rr * 7.0) + 0.025 * exp(-rr * 2.0);
    pulse = 0.95 + 0.05 * sin(u_time * 1.3 + v_phase);
    gain = 0.75;
  }

  vec3 emission = v_color * glow;
  if (v_kind == 11) {
    emission += vec3(1.0, 0.94, 0.95) * 0.50 * exp(-rr * 40.0);
  }
  if (v_rippleBoost > 0.01) {
    emission += (u_starCore * 0.12 + v_color * 0.72) * glow * v_rippleBoost;
  }

  float normalization = (v_kind == 6) ? 1.0 : u_densityNormalizer;
  fragColor = vec4(emission * pulse * gain * normalization, 1.0);
}
`,Go=[[0,1],[.27038122,.37214782],[.95105652,.30901699],[.43748599,-.14214782],[.58778525,-.80901699],[0,-.46],[-.58778525,-.80901699],[-.43748599,-.14214782],[-.95105652,.30901699],[-.27038122,.37214782]],Dg=5.1,Bl=2.15,Uu=.83,Ug=224,jp=`
uniform float u_time;
uniform float u_pixelScale;
uniform float u_hwPointLimit;
uniform float u_scatter;
uniform float u_intro;
uniform float u_countdownVisibility;

out float v_flash;

void main() {
  float morph = smoothstep(0.0, 1.0, u_scatter);
  vec3 p = mix(position, vec3(0.0, ${Dg}, 0.0), morph);

  float starP = smoothstep(0.70, 0.92, u_intro) * u_countdownVisibility;
  v_flash = starP;
  if (starP <= 0.001) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }

  float pop = starP * (1.0 + 0.34 * sin(starP * 3.14159265));
  vec4 clip = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  gl_Position = clip;
  float resScale = clamp(u_pixelScale / 520.0, 1.0, 2.6);
  float starCap = min(${Ug}.0 * resScale, max(64.0, u_hwPointLimit));
  float sz = 1.62 * ${Bl} * u_pixelScale * pop / max(clip.w, 0.1);
  gl_PointSize = clamp(sz, 2.0, starCap);
}
`,$p=`
uniform float u_time;
uniform vec3 u_starBody;
uniform vec3 u_starCore;
uniform bool u_depthOnly;

in float v_flash;
out vec4 fragColor;

float star5_sdf(vec2 p) {
  const vec2 v[10] = vec2[10](
    ${Go.map(([n,t])=>`vec2(${n.toFixed(8)}, ${t.toFixed(8)})`).join(`,
    `)}
  );
  p /= ${Uu};
  float d2 = 100.0;
  bool inside = false;
  for (int i = 0; i < 10; ++i) {
    vec2 a = v[i];
    vec2 b = v[(i + 1) % 10];
    vec2 e = b - a;
    vec2 w = p - a;
    vec2 nearest = w - e * clamp(dot(w, e) / dot(e, e), 0.0, 1.0);
    d2 = min(d2, dot(nearest, nearest));
    if ((a.y > p.y) != (b.y > p.y)) {
      float crossingX = a.x + (p.y - a.y) * (b.x - a.x) / (b.y - a.y);
      if (p.x < crossingX) inside = !inside;
    }
  }
  return ${Uu} * sqrt(d2) * (inside ? -1.0 : 1.0);
}

void main() {
  if (v_flash <= 0.001) discard;
  vec2 pointCoord = gl_PointCoord * 2.0 - 1.0;
  vec2 p = vec2(pointCoord.x, -pointCoord.y) * ${Bl};
  float sd = star5_sdf(p) - 0.006;
  if (u_depthOnly) {
    if (sd > 0.0) discard;
    fragColor = vec4(0.0);
    return;
  }
  float aa = max(fwidth(sd), 0.006);
  float coverage = 1.0 - smoothstep(-aa, aa, sd);
  float center = exp(-dot(p, p) * 6.0);
  vec3 body = mix(u_starBody, u_starCore, center) * coverage;

  float r = length(p);
  float ang = atan(p.y, p.x);
  float raysPrimary = pow(abs(cos((ang - u_time * 0.12) * 2.0)), 18.0) * exp(-r * 1.45);
  float raysSecondary = pow(abs(cos((ang + u_time * 0.08 + 0.785398) * 2.0)), 26.0) * exp(-r * 1.95) * 0.58;
  float flare = exp(-abs(p.y) * 22.0) * exp(-abs(p.x) * 1.35) * (0.28 + 0.06 * sin(u_time * 2.3));
  float edgeFade = (1.0 - smoothstep(1.60, 2.10, r)) * (1.0 - smoothstep(1.70, 2.10, abs(p.x)));

  float halo = exp(-max(sd, 0.0) * 7.0) * (1.0 - coverage) * 0.34;
  vec3 glow = (u_starBody * 0.36 + vec3(0.14)) * halo;
  glow += (u_starCore * 0.11) * exp(-dot(p, p) * 3.0) * (1.0 - coverage);
  glow += (u_starBody * 0.24 + u_starCore * 0.08) * (raysPrimary + raysSecondary);
  glow += (u_starCore * 0.14 + u_starBody * 0.22) * flare;
  glow *= edgeFade;
  float pulse = (0.96 + 0.04 * sin(u_time * 1.7)) * v_flash;
  fragColor = vec4((body + glow) * pulse, 1.0);
}
`,gw=`
uniform float u_time;
uniform float u_snowTime;
uniform float u_windTime;
uniform float u_blizzard;
uniform float u_pixelScale;
uniform float u_intro;

attribute float aSize;
attribute float aPhase;
attribute float aSpeed;
attribute float aSpin;
attribute float aThreshold;

uniform float u_scatter;
out vec2 v_lightDir;
out float v_warmth;
out float v_defocus;
out float v_rot;
out float v_alpha;
out float v_phase;

void main() {
  float stormVis = (aThreshold <= 0.001)
    ? 1.0
    : smoothstep(aThreshold, min(0.98, aThreshold + 0.22), u_blizzard);
  if (stormVis <= 0.003) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    v_alpha = 0.0;
    return;
  }

  vec3 p = position;
  float drift = u_time * 0.24 + u_windTime * 0.85 + sin(u_time * 0.19) * 0.7;
  p.y = mod(position.y - u_snowTime * aSpeed + 30.0, 24.0) - 2.5;
  p.x = mod(position.x + drift * (0.6 + aSpeed * 0.35) + sin(u_time * (0.48 + u_blizzard * 1.1) + aPhase) * (1.15 + u_blizzard * 0.9) + 14.0, 28.0) - 14.0;
  p.z = position.z + cos(u_time * (0.36 + u_blizzard * 0.7) + aPhase * 0.7) * (0.85 + u_blizzard * 0.8);

  vec4 clip = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  gl_Position = clip;

  // 树冠近似为锥面，用相机空间的方向照亮面向树的一侧。
  float treeY = clamp(p.y, ${Vs}, ${oa});
  float radius = ${Td} * (1.0 - (treeY - ${Vs}) / (${oa} - ${Vs}));
  float gap = length(vec2(max(length(p.xz) - radius, 0.0), p.y - treeY));
  v_warmth = (1.0 - smoothstep(0.5, 7.0, gap)) * (1.0 - u_scatter)
    * smoothstep(0.4, 0.86, u_intro);
  vec3 toTree = mat3(modelViewMatrix) * (vec3(0.0, treeY, 0.0) - p);
  v_lightDir = toTree.xy / max(length(toTree.xy), 0.5);
  v_defocus = 1.0 - smoothstep(8.0, 13.0, clip.w);

  float wrapFade = smoothstep(-2.3, 0.4, p.y)
    * (1.0 - smoothstep(18.5, 21.3, p.y))
    * smoothstep(2.8, 7.2, clip.w);
  float introFade = smoothstep(0.18, 0.55, u_intro);
  v_alpha = wrapFade * introFade * stormVis * (1.0 - smoothstep(12.5, 14.0, abs(p.x)));
  v_rot = aPhase + (u_time + u_windTime * 0.45) * aSpin;
  v_phase = aPhase;

  float szBoost = 1.0 + u_blizzard * 0.24;
  gl_PointSize = clamp(aSize * szBoost / max(clip.w, 0.1), 0.016, 0.092) * u_pixelScale;
}
`,_w=`
uniform float u_time;
uniform vec3 u_tint;

in vec2 v_lightDir;
in float v_warmth;
in float v_defocus;
in float v_rot;
in float v_alpha;
in float v_phase;
out vec4 fragColor;

float sdSeg(vec2 p, vec2 a, vec2 b) {
  vec2 pa = p - a;
  vec2 ba = b - a;
  float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
  return length(pa - ba * h);
}

float snowflakeCrystal(vec2 q) {
  float r = length(q);
  float a = atan(q.y, q.x);
  const float SECTOR = 1.04719755;
  a = abs(mod(a + 0.5 * SECTOR, SECTOR) - 0.5 * SECTOR);
  vec2 w = r * vec2(cos(a), sin(a));

  // 同一片雪花的六条主轴共享分枝比例，枝梢逐渐收细。
  float growth = 0.5 + 0.5 * cos(v_phase * 3.0);
  vec2 branch = vec2(0.5, 0.8660254);
  vec2 base = vec2(0.34 + 0.06 * growth, 0.0);
  vec2 fork = base + branch * (0.14 + 0.035 * growth);
  float d = sdSeg(w, vec2(0.0), vec2(0.87, 0.0)) - mix(0.045, 0.016, r);
  d = min(d, sdSeg(w, vec2(0.17, 0.0), vec2(0.1275, 0.0736)) - 0.019);
  d = min(d, sdSeg(w, base, base + branch * (0.23 + 0.07 * growth)) - 0.024);
  d = min(d, sdSeg(w, fork, fork + vec2(0.10, 0.0)) - 0.013);
  d = min(d, sdSeg(w, vec2(0.58, 0.0), vec2(0.58, 0.0) + branch * (0.23 - 0.06 * growth)) - 0.021);
  d = min(d, sdSeg(w, vec2(0.73, 0.0), vec2(0.79, 0.104)) - 0.016);
  return d;
}

void main() {
  if (v_alpha <= 0.005) discard;
  vec2 uv = gl_PointCoord * 2.0 - 1.0;
  float r = length(uv);
  if (r > 1.0) discard;

  float c = cos(v_rot);
  float s = sin(v_rot);
  // 冰晶随风轻轻倾斜，反光沿晶面移动。
  float tilt = sin(v_phase + u_time * (0.58 + 0.15 * cos(v_phase)));
  vec2 q = mat2(c, -s, s, c) * uv;
  q.x /= 1.0 - 0.29 * tilt * tilt;

  float d = snowflakeCrystal(q);
  float aa = 0.65 * length(dFdx(q)) + 0.054 * v_defocus;
  float crystal = 1.0 - smoothstep(-aa, aa, d);
  float glint = 1.0 - smoothstep(0.0, 0.30, abs(dot(uv, vec2(0.8, -0.6)) - tilt));
  float halo = exp(-max(d, 0.0) * 21.0) * 0.12;
  float mask = 1.0 - smoothstep(0.90, 1.0, r);
  vec3 frost = mix(vec3(0.82, 0.93, 1.0), u_tint, 0.12);
  float facing = dot(vec2(uv.x, -uv.y), v_lightDir);
  float warm = v_warmth * smoothstep(-0.48, 0.52, facing);
  vec3 ice = mix(frost, vec3(1.0, 0.78, 0.43), warm);
  vec3 light = ice * (crystal * (0.55 + 0.30 * warm) + halo) + vec3(0.30 * crystal * glint);
  fragColor = vec4(light * mask * v_alpha * (1.0 - 0.24 * v_defocus), 1.0);
}
`;class vw{constructor(t){this.particleCount=0,this.group=new Je,this.geometry=new _e,this.uniforms={u_time:{value:0},u_pixelScale:{value:500},u_hwPointLimit:{value:512},u_sizeBoost:{value:1.14},u_densityNormalizer:{value:1.45},u_scatter:{value:0},u_scatterTwist:{value:1.35},u_heart:{value:0},u_blizzard:{value:0},u_snowTime:{value:0},u_windTime:{value:0},u_countdown:{value:-1},u_countdownRestore:{value:0},u_treeVisible:{value:!0},u_digits:{value:null},u_intro:{value:0},u_palette:{value:t.palette.map(u=>new R(u[0],u[1],u[2]))},u_skyAtmo:{value:new R(...t.skyGlow)},u_starCore:{value:new R(...t.starCore)},u_pulseOrigin:{value:new R(0,4.6,0)},u_pulseAge:{value:10},u_pulseStrength:{value:0}},this.material=new Ue({glslVersion:qi,uniforms:this.uniforms,vertexShader:pw,fragmentShader:mw,transparent:!0,depthWrite:!1,depthTest:!1,blending:nn}),this.points=new ji(this.geometry,this.material),this.points.frustumCulled=!1,this.starGeometry=new _e,this.starGeometry.setAttribute("position",new Zt([0,9.93,0],3)),this.starUniforms={u_time:{value:0},u_pixelScale:{value:500},u_hwPointLimit:{value:512},u_scatter:{value:0},u_intro:{value:0},u_countdownVisibility:{value:1},u_starBody:{value:new R(...t.starBody)},u_starCore:{value:new R(...t.starCore)},u_depthOnly:{value:!1}},this.starMaterial=new Ue({glslVersion:qi,uniforms:this.starUniforms,vertexShader:jp,fragmentShader:$p,transparent:!0,depthWrite:!1,depthTest:!1,blending:nn}),this.starPoints=new ji(this.starGeometry,this.starMaterial),this.starPoints.frustumCulled=!1,this._starHitPoint=new R,this.starDepthPoints=new ji(this.starGeometry,new Ue({glslVersion:qi,uniforms:{...this.starUniforms,u_depthOnly:{value:!0}},vertexShader:jp,fragmentShader:$p,colorWrite:!1,depthWrite:!0})),this.starDepthPoints.frustumCulled=!1;const e=new el(992026),i=108,s=new Float32Array(i*3),r=new Float32Array(i),o=new Float32Array(i),a=new Float32Array(i),l=new Float32Array(i),c=new Float32Array(i);for(let u=0;u<i;u++)s[u*3]=e.between(-13.5,13.5),s[u*3+1]=e.between(-2,21.5),s[u*3+2]=e.between(-7,10.5),r[u]=e.between(.76,1.48),o[u]=e.between(0,en),a[u]=e.between(.52,1.06),l[u]=(e.rand()<.5?-1:1)*e.between(.16,.44),c[u]=u<19?0:.04+(u-19)/(i-19)*.74;this.bigSnowGeometry=new _e,this.bigSnowGeometry.setAttribute("position",new ue(s,3)),this.bigSnowGeometry.setAttribute("aSize",new ue(r,1)),this.bigSnowGeometry.setAttribute("aPhase",new ue(o,1)),this.bigSnowGeometry.setAttribute("aSpeed",new ue(a,1)),this.bigSnowGeometry.setAttribute("aSpin",new ue(l,1)),this.bigSnowGeometry.setAttribute("aThreshold",new ue(c,1));const h=t.palette[2],d=Math.max(1,h[0],h[1],h[2]);this.bigSnowUniforms={u_scatter:this.uniforms.u_scatter,u_time:{value:0},u_snowTime:this.uniforms.u_snowTime,u_windTime:this.uniforms.u_windTime,u_blizzard:this.uniforms.u_blizzard,u_pixelScale:{value:500},u_intro:{value:0},u_tint:{value:new R(h[0]/d,h[1]/d,h[2]/d)}},this.bigSnowMaterial=new Ue({glslVersion:qi,uniforms:this.bigSnowUniforms,vertexShader:gw,fragmentShader:_w,transparent:!0,depthWrite:!1,depthTest:!1,blending:nn}),this.bigSnowPoints=new ji(this.bigSnowGeometry,this.bigSnowMaterial),this.bigSnowPoints.frustumCulled=!1,this.group.add(this.points),this.group.add(this.starPoints),this.group.add(this.bigSnowPoints)}rebuild(t,e=1.14){const i=new el(2026),s=new el(8202026),r=[],o=[],a=[],l=[],c=[],h=[],d=[],u=[],f=T=>Math.max(1,Math.round(T*t)),p=(T,v,b,E,M)=>{if(E===4||E===5||E===12||E===15)return[T,v,b];const S=Math.atan2(b,T)+M.normal(0,.65)+v*.22,C=E===0||E===13||E===14?M.between(6.5,19.5):M.between(3.2,13.8),D=M.between(-.68,.78),I=4.6+Math.sin(D)*C*.68+M.normal(0,.45),k=Math.cos(D)*C;return[k*Math.cos(S),I,k*Math.sin(S)]},g=(T,v,b,E,M,S,C,D,I=0,k=i)=>{r.push(T,v,b);const[z,O,Y]=p(T,v,b,D,k);o.push(z,O,Y);let G,it,rt;if(D===4||D===5||D===12||D===15)G=T,it=v,rt=b;else if(k.rand()<.88){const Z=k.between(0,en),ct=Math.sin(Z),Dt=16*ct*ct*ct,X=13*Math.cos(Z)-5*Math.cos(2*Z)-2*Math.cos(3*Z)-Math.cos(4*Z),j=Math.pow(k.rand(),.34),mt=(1-Math.abs(ct)*.25)*4.8*Math.sqrt(Math.max(.02,1-j*j*.76)),st=k.between(-1,1)*mt,xt=.285;G=Dt*j*xt,it=5.2+(X*j+1.8)*xt,rt=st*xt}else{const Z=k.between(0,en),ct=k.between(4.8,8.6);G=Math.cos(Z)*ct,it=5.2+k.between(-3.4,3.4),rt=Math.sin(Z)*ct}a.push(G,it,rt),l.push(E,M,S),c.push(C),h.push(k.between(0,en)),d.push(D),u.push(I)},_=[2,2.7,3.5,4.4,5.4,6.5,7.7,9,10.4,11.9,13.5,15.3],m=_.map(T=>Math.pow(T,.8)),w=m.reduce((T,v)=>T+v,0),x=()=>{let T=i.rand()*w;for(let v=0;v<_.length;v++)if(T-=m[v],T<=0)return v;return _.length-1};for(let T=0;T<f(65e3);T++){const v=_[x()],b=i.between(0,en);let E=v+.075*Math.sin(3*b+v*.8)+.04*Math.sin(7*b-v)+i.normal(0,.1+v*.016);const M=_n((E-10.5)/6.5);E+=.1*Math.pow(Math.max(0,E-10),2);const S=i.pick([0,1,2],[.46,.34,.2]),C=i.between(.45,.95)*(1-M);g(E*Math.cos(b),i.normal(.02,.04),E*Math.sin(b),S,C,.25,i.between(.045,.095),0)}for(let T=0;T<f(48e3);T++){let v=Math.sqrt(i.between(4,275.56000000000006));const b=i.between(0,en),E=_n((v-10.5)/6.5);v+=.1*Math.pow(Math.max(0,v-10),2);const M=i.pick([0,1,3],[.44,.32,.24]),S=i.between(.25,.72)*(1-E);g(v*Math.cos(b),i.normal(.01,.05),v*Math.sin(b),M,S,.18,i.between(.044,.096),0)}for(let T=0;T<f(24e3);T++){const v=i.int(4);let b=i.between(2.5,16);const E=v*Math.PI/2+b*.33+i.normal(0,.1),M=i.between(.28,.8)*(1-_n((b-10.5)/6.5));b+=.1*Math.pow(Math.max(0,b-10),2);const S=v===1?1:0;g(b*Math.cos(E),i.normal(.04,.035),b*Math.sin(E),S,M,.2,i.between(.05,.102),0)}for(let T=0;T<f(4200);T++){let v=Math.sqrt(i.between(6.25,256));const b=i.between(0,en),E=1-_n((v-10.5)/6.5);v+=.1*Math.pow(Math.max(0,v-10),2);const M=i.pick([4,0,1],[.45,.29,.26]);g(v*Math.cos(b),i.between(.03,.12),v*Math.sin(b),M,1.15*E,.2,i.between(.094,.21),7)}for(let T=0;T<f(800);T++){const v=Math.abs(i.normal(.2,.11)),b=i.between(0,en);g(v*Math.cos(b),i.normal(.4,.18),v*Math.sin(b),0,i.between(.9,1.25),.1,i.between(.055,.11),7)}g(0,.35,0,0,.55,0,1.45,6),g(0,.39,0,0,1.05,.2,.52,6);for(let T=0;T<f(5e4);T++){const v=nl(i),[b,E,M]=Wn(v),S=Al(v),D=i.between(-1,1)*S,I=-.9*Td/(oa-Vs)*Math.pow(Math.max(.001,1-v),-.1),k=b+D*-.38+i.normal(0,.032*Math.sqrt(1-v)+.002),z=E+i.normal(0,.024),O=M+D*(1-I*.04)+i.normal(0,.025*Math.sqrt(1-v)+.002),Y=i.pick([1,0,2],[.56,.28,.16]),G=i.between(.48,.96)*(.45+.55*_n(v/.14));g(k*Math.cos(z),O,k*Math.sin(z),Y,G,.25,i.between(.045,.095),1)}for(let T=0;T<f(18e3);T++){const v=nl(i),[b,E,M]=Wn(v),S=Al(v),C=[-.75,-.28,.33,.78][i.int(4)]+i.normal(0,.11),D=b-C*S*.38+i.normal(0,.022*Math.sqrt(1-v)+.001),I=M+C*S+i.normal(0,.017*Math.sqrt(1-v)+.001),k=i.between(.85,1.15)*(.4+.6*_n(v/.12));g(D*Math.cos(E),I,D*Math.sin(E),2,k,.3,i.between(.048,.092),2)}for(let T=0;T<f(2e4);T++){const v=nl(i,0,.94),[b,E,M]=Wn(v),S=Math.pow(i.rand(),.6),C=(.28+.42*(1-v))*S,D=b+C*.2+i.normal(0,.12*Math.sqrt(1-v)),I=E+i.normal(0,.023),k=M-C+i.normal(0,.1*Math.sqrt(1-v)),z=i.pick([1,3,0],[.45,.4,.15]);g(D*Math.cos(I),k,D*Math.sin(I),z,i.between(.35,.85),.15,i.between(.042,.095),8)}for(let T=0;T<f(2e3);T++){const v=nl(i,.81,1),[b,E,M]=Wn(v,Math.PI),S=Al(v),C=M+i.between(-.5,.5)*S,D=b+i.normal(0,.014*Math.sqrt(1-v)),I=.85*_n((v-.81)/.075);g(D*Math.cos(E),C,D*Math.sin(E),0,I,.25,i.between(.048,.087),2)}for(let T=0;T<f(25e3);T++){const v=Math.pow(i.rand(),1.25)*.96,[b,,E]=Wn(v),M=i.between(0,en),S=b*Math.sqrt(i.between(.035,1)),C=i.pick([1,3,0],[.46,.38,.16]);g(S*Math.cos(M),E,S*Math.sin(M),C,i.between(.32,.82),.15,i.between(.04,.096),3)}for(let T=0;T<f(650);T++){const v=Math.pow(i.rand(),1.45)*.93,[b,,E]=Wn(v),M=i.between(0,en),S=b*Math.sqrt(i.between(.04,.96)),C=i.pick([2,4,1,0],[.33,.31,.28,.08]),D=i.rand()<.055?i.between(.34,.44):i.between(.16,.33);g(S*Math.cos(M),E,S*Math.sin(M),C,1.15,.2,D,11,i.between(.15,.8))}for(let T=0;T<f(160);T++){const v=Math.pow(i.rand(),1.25)*.92,[b,,E]=Wn(v),M=b*i.between(.45,1.03),S=i.between(0,en),C=i.pick([2,4,0]);g(M*Math.cos(S),E,M*Math.sin(S),C,1.35,.25,i.between(.33,.6),10,i.between(.2,1.3))}for(let T=0;T<f(140);T++){const v=i.between(3.5,15),b=i.between(0,en),E=i.pick([4,0,1],[.45,.3,.25]);g(v*Math.cos(b),i.between(.05,.18),v*Math.sin(b),E,1.2,.2,i.between(.24,.48),10,i.between(.2,1.2))}for(let T=0;T<f(14e3);T++){const v=i.pick([0,2,1],[.43,.32,.25]);g(i.between(-45,45),i.between(-7,33),i.between(-45,45),v,i.between(.45,1.15),.15,i.between(.09,.216),4)}for(let T=0;T<f(3200);T++){const v=i.pick([0,2,1],[.42,.32,.26]);g(i.between(-18,18),i.between(-4,27),i.between(-18,18),v,i.between(.68,1.25),.2,i.between(.1125,.275),5,i.between(.45,1.15))}for(let T=0;T<f(65);T++){const v=i.pick([0,2,1],[.42,.32,.26]);g(i.between(-16,16),i.between(-3,20),i.between(-10,12),v,.26,.15,i.between(.5,1.12),12,i.between(.35,.85))}for(let T=0;T<f(1e4);T++){let v=Math.sqrt(s.between(14.44,272.25));const b=s.between(0,en),E=s.between(.65,1.15)*(1-_n((v-10.5)/6.5));v+=.1*Math.pow(Math.max(0,v-10),2);const M=s.pick([4,2,1],[.44,.3,.26]);g(v*Math.cos(b),s.between(.025,.1),v*Math.sin(b),M,E,.2,s.between(.105,.22),13,0,s)}for(let T=0;T<f(4800);T++){const v=Math.sqrt(s.between(49,484)),b=s.between(0,en),E=-Math.log(Math.max(1e-7,s.rand()))+.08,M=(1-_n((v-10)/13))*Math.exp(-E*.13),S=s.pick([0,2,1],[.45,.3,.25]);g(v*Math.cos(b),E,v*Math.sin(b),S,M*s.between(.38,.82),.15,s.between(.085,.205),14,s.between(.2,.65),s)}const y=new el(12252026);for(let T=0;T<f(7600);T++){const v=y.pick([2,0,1],[.58,.24,.18]);g(y.between(-20,20),y.between(-4,27),y.between(-20,20),v,y.between(.82,1.45),.25,y.between(.125,.33),15,y.between(.65,1.48),y)}return this.particleCount=r.length/3+1,this.uniforms.u_densityNormalizer.value=Ko(Math.pow(.75/t,.55),.75,2.15),this.uniforms.u_sizeBoost.value=e,this.geometry.setAttribute("position",new Zt(r,3)),this.geometry.setAttribute("aScatterPos",new Zt(o,3)),this.geometry.setAttribute("aHeartPos",new Zt(a,3)),this.geometry.setAttribute("aColorSpec",new Zt(l,3)),this.geometry.setAttribute("aSize",new Zt(c,1)),this.geometry.setAttribute("aPhase",new Zt(h,1)),this.geometry.setAttribute("aKind",new Zt(d,1)),this.geometry.setAttribute("aSpeed",new Zt(u,1)),this.geometry.computeBoundingSphere(),this.particleCount}triggerPulse(t){this.uniforms.u_pulseOrigin.value.copy(t),this.uniforms.u_pulseAge.value=0,this.uniforms.u_pulseStrength.value=1}prepareCountdown(){var t;(t=this.uniforms.u_digits).value??(t.value=fw())}setTreeVisible(t){this.uniforms.u_treeVisible.value=t,this.starPoints.visible=t,this.starDepthPoints.visible=t}update(t,e,i,s,r=1,o=-1,a=0,l=0,c=0,h=e,d=0){this.uniforms.u_time.value=e,this.uniforms.u_snowTime.value=h,this.uniforms.u_windTime.value=d,this.uniforms.u_blizzard.value=c,this.uniforms.u_pixelScale.value=i,this.uniforms.u_scatter.value=s,this.uniforms.u_heart.value=l,this.uniforms.u_intro.value=r,this.uniforms.u_countdown.value=o,this.uniforms.u_countdownRestore.value=a,this.starUniforms.u_time.value=e,this.starUniforms.u_pixelScale.value=i,this.starUniforms.u_scatter.value=s,this.starUniforms.u_intro.value=r;const u=1-_n(l/.45);this.starUniforms.u_countdownVisibility.value=(1-_n(o/.58)*(1-_n(s))*(1-a))*u,this.bigSnowUniforms.u_time.value=e,this.bigSnowUniforms.u_pixelScale.value=i,this.bigSnowUniforms.u_intro.value=r,this.uniforms.u_pulseStrength.value>.001&&(this.uniforms.u_pulseAge.value+=t,this.uniforms.u_pulseAge.value>3.2&&(this.uniforms.u_pulseStrength.value=0))}setLerpedTheme(t,e,i,s){for(let a=0;a<5;a++)this.uniforms.u_palette.value[a].copy(t[a]);s&&this.uniforms.u_skyAtmo.value.copy(s),this.uniforms.u_starCore.value.copy(i),this.starUniforms.u_starBody.value.copy(e),this.starUniforms.u_starCore.value.copy(i);const r=t[2],o=Math.max(1,r.x,r.y,r.z);this.bigSnowUniforms.u_tint.value.set(r.x/o,r.y/o,r.z/o)}starBodyDepthAtNDC(t,e,i,s,r,o){const a=this.starUniforms,l=_n((a.u_intro.value-.7)/.22)*a.u_countdownVisibility.value;if(l<=.001)return 1/0;const c=this._starHitPoint.fromBufferAttribute(this.starGeometry.getAttribute("position"),0);c.y=Hs.lerp(c.y,Dg,_n(a.u_scatter.value)),t.updateMatrixWorld(),this.starPoints.localToWorld(c).applyMatrix4(t.matrixWorldInverse);const h=-c.z;if(h<t.near||h>t.far)return 1/0;c.applyMatrix4(t.projectionMatrix);const d=l*(1+.34*Math.sin(Math.PI*l)),u=Ko(a.u_pixelScale.value/520,1,2.6),f=Ko(1.62*Bl*a.u_pixelScale.value*d/Math.max(h,.1),2,Math.min(Ug*u,o)),p=Bl/(f*Uu),g=(e-c.x)*s*p,_=(i-c.y)*r*p;if(Math.abs(g)>1||Math.abs(_)>1)return 1/0;let m=!1;for(let w=0;w<Go.length;w++){const[x,y]=Go[w],[T,v]=Go[(w+1)%Go.length];y>_!=v>_&&g<x+(T-x)*(_-y)/(v-y)&&(m=!m)}return m?h:1/0}dispose(){var t;(t=this.uniforms.u_digits.value)==null||t.dispose(),this.geometry.dispose(),this.material.dispose(),this.starGeometry.dispose(),this.starMaterial.dispose(),this.starDepthPoints.material.dispose(),this.bigSnowGeometry.dispose(),this.bigSnowMaterial.dispose()}}const yw=`
uniform float u_time;

attribute float aEdge;
attribute float aProgress;

out float v_edge;
out float v_progress;
out float v_facing;

void main() {
  vec3 p = position;
  float a = u_time * 0.065;
  float c = cos(a);
  float s = sin(a);
  p.xz = mat2(c, -s, s, c) * p.xz;

  vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
  vec4 clip = projectionMatrix * mvPos;
  gl_Position = clip;

  vec4 axisClip = projectionMatrix * vec4(modelViewMatrix[3].xyz + modelViewMatrix[1].xyz * p.y, 1.0);
  v_facing = clamp((axisClip.w - clip.w) / max(length(p.xz), 0.05), -1.0, 1.0);
  v_edge = aEdge;
  v_progress = aProgress;
}
`,xw=`
uniform float u_time;
uniform float u_scatter;
uniform float u_intro;
uniform vec3 u_ribbonColor;

in float v_edge;
in float v_progress;
in float v_facing;

out vec4 fragColor;

void main() {
  float fadeScatter = 1.0 - smoothstep(0.0, 0.48, u_scatter);
  if (fadeScatter <= 0.001) discard;

  float ribbonFront = smoothstep(0.14, 0.78, u_intro);
  float reveal = 1.0 - smoothstep(ribbonFront - 0.06, ribbonFront + 0.01, v_progress);
  if (reveal <= 0.001) discard;

  float center = pow(max(0.0, 1.0 - abs(v_edge)), 0.80);
  float shimmer = 0.84 + 0.16 * sin(v_progress * 200.0 - u_time * 1.6);
  float envelope = smoothstep(0.0, 0.018, v_progress) * (1.0 - smoothstep(0.97, 1.0, v_progress));
  float depth = 0.48 + 0.52 * smoothstep(-0.65, 0.65, v_facing);

  float leadGlow = exp(-pow((v_progress - ribbonFront) * 18.0, 2.0)) * (1.0 - smoothstep(0.74, 0.86, u_intro));

  float c1 = fract(u_time * 0.155);
  float c2 = fract(u_time * 0.155 + 0.5);
  float d1 = v_progress - c1;
  if (d1 > 0.5) d1 -= 1.0; else if (d1 < -0.5) d1 += 1.0;
  float comet1 = exp(-pow(d1 * (d1 > 0.0 ? 34.0 : 11.5), 2.0));

  float d2 = v_progress - c2;
  if (d2 > 0.5) d2 -= 1.0; else if (d2 < -0.5) d2 += 1.0;
  float comet2 = exp(-pow(d2 * (d2 > 0.0 ? 34.0 : 11.5), 2.0)) * 0.72;

  float comet = (comet1 + comet2) * smoothstep(0.85, 1.0, u_intro) * fadeScatter * envelope;

  float intensity = 0.048 * center * shimmer * envelope * fadeScatter * reveal;
  vec3 col = u_ribbonColor * depth * intensity
           + u_ribbonColor * leadGlow * center * 0.18
           + (u_ribbonColor * 0.16 + vec3(0.08, 0.07, 0.05)) * comet * center * depth;

  fragColor = vec4(col, intensity + leadGlow * 0.08 + comet * center * 0.06);
}
`;class Sw{constructor(t){this.geometry=this._buildGeometry(),this.uniforms={u_time:{value:0},u_scatter:{value:0},u_intro:{value:0},u_ribbonColor:{value:new R(...t.ribbonColor)}},this.material=new Ue({glslVersion:qi,uniforms:this.uniforms,vertexShader:yw,fragmentShader:xw,transparent:!0,depthWrite:!1,depthTest:!1,side:Pn,blending:nn}),this.mesh=new Et(this.geometry,this.material),this.mesh.frustumCulled=!1}_buildGeometry(){const e=[],i=[],s=[],r=[];for(let a=0;a<2;a++){const l=e.length/3,c=a*Math.PI;for(let h=0;h<900;h++){const d=h/899,[u,f,p]=Wn(d,c),g=Al(d)*(a===0?1.05:.72),_=Math.cos(f),m=Math.sin(f);for(const w of[-1,1]){const x=u-w*g*.36,y=p+w*g;e.push(x*_,y,x*m),i.push(w),s.push(d)}}for(let h=0;h<899;h++){const d=l+h*2;r.push(d,d+1,d+2,d+1,d+3,d+2)}}const o=new _e;return o.setAttribute("position",new Zt(e,3)),o.setAttribute("aEdge",new Zt(i,1)),o.setAttribute("aProgress",new Zt(s,1)),o.setIndex(r),o}update(t,e,i,s=1){this.uniforms.u_time.value=t,this.uniforms.u_scatter.value=e,this.uniforms.u_intro.value=s,this.uniforms.u_ribbonColor.value.copy(i)}dispose(){this.geometry.dispose(),this.material.dispose()}}const Oi=600,Mw=`
uniform float u_pixelScale;

attribute vec3 aColor;
attribute float aSize;
attribute float aLife;

out vec3 v_color;
out float v_life;

void main() {
  v_color = aColor;
  v_life = aLife;
  if (aLife <= 0.001) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }
  vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
  vec4 clip = projectionMatrix * mvPos;
  gl_Position = clip;
  float sz = aSize * u_pixelScale / max(clip.w, 0.1);
  gl_PointSize = clamp(sz * (0.4 + 0.8 * sin(aLife * 3.14159)), 0.0, 42.0);
}
`,ww=`
in vec3 v_color;
in float v_life;

out vec4 fragColor;

void main() {
  if (v_life <= 0.001) discard;
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float rr = dot(p, p);
  if (rr > 1.0) discard;

  float rays = exp(-abs(p.x) * 20.0) * exp(-abs(p.y) * 2.5)
             + exp(-abs(p.y) * 20.0) * exp(-abs(p.x) * 2.5);
  float glow = 1.05 * exp(-rr * 18.0) + 0.24 * rays;
  float fade = pow(v_life, 0.75);

  fragColor = vec4(v_color * glow * fade, 1.0);
}
`;class bw{constructor(){this.positions=new Float32Array(Oi*3),this.velocities=new Float32Array(Oi*3),this.colors=new Float32Array(Oi*3),this.sizes=new Float32Array(Oi),this.ages=new Float32Array(Oi),this.maxAges=new Float32Array(Oi),this.lives=new Float32Array(Oi),this.cursor=0,this.geometry=new _e,this.geometry.setAttribute("position",new ue(this.positions,3)),this.geometry.setAttribute("aColor",new ue(this.colors,3)),this.geometry.setAttribute("aSize",new ue(this.sizes,1)),this.geometry.setAttribute("aLife",new ue(this.lives,1)),this.uniforms={u_pixelScale:{value:500}},this.material=new Ue({glslVersion:qi,uniforms:this.uniforms,vertexShader:Mw,fragmentShader:ww,transparent:!0,depthWrite:!1,depthTest:!1,blending:nn}),this.points=new ji(this.geometry,this.material),this.points.frustumCulled=!1}trigger(t,e){for(let s=0;s<90;s++){const r=this.cursor;this.cursor=(this.cursor+1)%Oi;const o=r*3;this.positions[o]=t.x+(Math.random()-.5)*.25,this.positions[o+1]=t.y+(Math.random()-.5)*.25,this.positions[o+2]=t.z+(Math.random()-.5)*.25;const a=Math.random()*Math.PI*2,l=Math.acos(2*Math.random()-1),c=1.6+Math.random()*4.2;this.velocities[o]=Math.sin(l)*Math.cos(a)*c,this.velocities[o+1]=Math.cos(l)*c*.85+.85,this.velocities[o+2]=Math.sin(l)*Math.sin(a)*c;const h=e[s%e.length];this.colors[o]=h[0],this.colors[o+1]=h[1],this.colors[o+2]=h[2],this.sizes[r]=.2+Math.random()*.34,this.ages[r]=0,this.maxAges[r]=.75+Math.random()*.85,this.lives[r]=1}this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.aColor.needsUpdate=!0,this.geometry.attributes.aSize.needsUpdate=!0,this.geometry.attributes.aLife.needsUpdate=!0}update(t,e){this.uniforms.u_pixelScale.value=e;let i=!1;for(let s=0;s<Oi;s++){if(this.lives[s]<=0)continue;i=!0,this.ages[s]+=t;const r=this.ages[s]/this.maxAges[s];if(r>=1){this.lives[s]=0;continue}this.lives[s]=1-r;const o=s*3,a=Math.exp(-t*2.1);this.velocities[o]*=a,this.velocities[o+1]=this.velocities[o+1]*a-.75*t,this.velocities[o+2]*=a,this.positions[o]+=this.velocities[o]*t,this.positions[o+1]+=this.velocities[o+1]*t,this.positions[o+2]+=this.velocities[o+2]*t}i&&(this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.aLife.needsUpdate=!0)}dispose(){this.geometry.dispose(),this.material.dispose()}}const Ew=`
out vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,Tw=`
uniform vec3 u_color;
uniform float u_opacity;
in vec2 vUv;
out vec4 fragColor;

void main() {
  float side = (vUv.y - 0.5) * 2.0;
  float along = clamp(vUv.x, 0.0, 1.0);
  float headGlow = exp(-pow((along - 0.94) * 18.0, 2.0)) * exp(-side * side * 5.0);
  float tail = pow(along, 2.3) * smoothstep(0.0, 0.12, along);
  float core = exp(-side * side * (10.5 - 5.5 * along));
  vec3 col = u_color * (tail * core * 0.72 + headGlow * 1.1)
           + vec3(1.0, 0.96, 0.90) * (headGlow * 1.45 + tail * core * 0.35 * pow(along, 4.0));
  fragColor = vec4(col * u_opacity, 1.0);
}
`;class Aw{constructor(t=3.5){this.positions=new Float32Array(12),this.geometry=new _e,this.posAttr=new ue(this.positions,3),this.posAttr.setUsage(K_),this.geometry.setAttribute("position",this.posAttr),this.geometry.setAttribute("uv",new ue(new Float32Array([0,0,0,1,1,0,1,1]),2)),this.geometry.setIndex([0,1,2,2,1,3]),this.uniforms={u_color:{value:new R(1,.9,.7)},u_opacity:{value:0}},this.material=new Ue({glslVersion:qi,uniforms:this.uniforms,vertexShader:Ew,fragmentShader:Tw,transparent:!0,depthWrite:!1,depthTest:!1,side:Pn,blending:nn}),this.mesh=new Et(this.geometry,this.material),this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.active=!1,this.cooldown=t,this.age=0,this.duration=1.4,this.speed=24,this.trailLength=16,this.halfWidth=.22,this.startPos=new R,this.dir=new R,this._head=new R,this._tail=new R,this._forwardXZ=new R,this._rightXZ=new R,this._viewDir=new R,this._side=new R}_spawn(t){this._forwardXZ.set(-t.position.x,0,-t.position.z),this._forwardXZ.lengthSq()<1e-4?this._forwardXZ.set(0,0,-1):this._forwardXZ.normalize(),this._rightXZ.set(-this._forwardXZ.z,0,this._forwardXZ.x);const e=26+Math.random()*11,i=Math.random()<.5?1:-1,s=i*(7+Math.random()*9),r=11.5+Math.random()*7.5;this.startPos.copy(this._forwardXZ).multiplyScalar(e).addScaledVector(this._rightXZ,s),this.startPos.y=r;const o=-i*(15+Math.random()*11),a=-(5+Math.random()*4.5),l=(Math.random()-.5)*6;this.dir.set(0,a,0).addScaledVector(this._rightXZ,o).addScaledVector(this._forwardXZ,l).normalize(),this.duration=1.2+Math.random()*.45,this.speed=21+Math.random()*9,this.trailLength=13+Math.random()*6,this.halfWidth=.18+Math.random()*.08,this.age=0,this.active=!0,this.mesh.visible=!0}update(t,e,i,s){if(i<.98){this.mesh.visible=!1;return}if(!this.active){if(this.cooldown-=t,this.cooldown>0)return;this._spawn(e)}this.age+=t;const r=this.age/this.duration;if(r>=1){this.active=!1,this.mesh.visible=!1,this.cooldown=6.5+Math.random()*5;return}const o=Math.min(1,r/.15),a=1-Math.max(0,Math.min(1,(r-.65)/.35)),l=o*o*a*a;s&&this.uniforms.u_color.value.copy(s),this.uniforms.u_opacity.value=l*.95;const c=this.speed*this.age;this._head.copy(this.startPos).addScaledVector(this.dir,c);const h=Math.min(this.trailLength,c*.85+.6);this._tail.copy(this._head).addScaledVector(this.dir,-h),this._viewDir.subVectors(e.position,this._head).normalize(),this._side.crossVectors(this.dir,this._viewDir),this._side.lengthSq()<1e-6?this._side.set(0,1,0):this._side.normalize(),this._side.multiplyScalar(this.halfWidth);const d=this.positions;d[0]=this._tail.x-this._side.x,d[1]=this._tail.y-this._side.y,d[2]=this._tail.z-this._side.z,d[3]=this._tail.x+this._side.x,d[4]=this._tail.y+this._side.y,d[5]=this._tail.z+this._side.z,d[6]=this._head.x-this._side.x,d[7]=this._head.y-this._side.y,d[8]=this._head.z-this._side.z,d[9]=this._head.x+this._side.x,d[10]=this._head.y+this._side.y,d[11]=this._head.z+this._side.z,this.posAttr.needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}}const Us=(n,t,e)=>Math.max(t,Math.min(e,n)),il=(n,t,e)=>{const i=Us((e-n)/(t-n),0,1);return i*i*(3-2*i)},Cw=2.399963229728653,Uo=Math.PI*2,Tr=1.2;class Pw{constructor(t){this.renderer=t,this.group=new Je,this.items=[],this.visible=!0,this.anyOpacityVisible=!1,this.themeAccent=new Ht("#f9dda0"),this._camDir=new R,this._targetPos=new R,this._lookDummy=new He,this._projVec=new R,this._worldPos=new R,this._camRight=new R,this._camUp=new R,this._raycaster=new Ed,this._pointer=new nt,this._localRay=new Kl,this._inverse=new me,this.photoRadius=.46,this.frameSize=1.24,this.sharedPhotoGeom=new Fl(this.photoRadius,64),this.sharedBackGeom=this.sharedPhotoGeom.clone();const e=this.sharedBackGeom.getAttribute("uv");for(let i=0;i<e.count;i++)e.setX(i,1-e.getX(i));this.sharedFrameGeom=new Fl(this.frameSize*.5,64),this.sharedFrameTex=this._createLuminousRingTexture(),this.sharedRimGeom=new Gi(.505,.505,.038,64,1,!0),this.sharedRimGeom.rotateX(Math.PI/2),this._sortList=[],this._layoutList=[]}hasVisiblePhotos(){return this.visible&&this.items.length>0}shouldRender(){return this.hasVisiblePhotos()&&this.anyOpacityVisible}setVisible(t){this.visible=!!t,this.visible||(this.anyOpacityVisible=!1,this.group.visible=!1)}setThemeAccent(t){this.themeAccent.set(t);const e=new Ht("#ffffff").lerp(this.themeAccent,.15);for(const i of this.items)i.frameMat.color.copy(e)}_createLuminousRingTexture(){var f,p,g;const s=this.photoRadius/this.frameSize*512-2,r=209,o=document.createElement("canvas");o.width=512,o.height=512;const a=o.getContext("2d",{colorSpace:"srgb"})||o.getContext("2d"),l=a.createRadialGradient(256,256,r-1,256,256,246);l.addColorStop(0,"rgba(255, 220, 151, 0.18)"),l.addColorStop(.45,"rgba(255, 210, 125, 0.06)"),l.addColorStop(1,"rgba(255, 190, 80, 0)"),a.fillStyle=l,a.beginPath(),a.arc(256,256,246,0,Uo),a.arc(256,256,r-1,0,Uo),a.fill("evenodd"),a.save(),a.beginPath(),a.arc(256,256,r,0,Math.PI*2),a.arc(256,256,s,0,Math.PI*2),a.clip("evenodd");const c=a.createLinearGradient(256-r,256-r,256+r,256+r);c.addColorStop(0,"#f8dfaf"),c.addColorStop(.24,"#d9a85b"),c.addColorStop(.5,"#8f642f"),c.addColorStop(.76,"#ebc587"),c.addColorStop(1,"#a27035"),a.fillStyle=c,a.fillRect(0,0,512,512);const h=(s+r)*.5,d=a.createRadialGradient(256,256,s,256,256,r);d.addColorStop(0,"rgba(255, 237, 194, 0.12)"),d.addColorStop(.58,"rgba(255, 242, 215, 0.31)"),d.addColorStop(1,"rgba(255, 232, 188, 0.10)"),a.strokeStyle=d,a.lineWidth=r-s,a.beginPath(),a.arc(256,256,h,0,Math.PI*2),a.stroke(),a.restore(),a.strokeStyle="rgba(255, 235, 190, 0.66)",a.lineWidth=2,a.beginPath(),a.arc(256,256,r-1.5,0,Math.PI*2),a.stroke(),a.strokeStyle="rgba(255, 229, 179, 0.45)",a.lineWidth=1.5,a.beginPath(),a.arc(256,256,s+2.5,0,Math.PI*2),a.stroke(),a.strokeStyle="rgba(255, 242, 213, 0.58)",a.lineWidth=3,a.lineCap="round",a.beginPath(),a.arc(256,256,r-5,-2.38,-1.72),a.stroke();const u=new pa(o);return u.colorSpace=Ke,u.generateMipmaps=!0,u.minFilter=Xi,u.magFilter=Qe,u.anisotropy=Math.min(8,((g=(p=(f=this.renderer)==null?void 0:f.capabilities)==null?void 0:p.getMaxAnisotropy)==null?void 0:g.call(p))||4),u}addPhoto({id:t,dataUrl:e}){var _,m,w;if(this.items.some(x=>x.id===t))return;const i=new Je;i.scale.setScalar(.001),i.visible=!1;const s=new ze;s.colorSpace=Ke,s.generateMipmaps=!0,s.minFilter=Xi,s.magFilter=Qe,s.anisotropy=Math.min(8,((w=(m=(_=this.renderer)==null?void 0:_.capabilities)==null?void 0:m.getMaxAnisotropy)==null?void 0:w.call(m))||4);const r=new Image;/^https?:\/\//i.test(e)&&(r.crossOrigin="anonymous"),r.onload=()=>{const x=Math.min(r.width,r.height),y=(r.width-x)*.5,T=(r.height-x)*.5,v=Math.min(768,Math.max(256,x)),b=document.createElement("canvas");b.width=v,b.height=v;const E=b.getContext("2d",{colorSpace:"srgb"})||b.getContext("2d");E?(E.drawImage(r,y,T,x,x,0,0,v,v),s.image=b):s.image=r,s.needsUpdate=!0},r.src=e;const o=new Xn({map:s,transparent:!0,opacity:1,toneMapped:!1,depthWrite:!1,depthTest:!0}),a=new Et(this.sharedPhotoGeom,o);a.position.z=.02;const l=new Je,c=new Xn({color:"#a47944",transparent:!0,toneMapped:!1,depthWrite:!1,depthTest:!0}),h=new Et(this.sharedRimGeom,c),d=new Et(this.sharedBackGeom,o);d.rotation.y=Math.PI,d.position.z=-a.position.z;const u=new Ht("#ffffff").lerp(this.themeAccent,.15),f=new Xn({map:this.sharedFrameTex,color:u,transparent:!0,opacity:0,toneMapped:!1,depthWrite:!1,depthTest:!0,side:Pn}),p=new Et(this.sharedFrameGeom,f);l.add(h,p,d,a),i.add(l),this.group.add(i);const g=(this.items.length*1.618+.37)%1;this.items.push({id:t,dataUrl:e,cardW:1.1,cardH:1.1,cardGroup:i,coin:l,rim:h,back:d,metal:c,frameMesh:p,photoMesh:a,photoMat:o,frameMat:f,tex:s,treeBase:new R,scatterBase:new R,targetPos:new R,screenPos:new nt,baseScreenPos:new nt,screenRadius:0,depth:0,phase:g*Math.PI*2,isFocused:!1,flipTime:Tr,flipStart:0,currentOpacity:0,sortDepth:0}),this._relayout()}removePhoto(t){const e=this.items.findIndex(s=>s.id===t);if(e===-1)return;const[i]=this.items.splice(e,1);this._disposeItem(i),this._relayout()}clear(){for(const t of this.items)this._disposeItem(t);this.items=[]}_disposeItem(t){this.group.remove(t.cardGroup),t.tex.dispose(),t.photoMat.dispose(),t.frameMat.dispose(),t.metal.dispose()}_relayout(){const t=this.items.length;if(t)for(let e=0;e<t;e++){const i=this.items[e],s=t===1?.44:.16+e/(t-1)*.62,[r,,o]=Wn(s),a=r*1.15+.18,l=e*Cw+.5;i.treeBase.set(a*Math.cos(l),o,a*Math.sin(l));const c=e/t*Math.PI*2+.4,h=6.8+e%3*1.5,d=2.2+e*.618%1*5;i.scatterBase.set(h*Math.cos(c),d,h*Math.sin(c))}}pickNearestToScreenPoint(t,e=0,i=0,s=null,r=1/0){if(!this.items.length)return null;let o=null,a=1/0;for(const l of this.items){if(this.items.length>1&&l.id===s||Number.isFinite(r)&&!l.cardGroup.visible||(l.cardGroup.getWorldPosition(this._worldPos),this._projVec.copy(this._worldPos).project(t),this._projVec.z<-1||this._projVec.z>1))continue;const c=Math.hypot(this._projVec.x-e,this._projVec.y-i);c<=r&&c<a&&(a=c,o=l.id)}return o||(Number.isFinite(r)?null:this.items[0].id)}focusFlipRemaining(t){const e=this.items.find(i=>i.id===t);return e?e.isFocused?Tr-e.flipTime:Tr:0}pickAtScreenPoint(t,e,i,s,r=0,o=1/0){if(!this.shouldRender()||Math.abs(e)>1||Math.abs(i)>1)return null;t.updateMatrixWorld(),this._raycaster.setFromCamera(this._pointer.set(e,i),t);const a=t.projectionMatrix.elements[5]*s*.5;let l=null,c=1/0,h=null,d=!1;for(const u of this.items){if(!u.cardGroup.visible||u.currentOpacity<.55)continue;u.photoMesh.updateWorldMatrix(!0,!1);const f=u.photoMesh.matrixWorld,p=-this._worldPos.setFromMatrixPosition(f).applyMatrix4(t.matrixWorldInverse).z;if(p<=t.near||p>=t.far)continue;const g=this._localRay.copy(this._raycaster.ray).applyMatrix4(this._inverse.copy(f).invert());if(Math.abs(g.direction.z)<1e-5)continue;const _=-g.origin.z/g.direction.z;if(_<=0)continue;g.at(_,this._worldPos);const m=Math.hypot(this._worldPos.x,this._worldPos.y);if(Number.isFinite(o)&&-this._worldPos.applyMatrix4(f).applyMatrix4(t.matrixWorldInverse).z>o)continue;const w=u.cardGroup.scale.x,x=_*w;m<=this.photoRadius&&x<c?(l=u.id,c=x):r&&m>this.photoRadius&&m<=this.photoRadius+r*p/(a*w)&&(d||(d=h!==null),h=u.id)}return l||(d?null:h)}_spaceCards(t,e,i,s){const r=this._layoutList;r.length=0;const o=t.aspect,a=o<.9;let l=1,c=a?1.22:1;for(const h of this.items){if(h.depth=-this._projVec.copy(h.targetPos).applyMatrix4(t.matrixWorldInverse).z,h.depth<=t.near)continue;const d=h.depth*s;if(this._projVec.copy(h.targetPos).project(t),h.screenPos.set(this._projVec.x*o,this._projVec.y),h.screenRadius=Math.min(.24,this.frameSize*.44*i/d),a){const u=h.screenRadius+.025;l=Math.min(l,(o-u)/Math.max(.01,Math.abs(h.screenPos.x))),c=Math.min(c,(.84-u)/Math.max(.01,Math.abs(h.screenPos.y)))}else if(Math.abs(h.screenPos.x)>o||Math.abs(h.screenPos.y)>1)continue;h.baseScreenPos.copy(h.screenPos),r.push(h)}for(const h of r)h.screenPos.x*=Math.max(0,l),h.screenPos.y*=c;for(let h=0;h<4;h++)for(let d=0;d<r.length;d++){const u=r[d];for(let f=d+1;f<r.length;f++){const p=r[f],g=p.screenPos.x-u.screenPos.x,_=p.screenPos.y-u.screenPos.y,m=u.screenRadius+p.screenRadius+.026,w=Math.hypot(g,_);if(w>=m)continue;const x=(m-w)*.5,y=w>1e-6?g/w*x:x,T=w>1e-6?_/w*x:0;u.screenPos.x=Us(u.screenPos.x-y,-o+u.screenRadius,o-u.screenRadius),u.screenPos.y=Us(u.screenPos.y-T,-1+u.screenRadius,1-u.screenRadius),p.screenPos.x=Us(p.screenPos.x+y,-o+p.screenRadius,o-p.screenRadius),p.screenPos.y=Us(p.screenPos.y+T,-1+p.screenRadius,1-p.screenRadius)}}this._camRight.setFromMatrixColumn(t.matrixWorld,0),this._camUp.setFromMatrixColumn(t.matrixWorld,1);for(const h of r){const d=h.depth*s*e;h.targetPos.addScaledVector(this._camRight,(h.screenPos.x-h.baseScreenPos.x)*d),h.targetPos.addScaledVector(this._camUp,(h.screenPos.y-h.baseScreenPos.y)*d)}}update(t,e,i,s,r,o,a,l=null){if(!this.hasVisiblePhotos())return;const c=il(.68,.96,a);if(c<=.001){this.group.visible=!1;return}this.group.visible=!0;const h=il(0,1,o),d=il(.18,.72,o),u=e*.065,f=Math.cos(u),p=Math.sin(u),g=e*.025,_=Math.cos(g),m=Math.sin(g);i.updateMatrixWorld(),i.getWorldDirection(this._camDir);const w=i.fov*Math.PI/180,x=Math.tan(w*.5);let y=0;this._sortList.length=0;const T=(.05+1.15*d)*c*Math.min(1,.8+i.aspect*.2)*Us(Math.sqrt(14/this.items.length),.76,1);for(const v of this.items){const b=v.treeBase.x*f-v.treeBase.z*p,E=v.treeBase.x*p+v.treeBase.z*f,M=e*.65+v.phase,S=v.scatterBase.x*_-v.scatterBase.z*m+Math.cos(M*.73)*.18,C=v.scatterBase.x*m+v.scatterBase.z*_,D=v.scatterBase.y+Math.sin(M)*.2;v.targetPos.set(b+(S-b)*h,v.treeBase.y+(D-v.treeBase.y)*h,E+(C-E)*h)}d>.01&&this._spaceCards(i,h,T,x);for(const v of this.items){const b=s==="FOCUS"&&v.id===r,E=s==="SCATTER"&&v.id===l,M=b?1:T,S=b?1:(s==="FOCUS"?.16:1)*d*c,C=this._targetPos.copy(v.targetPos);if(b){const O=v.cardW*.5/(.59*x*Math.max(.55,i.aspect)),Y=v.cardH*.5/(.51*x),G=Us(Math.max(O,Y),1.65,5.8);C.copy(i.position).addScaledVector(this._camDir,G),v.isFocused||(v.flipTime=0,v.flipStart=v.coin.rotation.y%Uo)}if(v.isFocused=b,v.flipTime<Tr){v.flipTime=Math.min(Tr,v.flipTime+t);const O=v.flipTime/Tr,Y=(2+Math.ceil(v.flipStart/Uo))*Uo;v.coin.rotation.y=Hs.lerp(v.flipStart,Y,il(0,1,O)),v.coin.rotation.z=.12*Math.sin(Math.PI*O)}this._lookDummy.position.copy(C),this._lookDummy.lookAt(i.position),b||this._lookDummy.rotateZ(.037*Math.sin(e*.65+v.phase));const D=1-Math.exp(-t*(b?6.2:5.5));v.cardGroup.position.lerp(C,D),v.cardGroup.quaternion.slerp(this._lookDummy.quaternion,D);const I=v.cardGroup.scale.x,k=I+(M-I)*D;v.cardGroup.scale.setScalar(k),v.currentOpacity+=(S-v.currentOpacity)*(1-Math.exp(-t*8)),S===0&&v.currentOpacity<.004&&(v.currentOpacity=0);const z=v.currentOpacity>.004;v.cardGroup.visible=z,z&&(v.photoMat.opacity=v.currentOpacity,v.metal.opacity=v.currentOpacity,v.frameMat.opacity+=(v.currentOpacity*(E?1:.88)-v.frameMat.opacity)*(1-Math.exp(-t*12)),v.sortDepth=b?-1:-this._projVec.copy(v.cardGroup.position).applyMatrix4(i.matrixWorldInverse).z,this._sortList.push(v),y=Math.max(y,v.currentOpacity))}if(this._sortList.length>0){this._sortList.sort((v,b)=>b.sortDepth-v.sortDepth);for(let v=0;v<this._sortList.length;v++){const b=this._sortList[v],E=v*4;b.rim.renderOrder=E,b.frameMesh.renderOrder=E+1,b.back.renderOrder=E+2,b.photoMesh.renderOrder=E+3}}this.anyOpacityVisible=y>.004,this.group.visible=this.anyOpacityVisible}dispose(){this.clear(),this.sharedPhotoGeom.dispose(),this.sharedBackGeom.dispose(),this.sharedFrameGeom.dispose(),this.sharedFrameTex.dispose(),this.sharedRimGeom.dispose()}}const rh=(n,t,e)=>Math.max(t,Math.min(e,n)),Ns=Math.PI*2,Rw=14;function Cl(n,t=.305,e=5.05){const i=Math.sin(n),s=-16*i*i*i,r=13*Math.cos(n)-5*Math.cos(2*n)-2*Math.cos(3*n)-Math.cos(4*n);return new R(s*t,e+(r+1.6)*t,0)}function Lw(n,t=.305,e=5.15){const s=[],r=[0];for(let c=0;c<=720;c++){const h=Cl(c/720*Ns,t,e);s.push(h),c>0&&r.push(r[c-1]+h.distanceTo(s[c-1]))}const o=r[720],a=[],l=.5/Math.max(1,n);for(let c=0;c<n;c++){const h=(c/n+l)%1*o;let d=0,u=720;for(;d+1<u;){const g=d+u>>1;r[g]<=h?d=g:u=g}const f=Math.max(1e-6,r[u]-r[d]),p=(h-r[d])/f;a.push(s[d].clone().lerp(s[u],p))}return a}function Iw(){const n=document.createElement("canvas");n.width=128,n.height=128;const t=n.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255, 255, 255, 1)"),e.addColorStop(.26,"rgba(255, 182, 228, 0.85)"),e.addColorStop(.62,"rgba(236, 72, 153, 0.25)"),e.addColorStop(1,"rgba(168, 85, 247, 0)"),t.fillStyle=e,t.fillRect(0,0,128,128);const i=new pa(n);return i.needsUpdate=!0,i}function Dw(n,t){var w,x;const s=document.createElement("canvas");s.width=512,s.height=620;const r=s.getContext("2d"),o=r.createLinearGradient(0,0,512,620);o.addColorStop(0,"#fffdf9"),o.addColorStop(.6,"#faf4ea"),o.addColorStop(1,"#f2e8d9"),r.fillStyle=o,r.beginPath(),r.roundRect?r.roundRect(8,8,496,604,22):r.rect(8,8,496,604),r.fill(),r.strokeStyle="rgba(214, 180, 138, 0.55)",r.lineWidth=3,r.stroke();const a=38,l=38,c=436,h=436,d=r.createLinearGradient(a,l,a+c,l+h);d.addColorStop(0,"#2a123d"),d.addColorStop(.52,"#3d1952"),d.addColorStop(1,"#1c1030"),r.fillStyle=d,r.fillRect(a,l,c,h);const u=r.createRadialGradient(a+c*.5,l+h*.44,10,a+c*.5,l+h*.44,c*.55);u.addColorStop(0,"rgba(244, 114, 182, 0.30)"),u.addColorStop(.6,"rgba(192, 132, 252, 0.12)"),u.addColorStop(1,"rgba(0, 0, 0, 0)"),r.fillStyle=u,r.fillRect(a,l,c,h),r.save(),r.setLineDash([10,8]),r.strokeStyle="rgba(249, 216, 156, 0.48)",r.lineWidth=2.5,r.strokeRect(a+24,l+24,c-48,h-48),r.restore();const f=a+c*.5,p=l+h*.43;r.save(),r.strokeStyle="rgba(253, 230, 178, 0.86)",r.lineWidth=3.2,r.beginPath(),r.roundRect?r.roundRect(f-46,p-30,92,64,12):r.rect(f-46,p-30,92,64),r.stroke(),r.beginPath(),r.moveTo(f-20,p-30),r.lineTo(f-12,p-42),r.lineTo(f+12,p-42),r.lineTo(f+20,p-30),r.stroke(),r.beginPath(),r.arc(f,p+2,18,0,Ns),r.stroke(),r.fillStyle="rgba(249, 168, 212, 0.9)",r.beginPath(),r.arc(f+28,p-16,4.5,0,Ns),r.fill(),r.restore(),r.fillStyle="rgba(253, 238, 215, 0.92)",r.font='24px "KaiTi", "STKaiti", "Kaiti SC", serif',r.textAlign="center",r.fillText("点击放入冬日照片 / 实况",f,p+78),r.fillStyle="rgba(233, 213, 255, 0.66)",r.font='18px "KaiTi", "STKaiti", "Kaiti SC", serif',r.fillText("支持静态图 · Live实况 · 视频",f,p+108);const g=String(n+1).padStart(2,"0"),_=["初雪的约定","冬夜星河","眉眼盈盈","岁岁相依","浪漫序章","专属心动","温暖相伴","星愿成真","白雪与你","圣诞快乐","一颦一笑","年年此冬","星光落满肩","长久常想念"];r.fillStyle="#5c3d36",r.font='27px "KaiTi", "STKaiti", "Kaiti SC", serif',r.textAlign="left",r.fillText(`✦ ${_[n%_.length]}`,44,564),r.fillStyle="#a47551",r.font="italic 22px Georgia, serif",r.textAlign="right",r.fillText(`#${g}`,468,564);const m=new pa(s);return m.colorSpace=Ke,m.anisotropy=Math.min(8,((x=(w=t==null?void 0:t.capabilities)==null?void 0:w.getMaxAnisotropy)==null?void 0:x.call(w))||4),m.needsUpdate=!0,m}function Kp(n,t,e,i,s,r){var u,f;const l=document.createElement("canvas");l.width=512,l.height=620;const c=l.getContext("2d"),h=p=>{c.clearRect(0,0,512,620);const g=c.createLinearGradient(0,0,512,620);g.addColorStop(0,"#fffefb"),g.addColorStop(1,"#f4eadb"),c.fillStyle=g,c.roundRect?(c.beginPath(),c.roundRect(8,8,496,604,22),c.fill()):c.fillRect(8,8,496,604);const _=34,m=34,w=444,x=444;if(c.fillStyle="#180d26",c.fillRect(_,m,w,x),p&&p.width&&p.height){const T=Math.min(p.width,p.height),v=(p.width-T)*.5,b=(p.height-T)*.5;c.drawImage(p,v,b,T,T,_,m,w,x)}i&&(c.fillStyle="rgba(18, 9, 32, 0.72)",c.roundRect?(c.beginPath(),c.roundRect(_+14,m+14,92,32,16),c.fill()):c.fillRect(_+14,m+14,92,32),c.fillStyle="#fde68a",c.font="bold 17px system-ui, sans-serif",c.textAlign="left",c.fillText("● LIVE",_+28,m+36));const y=(t||`冬日回忆 #${e+1}`).slice(0,14);c.fillStyle="#4a2e2b",c.font='26px "KaiTi", "STKaiti", "Kaiti SC", serif',c.textAlign="left",c.fillText(y,40,566),c.fillStyle="#9c6f4e",c.font="italic 20px Georgia, serif",c.textAlign="right",c.fillText("12.25",472,566)};h(null);const d=new pa(l);if(d.colorSpace=Ke,d.anisotropy=Math.min(8,((f=(u=s==null?void 0:s.capabilities)==null?void 0:u.getMaxAnisotropy)==null?void 0:f.call(u))||4),d.needsUpdate=!0,n){const p=new Image;/^https?:\/\//i.test(n)&&(p.crossOrigin="anonymous"),p.onload=()=>{h(p),d.needsUpdate=!0},p.src=n}return d}class Uw{constructor(t){this.renderer=t,this.group=new Je,this.group.visible=!1,this.active=!1,this.morph=0,this.hoveredSlotIdx=-1,this.cards=[],this.mediaSignature="",this._haloTex=Iw(),this._cardGeom=new Si(1.32,1.6),this._videoInsetGeom=new Si(1.32*.865,1.32*.865),this._goldBorderGeom=new Si(1.42,1.7),this._raycaster=new Ed,this._ndc=new nt,this._tmpVec=new R,this._lookDummy=new He,this._buildNeonHeartOutline(),this._buildCenterStar(),this.syncMedia([])}_buildNeonHeartOutline(){this.neonGroup=new Je;const t=[],e=160;for(let d=0;d<=e;d++){const u=d/e*Ns,f=Cl(u,.308,5.05);f.z=.14-Math.sin(u*2)*.14,t.push(f)}const i=new mi(t,!0),s=new ni(i,180,.042,10,!0);this.coreMat=new Xn({color:new Ht("#ff8ad4"),transparent:!0,opacity:0,blending:nn,depthWrite:!1,toneMapped:!1}),this.neonCore=new Et(s,this.coreMat);const r=[];for(let d=0;d<=e;d++){const u=d/e*Ns,f=Cl(u,.326,5.05);f.z=.22-Math.sin(u*2)*.14,r.push(f)}const o=new mi(r,!0),a=new ni(o,160,.088,10,!0);this.outerMat=new Xn({color:new Ht("#d946ef"),transparent:!0,opacity:0,blending:nn,depthWrite:!1,toneMapped:!1}),this.neonOuter=new Et(a,this.outerMat);const l=96,c=new Float32Array(l*3);for(let d=0;d<l;d++){const u=d/l*Ns,f=Cl(u,.316+(d%3-1)*.014,5.15);c[d*3]=f.x,c[d*3+1]=f.y,c[d*3+2]=Math.sin(d*2.1)*.32}const h=new _e;h.setAttribute("position",new ue(c,3)),this.sparkMat=new yd({size:.42,map:this._haloTex,color:new Ht("#ffd6f5"),transparent:!0,opacity:0,blending:nn,depthWrite:!1,toneMapped:!1}),this.neonSparks=new ji(h,this.sparkMat),this.neonGroup.add(this.neonOuter,this.neonCore,this.neonSparks),this.group.add(this.neonGroup)}_buildCenterStar(){this.centerStarGroup=new Je,this.centerStarGroup.position.set(0,5.15,-.15);const t=new bd,e=5;for(let r=0;r<e*2;r++){const o=r%2===0?.56:.23,a=r/(e*2)*Ns-Math.PI/2,l=Math.cos(a)*o,c=Math.sin(a)*o;r===0?t.moveTo(l,c):t.lineTo(l,c)}t.closePath();const i=new Ql(t,{depth:.12,bevelEnabled:!0,bevelThickness:.04,bevelSize:.03,bevelSegments:2});i.center(),this.centerStarMat=new Xn({color:new Ht("#fff0c2"),transparent:!0,opacity:0,toneMapped:!1}),this.centerStarMesh=new Et(i,this.centerStarMat),this.centerHaloMat=new Ul({map:this._haloTex,color:new Ht("#ff9ee6"),transparent:!0,opacity:0,blending:nn,depthWrite:!1,toneMapped:!1});const s=new Pu(this.centerHaloMat);s.scale.set(3.2,3.2,1),this.centerStarGroup.add(s,this.centerStarMesh),this.group.add(this.centerStarGroup)}syncMedia(t=[]){var c,h,d;const e=t.map(u=>`${u.id}:${u.kind}:${u.src}`).join("|");if(e===this.mediaSignature&&this.cards.length>0)return;this.mediaSignature=e,this._clearCards();const i=Math.max(Rw,t.length),s=i>16?.322:.305,r=Lw(i,s,5.05),o=rh(Math.sqrt(14/i),.68,1),a=[1.08,.92,1.04,.95,1.12,.9,1.02],l=[-.11,.09,-.07,.12,-.08,.07,-.1];for(let u=0;u<i;u++){const f=t[u]||null,p=!f,g=new Je,_=.14+u/Math.max(1,i-1)*.68,[m,,w]=Wn(_),x=u*2.39996+.3,y=new R(m*Math.cos(x),w,m*Math.sin(x)),T=r[u].clone();T.z=(u%3-1)*.28+Math.sin(u*1.7)*.12;let v,b=null,E=null,M=null,S=null;p?v=Dw(u,this.renderer):f.kind==="video"?(v=Kp(null,f.label,u,!0,this.renderer),b=document.createElement("video"),b.src=f.src,b.muted=!0,b.defaultMuted=!0,b.loop=!0,b.playsInline=!0,b.autoplay=!0,b.setAttribute("muted",""),b.setAttribute("playsinline","true"),b.setAttribute("webkit-playsinline","true"),b.setAttribute("x5-playsinline","true"),b.setAttribute("x5-video-player-type","h5-page"),b.setAttribute("t7-video-player-type","inline"),this.active&&((d=(c=b.play)==null?void 0:(h=c.call(b)).catch)==null||d.call(h,()=>{})),E=new CM(b),E.colorSpace=Ke,E.minFilter=Qe,E.magFilter=Qe,S=new Xn({map:E,transparent:!0,opacity:0,toneMapped:!1}),M=new Et(this._videoInsetGeom,S),M.position.set(0,.132,.012)):v=Kp(f.src,f.label,u,!!f.isLive,this.renderer);const C=new Xn({map:v,transparent:!0,opacity:0,side:Pn,toneMapped:!1}),D=new Et(this._cardGeom,C),I=new Xn({color:new Ht("#ffd875"),transparent:!0,opacity:0,blending:nn,depthWrite:!1,toneMapped:!1}),k=new Et(this._goldBorderGeom,I);k.position.z=-.01,g.add(k,D),M&&g.add(M),g.position.copy(y),g.scale.setScalar(.001),this.group.add(g),this.cards.push({slotIndex:u,isBlank:p,mediaIndex:p?-1:u,mediaId:(f==null?void 0:f.id)||null,holder:g,cardMesh:D,cardMat:C,borderMat:I,baseTex:v,videoEl:b,videoTex:E,videoMat:S,originPos:y,wallPos:T,baseScale:o*a[u%a.length],tiltZ:l[u%l.length],phase:u*.85,hoverBoost:0})}}_clearCards(){var t,e,i,s,r,o,a,l,c,h,d,u;for(const f of this.cards){if(this.group.remove(f.holder),(e=(t=f.baseTex)==null?void 0:t.dispose)==null||e.call(t),(s=(i=f.cardMat)==null?void 0:i.dispose)==null||s.call(i),(o=(r=f.borderMat)==null?void 0:r.dispose)==null||o.call(r),f.videoEl)try{(l=(a=f.videoEl).pause)==null||l.call(a),f.videoEl.removeAttribute("src")}catch{}(h=(c=f.videoTex)==null?void 0:c.dispose)==null||h.call(c),(u=(d=f.videoMat)==null?void 0:d.dispose)==null||u.call(d)}this.cards=[]}setActive(t){var i,s,r,o,a,l;const e=!!t;if(this.active===e)return this.active;if(this.active=e,this.active){this.group.visible=!0;for(const c of this.cards)c.videoEl&&((o=(s=(i=c.videoEl).play)==null?void 0:(r=s.call(i)).catch)==null||o.call(r,()=>{}))}else{this.hoveredSlotIdx=-1;for(const c of this.cards)c.videoEl&&((l=(a=c.videoEl).pause)==null||l.call(a))}return this.active}setHoveredSlot(t){this.hoveredSlotIdx=typeof t=="number"?t:-1}pickAtNDC(t,e,i){if(!this.active||this.morph<.35)return null;t.updateMatrixWorld(),this._raycaster.setFromCamera(this._ndc.set(e,i),t);const s=this.cards.map(l=>l.cardMesh),r=this._raycaster.intersectObjects(s,!1);if(r.length>0){const l=r[0].object,c=this.cards.find(h=>h.cardMesh===l);if(c)return{slotIndex:c.slotIndex,isBlank:c.isBlank,mediaIndex:c.mediaIndex}}let o=null,a=.12;for(const l of this.cards){if(l.holder.getWorldPosition(this._tmpVec),this._tmpVec.project(t),this._tmpVec.z<-1||this._tmpVec.z>1)continue;const c=Math.hypot(this._tmpVec.x-e,this._tmpVec.y-i);c<a&&(a=c,o=l)}return o?{slotIndex:o.slotIndex,isBlank:o.isBlank,mediaIndex:o.mediaIndex}:null}shouldRender(){return this.group.visible&&this.morph>.004}update(t,e,i){const s=this.active?1:0,r=s>this.morph?3.2:4;if(this.morph+=(s-this.morph)*(1-Math.exp(-t*r)),!this.active&&this.morph<.004){this.morph=0,this.group.visible=!1;return}this.group.visible=!0;const o=1-Math.pow(1-rh(this.morph,0,1),3),a=Math.sin(e*.42)*.11*o,l=Math.sin(e*.85)*.12*o,c=1+Math.sin(e*1.05)*.018*o;this.neonGroup.rotation.y=a,this.neonGroup.position.y=l,this.neonGroup.scale.setScalar(c);const h=.86+.14*Math.sin(e*2.1);this.coreMat.opacity=o*.92*h,this.outerMat.opacity=o*.42*h,this.sparkMat.opacity=o*.85,this.centerStarGroup.position.y=5.25+l+Math.sin(e*1.5)*.06,this.centerStarMesh.rotation.z=e*.45,this.centerStarMesh.rotation.y=Math.sin(e*.9)*.35,this.centerStarMat.opacity=o*.96,this.centerHaloMat.opacity=o*(.72+.18*Math.sin(e*2.6)),i.updateMatrixWorld();for(const d of this.cards){const f=this.active&&d.slotIndex===this.hoveredSlotIdx?1:0;d.hoverBoost+=(f-d.hoverBoost)*(1-Math.exp(-t*10)),this._tmpVec.copy(d.wallPos);const p=Math.cos(a),g=Math.sin(a),_=this._tmpVec.x*p+this._tmpVec.z*g,m=-this._tmpVec.x*g+this._tmpVec.z*p;this._tmpVec.set(_*c,this._tmpVec.y+l+Math.sin(e*1.1+d.phase)*.07,m*c-d.hoverBoost*.68),d.holder.position.lerpVectors(d.originPos,this._tmpVec,o),this._lookDummy.position.copy(d.holder.position),this._lookDummy.lookAt(i.position),this._lookDummy.rotateZ(d.tiltZ*(1-d.hoverBoost*.65)+Math.sin(e*.8+d.phase)*.025),d.holder.quaternion.slerp(this._lookDummy.quaternion,1-Math.exp(-t*9));const w=d.baseScale*(.15+.85*o)*(1+d.hoverBoost*.22);d.holder.scale.setScalar(Math.max(.001,w));const x=rh(o*1.05,0,1);d.cardMat.opacity=x,d.videoMat&&(d.videoMat.opacity=x),d.borderMat.opacity=x*d.hoverBoost*.92}}dispose(){this._clearCards(),this._cardGeom.dispose(),this._videoInsetGeom.dispose(),this._goldBorderGeom.dispose(),this._haloTex.dispose(),this.neonCore.geometry.dispose(),this.coreMat.dispose(),this.neonOuter.geometry.dispose(),this.outerMat.dispose(),this.neonSparks.geometry.dispose(),this.sparkMat.dispose(),this.centerStarMesh.geometry.dispose(),this.centerStarMat.dispose(),this.centerHaloMat.dispose()}}const Ad=8,kg=36,kw=2*Ad*Math.tan(Hs.degToRad(kg/2)),ku=4.55,Or=.64,Fw=1,Fg=1.2,Fu=228,sl=6,Bw=[.5,.5,.9,.82],Nw={2:[[.46,.285,.84,.39],[.54,.715,.84,.39]],3:[[.49,.5,.84,.265],[.46,.2,.84,.265],[.54,.79,.84,.265]]},Ow={2:[[.25,.5,.44,.8],[.75,.5,.44,.8]],3:[[.5,.5,.32,.78],[.165,.47,.3,.78],[.835,.53,.3,.78]]},zw=[.5,.5,.92,.9],Hw={2:[[.49,.265,.9,.43],[.51,.735,.9,.43]],3:[[.5,.5,.9,.288],[.49,.182,.9,.288],[.51,.818,.9,.288]]},Gw={2:[[.25,.5,.453,.89],[.75,.5,.453,.89]],3:[[.5,.5,.32,.89],[.164,.5,.302,.89],[.836,.5,.302,.89]]},Vw=[[],[1],[2],[1,2],[1,2,1],[2,1,2]];function Ww(n,t,e,i,s=1,r=!1){const c=n/t<Fg?r?Hw:Nw:r?Gw:Ow,h=r?zw:Bw,[d,u,f,p]=s===1?h:c[s][i],g=Math.min(n*f,t*p*e);return{x:n*d,y:t*u,width:g,height:g/e}}function Xw(n,t,e){const i=[],s=[],r=[];for(let o=0;o<e;o++)for(let a=0;a<t;a++){const l=(o*t+a)*4,c=n[l+3]/255;if(c<.08)continue;const h=(a+.5)/t-.5,d=.5-(o+.5)/e,u=Math.sin((l+1)*12.9898)*43758.5453;i.push(h,d,u-Math.floor(u)),s.push(n[l]/255,n[l+1]/255,n[l+2]/255),r.push(c)}return{positions:new Float32Array(i),colors:new Float32Array(s),opacity:new Float32Array(r),aspect:t/e,width:t,height:e}}async function qw(n){const t=new Image;/^https?:\/\//i.test(n)&&(t.crossOrigin="anonymous"),t.src=n,await t.decode();const e=t.naturalWidth,i=t.naturalHeight,s=Math.min(310/Math.max(e,i),Math.sqrt(38e3/(e*i))),r=document.createElement("canvas");r.width=Math.max(1,Math.round(e*s)),r.height=Math.max(1,Math.round(i*s));const o=r.getContext("2d",{willReadFrequently:!0});o.drawImage(t,0,0,r.width,r.height);const{data:a}=o.getImageData(0,0,r.width,r.height),l=Xw(a,r.width,r.height);return l.aspect=e/i,l.source=t,l}const Yw=`
uniform float u_age;
uniform float u_size;
uniform float u_motion;
uniform float u_detail;
uniform vec2 u_extent;
attribute vec3 aColor;
attribute float aOpacity;
varying vec3 v_color;
varying float v_alpha;

void main() {
  float seed = position.z;
  float form = smoothstep(${Or}, 1.72, u_age);
  float release = smoothstep(3.20 + seed * 0.22, ${ku}, u_age);
  float burst = sin(form * 3.14159265);
  vec2 uv = position.xy;
  vec2 direction = normalize(uv + vec2(0.001));
  vec2 tremble = vec2(sin(seed * 73.0 + u_age * 3.0), cos(seed * 47.0 + u_age * 2.4));
  vec2 spread = uv * (mix(0.14, 1.0, form) + (0.28 * burst + 0.11 * release) * u_motion);
  spread += (direction * (seed - 0.35) * 0.12 * burst
    + tremble * (mix(0.003, 0.00045, u_detail) + 0.014 * release)) * u_motion;
  spread.y -= 0.06 * release * u_motion;
  float luma = dot(aColor, vec3(0.2126, 0.7152, 0.0722));
  float relief = (0.17 * luma + 0.045 * (seed - 0.5)) * mix(1.0, 0.10, u_detail)
    + 0.16 * burst * (seed - 0.5);
  vec3 p = vec3(spread * u_extent, relief * min(u_extent.x, u_extent.y));
  float turn = 0.15 * sin(u_age * 1.2) * u_motion * (1.0 - u_detail);
  p.xz = mat2(cos(turn), -sin(turn), sin(turn), cos(turn)) * p.xz;
  vec4 view = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * view;
  gl_PointSize = clamp(u_size * (${Ad}.0 / -view.z) * (0.81 + 0.33 * seed), 1.0, 5.0);
  vec2 edgeUv = abs(uv);
  float edge = max(edgeUv.x, edgeUv.y) + 0.10 * min(edgeUv.x, edgeUv.y);
  v_alpha = aOpacity * smoothstep(${Or}, 1.24, u_age) * (1.0 - release) * mix(1.0, 0.52, u_detail);
  v_alpha *= 1.0 - smoothstep(0.37, 0.51, edge + 0.045 * (seed - 0.5));
  vec3 litColor = clamp(aColor * (1.08 + 0.12 * seed) + vec3(0.035), 0.0, 1.0);
  v_color = mix(litColor, aColor, u_detail);
}
`,jw=`
uniform float u_age;
uniform float u_sparkSize;
uniform float u_motion;
uniform vec2 u_extent;
uniform vec2 u_sparkExtent;
uniform vec3 u_accent;
varying vec3 v_color;
varying float v_alpha;

void main() {
  float i = position.x;
  float tail = position.y;
  float seed = fract(sin(i * 17.483 + 0.5) * 47531.33);
  float cooling = fract(sin(i * 41.231 + 2.17) * 46271.71);
  float angle = i * 2.399963;
  float size = 1.0;
  vec3 p;
  if (u_age < ${Or}) {
    float trail = max(0.0, u_age - i * 0.013);
    float t = clamp(trail / ${Or}, 0.0, 1.0);
    p = vec3((1.0 - t) * 0.11 + sin(t * 5.0) * 0.024 * (1.0 - t),
      mix(-0.57, 0.0, 1.0 - pow(1.0 - t, 1.45)), (seed - 0.5) * 0.1);
    p.xy *= u_extent;
    v_alpha = (1.0 - i / 25.0) * step(i, 24.0) * step(tail, 0.0) * smoothstep(0.0, 0.08, trail);
    size = 2.0 - min(i, 25.0) * 0.032;
  } else {
    // 尾迹沿同一条飞行轨迹错时采样。火星受阻减速，随后略向下坠。
    float t = u_age - ${Or} - seed * 0.075 - tail * (0.22 + 0.15 * cooling);
    float flight = max(0.0, t);
    float radius = (1.0 - exp(-2.9 * flight)) * (0.57 + 0.39 * seed) * mix(0.70, 1.0, u_motion);
    float z = 1.0 - 2.0 * (i + 0.5) / ${Fu}.0;
    float planar = sqrt(max(0.0, 1.0 - z * z));
    p = vec3(vec2(cos(angle), sin(angle)) * planar, z * 0.26) * radius;
    p.y -= min(0.13, 0.026 * flight * flight) * u_motion;
    p.xy *= u_sparkExtent;

    float lifetime = 1.60 + 1.80 * cooling;
    float heat = 1.0 - smoothstep(0.23, lifetime, flight);
    vec2 photoDistance = abs(2.0 * p.xy / max(u_extent, vec2(0.001)));
    float outside = smoothstep(0.66, 1.02, max(photoDistance.x, photoDistance.y));
    float clearCenter = mix(1.0, mix(0.025, 1.0, outside), smoothstep(0.92, 1.84, u_age));
    v_alpha = smoothstep(0.0, 0.085, t) * heat * pow(1.0 - tail, 1.65) * clearCenter;
    v_alpha *= 0.86 + 0.14 * sin(i + u_age * 11.0);
    size = (0.65 + 0.74 * seed) * mix(1.0, 0.52, tail) * (0.53 + 0.47 * heat);
  }
  p.z *= min(u_sparkExtent.x, u_sparkExtent.y) * u_motion;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  gl_PointSize = clamp(size * u_sparkSize, 1.0, 6.0);
  float heatTint = 1.0 - smoothstep(0.85, 2.8, u_age);
  vec3 ember = mix(u_accent, vec3(1.0, 0.52, 0.23), 0.46);
  v_color = mix(ember, vec3(1.0, 0.94, 0.78), heatTint * (0.55 + seed * 0.45));
  v_alpha *= mix(0.4, 1.0, u_motion);
}
`,$w=`
varying vec3 v_color;
varying float v_alpha;
void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float alpha = v_alpha * (1.0 - smoothstep(0.25, 1.0, dot(p, p)));
  if (alpha < 0.008) discard;
  gl_FragColor = vec4(v_color, alpha);
}
`,Zp=`
varying vec2 v_uv;
void main() { v_uv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`,Kw=`
uniform sampler2D u_image;
uniform float u_detail;
varying vec2 v_uv;

void main() {
  vec4 photo = texture2D(u_image, v_uv);
  vec2 p = abs(v_uv * 2.0 - 1.0);
  float edge = 1.0 - smoothstep(0.68, 0.995, max(p.x, p.y) + 0.08 * min(p.x, p.y));
  float grain = fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(0.06711056, 0.00583715))));
  gl_FragColor = vec4(photo.rgb, photo.a * u_detail * edge * (0.90 + 0.08 * grain));
}
`;class Zw{constructor(){this.shot=null,this.stage=new Je,this.stage.visible=!1,this.uniforms={u_age:{value:0},u_extent:{value:new nt},u_size:{value:2},u_sparkSize:{value:3},u_sparkExtent:{value:new nt},u_motion:{value:1},u_detail:{value:0},u_accent:{value:new Ht}};const t=i=>new Ue({uniforms:this.uniforms,vertexShader:i,fragmentShader:$w,transparent:!0,depthTest:!1,depthWrite:!1});this.photo=new ji(new _e,t(Yw)),this.sparks=new ji(new _e,t(jw)),this.sparks.material.blending=nn;const e=new Float32Array(Fu*sl*3);for(let i=0;i<Fu;i++)for(let s=0;s<sl;s++){const r=(i*sl+s)*3;e[r]=i,e[r+1]=s/sl}this.sparks.geometry.setAttribute("position",new ue(e,3)),this.backdrop=new Et(new Si(1,1),new Ue({uniforms:{u_age:this.uniforms.u_age},vertexShader:Zp,fragmentShader:`
        uniform float u_age;
        varying vec2 v_uv;
        void main() {
          vec2 p = abs(v_uv * 2.0 - 1.0);
          float edge = 1.0 - smoothstep(0.56, 1.0, max(p.x, p.y) + 0.16 * min(p.x, p.y));
          float reveal = smoothstep(0.75, 1.5, u_age) * (1.0 - smoothstep(3.24, ${ku}, u_age));
          gl_FragColor = vec4(0.009, 0.013, 0.023, edge * reveal * 0.78);
        }
      `,transparent:!0,depthTest:!1,depthWrite:!1})),this.detail=new Et(new Si(1,1),new Ue({uniforms:{u_detail:this.uniforms.u_detail,u_image:{value:null}},vertexShader:Zp,fragmentShader:Kw,transparent:!0,depthTest:!1,depthWrite:!1})),this.detail.visible=!1,this.photo.frustumCulled=!1,this.sparks.frustumCulled=!1,this.detail.renderOrder=1,this.photo.renderOrder=2,this.sparks.renderOrder=3,this.stage.add(this.backdrop,this.detail,this.photo,this.sparks)}clear(){var e;if(!this.shot)return;this.shot=null,this.stage.visible=!1,this.photo.geometry.dispose(),this.photo.geometry=new _e;const t=this.detail.material.uniforms.u_image;(e=t.value)==null||e.dispose(),t.value=null,this.detail.visible=!1}start(t,e){if(this.uniforms.u_motion.value=e?0:1,this.photo.geometry.setAttribute("position",new ue(t.positions,3)),this.photo.geometry.setAttribute("aColor",new ue(t.colors,3)),this.photo.geometry.setAttribute("aOpacity",new ue(t.opacity,1)),t.source){const i=new ze(t.source);i.needsUpdate=!0,this.detail.material.uniforms.u_image.value=i}this.shot={age:0,aspect:t.aspect,cols:t.width,rows:t.height,launched:!1,bursted:!1}}update(t,e,i,s,r,o,a,l){const c=this.shot;if(!c)return!1;if(c.age+=t,c.age>=ku)return this.clear(),!1;const h=Ww(e,i,c.aspect,r,o,a),d=e>0?Math.max(-.75,Math.min(.75,(h.x/e-.5)*1.5)):0;c.launched||(c.launched=!0,l==null||l("launch",{pan:d,big:o===1})),c.age>=Or&&!c.bursted&&(c.bursted=!0,l==null||l("burst",{pan:d,big:o===1}));const u=kw/i,f=e/i<Fg,p=f?e/2:e/(2*o),g=f&&o>1?i/(2*o):i*.43;return this.stage.position.set((h.x-e*.5)*u,(i*.5-h.y)*u,0),this.uniforms.u_extent.value.set(h.width*u,h.height*u),this.uniforms.u_sparkExtent.value.set(Math.min(h.x,e-h.x,p)*.94*u,Math.min(Math.min(h.y,i-h.y)*.94,g)*u),this.uniforms.u_sparkSize.value=Hs.clamp(i/240,2.3,4.6),this.uniforms.u_age.value=c.age,this.uniforms.u_size.value=Math.max(1.15,Math.min(h.width/c.cols,h.height/c.rows)*1.58),this.uniforms.u_accent.value.set(s).convertLinearToSRGB(),this.backdrop.scale.set(1.08*h.width*u,1.08*h.height*u,1),this.uniforms.u_detail.value=Hs.smoothstep(c.age,1.52,2.02)*(1-Hs.smoothstep(c.age,3.1,3.62)),this.detail.scale.set(h.width*u,h.height*u,1),this.detail.visible=this.uniforms.u_detail.value>.001&&this.detail.material.uniforms.u_image.value!==null,this.stage.visible=!0,!0}dispose(){for(const t of[this.backdrop,this.detail,this.photo,this.sparks])t.geometry.dispose(),t.material.dispose()}}class Jw{constructor(t=()=>{},e=qw,i=r=>r(),s=()=>{}){this.onChange=t,this.decode=e,this.playWithoutPhotos=i,this.onSound=s,this.run=null,this.slots=[],this.scene=new El,this.scene.visible=!1,this.camera=new xn(kg,1,.1,30),this.camera.position.z=Ad}get playing(){return this.run!==null}get hasPhotos(){var t;return!!((t=this.run)!=null&&t.photos.length)}start(t,e=!1,i=!1){if(this.playing)return!1;const s=i?[]:null;if(s){for(let a=t.length;a>=6;a-=6)s.push(1,2,3);s.push(...Vw[t.length%6])}const r=s?Math.max(0,...s):Math.min(3,Math.ceil(t.length/6));for(;this.slots.length<r;){const a=new Zw;this.slots.push(a),this.scene.add(a.stage)}const o={photos:[...t],slots:this.slots.slice(0,r),reducedMotion:e,index:0,shown:0,pending:[],groupSizes:s,group:null,loading:!1,launchDelay:0,plainStarted:!1};return this.run=o,this.onChange(!0),r&&this._loadNext(o),!0}stop(t="stopped"){if(!this.run)return;const{slots:e}=this.run,i=t==="completed"?{hadPhotos:this.hasPhotos}:void 0;this.run=null,this.scene.visible=!1;for(const s of e)s.clear();this.onChange(!1,t==="failed",i)}async _loadNext(t){t.loading=!0;const e=t.groupSizes?t.groupSizes.shift():1;for(;this.run===t&&t.pending.length<e&&t.index<t.photos.length;){let i;try{i=await this.decode(t.photos[t.index++])}catch{continue}this.run!==t||!i.positions.length||t.pending.push(i)}t.loading=!1,this.run===t&&!t.pending.length&&!t.group&&!this.scene.visible&&this.stop(t.shown>0?"completed":"failed")}update(t,e,i,s,r="#ffcf87"){var d,u;const o=this.run;if(!o||!e)return;if(!this.hasPhotos){o.plainStarted||(o.plainStarted=!0,this.playWithoutPhotos(()=>{this.run===o&&this.stop("completed")}));return}const a=!!o.groupSizes;a&&!o.group&&!o.loading&&o.pending.length&&(o.group={photos:o.pending,size:o.pending.length},o.pending=[]);const l=((d=o.group)==null?void 0:d.size)??o.slots.length,c=a?(u=o.group)==null?void 0:u.photos:o.pending;if(o.launchDelay=Math.max(0,o.launchDelay-t),c!=null&&c.length&&o.launchDelay===0){const f=o.slots.find(p=>!p.shot);f&&(f.start(c.shift(),o.reducedMotion),o.launchDelay=l>1?Fw:0,o.shown++)}let h=!1;for(const[f,p]of o.slots.entries())p.update(t,i,s,r,f,l,a,this.onSound)&&(h=!0);!h&&o.group&&!o.group.photos.length&&(o.group=null),this.scene.visible=h,h&&this.camera.aspect!==i/s&&(this.camera.aspect=i/s,this.camera.updateProjectionMatrix()),!o.loading&&!o.pending.length&&(a||l>1||!h)&&(o.index<o.photos.length?this._loadNext(o):!h&&!o.group&&this.stop(o.shown>0?"completed":"failed"))}dispose(){this.stop();for(const t of this.slots)t.dispose()}}const Bu="landscape-rotated";function jr(){const n=globalThis.document;return(n==null?void 0:n.fullscreenElement)||(n==null?void 0:n.webkitFullscreenElement)||null}function Bg(){const n=globalThis.document,t=n==null?void 0:n.documentElement;return!t||n.fullscreenEnabled===!1&&n.webkitFullscreenEnabled!==!0?!1:typeof t.requestFullscreen=="function"||typeof t.webkitRequestFullscreen=="function"}async function Ng(){if(jr())return!0;if(!Bg())return!1;const n=globalThis.document.documentElement;try{return await(typeof n.requestFullscreen=="function"?n.requestFullscreen():n.webkitRequestFullscreen()),!0}catch{return!1}}async function Og(){if(!jr())return!0;const n=globalThis.document;try{const t=n.exitFullscreen||n.webkitExitFullscreen;return typeof t!="function"?!1:(await t.call(n),!0)}catch{return!1}}function Qw(n,t,e,i=()=>{}){if(!e)return;const s=window.matchMedia("(orientation: portrait)");let r=!1,o=s.matches?"intro":null,a=!1,l=!1,c=!1,h;const d=document.body.classList,u=()=>{const m=r&&s.matches,w=o==="intro",x=d.contains(Bu)!==m;d.toggle(Bu,m),d.toggle("mobile-playback",a),d.toggle("playback-controls-hidden",l),n.hidden=!a||l&&!w||!r&&(!o||!s.matches),n.classList.toggle("landscape-toggle-intro",w),t.hidden=!r&&!s.matches,n.textContent=t.textContent=r?"退出横屏":"横屏",x&&window.dispatchEvent(new Event("resize"))},f=m=>{a!==m&&(a=m,l=a,a||(window.clearTimeout(h),o=null),u(),i())},p=()=>{a&&(l=!l,u(),l&&i())},g=()=>{var m,w,x;if(window.clearTimeout(h),o=null,r=!r,u(),i(),r)Ng().then(y=>{var T,v,b,E,M;if(!(!y||!r)){c=!0;try{(M=(E=(b=(v=(T=globalThis.screen)==null?void 0:T.orientation)==null?void 0:v.lock)==null?void 0:b.call(v,"landscape"))==null?void 0:E.catch)==null||M.call(E,()=>{})}catch{}}});else{try{(x=(w=(m=globalThis.screen)==null?void 0:m.orientation)==null?void 0:w.unlock)==null||x.call(w)}catch{}(c||jr())&&(c=!1,Og())}},_=()=>{jr()||(c=!1)};return typeof document.addEventListener=="function"&&(document.addEventListener("fullscreenchange",_),document.addEventListener("webkitfullscreenchange",_)),n.addEventListener("click",g),t.addEventListener("click",g),s.addEventListener("change",u),u(),s.matches&&(h=window.setTimeout(()=>{o="corner",u()},4e3)),{setPlaying:f,toggleControls:p}}function Nl(){return document.body.classList.contains(Bu)}function Jp(n,t,e){const i=n.getBoundingClientRect();return Nl()?[e-i.top,i.right-t]:[t-i.left,e-i.top]}const ln=(n,t,e)=>Math.max(t,Math.min(e,n)),Qp=3.46,oh=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,tb=`
uniform sampler2D u_scene;
uniform float u_threshold;
varying vec2 vUv;

void main() {
  vec3 c = texture2D(u_scene, vUv).rgb;
  gl_FragColor = vec4(max(c - vec3(u_threshold), vec3(0.0)), 1.0);
}
`,eb=`
uniform sampler2D u_tex;
uniform vec2 u_step;
varying vec2 vUv;

void main() {
  vec3 c = texture2D(u_tex, vUv).rgb * 0.2270270;
  c += texture2D(u_tex, vUv + u_step * 1.3846154).rgb * 0.3162162;
  c += texture2D(u_tex, vUv - u_step * 1.3846154).rgb * 0.3162162;
  c += texture2D(u_tex, vUv + u_step * 3.2307692).rgb * 0.0702703;
  c += texture2D(u_tex, vUv - u_step * 3.2307692).rgb * 0.0702703;
  gl_FragColor = vec4(c, 1.0);
}
`,nb=`
uniform sampler2D u_scene;
uniform sampler2D u_bloom;
uniform float u_bloomStrength;
uniform float u_exposure;
uniform float u_aspect;
uniform vec3 u_skyBase;
uniform vec3 u_skyGlow;
uniform vec3 u_floorHaze;
uniform vec3 u_aurora1;
uniform vec3 u_aurora2;
uniform vec3 u_aurora3;
uniform vec3 u_auroraBgTop;
uniform vec3 u_auroraBgBot;
uniform float u_heartWallMix;
uniform float u_townMix;
uniform float u_time;
varying vec2 vUv;

float aHash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}
float aNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(aHash(i + vec2(0.0, 0.0)), aHash(i + vec2(1.0, 0.0)), u.x),
    mix(aHash(i + vec2(0.0, 1.0)), aHash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}
float aFbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * aNoise(p);
    p = p * 2.02 + vec2(1.7, 9.2);
    a *= 0.5;
  }
  return v;
}

void main() {
  vec3 hdr = texture2D(u_scene, vUv).rgb
           + texture2D(u_bloom, vUv).rgb * u_bloomStrength;
  vec3 color = vec3(1.0) - exp(-max(hdr, vec3(0.0)) * u_exposure);
  color = pow(color, vec3(1.04));

  vec2 uv = (vUv - 0.5) * vec2(u_aspect, 1.0);
  // Chinese-aesthetic sweeping silk-ribbon curtain Aurora Borealis + misty mountain silhouettes
  vec3 skyGrad = mix(u_auroraBgBot, u_auroraBgTop, smoothstep(0.05, 0.95, vUv.y));
  float t = u_time * 0.24;

  // Primary sweeping silk-ribbon curtain arc (crisp luminous lower rim, vertical silk rays fading upward)
  float wave1 = 0.54 + 0.12 * sin(uv.x * 1.75 + t * 0.65)
              + 0.055 * cos(uv.x * 3.2 - t * 0.48)
              + 0.04 * (aFbm(vec2(uv.x * 1.4 + t * 0.16, t * 0.08)) - 0.5);
  float dy1 = vUv.y - wave1;
  float curtain1 = smoothstep(-0.028, 0.014, dy1) * exp(-max(dy1, 0.0) * 4.4);
  float rim1 = exp(-pow(dy1 * 28.0, 2.0));
  float silkRays1 = 0.52 + 0.48 * pow(0.5 + 0.5 * sin(uv.x * 24.0 + aNoise(vec2(uv.x * 4.5, t * 0.25)) * 7.0 - t * 1.1), 1.6);
  float fineStreaks1 = 0.68 + 0.32 * sin(uv.x * 58.0 + aNoise(vec2(uv.x * 9.0, 1.3)) * 5.0 + t * 0.7);
  float arcMask1 = smoothstep(1.35, 0.12, abs(uv.x * 0.78));

  // Secondary high-altitude flowing ribbon arc (crossing gracefully for depth)
  float wave2 = 0.68 + 0.11 * sin(uv.x * 2.15 - t * 0.52 + 1.4)
              + 0.045 * sin(uv.x * 4.1 + t * 0.38)
              + 0.035 * (aFbm(vec2(uv.x * 1.9 - t * 0.14, 3.2)) - 0.5);
  float dy2 = vUv.y - wave2;
  float curtain2 = smoothstep(-0.025, 0.015, dy2) * exp(-max(dy2, 0.0) * 5.2);
  float rim2 = exp(-pow(dy2 * 26.0, 2.0));
  float silkRays2 = 0.50 + 0.50 * pow(0.5 + 0.5 * sin(uv.x * 30.0 - aNoise(vec2(uv.x * 5.5, t * 0.2)) * 6.5 + t * 0.9), 1.7);

  // Soft vertical atmospheric veil glow
  float veil = aFbm(vec2(uv.x * 1.8 + t * 0.12, vUv.y * 1.6)) * exp(-pow((vUv.y - 0.62) * 2.8, 2.0));

  vec3 aCol1 = mix(u_aurora1, u_aurora3, clamp(dy1 * 3.4, 0.0, 1.0));
  vec3 aCol2 = mix(u_aurora2, u_aurora3, clamp(dy2 * 3.8, 0.0, 1.0));
  vec3 aurora = (aCol1 * curtain1 * silkRays1 * fineStreaks1 * 0.92 + u_aurora1 * rim1 * silkRays1 * 0.58) * arcMask1
              + (aCol2 * curtain2 * silkRays2 * 0.74 + u_aurora2 * rim2 * silkRays2 * 0.38)
              + mix(u_aurora1, u_aurora2, 0.5) * veil * 0.24;

  // Crisp starry night sky (two scales for depth)
  vec2 sUv = vec2(vUv.x * 74.0 * u_aspect, vUv.y * 74.0);
  vec2 sCell = floor(sUv);
  vec2 sLoc = fract(sUv) - 0.5;
  float sRnd = aHash(sCell);
  vec3 stars = vec3(0.0);
  if (sRnd > 0.945) {
    float tw = 0.52 + 0.48 * sin(u_time * (1.8 + sRnd * 3.4) + sRnd * 62.0);
    stars += vec3(0.96, 0.94, 1.0) * smoothstep(0.15, 0.0, length(sLoc)) * tw * 0.85;
  }

  // Distant layered snowy mountain silhouettes along the horizon (Chinese ink-wash depth)
  float mx = uv.x * 1.15;
  float mRidgeFar = 0.165 + 0.068 * abs(sin(mx * 1.65 + 0.6))
                  + 0.032 * sin(mx * 4.2 - 0.4)
                  + 0.018 * aNoise(vec2(mx * 3.8, 2.1));
  float mRidgeNear = 0.125 + 0.048 * abs(sin(mx * 2.35 - 1.1))
                   + 0.022 * cos(mx * 5.8 + 0.9)
                   + 0.012 * aNoise(vec2(mx * 6.5, 5.4));
  // Keep center valley slightly lower to frame the Christmas tree
  float centerDip = 0.038 * exp(-uv.x * uv.x * 2.2);
  mRidgeFar -= centerDip;
  mRidgeNear -= centerDip * 0.85;

  float farMask = 1.0 - smoothstep(mRidgeFar - 0.005, mRidgeFar + 0.004, vUv.y);
  float nearMask = 1.0 - smoothstep(mRidgeNear - 0.004, mRidgeNear + 0.003, vUv.y);
  float snowRimFar = exp(-pow((vUv.y - mRidgeFar) * 95.0, 2.0)) * 0.32;
  float snowRimNear = exp(-pow((vUv.y - mRidgeNear) * 115.0, 2.0)) * 0.28;

  vec3 sky = skyGrad + aurora + stars * smoothstep(mRidgeFar, mRidgeFar + 0.08, vUv.y)
           + u_skyBase * 0.45 + u_skyGlow * exp(-dot(uv, uv) * 1.35);

  vec3 farMtnCol = mix(u_auroraBgBot * 0.42, u_aurora1 * 0.14 + vec3(0.03, 0.04, 0.08), 0.45);
  vec3 nearMtnCol = u_auroraBgBot * 0.22 + vec3(0.015, 0.018, 0.035);
  sky = mix(sky, farMtnCol, farMask * 0.86);
  sky += (u_aurora1 * 0.5 + vec3(0.55, 0.65, 0.85)) * snowRimFar * (1.0 - nearMask);
  sky = mix(sky, nearMtnCol, nearMask * 0.92);
  sky += (u_aurora2 * 0.45 + vec3(0.5, 0.6, 0.8)) * snowRimNear;

  // 3D 爱心照片墙激活时：背景天幕柔和渐变为浪漫紫粉星云色调
  if (u_heartWallMix > 0.002) {
    vec3 pinkTop = vec3(0.11, 0.03, 0.19);
    vec3 pinkBot = vec3(0.24, 0.06, 0.28);
    vec3 pinkGlow = mix(pinkBot, pinkTop, smoothstep(0.05, 0.92, vUv.y))
                  + vec3(0.28, 0.08, 0.26) * exp(-dot(uv, uv) * 1.15);
    sky = mix(sky, sky * 0.58 + pinkGlow * 0.85, u_heartWallMix * 0.78);
  }

  // 可选「童话雪地小镇」远景暖光剪影层（分布在左右远山山麓，绝不遮挡中央圣诞树与银河底座）
  if (u_townMix > 0.002) {
    float baseLine = mRidgeNear - 0.003;
    float dy = vUv.y - baseLine;
    vec3 townSil = nearMtnCol * 0.55;
    float townMask = 0.0;
    vec3 townLights = vec3(0.0);
    vec3 warmGold = vec3(1.0, 0.78, 0.38);
    vec3 warmRose = vec3(1.0, 0.62, 0.52);

    // 左侧远景：童话城堡尖塔 + 积雪木屋群 + 暖黄窗格灯光
    if (uv.x < -0.22 && uv.x > -0.92 && dy > -0.02 && dy < 0.13) {
      float lx = uv.x + 0.54;
      // 城堡主楼与三座哥特尖顶
      float castleBody = step(abs(lx), 0.065) * step(dy, 0.046) * step(0.0, dy);
      float spireC = step(abs(lx), max(0.0, (0.095 - dy) * 0.34)) * step(0.042, dy) * step(dy, 0.095);
      float spireL = step(abs(lx + 0.048), max(0.0, (0.074 - dy) * 0.32)) * step(0.036, dy) * step(dy, 0.074);
      float spireR = step(abs(lx - 0.048), max(0.0, (0.076 - dy) * 0.32)) * step(0.036, dy) * step(dy, 0.076);
      // 两侧错落雪屋斜顶
      float cx1 = lx + 0.145;
      float cabin1 = step(abs(cx1), 0.042) * step(dy, 0.024 - abs(cx1) * 0.32 + 0.012) * step(0.0, dy);
      float cx2 = lx - 0.135;
      float cabin2 = step(abs(cx2), 0.038) * step(dy, 0.022 - abs(cx2) * 0.34 + 0.011) * step(0.0, dy);
      townMask = max(townMask, clamp(castleBody + spireC + spireL + spireR + cabin1 + cabin2, 0.0, 1.0));

      // 城堡与雪屋暖光小窗
      float twk = 0.82 + 0.18 * sin(u_time * 2.2 + uv.x * 40.0);
      vec2 w1 = vec2(lx, dy - 0.024);
      float winCastle = smoothstep(0.007, 0.002, length(vec2(mod(w1.x + 0.03, 0.022) - 0.011, w1.y))) * step(abs(lx), 0.048) * step(abs(dy - 0.024), 0.012);
      float winCab1 = smoothstep(0.006, 0.002, length(vec2(cx1, dy - 0.013)));
      float winCab2 = smoothstep(0.006, 0.002, length(vec2(cx2, dy - 0.012)));
      townLights += warmGold * (winCastle + winCab1 + winCab2) * 0.95 * twk;
    }

    // 右侧远景：缓缓旋转的发光摩天轮 + 旋转木马圆顶亭 + 暖光街灯
    if (uv.x > 0.22 && uv.x < 0.92 && dy > -0.02 && dy < 0.15) {
      vec2 fc = vec2(uv.x - 0.52, dy - 0.058);
      float fr = length(fc);
      float wheelRim = exp(-pow((fr - 0.044) * 320.0, 2.0)) + exp(-pow((fr - 0.028) * 340.0, 2.0)) * 0.5;
      float fa = atan(fc.y, fc.x) + u_time * 0.18;
      float spokes = exp(-pow(sin(fa * 6.0) * fr * 180.0, 2.0)) * step(fr, 0.045);
      float legs = step(abs( abs(fc.x) - (-fc.y * 0.42) ), 0.0035) * step(fc.y, 0.0) * step(-0.058, fc.y);
      // 摩天轮外圈 12 颗暖光轿厢灯珠
      float cabinDots = 0.0;
      for (int k = 0; k < 12; k++) {
        float ka = float(k) * 0.5235988 + u_time * 0.18;
        vec2 kp = vec2(cos(ka), sin(ka)) * 0.044;
        cabinDots += smoothstep(0.0065, 0.0015, length(fc - kp));
      }
      // 旋转木马尖顶帐篷剪影与暖光串灯
      vec2 cc = vec2(uv.x - 0.37, dy);
      float carouselRoof = step(abs(cc.x), max(0.0, (0.036 - cc.y) * 1.15)) * step(0.016, cc.y) * step(cc.y, 0.036);
      float carouselBase = step(abs(cc.x), 0.026) * step(0.0, cc.y) * step(cc.y, 0.017);
      float carouselGlow = exp(-length(vec2(cc.x * 1.4, (cc.y - 0.011) * 2.2)) * 52.0) * 0.65;

      // 雪地小路暖光路灯
      float lamp1 = smoothstep(0.008, 0.0015, length(vec2(uv.x - 0.29, dy - 0.016)));
      float lamp2 = smoothstep(0.008, 0.0015, length(vec2(uv.x - 0.63, dy - 0.015)));

      townMask = max(townMask, clamp(legs + carouselRoof + carouselBase, 0.0, 1.0));
      townLights += warmGold * (wheelRim * 0.55 + spokes * 0.25 + cabinDots * 0.95 + lamp1 * 0.8 + lamp2 * 0.8)
                  + warmRose * carouselGlow;
    }

    sky = mix(sky, townSil, townMask * 0.88 * u_townMix);
    sky += townLights * u_townMix;
  }
  vec2 floorCloud = uv - vec2(0.0, -0.34);
  float haze = exp(-((floorCloud.x * floorCloud.x) / 0.21 + (floorCloud.y * floorCloud.y) / 0.045));
  sky += u_floorHaze * haze;

  float vig = 1.0 - 0.20 * smoothstep(0.32, 1.38, length(uv));
  vec3 finalCol = (color + sky) * vig;
  float ign = fract(52.9829189 * fract(dot(gl_FragCoord.xy + fract(u_time * 13.7) * 64.0, vec2(0.06711056, 0.00583715))));
  finalCol += (ign - 0.5) * (1.35 / 255.0);
  gl_FragColor = vec4(max(finalCol, vec3(0.0)), 1.0);
}
`;class ib{constructor(t,e={}){var s;this.canvas=t,this.onStatus=e.onStatus||(()=>{}),this.onError=e.onError||(()=>{}),this.onSpark=e.onSpark||(()=>{}),this.onCanvasTap=e.onCanvasTap||(()=>{}),this.onIntroStart=e.onIntroStart||(()=>{}),this.onFirstFrame=e.onFirstFrame||(()=>{}),this._firstFrameRendered=!1,this.onIntroReveal=e.onIntroReveal||(()=>{}),this.onIntroComplete=e.onIntroComplete||(()=>{}),this.onFocusChange=e.onFocusChange||(()=>{}),this.onReticleUpdate=e.onReticleUpdate||(()=>{}),this.onPhotoFireworksChange=e.onPhotoFireworksChange||(()=>{}),this.onHeartWallCardClick=e.onHeartWallCardClick||(()=>{}),this.onHeartWallChange=e.onHeartWallChange||(()=>{}),this.playFireworksWithoutPhotos=e.playFireworksWithoutPhotos||(r=>r()),this.onFireworkSound=e.onFireworkSound||(()=>{}),this.edition=e.edition||((s=globalThis.window)==null?void 0:s.__GALAXY_EDITION__)||"auto",this.mobile=this.edition==="mobile"?!0:this.edition==="pc"?!1:window.matchMedia("(pointer: coarse)").matches||Math.min(window.innerWidth,window.innerHeight)<650,this.quality="ultra",this.themeId="violetNebula",this.targetTheme=Gs[this.themeId],this.auroraId="purple",this.targetAurora=Tl[this.auroraId],this.lerpState={palette:this.targetTheme.palette.map(r=>new R(...r)),starBody:new R(...this.targetTheme.starBody),starCore:new R(...this.targetTheme.starCore),skyBase:new R(...this.targetTheme.skyBase),skyGlow:new R(...this.targetTheme.skyGlow),floorHaze:new R(...this.targetTheme.floorHaze),ribbonColor:new R(...this.targetTheme.ribbonColor),aurora1:new R(...this.targetAurora.c1),aurora2:new R(...this.targetAurora.c2),aurora3:new R(...this.targetAurora.c3),auroraBgTop:new R(...this.targetAurora.bgTop),auroraBgBot:new R(...this.targetAurora.bgBot)},this.mode="TREE",this.modeBeforeFocus="TREE",this.focusedPhotoId=null,this.hoveredPhotoId=null,this.photoFocusFromPinch=!1,this.photoReleaseAt=1/0,this.gesturePerformanceMode=!1,this._handAim=new nt,this._reticleVisible=!1,this.scatterFactor=0,this.heartActive=!1,this.heartFactor=0,this.heartWallActive=!1,this.heartWallMix=0,this.townActive=!0,this.townMix=1,this.blizzardFactor=0,this.blizzardBurstIntensity=0,this.blizzardUntil=0,this.manualSnowActive=!1,this.lipBlowingActive=!1,this.lipBlowIntensity=0,this.snowTime=0,this.windTime=0,this.onBlizzardChange=e.onBlizzardChange||(()=>{}),this._wasBlizzardActive=!1,this.countdownElapsed=null,this.fireworkCountdown=!1,this.autoRotate=!0,this.introDuration=3.6,this.introElapsed=0,this.introProgress=0,this.introStarBurstDone=!1,this.introUiRevealed=!1,this.introCompleted=!1;const i=this._defaultDistance();this.yaw=-Math.PI*.85,this.pitch=.2,this.distance=i*1.22,this.targetYaw=-Math.PI/2,this.targetPitch=.36,this.targetDistance=i,this.lastPortrait=this._isPortraitPhone(),this.elapsed=0,this.lastTs=0,this.active=!0,this.rafId=0,this.renderW=0,this.renderH=0,this.fpsFrames=0,this.fpsWindowStart=performance.now(),this.currentFps=0,this.dragging=new Map,this.lastPinchDist=0,this.pointerDownMeta=null,this._handDetected=!1,this._handSmoothX=null,this._handSmoothY=null,this._handMovingX=!1,this._handMovingY=!1,this._tmpVec=new R,this._crownVec=new R(0,9.93,0),this._raycaster=new Ed,this._ndc=new nt,this._hitPlane=new fs,this._hitPoint=new R,this._camDir=new R,this._initRenderer(),this._initScene(),this._initPostprocessing(),this._bindEvents(),this.setQuality(this.quality),this._resize(),this._startLoop()}_isPortraitPhone(){return this.mobile&&this.canvas.clientHeight>this.canvas.clientWidth*1.1}_defaultDistance(){return this._isPortraitPhone()?22:23}_initRenderer(){this.renderer=new EM({canvas:this.canvas,antialias:!1,alpha:!1,depth:!0,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1}),this.renderer.toneMapping=$i,this.renderer.outputColorSpace=Ke,this.renderer.autoClear=!1;const t=this.renderer.getContext();this.starPointLimit=t.getParameter(t.ALIASED_POINT_SIZE_RANGE)[1],this.maxTexSize=t.getParameter(t.MAX_TEXTURE_SIZE)||4096}_initScene(){this.scene=new El,this.photoScene=new El,this.camera=new xn(47,1,.1,180),this.treeParticles=new vw(this.targetTheme),this.starPointLimit&&(this.treeParticles.uniforms.u_hwPointLimit.value=this.starPointLimit,this.treeParticles.starUniforms.u_hwPointLimit.value=this.starPointLimit),this.ribbonMesh=new Sw(this.targetTheme),this.sparkBurst=new bw,this.shootingStars=[1.5,4,6.5].map(t=>new Aw(t)),this.photoWall=new Pw(this.renderer),this.heartPhotoWall=new Uw(this.renderer),this.photoFireworks=new Jw((t,e,i)=>{i?(i.hadPhotos&&(this.scatterFactor=1),this.setMode("SCATTER")):!t&&this.fireworkCountdown&&this.cancelCountdown(),this.onPhotoFireworksChange(t,e)},void 0,this.playFireworksWithoutPhotos,this.onFireworkSound),this.scene.add(this.treeParticles.group),this.scene.add(this.ribbonMesh.mesh),this.santaSleigh=new uw,this.scene.add(this.santaSleigh.group),this.scene.add(this.sparkBurst.points),this.scene.add(...this.shootingStars.map(t=>t.mesh)),this.photoScene.add(this.treeParticles.starDepthPoints),this.photoScene.add(this.photoWall.group),this.photoScene.add(this.heartPhotoWall.group)}_initPostprocessing(){this.postScene=new El,this.postCamera=new _g(-1,1,1,-1,0,1),this.extractMat=new Ue({uniforms:{u_scene:{value:null},u_threshold:{value:.56}},vertexShader:oh,fragmentShader:tb,depthTest:!1,depthWrite:!1}),this.blurMat=new Ue({uniforms:{u_tex:{value:null},u_step:{value:new nt(.002,0)}},vertexShader:oh,fragmentShader:eb,depthTest:!1,depthWrite:!1}),this.compositeMat=new Ue({uniforms:{u_scene:{value:null},u_bloom:{value:null},u_bloomStrength:{value:.44},u_exposure:{value:.92},u_aspect:{value:1},u_skyBase:{value:new R(...this.targetTheme.skyBase)},u_skyGlow:{value:new R(...this.targetTheme.skyGlow)},u_floorHaze:{value:new R(...this.targetTheme.floorHaze)},u_aurora1:{value:new R(...this.targetAurora.c1)},u_aurora2:{value:new R(...this.targetAurora.c2)},u_aurora3:{value:new R(...this.targetAurora.c3)},u_auroraBgTop:{value:new R(...this.targetAurora.bgTop)},u_auroraBgBot:{value:new R(...this.targetAurora.bgBot)},u_heartWallMix:{value:0},u_townMix:{value:1},u_time:{value:0}},vertexShader:oh,fragmentShader:nb,depthTest:!1,depthWrite:!1}),this.quadMesh=new Et(new Si(2,2),this.compositeMat),this.quadMesh.frustumCulled=!1,this.postScene.add(this.quadMesh),this.mainTarget=null,this.bloomA=null,this.bloomB=null,this.bloomReady=!1}_makeRenderTarget(t,e,i){return new Ss(t,e,{type:i?ao:wi,minFilter:Qe,magFilter:Qe,wrapS:Wi,wrapT:Wi,depthBuffer:!1,stencilBuffer:!1})}_rebuildTargets(t,e){var l,c,h;(l=this.mainTarget)==null||l.dispose(),(c=this.bloomA)==null||c.dispose(),(h=this.bloomB)==null||h.dispose();const i=this.renderer.getContext(),s=this.renderer.capabilities.isWebGL2&&!!(i.getExtension("EXT_color_buffer_float")||i.getExtension("EXT_color_buffer_half_float"));this.mainTarget=this._makeRenderTarget(t,e,s);const r=Math.min(.25,960/Math.max(1,Math.max(t,e))),o=Math.max(1,Math.round(t*r)),a=Math.max(1,Math.round(e*r));this.bloomA=this._makeRenderTarget(o,a,s),this.bloomB=this._makeRenderTarget(o,a,s),this.bloomReady=!0}_emitStatus(t){this.onStatus({count:this.treeParticles.particleCount,ms:t,mode:this.mode,theme:this.targetTheme.name,fps:this.currentFps})}setQuality(t){const e=tl[t]||tl.medium;this.quality=e.id;const i=this.mobile?e.scaleMobile:e.scaleDesktop,s=performance.now(),r=this.treeParticles.rebuild(i,e.sizeBoost),o=Math.round(performance.now()-s);this._resize(),this.onStatus({count:r,ms:o,mode:this.mode,theme:this.targetTheme.name,fps:this.currentFps})}setTheme(t){Gs[t]&&(this.themeId=t,this.targetTheme=Gs[t],this.photoWall.setThemeAccent(this.targetTheme.accent),this._emitStatus())}setAurora(t){Tl[t]&&(this.auroraId=t,this.targetAurora=Tl[t])}setSantaActive(t){var e,i;return(e=this.santaSleigh)==null||e.setActive(t),!!((i=this.santaSleigh)!=null&&i.active)}toggleSanta(){var t;return this.setSantaActive(!((t=this.santaSleigh)!=null&&t.active))}steerSanta(t,e){var i;(i=this.santaSleigh)==null||i.steerByHand(t,e)}setHeartActive(t){const e=!!t;return e&&(this.heartWallActive&&this.setHeartWallActive(!1),this.mode!=="SCATTER"&&this.setMode("SCATTER")),this.heartActive=e,this.heartActive}toggleHeart(){return this.setHeartActive(!this.heartActive)}setHeartWallActive(t){var i;const e=!!t;return this.heartWallActive===e?this.heartWallActive:(e?(this.photoFireworks.stop(),this.cancelCountdown(),this.focusedPhotoId=null,this.heartActive=!1,this.mode="SCATTER",this.modeBeforeFocus="SCATTER",this.targetYaw=-Math.PI/2,this.targetPitch=.08,this.targetDistance=this._isPortraitPhone()?22.8:19.6):(this.mode="TREE",this.modeBeforeFocus="TREE",this.targetPitch=.36,this.targetDistance=this._defaultDistance()),this.heartWallActive=e,(i=this.heartPhotoWall)==null||i.setActive(e),this.onHeartWallChange(this.heartWallActive),this._emitStatus(),this.heartWallActive)}toggleHeartWall(){return this.setHeartWallActive(!this.heartWallActive)}setTownActive(t){return this.townActive=!!t,this.townActive}toggleTown(){return this.setTownActive(!this.townActive)}toggleManualSnow(){return this.manualSnowActive=!this.manualSnowActive,this.manualSnowActive||(this.blizzardUntil=0),this.manualSnowActive}setLipBlowing(t,e=.9){this.lipBlowingActive=!!t,this.lipBlowIntensity=this.lipBlowingActive?ln(e,.5,1):0}setMode(t){var e;this.photoFireworks.stop(),this.cancelCountdown(),t!=="FOCUS"?(this.focusedPhotoId=null,this.hoveredPhotoId=null,this.photoFocusFromPinch=!1,this.photoReleaseAt=1/0,this.mode=t==="SCATTER"?"SCATTER":"TREE",this.heartActive=!1,this.heartWallActive&&(this.heartWallActive=!1,(e=this.heartPhotoWall)==null||e.setActive(!1),this.onHeartWallChange(!1)),this.modeBeforeFocus=this.mode):this.mode="FOCUS",this.mode!=="SCATTER"&&(this._reticleVisible=!1,this.onReticleUpdate({visible:!1})),this.onFocusChange(this.focusedPhotoId),this._emitStatus()}startCountdown(){this.mode==="TREE"&&(this.treeParticles.prepareCountdown(),this.countdownElapsed=0,this.countdownReducedMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches)}startPhotoFireworks(){const t=this.photoWall.items.map(i=>i.dataUrl).filter(Boolean);this.setMode("TREE");const e=window.matchMedia("(prefers-reduced-motion: reduce)").matches;return this.fireworkCountdown=this.photoFireworks.start(t,e,this.mobile),this.fireworkCountdown}cancelCountdown(){this.countdownElapsed=null,this.fireworkCountdown=!1}_advanceCountdown(t,e){if(!this.fireworkCountdown)return;if(this.countdownElapsed===null){e&&this.startCountdown();return}this.countdownElapsed+=t;const i=this.photoFireworks.hasPhotos?3:Qp;this.countdownElapsed>=i&&this.cancelCountdown()}_updateTree(t,e){const i=this.countdownElapsed??-1,s=this.fireworkCountdown?Hs.smoothstep(i,3,Qp):0;let r=Math.min(3,i);r>=0&&this.countdownReducedMotion&&(r=Math.min(3,Math.floor(r)+.75));const o=Math.max(this.scatterFactor,ln(r/.65,0,1)*(1-s)),a=this.heartActive&&this.mode==="SCATTER"?1:0;this.heartFactor+=(a-this.heartFactor)*(1-Math.exp(-t*4.2)),Math.abs(a-this.heartFactor)<.001&&(this.heartFactor=a);const l=performance.now(),c=this.manualSnowActive||this.lipBlowingActive||l<this.blizzardUntil,h=this.manualSnowActive?1:this.lipBlowingActive?this.lipBlowIntensity:l<this.blizzardUntil?this.blizzardBurstIntensity:0,d=h>this.blizzardFactor?4.2:2.1;this.blizzardFactor+=(h-this.blizzardFactor)*(1-Math.exp(-t*d)),!c&&this.blizzardFactor<.005&&(this.blizzardFactor=0,this.blizzardBurstIntensity=0),this.snowTime+=t*(1+this.blizzardFactor*2.85),this.windTime+=t*(this.blizzardFactor*6.2),this.compositeMat.uniforms.u_bloomStrength.value=.44+this.blizzardFactor*.075;const u=this.blizzardFactor>.08;u!==this._wasBlizzardActive&&(this._wasBlizzardActive=u,this.onBlizzardChange(u,this.blizzardFactor)),this.treeParticles.update(t,this.elapsed,e,this.scatterFactor,this.introProgress,r,s,this.heartFactor,this.blizzardFactor,this.snowTime,this.windTime),this.ribbonMesh.update(this.elapsed,o,this.lerpState.ribbonColor,this.introProgress)}resolvePhotoAtNDC(t,e,i=0){const s=this.treeParticles.starBodyDepthAtNDC(this.camera,t,e,this.renderW,this.renderH,this.starPointLimit);return this.photoWall.pickAtScreenPoint(this.camera,t,e,this.canvas.clientHeight,i,s)}resolveHandPhotoAtNDC(t,e){return this.resolvePhotoAtNDC(t,e,10)}focusPhoto(t,e=!1){return!t||!this.photoWall.hasVisiblePhotos()||!this.photoWall.items.some(i=>i.id===t)?!1:(this.photoFireworks.stop(),this.mode!=="FOCUS"&&(this.modeBeforeFocus=this.mode),this.focusedPhotoId=t,this.hoveredPhotoId=null,this._reticleVisible=!1,this.photoFocusFromPinch=e,this.photoReleaseAt=1/0,this.mode="FOCUS",this.targetYaw=this.yaw,this.targetPitch=this.pitch,this.targetDistance=this.distance,this.onReticleUpdate({visible:!1}),this.onFocusChange(t),this._emitStatus(),!0)}grabNearestPhoto(t=0,e=0,i=!1){if(!this.photoWall.hasVisiblePhotos())return!1;let s=null;if(i){if(this.mode!=="SCATTER")return!1;const r=this._reticleVisible?this._handAim:null;if(s=r&&this.hoveredPhotoId,!s)return this.triggerSparkAtNDC(r?r.x*2-1:t,r?1-r.y*2:e),!1}else s=this.photoWall.pickNearestToScreenPoint(this.camera,t,e,this.focusedPhotoId);return s?this.focusPhoto(s,i):!1}releasePinchedPhoto(){if(this.mode!=="FOCUS"||!this.photoFocusFromPinch)return;this.photoFocusFromPinch=!1;const t=this.photoWall.focusFlipRemaining(this.focusedPhotoId);t>0?this.photoReleaseAt=this.elapsed+t+.55:this.exitFocus()}exitFocus(t){if(this.mode!=="FOCUS"&&!this.focusedPhotoId)return;const e=t||this.modeBeforeFocus||"TREE";this.focusedPhotoId=null,this.photoFocusFromPinch=!1,this.photoReleaseAt=1/0,this.mode=e==="SCATTER"?"SCATTER":"TREE",this.onFocusChange(null),this._emitStatus()}setAutoRotate(t){this.autoRotate=!!t}resetView(){this.focusedPhotoId=null,this.targetYaw=-Math.PI/2,this.targetPitch=.36,this.targetDistance=this._defaultDistance(),this.setMode("TREE")}replayIntro(){this.focusedPhotoId=null,this.setMode("TREE"),this.introElapsed=0,this.introProgress=0,this.introStarBurstDone=!1,this.introUiRevealed=!1,this.introCompleted=!1;const t=this._defaultDistance();this.yaw=-Math.PI*.85,this.pitch=.2,this.distance=t*1.22,this.targetYaw=-Math.PI/2,this.targetPitch=.36,this.targetDistance=t,this.onIntroStart()}triggerSparkAtClient(t,e){this._setPointerNDC(t,e),this.triggerSparkAtNDC(this._ndc.x,this._ndc.y)}_setPointerNDC(t,e){const[i,s]=Jp(this.canvas,t,e);this._ndc.x=i/Math.max(1,this.canvas.clientWidth)*2-1,this._ndc.y=1-s/Math.max(1,this.canvas.clientHeight)*2}triggerSparkAtNDC(t,e){this._ndc.set(ln(t,-.95,.95),ln(e,-.95,.95)),this._raycaster.setFromCamera(this._ndc,this.camera);const i=this._isPortraitPhone()?5.15:4.35;this._tmpVec.set(0,i,0),this.camera.getWorldDirection(this._camDir),this._hitPlane.setFromNormalAndCoplanarPoint(this._camDir.negate(),this._tmpVec),this._raycaster.ray.intersectPlane(this._hitPlane,this._hitPoint)?(this._hitPoint.x=ln(this._hitPoint.x,-8,8),this._hitPoint.y=ln(this._hitPoint.y,.3,10.6),this._hitPoint.z=ln(this._hitPoint.z,-8,8)):this._hitPoint.copy(this._tmpVec),this.sparkBurst.trigger(this._hitPoint,this.targetTheme.sparkColors),this.treeParticles.triggerPulse(this._hitPoint),this.onSpark(this._hitPoint)}applyHandInput(t,e){const i=!!(t!=null&&t.detected&&this.mode==="SCATTER"&&this.photoWall.shouldRender());if(i){const s=this._handAim;if(!this._reticleVisible)s.set(t.pointerX,t.pointerY);else if(!t.aimFrozen){const o=t.pointerX-s.x,a=t.pointerY-s.y,l=Math.hypot(o*this.canvas.clientWidth,a*this.canvas.clientHeight);if(l>2.5){const c=14+8*ln((l-8)/48,0,1),h=(1-Math.exp(-e*c))*(1-2.5/l);s.x+=o*h,s.y+=a*h}}const r=this.hoveredPhotoId;this.hoveredPhotoId=this.resolveHandPhotoAtNDC(s.x*2-1,1-s.y*2),this.hoveredPhotoId&&!r&&(this.targetYaw=this.yaw,this.targetPitch=this.pitch,this.targetDistance=this.distance),this._reticleVisible=!0,this.onReticleUpdate({visible:!0,x:s.x,y:s.y,locked:!!this.hoveredPhotoId,pinching:!!t.pinching})}else this.hoveredPhotoId=null,this._reticleVisible=!1,this.onReticleUpdate({visible:!1});if(!t||!t.detected){this._handDetected=!1,this._handSmoothX=null,this._handSmoothY=null,this._handMovingX=!1,this._handMovingY=!1;return}if(this._handDetected=!0,this.mode==="FOCUS"||t.pinching||i&&(t.aimFrozen||this.hoveredPhotoId)){this._handSmoothX=t.x,this._handSmoothY=t.y,this._handMovingX=!1,this._handMovingY=!1;return}if(this._handSmoothX==null||this._handSmoothY==null)this._handSmoothX=t.x,this._handSmoothY=t.y,this._handMovingX=!1,this._handMovingY=!1;else{const l=1-Math.exp(-e*18),c=t.x-this._handSmoothX;if(!this._handMovingX&&Math.abs(c)>.016&&(this._handMovingX=!0),this._handMovingX)if(Math.abs(c)<=.002)this._handSmoothX=t.x,this._handMovingX=!1;else{const d=ln(c*l,-.25,.25);this._handSmoothX+=d,this.targetYaw-=d*2.72}const h=t.y-this._handSmoothY;if(!this._handMovingY&&Math.abs(h)>.016&&(this._handMovingY=!0),this._handMovingY)if(Math.abs(h)<=.002)this._handSmoothY=t.y,this._handMovingY=!1;else{const d=ln(h*l,-.25,.25);this._handSmoothY+=d,this.targetPitch=ln(this.targetPitch+d*.98,-.08,1.12)}}if(t.zoomFactor!==null&&t.zoomFactor!==void 0&&this.mode!=="FOCUS"){const s=33.5-t.zoomFactor*17.5,r=1-Math.exp(-e*4.5);this.targetDistance=ln(this.targetDistance+(s-this.targetDistance)*r,12,36)}}captureTreePosterFrame(){const t=this.yaw,e=this.pitch,i=this.distance,s=this.scatterFactor,r=this.introProgress,o=this.photoWall.visible,a=this.photoWall.anyOpacityVisible,l=this.photoWall.group.visible,c=this.renderH*.5/Math.tan(47*Math.PI/360);try{this.yaw=-Math.PI/2,this.pitch=.22,this.distance=25.5,this.scatterFactor=0,this.introProgress=1,this.photoWall.setVisible(!1),this.treeParticles.update(0,this.elapsed,c,0,1),this.ribbonMesh.update(this.elapsed,0,this.lerpState.ribbonColor,1),this._updateCamera(!1),this._renderFrame(!1);const h=this.renderer.domElement,d=document.createElement("canvas");d.width=h.width,d.height=h.height;const u=d.getContext("2d");if(!u)throw new Error("无法创建海报画布");return u.drawImage(h,0,0),d}finally{this.yaw=t,this.pitch=e,this.distance=i,this.scatterFactor=s,this.introProgress=r,this.photoWall.visible=o,this.photoWall.anyOpacityVisible=a,this.photoWall.group.visible=l,this._updateTree(0,c),this._updateCamera(),this._renderFrame()}}captureScreenshot(t,e){this._updateCamera(),this._renderFrame();const i=this.renderer.domElement,s=document.createElement("canvas");s.width=i.width,s.height=i.height;const r=s.getContext("2d");if(!r)throw new Error("无法创建图片绘图环境");if(r.drawImage(i,0,0),t&&e){const o=s.width/Math.max(1,this.canvas.clientWidth),a=s.height/Math.max(1,this.canvas.clientHeight),l=e.rect,c=Nl(),[h,d]=Jp(this.canvas,c?l.right:l.left,l.top),u=c?l.width:l.height,f=Math.max(16,parseFloat(e.fontSize)*o);r.save(),r.font=`italic ${f}px ${e.fontFamily}`,r.fillStyle=e.color,r.shadowColor=e.glowColor,r.shadowBlur=14*o,r.textBaseline="alphabetic";const p=e.centered?s.width/2:h*o;r.textAlign=e.centered?"center":"left",r.fillText(t,p,(d+u*.8)*a),r.restore()}s.toBlob(o=>{if(!o)return;const a=URL.createObjectURL(o),l=document.createElement("a");l.href=a,l.download=`Christmas-Tree-${this.themeId}.png`,document.body.appendChild(l),l.click(),l.remove(),setTimeout(()=>URL.revokeObjectURL(a),1500)},"image/png")}_lerpTheme(t){const e=1-Math.exp(-t*5.2),i=this.targetTheme,s=this._tmpVec;for(let a=0;a<5;a++)s.set(i.palette[a][0],i.palette[a][1],i.palette[a][2]),this.lerpState.palette[a].lerp(s,e);this.lerpState.starBody.lerp(s.set(...i.starBody),e),this.lerpState.starCore.lerp(s.set(...i.starCore),e),this.lerpState.skyBase.lerp(s.set(...i.skyBase),e),this.lerpState.skyGlow.lerp(s.set(...i.skyGlow),e),this.lerpState.floorHaze.lerp(s.set(...i.floorHaze),e),this.lerpState.ribbonColor.lerp(s.set(...i.ribbonColor),e),this.treeParticles.setLerpedTheme(this.lerpState.palette,this.lerpState.starBody,this.lerpState.starCore,this.lerpState.skyGlow);const r=this.compositeMat.uniforms,o=Math.min(1,t*3.5);this.lerpState.aurora1.lerp(s.set(...this.targetAurora.c1),o),this.lerpState.aurora2.lerp(s.set(...this.targetAurora.c2),o),this.lerpState.aurora3.lerp(s.set(...this.targetAurora.c3),o),this.lerpState.auroraBgTop.lerp(s.set(...this.targetAurora.bgTop),o),this.lerpState.auroraBgBot.lerp(s.set(...this.targetAurora.bgBot),o),r.u_skyBase.value.copy(this.lerpState.skyBase),r.u_skyGlow.value.copy(this.lerpState.skyGlow),r.u_floorHaze.value.copy(this.lerpState.floorHaze),r.u_aurora1.value.copy(this.lerpState.aurora1),r.u_aurora2.value.copy(this.lerpState.aurora2),r.u_aurora3.value.copy(this.lerpState.aurora3),r.u_auroraBgTop.value.copy(this.lerpState.auroraBgTop),r.u_auroraBgBot.value.copy(this.lerpState.auroraBgBot)}_updateCamera(t=!0){const e=Math.cos(this.pitch),i=Math.sin(this.pitch),s=Math.cos(this.yaw),r=Math.sin(this.yaw),o=this._isPortraitPhone()?5.15:4.25,a=t&&!this.mobile&&window.innerWidth>820?ln((this.camera.aspect-1.1)/.45,0,1):0,l=this.distance/(1+.12*a*(1-this.scatterFactor));this.camera.position.set(l*e*s,o+l*i,l*e*r),this.camera.lookAt(0,o,0)}setGesturePerformanceMode(t){this.gesturePerformanceMode=!!t}_resize(){const t=Math.max(1,this.canvas.clientWidth||window.innerWidth),e=Math.max(1,this.canvas.clientHeight||window.innerHeight),i=tl[this.quality]||tl.ultra,s=Math.min(window.devicePixelRatio||1,i.maxDpr),r=Math.min(this.maxTexSize||4096,4096),o=Math.min(i.maxDim,r);let a=Math.max(1,Math.round(t*s)),l=Math.max(1,Math.round(e*s));const c=Math.min(1,o/Math.max(a,l));a=Math.max(1,Math.round(a*c)),l=Math.max(1,Math.round(l*c));const h=this._isPortraitPhone();h!==this.lastPortrait&&(this.lastPortrait=h,this.targetDistance=this._defaultDistance()),!(a===this.renderW&&l===this.renderH)&&(this.renderW=a,this.renderH=l,this.renderer.setPixelRatio(1),this.renderer.setSize(a,l,!1),this._rebuildTargets(a,l),this.camera.aspect=a/l,this.camera.updateProjectionMatrix(),this.compositeMat.uniforms.u_aspect.value=a/l)}_renderFrame(t=!0){var s;const e=t&&this.photoFireworks.hasPhotos&&!this.fireworkCountdown;this.treeParticles.setTreeVisible(!e),this.ribbonMesh.mesh.visible=!e,this.renderer.setRenderTarget(this.mainTarget),this.renderer.setClearColor(0,1),this.renderer.clear(!0,!1,!1),this.renderer.render(this.scene,this.camera),this.bloomReady&&(this.extractMat.uniforms.u_scene.value=this.mainTarget.texture,this.quadMesh.material=this.extractMat,this.renderer.setRenderTarget(this.bloomA),this.renderer.clear(!0,!1,!1),this.renderer.render(this.postScene,this.postCamera),this.blurMat.uniforms.u_tex.value=this.bloomA.texture,this.blurMat.uniforms.u_step.value.set(1/this.bloomA.width,0),this.quadMesh.material=this.blurMat,this.renderer.setRenderTarget(this.bloomB),this.renderer.render(this.postScene,this.postCamera),this.blurMat.uniforms.u_tex.value=this.bloomB.texture,this.blurMat.uniforms.u_step.value.set(0,1/this.bloomB.height),this.renderer.setRenderTarget(this.bloomA),this.renderer.render(this.postScene,this.postCamera)),this.compositeMat.uniforms.u_scene.value=this.mainTarget.texture,this.compositeMat.uniforms.u_bloom.value=this.bloomReady?this.bloomA.texture:this.mainTarget.texture,this.quadMesh.material=this.compositeMat,this.renderer.setRenderTarget(null),this.renderer.render(this.postScene,this.postCamera);const i=!!((s=this.heartPhotoWall)!=null&&s.shouldRender());i&&this.heartPhotoWall.morph>.08&&(this.photoWall.group.visible=!1),!e&&(this.photoWall.shouldRender()||i)&&(this.renderer.clearDepth(),this.renderer.render(this.photoScene,this.camera)),t&&this.photoFireworks.scene.visible&&this.renderer.render(this.photoFireworks.scene,this.photoFireworks.camera)}_bindEvents(){this._onResize=()=>this._resize(),window.addEventListener("resize",this._onResize),this._onVisibility=()=>{this.lastTs=0},document.addEventListener("visibilitychange",this._onVisibility),this._onContextLost=t=>{t.preventDefault(),this.active=!1,this.onError("图形上下文丢失，请刷新页面重新加载星河。")},this.canvas.addEventListener("webglcontextlost",this._onContextLost),this._onPointerDown=t=>{try{this.canvas.setPointerCapture(t.pointerId)}catch{}if(this.dragging.set(t.pointerId,[t.clientX,t.clientY]),this.dragging.size===1?this.pointerDownMeta={x:t.clientX,y:t.clientY,t:performance.now(),moved:!1}:this.pointerDownMeta=null,this.dragging.size===2){const e=[...this.dragging.values()];this.lastPinchDist=Math.hypot(e[0][0]-e[1][0],e[0][1]-e[1][1])}},this._onPointerMove=t=>{if(!this.dragging.size&&this.heartWallActive&&this.heartPhotoWall){this._setPointerNDC(t.clientX,t.clientY);const r=this.heartPhotoWall.pickAtNDC(this.camera,this._ndc.x,this._ndc.y);this.heartPhotoWall.setHoveredSlot(r?r.slotIndex:-1)}if(!this.dragging.has(t.pointerId))return;const e=this.dragging.get(t.pointerId),i=t.clientX-e[0],s=t.clientY-e[1];if(this.dragging.set(t.pointerId,[t.clientX,t.clientY]),this.pointerDownMeta&&Math.hypot(t.clientX-this.pointerDownMeta.x,t.clientY-this.pointerDownMeta.y)>7&&(this.pointerDownMeta.moved=!0),this.dragging.size===1){const r=t.pointerType==="touch"||this.mobile?1:-1,o=Nl();this.targetYaw+=(o?s:i)*.0065*r,this.targetPitch=ln(this.targetPitch+(o?-i:s)*.0048,-.08,1.12)}else if(this.dragging.size===2){const r=[...this.dragging.values()],o=Math.hypot(r[0][0]-r[1][0],r[0][1]-r[1][1]);this.lastPinchDist&&(this.targetDistance=ln(this.targetDistance+(this.lastPinchDist-o)*.045,12,36)),this.lastPinchDist=o}},this._onPointerUp=t=>{var i;const e=this.pointerDownMeta;if(this.dragging.size===1&&e&&!e.moved&&performance.now()-e.t<320){t.type==="pointerup"&&this.onCanvasTap();let s=!1;if(this.heartWallActive&&((i=this.heartPhotoWall)!=null&&i.shouldRender())){this._setPointerNDC(t.clientX,t.clientY);const r=this.heartPhotoWall.pickAtNDC(this.camera,this._ndc.x,this._ndc.y);r&&(this.onHeartWallCardClick(r),s=!0)}if(!s&&this.photoWall.shouldRender()&&(this.mode==="SCATTER"||this.mode==="FOCUS")&&this.introProgress>=.72){this._setPointerNDC(t.clientX,t.clientY);const r=this.resolvePhotoAtNDC(this._ndc.x,this._ndc.y,4);this.mode==="FOCUS"?(this.exitFocus(),s=!0):r&&(s=this.focusPhoto(r))}s||this.triggerSparkAtClient(t.clientX,t.clientY)}this.dragging.delete(t.pointerId),this.dragging.size<2&&(this.lastPinchDist=0),this.dragging.size===0&&(this.pointerDownMeta=null)},this._onWheel=t=>{t.preventDefault(),this.targetDistance=ln(this.targetDistance+t.deltaY*.013,12,36)},this.canvas.addEventListener("pointerdown",this._onPointerDown),this.canvas.addEventListener("pointermove",this._onPointerMove),this.canvas.addEventListener("pointerup",this._onPointerUp),this.canvas.addEventListener("pointercancel",this._onPointerUp),this.canvas.addEventListener("lostpointercapture",this._onPointerUp),this.canvas.addEventListener("wheel",this._onWheel,{passive:!1})}_startLoop(){const t=e=>{var h,d;if(!this.active)return;if(this.rafId=requestAnimationFrame(t),document.hidden){this.lastTs=0;return}const i=this.lastTs?Math.min((e-this.lastTs)/1e3,.08):.016;if(this.lastTs=e,this.elapsed+=i,this.elapsed>=this.photoReleaseAt&&this.exitFocus(),this.introProgress<1&&(this.introElapsed+=i,this.introProgress=Math.min(1,this.introElapsed/this.introDuration),!this.introStarBurstDone&&this.introProgress>=.74&&(this.introStarBurstDone=!0,this.sparkBurst.trigger(this._crownVec,this.targetTheme.sparkColors),this.treeParticles.triggerPulse(this._crownVec)),!this.introUiRevealed&&this.introProgress>=.72&&(this.introUiRevealed=!0,this.onIntroReveal()),this.introProgress>=1&&!this.introCompleted&&(this.introCompleted=!0,this.onIntroComplete())),!this.dragging.size&&!this._handDetected&&this.autoRotate&&this.mode!=="FOCUS"&&!this.hoveredPhotoId&&!this.heartWallActive){const u=this.mode==="SCATTER"?.045:.08;this.targetYaw+=i*u}const s=1-Math.exp(-i*(this.introProgress<.9?3.2:11));this.yaw+=(this.targetYaw-this.yaw)*s,this.pitch+=(this.targetPitch-this.pitch)*s,this.distance+=(this.targetDistance-this.distance)*s;const r=this.mode==="SCATTER"||this.mode==="FOCUS"&&this.modeBeforeFocus==="SCATTER"?1:0;this.scatterFactor+=(r-this.scatterFactor)*(1-Math.exp(-i*3.4));const o=this.introCompleted&&this.scatterFactor<.03;this._advanceCountdown(i,o);const a=o&&!this.fireworkCountdown;this.photoFireworks.update(i,a,this.renderW,this.renderH,this.targetTheme.accent),this._lerpTheme(i),this._updateCamera();const l=this.renderH*.5/Math.tan(47*Math.PI/360);this.heartWallMix+=((this.heartWallActive?1:0)-this.heartWallMix)*(1-Math.exp(-i*3)),this.townMix+=((this.townActive?1:0)-this.townMix)*(1-Math.exp(-i*4)),this.compositeMat.uniforms.u_heartWallMix.value=this.heartWallMix,this.compositeMat.uniforms.u_townMix.value=this.townMix,this.compositeMat.uniforms.u_time.value=this.elapsed,(h=this.santaSleigh)==null||h.update(this.elapsed,i),this._updateTree(i,l),this.sparkBurst.update(i,l);for(const u of this.shootingStars)u.update(i,this.camera,this.introProgress,this.lerpState.ribbonColor);this.photoWall.update(i,this.elapsed,this.camera,this.mode,this.focusedPhotoId,this.scatterFactor,this.introProgress,this.hoveredPhotoId),(d=this.heartPhotoWall)==null||d.update(i,this.elapsed,this.camera),this._renderFrame(),this._firstFrameRendered||(this._firstFrameRendered=!0,this.onFirstFrame()),this.fpsFrames++;const c=e-this.fpsWindowStart;c>=500&&(this.currentFps=Math.round(this.fpsFrames*1e3/c),this.fpsFrames=0,this.fpsWindowStart=e,this._emitStatus())};this.rafId=requestAnimationFrame(t)}dispose(){var t,e,i,s;this.active=!1,cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this._onResize),document.removeEventListener("visibilitychange",this._onVisibility),this.canvas.removeEventListener("webglcontextlost",this._onContextLost),this.canvas.removeEventListener("pointerdown",this._onPointerDown),this.canvas.removeEventListener("pointermove",this._onPointerMove),this.canvas.removeEventListener("pointerup",this._onPointerUp),this.canvas.removeEventListener("pointercancel",this._onPointerUp),this.canvas.removeEventListener("lostpointercapture",this._onPointerUp),this.canvas.removeEventListener("wheel",this._onWheel),(t=this.mainTarget)==null||t.dispose(),(e=this.bloomA)==null||e.dispose(),(i=this.bloomB)==null||i.dispose(),this.extractMat.dispose(),this.blurMat.dispose(),this.compositeMat.dispose(),this.quadMesh.geometry.dispose(),this.treeParticles.dispose(),this.ribbonMesh.dispose(),this.sparkBurst.dispose();for(const r of this.shootingStars)r.dispose();this.photoWall.dispose(),(s=this.heartPhotoWall)==null||s.dispose(),this.photoFireworks.dispose(),this.renderer.dispose()}}var $r=typeof self<"u"?self:{};function zg(n,t){t:{for(var e=["CLOSURE_FLAGS"],i=$r,s=0;s<e.length;s++)if((i=i[e[s]])==null){e=null;break t}e=i}return(n=e&&e[n])!=null?n:t}function Is(){throw Error("Invalid UTF8")}function t0(n,t){return t=String.fromCharCode.apply(null,t),n==null?t:n+t}let rl,ah;const sb=typeof TextDecoder<"u";let rb;const ob=typeof TextEncoder<"u";function Hg(n){if(ob)n=(rb||(rb=new TextEncoder)).encode(n);else{let e=0;const i=new Uint8Array(3*n.length);for(let s=0;s<n.length;s++){var t=n.charCodeAt(s);if(t<128)i[e++]=t;else{if(t<2048)i[e++]=t>>6|192;else{if(t>=55296&&t<=57343){if(t<=56319&&s<n.length){const r=n.charCodeAt(++s);if(r>=56320&&r<=57343){t=1024*(t-55296)+r-56320+65536,i[e++]=t>>18|240,i[e++]=t>>12&63|128,i[e++]=t>>6&63|128,i[e++]=63&t|128;continue}s--}t=65533}i[e++]=t>>12|224,i[e++]=t>>6&63|128}i[e++]=63&t|128}}n=e===i.length?i:i.subarray(0,e)}return n}function Gg(n){$r.setTimeout((()=>{throw n}),0)}var Nu,ab=zg(610401301,!1),e0=zg(748402147,!0);function n0(){var n=$r.navigator;return n&&(n=n.userAgent)?n:""}const i0=$r.navigator;function tc(n){return tc[" "](n),n}Nu=i0&&i0.userAgentData||null,tc[" "]=function(){};const Vg={};let Vo=null;function lb(n){const t=n.length;let e=3*t/4;e%3?e=Math.floor(e):"=.".indexOf(n[t-1])!=-1&&(e="=.".indexOf(n[t-2])!=-1?e-2:e-1);const i=new Uint8Array(e);let s=0;return(function(r,o){function a(c){for(;l<r.length;){const h=r.charAt(l++),d=Vo[h];if(d!=null)return d;if(!/^[\s\xa0]*$/.test(h))throw Error("Unknown base64 encoding at char: "+h)}return c}Wg();let l=0;for(;;){const c=a(-1),h=a(0),d=a(64),u=a(64);if(u===64&&c===-1)break;o(c<<2|h>>4),d!=64&&(o(h<<4&240|d>>2),u!=64&&o(d<<6&192|u))}})(n,(function(r){i[s++]=r})),s!==e?i.subarray(0,s):i}function Wg(){if(!Vo){Vo={};var n="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),t=["+/=","+/","-_=","-_.","-_"];for(let e=0;e<5;e++){const i=n.concat(t[e].split(""));Vg[e]=i;for(let s=0;s<i.length;s++){const r=i[s];Vo[r]===void 0&&(Vo[r]=s)}}}}var cb=typeof Uint8Array<"u",Xg=!(!(ab&&Nu&&Nu.brands.length>0)&&(n0().indexOf("Trident")!=-1||n0().indexOf("MSIE")!=-1))&&typeof btoa=="function";const s0=/[-_.]/g,hb={"-":"+",_:"/",".":"="};function ub(n){return hb[n]||""}function qg(n){if(!Xg)return lb(n);n=s0.test(n)?n.replace(s0,ub):n,n=atob(n);const t=new Uint8Array(n.length);for(let e=0;e<n.length;e++)t[e]=n.charCodeAt(e);return t}function Cd(n){return cb&&n!=null&&n instanceof Uint8Array}var Kr={};function Zs(){return db||(db=new Mi(null,Kr))}function Pd(n){Yg(Kr);var t=n.g;return(t=t==null||Cd(t)?t:typeof t=="string"?qg(t):null)==null?t:n.g=t}var Mi=class{h(){return new Uint8Array(Pd(this)||0)}constructor(n,t){if(Yg(t),this.g=n,n!=null&&n.length===0)throw Error("ByteString should be constructed with non-empty values")}};let db,fb;function Yg(n){if(n!==Kr)throw Error("illegal external caller")}function jg(n,t){n.__closure__error__context__984382||(n.__closure__error__context__984382={}),n.__closure__error__context__984382.severity=t}function Ou(n){return jg(n=Error(n),"warning"),n}function Zr(n,t){if(n!=null){var e=fb??(fb={}),i=e[n]||0;i>=t||(e[n]=i+1,jg(n=Error(),"incident"),Gg(n))}}function uo(){return typeof BigInt=="function"}var fo=typeof Symbol=="function"&&typeof Symbol()=="symbol";function Ai(n,t,e=!1){return typeof Symbol=="function"&&typeof Symbol()=="symbol"?e&&Symbol.for&&n?Symbol.for(n):n!=null?Symbol(n):Symbol():t}var pb=Ai("jas",void 0,!0),r0=Ai(void 0,"0di"),ko=Ai(void 0,"1oa"),Ln=Ai(void 0,Symbol()),mb=Ai(void 0,"0ub"),gb=Ai(void 0,"0ubs"),zu=Ai(void 0,"0ubsb"),_b=Ai(void 0,"0actk"),Jr=Ai("m_m","Pa",!0),o0=Ai();const $g={Ga:{value:0,configurable:!0,writable:!0,enumerable:!1}},Kg=Object.defineProperties,Lt=fo?pb:"Ga";var er;const a0=[];function ma(n,t){fo||Lt in n||Kg(n,$g),n[Lt]|=t}function qe(n,t){fo||Lt in n||Kg(n,$g),n[Lt]=t}function ga(n){return ma(n,34),n}function aa(n){return ma(n,8192),n}qe(a0,7),er=Object.freeze(a0);var Qr={};function Dn(n,t){return t===void 0?n.h!==Js&&!!(2&(0|n.v[Lt])):!!(2&t)&&n.h!==Js}const Js={};function Rd(n,t){if(n!=null){if(typeof n=="string")n=n?new Mi(n,Kr):Zs();else if(n.constructor!==Mi)if(Cd(n))n=n.length?new Mi(new Uint8Array(n),Kr):Zs();else{if(!t)throw Error();n=void 0}}return n}class l0{constructor(t,e,i){this.g=t,this.h=e,this.l=i}next(){const t=this.g.next();return t.done||(t.value=this.h.call(this.l,t.value)),t}[Symbol.iterator](){return this}}var vb=Object.freeze({});function Zg(n,t,e){const i=128&t?0:-1,s=n.length;var r;(r=!!s)&&(r=(r=n[s-1])!=null&&typeof r=="object"&&r.constructor===Object);const o=s+(r?-1:0);for(t=128&t?1:0;t<o;t++)e(t-i,n[t]);if(r){n=n[s-1];for(const a in n)!isNaN(a)&&e(+a,n[a])}}var Jg={};function po(n){return 128&n?Jg:void 0}function ec(n){return n.Na=!0,n}var yb=ec((n=>typeof n=="number")),c0=ec((n=>typeof n=="string")),xb=ec((n=>typeof n=="boolean")),nc=typeof $r.BigInt=="function"&&typeof $r.BigInt(0)=="bigint";function In(n){var t=n;if(c0(t)){if(!/^\s*(?:-?[1-9]\d*|0)?\s*$/.test(t))throw Error(String(t))}else if(yb(t)&&!Number.isSafeInteger(t))throw Error(String(t));return nc?BigInt(n):n=xb(n)?n?"1":"0":c0(n)?n.trim()||"0":String(n)}var Hu=ec((n=>nc?n>=Mb&&n<=bb:n[0]==="-"?h0(n,Sb):h0(n,wb)));const Sb=Number.MIN_SAFE_INTEGER.toString(),Mb=nc?BigInt(Number.MIN_SAFE_INTEGER):void 0,wb=Number.MAX_SAFE_INTEGER.toString(),bb=nc?BigInt(Number.MAX_SAFE_INTEGER):void 0;function h0(n,t){if(n.length>t.length)return!1;if(n.length<t.length||n===t)return!0;for(let e=0;e<n.length;e++){const i=n[e],s=t[e];if(i>s)return!1;if(i<s)return!0}}const Eb=typeof Uint8Array.prototype.slice=="function";let Tb,Te=0,Fe=0;function u0(n){const t=n>>>0;Te=t,Fe=(n-t)/4294967296>>>0}function to(n){if(n<0){u0(-n);const[t,e]=Dd(Te,Fe);Te=t>>>0,Fe=e>>>0}else u0(n)}function Ld(n){const t=Tb||(Tb=new DataView(new ArrayBuffer(8)));t.setFloat32(0,+n,!0),Fe=0,Te=t.getUint32(0,!0)}function Qg(n,t){const e=4294967296*t+(n>>>0);return Number.isSafeInteger(e)?e:la(n,t)}function Ab(n,t){return In(uo()?BigInt.asUintN(64,(BigInt(t>>>0)<<BigInt(32))+BigInt(n>>>0)):la(n,t))}function t1(n,t){return uo()?In(BigInt.asIntN(64,(BigInt.asUintN(32,BigInt(t))<<BigInt(32))+BigInt.asUintN(32,BigInt(n)))):In(Id(n,t))}function la(n,t){if(n>>>=0,(t>>>=0)<=2097151)var e=""+(4294967296*t+n);else uo()?e=""+(BigInt(t)<<BigInt(32)|BigInt(n)):(n=(16777215&n)+6777216*(e=16777215&(n>>>24|t<<8))+6710656*(t=t>>16&65535),e+=8147497*t,t*=2,n>=1e7&&(e+=n/1e7>>>0,n%=1e7),e>=1e7&&(t+=e/1e7>>>0,e%=1e7),e=t+d0(e)+d0(n));return e}function d0(n){return n=String(n),"0000000".slice(n.length)+n}function Id(n,t){if(2147483648&t)if(uo())n=""+(BigInt(0|t)<<BigInt(32)|BigInt(n>>>0));else{const[e,i]=Dd(n,t);n="-"+la(e,i)}else n=la(n,t);return n}function ic(n){if(n.length<16)to(Number(n));else if(uo())n=BigInt(n),Te=Number(n&BigInt(4294967295))>>>0,Fe=Number(n>>BigInt(32)&BigInt(4294967295));else{const t=+(n[0]==="-");Fe=Te=0;const e=n.length;for(let i=t,s=(e-t)%6+t;s<=e;i=s,s+=6){const r=Number(n.slice(i,s));Fe*=1e6,Te=1e6*Te+r,Te>=4294967296&&(Fe+=Math.trunc(Te/4294967296),Fe>>>=0,Te>>>=0)}if(t){const[i,s]=Dd(Te,Fe);Te=i,Fe=s}}}function Dd(n,t){return t=~t,n?n=1+~n:t+=1,[n,t]}function ri(n){return Array.prototype.slice.call(n)}const _a=typeof BigInt=="function"?BigInt.asIntN:void 0,Cb=typeof BigInt=="function"?BigInt.asUintN:void 0,Qs=Number.isSafeInteger,sc=Number.isFinite,eo=Math.trunc,Pb=In(0);function Wo(n){if(n!=null&&typeof n!="number")throw Error(`Value of float/double field must be a number, found ${typeof n}: ${n}`);return n}function yi(n){return n==null||typeof n=="number"?n:n==="NaN"||n==="Infinity"||n==="-Infinity"?Number(n):void 0}function ca(n){if(n!=null&&typeof n!="boolean"){var t=typeof n;throw Error(`Expected boolean but got ${t!="object"?t:n?Array.isArray(n)?"array":t:"null"}: ${n}`)}return n}function e1(n){return n==null||typeof n=="boolean"?n:typeof n=="number"?!!n:void 0}const Rb=/^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;function va(n){switch(typeof n){case"bigint":return!0;case"number":return sc(n);case"string":return Rb.test(n);default:return!1}}function mo(n){if(n==null)return n;if(typeof n=="string"&&n)n=+n;else if(typeof n!="number")return;return sc(n)?0|n:void 0}function n1(n){if(n==null)return n;if(typeof n=="string"&&n)n=+n;else if(typeof n!="number")return;return sc(n)?n>>>0:void 0}function i1(n){const t=n.length;return(n[0]==="-"?t<20||t===20&&n<="-9223372036854775808":t<19||t===19&&n<="9223372036854775807")?n:(ic(n),Id(Te,Fe))}function Ud(n){if(n=eo(n),!Qs(n)){to(n);var t=Te,e=Fe;(n=2147483648&e)&&(e=~e>>>0,(t=1+~t>>>0)==0&&(e=e+1>>>0)),n=typeof(t=Qg(t,e))=="number"?n?-t:t:n?"-"+t:t}return n}function s1(n){var t=eo(Number(n));return Qs(t)?String(t):((t=n.indexOf("."))!==-1&&(n=n.substring(0,t)),i1(n))}function r1(n){var t=eo(Number(n));return Qs(t)?In(t):((t=n.indexOf("."))!==-1&&(n=n.substring(0,t)),uo()?In(_a(64,BigInt(n))):In(i1(n)))}function o1(n){return Qs(n)?n=In(Ud(n)):(n=eo(n),Qs(n)?n=String(n):(to(n),n=Id(Te,Fe)),n=In(n)),n}function Ol(n){const t=typeof n;return n==null?n:t==="bigint"?In(_a(64,n)):va(n)?t==="string"?r1(n):o1(n):void 0}function a1(n){if(typeof n!="string")throw Error();return n}function ya(n){if(n!=null&&typeof n!="string")throw Error();return n}function sn(n){return n==null||typeof n=="string"?n:void 0}function kd(n,t,e,i){return n!=null&&n[Jr]===Qr?n:Array.isArray(n)?((i=(e=0|n[Lt])|32&i|2&i)!==e&&qe(n,i),new t(n)):(e?2&i?((n=t[r0])||(ga((n=new t).v),n=t[r0]=n),t=n):t=new t:t=void 0,t)}function Lb(n,t,e){if(t)t:{if(!va(t=n))throw Ou("int64");switch(typeof t){case"string":t=r1(t);break t;case"bigint":t=In(_a(64,t));break t;default:t=o1(t)}}else t=Ol(n);return(n=t)==null?e?Pb:void 0:n}const Ib={};let Db=(function(){try{return tc(new class extends Map{constructor(){super()}}),!1}catch{return!0}})();class lh{constructor(){this.g=new Map}get(t){return this.g.get(t)}set(t,e){return this.g.set(t,e),this.size=this.g.size,this}delete(t){return t=this.g.delete(t),this.size=this.g.size,t}clear(){this.g.clear(),this.size=this.g.size}has(t){return this.g.has(t)}entries(){return this.g.entries()}keys(){return this.g.keys()}values(){return this.g.values()}forEach(t,e){return this.g.forEach(t,e)}[Symbol.iterator](){return this.entries()}}const Ub=Db?(Object.setPrototypeOf(lh.prototype,Map.prototype),Object.defineProperties(lh.prototype,{size:{value:0,configurable:!0,enumerable:!0,writable:!0}}),lh):class extends Map{constructor(){super()}};function f0(n){return n}function ch(n){if(2&n.J)throw Error("Cannot mutate an immutable Map")}var Zi=class extends Ub{constructor(n,t,e=f0,i=f0){super(),this.J=0|n[Lt],this.K=t,this.S=e,this.fa=this.K?kb:i;for(let s=0;s<n.length;s++){const r=n[s],o=e(r[0],!1,!0);let a=r[1];t?a===void 0&&(a=null):a=i(r[1],!1,!0,void 0,void 0,this.J),super.set(o,a)}}V(n){return aa(Array.from(super.entries(),n))}clear(){ch(this),super.clear()}delete(n){return ch(this),super.delete(this.S(n,!0,!1))}entries(){if(this.K){var n=super.keys();n=new l0(n,Fb,this)}else n=super.entries();return n}values(){if(this.K){var n=super.keys();n=new l0(n,Zi.prototype.get,this)}else n=super.values();return n}forEach(n,t){this.K?super.forEach(((e,i,s)=>{n.call(t,s.get(i),i,s)})):super.forEach(n,t)}set(n,t){return ch(this),(n=this.S(n,!0,!1))==null?this:t==null?(super.delete(n),this):super.set(n,this.fa(t,!0,!0,this.K,!1,this.J))}Ma(n){const t=this.S(n[0],!1,!0);n=n[1],n=this.K?n===void 0?null:n:this.fa(n,!1,!0,void 0,!1,this.J),super.set(t,n)}has(n){return super.has(this.S(n,!1,!1))}get(n){n=this.S(n,!1,!1);const t=super.get(n);if(t!==void 0){var e=this.K;return e?((e=this.fa(t,!1,!0,e,this.ra,this.J))!==t&&super.set(n,e),e):t}}[Symbol.iterator](){return this.entries()}};function kb(n,t,e,i,s,r){return n=kd(n,i,e,r),s&&(n=Bd(n)),n}function Fb(n){return[n,this.get(n)]}let Bb;function p0(){return Bb||(Bb=new Zi(ga([]),void 0,void 0,void 0,Ib))}function rc(n){return Ln?n[Ln]:void 0}function zl(n,t){for(const e in n)!isNaN(e)&&t(n,+e,n[e])}Zi.prototype.toJSON=void 0;var Gu=class{};const Nb={Ka:!0};function Ob(n,t){t<100||Zr(gb,1)}function oc(n,t,e,i){const s=i!==void 0;i=!!i;var r,o=Ln;!s&&fo&&o&&(r=n[o])&&zl(r,Ob),o=[];var a=n.length;let l;r=4294967295;let c=!1;const h=!!(64&t),d=h?128&t?0:-1:void 0;1&t||(l=a&&n[a-1],l!=null&&typeof l=="object"&&l.constructor===Object?r=--a:l=void 0,!h||128&t||s||(c=!0,r=r-d+d)),t=void 0;for(var u=0;u<a;u++){let f=n[u];if(f!=null&&(f=e(f,i))!=null)if(h&&u>=r){const p=u-d;(t??(t={}))[p]=f}else o[u]=f}if(l)for(let f in l){if((a=l[f])==null||(a=e(a,i))==null)continue;let p;u=+f,h&&!Number.isNaN(u)&&(p=u+d)<r?o[p]=a:(t??(t={}))[f]=a}return t&&(c?o.push(t):o[r]=t),s&&Ln&&(n=rc(n))&&n instanceof Gu&&(o[Ln]=(function(f){const p=new Gu;return zl(f,((g,_,m)=>{p[_]=ri(m)})),p.da=f.da,p})(n)),o}function zb(n){return n[0]=ha(n[0]),n[1]=ha(n[1]),n}function ha(n){switch(typeof n){case"number":return Number.isFinite(n)?n:""+n;case"bigint":return Hu(n)?Number(n):""+n;case"boolean":return n?1:0;case"object":if(Array.isArray(n)){var t=0|n[Lt];return n.length===0&&1&t?void 0:oc(n,t,ha)}if(n!=null&&n[Jr]===Qr)return l1(n);if(n instanceof Mi){if((t=n.g)==null)n="";else if(typeof t=="string")n=t;else{if(Xg){for(var e="",i=0,s=t.length-10240;i<s;)e+=String.fromCharCode.apply(null,t.subarray(i,i+=10240));e+=String.fromCharCode.apply(null,i?t.subarray(i):t),t=btoa(e)}else{e===void 0&&(e=0),Wg(),e=Vg[e],i=Array(Math.floor(t.length/3)),s=e[64]||"";let c=0,h=0;for(;c<t.length-2;c+=3){var r=t[c],o=t[c+1],a=t[c+2],l=e[r>>2];r=e[(3&r)<<4|o>>4],o=e[(15&o)<<2|a>>6],a=e[63&a],i[h++]=l+r+o+a}switch(l=0,a=s,t.length-c){case 2:a=e[(15&(l=t[c+1]))<<2]||s;case 1:t=t[c],i[h]=e[t>>2]+e[(3&t)<<4|l>>4]+a+s}t=i.join("")}n=n.g=t}return n}return n instanceof Zi?n=n.size!==0?n.V(zb):void 0:void 0}return n}let Hb,Gb;function l1(n){return oc(n=n.v,0|n[Lt],ha)}function Ws(n,t){return c1(n,t[0],t[1])}function c1(n,t,e,i=0){if(n==null){var s=32;e?(n=[e],s|=128):n=[],t&&(s=-16760833&s|(1023&t)<<14)}else{if(!Array.isArray(n))throw Error("narr");if(s=0|n[Lt],e0&&1&s)throw Error("rfarr");if(2048&s&&!(2&s)&&(function(){if(e0)throw Error("carr");Zr(_b,5)})(),256&s)throw Error("farr");if(64&s)return(s|i)!==s&&qe(n,s|i),n;if(e&&(s|=128,e!==n[0]))throw Error("mid");t:{s|=64;var r=(e=n).length;if(r){var o=r-1;const l=e[o];if(l!=null&&typeof l=="object"&&l.constructor===Object){if((o-=t=128&s?0:-1)>=1024)throw Error("pvtlmt");for(var a in l)(r=+a)<o&&(e[r+t]=l[a],delete l[a]);s=-16760833&s|(1023&o)<<14;break t}}if(t){if((a=Math.max(t,r-(128&s?0:-1)))>1024)throw Error("spvt");s=-16760833&s|(1023&a)<<14}}}return qe(n,64|s|i),n}function Vb(n,t){if(typeof n!="object")return n;if(Array.isArray(n)){var e=0|n[Lt];return n.length===0&&1&e?void 0:m0(n,e,t)}if(n!=null&&n[Jr]===Qr)return g0(n);if(n instanceof Zi){if(2&(t=n.J))return n;if(!n.size)return;if(e=ga(n.V()),n.K)for(n=0;n<e.length;n++){const i=e[n];let s=i[1];s=s==null||typeof s!="object"?void 0:s!=null&&s[Jr]===Qr?g0(s):Array.isArray(s)?m0(s,0|s[Lt],!!(32&t)):void 0,i[1]=s}return e}return n instanceof Mi?n:void 0}function m0(n,t,e){return 2&t||(!e||4096&t||16&t?n=go(n,t,!1,e&&!(16&t)):(ma(n,34),4&t&&Object.freeze(n))),n}function Fd(n,t,e){return n=new n.constructor(t),e&&(n.h=Js),n.m=Js,n}function g0(n){const t=n.v,e=0|t[Lt];return Dn(n,e)?n:Nd(n,t,e)?Fd(n,t):go(t,e)}function go(n,t,e,i){return i??(i=!!(34&t)),n=oc(n,t,Vb,i),i=32,e&&(i|=2),qe(n,t=16769217&t|i),n}function Bd(n){const t=n.v,e=0|t[Lt];return Dn(n,e)?Nd(n,t,e)?Fd(n,t,!0):new n.constructor(go(t,e,!1)):n}function _o(n){if(n.h!==Js)return!1;var t=n.v;return ma(t=go(t,0|t[Lt]),2048),n.v=t,n.h=void 0,n.m=void 0,!0}function vo(n){if(!_o(n)&&Dn(n,0|n.v[Lt]))throw Error()}function nr(n,t){t===void 0&&(t=0|n[Lt]),32&t&&!(4096&t)&&qe(n,4096|t)}function Nd(n,t,e){return!!(2&e)||!(!(32&e)||4096&e)&&(qe(t,2|e),n.h=Js,!0)}const h1=In(0),cs={};function Ce(n,t,e,i,s){if((t=Ji(n.v,t,e,s))!==null||i&&n.m!==Js)return t}function Ji(n,t,e,i){if(t===-1)return null;const s=t+(e?0:-1),r=n.length-1;let o,a;if(!(r<1+(e?0:-1))){if(s>=r)if(o=n[r],o!=null&&typeof o=="object"&&o.constructor===Object)e=o[t],a=!0;else{if(s!==r)return;e=o}else e=n[s];if(i&&e!=null){if((i=i(e))==null)return i;if(!Object.is(i,e))return a?o[t]=i:n[s]=i,i}return e}}function pe(n,t,e,i){vo(n),Ge(n=n.v,0|n[Lt],t,e,i)}function Ge(n,t,e,i,s){const r=e+(s?0:-1);var o=n.length-1;if(o>=1+(s?0:-1)&&r>=o){const a=n[o];if(a!=null&&typeof a=="object"&&a.constructor===Object)return a[e]=i,t}return r<=o?(n[r]=i,t):(i!==void 0&&(e>=(o=(t??(t=0|n[Lt]))>>14&1023||536870912)?i!=null&&(n[o+(s?0:-1)]={[e]:i}):n[r]=i),t)}function Os(){return vb===void 0?2:4}function zs(n,t,e,i,s){let r=n.v,o=0|r[Lt];i=Dn(n,o)?1:i,s=!!s||i===3,i===2&&_o(n)&&(r=n.v,o=0|r[Lt]);let a=(n=Od(r,t))===er?7:0|n[Lt],l=zd(a,o);var c=!(4&l);if(c){4&l&&(n=ri(n),a=0,l=qs(l,o),o=Ge(r,o,t,n));let h=0,d=0;for(;h<n.length;h++){const u=e(n[h]);u!=null&&(n[d++]=u)}d<h&&(n.length=d),e=-513&(4|l),l=e&=-1025,l&=-4097}return l!==a&&(qe(n,l),2&l&&Object.freeze(n)),u1(n,l,r,o,t,i,c,s)}function u1(n,t,e,i,s,r,o,a){let l=t;return r===1||r===4&&(2&t||!(16&t)&&32&i)?Xs(t)||((t|=!n.length||o&&!(4096&t)||32&i&&!(4096&t||16&t)?2:256)!==l&&qe(n,t),Object.freeze(n)):(r===2&&Xs(t)&&(n=ri(n),l=0,t=qs(t,i),i=Ge(e,i,s,n)),Xs(t)||(a||(t|=16),t!==l&&qe(n,t))),2&t||!(4096&t||16&t)||nr(e,i),n}function Od(n,t,e){return n=Ji(n,t,e),Array.isArray(n)?n:er}function zd(n,t){return 2&t&&(n|=2),1|n}function Xs(n){return!!(2&n)&&!!(4&n)||!!(256&n)}function d1(n){return Rd(n,!0)}function f1(n){n=ri(n);for(let t=0;t<n.length;t++){const e=n[t]=ri(n[t]);Array.isArray(e[1])&&(e[1]=ga(e[1]))}return aa(n)}function ms(n,t,e,i){vo(n),Ge(n=n.v,0|n[Lt],t,(i==="0"?Number(e)===0:e===i)?void 0:e)}function yo(n,t,e){if(2&t)throw Error();const i=po(t);let s=Od(n,e,i),r=s===er?7:0|s[Lt],o=zd(r,t);return(2&o||Xs(o)||16&o)&&(o===r||Xs(o)||qe(s,o),s=ri(s),r=0,o=qs(o,t),Ge(n,t,e,s,i)),o&=-13,o!==r&&qe(s,o),s}function hh(n,t){var e=s2;return Gd(Hd(n=n.v),n,void 0,e)===t?t:-1}function Hd(n){if(fo)return n[ko]??(n[ko]=new Map);if(ko in n)return n[ko];const t=new Map;return Object.defineProperty(n,ko,{value:t}),t}function p1(n,t,e,i,s){const r=Hd(n),o=Gd(r,n,t,e,s);return o!==i&&(o&&(t=Ge(n,t,o,void 0,s)),r.set(e,i)),t}function Gd(n,t,e,i,s){let r=n.get(i);if(r!=null)return r;r=0;for(let o=0;o<i.length;o++){const a=i[o];Ji(t,a,s)!=null&&(r!==0&&(e=Ge(t,e,r,void 0,s)),r=a)}return n.set(i,r),r}function Vd(n,t,e){let i=0|n[Lt];const s=po(i),r=Ji(n,e,s);let o;if(r!=null&&r[Jr]===Qr){if(!Dn(r))return _o(r),r.v;o=r.v}else Array.isArray(r)&&(o=r);if(o){const a=0|o[Lt];2&a&&(o=go(o,a))}return o=Ws(o,t),o!==r&&Ge(n,i,e,o,s),o}function m1(n,t,e,i,s){let r=!1;if((i=Ji(n,i,s,(o=>{const a=kd(o,e,!1,t);return r=a!==o&&a!=null,a})))!=null)return r&&!Dn(i)&&nr(n,t),i}function re(n,t,e,i){let s=n.v,r=0|s[Lt];if((t=m1(s,r,t,e,i))==null)return t;if(r=0|s[Lt],!Dn(n,r)){const o=Bd(t);o!==t&&(_o(n)&&(s=n.v,r=0|s[Lt]),r=Ge(s,r,e,t=o,i),nr(s,r))}return t}function g1(n,t,e,i,s,r,o,a){var l=Dn(n,e);r=l?1:r,o=!!o||r===3,l=a&&!l,(r===2||l)&&_o(n)&&(e=0|(t=n.v)[Lt]);var c=(n=Od(t,s))===er?7:0|n[Lt],h=zd(c,e);if(a=!(4&h)){var d=n,u=e;const f=!!(2&h);f&&(u|=2);let p=!f,g=!0,_=0,m=0;for(;_<d.length;_++){const w=kd(d[_],i,!1,u);if(w instanceof i){if(!f){const x=Dn(w);p&&(p=!x),g&&(g=x)}d[m++]=w}}m<_&&(d.length=m),h|=4,h=g?-4097&h:4096|h,h=p?8|h:-9&h}if(h!==c&&(qe(n,h),2&h&&Object.freeze(n)),l&&!(8&h||!n.length&&(r===1||r===4&&(2&h||!(16&h)&&32&e)))){for(Xs(h)&&(n=ri(n),h=qs(h,e),e=Ge(t,e,s,n)),i=n,l=h,c=0;c<i.length;c++)(d=i[c])!==(h=Bd(d))&&(i[c]=h);l|=8,qe(n,h=l=i.length?4096|l:-4097&l)}return u1(n,h,t,e,s,r,a,o)}function Qi(n,t,e){const i=n.v;return g1(n,i,0|i[Lt],t,e,Os(),!1,!0)}function _1(n){return n==null&&(n=void 0),n}function zt(n,t,e,i,s){return pe(n,e,i=_1(i),s),i&&!Dn(i)&&nr(n.v),n}function Zo(n,t,e,i){t:{var s=i=_1(i);vo(n);const r=n.v;let o=0|r[Lt];if(s==null){const a=Hd(r);if(Gd(a,r,o,e)!==t)break t;a.set(e,0)}else o=p1(r,o,e,t);Ge(r,o,t,s)}i&&!Dn(i)&&nr(n.v)}function qs(n,t){return-273&(2&t?2|n:-3&n)}function Wd(n,t,e,i){var s=i;vo(n),n=g1(n,i=n.v,0|i[Lt],e,t,2,!0),s=s??new e,n.push(s),t=e=n===er?7:0|n[Lt],(s=Dn(s))?(e&=-9,n.length===1&&(e&=-4097)):e|=4096,e!==t&&qe(n,e),s||nr(i)}function jn(n,t,e){return mo(Ce(n,t,void 0,e))}function De(n,t){return Ce(n,t,void 0,void 0,yi)??0}function ts(n,t,e){if(e!=null){if(typeof e!="number"||!sc(e))throw Ou("int32");e|=0}pe(n,t,e)}function Bt(n,t,e){pe(n,t,Wo(e))}function Un(n,t,e){ms(n,t,ya(e),"")}function Hl(n,t,e){{vo(n);const o=n.v;let a=0|o[Lt];if(e==null)Ge(o,a,t);else{var i=n=e===er?7:0|e[Lt],s=Xs(n),r=s||Object.isFrozen(e);for(s||(n=0),r||(e=ri(e),i=0,n=qs(n,a),r=!1),n|=5,n|=(4&n?512&n?512:1024&n?1024:0:void 0)??1024,s=0;s<e.length;s++){const l=e[s],c=a1(l);Object.is(l,c)||(r&&(e=ri(e),i=0,n=qs(n,a),r=!1),e[s]=c)}n!==i&&(r&&(e=ri(e),n=qs(n,a)),qe(e,n)),Ge(o,a,t,e)}}}function ac(n,t,e){vo(n),zs(n,t,sn,2,!0).push(a1(e))}var Ar=class{constructor(n,t,e){if(this.buffer=n,e&&!t)throw Error();this.g=t}};function Xd(n,t){if(typeof n=="string")return new Ar(qg(n),t);if(Array.isArray(n))return new Ar(new Uint8Array(n),t);if(n.constructor===Uint8Array)return new Ar(n,!1);if(n.constructor===ArrayBuffer)return n=new Uint8Array(n),new Ar(n,!1);if(n.constructor===Mi)return t=Pd(n)||new Uint8Array(0),new Ar(t,!0,n);if(n instanceof Uint8Array)return n=n.constructor===Uint8Array?n:new Uint8Array(n.buffer,n.byteOffset,n.byteLength),new Ar(n,!1);throw Error()}function qd(n,t){let e,i=0,s=0,r=0;const o=n.h;let a=n.g;do e=o[a++],i|=(127&e)<<r,r+=7;while(r<32&&128&e);if(r>32)for(s|=(127&e)>>4,r=3;r<32&&128&e;r+=7)e=o[a++],s|=(127&e)<<r;if(Ys(n,a),!(128&e))return t(i>>>0,s>>>0);throw Error()}function Yd(n){let t=0,e=n.g;const i=e+10,s=n.h;for(;e<i;){const r=s[e++];if(t|=r,(128&r)==0)return Ys(n,e),!!(127&t)}throw Error()}function Ms(n){const t=n.h;let e=n.g,i=t[e++],s=127&i;if(128&i&&(i=t[e++],s|=(127&i)<<7,128&i&&(i=t[e++],s|=(127&i)<<14,128&i&&(i=t[e++],s|=(127&i)<<21,128&i&&(i=t[e++],s|=i<<28,128&i&&128&t[e++]&&128&t[e++]&&128&t[e++]&&128&t[e++]&&128&t[e++])))))throw Error();return Ys(n,e),s}function Ei(n){return Ms(n)>>>0}function Gl(n){var t=n.h;const e=n.g;var i=t[e],s=t[e+1];const r=t[e+2];return t=t[e+3],Ys(n,n.g+4),n=2*((s=(i<<0|s<<8|r<<16|t<<24)>>>0)>>31)+1,i=s>>>23&255,s&=8388607,i==255?s?NaN:n*(1/0):i==0?1401298464324817e-60*n*s:n*Math.pow(2,i-150)*(s+8388608)}function Wb(n){return Ms(n)}function Ys(n,t){if(n.g=t,t>n.l)throw Error()}function v1(n,t){if(t<0)throw Error();const e=n.g;if((t=e+t)>n.l)throw Error();return n.g=t,e}function y1(n,t){if(t==0)return Zs();var e=v1(n,t);return n.Y&&n.j?e=n.h.subarray(e,e+t):(n=n.h,e=e===(t=e+t)?new Uint8Array(0):Eb?n.slice(e,t):new Uint8Array(n.subarray(e,t))),e.length==0?Zs():new Mi(e,Kr)}var _0=[];function x1(n,t,e,i){if(Vl.length){const s=Vl.pop();return s.o(i),s.g.init(n,t,e,i),s}return new Xb(n,t,e,i)}function S1(n){n.g.clear(),n.l=-1,n.h=-1,Vl.length<100&&Vl.push(n)}function M1(n){var t=n.g;if(t.g==t.l)return!1;n.m=n.g.g;var e=Ei(n.g);if(t=e>>>3,!((e&=7)>=0&&e<=5)||t<1)throw Error();return n.l=t,n.h=e,!0}function Pl(n){switch(n.h){case 0:n.h!=0?Pl(n):Yd(n.g);break;case 1:Ys(n=n.g,n.g+8);break;case 2:if(n.h!=2)Pl(n);else{var t=Ei(n.g);Ys(n=n.g,n.g+t)}break;case 5:Ys(n=n.g,n.g+4);break;case 3:for(t=n.l;;){if(!M1(n))throw Error();if(n.h==4){if(n.l!=t)throw Error();break}Pl(n)}break;default:throw Error()}}function xa(n,t,e){const i=n.g.l;var s=Ei(n.g);let r=(s=n.g.g+s)-i;if(r<=0&&(n.g.l=s,e(t,n,void 0,void 0,void 0),r=s-n.g.g),r)throw Error();return n.g.g=s,n.g.l=i,t}function jd(n){var t=Ei(n.g),e=v1(n=n.g,t);if(n=n.h,sb){var i,s=n;(i=ah)||(i=ah=new TextDecoder("utf-8",{fatal:!0})),t=e+t,s=e===0&&t===s.length?s:s.subarray(e,t);try{var r=i.decode(s)}catch(a){if(rl===void 0){try{i.decode(new Uint8Array([128]))}catch{}try{i.decode(new Uint8Array([97])),rl=!0}catch{rl=!1}}throw!rl&&(ah=void 0),a}}else{t=(r=e)+t,e=[];let a,l=null;for(;r<t;){var o=n[r++];o<128?e.push(o):o<224?r>=t?Is():(a=n[r++],o<194||(192&a)!=128?(r--,Is()):e.push((31&o)<<6|63&a)):o<240?r>=t-1?Is():(a=n[r++],(192&a)!=128||o===224&&a<160||o===237&&a>=160||(192&(i=n[r++]))!=128?(r--,Is()):e.push((15&o)<<12|(63&a)<<6|63&i)):o<=244?r>=t-2?Is():(a=n[r++],(192&a)!=128||a-144+(o<<28)>>30!=0||(192&(i=n[r++]))!=128||(192&(s=n[r++]))!=128?(r--,Is()):(o=(7&o)<<18|(63&a)<<12|(63&i)<<6|63&s,o-=65536,e.push(55296+(o>>10&1023),56320+(1023&o)))):Is(),e.length>=8192&&(l=t0(l,e),e.length=0)}r=t0(l,e)}return r}function w1(n){const t=Ei(n.g);return y1(n.g,t)}function lc(n,t,e){var i=Ei(n.g);for(i=n.g.g+i;n.g.g<i;)e.push(t(n.g))}var Xb=class{constructor(n,t,e,i){if(_0.length){const s=_0.pop();s.init(n,t,e,i),n=s}else n=new class{constructor(s,r,o,a){this.h=null,this.j=!1,this.g=this.l=this.m=0,this.init(s,r,o,a)}init(s,r,o,{Y:a=!1,ea:l=!1}={}){this.Y=a,this.ea=l,s&&(s=Xd(s,this.ea),this.h=s.buffer,this.j=s.g,this.m=r||0,this.l=o!==void 0?this.m+o:this.h.length,this.g=this.m)}clear(){this.h=null,this.j=!1,this.g=this.l=this.m=0,this.Y=!1}}(n,t,e,i);this.g=n,this.m=this.g.g,this.h=this.l=-1,this.o(i)}o({ha:n=!1}={}){this.ha=n}},Vl=[];function v0(n){return n?/^\d+$/.test(n)?(ic(n),new Vu(Te,Fe)):null:qb||(qb=new Vu(0,0))}var Vu=class{constructor(n,t){this.h=n>>>0,this.g=t>>>0}};let qb;function y0(n){return n?/^-?\d+$/.test(n)?(ic(n),new Wu(Te,Fe)):null:Yb||(Yb=new Wu(0,0))}var Wu=class{constructor(n,t){this.h=n>>>0,this.g=t>>>0}};let Yb;function zr(n,t,e){for(;e>0||t>127;)n.g.push(127&t|128),t=(t>>>7|e<<25)>>>0,e>>>=7;n.g.push(t)}function xo(n,t){for(;t>127;)n.g.push(127&t|128),t>>>=7;n.g.push(t)}function cc(n,t){if(t>=0)xo(n,t);else{for(let e=0;e<9;e++)n.g.push(127&t|128),t>>=7;n.g.push(1)}}function $d(n){var t=Te;n.g.push(t>>>0&255),n.g.push(t>>>8&255),n.g.push(t>>>16&255),n.g.push(t>>>24&255)}function no(n,t){t.length!==0&&(n.l.push(t),n.h+=t.length)}function $n(n,t,e){xo(n.g,8*t+e)}function Kd(n,t){return $n(n,t,2),t=n.g.end(),no(n,t),t.push(n.h),t}function Zd(n,t){var e=t.pop();for(e=n.h+n.g.length()-e;e>127;)t.push(127&e|128),e>>>=7,n.h++;t.push(e),n.h++}function hc(n,t,e){$n(n,t,2),xo(n.g,e.length),no(n,n.g.end()),no(n,e)}function Wl(n,t,e,i){e!=null&&(t=Kd(n,t),i(e,n),Zd(n,t))}function Ci(){const n=class{constructor(){throw Error()}};return Object.setPrototypeOf(n,n.prototype),n}var Jd=Ci(),b1=Ci(),Qd=Ci(),tf=Ci(),ef=Ci(),E1=Ci(),jb=Ci(),uc=Ci(),T1=Ci(),A1=Ci();function Pi(n,t,e){var i=n.v;Ln&&Ln in i&&(i=i[Ln])&&delete i[t.g],t.h?t.j(n,t.h,t.g,e,t.l):t.j(n,t.g,e,t.l)}var It=class{constructor(n,t){this.v=c1(n,t,void 0,2048)}toJSON(){return l1(this)}j(){var s;var n=PE,t=this.v,e=n.g,i=Ln;if(fo&&i&&((s=t[i])==null?void 0:s[e])!=null&&Zr(mb,3),t=n.g,o0&&Ln&&o0===void 0&&(i=(e=this.v)[Ln])&&(i=i.da))try{i(e,t,Nb)}catch(r){Gg(r)}return n.h?n.m(this,n.h,n.g,n.l):n.m(this,n.g,n.defaultValue,n.l)}clone(){const n=this.v,t=0|n[Lt];return Nd(this,n,t)?Fd(this,n,!0):new this.constructor(go(n,t,!1))}};It.prototype[Jr]=Qr,It.prototype.toString=function(){return this.v.toString()};var So=class{constructor(n,t,e){this.g=n,this.h=t,n=Jd,this.l=!!n&&e===n||!1}};function dc(n,t){return new So(n,t,Jd)}function C1(n,t,e,i,s){Wl(n,e,I1(t,i),s)}const $b=dc((function(n,t,e,i,s){return n.h===2&&(xa(n,Vd(t,i,e),s),!0)}),C1),Kb=dc((function(n,t,e,i,s){return n.h===2&&(xa(n,Vd(t,i,e),s),!0)}),C1);var fc=Symbol(),pc=Symbol(),Xu=Symbol(),x0=Symbol(),S0=Symbol();let P1,R1;function ir(n,t,e,i){var s=i[n];if(s)return s;(s={}).qa=i,s.T=(function(d){switch(typeof d){case"boolean":return Hb||(Hb=[0,void 0,!0]);case"number":return d>0?void 0:d===0?Gb||(Gb=[0,void 0]):[-d,void 0];case"string":return[0,d];case"object":return d}})(i[0]);var r=i[1];let o=1;r&&r.constructor===Object&&(s.ba=r,typeof(r=i[++o])=="function"&&(s.ma=!0,P1??(P1=r),R1??(R1=i[o+1]),r=i[o+=2]));const a={};for(;r&&Array.isArray(r)&&r.length&&typeof r[0]=="number"&&r[0]>0;){for(var l=0;l<r.length;l++)a[r[l]]=r;r=i[++o]}for(l=1;r!==void 0;){let d;typeof r=="number"&&(l+=r,r=i[++o]);var c=void 0;if(r instanceof So?d=r:(d=$b,o--),d==null?void 0:d.l){r=i[++o],c=i;var h=o;typeof r=="function"&&(r=r(),c[h]=r),c=r}for(h=l+1,typeof(r=i[++o])=="number"&&r<0&&(h-=r,r=i[++o]);l<h;l++){const u=a[l];c?e(s,l,d,c,u):t(s,l,d,u)}}return i[n]=s}function L1(n){return Array.isArray(n)?n[0]instanceof So?n:[Kb,n]:[n,void 0]}function I1(n,t){return n instanceof It?n.v:Array.isArray(n)?Ws(n,t):void 0}function nf(n,t,e,i){const s=e.g;n[t]=i?(r,o,a)=>s(r,o,a,i):s}function sf(n,t,e,i,s){const r=e.g;let o,a;n[t]=(l,c,h)=>r(l,c,h,a||(a=ir(pc,nf,sf,i).T),o||(o=rf(i)),s)}function rf(n){let t=n[Xu];if(t!=null)return t;const e=ir(pc,nf,sf,n);return t=e.ma?(i,s)=>P1(i,s,e):(i,s)=>{for(;M1(s)&&s.h!=4;){var r=s.l,o=e[r];if(o==null){var a=e.ba;a&&(a=a[r])&&(a=Jb(a))!=null&&(o=e[r]=a)}if(o==null||!o(s,i,r)){if(o=(a=s).m,Pl(a),a.ha)var l=void 0;else l=a.g.g-o,a.g.g=o,l=y1(a.g,l);o=void 0,a=i,l&&((o=a[Ln]??(a[Ln]=new Gu))[r]??(o[r]=[])).push(l)}}return(i=rc(i))&&(i.da=e.qa[S0]),!0},n[Xu]=t,n[S0]=Zb.bind(n),t}function Zb(n,t,e,i){var s=this[pc];const r=this[Xu],o=Ws(void 0,s.T),a=rc(n);if(a){var l=!1,c=s.ba;if(c){if(s=(h,d,u)=>{if(u.length!==0)if(c[d])for(const f of u){h=x1(f);try{l=!0,r(o,h)}finally{S1(h)}}else i==null||i(n,d,u)},t==null)zl(a,s);else if(a!=null){const h=a[t];h&&s(a,t,h)}if(l){let h=0|n[Lt];if(2&h&&2048&h&&!(e!=null&&e.Ka))throw Error();const d=po(h),u=(f,p)=>{if(Ji(n,f,d)!=null){if((e==null?void 0:e.Qa)===1)return;throw Error()}p!=null&&(h=Ge(n,h,f,p,d)),delete a[f]};t==null?Zg(o,0|o[Lt],((f,p)=>{u(f,p)})):u(t,Ji(o,t,d))}}}}function Jb(n){const t=(n=L1(n))[0].g;if(n=n[1]){const e=rf(n),i=ir(pc,nf,sf,n).T;return(s,r,o)=>t(s,r,o,i,e)}return t}function mc(n,t,e){n[t]=e.h}function gc(n,t,e,i){let s,r;const o=e.h;n[t]=(a,l,c)=>o(a,l,c,r||(r=ir(fc,mc,gc,i).T),s||(s=D1(i)))}function D1(n){let t=n[x0];if(!t){const e=ir(fc,mc,gc,n);t=(i,s)=>U1(i,s,e),n[x0]=t}return t}function U1(n,t,e){Zg(n,0|n[Lt],((i,s)=>{if(s!=null){var r=(function(o,a){var l=o[a];if(l)return l;if((l=o.ba)&&(l=l[a])){var c=(l=L1(l))[0].h;if(l=l[1]){const h=D1(l),d=ir(fc,mc,gc,l).T;l=o.ma?R1(d,h):(u,f,p)=>c(u,f,p,d,h)}else l=c;return o[a]=l}})(e,i);r?r(t,s,i):i<500||Zr(zu,3)}})),(n=rc(n))&&zl(n,((i,s,r)=>{for(no(t,t.g.end()),i=0;i<r.length;i++)no(t,Pd(r[i])||new Uint8Array(0))}))}const Qb=In(0);function Mo(n,t){if(Array.isArray(t)){var e=0|t[Lt];if(4&e)return t;for(var i=0,s=0;i<t.length;i++){const r=n(t[i]);r!=null&&(t[s++]=r)}return s<i&&(t.length=s),(n=-1537&(5|e))!==e&&qe(t,n),2&n&&Object.freeze(t),t}}function un(n,t,e){return new So(n,t,e)}function wo(n,t,e){return new So(n,t,e)}function dn(n,t,e){Ge(n,0|n[Lt],t,e,po(0|n[Lt]))}var tE=dc((function(n,t,e,i,s){if(n.h!==2)return!1;if(n=ri(n=xa(n,Ws([void 0,void 0],i),s)),s=po(i=0|t[Lt]),2&i)throw Error();let r=Ji(t,e,s);if(r instanceof Zi)(2&r.J)!=0?(r=r.V(),r.push(n),Ge(t,i,e,r,s)):r.Ma(n);else if(Array.isArray(r)){var o=0|r[Lt];8192&o||qe(r,o|=8192),2&o&&(r=f1(r),Ge(t,i,e,r,s)),r.push(n)}else Ge(t,i,e,aa([n]),s);return!0}),(function(n,t,e,i,s){if(t instanceof Zi)t.forEach(((r,o)=>{Wl(n,e,Ws([o,r],i),s)}));else if(Array.isArray(t)){for(let r=0;r<t.length;r++){const o=t[r];Array.isArray(o)&&Wl(n,e,Ws(o,i),s)}aa(t)}}));function k1(n,t,e){(t=yi(t))!=null&&($n(n,e,5),n=n.g,Ld(t),$d(n))}function F1(n,t,e){if(t=(function(i){if(i==null)return i;const s=typeof i;if(s==="bigint")return String(_a(64,i));if(va(i)){if(s==="string")return s1(i);if(s==="number")return Ud(i)}})(t),t!=null&&(typeof t=="string"&&y0(t),t!=null))switch($n(n,e,0),typeof t){case"number":n=n.g,to(t),zr(n,Te,Fe);break;case"bigint":e=BigInt.asUintN(64,t),e=new Wu(Number(e&BigInt(4294967295)),Number(e>>BigInt(32))),zr(n.g,e.h,e.g);break;default:e=y0(t),zr(n.g,e.h,e.g)}}function B1(n,t,e){(t=mo(t))!=null&&t!=null&&($n(n,e,0),cc(n.g,t))}function N1(n,t,e){(t=e1(t))!=null&&($n(n,e,0),n.g.g.push(t?1:0))}function O1(n,t,e){(t=sn(t))!=null&&hc(n,e,Hg(t))}function z1(n,t,e,i,s){Wl(n,e,I1(t,i),s)}function H1(n,t,e){(t=t==null||typeof t=="string"||t instanceof Mi?t:void 0)!=null&&hc(n,e,Xd(t,!0).buffer)}function G1(n,t,e){(t=n1(t))!=null&&t!=null&&($n(n,e,0),xo(n.g,t))}function V1(n,t,e){return(n.h===5||n.h===2)&&(t=yo(t,0|t[Lt],e),n.h==2?lc(n,Gl,t):t.push(Gl(n.g)),!0)}var Be=un((function(n,t,e){return n.h===5&&(dn(t,e,Gl(n.g)),!0)}),k1,uc),eE=wo(V1,(function(n,t,e){if((t=Mo(yi,t))!=null)for(let o=0;o<t.length;o++){var i=n,s=e,r=t[o];r!=null&&($n(i,s,5),i=i.g,Ld(r),$d(i))}}),uc),of=wo(V1,(function(n,t,e){if((t=Mo(yi,t))!=null&&t.length){$n(n,e,2),xo(n.g,4*t.length);for(let i=0;i<t.length;i++)e=n.g,Ld(t[i]),$d(e)}}),uc),nE=un((function(n,t,e){return n.h===5&&(dn(t,e,(n=Gl(n.g))===0?void 0:n),!0)}),k1,uc),ws=un((function(n,t,e){return n.h!==0?n=!1:(dn(t,e,qd(n.g,t1)),n=!0),n}),F1,E1),uh=un((function(n,t,e){return n.h!==0?t=!1:(dn(t,e,(n=qd(n.g,t1))===Qb?void 0:n),t=!0),t}),F1,E1),iE=un((function(n,t,e){return n.h!==0?n=!1:(dn(t,e,qd(n.g,Ab)),n=!0),n}),(function(n,t,e){if(t=(function(i){if(i==null)return i;var s=typeof i;if(s==="bigint")return String(Cb(64,i));if(va(i)){if(s==="string")return s=eo(Number(i)),Qs(s)&&s>=0?i=String(s):((s=i.indexOf("."))!==-1&&(i=i.substring(0,s)),(s=i[0]!=="-"&&((s=i.length)<20||s===20&&i<="18446744073709551615"))||(ic(i),i=la(Te,Fe))),i;if(s==="number")return(i=eo(i))>=0&&Qs(i)||(to(i),i=Qg(Te,Fe)),i}})(t),t!=null&&(typeof t=="string"&&v0(t),t!=null))switch($n(n,e,0),typeof t){case"number":n=n.g,to(t),zr(n,Te,Fe);break;case"bigint":e=BigInt.asUintN(64,t),e=new Vu(Number(e&BigInt(4294967295)),Number(e>>BigInt(32))),zr(n.g,e.h,e.g);break;default:e=v0(t),zr(n.g,e.h,e.g)}}),jb),Oe=un((function(n,t,e){return n.h===0&&(dn(t,e,Ms(n.g)),!0)}),B1,tf),Sa=wo((function(n,t,e){return(n.h===0||n.h===2)&&(t=yo(t,0|t[Lt],e),n.h==2?lc(n,Ms,t):t.push(Ms(n.g)),!0)}),(function(n,t,e){if((t=Mo(mo,t))!=null&&t.length){e=Kd(n,e);for(let i=0;i<t.length;i++)cc(n.g,t[i]);Zd(n,e)}}),tf),kr=un((function(n,t,e){return n.h===0&&(dn(t,e,(n=Ms(n.g))===0?void 0:n),!0)}),B1,tf),Pe=un((function(n,t,e){return n.h===0&&(dn(t,e,Yd(n.g)),!0)}),N1,b1),js=un((function(n,t,e){return n.h===0&&(dn(t,e,(n=Yd(n.g))===!1?void 0:n),!0)}),N1,b1),cn=wo((function(n,t,e){return n.h===2&&(n=jd(n),yo(t,0|t[Lt],e).push(n),!0)}),(function(n,t,e){if((t=Mo(sn,t))!=null)for(let o=0;o<t.length;o++){var i=n,s=e,r=t[o];r!=null&&hc(i,s,Hg(r))}}),Qd),_s=un((function(n,t,e){return n.h===2&&(dn(t,e,(n=jd(n))===""?void 0:n),!0)}),O1,Qd),ge=un((function(n,t,e){return n.h===2&&(dn(t,e,jd(n)),!0)}),O1,Qd),$e=(function(n,t,e=Jd){return new So(n,t,e)})((function(n,t,e,i,s){return n.h===2&&(i=Ws(void 0,i),yo(t,0|t[Lt],e).push(i),xa(n,i,s),!0)}),(function(n,t,e,i,s){if(Array.isArray(t)){for(let r=0;r<t.length;r++)z1(n,t[r],e,i,s);1&(n=0|t[Lt])||qe(t,1|n)}})),be=dc((function(n,t,e,i,s,r){if(n.h!==2)return!1;let o=0|t[Lt];return p1(t,o,r,e,po(o)),xa(n,t=Vd(t,i,e),s),!0}),z1),W1=un((function(n,t,e){return n.h===2&&(dn(t,e,w1(n)),!0)}),H1,T1),sE=wo((function(n,t,e){return(n.h===0||n.h===2)&&(t=yo(t,0|t[Lt],e),n.h==2?lc(n,Ei,t):t.push(Ei(n.g)),!0)}),(function(n,t,e){if((t=Mo(n1,t))!=null)for(let o=0;o<t.length;o++){var i=n,s=e,r=t[o];r!=null&&($n(i,s,0),xo(i.g,r))}}),ef),rE=un((function(n,t,e){return n.h===0&&(dn(t,e,(n=Ei(n.g))===0?void 0:n),!0)}),G1,ef),hn=un((function(n,t,e){return n.h===0&&(dn(t,e,Ms(n.g)),!0)}),(function(n,t,e){(t=mo(t))!=null&&(t=parseInt(t,10),$n(n,e,0),cc(n.g,t))}),A1);class oE{constructor(t,e){var i=Fn;this.g=t,this.h=e,this.m=re,this.j=zt,this.defaultValue=void 0,this.l=i.Oa!=null?Jg:void 0}register(){tc(this)}}function Ri(n,t){return new oE(n,t)}function bs(n,t){return(e,i)=>{{const r={ea:!0};i&&Object.assign(r,i),e=x1(e,void 0,void 0,r);try{const o=new n,a=o.v;rf(t)(a,e);var s=o}finally{S1(e)}}return s}}function _c(n){return function(){const t=new class{constructor(){this.l=[],this.h=0,this.g=new class{constructor(){this.g=[]}length(){return this.g.length}end(){const o=this.g;return this.g=[],o}}}};U1(this.v,t,ir(fc,mc,gc,n)),no(t,t.g.end());const e=new Uint8Array(t.h),i=t.l,s=i.length;let r=0;for(let o=0;o<s;o++){const a=i[o];e.set(a,r),r+=a.length}return t.l=[e],e}}var M0=class extends It{constructor(n){super(n)}},w0=[0,_s,un((function(n,t,e){return n.h===2&&(dn(t,e,(n=w1(n))===Zs()?void 0:n),!0)}),(function(n,t,e){if(t!=null){if(t instanceof It){const i=t.Ra;return void(i?(t=i(t),t!=null&&hc(n,e,Xd(t,!0).buffer)):Zr(zu,3))}if(Array.isArray(t))return void Zr(zu,3)}H1(n,t,e)}),T1)];let dh,b0=globalThis.trustedTypes;function E0(n){var t;return dh===void 0&&(dh=(function(){let e=null;if(!b0)return e;try{const i=s=>s;e=b0.createPolicy("goog#html",{createHTML:i,createScript:i,createScriptURL:i})}catch{}return e})()),n=(t=dh)?t.createScriptURL(n):n,new class{constructor(e){this.g=e}toString(){return this.g+""}}(n)}function ol(n,...t){if(t.length===0)return E0(n[0]);let e=n[0];for(let i=0;i<t.length;i++)e+=encodeURIComponent(t[i])+n[i+1];return E0(e)}var X1=[0,Oe,hn,Pe,-1,Sa,hn,-1,Pe],aE=class extends It{constructor(n){super(n)}},q1=[0,Pe,ge,Pe,hn,-1,wo((function(n,t,e){return(n.h===0||n.h===2)&&(t=yo(t,0|t[Lt],e),n.h==2?lc(n,Wb,t):t.push(Ms(n.g)),!0)}),(function(n,t,e){if((t=Mo(mo,t))!=null&&t.length){e=Kd(n,e);for(let i=0;i<t.length;i++)cc(n.g,t[i]);Zd(n,e)}}),A1),ge,-1,[0,Pe,-1],hn,Pe,-1],Y1=[0,3,Pe,-1,2,[0,[2],Oe,be,[0,un((function(n,t,e){return n.h===0&&(dn(t,e,Ei(n.g)),!0)}),G1,ef)]],[0,hn,Pe,hn,Pe,hn,Pe,ge,-1],[0,[3,4],ge,-1,be,[0,Oe],be,[0,hn]],[0]],j1=[0,ge,-2],T0=class extends It{constructor(n){super(n)}},$1=[0],K1=[0,Oe,Pe,1,Pe,-4],Fn=class extends It{constructor(n){super(n,2)}},Ve={};Ve[336783863]=[0,ge,Pe,-1,Oe,[0,[1,2,3,4,5,6,7,8,9],be,$1,be,q1,be,j1,be,K1,be,X1,be,[0,ge,-2],be,[0,ge,hn],be,Y1,be,[0,hn,-1,Pe]],[0,ge],Pe,[0,[1,3],[2,4],be,[0,Sa],-1,be,[0,cn],-1,$e,[0,ge,-1]],ge];var A0=[0,uh,-1,js,-3,uh,Sa,_s,kr,uh,-1,js,kr,js,-2,_s];function Ee(n,t){ac(n,3,t)}function ee(n,t){ac(n,4,t)}var Mn=class extends It{constructor(n){super(n,500)}o(n){return zt(this,0,7,n)}},Jo=[-1,{}],C0=[0,ge,1,Jo],P0=[0,ge,cn,Jo];function Kn(n,t){Wd(n,1,Mn,t)}function Re(n,t){ac(n,10,t)}function oe(n,t){ac(n,15,t)}var Bn=class extends It{constructor(n){super(n,500)}o(n){return zt(this,0,1001,n)}},Z1=[-500,$e,[-500,_s,-1,cn,-3,[-2,Ve,Pe],$e,w0,kr,-1,C0,P0,$e,[0,_s,js],_s,A0,kr,cn,987,cn],4,$e,[-500,ge,-1,[-1,{}],998,ge],$e,[-500,ge,cn,-1,[-2,{},Pe],997,cn,-1],kr,$e,[-500,ge,cn,Jo,998,cn],cn,kr,C0,P0,$e,[0,_s,-1,Jo],cn,-2,A0,_s,-1,js,[0,js,rE],978,Jo,$e,w0];Bn.prototype.g=_c(Z1);var lE=bs(Bn,Z1),cE=class extends It{constructor(n){super(n)}},J1=class extends It{constructor(n){super(n)}g(){return Qi(this,cE,1)}},Q1=[0,$e,[0,Oe,Be,ge,-1]],vc=bs(J1,Q1),hE=class extends It{constructor(n){super(n)}},uE=class extends It{constructor(n){super(n)}},fh=class extends It{constructor(n){super(n)}l(){return re(this,hE,2)}g(){return Qi(this,uE,5)}},t2=bs(class extends It{constructor(n){super(n)}},[0,cn,Sa,of,[0,hn,[0,Oe,-3],[0,Be,-3],[0,Oe,-1,[0,$e,[0,Oe,-2]]],$e,[0,Be,-1,ge,Be]],ge,-1,ws,$e,[0,Oe,Be],cn,ws]),e2=class extends It{constructor(n){super(n)}},Hr=bs(class extends It{constructor(n){super(n)}},[0,$e,[0,Be,-4]]),n2=class extends It{constructor(n){super(n)}},Ma=bs(class extends It{constructor(n){super(n)}},[0,$e,[0,Be,-4]]),dE=class extends It{constructor(n){super(n)}},fE=[0,Oe,-1,of,hn],i2=class extends It{constructor(n){super(n)}};i2.prototype.g=_c([0,Be,-4,ws]);var pE=class extends It{constructor(n){super(n)}},mE=bs(class extends It{constructor(n){super(n)}},[0,$e,[0,1,Oe,ge,Q1],ws]),R0=class extends It{constructor(n){super(n)}},gE=class extends It{constructor(n){super(n)}na(){const n=Ce(this,1,void 0,void 0,d1);return n??Zs()}},_E=class extends It{constructor(n){super(n)}},s2=[1,2],vE=bs(class extends It{constructor(n){super(n)}},[0,$e,[0,s2,be,[0,of],be,[0,W1],Oe,ge],ws]),af=class extends It{constructor(n){super(n)}},r2=[0,ge,Oe,Be,cn,-1],L0=class extends It{constructor(n){super(n)}},yE=[0,Pe,-1],I0=class extends It{constructor(n){super(n)}},Rl=[1,2,3,4,5,6],Xl=class extends It{constructor(n){super(n)}g(){return Ce(this,1,void 0,void 0,d1)!=null}l(){return sn(Ce(this,2))!=null}},Ie=class extends It{constructor(n){super(n)}g(){return e1(Ce(this,2))??!1}},o2=[0,W1,ge,[0,Oe,ws,-1],[0,iE,ws]],Ne=[0,o2,Pe,[0,Rl,be,K1,be,q1,be,X1,be,$1,be,j1,be,Y1],hn],yc=class extends It{constructor(n){super(n)}},lf=[0,Ne,Be,-1,Oe],xE=Ri(502141897,yc);Ve[502141897]=lf;var SE=bs(class extends It{constructor(n){super(n)}},[0,[0,hn,-1,eE,sE],fE]),a2=class extends It{constructor(n){super(n)}},l2=class extends It{constructor(n){super(n)}},qu=[0,Ne,Be,[0,Ne],Pe],ME=Ri(508968150,l2);Ve[508968150]=[0,Ne,lf,qu,Be,[0,[0,o2]]],Ve[508968149]=qu;var Cr=class extends It{constructor(n){super(n)}l(){return re(this,af,2)}g(){pe(this,2)}},c2=[0,Ne,r2];Ve[478825465]=c2;var wE=class extends It{constructor(n){super(n)}},h2=class extends It{constructor(n){super(n)}},cf=class extends It{constructor(n){super(n)}},hf=class extends It{constructor(n){super(n)}},u2=class extends It{constructor(n){super(n)}},D0=[0,Ne,[0,Ne],c2,-1],d2=[0,Ne,Be,Oe],uf=[0,Ne,Be],f2=[0,Ne,d2,uf,Be],bE=Ri(479097054,u2);Ve[479097054]=[0,Ne,f2,D0],Ve[463370452]=D0,Ve[464864288]=d2;var EE=Ri(462713202,hf);Ve[462713202]=f2,Ve[474472470]=uf;var TE=class extends It{constructor(n){super(n)}},p2=class extends It{constructor(n){super(n)}},m2=class extends It{constructor(n){super(n)}},g2=class extends It{constructor(n){super(n)}},df=[0,Ne,Be,-1,Oe],Yu=[0,Ne,Be,Pe];g2.prototype.g=_c([0,Ne,uf,[0,Ne],lf,qu,df,Yu]);var _2=class extends It{constructor(n){super(n)}},AE=Ri(456383383,_2);Ve[456383383]=[0,Ne,r2];var v2=class extends It{constructor(n){super(n)}},CE=Ri(476348187,v2);Ve[476348187]=[0,Ne,yE];var y2=class extends It{constructor(n){super(n)}},U0=class extends It{constructor(n){super(n)}},x2=[0,hn,-1],PE=Ri(458105876,class extends It{constructor(n){super(n)}g(){let n;var t=this.v;const e=0|t[Lt];return n=Dn(this,e),t=(function(i,s,r,o){var a=U0;!o&&_o(i)&&(r=0|(s=i.v)[Lt]);var l=Ji(s,2);if(i=!1,l==null){if(o)return p0();l=[]}else if(l.constructor===Zi){if(!(2&l.J)||o)return l;l=l.V()}else Array.isArray(l)?i=!!(2&(0|l[Lt])):l=[];if(o){if(!l.length)return p0();i||(i=!0,ga(l))}else i&&(i=!1,aa(l),l=f1(l));return!i&&32&r&&ma(l,32),r=Ge(s,r,2,o=new Zi(l,a,Lb,void 0)),i||nr(s,r),o})(this,t,e,n),!n&&U0&&(t.ra=!0),t}});Ve[458105876]=[0,x2,tE,[!0,ws,[0,ge,-1,cn]],[0,Sa,Pe,hn]];var ff=class extends It{constructor(n){super(n)}},S2=Ri(458105758,ff);Ve[458105758]=[0,Ne,ge,x2];var ph=class extends It{constructor(n){super(n)}},k0=[0,nE,-1,js],RE=class extends It{constructor(n){super(n)}},M2=class extends It{constructor(n){super(n)}},ju=[1,2];M2.prototype.g=_c([0,ju,be,k0,be,[0,$e,k0]]);var w2=class extends It{constructor(n){super(n)}},LE=Ri(443442058,w2);Ve[443442058]=[0,Ne,ge,Oe,Be,cn,-1,Pe,Be],Ve[514774813]=df;var b2=class extends It{constructor(n){super(n)}},IE=Ri(516587230,b2);function $u(n,t){return t=t?t.clone():new af,n.displayNamesLocale!==void 0?pe(t,1,ya(n.displayNamesLocale)):n.displayNamesLocale===void 0&&pe(t,1),n.maxResults!==void 0?ts(t,2,n.maxResults):"maxResults"in n&&pe(t,2),n.scoreThreshold!==void 0?Bt(t,3,n.scoreThreshold):"scoreThreshold"in n&&pe(t,3),n.categoryAllowlist!==void 0?Hl(t,4,n.categoryAllowlist):"categoryAllowlist"in n&&pe(t,4),n.categoryDenylist!==void 0?Hl(t,5,n.categoryDenylist):"categoryDenylist"in n&&pe(t,5),t}function E2(n){const t=Number(n);return Number.isSafeInteger(t)?t:String(n)}function pf(n,t=-1,e=""){return{categories:n.map((i=>({index:jn(i,1)??0??-1,score:De(i,2)??0,categoryName:sn(Ce(i,3))??""??"",displayName:sn(Ce(i,4))??""??""}))),headIndex:t,headName:e}}function DE(n){const t={classifications:Qi(n,pE,1).map((e=>{var i;return pf(((i=re(e,J1,4))==null?void 0:i.g())??[],jn(e,2)??0,sn(Ce(e,3))??"")}))};return(function(e){return e==null?e:typeof e=="bigint"?(Hu(e)?e=Number(e):(e=_a(64,e),e=Hu(e)?Number(e):String(e)),e):va(e)?typeof e=="number"?Ud(e):s1(e):void 0})(Ce(n,2,void 0,void 0,Ol))!=null&&(t.timestampMs=E2(Ce(n,2,void 0,void 0,Ol)??h1)),t}function T2(n){var o,a;var t=zs(n,3,yi,Os()),e=zs(n,2,mo,Os()),i=zs(n,1,sn,Os()),s=zs(n,9,sn,Os());const r={categories:[],keypoints:[]};for(let l=0;l<t.length;l++)r.categories.push({score:t[l],index:e[l]??-1,categoryName:i[l]??"",displayName:s[l]??""});if((t=(o=re(n,fh,4))==null?void 0:o.l())&&(r.boundingBox={originX:jn(t,1,cs)??0,originY:jn(t,2,cs)??0,width:jn(t,3,cs)??0,height:jn(t,4,cs)??0,angle:0}),(a=re(n,fh,4))==null?void 0:a.g().length)for(const l of re(n,fh,4).g())r.keypoints.push({x:Ce(l,1,void 0,cs,yi)??0,y:Ce(l,2,void 0,cs,yi)??0,score:Ce(l,4,void 0,cs,yi)??0,label:sn(Ce(l,3,void 0,cs))??""});return r}function xc(n){const t=[];for(const e of Qi(n,n2,1))t.push({x:De(e,1)??0,y:De(e,2)??0,z:De(e,3)??0,visibility:De(e,4)??0});return t}function Qo(n){const t=[];for(const e of Qi(n,e2,1))t.push({x:De(e,1)??0,y:De(e,2)??0,z:De(e,3)??0,visibility:De(e,4)??0});return t}function F0(n){return Array.from(n,(t=>t>127?t-256:t))}function B0(n,t){if(n.length!==t.length)throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${n.length} vs. ${t.length}).`);let e=0,i=0,s=0;for(let r=0;r<n.length;r++)e+=n[r]*t[r],i+=n[r]*n[r],s+=t[r]*t[r];if(i<=0||s<=0)throw Error("Cannot compute cosine similarity on embedding with 0 norm.");return e/Math.sqrt(i*s)}let al;Ve[516587230]=[0,Ne,df,Yu,Be],Ve[518928384]=Yu;const UE=new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11]);async function A2(n){if(n)return!0;if(al===void 0)try{await WebAssembly.instantiate(UE),al=!0}catch{al=!1}return al}async function ll(n,t,e){return{wasmLoaderPath:`${t}/${n}_${e=`wasm${e?"_module":""}${await A2(e)?"":"_nosimd"}_internal`}.js`,wasmBinaryPath:`${t}/${n}_${e}.wasm`}}var Ir=class{};function C2(){var n=navigator;return typeof OffscreenCanvas<"u"&&(!(function(t=navigator){return(t=t.userAgent).includes("Safari")&&!t.includes("Chrome")})(n)||!!((n=n.userAgent.match(/Version\/([\d]+).*Safari/))&&n.length>=1&&Number(n[1])>=17))}async function N0(n){if(typeof importScripts!="function"){const t=document.createElement("script");return t.src=n.toString(),t.crossOrigin="anonymous",new Promise(((e,i)=>{t.addEventListener("load",(()=>{e()}),!1),t.addEventListener("error",(s=>{i(s)}),!1),document.body.appendChild(t)}))}try{importScripts(n.toString())}catch(t){if(!(t instanceof TypeError))throw t;{const e=self.import;e?await e(n.toString()):await import(n.toString())}}}function P2(n){return n.videoWidth!==void 0?[n.videoWidth,n.videoHeight]:n.naturalWidth!==void 0?[n.naturalWidth,n.naturalHeight]:n.displayWidth!==void 0?[n.displayWidth,n.displayHeight]:[n.width,n.height]}function Ut(n,t,e){n.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target"),e(t=n.i.stringToNewUTF8(t)),n.i._free(t)}function O0(n,t,e){if(!n.i.canvas)throw Error("No OpenGL canvas configured.");if(e?n.i._bindTextureToStream(e):n.i._bindTextureToCanvas(),!(e=n.i.canvas.getContext("webgl2")||n.i.canvas.getContext("webgl")))throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");n.i.gpuOriginForWebTexturesIsBottomLeft&&e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,t),n.i.gpuOriginForWebTexturesIsBottomLeft&&e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1);const[i,s]=P2(t);return!n.l||i===n.i.canvas.width&&s===n.i.canvas.height||(n.i.canvas.width=i,n.i.canvas.height=s),[i,s]}function z0(n,t,e){n.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target");const i=new Uint32Array(t.length);for(let s=0;s<t.length;s++)i[s]=n.i.stringToNewUTF8(t[s]);t=n.i._malloc(4*i.length),n.i.HEAPU32.set(i,t>>2),e(t);for(const s of i)n.i._free(s);n.i._free(t)}function hi(n,t,e){n.i.simpleListeners=n.i.simpleListeners||{},n.i.simpleListeners[t]=e}function hs(n,t,e){let i=[];n.i.simpleListeners=n.i.simpleListeners||{},n.i.simpleListeners[t]=(s,r,o)=>{r?(e(i,o),i=[]):i.push(s)}}Ir.forVisionTasks=function(n,t=!1){return ll("vision",n??ol``,t)},Ir.forTextTasks=function(n,t=!1){return ll("text",n??ol``,t)},Ir.forGenAiTasks=function(n,t=!1){return ll("genai",n??ol``,t)},Ir.forAudioTasks=function(n,t=!1){return ll("audio",n??ol``,t)},Ir.isSimdSupported=function(n=!1){return A2(n)};async function kE(n,t,e,i){return n=await(async(s,r,o,a,l)=>{if(r&&await N0(r),!self.ModuleFactory||o&&(await N0(o),!self.ModuleFactory))throw Error("ModuleFactory not set.");return self.Module&&l&&((r=self.Module).locateFile=l.locateFile,l.mainScriptUrlOrBlob&&(r.mainScriptUrlOrBlob=l.mainScriptUrlOrBlob)),l=await self.ModuleFactory(self.Module||l),self.ModuleFactory=self.Module=void 0,new s(l,a)})(n,e.wasmLoaderPath,e.assetLoaderPath,t,{locateFile:s=>s.endsWith(".wasm")?e.wasmBinaryPath.toString():e.assetBinaryPath&&s.endsWith(".data")?e.assetBinaryPath.toString():s}),await n.o(i),n}function mh(n,t){const e=re(n.baseOptions,Xl,1)||new Xl;typeof t=="string"?(pe(e,2,ya(t)),pe(e,1)):t instanceof Uint8Array&&(pe(e,1,Rd(t,!1)),pe(e,2)),zt(n.baseOptions,0,1,e)}function H0(n){try{const t=n.H.length;if(t===1)throw Error(n.H[0].message);if(t>1)throw Error("Encountered multiple errors: "+n.H.map((e=>e.message)).join(", "))}finally{n.H=[]}}function Mt(n,t){n.C=Math.max(n.C,t)}function Sc(n,t){n.B=new Mn,Un(n.B,2,"PassThroughCalculator"),Ee(n.B,"free_memory"),ee(n.B,"free_memory_unused_out"),Re(t,"free_memory"),Kn(t,n.B)}function io(n,t){Ee(n.B,t),ee(n.B,t+"_unused_out")}function Mc(n){n.g.addBoolToStream(!0,"free_memory",n.C)}var Ku=class{constructor(n){this.g=n,this.H=[],this.C=0,this.g.setAutoRenderToScreen(!1)}l(n,t=!0){var e,i,s,r,o,a;if(t){const l=n.baseOptions||{};if((e=n.baseOptions)!=null&&e.modelAssetBuffer&&((i=n.baseOptions)!=null&&i.modelAssetPath))throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer");if(!((s=re(this.baseOptions,Xl,1))!=null&&s.g()||(r=re(this.baseOptions,Xl,1))!=null&&r.l()||(o=n.baseOptions)!=null&&o.modelAssetBuffer||(a=n.baseOptions)!=null&&a.modelAssetPath))throw Error("Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set");if((function(c,h){let d=re(c.baseOptions,I0,3);if(!d){var u=d=new I0,f=new T0;Zo(u,4,Rl,f)}"delegate"in h&&(h.delegate==="GPU"?(h=d,u=new aE,Zo(h,2,Rl,u)):(h=d,u=new T0,Zo(h,4,Rl,u))),zt(c.baseOptions,0,3,d)})(this,l),l.modelAssetPath)return fetch(l.modelAssetPath.toString()).then((c=>{if(c.ok)return c.arrayBuffer();throw Error(`Failed to fetch model: ${l.modelAssetPath} (${c.status})`)})).then((c=>{try{this.g.i.FS_unlink("/model.dat")}catch{}this.g.i.FS_createDataFile("/","model.dat",new Uint8Array(c),!0,!1,!1),mh(this,"/model.dat"),this.m(),this.L()}));if(l.modelAssetBuffer instanceof Uint8Array)mh(this,l.modelAssetBuffer);else if(l.modelAssetBuffer)return(async function(c){const h=[];for(var d=0;;){const{done:u,value:f}=await c.read();if(u)break;h.push(f),d+=f.length}if(h.length===0)return new Uint8Array(0);if(h.length===1)return h[0];c=new Uint8Array(d),d=0;for(const u of h)c.set(u,d),d+=u.length;return c})(l.modelAssetBuffer).then((c=>{mh(this,c),this.m(),this.L()}))}return this.m(),this.L(),Promise.resolve()}L(){}ca(){let n;if(this.g.ca((t=>{n=lE(t)})),!n)throw Error("Failed to retrieve CalculatorGraphConfig");return n}setGraph(n,t){this.g.attachErrorListener(((e,i)=>{this.H.push(Error(i))})),this.g.Ja(),this.g.setGraph(n,t),this.B=void 0,H0(this)}finishProcessing(){this.g.finishProcessing(),H0(this)}close(){this.B=void 0,this.g.closeGraph()}};function ys(n,t){if(!n)throw Error(`Unable to obtain required WebGL resource: ${t}`);return n}Ku.prototype.close=Ku.prototype.close;class FE{constructor(t,e,i,s){this.g=t,this.h=e,this.m=i,this.l=s}bind(){this.g.bindVertexArray(this.h)}close(){this.g.deleteVertexArray(this.h),this.g.deleteBuffer(this.m),this.g.deleteBuffer(this.l)}}function G0(n,t,e){const i=n.g;if(e=ys(i.createShader(e),"Failed to create WebGL shader"),i.shaderSource(e,t),i.compileShader(e),!i.getShaderParameter(e,i.COMPILE_STATUS))throw Error(`Could not compile WebGL shader: ${i.getShaderInfoLog(e)}`);return i.attachShader(n.h,e),e}function V0(n,t){const e=n.g,i=ys(e.createVertexArray(),"Failed to create vertex array");e.bindVertexArray(i);const s=ys(e.createBuffer(),"Failed to create buffer");e.bindBuffer(e.ARRAY_BUFFER,s),e.enableVertexAttribArray(n.O),e.vertexAttribPointer(n.O,2,e.FLOAT,!1,0,0),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),e.STATIC_DRAW);const r=ys(e.createBuffer(),"Failed to create buffer");return e.bindBuffer(e.ARRAY_BUFFER,r),e.enableVertexAttribArray(n.L),e.vertexAttribPointer(n.L,2,e.FLOAT,!1,0,0),e.bufferData(e.ARRAY_BUFFER,new Float32Array(t?[0,1,0,0,1,0,1,1]:[0,0,0,1,1,1,1,0]),e.STATIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,null),e.bindVertexArray(null),new FE(e,i,s,r)}function mf(n,t){if(n.g){if(t!==n.g)throw Error("Cannot change GL context once initialized")}else n.g=t}function BE(n,t,e,i){return mf(n,t),n.h||(n.m(),n.D()),e?(n.u||(n.u=V0(n,!0)),e=n.u):(n.A||(n.A=V0(n,!1)),e=n.A),t.useProgram(n.h),e.bind(),n.l(),n=i(),e.g.bindVertexArray(null),n}function R2(n,t,e){return mf(n,t),n=ys(t.createTexture(),"Failed to create texture"),t.bindTexture(t.TEXTURE_2D,n),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,e??t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,e??t.LINEAR),t.bindTexture(t.TEXTURE_2D,null),n}function L2(n,t,e){mf(n,t),n.B||(n.B=ys(t.createFramebuffer(),"Failed to create framebuffe.")),t.bindFramebuffer(t.FRAMEBUFFER,n.B),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,e,0)}function NE(n){var t;(t=n.g)==null||t.bindFramebuffer(n.g.FRAMEBUFFER,null)}var I2=class{H(){return`
  precision mediump float;
  varying vec2 vTex;
  uniform sampler2D inputTexture;
  void main() {
    gl_FragColor = texture2D(inputTexture, vTex);
  }
 `}m(){const n=this.g;if(this.h=ys(n.createProgram(),"Failed to create WebGL program"),this.X=G0(this,`
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`,n.VERTEX_SHADER),this.W=G0(this,this.H(),n.FRAGMENT_SHADER),n.linkProgram(this.h),!n.getProgramParameter(this.h,n.LINK_STATUS))throw Error(`Error during program linking: ${n.getProgramInfoLog(this.h)}`);this.O=n.getAttribLocation(this.h,"aVertex"),this.L=n.getAttribLocation(this.h,"aTex")}D(){}l(){}close(){if(this.h){const n=this.g;n.deleteProgram(this.h),n.deleteShader(this.X),n.deleteShader(this.W)}this.B&&this.g.deleteFramebuffer(this.B),this.A&&this.A.close(),this.u&&this.u.close()}};function Vi(n,t){switch(t){case 0:return n.g.find((e=>e instanceof Uint8Array));case 1:return n.g.find((e=>e instanceof Float32Array));case 2:return n.g.find((e=>typeof WebGLTexture<"u"&&e instanceof WebGLTexture));default:throw Error(`Type is not supported: ${t}`)}}function Zu(n){var t=Vi(n,1);if(!t){if(t=Vi(n,0))t=new Float32Array(t).map((i=>i/255));else{t=new Float32Array(n.width*n.height);const i=so(n);var e=gf(n);if(L2(e,i,D2(n)),"iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform)||navigator.userAgent.includes("Mac")&&"document"in self&&"ontouchend"in self.document){e=new Float32Array(n.width*n.height*4),i.readPixels(0,0,n.width,n.height,i.RGBA,i.FLOAT,e);for(let s=0,r=0;s<t.length;++s,r+=4)t[s]=e[r]}else i.readPixels(0,0,n.width,n.height,i.RED,i.FLOAT,t)}n.g.push(t)}return t}function D2(n){let t=Vi(n,2);if(!t){const e=so(n);t=k2(n);const i=Zu(n),s=U2(n);e.texImage2D(e.TEXTURE_2D,0,s,n.width,n.height,0,e.RED,e.FLOAT,i),Ju(n)}return t}function so(n){if(!n.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return n.h||(n.h=ys(n.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),n.h}function U2(n){if(n=so(n),!cl)if(n.getExtension("EXT_color_buffer_float")&&n.getExtension("OES_texture_float_linear")&&n.getExtension("EXT_float_blend"))cl=n.R32F;else{if(!n.getExtension("EXT_color_buffer_half_float"))throw Error("GPU does not fully support 4-channel float32 or float16 formats");cl=n.R16F}return cl}function gf(n){return n.l||(n.l=new I2),n.l}function k2(n){const t=so(n);t.viewport(0,0,n.width,n.height),t.activeTexture(t.TEXTURE0);let e=Vi(n,2);return e||(e=R2(gf(n),t,n.m?t.LINEAR:t.NEAREST),n.g.push(e),n.j=!0),t.bindTexture(t.TEXTURE_2D,e),e}function Ju(n){n.h.bindTexture(n.h.TEXTURE_2D,null)}var cl,je=class{constructor(n,t,e,i,s,r,o){this.g=n,this.m=t,this.j=e,this.canvas=i,this.l=s,this.width=r,this.height=o,this.j&&--W0===0&&console.error("You seem to be creating MPMask instances without invoking .close(). This leaks resources.")}Fa(){return!!Vi(this,0)}ka(){return!!Vi(this,1)}R(){return!!Vi(this,2)}ja(){return(t=Vi(n=this,0))||(t=Zu(n),t=new Uint8Array(t.map((e=>Math.round(255*e)))),n.g.push(t)),t;var n,t}ia(){return Zu(this)}N(){return D2(this)}clone(){const n=[];for(const t of this.g){let e;if(t instanceof Uint8Array)e=new Uint8Array(t);else if(t instanceof Float32Array)e=new Float32Array(t);else{if(!(t instanceof WebGLTexture))throw Error(`Type is not supported: ${t}`);{const i=so(this),s=gf(this);i.activeTexture(i.TEXTURE1),e=R2(s,i,this.m?i.LINEAR:i.NEAREST),i.bindTexture(i.TEXTURE_2D,e);const r=U2(this);i.texImage2D(i.TEXTURE_2D,0,r,this.width,this.height,0,i.RED,i.FLOAT,null),i.bindTexture(i.TEXTURE_2D,null),L2(s,i,e),BE(s,i,!1,(()=>{k2(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),Ju(this)})),NE(s),Ju(this)}}n.push(e)}return new je(n,this.m,this.R(),this.canvas,this.l,this.width,this.height)}close(){this.j&&so(this).deleteTexture(Vi(this,2)),W0=-1}};je.prototype.close=je.prototype.close,je.prototype.clone=je.prototype.clone,je.prototype.getAsWebGLTexture=je.prototype.N,je.prototype.getAsFloat32Array=je.prototype.ia,je.prototype.getAsUint8Array=je.prototype.ja,je.prototype.hasWebGLTexture=je.prototype.R,je.prototype.hasFloat32Array=je.prototype.ka,je.prototype.hasUint8Array=je.prototype.Fa;var W0=250;function oi(...n){return n.map((([t,e])=>({start:t,end:e})))}const OE=(function(n){return class extends n{Ja(){this.i._registerModelResourcesGraphService()}}})((X0=class{constructor(n,t){this.l=!0,this.i=n,this.g=null,this.h=0,this.m=typeof this.i._addIntToInputStream=="function",t!==void 0?this.i.canvas=t:C2()?this.i.canvas=new OffscreenCanvas(1,1):(console.warn("OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas."),this.i.canvas=document.createElement("canvas"))}async initializeGraph(n){const t=await(await fetch(n)).arrayBuffer();n=!(n.endsWith(".pbtxt")||n.endsWith(".textproto")),this.setGraph(new Uint8Array(t),n)}setGraphFromString(n){this.setGraph(new TextEncoder().encode(n),!1)}setGraph(n,t){const e=n.length,i=this.i._malloc(e);this.i.HEAPU8.set(n,i),t?this.i._changeBinaryGraph(e,i):this.i._changeTextGraph(e,i),this.i._free(i)}configureAudio(n,t,e,i,s){this.i._configureAudio||console.warn('Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?'),Ut(this,i||"input_audio",(r=>{Ut(this,s=s||"audio_header",(o=>{this.i._configureAudio(r,o,n,t??0,e)}))}))}setAutoResizeCanvas(n){this.l=n}setAutoRenderToScreen(n){this.i._setAutoRenderToScreen(n)}setGpuBufferVerticalFlip(n){this.i.gpuOriginForWebTexturesIsBottomLeft=n}ca(n){hi(this,"__graph_config__",(t=>{n(t)})),Ut(this,"__graph_config__",(t=>{this.i._getGraphConfig(t,void 0)})),delete this.i.simpleListeners.__graph_config__}attachErrorListener(n){this.i.errorListener=n}attachEmptyPacketListener(n,t){this.i.emptyPacketListeners=this.i.emptyPacketListeners||{},this.i.emptyPacketListeners[n]=t}addAudioToStream(n,t,e){this.addAudioToStreamWithShape(n,0,0,t,e)}addAudioToStreamWithShape(n,t,e,i,s){const r=4*n.length;this.h!==r&&(this.g&&this.i._free(this.g),this.g=this.i._malloc(r),this.h=r),this.i.HEAPF32.set(n,this.g/4),Ut(this,i,(o=>{this.i._addAudioToInputStream(this.g,t,e,o,s)}))}addGpuBufferToStream(n,t,e){Ut(this,t,(i=>{const[s,r]=O0(this,n,i);this.i._addBoundTextureToStream(i,s,r,e)}))}addBoolToStream(n,t,e){Ut(this,t,(i=>{this.i._addBoolToInputStream(n,i,e)}))}addDoubleToStream(n,t,e){Ut(this,t,(i=>{this.i._addDoubleToInputStream(n,i,e)}))}addFloatToStream(n,t,e){Ut(this,t,(i=>{this.i._addFloatToInputStream(n,i,e)}))}addIntToStream(n,t,e){Ut(this,t,(i=>{this.i._addIntToInputStream(n,i,e)}))}addUintToStream(n,t,e){Ut(this,t,(i=>{this.i._addUintToInputStream(n,i,e)}))}addStringToStream(n,t,e){Ut(this,t,(i=>{Ut(this,n,(s=>{this.i._addStringToInputStream(s,i,e)}))}))}addStringRecordToStream(n,t,e){Ut(this,t,(i=>{z0(this,Object.keys(n),(s=>{z0(this,Object.values(n),(r=>{this.i._addFlatHashMapToInputStream(s,r,Object.keys(n).length,i,e)}))}))}))}addProtoToStream(n,t,e,i){Ut(this,e,(s=>{Ut(this,t,(r=>{const o=this.i._malloc(n.length);this.i.HEAPU8.set(n,o),this.i._addProtoToInputStream(o,n.length,r,s,i),this.i._free(o)}))}))}addEmptyPacketToStream(n,t){Ut(this,n,(e=>{this.i._addEmptyPacketToInputStream(e,t)}))}addBoolVectorToStream(n,t,e){Ut(this,t,(i=>{const s=this.i._allocateBoolVector(n.length);if(!s)throw Error("Unable to allocate new bool vector on heap.");for(const r of n)this.i._addBoolVectorEntry(s,r);this.i._addBoolVectorToInputStream(s,i,e)}))}addDoubleVectorToStream(n,t,e){Ut(this,t,(i=>{const s=this.i._allocateDoubleVector(n.length);if(!s)throw Error("Unable to allocate new double vector on heap.");for(const r of n)this.i._addDoubleVectorEntry(s,r);this.i._addDoubleVectorToInputStream(s,i,e)}))}addFloatVectorToStream(n,t,e){Ut(this,t,(i=>{const s=this.i._allocateFloatVector(n.length);if(!s)throw Error("Unable to allocate new float vector on heap.");for(const r of n)this.i._addFloatVectorEntry(s,r);this.i._addFloatVectorToInputStream(s,i,e)}))}addIntVectorToStream(n,t,e){Ut(this,t,(i=>{const s=this.i._allocateIntVector(n.length);if(!s)throw Error("Unable to allocate new int vector on heap.");for(const r of n)this.i._addIntVectorEntry(s,r);this.i._addIntVectorToInputStream(s,i,e)}))}addUintVectorToStream(n,t,e){Ut(this,t,(i=>{const s=this.i._allocateUintVector(n.length);if(!s)throw Error("Unable to allocate new unsigned int vector on heap.");for(const r of n)this.i._addUintVectorEntry(s,r);this.i._addUintVectorToInputStream(s,i,e)}))}addStringVectorToStream(n,t,e){Ut(this,t,(i=>{const s=this.i._allocateStringVector(n.length);if(!s)throw Error("Unable to allocate new string vector on heap.");for(const r of n)Ut(this,r,(o=>{this.i._addStringVectorEntry(s,o)}));this.i._addStringVectorToInputStream(s,i,e)}))}addBoolToInputSidePacket(n,t){Ut(this,t,(e=>{this.i._addBoolToInputSidePacket(n,e)}))}addDoubleToInputSidePacket(n,t){Ut(this,t,(e=>{this.i._addDoubleToInputSidePacket(n,e)}))}addFloatToInputSidePacket(n,t){Ut(this,t,(e=>{this.i._addFloatToInputSidePacket(n,e)}))}addIntToInputSidePacket(n,t){Ut(this,t,(e=>{this.i._addIntToInputSidePacket(n,e)}))}addUintToInputSidePacket(n,t){Ut(this,t,(e=>{this.i._addUintToInputSidePacket(n,e)}))}addStringToInputSidePacket(n,t){Ut(this,t,(e=>{Ut(this,n,(i=>{this.i._addStringToInputSidePacket(i,e)}))}))}addProtoToInputSidePacket(n,t,e){Ut(this,e,(i=>{Ut(this,t,(s=>{const r=this.i._malloc(n.length);this.i.HEAPU8.set(n,r),this.i._addProtoToInputSidePacket(r,n.length,s,i),this.i._free(r)}))}))}addBoolVectorToInputSidePacket(n,t){Ut(this,t,(e=>{const i=this.i._allocateBoolVector(n.length);if(!i)throw Error("Unable to allocate new bool vector on heap.");for(const s of n)this.i._addBoolVectorEntry(i,s);this.i._addBoolVectorToInputSidePacket(i,e)}))}addDoubleVectorToInputSidePacket(n,t){Ut(this,t,(e=>{const i=this.i._allocateDoubleVector(n.length);if(!i)throw Error("Unable to allocate new double vector on heap.");for(const s of n)this.i._addDoubleVectorEntry(i,s);this.i._addDoubleVectorToInputSidePacket(i,e)}))}addFloatVectorToInputSidePacket(n,t){Ut(this,t,(e=>{const i=this.i._allocateFloatVector(n.length);if(!i)throw Error("Unable to allocate new float vector on heap.");for(const s of n)this.i._addFloatVectorEntry(i,s);this.i._addFloatVectorToInputSidePacket(i,e)}))}addIntVectorToInputSidePacket(n,t){Ut(this,t,(e=>{const i=this.i._allocateIntVector(n.length);if(!i)throw Error("Unable to allocate new int vector on heap.");for(const s of n)this.i._addIntVectorEntry(i,s);this.i._addIntVectorToInputSidePacket(i,e)}))}addUintVectorToInputSidePacket(n,t){Ut(this,t,(e=>{const i=this.i._allocateUintVector(n.length);if(!i)throw Error("Unable to allocate new unsigned int vector on heap.");for(const s of n)this.i._addUintVectorEntry(i,s);this.i._addUintVectorToInputSidePacket(i,e)}))}addStringVectorToInputSidePacket(n,t){Ut(this,t,(e=>{const i=this.i._allocateStringVector(n.length);if(!i)throw Error("Unable to allocate new string vector on heap.");for(const s of n)Ut(this,s,(r=>{this.i._addStringVectorEntry(i,r)}));this.i._addStringVectorToInputSidePacket(i,e)}))}attachBoolListener(n,t){hi(this,n,t),Ut(this,n,(e=>{this.i._attachBoolListener(e)}))}attachBoolVectorListener(n,t){hs(this,n,t),Ut(this,n,(e=>{this.i._attachBoolVectorListener(e)}))}attachIntListener(n,t){hi(this,n,t),Ut(this,n,(e=>{this.i._attachIntListener(e)}))}attachIntVectorListener(n,t){hs(this,n,t),Ut(this,n,(e=>{this.i._attachIntVectorListener(e)}))}attachUintListener(n,t){hi(this,n,t),Ut(this,n,(e=>{this.i._attachUintListener(e)}))}attachUintVectorListener(n,t){hs(this,n,t),Ut(this,n,(e=>{this.i._attachUintVectorListener(e)}))}attachDoubleListener(n,t){hi(this,n,t),Ut(this,n,(e=>{this.i._attachDoubleListener(e)}))}attachDoubleVectorListener(n,t){hs(this,n,t),Ut(this,n,(e=>{this.i._attachDoubleVectorListener(e)}))}attachFloatListener(n,t){hi(this,n,t),Ut(this,n,(e=>{this.i._attachFloatListener(e)}))}attachFloatVectorListener(n,t){hs(this,n,t),Ut(this,n,(e=>{this.i._attachFloatVectorListener(e)}))}attachStringListener(n,t){hi(this,n,t),Ut(this,n,(e=>{this.i._attachStringListener(e)}))}attachStringVectorListener(n,t){hs(this,n,t),Ut(this,n,(e=>{this.i._attachStringVectorListener(e)}))}attachProtoListener(n,t,e){hi(this,n,t),Ut(this,n,(i=>{this.i._attachProtoListener(i,e||!1)}))}attachProtoVectorListener(n,t,e){hs(this,n,t),Ut(this,n,(i=>{this.i._attachProtoVectorListener(i,e||!1)}))}attachAudioListener(n,t,e){this.i._attachAudioListener||console.warn('Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?'),hi(this,n,((i,s)=>{i=new Float32Array(i.buffer,i.byteOffset,i.length/4),t(i,s)})),Ut(this,n,(i=>{this.i._attachAudioListener(i,e||!1)}))}finishProcessing(){this.i._waitUntilIdle()}closeGraph(){this.i._closeGraph(),this.i.simpleListeners=void 0,this.i.emptyPacketListeners=void 0}},class extends X0{get ga(){return this.i}pa(n,t,e){Ut(this,t,(i=>{const[s,r]=O0(this,n,i);this.ga._addBoundTextureAsImageToStream(i,s,r,e)}))}Z(n,t){hi(this,n,t),Ut(this,n,(e=>{this.ga._attachImageListener(e)}))}aa(n,t){hs(this,n,t),Ut(this,n,(e=>{this.ga._attachImageVectorListener(e)}))}}));var X0,ai=class extends OE{};async function ie(n,t,e){return(async function(i,s,r,o){return kE(i,s,r,o)})(n,e.canvas??(C2()?void 0:document.createElement("canvas")),t,e)}function F2(n,t,e,i){if(n.U){const r=new i2;if(e!=null&&e.regionOfInterest){if(!n.oa)throw Error("This task doesn't support region-of-interest.");var s=e.regionOfInterest;if(s.left>=s.right||s.top>=s.bottom)throw Error("Expected RectF with left < right and top < bottom.");if(s.left<0||s.top<0||s.right>1||s.bottom>1)throw Error("Expected RectF values to be in [0,1].");Bt(r,1,(s.left+s.right)/2),Bt(r,2,(s.top+s.bottom)/2),Bt(r,4,s.right-s.left),Bt(r,3,s.bottom-s.top)}else Bt(r,1,.5),Bt(r,2,.5),Bt(r,4,1),Bt(r,3,1);if(e!=null&&e.rotationDegrees){if((e==null?void 0:e.rotationDegrees)%90!=0)throw Error("Expected rotation to be a multiple of 90°.");if(Bt(r,5,-Math.PI*e.rotationDegrees/180),(e==null?void 0:e.rotationDegrees)%180!=0){const[o,a]=P2(t);e=De(r,3)*a/o,s=De(r,4)*o/a,Bt(r,4,e),Bt(r,3,s)}}n.g.addProtoToStream(r.g(),"mediapipe.NormalizedRect",n.U,i)}n.g.pa(t,n.X,i??performance.now()),n.finishProcessing()}function li(n,t,e){var i;if((i=n.baseOptions)!=null&&i.g())throw Error("Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.");F2(n,t,e,n.C+1)}function Li(n,t,e,i){var s;if(!((s=n.baseOptions)!=null&&s.g()))throw Error("Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.");F2(n,t,e,i)}function ro(n,t,e,i){var s=t.data;const r=t.width,o=r*(t=t.height);if((s instanceof Uint8Array||s instanceof Float32Array)&&s.length!==o)throw Error("Unsupported channel count: "+s.length/o);return n=new je([s],e,!1,n.g.i.canvas,n.P,r,t),i?n.clone():n}var kn=class extends Ku{constructor(n,t,e,i){super(n),this.g=n,this.X=t,this.U=e,this.oa=i,this.P=new I2}l(n,t=!0){if("runningMode"in n&&pe(this.baseOptions,2,ca(!!n.runningMode&&n.runningMode!=="IMAGE")),n.canvas!==void 0&&this.g.i.canvas!==n.canvas)throw Error("You must create a new task to reset the canvas.");return super.l(n,t)}close(){this.P.close(),super.close()}};kn.prototype.close=kn.prototype.close;var Hn=class extends kn{constructor(n,t){super(new ai(n,t),"image_in","norm_rect_in",!1),this.j={detections:[]},zt(n=this.h=new yc,0,1,t=new Ie),Bt(this.h,2,.5),Bt(this.h,3,.3)}get baseOptions(){return re(this.h,Ie,1)}set baseOptions(n){zt(this.h,0,1,n)}o(n){return"minDetectionConfidence"in n&&Bt(this.h,2,n.minDetectionConfidence??.5),"minSuppressionThreshold"in n&&Bt(this.h,3,n.minSuppressionThreshold??.3),this.l(n)}F(n,t){return this.j={detections:[]},li(this,n,t),this.j}G(n,t,e){return this.j={detections:[]},Li(this,n,e,t),this.j}m(){var n=new Bn;Re(n,"image_in"),Re(n,"norm_rect_in"),oe(n,"detections");const t=new Fn;Pi(t,xE,this.h);const e=new Mn;Un(e,2,"mediapipe.tasks.vision.face_detector.FaceDetectorGraph"),Ee(e,"IMAGE:image_in"),Ee(e,"NORM_RECT:norm_rect_in"),ee(e,"DETECTIONS:detections"),e.o(t),Kn(n,e),this.g.attachProtoVectorListener("detections",((i,s)=>{for(const r of i)i=t2(r),this.j.detections.push(T2(i));Mt(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{Mt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Hn.prototype.detectForVideo=Hn.prototype.G,Hn.prototype.detect=Hn.prototype.F,Hn.prototype.setOptions=Hn.prototype.o,Hn.createFromModelPath=async function(n,t){return ie(Hn,n,{baseOptions:{modelAssetPath:t}})},Hn.createFromModelBuffer=function(n,t){return ie(Hn,n,{baseOptions:{modelAssetBuffer:t}})},Hn.createFromOptions=function(n,t){return ie(Hn,n,t)};var _f=oi([61,146],[146,91],[91,181],[181,84],[84,17],[17,314],[314,405],[405,321],[321,375],[375,291],[61,185],[185,40],[40,39],[39,37],[37,0],[0,267],[267,269],[269,270],[270,409],[409,291],[78,95],[95,88],[88,178],[178,87],[87,14],[14,317],[317,402],[402,318],[318,324],[324,308],[78,191],[191,80],[80,81],[81,82],[82,13],[13,312],[312,311],[311,310],[310,415],[415,308]),vf=oi([263,249],[249,390],[390,373],[373,374],[374,380],[380,381],[381,382],[382,362],[263,466],[466,388],[388,387],[387,386],[386,385],[385,384],[384,398],[398,362]),yf=oi([276,283],[283,282],[282,295],[295,285],[300,293],[293,334],[334,296],[296,336]),B2=oi([474,475],[475,476],[476,477],[477,474]),xf=oi([33,7],[7,163],[163,144],[144,145],[145,153],[153,154],[154,155],[155,133],[33,246],[246,161],[161,160],[160,159],[159,158],[158,157],[157,173],[173,133]),Sf=oi([46,53],[53,52],[52,65],[65,55],[70,63],[63,105],[105,66],[66,107]),N2=oi([469,470],[470,471],[471,472],[472,469]),Mf=oi([10,338],[338,297],[297,332],[332,284],[284,251],[251,389],[389,356],[356,454],[454,323],[323,361],[361,288],[288,397],[397,365],[365,379],[379,378],[378,400],[400,377],[377,152],[152,148],[148,176],[176,149],[149,150],[150,136],[136,172],[172,58],[58,132],[132,93],[93,234],[234,127],[127,162],[162,21],[21,54],[54,103],[103,67],[67,109],[109,10]),O2=[..._f,...vf,...yf,...xf,...Sf,...Mf],z2=oi([127,34],[34,139],[139,127],[11,0],[0,37],[37,11],[232,231],[231,120],[120,232],[72,37],[37,39],[39,72],[128,121],[121,47],[47,128],[232,121],[121,128],[128,232],[104,69],[69,67],[67,104],[175,171],[171,148],[148,175],[118,50],[50,101],[101,118],[73,39],[39,40],[40,73],[9,151],[151,108],[108,9],[48,115],[115,131],[131,48],[194,204],[204,211],[211,194],[74,40],[40,185],[185,74],[80,42],[42,183],[183,80],[40,92],[92,186],[186,40],[230,229],[229,118],[118,230],[202,212],[212,214],[214,202],[83,18],[18,17],[17,83],[76,61],[61,146],[146,76],[160,29],[29,30],[30,160],[56,157],[157,173],[173,56],[106,204],[204,194],[194,106],[135,214],[214,192],[192,135],[203,165],[165,98],[98,203],[21,71],[71,68],[68,21],[51,45],[45,4],[4,51],[144,24],[24,23],[23,144],[77,146],[146,91],[91,77],[205,50],[50,187],[187,205],[201,200],[200,18],[18,201],[91,106],[106,182],[182,91],[90,91],[91,181],[181,90],[85,84],[84,17],[17,85],[206,203],[203,36],[36,206],[148,171],[171,140],[140,148],[92,40],[40,39],[39,92],[193,189],[189,244],[244,193],[159,158],[158,28],[28,159],[247,246],[246,161],[161,247],[236,3],[3,196],[196,236],[54,68],[68,104],[104,54],[193,168],[168,8],[8,193],[117,228],[228,31],[31,117],[189,193],[193,55],[55,189],[98,97],[97,99],[99,98],[126,47],[47,100],[100,126],[166,79],[79,218],[218,166],[155,154],[154,26],[26,155],[209,49],[49,131],[131,209],[135,136],[136,150],[150,135],[47,126],[126,217],[217,47],[223,52],[52,53],[53,223],[45,51],[51,134],[134,45],[211,170],[170,140],[140,211],[67,69],[69,108],[108,67],[43,106],[106,91],[91,43],[230,119],[119,120],[120,230],[226,130],[130,247],[247,226],[63,53],[53,52],[52,63],[238,20],[20,242],[242,238],[46,70],[70,156],[156,46],[78,62],[62,96],[96,78],[46,53],[53,63],[63,46],[143,34],[34,227],[227,143],[123,117],[117,111],[111,123],[44,125],[125,19],[19,44],[236,134],[134,51],[51,236],[216,206],[206,205],[205,216],[154,153],[153,22],[22,154],[39,37],[37,167],[167,39],[200,201],[201,208],[208,200],[36,142],[142,100],[100,36],[57,212],[212,202],[202,57],[20,60],[60,99],[99,20],[28,158],[158,157],[157,28],[35,226],[226,113],[113,35],[160,159],[159,27],[27,160],[204,202],[202,210],[210,204],[113,225],[225,46],[46,113],[43,202],[202,204],[204,43],[62,76],[76,77],[77,62],[137,123],[123,116],[116,137],[41,38],[38,72],[72,41],[203,129],[129,142],[142,203],[64,98],[98,240],[240,64],[49,102],[102,64],[64,49],[41,73],[73,74],[74,41],[212,216],[216,207],[207,212],[42,74],[74,184],[184,42],[169,170],[170,211],[211,169],[170,149],[149,176],[176,170],[105,66],[66,69],[69,105],[122,6],[6,168],[168,122],[123,147],[147,187],[187,123],[96,77],[77,90],[90,96],[65,55],[55,107],[107,65],[89,90],[90,180],[180,89],[101,100],[100,120],[120,101],[63,105],[105,104],[104,63],[93,137],[137,227],[227,93],[15,86],[86,85],[85,15],[129,102],[102,49],[49,129],[14,87],[87,86],[86,14],[55,8],[8,9],[9,55],[100,47],[47,121],[121,100],[145,23],[23,22],[22,145],[88,89],[89,179],[179,88],[6,122],[122,196],[196,6],[88,95],[95,96],[96,88],[138,172],[172,136],[136,138],[215,58],[58,172],[172,215],[115,48],[48,219],[219,115],[42,80],[80,81],[81,42],[195,3],[3,51],[51,195],[43,146],[146,61],[61,43],[171,175],[175,199],[199,171],[81,82],[82,38],[38,81],[53,46],[46,225],[225,53],[144,163],[163,110],[110,144],[52,65],[65,66],[66,52],[229,228],[228,117],[117,229],[34,127],[127,234],[234,34],[107,108],[108,69],[69,107],[109,108],[108,151],[151,109],[48,64],[64,235],[235,48],[62,78],[78,191],[191,62],[129,209],[209,126],[126,129],[111,35],[35,143],[143,111],[117,123],[123,50],[50,117],[222,65],[65,52],[52,222],[19,125],[125,141],[141,19],[221,55],[55,65],[65,221],[3,195],[195,197],[197,3],[25,7],[7,33],[33,25],[220,237],[237,44],[44,220],[70,71],[71,139],[139,70],[122,193],[193,245],[245,122],[247,130],[130,33],[33,247],[71,21],[21,162],[162,71],[170,169],[169,150],[150,170],[188,174],[174,196],[196,188],[216,186],[186,92],[92,216],[2,97],[97,167],[167,2],[141,125],[125,241],[241,141],[164,167],[167,37],[37,164],[72,38],[38,12],[12,72],[38,82],[82,13],[13,38],[63,68],[68,71],[71,63],[226,35],[35,111],[111,226],[101,50],[50,205],[205,101],[206,92],[92,165],[165,206],[209,198],[198,217],[217,209],[165,167],[167,97],[97,165],[220,115],[115,218],[218,220],[133,112],[112,243],[243,133],[239,238],[238,241],[241,239],[214,135],[135,169],[169,214],[190,173],[173,133],[133,190],[171,208],[208,32],[32,171],[125,44],[44,237],[237,125],[86,87],[87,178],[178,86],[85,86],[86,179],[179,85],[84,85],[85,180],[180,84],[83,84],[84,181],[181,83],[201,83],[83,182],[182,201],[137,93],[93,132],[132,137],[76,62],[62,183],[183,76],[61,76],[76,184],[184,61],[57,61],[61,185],[185,57],[212,57],[57,186],[186,212],[214,207],[207,187],[187,214],[34,143],[143,156],[156,34],[79,239],[239,237],[237,79],[123,137],[137,177],[177,123],[44,1],[1,4],[4,44],[201,194],[194,32],[32,201],[64,102],[102,129],[129,64],[213,215],[215,138],[138,213],[59,166],[166,219],[219,59],[242,99],[99,97],[97,242],[2,94],[94,141],[141,2],[75,59],[59,235],[235,75],[24,110],[110,228],[228,24],[25,130],[130,226],[226,25],[23,24],[24,229],[229,23],[22,23],[23,230],[230,22],[26,22],[22,231],[231,26],[112,26],[26,232],[232,112],[189,190],[190,243],[243,189],[221,56],[56,190],[190,221],[28,56],[56,221],[221,28],[27,28],[28,222],[222,27],[29,27],[27,223],[223,29],[30,29],[29,224],[224,30],[247,30],[30,225],[225,247],[238,79],[79,20],[20,238],[166,59],[59,75],[75,166],[60,75],[75,240],[240,60],[147,177],[177,215],[215,147],[20,79],[79,166],[166,20],[187,147],[147,213],[213,187],[112,233],[233,244],[244,112],[233,128],[128,245],[245,233],[128,114],[114,188],[188,128],[114,217],[217,174],[174,114],[131,115],[115,220],[220,131],[217,198],[198,236],[236,217],[198,131],[131,134],[134,198],[177,132],[132,58],[58,177],[143,35],[35,124],[124,143],[110,163],[163,7],[7,110],[228,110],[110,25],[25,228],[356,389],[389,368],[368,356],[11,302],[302,267],[267,11],[452,350],[350,349],[349,452],[302,303],[303,269],[269,302],[357,343],[343,277],[277,357],[452,453],[453,357],[357,452],[333,332],[332,297],[297,333],[175,152],[152,377],[377,175],[347,348],[348,330],[330,347],[303,304],[304,270],[270,303],[9,336],[336,337],[337,9],[278,279],[279,360],[360,278],[418,262],[262,431],[431,418],[304,408],[408,409],[409,304],[310,415],[415,407],[407,310],[270,409],[409,410],[410,270],[450,348],[348,347],[347,450],[422,430],[430,434],[434,422],[313,314],[314,17],[17,313],[306,307],[307,375],[375,306],[387,388],[388,260],[260,387],[286,414],[414,398],[398,286],[335,406],[406,418],[418,335],[364,367],[367,416],[416,364],[423,358],[358,327],[327,423],[251,284],[284,298],[298,251],[281,5],[5,4],[4,281],[373,374],[374,253],[253,373],[307,320],[320,321],[321,307],[425,427],[427,411],[411,425],[421,313],[313,18],[18,421],[321,405],[405,406],[406,321],[320,404],[404,405],[405,320],[315,16],[16,17],[17,315],[426,425],[425,266],[266,426],[377,400],[400,369],[369,377],[322,391],[391,269],[269,322],[417,465],[465,464],[464,417],[386,257],[257,258],[258,386],[466,260],[260,388],[388,466],[456,399],[399,419],[419,456],[284,332],[332,333],[333,284],[417,285],[285,8],[8,417],[346,340],[340,261],[261,346],[413,441],[441,285],[285,413],[327,460],[460,328],[328,327],[355,371],[371,329],[329,355],[392,439],[439,438],[438,392],[382,341],[341,256],[256,382],[429,420],[420,360],[360,429],[364,394],[394,379],[379,364],[277,343],[343,437],[437,277],[443,444],[444,283],[283,443],[275,440],[440,363],[363,275],[431,262],[262,369],[369,431],[297,338],[338,337],[337,297],[273,375],[375,321],[321,273],[450,451],[451,349],[349,450],[446,342],[342,467],[467,446],[293,334],[334,282],[282,293],[458,461],[461,462],[462,458],[276,353],[353,383],[383,276],[308,324],[324,325],[325,308],[276,300],[300,293],[293,276],[372,345],[345,447],[447,372],[352,345],[345,340],[340,352],[274,1],[1,19],[19,274],[456,248],[248,281],[281,456],[436,427],[427,425],[425,436],[381,256],[256,252],[252,381],[269,391],[391,393],[393,269],[200,199],[199,428],[428,200],[266,330],[330,329],[329,266],[287,273],[273,422],[422,287],[250,462],[462,328],[328,250],[258,286],[286,384],[384,258],[265,353],[353,342],[342,265],[387,259],[259,257],[257,387],[424,431],[431,430],[430,424],[342,353],[353,276],[276,342],[273,335],[335,424],[424,273],[292,325],[325,307],[307,292],[366,447],[447,345],[345,366],[271,303],[303,302],[302,271],[423,266],[266,371],[371,423],[294,455],[455,460],[460,294],[279,278],[278,294],[294,279],[271,272],[272,304],[304,271],[432,434],[434,427],[427,432],[272,407],[407,408],[408,272],[394,430],[430,431],[431,394],[395,369],[369,400],[400,395],[334,333],[333,299],[299,334],[351,417],[417,168],[168,351],[352,280],[280,411],[411,352],[325,319],[319,320],[320,325],[295,296],[296,336],[336,295],[319,403],[403,404],[404,319],[330,348],[348,349],[349,330],[293,298],[298,333],[333,293],[323,454],[454,447],[447,323],[15,16],[16,315],[315,15],[358,429],[429,279],[279,358],[14,15],[15,316],[316,14],[285,336],[336,9],[9,285],[329,349],[349,350],[350,329],[374,380],[380,252],[252,374],[318,402],[402,403],[403,318],[6,197],[197,419],[419,6],[318,319],[319,325],[325,318],[367,364],[364,365],[365,367],[435,367],[367,397],[397,435],[344,438],[438,439],[439,344],[272,271],[271,311],[311,272],[195,5],[5,281],[281,195],[273,287],[287,291],[291,273],[396,428],[428,199],[199,396],[311,271],[271,268],[268,311],[283,444],[444,445],[445,283],[373,254],[254,339],[339,373],[282,334],[334,296],[296,282],[449,347],[347,346],[346,449],[264,447],[447,454],[454,264],[336,296],[296,299],[299,336],[338,10],[10,151],[151,338],[278,439],[439,455],[455,278],[292,407],[407,415],[415,292],[358,371],[371,355],[355,358],[340,345],[345,372],[372,340],[346,347],[347,280],[280,346],[442,443],[443,282],[282,442],[19,94],[94,370],[370,19],[441,442],[442,295],[295,441],[248,419],[419,197],[197,248],[263,255],[255,359],[359,263],[440,275],[275,274],[274,440],[300,383],[383,368],[368,300],[351,412],[412,465],[465,351],[263,467],[467,466],[466,263],[301,368],[368,389],[389,301],[395,378],[378,379],[379,395],[412,351],[351,419],[419,412],[436,426],[426,322],[322,436],[2,164],[164,393],[393,2],[370,462],[462,461],[461,370],[164,0],[0,267],[267,164],[302,11],[11,12],[12,302],[268,12],[12,13],[13,268],[293,300],[300,301],[301,293],[446,261],[261,340],[340,446],[330,266],[266,425],[425,330],[426,423],[423,391],[391,426],[429,355],[355,437],[437,429],[391,327],[327,326],[326,391],[440,457],[457,438],[438,440],[341,382],[382,362],[362,341],[459,457],[457,461],[461,459],[434,430],[430,394],[394,434],[414,463],[463,362],[362,414],[396,369],[369,262],[262,396],[354,461],[461,457],[457,354],[316,403],[403,402],[402,316],[315,404],[404,403],[403,315],[314,405],[405,404],[404,314],[313,406],[406,405],[405,313],[421,418],[418,406],[406,421],[366,401],[401,361],[361,366],[306,408],[408,407],[407,306],[291,409],[409,408],[408,291],[287,410],[410,409],[409,287],[432,436],[436,410],[410,432],[434,416],[416,411],[411,434],[264,368],[368,383],[383,264],[309,438],[438,457],[457,309],[352,376],[376,401],[401,352],[274,275],[275,4],[4,274],[421,428],[428,262],[262,421],[294,327],[327,358],[358,294],[433,416],[416,367],[367,433],[289,455],[455,439],[439,289],[462,370],[370,326],[326,462],[2,326],[326,370],[370,2],[305,460],[460,455],[455,305],[254,449],[449,448],[448,254],[255,261],[261,446],[446,255],[253,450],[450,449],[449,253],[252,451],[451,450],[450,252],[256,452],[452,451],[451,256],[341,453],[453,452],[452,341],[413,464],[464,463],[463,413],[441,413],[413,414],[414,441],[258,442],[442,441],[441,258],[257,443],[443,442],[442,257],[259,444],[444,443],[443,259],[260,445],[445,444],[444,260],[467,342],[342,445],[445,467],[459,458],[458,250],[250,459],[289,392],[392,290],[290,289],[290,328],[328,460],[460,290],[376,433],[433,435],[435,376],[250,290],[290,392],[392,250],[411,416],[416,433],[433,411],[341,463],[463,464],[464,341],[453,464],[464,465],[465,453],[357,465],[465,412],[412,357],[343,412],[412,399],[399,343],[360,363],[363,440],[440,360],[437,399],[399,456],[456,437],[420,456],[456,363],[363,420],[401,435],[435,288],[288,401],[372,383],[383,353],[353,372],[339,255],[255,249],[249,339],[448,261],[261,255],[255,448],[133,243],[243,190],[190,133],[133,155],[155,112],[112,133],[33,246],[246,247],[247,33],[33,130],[130,25],[25,33],[398,384],[384,286],[286,398],[362,398],[398,414],[414,362],[362,463],[463,341],[341,362],[263,359],[359,467],[467,263],[263,249],[249,255],[255,263],[466,467],[467,260],[260,466],[75,60],[60,166],[166,75],[238,239],[239,79],[79,238],[162,127],[127,139],[139,162],[72,11],[11,37],[37,72],[121,232],[232,120],[120,121],[73,72],[72,39],[39,73],[114,128],[128,47],[47,114],[233,232],[232,128],[128,233],[103,104],[104,67],[67,103],[152,175],[175,148],[148,152],[119,118],[118,101],[101,119],[74,73],[73,40],[40,74],[107,9],[9,108],[108,107],[49,48],[48,131],[131,49],[32,194],[194,211],[211,32],[184,74],[74,185],[185,184],[191,80],[80,183],[183,191],[185,40],[40,186],[186,185],[119,230],[230,118],[118,119],[210,202],[202,214],[214,210],[84,83],[83,17],[17,84],[77,76],[76,146],[146,77],[161,160],[160,30],[30,161],[190,56],[56,173],[173,190],[182,106],[106,194],[194,182],[138,135],[135,192],[192,138],[129,203],[203,98],[98,129],[54,21],[21,68],[68,54],[5,51],[51,4],[4,5],[145,144],[144,23],[23,145],[90,77],[77,91],[91,90],[207,205],[205,187],[187,207],[83,201],[201,18],[18,83],[181,91],[91,182],[182,181],[180,90],[90,181],[181,180],[16,85],[85,17],[17,16],[205,206],[206,36],[36,205],[176,148],[148,140],[140,176],[165,92],[92,39],[39,165],[245,193],[193,244],[244,245],[27,159],[159,28],[28,27],[30,247],[247,161],[161,30],[174,236],[236,196],[196,174],[103,54],[54,104],[104,103],[55,193],[193,8],[8,55],[111,117],[117,31],[31,111],[221,189],[189,55],[55,221],[240,98],[98,99],[99,240],[142,126],[126,100],[100,142],[219,166],[166,218],[218,219],[112,155],[155,26],[26,112],[198,209],[209,131],[131,198],[169,135],[135,150],[150,169],[114,47],[47,217],[217,114],[224,223],[223,53],[53,224],[220,45],[45,134],[134,220],[32,211],[211,140],[140,32],[109,67],[67,108],[108,109],[146,43],[43,91],[91,146],[231,230],[230,120],[120,231],[113,226],[226,247],[247,113],[105,63],[63,52],[52,105],[241,238],[238,242],[242,241],[124,46],[46,156],[156,124],[95,78],[78,96],[96,95],[70,46],[46,63],[63,70],[116,143],[143,227],[227,116],[116,123],[123,111],[111,116],[1,44],[44,19],[19,1],[3,236],[236,51],[51,3],[207,216],[216,205],[205,207],[26,154],[154,22],[22,26],[165,39],[39,167],[167,165],[199,200],[200,208],[208,199],[101,36],[36,100],[100,101],[43,57],[57,202],[202,43],[242,20],[20,99],[99,242],[56,28],[28,157],[157,56],[124,35],[35,113],[113,124],[29,160],[160,27],[27,29],[211,204],[204,210],[210,211],[124,113],[113,46],[46,124],[106,43],[43,204],[204,106],[96,62],[62,77],[77,96],[227,137],[137,116],[116,227],[73,41],[41,72],[72,73],[36,203],[203,142],[142,36],[235,64],[64,240],[240,235],[48,49],[49,64],[64,48],[42,41],[41,74],[74,42],[214,212],[212,207],[207,214],[183,42],[42,184],[184,183],[210,169],[169,211],[211,210],[140,170],[170,176],[176,140],[104,105],[105,69],[69,104],[193,122],[122,168],[168,193],[50,123],[123,187],[187,50],[89,96],[96,90],[90,89],[66,65],[65,107],[107,66],[179,89],[89,180],[180,179],[119,101],[101,120],[120,119],[68,63],[63,104],[104,68],[234,93],[93,227],[227,234],[16,15],[15,85],[85,16],[209,129],[129,49],[49,209],[15,14],[14,86],[86,15],[107,55],[55,9],[9,107],[120,100],[100,121],[121,120],[153,145],[145,22],[22,153],[178,88],[88,179],[179,178],[197,6],[6,196],[196,197],[89,88],[88,96],[96,89],[135,138],[138,136],[136,135],[138,215],[215,172],[172,138],[218,115],[115,219],[219,218],[41,42],[42,81],[81,41],[5,195],[195,51],[51,5],[57,43],[43,61],[61,57],[208,171],[171,199],[199,208],[41,81],[81,38],[38,41],[224,53],[53,225],[225,224],[24,144],[144,110],[110,24],[105,52],[52,66],[66,105],[118,229],[229,117],[117,118],[227,34],[34,234],[234,227],[66,107],[107,69],[69,66],[10,109],[109,151],[151,10],[219,48],[48,235],[235,219],[183,62],[62,191],[191,183],[142,129],[129,126],[126,142],[116,111],[111,143],[143,116],[118,117],[117,50],[50,118],[223,222],[222,52],[52,223],[94,19],[19,141],[141,94],[222,221],[221,65],[65,222],[196,3],[3,197],[197,196],[45,220],[220,44],[44,45],[156,70],[70,139],[139,156],[188,122],[122,245],[245,188],[139,71],[71,162],[162,139],[149,170],[170,150],[150,149],[122,188],[188,196],[196,122],[206,216],[216,92],[92,206],[164,2],[2,167],[167,164],[242,141],[141,241],[241,242],[0,164],[164,37],[37,0],[11,72],[72,12],[12,11],[12,38],[38,13],[13,12],[70,63],[63,71],[71,70],[31,226],[226,111],[111,31],[36,101],[101,205],[205,36],[203,206],[206,165],[165,203],[126,209],[209,217],[217,126],[98,165],[165,97],[97,98],[237,220],[220,218],[218,237],[237,239],[239,241],[241,237],[210,214],[214,169],[169,210],[140,171],[171,32],[32,140],[241,125],[125,237],[237,241],[179,86],[86,178],[178,179],[180,85],[85,179],[179,180],[181,84],[84,180],[180,181],[182,83],[83,181],[181,182],[194,201],[201,182],[182,194],[177,137],[137,132],[132,177],[184,76],[76,183],[183,184],[185,61],[61,184],[184,185],[186,57],[57,185],[185,186],[216,212],[212,186],[186,216],[192,214],[214,187],[187,192],[139,34],[34,156],[156,139],[218,79],[79,237],[237,218],[147,123],[123,177],[177,147],[45,44],[44,4],[4,45],[208,201],[201,32],[32,208],[98,64],[64,129],[129,98],[192,213],[213,138],[138,192],[235,59],[59,219],[219,235],[141,242],[242,97],[97,141],[97,2],[2,141],[141,97],[240,75],[75,235],[235,240],[229,24],[24,228],[228,229],[31,25],[25,226],[226,31],[230,23],[23,229],[229,230],[231,22],[22,230],[230,231],[232,26],[26,231],[231,232],[233,112],[112,232],[232,233],[244,189],[189,243],[243,244],[189,221],[221,190],[190,189],[222,28],[28,221],[221,222],[223,27],[27,222],[222,223],[224,29],[29,223],[223,224],[225,30],[30,224],[224,225],[113,247],[247,225],[225,113],[99,60],[60,240],[240,99],[213,147],[147,215],[215,213],[60,20],[20,166],[166,60],[192,187],[187,213],[213,192],[243,112],[112,244],[244,243],[244,233],[233,245],[245,244],[245,128],[128,188],[188,245],[188,114],[114,174],[174,188],[134,131],[131,220],[220,134],[174,217],[217,236],[236,174],[236,198],[198,134],[134,236],[215,177],[177,58],[58,215],[156,143],[143,124],[124,156],[25,110],[110,7],[7,25],[31,228],[228,25],[25,31],[264,356],[356,368],[368,264],[0,11],[11,267],[267,0],[451,452],[452,349],[349,451],[267,302],[302,269],[269,267],[350,357],[357,277],[277,350],[350,452],[452,357],[357,350],[299,333],[333,297],[297,299],[396,175],[175,377],[377,396],[280,347],[347,330],[330,280],[269,303],[303,270],[270,269],[151,9],[9,337],[337,151],[344,278],[278,360],[360,344],[424,418],[418,431],[431,424],[270,304],[304,409],[409,270],[272,310],[310,407],[407,272],[322,270],[270,410],[410,322],[449,450],[450,347],[347,449],[432,422],[422,434],[434,432],[18,313],[313,17],[17,18],[291,306],[306,375],[375,291],[259,387],[387,260],[260,259],[424,335],[335,418],[418,424],[434,364],[364,416],[416,434],[391,423],[423,327],[327,391],[301,251],[251,298],[298,301],[275,281],[281,4],[4,275],[254,373],[373,253],[253,254],[375,307],[307,321],[321,375],[280,425],[425,411],[411,280],[200,421],[421,18],[18,200],[335,321],[321,406],[406,335],[321,320],[320,405],[405,321],[314,315],[315,17],[17,314],[423,426],[426,266],[266,423],[396,377],[377,369],[369,396],[270,322],[322,269],[269,270],[413,417],[417,464],[464,413],[385,386],[386,258],[258,385],[248,456],[456,419],[419,248],[298,284],[284,333],[333,298],[168,417],[417,8],[8,168],[448,346],[346,261],[261,448],[417,413],[413,285],[285,417],[326,327],[327,328],[328,326],[277,355],[355,329],[329,277],[309,392],[392,438],[438,309],[381,382],[382,256],[256,381],[279,429],[429,360],[360,279],[365,364],[364,379],[379,365],[355,277],[277,437],[437,355],[282,443],[443,283],[283,282],[281,275],[275,363],[363,281],[395,431],[431,369],[369,395],[299,297],[297,337],[337,299],[335,273],[273,321],[321,335],[348,450],[450,349],[349,348],[359,446],[446,467],[467,359],[283,293],[293,282],[282,283],[250,458],[458,462],[462,250],[300,276],[276,383],[383,300],[292,308],[308,325],[325,292],[283,276],[276,293],[293,283],[264,372],[372,447],[447,264],[346,352],[352,340],[340,346],[354,274],[274,19],[19,354],[363,456],[456,281],[281,363],[426,436],[436,425],[425,426],[380,381],[381,252],[252,380],[267,269],[269,393],[393,267],[421,200],[200,428],[428,421],[371,266],[266,329],[329,371],[432,287],[287,422],[422,432],[290,250],[250,328],[328,290],[385,258],[258,384],[384,385],[446,265],[265,342],[342,446],[386,387],[387,257],[257,386],[422,424],[424,430],[430,422],[445,342],[342,276],[276,445],[422,273],[273,424],[424,422],[306,292],[292,307],[307,306],[352,366],[366,345],[345,352],[268,271],[271,302],[302,268],[358,423],[423,371],[371,358],[327,294],[294,460],[460,327],[331,279],[279,294],[294,331],[303,271],[271,304],[304,303],[436,432],[432,427],[427,436],[304,272],[272,408],[408,304],[395,394],[394,431],[431,395],[378,395],[395,400],[400,378],[296,334],[334,299],[299,296],[6,351],[351,168],[168,6],[376,352],[352,411],[411,376],[307,325],[325,320],[320,307],[285,295],[295,336],[336,285],[320,319],[319,404],[404,320],[329,330],[330,349],[349,329],[334,293],[293,333],[333,334],[366,323],[323,447],[447,366],[316,15],[15,315],[315,316],[331,358],[358,279],[279,331],[317,14],[14,316],[316,317],[8,285],[285,9],[9,8],[277,329],[329,350],[350,277],[253,374],[374,252],[252,253],[319,318],[318,403],[403,319],[351,6],[6,419],[419,351],[324,318],[318,325],[325,324],[397,367],[367,365],[365,397],[288,435],[435,397],[397,288],[278,344],[344,439],[439,278],[310,272],[272,311],[311,310],[248,195],[195,281],[281,248],[375,273],[273,291],[291,375],[175,396],[396,199],[199,175],[312,311],[311,268],[268,312],[276,283],[283,445],[445,276],[390,373],[373,339],[339,390],[295,282],[282,296],[296,295],[448,449],[449,346],[346,448],[356,264],[264,454],[454,356],[337,336],[336,299],[299,337],[337,338],[338,151],[151,337],[294,278],[278,455],[455,294],[308,292],[292,415],[415,308],[429,358],[358,355],[355,429],[265,340],[340,372],[372,265],[352,346],[346,280],[280,352],[295,442],[442,282],[282,295],[354,19],[19,370],[370,354],[285,441],[441,295],[295,285],[195,248],[248,197],[197,195],[457,440],[440,274],[274,457],[301,300],[300,368],[368,301],[417,351],[351,465],[465,417],[251,301],[301,389],[389,251],[394,395],[395,379],[379,394],[399,412],[412,419],[419,399],[410,436],[436,322],[322,410],[326,2],[2,393],[393,326],[354,370],[370,461],[461,354],[393,164],[164,267],[267,393],[268,302],[302,12],[12,268],[312,268],[268,13],[13,312],[298,293],[293,301],[301,298],[265,446],[446,340],[340,265],[280,330],[330,425],[425,280],[322,426],[426,391],[391,322],[420,429],[429,437],[437,420],[393,391],[391,326],[326,393],[344,440],[440,438],[438,344],[458,459],[459,461],[461,458],[364,434],[434,394],[394,364],[428,396],[396,262],[262,428],[274,354],[354,457],[457,274],[317,316],[316,402],[402,317],[316,315],[315,403],[403,316],[315,314],[314,404],[404,315],[314,313],[313,405],[405,314],[313,421],[421,406],[406,313],[323,366],[366,361],[361,323],[292,306],[306,407],[407,292],[306,291],[291,408],[408,306],[291,287],[287,409],[409,291],[287,432],[432,410],[410,287],[427,434],[434,411],[411,427],[372,264],[264,383],[383,372],[459,309],[309,457],[457,459],[366,352],[352,401],[401,366],[1,274],[274,4],[4,1],[418,421],[421,262],[262,418],[331,294],[294,358],[358,331],[435,433],[433,367],[367,435],[392,289],[289,439],[439,392],[328,462],[462,326],[326,328],[94,2],[2,370],[370,94],[289,305],[305,455],[455,289],[339,254],[254,448],[448,339],[359,255],[255,446],[446,359],[254,253],[253,449],[449,254],[253,252],[252,450],[450,253],[252,256],[256,451],[451,252],[256,341],[341,452],[452,256],[414,413],[413,463],[463,414],[286,441],[441,414],[414,286],[286,258],[258,441],[441,286],[258,257],[257,442],[442,258],[257,259],[259,443],[443,257],[259,260],[260,444],[444,259],[260,467],[467,445],[445,260],[309,459],[459,250],[250,309],[305,289],[289,290],[290,305],[305,290],[290,460],[460,305],[401,376],[376,435],[435,401],[309,250],[250,392],[392,309],[376,411],[411,433],[433,376],[453,341],[341,464],[464,453],[357,453],[453,465],[465,357],[343,357],[357,412],[412,343],[437,343],[343,399],[399,437],[344,360],[360,440],[440,344],[420,437],[437,456],[456,420],[360,420],[420,363],[363,360],[361,401],[401,288],[288,361],[265,372],[372,353],[353,265],[390,339],[339,249],[249,390],[339,448],[448,255],[255,339]);function q0(n){n.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]}}var we=class extends kn{constructor(n,t){super(new ai(n,t),"image_in","norm_rect",!1),this.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]},this.outputFacialTransformationMatrixes=this.outputFaceBlendshapes=!1,zt(n=this.h=new l2,0,1,t=new Ie),this.A=new a2,zt(this.h,0,3,this.A),this.u=new yc,zt(this.h,0,2,this.u),ts(this.u,4,1),Bt(this.u,2,.5),Bt(this.A,2,.5),Bt(this.h,4,.5)}get baseOptions(){return re(this.h,Ie,1)}set baseOptions(n){zt(this.h,0,1,n)}o(n){return"numFaces"in n&&ts(this.u,4,n.numFaces??1),"minFaceDetectionConfidence"in n&&Bt(this.u,2,n.minFaceDetectionConfidence??.5),"minTrackingConfidence"in n&&Bt(this.h,4,n.minTrackingConfidence??.5),"minFacePresenceConfidence"in n&&Bt(this.A,2,n.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in n&&(this.outputFaceBlendshapes=!!n.outputFaceBlendshapes),"outputFacialTransformationMatrixes"in n&&(this.outputFacialTransformationMatrixes=!!n.outputFacialTransformationMatrixes),this.l(n)}F(n,t){return q0(this),li(this,n,t),this.j}G(n,t,e){return q0(this),Li(this,n,e,t),this.j}m(){var n=new Bn;Re(n,"image_in"),Re(n,"norm_rect"),oe(n,"face_landmarks");const t=new Fn;Pi(t,ME,this.h);const e=new Mn;Un(e,2,"mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph"),Ee(e,"IMAGE:image_in"),Ee(e,"NORM_RECT:norm_rect"),ee(e,"NORM_LANDMARKS:face_landmarks"),e.o(t),Kn(n,e),this.g.attachProtoVectorListener("face_landmarks",((i,s)=>{for(const r of i)i=Ma(r),this.j.faceLandmarks.push(xc(i));Mt(this,s)})),this.g.attachEmptyPacketListener("face_landmarks",(i=>{Mt(this,i)})),this.outputFaceBlendshapes&&(oe(n,"blendshapes"),ee(e,"BLENDSHAPES:blendshapes"),this.g.attachProtoVectorListener("blendshapes",((i,s)=>{if(this.outputFaceBlendshapes)for(const r of i)i=vc(r),this.j.faceBlendshapes.push(pf(i.g()??[]));Mt(this,s)})),this.g.attachEmptyPacketListener("blendshapes",(i=>{Mt(this,i)}))),this.outputFacialTransformationMatrixes&&(oe(n,"face_geometry"),ee(e,"FACE_GEOMETRY:face_geometry"),this.g.attachProtoVectorListener("face_geometry",((i,s)=>{if(this.outputFacialTransformationMatrixes)for(const r of i)(i=re(i=SE(r),dE,2))&&this.j.facialTransformationMatrixes.push({rows:jn(i,1)??0??0,columns:jn(i,2)??0??0,data:zs(i,3,yi,Os()).slice()??[]});Mt(this,s)})),this.g.attachEmptyPacketListener("face_geometry",(i=>{Mt(this,i)}))),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};we.prototype.detectForVideo=we.prototype.G,we.prototype.detect=we.prototype.F,we.prototype.setOptions=we.prototype.o,we.createFromModelPath=function(n,t){return ie(we,n,{baseOptions:{modelAssetPath:t}})},we.createFromModelBuffer=function(n,t){return ie(we,n,{baseOptions:{modelAssetBuffer:t}})},we.createFromOptions=function(n,t){return ie(we,n,t)},we.FACE_LANDMARKS_LIPS=_f,we.FACE_LANDMARKS_LEFT_EYE=vf,we.FACE_LANDMARKS_LEFT_EYEBROW=yf,we.FACE_LANDMARKS_LEFT_IRIS=B2,we.FACE_LANDMARKS_RIGHT_EYE=xf,we.FACE_LANDMARKS_RIGHT_EYEBROW=Sf,we.FACE_LANDMARKS_RIGHT_IRIS=N2,we.FACE_LANDMARKS_FACE_OVAL=Mf,we.FACE_LANDMARKS_CONTOURS=O2,we.FACE_LANDMARKS_TESSELATION=z2;var wf=oi([0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]);function Y0(n){n.gestures=[],n.landmarks=[],n.worldLandmarks=[],n.handedness=[]}function j0(n){return n.gestures.length===0?{gestures:[],landmarks:[],worldLandmarks:[],handedness:[],handednesses:[]}:{gestures:n.gestures,landmarks:n.landmarks,worldLandmarks:n.worldLandmarks,handedness:n.handedness,handednesses:n.handedness}}function $0(n,t=!0){const e=[];for(const s of n){var i=vc(s);n=[];for(const r of i.g())i=t&&jn(r,1)!=null?jn(r,1)??0:-1,n.push({score:De(r,2)??0,index:i,categoryName:sn(Ce(r,3))??""??"",displayName:sn(Ce(r,4))??""??""});e.push(n)}return e}var Tn=class extends kn{constructor(n,t){super(new ai(n,t),"image_in","norm_rect",!1),this.gestures=[],this.landmarks=[],this.worldLandmarks=[],this.handedness=[],zt(n=this.j=new u2,0,1,t=new Ie),this.u=new hf,zt(this.j,0,2,this.u),this.D=new cf,zt(this.u,0,3,this.D),this.A=new h2,zt(this.u,0,2,this.A),this.h=new wE,zt(this.j,0,3,this.h),Bt(this.A,2,.5),Bt(this.u,4,.5),Bt(this.D,2,.5)}get baseOptions(){return re(this.j,Ie,1)}set baseOptions(n){zt(this.j,0,1,n)}o(n){var s,r,o,a;if(ts(this.A,3,n.numHands??1),"minHandDetectionConfidence"in n&&Bt(this.A,2,n.minHandDetectionConfidence??.5),"minTrackingConfidence"in n&&Bt(this.u,4,n.minTrackingConfidence??.5),"minHandPresenceConfidence"in n&&Bt(this.D,2,n.minHandPresenceConfidence??.5),n.cannedGesturesClassifierOptions){var t=new Cr,e=t,i=$u(n.cannedGesturesClassifierOptions,(s=re(this.h,Cr,3))==null?void 0:s.l());zt(e,0,2,i),zt(this.h,0,3,t)}else n.cannedGesturesClassifierOptions===void 0&&((r=re(this.h,Cr,3))==null||r.g());return n.customGesturesClassifierOptions?(zt(e=t=new Cr,0,2,i=$u(n.customGesturesClassifierOptions,(o=re(this.h,Cr,4))==null?void 0:o.l())),zt(this.h,0,4,t)):n.customGesturesClassifierOptions===void 0&&((a=re(this.h,Cr,4))==null||a.g()),this.l(n)}Ha(n,t){return Y0(this),li(this,n,t),j0(this)}Ia(n,t,e){return Y0(this),Li(this,n,e,t),j0(this)}m(){var n=new Bn;Re(n,"image_in"),Re(n,"norm_rect"),oe(n,"hand_gestures"),oe(n,"hand_landmarks"),oe(n,"world_hand_landmarks"),oe(n,"handedness");const t=new Fn;Pi(t,bE,this.j);const e=new Mn;Un(e,2,"mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph"),Ee(e,"IMAGE:image_in"),Ee(e,"NORM_RECT:norm_rect"),ee(e,"HAND_GESTURES:hand_gestures"),ee(e,"LANDMARKS:hand_landmarks"),ee(e,"WORLD_LANDMARKS:world_hand_landmarks"),ee(e,"HANDEDNESS:handedness"),e.o(t),Kn(n,e),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(const r of i){i=Ma(r);const o=[];for(const a of Qi(i,n2,1))o.push({x:De(a,1)??0,y:De(a,2)??0,z:De(a,3)??0,visibility:De(a,4)??0});this.landmarks.push(o)}Mt(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{Mt(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(const r of i){i=Hr(r);const o=[];for(const a of Qi(i,e2,1))o.push({x:De(a,1)??0,y:De(a,2)??0,z:De(a,3)??0,visibility:De(a,4)??0});this.worldLandmarks.push(o)}Mt(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{Mt(this,i)})),this.g.attachProtoVectorListener("hand_gestures",((i,s)=>{this.gestures.push(...$0(i,!1)),Mt(this,s)})),this.g.attachEmptyPacketListener("hand_gestures",(i=>{Mt(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{this.handedness.push(...$0(i)),Mt(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{Mt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};function K0(n){return{landmarks:n.landmarks,worldLandmarks:n.worldLandmarks,handednesses:n.handedness,handedness:n.handedness}}Tn.prototype.recognizeForVideo=Tn.prototype.Ia,Tn.prototype.recognize=Tn.prototype.Ha,Tn.prototype.setOptions=Tn.prototype.o,Tn.createFromModelPath=function(n,t){return ie(Tn,n,{baseOptions:{modelAssetPath:t}})},Tn.createFromModelBuffer=function(n,t){return ie(Tn,n,{baseOptions:{modelAssetBuffer:t}})},Tn.createFromOptions=function(n,t){return ie(Tn,n,t)},Tn.HAND_CONNECTIONS=wf;var mn=class extends kn{constructor(n,t){super(new ai(n,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.handedness=[],zt(n=this.h=new hf,0,1,t=new Ie),this.u=new cf,zt(this.h,0,3,this.u),this.j=new h2,zt(this.h,0,2,this.j),ts(this.j,3,1),Bt(this.j,2,.5),Bt(this.u,2,.5),Bt(this.h,4,.5)}get baseOptions(){return re(this.h,Ie,1)}set baseOptions(n){zt(this.h,0,1,n)}o(n){return"numHands"in n&&ts(this.j,3,n.numHands??1),"minHandDetectionConfidence"in n&&Bt(this.j,2,n.minHandDetectionConfidence??.5),"minTrackingConfidence"in n&&Bt(this.h,4,n.minTrackingConfidence??.5),"minHandPresenceConfidence"in n&&Bt(this.u,2,n.minHandPresenceConfidence??.5),this.l(n)}F(n,t){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],li(this,n,t),K0(this)}G(n,t,e){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Li(this,n,e,t),K0(this)}m(){var n=new Bn;Re(n,"image_in"),Re(n,"norm_rect"),oe(n,"hand_landmarks"),oe(n,"world_hand_landmarks"),oe(n,"handedness");const t=new Fn;Pi(t,EE,this.h);const e=new Mn;Un(e,2,"mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph"),Ee(e,"IMAGE:image_in"),Ee(e,"NORM_RECT:norm_rect"),ee(e,"LANDMARKS:hand_landmarks"),ee(e,"WORLD_LANDMARKS:world_hand_landmarks"),ee(e,"HANDEDNESS:handedness"),e.o(t),Kn(n,e),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(const r of i)i=Ma(r),this.landmarks.push(xc(i));Mt(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{Mt(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(const r of i)i=Hr(r),this.worldLandmarks.push(Qo(i));Mt(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{Mt(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{var r=this.handedness,o=r.push;const a=[];for(const l of i){i=vc(l);const c=[];for(const h of i.g())c.push({score:De(h,2)??0,index:jn(h,1)??0??-1,categoryName:sn(Ce(h,3))??""??"",displayName:sn(Ce(h,4))??""??""});a.push(c)}o.call(r,...a),Mt(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{Mt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};mn.prototype.detectForVideo=mn.prototype.G,mn.prototype.detect=mn.prototype.F,mn.prototype.setOptions=mn.prototype.o,mn.createFromModelPath=function(n,t){return ie(mn,n,{baseOptions:{modelAssetPath:t}})},mn.createFromModelBuffer=function(n,t){return ie(mn,n,{baseOptions:{modelAssetBuffer:t}})},mn.createFromOptions=function(n,t){return ie(mn,n,t)},mn.HAND_CONNECTIONS=wf;var H2=oi([0,1],[1,2],[2,3],[3,7],[0,4],[4,5],[5,6],[6,8],[9,10],[11,12],[11,13],[13,15],[15,17],[15,19],[15,21],[17,19],[12,14],[14,16],[16,18],[16,20],[16,22],[18,20],[11,23],[12,24],[23,24],[23,25],[24,26],[25,27],[26,28],[27,29],[28,30],[29,31],[30,32],[27,31],[28,32]);function Z0(n){n.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]}}function J0(n){try{if(!n.D)return n.h;n.D(n.h)}finally{Mc(n)}}function hl(n,t){n=Ma(n),t.push(xc(n))}var Me=class extends kn{constructor(n,t){super(new ai(n,t),"input_frames_image",null,!1),this.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]},this.outputPoseSegmentationMasks=this.outputFaceBlendshapes=!1,zt(n=this.j=new g2,0,1,t=new Ie),this.I=new cf,zt(this.j,0,2,this.I),this.W=new TE,zt(this.j,0,3,this.W),this.u=new yc,zt(this.j,0,4,this.u),this.O=new a2,zt(this.j,0,5,this.O),this.A=new p2,zt(this.j,0,6,this.A),this.M=new m2,zt(this.j,0,7,this.M),Bt(this.u,2,.5),Bt(this.u,3,.3),Bt(this.O,2,.5),Bt(this.A,2,.5),Bt(this.A,3,.3),Bt(this.M,2,.5),Bt(this.I,2,.5)}get baseOptions(){return re(this.j,Ie,1)}set baseOptions(n){zt(this.j,0,1,n)}o(n){return"minFaceDetectionConfidence"in n&&Bt(this.u,2,n.minFaceDetectionConfidence??.5),"minFaceSuppressionThreshold"in n&&Bt(this.u,3,n.minFaceSuppressionThreshold??.3),"minFacePresenceConfidence"in n&&Bt(this.O,2,n.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in n&&(this.outputFaceBlendshapes=!!n.outputFaceBlendshapes),"minPoseDetectionConfidence"in n&&Bt(this.A,2,n.minPoseDetectionConfidence??.5),"minPoseSuppressionThreshold"in n&&Bt(this.A,3,n.minPoseSuppressionThreshold??.3),"minPosePresenceConfidence"in n&&Bt(this.M,2,n.minPosePresenceConfidence??.5),"outputPoseSegmentationMasks"in n&&(this.outputPoseSegmentationMasks=!!n.outputPoseSegmentationMasks),"minHandLandmarksConfidence"in n&&Bt(this.I,2,n.minHandLandmarksConfidence??.5),this.l(n)}F(n,t,e){const i=typeof t!="function"?t:{};return this.D=typeof t=="function"?t:e,Z0(this),li(this,n,i),J0(this)}G(n,t,e,i){const s=typeof e!="function"?e:{};return this.D=typeof e=="function"?e:i,Z0(this),Li(this,n,s,t),J0(this)}m(){var n=new Bn;Re(n,"input_frames_image"),oe(n,"pose_landmarks"),oe(n,"pose_world_landmarks"),oe(n,"face_landmarks"),oe(n,"left_hand_landmarks"),oe(n,"left_hand_world_landmarks"),oe(n,"right_hand_landmarks"),oe(n,"right_hand_world_landmarks");const t=new Fn,e=new M0;Un(e,1,"type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions"),(function(s,r){if(r!=null)if(Array.isArray(r))pe(s,2,oc(r,0,ha));else{if(!(typeof r=="string"||r instanceof Mi||Cd(r)))throw Error("invalid value in Any.value field: "+r+" expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array");ms(s,2,Rd(r,!1),Zs())}})(e,this.j.g());const i=new Mn;Un(i,2,"mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph"),Wd(i,8,M0,e),Ee(i,"IMAGE:input_frames_image"),ee(i,"POSE_LANDMARKS:pose_landmarks"),ee(i,"POSE_WORLD_LANDMARKS:pose_world_landmarks"),ee(i,"FACE_LANDMARKS:face_landmarks"),ee(i,"LEFT_HAND_LANDMARKS:left_hand_landmarks"),ee(i,"LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks"),ee(i,"RIGHT_HAND_LANDMARKS:right_hand_landmarks"),ee(i,"RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks"),i.o(t),Kn(n,i),Sc(this,n),this.g.attachProtoListener("pose_landmarks",((s,r)=>{hl(s,this.h.poseLandmarks),Mt(this,r)})),this.g.attachEmptyPacketListener("pose_landmarks",(s=>{Mt(this,s)})),this.g.attachProtoListener("pose_world_landmarks",((s,r)=>{var o=this.h.poseWorldLandmarks;s=Hr(s),o.push(Qo(s)),Mt(this,r)})),this.g.attachEmptyPacketListener("pose_world_landmarks",(s=>{Mt(this,s)})),this.outputPoseSegmentationMasks&&(ee(i,"POSE_SEGMENTATION_MASK:pose_segmentation_mask"),io(this,"pose_segmentation_mask"),this.g.Z("pose_segmentation_mask",((s,r)=>{this.h.poseSegmentationMasks=[ro(this,s,!0,!this.D)],Mt(this,r)})),this.g.attachEmptyPacketListener("pose_segmentation_mask",(s=>{this.h.poseSegmentationMasks=[],Mt(this,s)}))),this.g.attachProtoListener("face_landmarks",((s,r)=>{hl(s,this.h.faceLandmarks),Mt(this,r)})),this.g.attachEmptyPacketListener("face_landmarks",(s=>{Mt(this,s)})),this.outputFaceBlendshapes&&(oe(n,"extra_blendshapes"),ee(i,"FACE_BLENDSHAPES:extra_blendshapes"),this.g.attachProtoListener("extra_blendshapes",((s,r)=>{var o=this.h.faceBlendshapes;this.outputFaceBlendshapes&&(s=vc(s),o.push(pf(s.g()??[]))),Mt(this,r)})),this.g.attachEmptyPacketListener("extra_blendshapes",(s=>{Mt(this,s)}))),this.g.attachProtoListener("left_hand_landmarks",((s,r)=>{hl(s,this.h.leftHandLandmarks),Mt(this,r)})),this.g.attachEmptyPacketListener("left_hand_landmarks",(s=>{Mt(this,s)})),this.g.attachProtoListener("left_hand_world_landmarks",((s,r)=>{var o=this.h.leftHandWorldLandmarks;s=Hr(s),o.push(Qo(s)),Mt(this,r)})),this.g.attachEmptyPacketListener("left_hand_world_landmarks",(s=>{Mt(this,s)})),this.g.attachProtoListener("right_hand_landmarks",((s,r)=>{hl(s,this.h.rightHandLandmarks),Mt(this,r)})),this.g.attachEmptyPacketListener("right_hand_landmarks",(s=>{Mt(this,s)})),this.g.attachProtoListener("right_hand_world_landmarks",((s,r)=>{var o=this.h.rightHandWorldLandmarks;s=Hr(s),o.push(Qo(s)),Mt(this,r)})),this.g.attachEmptyPacketListener("right_hand_world_landmarks",(s=>{Mt(this,s)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Me.prototype.detectForVideo=Me.prototype.G,Me.prototype.detect=Me.prototype.F,Me.prototype.setOptions=Me.prototype.o,Me.createFromModelPath=function(n,t){return ie(Me,n,{baseOptions:{modelAssetPath:t}})},Me.createFromModelBuffer=function(n,t){return ie(Me,n,{baseOptions:{modelAssetBuffer:t}})},Me.createFromOptions=function(n,t){return ie(Me,n,t)},Me.HAND_CONNECTIONS=wf,Me.POSE_CONNECTIONS=H2,Me.FACE_LANDMARKS_LIPS=_f,Me.FACE_LANDMARKS_LEFT_EYE=vf,Me.FACE_LANDMARKS_LEFT_EYEBROW=yf,Me.FACE_LANDMARKS_LEFT_IRIS=B2,Me.FACE_LANDMARKS_RIGHT_EYE=xf,Me.FACE_LANDMARKS_RIGHT_EYEBROW=Sf,Me.FACE_LANDMARKS_RIGHT_IRIS=N2,Me.FACE_LANDMARKS_FACE_OVAL=Mf,Me.FACE_LANDMARKS_CONTOURS=O2,Me.FACE_LANDMARKS_TESSELATION=z2;var Gn=class extends kn{constructor(n,t){super(new ai(n,t),"input_image","norm_rect",!0),this.j={classifications:[]},zt(n=this.h=new _2,0,1,t=new Ie)}get baseOptions(){return re(this.h,Ie,1)}set baseOptions(n){zt(this.h,0,1,n)}o(n){return zt(this.h,0,2,$u(n,re(this.h,af,2))),this.l(n)}sa(n,t){return this.j={classifications:[]},li(this,n,t),this.j}ta(n,t,e){return this.j={classifications:[]},Li(this,n,e,t),this.j}m(){var n=new Bn;Re(n,"input_image"),Re(n,"norm_rect"),oe(n,"classifications");const t=new Fn;Pi(t,AE,this.h);const e=new Mn;Un(e,2,"mediapipe.tasks.vision.image_classifier.ImageClassifierGraph"),Ee(e,"IMAGE:input_image"),Ee(e,"NORM_RECT:norm_rect"),ee(e,"CLASSIFICATIONS:classifications"),e.o(t),Kn(n,e),this.g.attachProtoListener("classifications",((i,s)=>{this.j=DE(mE(i)),Mt(this,s)})),this.g.attachEmptyPacketListener("classifications",(i=>{Mt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Gn.prototype.classifyForVideo=Gn.prototype.ta,Gn.prototype.classify=Gn.prototype.sa,Gn.prototype.setOptions=Gn.prototype.o,Gn.createFromModelPath=function(n,t){return ie(Gn,n,{baseOptions:{modelAssetPath:t}})},Gn.createFromModelBuffer=function(n,t){return ie(Gn,n,{baseOptions:{modelAssetBuffer:t}})},Gn.createFromOptions=function(n,t){return ie(Gn,n,t)};var An=class extends kn{constructor(n,t){super(new ai(n,t),"image_in","norm_rect",!0),this.h=new v2,this.embeddings={embeddings:[]},zt(n=this.h,0,1,t=new Ie)}get baseOptions(){return re(this.h,Ie,1)}set baseOptions(n){zt(this.h,0,1,n)}o(n){var t=this.h,e=re(this.h,L0,2);return e=e?e.clone():new L0,n.l2Normalize!==void 0?pe(e,1,ca(n.l2Normalize)):"l2Normalize"in n&&pe(e,1),n.quantize!==void 0?pe(e,2,ca(n.quantize)):"quantize"in n&&pe(e,2),zt(t,0,2,e),this.l(n)}za(n,t){return li(this,n,t),this.embeddings}Aa(n,t,e){return Li(this,n,e,t),this.embeddings}m(){var n=new Bn;Re(n,"image_in"),Re(n,"norm_rect"),oe(n,"embeddings_out");const t=new Fn;Pi(t,CE,this.h);const e=new Mn;Un(e,2,"mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph"),Ee(e,"IMAGE:image_in"),Ee(e,"NORM_RECT:norm_rect"),ee(e,"EMBEDDINGS:embeddings_out"),e.o(t),Kn(n,e),this.g.attachProtoListener("embeddings_out",((i,s)=>{i=vE(i),this.embeddings=(function(r){return{embeddings:Qi(r,_E,1).map((o=>{var c,h;const a={headIndex:jn(o,3)??0??-1,headName:sn(Ce(o,4))??""??""};var l=o.v;return m1(l,0|l[Lt],R0,hh(o,1))!==void 0?(o=zs(o=re(o,R0,hh(o,1),void 0),1,yi,Os()),a.floatEmbedding=o.slice()):(l=new Uint8Array(0),a.quantizedEmbedding=((h=(c=re(o,gE,hh(o,2),void 0))==null?void 0:c.na())==null?void 0:h.h())??l),a})),timestampMs:E2(Ce(r,2,void 0,void 0,Ol)??h1)}})(i),Mt(this,s)})),this.g.attachEmptyPacketListener("embeddings_out",(i=>{Mt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};An.cosineSimilarity=function(n,t){if(n.floatEmbedding&&t.floatEmbedding)n=B0(n.floatEmbedding,t.floatEmbedding);else{if(!n.quantizedEmbedding||!t.quantizedEmbedding)throw Error("Cannot compute cosine similarity between quantized and float embeddings.");n=B0(F0(n.quantizedEmbedding),F0(t.quantizedEmbedding))}return n},An.prototype.embedForVideo=An.prototype.Aa,An.prototype.embed=An.prototype.za,An.prototype.setOptions=An.prototype.o,An.createFromModelPath=function(n,t){return ie(An,n,{baseOptions:{modelAssetPath:t}})},An.createFromModelBuffer=function(n,t){return ie(An,n,{baseOptions:{modelAssetBuffer:t}})},An.createFromOptions=function(n,t){return ie(An,n,t)};var Qu=class{constructor(n,t,e){this.confidenceMasks=n,this.categoryMask=t,this.qualityScores=e}close(){var n,t;(n=this.confidenceMasks)==null||n.forEach((e=>{e.close()})),(t=this.categoryMask)==null||t.close()}};function zE(n){var e,i;const t=(function(s){return Qi(s,Mn,1)})(n.ca()).filter((s=>(sn(Ce(s,1))??"").includes("mediapipe.tasks.TensorsToSegmentationCalculator")));if(n.u=[],t.length>1)throw Error("The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.");t.length===1&&(((i=(e=re(t[0],Fn,7))==null?void 0:e.j())==null?void 0:i.g())??new Map).forEach(((s,r)=>{n.u[Number(r)]=sn(Ce(s,1))??""}))}function Q0(n){n.categoryMask=void 0,n.confidenceMasks=void 0,n.qualityScores=void 0}function tm(n){try{const t=new Qu(n.confidenceMasks,n.categoryMask,n.qualityScores);if(!n.j)return t;n.j(t)}finally{Mc(n)}}Qu.prototype.close=Qu.prototype.close;var vn=class extends kn{constructor(n,t){super(new ai(n,t),"image_in","norm_rect",!1),this.u=[],this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new ff,this.A=new y2,zt(this.h,0,3,this.A),zt(n=this.h,0,1,t=new Ie)}get baseOptions(){return re(this.h,Ie,1)}set baseOptions(n){zt(this.h,0,1,n)}o(n){return n.displayNamesLocale!==void 0?pe(this.h,2,ya(n.displayNamesLocale)):"displayNamesLocale"in n&&pe(this.h,2),"outputCategoryMask"in n&&(this.outputCategoryMask=n.outputCategoryMask??!1),"outputConfidenceMasks"in n&&(this.outputConfidenceMasks=n.outputConfidenceMasks??!0),super.l(n)}L(){zE(this)}segment(n,t,e){const i=typeof t!="function"?t:{};return this.j=typeof t=="function"?t:e,Q0(this),li(this,n,i),tm(this)}La(n,t,e,i){const s=typeof e!="function"?e:{};return this.j=typeof e=="function"?e:i,Q0(this),Li(this,n,s,t),tm(this)}Da(){return this.u}m(){var n=new Bn;Re(n,"image_in"),Re(n,"norm_rect");const t=new Fn;Pi(t,S2,this.h);const e=new Mn;Un(e,2,"mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph"),Ee(e,"IMAGE:image_in"),Ee(e,"NORM_RECT:norm_rect"),e.o(t),Kn(n,e),Sc(this,n),this.outputConfidenceMasks&&(oe(n,"confidence_masks"),ee(e,"CONFIDENCE_MASKS:confidence_masks"),io(this,"confidence_masks"),this.g.aa("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((r=>ro(this,r,!0,!this.j))),Mt(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],Mt(this,i)}))),this.outputCategoryMask&&(oe(n,"category_mask"),ee(e,"CATEGORY_MASK:category_mask"),io(this,"category_mask"),this.g.Z("category_mask",((i,s)=>{this.categoryMask=ro(this,i,!1,!this.j),Mt(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,Mt(this,i)}))),oe(n,"quality_scores"),ee(e,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,Mt(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,Mt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};vn.prototype.getLabels=vn.prototype.Da,vn.prototype.segmentForVideo=vn.prototype.La,vn.prototype.segment=vn.prototype.segment,vn.prototype.setOptions=vn.prototype.o,vn.createFromModelPath=function(n,t){return ie(vn,n,{baseOptions:{modelAssetPath:t}})},vn.createFromModelBuffer=function(n,t){return ie(vn,n,{baseOptions:{modelAssetBuffer:t}})},vn.createFromOptions=function(n,t){return ie(vn,n,t)};var td=class{constructor(n,t,e){this.confidenceMasks=n,this.categoryMask=t,this.qualityScores=e}close(){var n,t;(n=this.confidenceMasks)==null||n.forEach((e=>{e.close()})),(t=this.categoryMask)==null||t.close()}};td.prototype.close=td.prototype.close;var ui=class extends kn{constructor(n,t){super(new ai(n,t),"image_in","norm_rect_in",!1),this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new ff,this.u=new y2,zt(this.h,0,3,this.u),zt(n=this.h,0,1,t=new Ie)}get baseOptions(){return re(this.h,Ie,1)}set baseOptions(n){zt(this.h,0,1,n)}o(n){return"outputCategoryMask"in n&&(this.outputCategoryMask=n.outputCategoryMask??!1),"outputConfidenceMasks"in n&&(this.outputConfidenceMasks=n.outputConfidenceMasks??!0),super.l(n)}segment(n,t,e,i){const s=typeof e!="function"?e:{};if(this.j=typeof e=="function"?e:i,this.qualityScores=this.categoryMask=this.confidenceMasks=void 0,e=this.C+1,i=new M2,t.keypoint&&t.scribble)throw Error("Cannot provide both keypoint and scribble.");if(t.keypoint){var r=new ph;ms(r,3,ca(!0),!1),ms(r,1,Wo(t.keypoint.x),0),ms(r,2,Wo(t.keypoint.y),0),Zo(i,1,ju,r)}else{if(!t.scribble)throw Error("Must provide either a keypoint or a scribble.");{const a=new RE;for(r of t.scribble)ms(t=new ph,3,ca(!0),!1),ms(t,1,Wo(r.x),0),ms(t,2,Wo(r.y),0),Wd(a,1,ph,t);Zo(i,2,ju,a)}}this.g.addProtoToStream(i.g(),"mediapipe.tasks.vision.interactive_segmenter.proto.RegionOfInterest","roi_in",e),li(this,n,s);t:{try{const a=new td(this.confidenceMasks,this.categoryMask,this.qualityScores);if(!this.j){var o=a;break t}this.j(a)}finally{Mc(this)}o=void 0}return o}m(){var n=new Bn;Re(n,"image_in"),Re(n,"roi_in"),Re(n,"norm_rect_in");const t=new Fn;Pi(t,S2,this.h);const e=new Mn;Un(e,2,"mediapipe.tasks.vision.interactive_segmenter.InteractiveSegmenterGraphV2"),Ee(e,"IMAGE:image_in"),Ee(e,"ROI:roi_in"),Ee(e,"NORM_RECT:norm_rect_in"),e.o(t),Kn(n,e),Sc(this,n),this.outputConfidenceMasks&&(oe(n,"confidence_masks"),ee(e,"CONFIDENCE_MASKS:confidence_masks"),io(this,"confidence_masks"),this.g.aa("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((r=>ro(this,r,!0,!this.j))),Mt(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],Mt(this,i)}))),this.outputCategoryMask&&(oe(n,"category_mask"),ee(e,"CATEGORY_MASK:category_mask"),io(this,"category_mask"),this.g.Z("category_mask",((i,s)=>{this.categoryMask=ro(this,i,!1,!this.j),Mt(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,Mt(this,i)}))),oe(n,"quality_scores"),ee(e,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,Mt(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,Mt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};ui.prototype.segment=ui.prototype.segment,ui.prototype.setOptions=ui.prototype.o,ui.createFromModelPath=function(n,t){return ie(ui,n,{baseOptions:{modelAssetPath:t}})},ui.createFromModelBuffer=function(n,t){return ie(ui,n,{baseOptions:{modelAssetBuffer:t}})},ui.createFromOptions=function(n,t){return ie(ui,n,t)};var Vn=class extends kn{constructor(n,t){super(new ai(n,t),"input_frame_gpu","norm_rect",!1),this.j={detections:[]},zt(n=this.h=new w2,0,1,t=new Ie)}get baseOptions(){return re(this.h,Ie,1)}set baseOptions(n){zt(this.h,0,1,n)}o(n){return n.displayNamesLocale!==void 0?pe(this.h,2,ya(n.displayNamesLocale)):"displayNamesLocale"in n&&pe(this.h,2),n.maxResults!==void 0?ts(this.h,3,n.maxResults):"maxResults"in n&&pe(this.h,3),n.scoreThreshold!==void 0?Bt(this.h,4,n.scoreThreshold):"scoreThreshold"in n&&pe(this.h,4),n.categoryAllowlist!==void 0?Hl(this.h,5,n.categoryAllowlist):"categoryAllowlist"in n&&pe(this.h,5),n.categoryDenylist!==void 0?Hl(this.h,6,n.categoryDenylist):"categoryDenylist"in n&&pe(this.h,6),this.l(n)}F(n,t){return this.j={detections:[]},li(this,n,t),this.j}G(n,t,e){return this.j={detections:[]},Li(this,n,e,t),this.j}m(){var n=new Bn;Re(n,"input_frame_gpu"),Re(n,"norm_rect"),oe(n,"detections");const t=new Fn;Pi(t,LE,this.h);const e=new Mn;Un(e,2,"mediapipe.tasks.vision.ObjectDetectorGraph"),Ee(e,"IMAGE:input_frame_gpu"),Ee(e,"NORM_RECT:norm_rect"),ee(e,"DETECTIONS:detections"),e.o(t),Kn(n,e),this.g.attachProtoVectorListener("detections",((i,s)=>{for(const r of i)i=t2(r),this.j.detections.push(T2(i));Mt(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{Mt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Vn.prototype.detectForVideo=Vn.prototype.G,Vn.prototype.detect=Vn.prototype.F,Vn.prototype.setOptions=Vn.prototype.o,Vn.createFromModelPath=async function(n,t){return ie(Vn,n,{baseOptions:{modelAssetPath:t}})},Vn.createFromModelBuffer=function(n,t){return ie(Vn,n,{baseOptions:{modelAssetBuffer:t}})},Vn.createFromOptions=function(n,t){return ie(Vn,n,t)};var ed=class{constructor(n,t,e){this.landmarks=n,this.worldLandmarks=t,this.segmentationMasks=e}close(){var n;(n=this.segmentationMasks)==null||n.forEach((t=>{t.close()}))}};function em(n){n.landmarks=[],n.worldLandmarks=[],n.segmentationMasks=void 0}function nm(n){try{const t=new ed(n.landmarks,n.worldLandmarks,n.segmentationMasks);if(!n.u)return t;n.u(t)}finally{Mc(n)}}ed.prototype.close=ed.prototype.close;var Cn=class extends kn{constructor(n,t){super(new ai(n,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.outputSegmentationMasks=!1,zt(n=this.h=new b2,0,1,t=new Ie),this.A=new m2,zt(this.h,0,3,this.A),this.j=new p2,zt(this.h,0,2,this.j),ts(this.j,4,1),Bt(this.j,2,.5),Bt(this.A,2,.5),Bt(this.h,4,.5)}get baseOptions(){return re(this.h,Ie,1)}set baseOptions(n){zt(this.h,0,1,n)}o(n){return"numPoses"in n&&ts(this.j,4,n.numPoses??1),"minPoseDetectionConfidence"in n&&Bt(this.j,2,n.minPoseDetectionConfidence??.5),"minTrackingConfidence"in n&&Bt(this.h,4,n.minTrackingConfidence??.5),"minPosePresenceConfidence"in n&&Bt(this.A,2,n.minPosePresenceConfidence??.5),"outputSegmentationMasks"in n&&(this.outputSegmentationMasks=n.outputSegmentationMasks??!1),this.l(n)}F(n,t,e){const i=typeof t!="function"?t:{};return this.u=typeof t=="function"?t:e,em(this),li(this,n,i),nm(this)}G(n,t,e,i){const s=typeof e!="function"?e:{};return this.u=typeof e=="function"?e:i,em(this),Li(this,n,s,t),nm(this)}m(){var n=new Bn;Re(n,"image_in"),Re(n,"norm_rect"),oe(n,"normalized_landmarks"),oe(n,"world_landmarks"),oe(n,"segmentation_masks");const t=new Fn;Pi(t,IE,this.h);const e=new Mn;Un(e,2,"mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph"),Ee(e,"IMAGE:image_in"),Ee(e,"NORM_RECT:norm_rect"),ee(e,"NORM_LANDMARKS:normalized_landmarks"),ee(e,"WORLD_LANDMARKS:world_landmarks"),e.o(t),Kn(n,e),Sc(this,n),this.g.attachProtoVectorListener("normalized_landmarks",((i,s)=>{this.landmarks=[];for(const r of i)i=Ma(r),this.landmarks.push(xc(i));Mt(this,s)})),this.g.attachEmptyPacketListener("normalized_landmarks",(i=>{this.landmarks=[],Mt(this,i)})),this.g.attachProtoVectorListener("world_landmarks",((i,s)=>{this.worldLandmarks=[];for(const r of i)i=Hr(r),this.worldLandmarks.push(Qo(i));Mt(this,s)})),this.g.attachEmptyPacketListener("world_landmarks",(i=>{this.worldLandmarks=[],Mt(this,i)})),this.outputSegmentationMasks&&(ee(e,"SEGMENTATION_MASK:segmentation_masks"),io(this,"segmentation_masks"),this.g.aa("segmentation_masks",((i,s)=>{this.segmentationMasks=i.map((r=>ro(this,r,!0,!this.u))),Mt(this,s)})),this.g.attachEmptyPacketListener("segmentation_masks",(i=>{this.segmentationMasks=[],Mt(this,i)}))),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Cn.prototype.detectForVideo=Cn.prototype.G,Cn.prototype.detect=Cn.prototype.F,Cn.prototype.setOptions=Cn.prototype.o,Cn.createFromModelPath=function(n,t){return ie(Cn,n,{baseOptions:{modelAssetPath:t}})},Cn.createFromModelBuffer=function(n,t){return ie(Cn,n,{baseOptions:{modelAssetBuffer:t}})},Cn.createFromOptions=function(n,t){return ie(Cn,n,t)},Cn.POSE_CONNECTIONS=H2;const HE="galaxy-tree-mediapipe-",G2="galaxy-tree-mediapipe-v0.10.35",ul="./mediapipe/wasm",im="./mediapipe/hand_landmarker.task",sm=["https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.35/wasm","https://unpkg.com/@mediapipe/tasks-vision@0.10.35/wasm"],GE=["https://cdn.jsdelivr.net/gh/zwxll/galaxy-christmas-tree@main/public/mediapipe/hand_landmarker.task","https://fastly.jsdelivr.net/gh/zwxll/galaxy-christmas-tree@main/public/mediapipe/hand_landmarker.task"],gh={"vision_wasm_internal.js":322044,"vision_wasm_internal.wasm":11153617,"vision_wasm_nosimd_internal.js":321847,"vision_wasm_nosimd_internal.wasm":10481398,"hand_landmarker.task":7819105},_h={loader:5e4,wasm:1e6,model:1e6};async function VE(n){if(!(!(n!=null&&n.keys)||!(n!=null&&n.delete)))try{const t=await n.keys();await Promise.all(t.filter(e=>e.startsWith(HE)&&e!==G2).map(e=>n.delete(e)))}catch{}}async function WE(n,t){if(!(n!=null&&n.open))return null;t.cleaned||(t.cleaned=!0,await VE(n));try{return await n.open(G2)}catch{return null}}async function XE(n,{expectedBytes:t=0,onChunk:e,onActivity:i}={}){var d,u,f;const s=Number((u=(d=n==null?void 0:n.headers)==null?void 0:d.get)==null?void 0:u.call(d,"content-length"))||0,r=Math.max(s,t||0);if(!((f=n==null?void 0:n.body)!=null&&f.getReader)){const p=new Uint8Array(await n.arrayBuffer());i==null||i();const g=Math.max(r,p.byteLength);return e==null||e(p.byteLength,g),p}const o=n.body.getReader(),a=[];let l=0;for(;;){const{done:p,value:g}=await o.read();if(p)break;if(g!=null&&g.byteLength){i==null||i(),a.push(g),l+=g.byteLength;const _=Math.max(r,l);e==null||e(Math.min(l,_),_)}}const c=new Uint8Array(l);let h=0;for(const p of a)c.set(p,h),h+=p.byteLength;return c}async function qE(n,{fetchFn:t,timeoutMs:e=2e4,maxTimeoutMs:i,expectedBytes:s=0,minBytes:r=1,onChunk:o}){var f,p,g,_,m,w;if(typeof t!="function")throw new Error("当前环境不支持网络请求");const a=new AbortController,l=i??(e>=1e3?Math.max(e*6,12e4):Math.max(e*4,200));let c=0;const h=()=>a.abort(new Error("Request timeout")),d=()=>{clearTimeout(c),c=setTimeout(h,e)};d();const u=setTimeout(h,l);try{const x=await t(n,{signal:a.signal});d();const y=(((p=(f=x==null?void 0:x.headers)==null?void 0:f.get)==null?void 0:p.call(f,"content-type"))||"").toLowerCase();if(!(x!=null&&x.ok)||y.includes("text/html"))throw(w=(_=(g=x==null?void 0:x.body)==null?void 0:g.cancel)==null?void 0:(m=_.call(g)).catch)==null||w.call(m,()=>{}),new Error(`无效资源响应 (${(x==null?void 0:x.status)||0}): ${n}`);const T=await XE(x,{expectedBytes:s,onChunk:o,onActivity:d});if(T.byteLength<r)throw new Error(`模型文件大小异常 (${T.byteLength})`);return T}catch(x){throw a.signal.aborted?a.signal.reason instanceof Error?a.signal.reason:new Error("Request timeout"):x}finally{clearTimeout(c),clearTimeout(u)}}function YE({fetchFn:n=(s=>(s=globalThis.fetch)==null?void 0:s.bind(globalThis))(),cacheStorage:t=globalThis.caches,timeoutMs:e=2e4,maxTimeoutMs:i}={}){const r=new Map,o=new Map,a={cleaned:!1};async function l({cacheKey:h,url:d,urls:u,expectedBytes:f=0,minBytes:p=1,contentType:g="application/octet-stream",onProgress:_}){if(r.has(h)){const x=r.get(h);return _==null||_(x.byteLength,x.byteLength),x}if(o.has(h)){const x=o.get(h);return _&&(x.listeners.add(_),x.loaded>0&&_(x.loaded,x.total)),x.promise}const m={loaded:0,total:f||p,listeners:new Set(_?[_]:[]),promise:null},w=(x,y)=>{m.loaded=x,m.total=y;for(const T of m.listeners)T(x,y)};m.promise=(async()=>{const x=`./mediapipe-cache/${h}`,y=await WE(t,a);if(y)try{const E=await y.match(x);if(E){const M=new Uint8Array(await E.arrayBuffer());if(M.byteLength>=p)return r.set(h,M),w(M.byteLength,M.byteLength),M}}catch{}const T=Array.isArray(u)&&u.length?u:[d];let v=null,b=null;for(const E of T)try{v=await qE(E,{fetchFn:n,timeoutMs:e,maxTimeoutMs:i,expectedBytes:f,minBytes:p,onChunk:w});break}catch(M){b=M}if(!v)throw b;if(r.set(h,v),y&&typeof Response<"u")try{await y.put(x,new Response(v,{headers:{"Content-Type":g,"Content-Length":String(v.byteLength)}}))}catch{}return w(v.byteLength,v.byteLength),v})(),o.set(h,m);try{return await m.promise}finally{o.delete(h),m.listeners.clear()}}async function c({loaderFile:h="vision_wasm_internal.js",wasmFile:d="vision_wasm_internal.wasm",onProgress:u}={}){const f=[{loaded:0,total:gh[h]||322044},{loaded:0,total:gh[d]||11153617},{loaded:0,total:gh["hand_landmarker.task"]}];let p=0,g=-1;const _=()=>{if(!u)return;const v=f.reduce((M,S)=>M+S.loaded,0),b=Math.max(1,f.reduce((M,S)=>M+S.total,0));let E=Math.floor(v/b*100);E=p<f.length?Math.min(99,Math.max(0,E)):100,E>g&&(g=E,u(E))},m=(v,b)=>b.then(E=>(f[v].loaded=E.byteLength,f[v].total=E.byteLength,p++,_(),E)),w=v=>(b,E)=>{f[v].loaded=b,f[v].total=Math.max(f[v].total,E),_()},[x,y,T]=await Promise.all([m(0,l({cacheKey:h,url:`${ul}/${h}`,urls:[`${ul}/${h}`,...sm.map(v=>`${v}/${h}`)],expectedBytes:f[0].total,minBytes:_h.loader,contentType:"application/javascript",onProgress:w(0)})),m(1,l({cacheKey:d,url:`${ul}/${d}`,urls:[`${ul}/${d}`,...sm.map(v=>`${v}/${d}`)],expectedBytes:f[1].total,minBytes:_h.wasm,contentType:"application/wasm",onProgress:w(1)})),m(2,l({cacheKey:"hand_landmarker.task",url:im,urls:[im,...GE],expectedBytes:f[2].total,minBytes:_h.model,contentType:"application/octet-stream",onProgress:w(2)}))]);return{loaderBytes:x,wasmBytes:y,modelBytes:T}}return{loadAsset:l,loadBundle:c}}const dl=YE(),ii=(n,t,e)=>Math.max(t,Math.min(e,n));function fl(n,t,e,i,s,r){const o=s-e,a=r-i,l=o*o+a*a;if(l<1e-8)return Math.hypot(n-e,t-i);const c=ii(((n-e)*o+(t-i)*a)/l,0,1);return Math.hypot(n-(e+c*o),t-(i+c*a))}function pl(n,t,e,i,s,r){return(e-n)*(r-t)-(i-t)*(s-n)}function jE(n,t,e,i){const s=pl(n.x,n.y,t.x,t.y,e.x,e.y),r=pl(n.x,n.y,t.x,t.y,i.x,i.y),o=pl(e.x,e.y,i.x,i.y,n.x,n.y),a=pl(e.x,e.y,i.x,i.y,t.x,t.y);return(s>0&&r<0||s<0&&r>0)&&(o>0&&a<0||o<0&&a>0)}function $E(n,t,e,i){return jE(n,t,e,i)?0:Math.min(fl(n.x,n.y,e.x,e.y,i.x,i.y),fl(t.x,t.y,e.x,e.y,i.x,i.y),fl(e.x,e.y,n.x,n.y,t.x,t.y),fl(i.x,i.y,n.x,n.y,t.x,t.y))}function vh(n,t){const e=[[n[2],n[3]],[n[3],n[4]]],i=[[n[5],n[6]],[n[6],n[7]],[n[7],n[8]]];let s=1/0;for(const[r,o]of e)for(const[a,l]of i){const c=$E(r,o,a,l);c<s&&(s=c)}return s/t}const rm=["./mediapipe/face_landmarker.task"];function KE(n,t,e,i=null){if(!Array.isArray(n)||!n.length)return t.holdMs=Math.max(0,(t.holdMs||0)-e*2400),t.smooth=(t.smooth||0)*Math.exp(-e*8),t.smooth<.01&&(t.smooth=0),{isBlowing:!1,level:t.smooth,intensity:0};let s=0,r=0,o=0,a=0,l=0;for(const T of n){const v=T.categoryName;v==="mouthPucker"?s=T.score||0:v==="mouthFunnel"?r=T.score||0:v==="mouthSmileLeft"?o=T.score||0:v==="mouthSmileRight"?a=T.score||0:v==="jawOpen"&&(l=T.score||0)}let c=null;if(Array.isArray(i)&&i.length>291){const T=Math.hypot(i[263].x-i[33].x,i[263].y-i[33].y),v=Math.hypot(i[291].x-i[61].x,i[291].y-i[61].y);T>.02&&(c=v/T)}const h=(o+a)*.5,d=s+r*.52;if(typeof t.basePucker!="number"&&(t.basePucker=ii(d,.12,.48)),c!==null&&typeof t.baseWidthRatio!="number"&&(t.baseWidthRatio=ii(c,.44,.68)),s<.62&&r<.24&&(t.holdMs||0)<80){const T=Math.min(1,e*1.8);t.basePucker=ii(t.basePucker+(d-t.basePucker)*T,.1,.52),c!==null&&h<.22&&(t.baseWidthRatio=ii(t.baseWidthRatio+(c-t.baseWidthRatio)*T,.42,.68))}const f=d-t.basePucker,p=s>=.7||s>=.58&&r>=.28,g=c===null||typeof t.baseWidthRatio!="number"||c<=t.baseWidthRatio*.9,_=p&&f>=.22&&g&&h<.26&&l<.32,m=_?ii((f-.16)/.38,.25,1):ii((f-.12)/.45,0,.22),w=t.smooth||0;t.smooth=w+(m-w)*(1-Math.exp(-e*(m>w?14:9))),t.smooth<.01&&(t.smooth=0),_?t.holdMs=Math.min(600,(t.holdMs||0)+e*1e3):t.holdMs=Math.max(0,(t.holdMs||0)-e*2600);const x=_&&t.holdMs>=210,y=x?ii(.55+t.smooth*.55,.55,1):0;return{isBlowing:x,level:t.smooth,intensity:y}}const ml=[3,2,1],ZE=140,JE=2200,om=[[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[17,18],[18,19],[19,20],[0,17]];class QE{constructor(t={}){var i,s;this.video=t.video,this.previewCanvas=t.previewCanvas,this.previewCtx=((i=this.previewCanvas)==null?void 0:i.getContext("2d"))||null,this.onStateChange=t.onStateChange||(()=>{}),this.onGestureLabel=t.onGestureLabel||(()=>{}),this.onModeCommand=t.onModeCommand||(()=>{}),this.onFireworksGesture=t.onFireworksGesture||(()=>{}),this.onPinchSpark=t.onPinchSpark||(()=>{}),this.onPinchGrab=t.onPinchGrab||(()=>{}),this.onPinchRelease=t.onPinchRelease||(()=>{}),this.onPinchSwipe=t.onPinchSwipe||(()=>{}),this.onMediaZoom=t.onMediaZoom||(()=>{}),this.onSantaSummon=t.onSantaSummon||(()=>{}),this.onSantaSteer=t.onSantaSteer||(()=>{}),this.onSantaProgress=t.onSantaProgress||(()=>{}),this.isSantaActive=t.isSantaActive||(()=>!1),this.isScattered=t.isScattered||(()=>!1),this.isHeartActive=t.isHeartActive||(()=>!1),this.onHeartSummon=t.onHeartSummon||(()=>{}),this.isHeartWallActive=t.isHeartWallActive||(()=>!1),this.onHeartWallSummon=t.onHeartWallSummon||(()=>{}),this.onHeartWallHover=t.onHeartWallHover||(()=>-1),this.onHeartWallSelect=t.onHeartWallSelect||(()=>{}),this.isViewerOpen=t.isViewerOpen||(()=>!1),this.onHeartCalibrationChange=t.onHeartCalibrationChange||(()=>{}),this.onLipBlowChange=t.onLipBlowChange||(()=>{}),this.onLipBlowLevel=t.onLipBlowLevel||(()=>{}),this.hasPhotos=t.hasPhotos||(()=>!1),this.onFrame=t.onFrame||(()=>{}),this.handLandmarker=null,this.faceLandmarker=null,this.faceLoading=!1,this.lastFaceDetectTs=0,this.lipBlowState={holdMs:0,smooth:0},this.lipMouthPos=null,this.lipBlowActive=!1,this.stream=null,this.enabled=!1,this.loading=!1,this.preloadScheduled=!1,this.resolvedWasmFiles=null,this.rafId=0,this.lastVideoTime=-1,this.lastDetectTs=0,this.lastFrameTs=0,this._lastHandMpTs=0,this._lastFaceMpTs=0,this._camStartTs=0,this._visBound=!1,this.pendingMode=null,this.pendingSince=0,this.fireworksGesture=null,this.lastPinchBurstTs=0,this.isPinching=!1,this.pinchReleaseSince=0,this.twoHandLockUntil=0,this.twoHandBaseDist=null,this.singlePinchStartX=null,this.singlePinchBaseSpan=null,this.lastSwipeTs=0,this.lastWandPos=null,this.heartHoldSince=0,this.heartProtectUntil=0,this.twoHandHeartSince=0,this.wallHoverSlot=-1,this.wallHoverSince=0,this.indexSwipeAnchorX=null,this.singlePinchStartY=null,this.heartCalibrating=!1,this.heartCalibSamples=[],this.heartCalibStart=0,this.heartSignature=this._loadHeartSignature(),this.smoothedPalmSpan=null,this.hadSkeleton=!1,this.lipBlowActive&&this.onLipBlowChange(!1,0),this.lipBlowActive=!1,this.lipMouthPos=null,this.lipBlowState={holdMs:0,smooth:0},this.onLipBlowLevel(0,!1),this.lastLabelText="",this.lastLabelDetected=null,this.previewVisible=!0,this.handState={detected:!1,x:0,y:0,pointerX:.5,pointerY:.5,ndcX:0,ndcY:0,pinching:!1,aimFrozen:!1,zoomFactor:null};const e=((s=globalThis.window)==null?void 0:s.__GALAXY_EDITION__)||"auto";this.mobile=e==="mobile"?!0:e==="pc"?!1:window.matchMedia("(pointer: coarse)").matches||Math.min(window.innerWidth,window.innerHeight)<650,this.adaptiveInterval=this.mobile?58:42}setPreviewVisible(t){this.previewVisible=!!t,!this.previewVisible&&this.hadSkeleton&&this.previewCanvas&&this.previewCtx&&(this.previewCtx.clearRect(0,0,this.previewCanvas.width,this.previewCanvas.height),this.hadSkeleton=!1)}async toggle(){return this.loading?this.enabled:this.enabled?(this.stop(),!1):(await this.start(),this.enabled)}async start(){var t,e,i;if(!(this.enabled||this.loading)){this.loading=!0,this.onStateChange({active:!1,loading:!0,message:"正在开启手势…"});try{if(!((t=navigator.mediaDevices)!=null&&t.getUserMedia))throw new Error("当前环境无法调用摄像头，请用 Safari 或 Chrome 打开网址");const s=this._acquireCameraStream(),r=this.handLandmarker?Promise.resolve(this.handLandmarker):this._createLandmarker(c=>{this.loading&&this.onStateChange({active:!1,loading:!0,progress:c,message:c>=100?"准备就绪…":`准备手势 ${c}%…`})}),[o,a]=await Promise.all([s,r]);this.stream=o,this.handLandmarker=a,this._prepareInlineVideo(),this.video.srcObject=this.stream,await this._playVideoSafely();const l=(i=(e=this.stream).getVideoTracks)==null?void 0:i.call(e)[0];l&&(l.onended=()=>{this.enabled&&!document.hidden&&this._recoverCameraAfterInterrupt()}),this._bindVisibilityLifecycle(),this.enabled=!0,this.loading=!1,this.lastVideoTime=-1,this.lastFrameTs=performance.now(),this._camStartTs=this.lastFrameTs,this.onStateChange({active:!0,loading:!1,progress:null,message:"手势已开启"}),this._emitLabel("等待手势…",!1),clearTimeout(this._faceDeferTimer),this._faceDeferTimer=setTimeout(()=>{this.enabled&&!document.hidden&&this._ensureFaceLandmarker()},2800),this._loop()}catch(s){this.stop(),this.loading=!1;const r=this._friendlyError(s);this.onStateChange({active:!1,loading:!1,progress:null,error:r})}}}async _acquireCameraStream(){const t=[{video:{facingMode:"user",width:{ideal:320},height:{ideal:240},frameRate:{ideal:18}},audio:!1},{video:{facingMode:"user"},audio:!1},{video:!0,audio:!1}];let e=null;for(const i of t)try{return await navigator.mediaDevices.getUserMedia(i)}catch(s){e=s;const r=(s==null?void 0:s.name)||"";if(r==="NotAllowedError"||r==="PermissionDeniedError")throw s}throw e||new Error("无法开启前置摄像头")}_prepareInlineVideo(){var t,e,i,s,r,o,a,l,c,h,d,u;this.video&&(this.video.muted=!0,this.video.defaultMuted=!0,this.video.playsInline=!0,this.video.autoplay=!0,(e=(t=this.video).setAttribute)==null||e.call(t,"muted",""),(s=(i=this.video).setAttribute)==null||s.call(i,"playsinline","true"),(o=(r=this.video).setAttribute)==null||o.call(r,"webkit-playsinline","true"),(l=(a=this.video).setAttribute)==null||l.call(a,"x5-playsinline","true"),(h=(c=this.video).setAttribute)==null||h.call(c,"x5-video-player-type","h5-page"),(u=(d=this.video).setAttribute)==null||u.call(d,"t7-video-player-type","inline"))}async _playVideoSafely(){this.video&&(this.video.readyState<1&&await new Promise(t=>{var s,r,o,a;let e=!1;const i=()=>{var l,c,h,d;e||(e=!0,(c=(l=this.video).removeEventListener)==null||c.call(l,"loadedmetadata",i),(d=(h=this.video).removeEventListener)==null||d.call(h,"canplay",i),t())};(r=(s=this.video).addEventListener)==null||r.call(s,"loadedmetadata",i,{once:!0}),(a=(o=this.video).addEventListener)==null||a.call(o,"canplay",i,{once:!0}),setTimeout(i,1200)}),await this.video.play())}_bindVisibilityLifecycle(){this._visBound||typeof document>"u"||(this._visBound=!0,this._onVisibilityChange=()=>{if(this.enabled){if(document.hidden){cancelAnimationFrame(this.rafId),this.rafId=0;return}this._recoverCameraAfterInterrupt()}},document.addEventListener("visibilitychange",this._onVisibilityChange))}async _recoverCameraAfterInterrupt(){var i,s,r,o,a,l,c;if(!this.enabled||this.loading)return;const t=(s=(i=this.stream)==null?void 0:i.getVideoTracks)==null?void 0:s.call(i)[0];if(t&&t.readyState==="live"){try{(r=this.video)!=null&&r.paused&&await this.video.play()}catch{}cancelAnimationFrame(this.rafId),this.lastVideoTime=-1,this.lastFrameTs=performance.now(),this._loop();return}try{if(this.stream)for(const d of((a=(o=this.stream).getTracks)==null?void 0:a.call(o))||[])try{d.stop()}catch{}this.stream=await this._acquireCameraStream(),this._prepareInlineVideo(),this.video.srcObject=this.stream,await this._playVideoSafely();const h=(c=(l=this.stream).getVideoTracks)==null?void 0:c.call(l)[0];h&&(h.onended=()=>{this.enabled&&!document.hidden&&this._recoverCameraAfterInterrupt()}),cancelAnimationFrame(this.rafId),this.lastVideoTime=-1,this.lastFrameTs=performance.now(),this._loop()}catch{this.stop(),this.onStateChange({active:!1,loading:!1,error:"从后台返回后相机已休眠，再次点击「手势」即可重新开启。"})}}async _resolveWasmFilenames(){if(this.resolvedWasmFiles)return this.resolvedWasmFiles;try{const t=await Ir.forVisionTasks(""),e=((t==null?void 0:t.wasmLoaderPath)||"").replace(/^\/+/,"")||"vision_wasm_internal.js",i=((t==null?void 0:t.wasmBinaryPath)||"").replace(/^\/+/,"")||"vision_wasm_internal.wasm";this.resolvedWasmFiles={loaderFile:e,wasmFile:i}}catch{this.resolvedWasmFiles={loaderFile:"vision_wasm_internal.js",wasmFile:"vision_wasm_internal.wasm"}}return this.resolvedWasmFiles}schedulePreload(){var e;if(this.preloadScheduled||this.handLandmarker||(e=navigator.connection)!=null&&e.saveData)return;this.preloadScheduled=!0;const t=async()=>{if(!this.handLandmarker)try{const{loaderFile:i,wasmFile:s}=await this._resolveWasmFilenames();await dl.loadBundle({loaderFile:i,wasmFile:s})}catch{}};typeof requestIdleCallback=="function"?requestIdleCallback(()=>{t()},{timeout:2500}):setTimeout(t,1200)}async _createLandmarker(t){const{loaderFile:e,wasmFile:i}=await this._resolveWasmFilenames(),{loaderBytes:s,wasmBytes:r,modelBytes:o}=await dl.loadBundle({loaderFile:e,wasmFile:i,onProgress:t}),a=URL.createObjectURL(new Blob([s],{type:"text/javascript"})),l=URL.createObjectURL(new Blob([r],{type:"application/wasm"})),c={wasmLoaderPath:a,wasmBinaryPath:l},h=d=>({baseOptions:{modelAssetBuffer:o,delegate:d},runningMode:"VIDEO",numHands:2,minHandDetectionConfidence:.5,minHandPresenceConfidence:.5,minTrackingConfidence:.5});try{try{return await mn.createFromOptions(c,h("GPU"))}catch{return await mn.createFromOptions(c,h("CPU"))}}finally{URL.revokeObjectURL(a),URL.revokeObjectURL(l)}}async _ensureFaceLandmarker(){if(this.faceLandmarker||this.faceLoading)return;this.faceLoading=!0;let t="",e="";try{const{loaderFile:i,wasmFile:s}=await this._resolveWasmFilenames(),{loaderBytes:r,wasmBytes:o}=await dl.loadBundle({loaderFile:i,wasmFile:s});let a=null;try{a=await dl.loadAsset({cacheKey:"face_landmarker.task",url:rm[0],urls:rm,expectedBytes:3758596,minBytes:5e5,contentType:"application/octet-stream"})}catch{}if(!a)return;t=URL.createObjectURL(new Blob([r],{type:"text/javascript"})),e=URL.createObjectURL(new Blob([o],{type:"application/wasm"}));const l={wasmLoaderPath:t,wasmBinaryPath:e},c=h=>({baseOptions:{modelAssetBuffer:a.slice(),delegate:h},runningMode:"VIDEO",numFaces:1,outputFaceBlendshapes:!0,minFaceDetectionConfidence:.48,minFacePresenceConfidence:.48,minTrackingConfidence:.48});try{this.faceLandmarker=await we.createFromOptions(l,c("GPU"))}catch{this.faceLandmarker=await we.createFromOptions(l,c("CPU"))}}catch{}finally{this.faceLoading=!1,t&&URL.revokeObjectURL(t),e&&URL.revokeObjectURL(e)}}_friendlyError(t){const e=(t==null?void 0:t.name)||"";return e==="NotAllowedError"||e==="PermissionDeniedError"?"未获得摄像头权限，请在浏览器地址栏允许访问后重试。":e==="NotFoundError"||e==="DevicesNotFoundError"?"未检测到可用摄像头设备，仍可直接使用鼠标/触控交互。":e==="NotReadableError"?"摄像头正被其他程序占用，请关闭占用后重试。":e==="AbortError"||/timeout/i.test((t==null?void 0:t.message)||"")?"手势模型下载超时，当前网络较慢，请稍后重试。":e==="TypeError"||/failed to fetch|networkerror/i.test((t==null?void 0:t.message)||"")?"手势模型下载失败，请检查网络连接后重试。":(t==null?void 0:t.message)||"无法启动手势识别，请检查网络或浏览器权限。"}_emitLabel(t,e){t===this.lastLabelText&&e===this.lastLabelDetected||(this.lastLabelText=t,this.lastLabelDetected=e,this.onGestureLabel(t,e))}_loop(){var s,r,o;if(!this.enabled||(this.rafId=requestAnimationFrame(()=>this._loop()),typeof document<"u"&&document.hidden))return;const t=performance.now(),e=this.handState.detected,i=this.lastFrameTs?Math.min((t-this.lastFrameTs)/1e3,.08):.016;if(this.lastFrameTs=t,this.video.readyState>=2&&this.video.videoWidth>0&&this.video.videoHeight>0&&this.handLandmarker&&this.video.currentTime!==this.lastVideoTime&&t-this.lastDetectTs>=this.adaptiveInterval){this.lastDetectTs=t,this.lastVideoTime=this.video.currentTime;try{const a=performance.now();this._lastHandMpTs=Math.max(this._lastHandMpTs+1,Math.floor(t));const l=this.handLandmarker.detectForVideo(this.video,this._lastHandMpTs),c=performance.now()-a,h=this.mobile?58:42;this.adaptiveInterval=Math.min(160,Math.max(h,c*2.1));const d=(l==null?void 0:l.landmarks)||[],u=typeof document<"u"&&Nl(),f=u?d.map(g=>g.map(_=>({x:1-_.y,y:_.x,z:_.z}))):d,p=this.mobile?220:145;if(this.faceLandmarker&&t-this._camStartTs>500&&t-this.lastFaceDetectTs>=p){const g=this.lastFaceDetectTs?Math.min((t-this.lastFaceDetectTs)/1e3,.25):.135;this.lastFaceDetectTs=t;try{this._lastFaceMpTs=Math.max(this._lastFaceMpTs+1,Math.floor(t));const _=this.faceLandmarker.detectForVideo(this.video,this._lastFaceMpTs),m=((r=(s=_==null?void 0:_.faceBlendshapes)==null?void 0:s[0])==null?void 0:r.categories)||[],w=((o=_==null?void 0:_.faceLandmarks)==null?void 0:o[0])||null,x=KE(m,this.lipBlowState,g,w),y=this.lipBlowActive;if(this.lipBlowActive=x.isBlowing,w!=null&&w[13]){const T=w[13].x,v=w[13].y;this.lipMouthPos=u?{x:v,y:T}:{x:1-T,y:v}}else this.lipMouthPos=null;this.onLipBlowLevel(x.level,x.isBlowing),(x.isBlowing||y)&&this.onLipBlowChange(x.isBlowing,x.intensity)}catch{}}this._processMultiLandmarks(f,t),this.previewVisible&&this._drawMultiSkeleton(f)}catch(a){console.warn("Hand detection error:",a)}}(this.handState.detected||e)&&this.onFrame(this.handState,i)}_loadHeartSignature(){try{const t=localStorage.getItem("galaxy_tree_finger_heart_sig");if(t){const e=JSON.parse(t);if(Array.isArray(e==null?void 0:e.mean)&&Array.isArray(e==null?void 0:e.std)&&e.mean.length===6)return e}}catch{}return null}startHeartCalibration(){return this.enabled?(this.heartCalibrating=!0,this.heartCalibSamples=[],this.heartCalibStart=performance.now(),this.onHeartCalibrationChange({recording:!0,progress:0}),!0):!1}_extractHeartFeatures(t,e,i){const s=t[0],r=(t[9].x-s.x)/e,o=(t[9].y-s.y)/e,a=Math.max(.001,Math.hypot(r,o)),l=r/a,c=o/a,h=(b,E)=>((E.x-b.x)*l+(E.y-b.y)*c)/e,d=vh(t,e),u=Math.hypot(t[4].x-t[8].x,t[4].y-t[8].y)/e,f=Math.hypot(t[4].x-t[7].x,t[4].y-t[7].y)/e,p=Math.hypot(t[4].x-t[6].x,t[4].y-t[6].y)/e,g=Math.hypot(t[3].x-t[8].x,t[3].y-t[8].y)/e,_=Math.hypot(t[3].x-t[7].x,t[3].y-t[7].y)/e,m=Math.min(d,u,f,p,g,_),w=h(t[8],t[4]),x=Math.max(h(t[5],t[8]),h(t[5],t[7])),y=h(t[5],t[4]);let T=0;for(const b of[12,16,20])T+=Math.hypot(t[b].x-s.x,t[b].y-s.y)/e;const v=T/3;return[m,w,x,y,v,i]}_scoreFingerHeart(t){const[e,i,s,r,o]=t,a=Math.max(0,Math.min(1,1-Math.max(0,e-.18)/.34)),l=Math.max(0,Math.min(1,(i+.06)/.24)),c=Math.max(0,Math.min(1,(r-.04)/.32))*Math.max(0,Math.min(1,(s+.22)/.38)),h=Math.max(0,Math.min(1,(1.66-o)/.54)),d=Math.pow(a*l*c*h,.36);if(this.heartSignature){const u=[1.5,1.35,1,1.15,1.25,.85];let f=0;for(let g=0;g<t.length;g++){const _=Math.max(.2,this.heartSignature.std[g]*3.4),m=(t[g]-this.heartSignature.mean[g])/_;f+=m*m*u[g]}const p=Math.max(0,Math.min(1,Math.exp(-f/8.5)));return i>-.06?Math.max(p,d*.98):0}return d}_normalizeHandAspect(t){var r,o;const e=((r=this.video)==null?void 0:r.videoWidth)||0,i=((o=this.video)==null?void 0:o.videoHeight)||0;if(!e||!i||e===i)return t;const s=e/i;return t.map(a=>({x:a.x*s,y:a.y,z:a.z}))}_analyzeQuickHand(t,e=!1){const i=this._normalizeHandAspect(t),s=i[0],r=Math.max(.05,Math.hypot(i[9].x-s.x,i[9].y-s.y)),o=Math.hypot(i[4].x-i[8].x,i[4].y-i[8].y)/r,a=[8,12,16,20];let l=0,c=0;for(const[I,k]of a.entries()){const z=Math.hypot(i[k].x-s.x,i[k].y-s.y),O=Math.hypot(i[k-2].x-s.x,i[k-2].y-s.y);c+=z,z-O>r*.18&&(l|=1<<I)}const h=c/(4*r),d=(l&14)===0,u=(i[9].x-s.x)/r,p=-((i[9].y-s.y)/r),g=u,_=Math.abs(((i[8].x-i[5].x)*p+(i[8].y-i[5].y)*g)/r),w=Math.hypot(i[8].x-i[5].x,i[8].y-i[5].y)/r>.3||_>.22,x=vh(i,r),y=this._extractHeartFeatures(i,r,h),T=this._scoreFingerHeart(y),v=d&&x<.42&&y[1]>-.02&&y[3]>.14&&w,b=this.heartSignature?.46:.48,M=(!e||!this.isViewerOpen())&&d&&(v||y[0]<.56&&y[1]>-.04&&y[3]>.12&&w&&T>=b),S=!M&&l===0&&h<1.32,D=!S&&!M&&o<(e?.52:.36);return{lm:i,palmSize:r,pinchRatio:o,openScore:h,extended:l,heartVec:y,heartScore:T,isFingerHeart:M,isFist:S,isPinch:D,isIndexOnly:l===1&&o>=.44&&!M,pinchCenter:{x:1-(t[4].x+t[8].x)*.5,y:(t[4].y+t[8].y)*.5},indexTip:{x:1-t[8].x,y:t[8].y}}}_processMultiLandmarks(t,e){var l;if(!t||t.length===0){this.twoHandBaseDist=null,this.singlePinchStartX=null,this.singlePinchStartY=null,this.singlePinchBaseSpan=null,this.lastWandPos=null,this.twoHandHeartSince=0,this.wallHoverSlot=-1,this.wallHoverSince=0,this.indexSwipeAnchorX=null,this.onSantaProgress(0),this._processLandmarks(null,e),this.lipBlowActive&&this._emitLabel("🌬️ 识别到嘟嘴吹气 · 漫天暴风雪！",!0);return}const i=t.map(c=>this._analyzeQuickHand(c,this.isPinching));if(this.heartCalibrating){const c=i[0];this.heartCalibSamples.push(c.heartVec);const h=Math.min(100,Math.round((e-this.heartCalibStart)/2e3*100));if(this.onSantaProgress(h),this._emitLabel(`🫰🏻 正在录制你的专属比心手势… (${h}%)`,!0),e-this.heartCalibStart>=2e3)if(this.heartCalibrating=!1,this.onSantaProgress(0),this.heartCalibSamples.length>=6){const d=this.heartCalibSamples[0].length,u=new Array(d).fill(0);for(const p of this.heartCalibSamples)for(let g=0;g<d;g++)u[g]+=p[g];for(let p=0;p<d;p++)u[p]/=this.heartCalibSamples.length;const f=new Array(d).fill(0);for(const p of this.heartCalibSamples)for(let g=0;g<d;g++)f[g]+=(p[g]-u[g])**2;for(let p=0;p<d;p++)f[p]=Math.sqrt(f[p]/this.heartCalibSamples.length);this.heartSignature={mean:u,std:f};try{localStorage.setItem("galaxy_tree_finger_heart_sig",JSON.stringify(this.heartSignature))}catch{}this.onHeartCalibrationChange({recording:!1,saved:!0,count:this.heartCalibSamples.length}),this._emitLabel("✅ 专属 🫰🏻 比心手势已记住！散开后比心试试",!0)}else this.onHeartCalibrationChange({recording:!1,saved:!1}),this._emitLabel("录制帧数不足，请再试一次",!0);return}if(i.length>=2&&Math.hypot(i[0].lm[8].x-i[1].lm[8].x,i[0].lm[8].y-i[1].lm[8].y)<.21&&Math.hypot(i[0].lm[4].x-i[1].lm[4].x,i[0].lm[4].y-i[1].lm[4].y)<.25&&i[0].lm[4].y>i[0].lm[8].y&&i[1].lm[4].y>i[1].lm[8].y){this.twoHandHeartSince||(this.twoHandHeartSince=e);const c=e-this.twoHandHeartSince;if(this.isHeartWallActive()){this._emitLabel("🫶 3D爱心照片墙已展开（单指选片 · 握拳回树）",!0);return}const h=Math.min(100,Math.round(c/650*100));if(this.onSantaProgress(h),c>=650){this.twoHandHeartSince=0,this.onSantaProgress(0),this.onHeartWallSummon(),this._emitLabel("🖼 3D爱心拍立得照片墙已展开！",!0);return}this._emitLabel(`🫶 双手比心召唤 3D 照片墙 (${h}%)`,!0);return}else this.twoHandHeartSince=0;if(i.find(c=>c.isFingerHeart)&&!this.isHeartWallActive()){this.heartProtectUntil=e+680,this.isPinching&&!this.isViewerOpen()&&(this.isPinching=!1,this.handState.pinching=!1),this.heartHoldSince||(this.heartHoldSince=e);const c=e-this.heartHoldSince;if(this.isHeartActive()){this._emitLabel(this.lipBlowActive?"💖 3D星河爱心 + 😗 嘟嘴吹雪中！":"💖 比心成功 · 3D星河爱心微搏动中（握拳回树）",!0);return}const h=Math.min(100,Math.round(c/160*100));if(this.onSantaProgress(h),c>=160){this.heartHoldSince=0,this.onSantaProgress(0),this.onHeartSummon(),this._emitLabel("💖 3D星河爱心已聚拢！",!0);return}this._emitLabel(`🫰🏻 识别到比心手势 (${h}%)`,!0);return}else this.heartHoldSince&&e-this.heartHoldSince<450||(this.heartHoldSince=0);const o=i.filter(c=>c.isPinch);if(o.length>=2){if(this.handState.detected=!0,this.handState.pinching=!0,this.isPinching=!0,this.pinchReleaseSince=0,this.twoHandLockUntil=e+520,this.singlePinchStartX=null,this.singlePinchBaseSpan=null,this.hasPhotos()){const c=Math.hypot(o[0].pinchCenter.x-o[1].pinchCenter.x,o[0].pinchCenter.y-o[1].pinchCenter.y);if(this.twoHandBaseDist===null)this.twoHandBaseDist=Math.max(.05,c),this.onPinchGrab(0,0);else{const h=c/this.twoHandBaseDist;this.onMediaZoom(h,!0)}this._emitLabel("👐 双手捏合缩放照片",!0)}else this._emitLabel("👐 双手捏合（请先上传照片）",!0);return}if(this.twoHandBaseDist=null,o.length===1){const c=o[0];if(!this.hasPhotos()){this.handState.detected=!0,this.handState.pinching=!0,this._emitLabel("🤏 捏合看图（请先点「照片」上传图片或实况视频）",!0);return}const h=!this.isPinching;if(this.isPinching=!0,this.handState.detected=!0,this.handState.pinching=!0,this.pinchReleaseSince=0,h&&(this.onPinchGrab(c.pinchCenter.x*2-1,1-c.pinchCenter.y*2),this.singlePinchStartX=c.pinchCenter.x,this.singlePinchStartY=c.pinchCenter.y,this.singlePinchBaseSpan=c.palmSize),e>this.twoHandLockUntil){if(this.singlePinchStartX===null)this.singlePinchStartX=c.pinchCenter.x,this.singlePinchStartY=c.pinchCenter.y,this.singlePinchBaseSpan=c.palmSize;else{const d=c.pinchCenter.x-this.singlePinchStartX,u=this.singlePinchStartY!==null?this.singlePinchStartY-c.pinchCenter.y:0;if(Math.abs(d)>.13&&e-this.lastSwipeTs>620)this.onPinchSwipe(d<0?-1:1),this.lastSwipeTs=e,this.singlePinchStartX=c.pinchCenter.x,this.singlePinchStartY=c.pinchCenter.y,this.singlePinchBaseSpan=c.palmSize;else if(Math.abs(d)<.08&&Math.abs(u)>.045){const f=ii(1+u*2.2,.65,2.25);this.onMediaZoom(f,!1)}else if(Math.abs(d)<.07&&this.singlePinchBaseSpan){const f=c.palmSize/this.singlePinchBaseSpan;Math.abs(f-1)>.09&&this.onMediaZoom(f,!1)}}this._emitLabel("🤏 单手捏合看图（左右移换张 · 上下移缩放 · 松开退出）",!0)}else this._emitLabel("👐 双手缩放防误触锁定中…",!0);return}this.singlePinchStartX=null,this.singlePinchStartY=null,this.singlePinchBaseSpan=null;const a=(l=this.fireworksGesture)!=null&&l.step?null:i.find(c=>c.isIndexOnly);if(a&&!this.isPinching){const c=ii((a.indexTip.x-.08)/.84,0,1),h=ii((a.indexTip.y-.08)/.84,0,1),d=c*2-1,u=1-h*2;if(this.handState.detected=!0,this.handState.pointerX=c,this.handState.pointerY=h,this.handState.ndcX=d,this.handState.ndcY=u,this.isViewerOpen()){if(this.indexSwipeAnchorX===null)this.indexSwipeAnchorX=c;else{const g=c-this.indexSwipeAnchorX;Math.abs(g)>.16&&e-this.lastSwipeTs>580&&(this.onPinchSwipe(g<0?-1:1),this.lastSwipeTs=e,this.indexSwipeAnchorX=c)}this._emitLabel("☝️ 查看器模式 · 食指左右侧划切图",!0);return}if(this.indexSwipeAnchorX=null,this.isHeartWallActive()){const g=this.onHeartWallHover(d,u);if(g>=0){this.wallHoverSlot!==g&&(this.wallHoverSlot=g,this.wallHoverSince=e);const _=e-this.wallHoverSince,m=Math.min(100,Math.round(_/600*100));if(this.onSantaProgress(m),_>=600){this.wallHoverSince=e+1200,this.onSantaProgress(0),this.onHeartWallSelect(g),this._emitLabel(`☝️ 已选中第 #${g+1} 张拍立得！`,!0);return}this._emitLabel(`☝️ 瞄准拍立得 #${g+1} (${m}%)`,!0)}else this.wallHoverSlot=-1,this.wallHoverSince=0,this.onSantaProgress(0),this._emitLabel("☝️ 移动食指瞄准 3D 照片墙上的拍立得",!0);return}if(this.isSantaActive()){this.onSantaSteer(d,u),this._emitLabel("☝️ 食指正在牵引圣诞老人飞行",!0);return}const p=(this.lastWandPos?Math.hypot(d-this.lastWandPos.x,u-this.lastWandPos.y):1)>.055?190:520;e-this.lastPinchBurstTs>=p&&(this.lastPinchBurstTs=e,this.lastWandPos={x:d,y:u},this.onPinchSpark(d,u)),this._emitLabel("☝️ 食指仙女棒 · 隔空撒落星光",!0);return}this.lastWandPos=null,this.indexSwipeAnchorX=null,this.wallHoverSlot!==-1&&(this.wallHoverSlot=-1,this.wallHoverSince=0,this.onHeartWallHover(-99,-99)),this._processLandmarks(t[0],e),this.lipBlowActive&&this._emitLabel("🌬️ 识别到嘟嘴吹气 · 漫天暴风雪！",!0)}_drawMultiSkeleton(t){const e=this.previewCanvas,i=this.previewCtx;if(!(!e||!i)){if((!t||!t.length)&&!this.lipBlowActive){this.hadSkeleton&&(i.clearRect(0,0,e.width,e.height),this.hadSkeleton=!1);return}if(i.clearRect(0,0,e.width,e.height),this.lipBlowActive&&this.lipMouthPos){const s=this.lipMouthPos.x*e.width,r=this.lipMouthPos.y*e.height;i.save(),i.strokeStyle="rgba(125, 211, 252, 0.95)",i.lineWidth=2,i.beginPath(),i.arc(s,r,12,0,Math.PI*2),i.stroke(),i.restore()}(t||[]).forEach((s,r)=>{i.strokeStyle=r===0?"rgba(249, 221, 160, 0.9)":"rgba(125, 211, 252, 0.9)",i.lineWidth=1.6,i.beginPath();for(const[o,a]of om)i.moveTo((1-s[o].x)*e.width,s[o].y*e.height),i.lineTo((1-s[a].x)*e.width,s[a].y*e.height);i.stroke();for(let o=0;o<s.length;o++){const a=(1-s[o].x)*e.width,l=s[o].y*e.height;i.fillStyle=o===4||o===8?"#ff80c8":"#fff6dc",i.beginPath(),i.arc(a,l,o===4||o===8?3:2,0,Math.PI*2),i.fill()}}),this.hadSkeleton=!0}}_processLandmarks(t,e){var G,it;if(!t){const rt=this.isPinching;this.handState.detected=!1,this.handState.pinching=!1,this.handState.aimFrozen=!1,this.handState.zoomFactor=null,this.smoothedPalmSpan=null,this.pendingMode=null,this.fireworksGesture=null,this.isPinching=!1,this.pinchReleaseSince=0,rt&&this.onPinchRelease(),this._emitLabel("未检测到手掌",!1);return}const i=(.5-t[9].x)*2,s=(t[9].y-.5)*2,r=this.handState.detected;r?(this.handState.x+=(i-this.handState.x)*.82,this.handState.y+=(s-this.handState.y)*.82):(this.handState.x=i,this.handState.y=s),this.handState.detected=!0;const o=t[0],a=Math.max(.05,Math.hypot(t[9].x-o.x,t[9].y-o.y)),l=[8,12,16,20];let c=0,h=0;for(const[rt,Z]of l.entries()){const ct=Math.hypot(t[Z].x-o.x,t[Z].y-o.y);c+=ct;const Dt=t[Z-2],X=Math.hypot(Dt.x-o.x,Dt.y-o.y);ct-X>a*.2&&(h|=1<<rt)}const d=c/(4*a),u=Math.hypot(t[4].x-t[8].x,t[4].y-t[8].y)/a,f=h===7?3:h===3?2:h===1?1:0,p=this._trackFireworksGesture(u>=.36&&!this.isPinching?f:0,e),g=(t[4].x+t[8].x)*.5,_=(t[4].y+t[8].y)*.5,m=Math.max(0,Math.min(1,(1-g-.1)/.8)),w=Math.max(0,Math.min(1,(_-.1)/.8));(!r||u>=.44)&&(this.handState.pointerX=m,this.handState.pointerY=w),this.handState.ndcX=this.handState.pointerX*2-1,this.handState.ndcY=1-this.handState.pointerY*2;const x=(G=this.video)!=null&&G.videoWidth&&((it=this.video)!=null&&it.videoHeight)?this.video.videoWidth/this.video.videoHeight:4/3,y=Math.hypot((t[9].x-o.x)*x,t[9].y-o.y),T=Math.hypot((t[5].x-t[17].x)*x,t[5].y-t[17].y),v=Math.max(y,T*1.15);this.smoothedPalmSpan===null?this.smoothedPalmSpan=v:Math.abs(v-this.smoothedPalmSpan)>.008&&(this.smoothedPalmSpan+=(v-this.smoothedPalmSpan)*.22),this.handState.zoomFactor=Math.max(0,Math.min(1,(this.smoothedPalmSpan-.12)/(.4-.12)));let b="移手旋转 · 远近缩放";const E=this._normalizeHandAspect(t),M=E[0],S=Math.max(.05,Math.hypot(E[9].x-M.x,E[9].y-M.y)),C=(E[9].x-M.x)/S,D=(E[9].y-M.y)/S,I=((E[4].x-E[5].x)*C+(E[4].y-E[5].y)*D)/S,k=((E[4].x-E[8].x)*C+(E[4].y-E[8].y)*D)/S,z=I>.14&&k>-.05&&vh(E,S)<.44||e<(this.heartProtectUntil||0),O=!z&&h===0&&d<1.32,Y=!O&&!z&&u<.36;if(O)this.isPinching&&(this.isPinching=!1,this.pinchReleaseSince=0,this.onPinchRelease()),b="✊ 握拳 · 聚合成圣诞树",this._debounceMode("TREE",e);else if(Y){this.pinchReleaseSince=0;const rt=!this.isPinching;this.isPinching=!0;const Z=this.handState.ndcX,ct=this.handState.ndcY;this.hasPhotos()?(b="🤏 捏合 · 聚焦照片",rt&&this.onPinchGrab(Z,ct)):b="🤏 捏合看图（请先上传照片或实况视频）",this.pendingMode=null}else this.isPinching&&(u>.56?this.pinchReleaseSince?e-this.pinchReleaseSince>=180&&(this.isPinching=!1,this.pinchReleaseSince=0,this.onPinchRelease()):this.pinchReleaseSince=e:this.pinchReleaseSince=0),this.isPinching?this.pendingMode=null:p||f===3?(b=p||"稳住三指 · 准备烟花",this.pendingMode=null):d>1.72?(b="张掌 · 星云散开",this._debounceMode("SCATTER",e)):d<1.32&&!z?(b="✊ 握拳 · 聚合成圣诞树",this._debounceMode("TREE",e)):this.pendingMode=null;this.handState.pinching=this.isPinching,this.handState.aimFrozen=u<.44||this.isPinching,this._emitLabel(b,!0)}_trackFireworksGesture(t,e){const i=this.fireworksGesture??(this.fireworksGesture={candidate:0,since:0,pose:0,step:0,deadline:0});if(e>i.deadline&&(i.step=0),t!==i.candidate)i.candidate=t,i.since=e;else if(t!==i.pose&&e-i.since>=ZE&&(i.pose=t,t===ml[i.step]?i.step++:i.step=t===ml[0]?1:0,i.deadline=e+JE,i.step===ml.length))return i.step=0,this.onFireworksGesture(),"3 · 2 · 1 · 烟花秀";return i.step?`烟花手势 · 请比 ${ml[i.step]}`:""}_debounceMode(t,e){if(this.pendingMode!==t){this.pendingMode=t,this.pendingSince=e;return}const i=t==="TREE"?this.mobile?280:200:140;e-this.pendingSince>=i&&(this.onModeCommand(t),this.pendingSince=e+900)}_drawSkeleton(t){const e=this.previewCanvas,i=this.previewCtx;if(!(!e||!i)){if(!t){this.hadSkeleton&&(i.clearRect(0,0,e.width,e.height),this.hadSkeleton=!1);return}i.clearRect(0,0,e.width,e.height),i.strokeStyle="rgba(249, 221, 160, 0.88)",i.lineWidth=1.6,i.beginPath();for(const[s,r]of om){const o=(1-t[s].x)*e.width,a=t[s].y*e.height,l=(1-t[r].x)*e.width,c=t[r].y*e.height;i.moveTo(o,a),i.lineTo(l,c)}i.stroke();for(let s=0;s<t.length;s++){const r=(1-t[s].x)*e.width,o=t[s].y*e.height;i.fillStyle=s===4||s===8?"#ff9ee2":"#fff6dc",i.beginPath(),i.arc(r,o,s===4||s===8?3:2,0,Math.PI*2),i.fill()}this.hadSkeleton=!0}}stop(){if(this.enabled=!1,this.fireworksGesture=null,clearTimeout(this._faceDeferTimer),cancelAnimationFrame(this.rafId),this.handState.detected=!1,this.handState.pinching=!1,this.handState.aimFrozen=!1,this.handState.zoomFactor=null,this.smoothedPalmSpan=null,this.isPinching=!1,this.pinchReleaseSince=0,this.hadSkeleton=!1,this.lipBlowActive&&this.onLipBlowChange(!1,0),this.lipBlowActive=!1,this.lipMouthPos=null,this.lipBlowState={holdMs:0,smooth:0},this.onLipBlowLevel(0,!1),this.lastLabelText="",this.lastLabelDetected=null,this.adaptiveInterval=this.mobile?70:40,this.stream){for(const t of this.stream.getTracks())t.stop();this.stream=null}this.video&&(this.video.srcObject=null),this.previewCanvas&&this.previewCtx&&this.previewCtx.clearRect(0,0,this.previewCanvas.width,this.previewCanvas.height),this.onFrame(this.handState,0),this.onStateChange({active:!1,loading:!1,message:"摄像头已关闭"})}dispose(){var t,e,i,s;this.stop(),this._visBound&&this._onVisibilityChange&&typeof document<"u"&&(document.removeEventListener("visibilitychange",this._onVisibilityChange),this._visBound=!1),(e=(t=this.handLandmarker)==null?void 0:t.close)==null||e.call(t),this.handLandmarker=null,(s=(i=this.faceLandmarker)==null?void 0:i.close)==null||s.call(i),this.faceLandmarker=null}}const t4="GalaxyTreePhotosDB",di="photos",e4=1;function V2(n,{maxSide:t=1024,quality:e=.88,maxBytes:i=1/0}={}){return new Promise((s,r)=>{const o=new FileReader;o.onerror=()=>r(new Error("读取图片文件失败")),o.onload=()=>{const a=new Image;a.onerror=()=>r(new Error("图片解码失败")),a.onload=()=>{const l=Math.min(1,t/Math.max(a.width,a.height,1));let c=Math.max(1,Math.round(a.width*l)),h=Math.max(1,Math.round(a.height*l));const d=document.createElement("canvas"),u=d.getContext("2d",{colorSpace:"srgb"})||d.getContext("2d");if(!u){r(new Error("无法创建图片画布"));return}for(;;){d.width=c,d.height=h,u.fillStyle="#09070c",u.fillRect(0,0,c,h),u.drawImage(a,0,0,c,h);const f=d.toDataURL("image/jpeg",e),p=f.endsWith("==")?2:f.endsWith("=")?1:0,g=(f.length-23)*3/4-p;if(f.startsWith("data:image/jpeg;base64,")&&g<=i){s({dataUrl:f,width:c,height:h});return}if(Math.max(c,h)<=64){r(new Error("无法将照片压缩到分享大小"));return}c=Math.max(1,Math.floor(c*.8)),h=Math.max(1,Math.floor(h*.8))}},a.src=o.result},o.readAsDataURL(n)})}class n4{constructor(){this.db=null,this.memory=[]}async init(){if("indexedDB"in window)try{this.db=await new Promise((t,e)=>{const i=indexedDB.open(t4,e4);i.onupgradeneeded=s=>{const r=s.target.result;r.objectStoreNames.contains(di)||r.createObjectStore(di,{keyPath:"id"})},i.onsuccess=()=>t(i.result),i.onerror=()=>e(i.error)})}catch(t){console.warn("IndexedDB unavailable, using in-memory store:",t),this.db=null}}async getAll(){return this.db?new Promise(t=>{try{const i=this.db.transaction(di,"readonly").objectStore(di).getAll();i.onsuccess=()=>t(i.result||[]),i.onerror=()=>t([...this.memory])}catch{t([...this.memory])}}):[...this.memory]}async add(t){if(this.memory.push(t),!!this.db)return new Promise(e=>{try{const i=this.db.transaction(di,"readwrite");i.objectStore(di).put(t),i.oncomplete=()=>e(),i.onerror=()=>e()}catch{e()}})}async remove(t){if(this.memory=this.memory.filter(e=>e.id!==t),!!this.db)return new Promise(e=>{try{const i=this.db.transaction(di,"readwrite");i.objectStore(di).delete(t),i.oncomplete=()=>e(),i.onerror=()=>e()}catch{e()}})}async clear(){if(this.memory=[],!!this.db)return new Promise(t=>{try{const e=this.db.transaction(di,"readwrite");e.objectStore(di).clear(),e.oncomplete=()=>t(),e.onerror=()=>t()}catch{t()}})}}const i4="https://zpqbbawremufcxxszgde.supabase.co",s4="sb_publishable_TrHJT1OLWQ-mmoypikTASw_u9oHFaYi",yn=25,W2="galaxy_tree_share_identity",bf=/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i,X2=/^[a-f0-9]{64}$/,Ef=n=>Array.from(n,t=>t.toString(16).padStart(2,"0")).join(""),r4=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],fi=(n,t)=>t>>>n|t<<32-n;function q2(n){var e;const t=new Uint8Array(n);if(typeof((e=globalThis.crypto)==null?void 0:e.getRandomValues)=="function")return globalThis.crypto.getRandomValues(t);for(let i=0;i<n;i++)t[i]=Math.floor(Math.random()*256);return t}const am=()=>Ef(q2(32));function lm(){var e;if(typeof((e=globalThis.crypto)==null?void 0:e.randomUUID)=="function")return globalThis.crypto.randomUUID();const n=q2(16);n[6]=n[6]&15|64,n[8]=n[8]&63|128;const t=Ef(n);return`${t.slice(0,8)}-${t.slice(8,12)}-${t.slice(12,16)}-${t.slice(16,20)}-${t.slice(20)}`}function o4(n){const t=n.length,e=Math.ceil((t+9)/64)*64,i=new Uint8Array(e);i.set(n),i[t]=128;const s=new DataView(i.buffer),r=t*8;s.setUint32(e-8,Math.floor(r/4294967296),!1),s.setUint32(e-4,r>>>0,!1);let o=1779033703,a=3144134277,l=1013904242,c=2773480762,h=1359893119,d=2600822924,u=528734635,f=1541459225;const p=new Uint32Array(64);for(let g=0;g<e;g+=64){for(let E=0;E<16;E++)p[E]=s.getUint32(g+E*4,!1);for(let E=16;E<64;E++){const M=fi(7,p[E-15])^fi(18,p[E-15])^p[E-15]>>>3,S=fi(17,p[E-2])^fi(19,p[E-2])^p[E-2]>>>10;p[E]=p[E-16]+M+p[E-7]+S>>>0}let _=o,m=a,w=l,x=c,y=h,T=d,v=u,b=f;for(let E=0;E<64;E++){const M=fi(6,y)^fi(11,y)^fi(25,y),S=y&T^~y&v,C=b+M+S+r4[E]+p[E]>>>0,D=fi(2,_)^fi(13,_)^fi(22,_),I=_&m^_&w^m&w,k=D+I>>>0;b=v,v=T,T=y,y=x+C>>>0,x=w,w=m,m=_,_=C+k>>>0}o=o+_>>>0,a=a+m>>>0,l=l+w>>>0,c=c+x>>>0,h=h+y>>>0,d=d+T>>>0,u=u+v>>>0,f=f+b>>>0}return[o,a,l,c,h,d,u,f].map(g=>g.toString(16).padStart(8,"0")).join("")}const cm=async n=>{var t,e;return typeof((e=(t=globalThis.crypto)==null?void 0:t.subtle)==null?void 0:e.digest)=="function"?Ef(new Uint8Array(await globalThis.crypto.subtle.digest("SHA-256",n))):o4(n)};function Y2(n,t){try{return JSON.parse(n.getItem(t))}catch{return null}}function hm(n,t,e){try{n.setItem(t,JSON.stringify(e))}catch{throw new Error("浏览器无法保存分享凭证，请允许使用本地存储后重试")}}function j2(n=localStorage){const t=Y2(n,W2);return bf.test(t==null?void 0:t.browserId)&&X2.test(t==null?void 0:t.browserKey)?t:null}async function ql(n){const t=new AbortController,e=setTimeout(()=>t.abort(),45e3);try{const i=await fetch(i4+"/functions/v1/tree-share",{method:"POST",headers:{"Content-Type":"application/json",apikey:s4},body:JSON.stringify({protocolVersion:1,...n}),signal:t.signal}),s=await i.json().catch(()=>({}));if(!i.ok)throw new Error(s.error||"分享服务暂时不可用，请稍后重试");return s}catch(i){throw t.signal.aborted?new Error("分享请求超时，请重试"):i instanceof TypeError?new Error("无法连接分享服务，请检查网络后重试"):i}finally{clearTimeout(e)}}function Tf(n,t=location.href){const e=new URL(t);return e.search="",e.hash="",n&&e.searchParams.set("s",n),e.href}async function a4(n,{request:t=ql}={}){if(!bf.test(n))throw new Error("分享链接无效，请扫描完整的二维码");const{snapshot:e}=await t({action:"read",shareId:n});if(!Array.isArray(e==null?void 0:e.photos)||e.photos.some(i=>!i.url))throw new Error("这份分享的照片暂时无法读取");return e}async function l4(n){const t=await(await fetch(n)).blob(),{dataUrl:e}=await V2(t,{maxSide:900,quality:.7,maxBytes:300*1024});return e}async function c4({greeting:n,blessing:t,themeId:e,photos:i=[]},{storage:s=localStorage,compress:r=l4,request:o=ql,onProgress:a=()=>{}}={}){if(!Array.isArray(i)||i.length>yn)throw new Error(`最多选择 ${yn} 张照片`);const l={greeting:n,blessing:t,themeId:e,photos:[],files:[]},c=new Map;for(const[g,_]of i.entries()){a("正在整理照片 "+(g+1)+" / "+i.length+"…");const m=await r(_),w=Uint8Array.from(atob(m.split(",")[1]),T=>T.charCodeAt(0)),x=await cm(w);let y=c.get(x);if(!y){const T={fileId:"photo-"+(c.size+1),bytes:w.length,sha256:x};y={file:T,dataUrl:m},c.set(x,y),l.files.push(T)}l.photos.push({fileId:y.file.fileId})}let h=j2(s);h||(h={browserId:lm(),browserKey:am()},hm(s,W2,h));const d=await cm(new TextEncoder().encode(JSON.stringify(l))),u="galaxy_tree_share_pending:"+h.browserId+":"+d;let f=Y2(s,u);(!bf.test(f==null?void 0:f.shareId)||!X2.test(f==null?void 0:f.managementKey))&&(f={shareId:lm(),managementKey:am()},hm(s,u,f));const p={...h,...f};try{a("正在检查云端空间…");const{uploadedIds:g}=await o({action:"begin",...p,manifest:l}),_=new Set(g);for(const{file:w,dataUrl:x}of c.values())_.has(w.fileId)||(a("正在上传照片 "+(_.size+1)+" / "+c.size+"…"),await o({action:"upload",...p,fileId:w.fileId,dataUrl:x}),_.add(w.fileId));a("正在发布圣诞树…");const{shareId:m}=await o({action:"finish",...p});return s.removeItem(u),m}catch(g){throw["上传会话已关闭","此分享链接已失效，请重新分享"].includes(g.message)&&s.removeItem(u),g}}function h4(n){return n&&n.__esModule&&Object.prototype.hasOwnProperty.call(n,"default")?n.default:n}var Pr={},yh,um;function u4(){return um||(um=1,yh=function(){return typeof Promise=="function"&&Promise.prototype&&Promise.prototype.then}),yh}var xh={},us={},dm;function sr(){if(dm)return us;dm=1;let n;const t=[0,26,44,70,100,134,172,196,242,292,346,404,466,532,581,655,733,815,901,991,1085,1156,1258,1364,1474,1588,1706,1828,1921,2051,2185,2323,2465,2611,2761,2876,3034,3196,3362,3532,3706];return us.getSymbolSize=function(i){if(!i)throw new Error('"version" cannot be null or undefined');if(i<1||i>40)throw new Error('"version" should be in range from 1 to 40');return i*4+17},us.getSymbolTotalCodewords=function(i){return t[i]},us.getBCHDigit=function(e){let i=0;for(;e!==0;)i++,e>>>=1;return i},us.setToSJISFunction=function(i){if(typeof i!="function")throw new Error('"toSJISFunc" is not a valid function.');n=i},us.isKanjiModeEnabled=function(){return typeof n<"u"},us.toSJIS=function(i){return n(i)},us}var Sh={},fm;function Af(){return fm||(fm=1,(function(n){n.L={bit:1},n.M={bit:0},n.Q={bit:3},n.H={bit:2};function t(e){if(typeof e!="string")throw new Error("Param is not a string");switch(e.toLowerCase()){case"l":case"low":return n.L;case"m":case"medium":return n.M;case"q":case"quartile":return n.Q;case"h":case"high":return n.H;default:throw new Error("Unknown EC Level: "+e)}}n.isValid=function(i){return i&&typeof i.bit<"u"&&i.bit>=0&&i.bit<4},n.from=function(i,s){if(n.isValid(i))return i;try{return t(i)}catch{return s}}})(Sh)),Sh}var Mh,pm;function d4(){if(pm)return Mh;pm=1;function n(){this.buffer=[],this.length=0}return n.prototype={get:function(t){const e=Math.floor(t/8);return(this.buffer[e]>>>7-t%8&1)===1},put:function(t,e){for(let i=0;i<e;i++)this.putBit((t>>>e-i-1&1)===1)},getLengthInBits:function(){return this.length},putBit:function(t){const e=Math.floor(this.length/8);this.buffer.length<=e&&this.buffer.push(0),t&&(this.buffer[e]|=128>>>this.length%8),this.length++}},Mh=n,Mh}var wh,mm;function f4(){if(mm)return wh;mm=1;function n(t){if(!t||t<1)throw new Error("BitMatrix size must be defined and greater than 0");this.size=t,this.data=new Uint8Array(t*t),this.reservedBit=new Uint8Array(t*t)}return n.prototype.set=function(t,e,i,s){const r=t*this.size+e;this.data[r]=i,s&&(this.reservedBit[r]=!0)},n.prototype.get=function(t,e){return this.data[t*this.size+e]},n.prototype.xor=function(t,e,i){this.data[t*this.size+e]^=i},n.prototype.isReserved=function(t,e){return this.reservedBit[t*this.size+e]},wh=n,wh}var bh={},gm;function p4(){return gm||(gm=1,(function(n){const t=sr().getSymbolSize;n.getRowColCoords=function(i){if(i===1)return[];const s=Math.floor(i/7)+2,r=t(i),o=r===145?26:Math.ceil((r-13)/(2*s-2))*2,a=[r-7];for(let l=1;l<s-1;l++)a[l]=a[l-1]-o;return a.push(6),a.reverse()},n.getPositions=function(i){const s=[],r=n.getRowColCoords(i),o=r.length;for(let a=0;a<o;a++)for(let l=0;l<o;l++)a===0&&l===0||a===0&&l===o-1||a===o-1&&l===0||s.push([r[a],r[l]]);return s}})(bh)),bh}var Eh={},_m;function m4(){if(_m)return Eh;_m=1;const n=sr().getSymbolSize,t=7;return Eh.getPositions=function(i){const s=n(i);return[[0,0],[s-t,0],[0,s-t]]},Eh}var Th={},vm;function g4(){return vm||(vm=1,(function(n){n.Patterns={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7};const t={N1:3,N2:3,N3:40,N4:10};n.isValid=function(s){return s!=null&&s!==""&&!isNaN(s)&&s>=0&&s<=7},n.from=function(s){return n.isValid(s)?parseInt(s,10):void 0},n.getPenaltyN1=function(s){const r=s.size;let o=0,a=0,l=0,c=null,h=null;for(let d=0;d<r;d++){a=l=0,c=h=null;for(let u=0;u<r;u++){let f=s.get(d,u);f===c?a++:(a>=5&&(o+=t.N1+(a-5)),c=f,a=1),f=s.get(u,d),f===h?l++:(l>=5&&(o+=t.N1+(l-5)),h=f,l=1)}a>=5&&(o+=t.N1+(a-5)),l>=5&&(o+=t.N1+(l-5))}return o},n.getPenaltyN2=function(s){const r=s.size;let o=0;for(let a=0;a<r-1;a++)for(let l=0;l<r-1;l++){const c=s.get(a,l)+s.get(a,l+1)+s.get(a+1,l)+s.get(a+1,l+1);(c===4||c===0)&&o++}return o*t.N2},n.getPenaltyN3=function(s){const r=s.size;let o=0,a=0,l=0;for(let c=0;c<r;c++){a=l=0;for(let h=0;h<r;h++)a=a<<1&2047|s.get(c,h),h>=10&&(a===1488||a===93)&&o++,l=l<<1&2047|s.get(h,c),h>=10&&(l===1488||l===93)&&o++}return o*t.N3},n.getPenaltyN4=function(s){let r=0;const o=s.data.length;for(let l=0;l<o;l++)r+=s.data[l];return Math.abs(Math.ceil(r*100/o/5)-10)*t.N4};function e(i,s,r){switch(i){case n.Patterns.PATTERN000:return(s+r)%2===0;case n.Patterns.PATTERN001:return s%2===0;case n.Patterns.PATTERN010:return r%3===0;case n.Patterns.PATTERN011:return(s+r)%3===0;case n.Patterns.PATTERN100:return(Math.floor(s/2)+Math.floor(r/3))%2===0;case n.Patterns.PATTERN101:return s*r%2+s*r%3===0;case n.Patterns.PATTERN110:return(s*r%2+s*r%3)%2===0;case n.Patterns.PATTERN111:return(s*r%3+(s+r)%2)%2===0;default:throw new Error("bad maskPattern:"+i)}}n.applyMask=function(s,r){const o=r.size;for(let a=0;a<o;a++)for(let l=0;l<o;l++)r.isReserved(l,a)||r.xor(l,a,e(s,l,a))},n.getBestMask=function(s,r){const o=Object.keys(n.Patterns).length;let a=0,l=1/0;for(let c=0;c<o;c++){r(c),n.applyMask(c,s);const h=n.getPenaltyN1(s)+n.getPenaltyN2(s)+n.getPenaltyN3(s)+n.getPenaltyN4(s);n.applyMask(c,s),h<l&&(l=h,a=c)}return a}})(Th)),Th}var gl={},ym;function $2(){if(ym)return gl;ym=1;const n=Af(),t=[1,1,1,1,1,1,1,1,1,1,2,2,1,2,2,4,1,2,4,4,2,4,4,4,2,4,6,5,2,4,6,6,2,5,8,8,4,5,8,8,4,5,8,11,4,8,10,11,4,9,12,16,4,9,16,16,6,10,12,18,6,10,17,16,6,11,16,19,6,13,18,21,7,14,21,25,8,16,20,25,8,17,23,25,9,17,23,34,9,18,25,30,10,20,27,32,12,21,29,35,12,23,34,37,12,25,34,40,13,26,35,42,14,28,38,45,15,29,40,48,16,31,43,51,17,33,45,54,18,35,48,57,19,37,51,60,19,38,53,63,20,40,56,66,21,43,59,70,22,45,62,74,24,47,65,77,25,49,68,81],e=[7,10,13,17,10,16,22,28,15,26,36,44,20,36,52,64,26,48,72,88,36,64,96,112,40,72,108,130,48,88,132,156,60,110,160,192,72,130,192,224,80,150,224,264,96,176,260,308,104,198,288,352,120,216,320,384,132,240,360,432,144,280,408,480,168,308,448,532,180,338,504,588,196,364,546,650,224,416,600,700,224,442,644,750,252,476,690,816,270,504,750,900,300,560,810,960,312,588,870,1050,336,644,952,1110,360,700,1020,1200,390,728,1050,1260,420,784,1140,1350,450,812,1200,1440,480,868,1290,1530,510,924,1350,1620,540,980,1440,1710,570,1036,1530,1800,570,1064,1590,1890,600,1120,1680,1980,630,1204,1770,2100,660,1260,1860,2220,720,1316,1950,2310,750,1372,2040,2430];return gl.getBlocksCount=function(s,r){switch(r){case n.L:return t[(s-1)*4+0];case n.M:return t[(s-1)*4+1];case n.Q:return t[(s-1)*4+2];case n.H:return t[(s-1)*4+3];default:return}},gl.getTotalCodewordsCount=function(s,r){switch(r){case n.L:return e[(s-1)*4+0];case n.M:return e[(s-1)*4+1];case n.Q:return e[(s-1)*4+2];case n.H:return e[(s-1)*4+3];default:return}},gl}var Ah={},Fo={},xm;function _4(){if(xm)return Fo;xm=1;const n=new Uint8Array(512),t=new Uint8Array(256);return(function(){let i=1;for(let s=0;s<255;s++)n[s]=i,t[i]=s,i<<=1,i&256&&(i^=285);for(let s=255;s<512;s++)n[s]=n[s-255]})(),Fo.log=function(i){if(i<1)throw new Error("log("+i+")");return t[i]},Fo.exp=function(i){return n[i]},Fo.mul=function(i,s){return i===0||s===0?0:n[t[i]+t[s]]},Fo}var Sm;function v4(){return Sm||(Sm=1,(function(n){const t=_4();n.mul=function(i,s){const r=new Uint8Array(i.length+s.length-1);for(let o=0;o<i.length;o++)for(let a=0;a<s.length;a++)r[o+a]^=t.mul(i[o],s[a]);return r},n.mod=function(i,s){let r=new Uint8Array(i);for(;r.length-s.length>=0;){const o=r[0];for(let l=0;l<s.length;l++)r[l]^=t.mul(s[l],o);let a=0;for(;a<r.length&&r[a]===0;)a++;r=r.slice(a)}return r},n.generateECPolynomial=function(i){let s=new Uint8Array([1]);for(let r=0;r<i;r++)s=n.mul(s,new Uint8Array([1,t.exp(r)]));return s}})(Ah)),Ah}var Ch,Mm;function y4(){if(Mm)return Ch;Mm=1;const n=v4();function t(e){this.genPoly=void 0,this.degree=e,this.degree&&this.initialize(this.degree)}return t.prototype.initialize=function(i){this.degree=i,this.genPoly=n.generateECPolynomial(this.degree)},t.prototype.encode=function(i){if(!this.genPoly)throw new Error("Encoder not initialized");const s=new Uint8Array(i.length+this.degree);s.set(i);const r=n.mod(s,this.genPoly),o=this.degree-r.length;if(o>0){const a=new Uint8Array(this.degree);return a.set(r,o),a}return r},Ch=t,Ch}var Ph={},Rh={},Lh={},wm;function K2(){return wm||(wm=1,Lh.isValid=function(t){return!isNaN(t)&&t>=1&&t<=40}),Lh}var pi={},bm;function Z2(){if(bm)return pi;bm=1;const n="[0-9]+",t="[A-Z $%*+\\-./:]+";let e="(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";e=e.replace(/u/g,"\\u");const i="(?:(?![A-Z0-9 $%*+\\-./:]|"+e+`)(?:.|[\r
]))+`;pi.KANJI=new RegExp(e,"g"),pi.BYTE_KANJI=new RegExp("[^A-Z0-9 $%*+\\-./:]+","g"),pi.BYTE=new RegExp(i,"g"),pi.NUMERIC=new RegExp(n,"g"),pi.ALPHANUMERIC=new RegExp(t,"g");const s=new RegExp("^"+e+"$"),r=new RegExp("^"+n+"$"),o=new RegExp("^[A-Z0-9 $%*+\\-./:]+$");return pi.testKanji=function(l){return s.test(l)},pi.testNumeric=function(l){return r.test(l)},pi.testAlphanumeric=function(l){return o.test(l)},pi}var Em;function rr(){return Em||(Em=1,(function(n){const t=K2(),e=Z2();n.NUMERIC={id:"Numeric",bit:1,ccBits:[10,12,14]},n.ALPHANUMERIC={id:"Alphanumeric",bit:2,ccBits:[9,11,13]},n.BYTE={id:"Byte",bit:4,ccBits:[8,16,16]},n.KANJI={id:"Kanji",bit:8,ccBits:[8,10,12]},n.MIXED={bit:-1},n.getCharCountIndicator=function(r,o){if(!r.ccBits)throw new Error("Invalid mode: "+r);if(!t.isValid(o))throw new Error("Invalid version: "+o);return o>=1&&o<10?r.ccBits[0]:o<27?r.ccBits[1]:r.ccBits[2]},n.getBestModeForData=function(r){return e.testNumeric(r)?n.NUMERIC:e.testAlphanumeric(r)?n.ALPHANUMERIC:e.testKanji(r)?n.KANJI:n.BYTE},n.toString=function(r){if(r&&r.id)return r.id;throw new Error("Invalid mode")},n.isValid=function(r){return r&&r.bit&&r.ccBits};function i(s){if(typeof s!="string")throw new Error("Param is not a string");switch(s.toLowerCase()){case"numeric":return n.NUMERIC;case"alphanumeric":return n.ALPHANUMERIC;case"kanji":return n.KANJI;case"byte":return n.BYTE;default:throw new Error("Unknown mode: "+s)}}n.from=function(r,o){if(n.isValid(r))return r;try{return i(r)}catch{return o}}})(Rh)),Rh}var Tm;function x4(){return Tm||(Tm=1,(function(n){const t=sr(),e=$2(),i=Af(),s=rr(),r=K2(),o=7973,a=t.getBCHDigit(o);function l(u,f,p){for(let g=1;g<=40;g++)if(f<=n.getCapacity(g,p,u))return g}function c(u,f){return s.getCharCountIndicator(u,f)+4}function h(u,f){let p=0;return u.forEach(function(g){const _=c(g.mode,f);p+=_+g.getBitsLength()}),p}function d(u,f){for(let p=1;p<=40;p++)if(h(u,p)<=n.getCapacity(p,f,s.MIXED))return p}n.from=function(f,p){return r.isValid(f)?parseInt(f,10):p},n.getCapacity=function(f,p,g){if(!r.isValid(f))throw new Error("Invalid QR Code version");typeof g>"u"&&(g=s.BYTE);const _=t.getSymbolTotalCodewords(f),m=e.getTotalCodewordsCount(f,p),w=(_-m)*8;if(g===s.MIXED)return w;const x=w-c(g,f);switch(g){case s.NUMERIC:return Math.floor(x/10*3);case s.ALPHANUMERIC:return Math.floor(x/11*2);case s.KANJI:return Math.floor(x/13);case s.BYTE:default:return Math.floor(x/8)}},n.getBestVersionForData=function(f,p){let g;const _=i.from(p,i.M);if(Array.isArray(f)){if(f.length>1)return d(f,_);if(f.length===0)return 1;g=f[0]}else g=f;return l(g.mode,g.getLength(),_)},n.getEncodedBits=function(f){if(!r.isValid(f)||f<7)throw new Error("Invalid QR Code version");let p=f<<12;for(;t.getBCHDigit(p)-a>=0;)p^=o<<t.getBCHDigit(p)-a;return f<<12|p}})(Ph)),Ph}var Ih={},Am;function S4(){if(Am)return Ih;Am=1;const n=sr(),t=1335,e=21522,i=n.getBCHDigit(t);return Ih.getEncodedBits=function(r,o){const a=r.bit<<3|o;let l=a<<10;for(;n.getBCHDigit(l)-i>=0;)l^=t<<n.getBCHDigit(l)-i;return(a<<10|l)^e},Ih}var Dh={},Uh,Cm;function M4(){if(Cm)return Uh;Cm=1;const n=rr();function t(e){this.mode=n.NUMERIC,this.data=e.toString()}return t.getBitsLength=function(i){return 10*Math.floor(i/3)+(i%3?i%3*3+1:0)},t.prototype.getLength=function(){return this.data.length},t.prototype.getBitsLength=function(){return t.getBitsLength(this.data.length)},t.prototype.write=function(i){let s,r,o;for(s=0;s+3<=this.data.length;s+=3)r=this.data.substr(s,3),o=parseInt(r,10),i.put(o,10);const a=this.data.length-s;a>0&&(r=this.data.substr(s),o=parseInt(r,10),i.put(o,a*3+1))},Uh=t,Uh}var kh,Pm;function w4(){if(Pm)return kh;Pm=1;const n=rr(),t=["0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"," ","$","%","*","+","-",".","/",":"];function e(i){this.mode=n.ALPHANUMERIC,this.data=i}return e.getBitsLength=function(s){return 11*Math.floor(s/2)+6*(s%2)},e.prototype.getLength=function(){return this.data.length},e.prototype.getBitsLength=function(){return e.getBitsLength(this.data.length)},e.prototype.write=function(s){let r;for(r=0;r+2<=this.data.length;r+=2){let o=t.indexOf(this.data[r])*45;o+=t.indexOf(this.data[r+1]),s.put(o,11)}this.data.length%2&&s.put(t.indexOf(this.data[r]),6)},kh=e,kh}var Fh,Rm;function b4(){if(Rm)return Fh;Rm=1;const n=rr();function t(e){this.mode=n.BYTE,typeof e=="string"?this.data=new TextEncoder().encode(e):this.data=new Uint8Array(e)}return t.getBitsLength=function(i){return i*8},t.prototype.getLength=function(){return this.data.length},t.prototype.getBitsLength=function(){return t.getBitsLength(this.data.length)},t.prototype.write=function(e){for(let i=0,s=this.data.length;i<s;i++)e.put(this.data[i],8)},Fh=t,Fh}var Bh,Lm;function E4(){if(Lm)return Bh;Lm=1;const n=rr(),t=sr();function e(i){this.mode=n.KANJI,this.data=i}return e.getBitsLength=function(s){return s*13},e.prototype.getLength=function(){return this.data.length},e.prototype.getBitsLength=function(){return e.getBitsLength(this.data.length)},e.prototype.write=function(i){let s;for(s=0;s<this.data.length;s++){let r=t.toSJIS(this.data[s]);if(r>=33088&&r<=40956)r-=33088;else if(r>=57408&&r<=60351)r-=49472;else throw new Error("Invalid SJIS character: "+this.data[s]+`
Make sure your charset is UTF-8`);r=(r>>>8&255)*192+(r&255),i.put(r,13)}},Bh=e,Bh}var Nh={exports:{}},Im;function T4(){return Im||(Im=1,(function(n){var t={single_source_shortest_paths:function(e,i,s){var r={},o={};o[i]=0;var a=t.PriorityQueue.make();a.push(i,0);for(var l,c,h,d,u,f,p,g,_;!a.empty();){l=a.pop(),c=l.value,d=l.cost,u=e[c]||{};for(h in u)u.hasOwnProperty(h)&&(f=u[h],p=d+f,g=o[h],_=typeof o[h]>"u",(_||g>p)&&(o[h]=p,a.push(h,p),r[h]=c))}if(typeof s<"u"&&typeof o[s]>"u"){var m=["Could not find a path from ",i," to ",s,"."].join("");throw new Error(m)}return r},extract_shortest_path_from_predecessor_list:function(e,i){for(var s=[],r=i;r;)s.push(r),e[r],r=e[r];return s.reverse(),s},find_path:function(e,i,s){var r=t.single_source_shortest_paths(e,i,s);return t.extract_shortest_path_from_predecessor_list(r,s)},PriorityQueue:{make:function(e){var i=t.PriorityQueue,s={},r;e=e||{};for(r in i)i.hasOwnProperty(r)&&(s[r]=i[r]);return s.queue=[],s.sorter=e.sorter||i.default_sorter,s},default_sorter:function(e,i){return e.cost-i.cost},push:function(e,i){var s={value:e,cost:i};this.queue.push(s),this.queue.sort(this.sorter)},pop:function(){return this.queue.shift()},empty:function(){return this.queue.length===0}}};n.exports=t})(Nh)),Nh.exports}var Dm;function A4(){return Dm||(Dm=1,(function(n){const t=rr(),e=M4(),i=w4(),s=b4(),r=E4(),o=Z2(),a=sr(),l=T4();function c(m){return unescape(encodeURIComponent(m)).length}function h(m,w,x){const y=[];let T;for(;(T=m.exec(x))!==null;)y.push({data:T[0],index:T.index,mode:w,length:T[0].length});return y}function d(m){const w=h(o.NUMERIC,t.NUMERIC,m),x=h(o.ALPHANUMERIC,t.ALPHANUMERIC,m);let y,T;return a.isKanjiModeEnabled()?(y=h(o.BYTE,t.BYTE,m),T=h(o.KANJI,t.KANJI,m)):(y=h(o.BYTE_KANJI,t.BYTE,m),T=[]),w.concat(x,y,T).sort(function(b,E){return b.index-E.index}).map(function(b){return{data:b.data,mode:b.mode,length:b.length}})}function u(m,w){switch(w){case t.NUMERIC:return e.getBitsLength(m);case t.ALPHANUMERIC:return i.getBitsLength(m);case t.KANJI:return r.getBitsLength(m);case t.BYTE:return s.getBitsLength(m)}}function f(m){return m.reduce(function(w,x){const y=w.length-1>=0?w[w.length-1]:null;return y&&y.mode===x.mode?(w[w.length-1].data+=x.data,w):(w.push(x),w)},[])}function p(m){const w=[];for(let x=0;x<m.length;x++){const y=m[x];switch(y.mode){case t.NUMERIC:w.push([y,{data:y.data,mode:t.ALPHANUMERIC,length:y.length},{data:y.data,mode:t.BYTE,length:y.length}]);break;case t.ALPHANUMERIC:w.push([y,{data:y.data,mode:t.BYTE,length:y.length}]);break;case t.KANJI:w.push([y,{data:y.data,mode:t.BYTE,length:c(y.data)}]);break;case t.BYTE:w.push([{data:y.data,mode:t.BYTE,length:c(y.data)}])}}return w}function g(m,w){const x={},y={start:{}};let T=["start"];for(let v=0;v<m.length;v++){const b=m[v],E=[];for(let M=0;M<b.length;M++){const S=b[M],C=""+v+M;E.push(C),x[C]={node:S,lastCount:0},y[C]={};for(let D=0;D<T.length;D++){const I=T[D];x[I]&&x[I].node.mode===S.mode?(y[I][C]=u(x[I].lastCount+S.length,S.mode)-u(x[I].lastCount,S.mode),x[I].lastCount+=S.length):(x[I]&&(x[I].lastCount=S.length),y[I][C]=u(S.length,S.mode)+4+t.getCharCountIndicator(S.mode,w))}}T=E}for(let v=0;v<T.length;v++)y[T[v]].end=0;return{map:y,table:x}}function _(m,w){let x;const y=t.getBestModeForData(m);if(x=t.from(w,y),x!==t.BYTE&&x.bit<y.bit)throw new Error('"'+m+'" cannot be encoded with mode '+t.toString(x)+`.
 Suggested mode is: `+t.toString(y));switch(x===t.KANJI&&!a.isKanjiModeEnabled()&&(x=t.BYTE),x){case t.NUMERIC:return new e(m);case t.ALPHANUMERIC:return new i(m);case t.KANJI:return new r(m);case t.BYTE:return new s(m)}}n.fromArray=function(w){return w.reduce(function(x,y){return typeof y=="string"?x.push(_(y,null)):y.data&&x.push(_(y.data,y.mode)),x},[])},n.fromString=function(w,x){const y=d(w,a.isKanjiModeEnabled()),T=p(y),v=g(T,x),b=l.find_path(v.map,"start","end"),E=[];for(let M=1;M<b.length-1;M++)E.push(v.table[b[M]].node);return n.fromArray(f(E))},n.rawSplit=function(w){return n.fromArray(d(w,a.isKanjiModeEnabled()))}})(Dh)),Dh}var Um;function C4(){if(Um)return xh;Um=1;const n=sr(),t=Af(),e=d4(),i=f4(),s=p4(),r=m4(),o=g4(),a=$2(),l=y4(),c=x4(),h=S4(),d=rr(),u=A4();function f(v,b){const E=v.size,M=r.getPositions(b);for(let S=0;S<M.length;S++){const C=M[S][0],D=M[S][1];for(let I=-1;I<=7;I++)if(!(C+I<=-1||E<=C+I))for(let k=-1;k<=7;k++)D+k<=-1||E<=D+k||(I>=0&&I<=6&&(k===0||k===6)||k>=0&&k<=6&&(I===0||I===6)||I>=2&&I<=4&&k>=2&&k<=4?v.set(C+I,D+k,!0,!0):v.set(C+I,D+k,!1,!0))}}function p(v){const b=v.size;for(let E=8;E<b-8;E++){const M=E%2===0;v.set(E,6,M,!0),v.set(6,E,M,!0)}}function g(v,b){const E=s.getPositions(b);for(let M=0;M<E.length;M++){const S=E[M][0],C=E[M][1];for(let D=-2;D<=2;D++)for(let I=-2;I<=2;I++)D===-2||D===2||I===-2||I===2||D===0&&I===0?v.set(S+D,C+I,!0,!0):v.set(S+D,C+I,!1,!0)}}function _(v,b){const E=v.size,M=c.getEncodedBits(b);let S,C,D;for(let I=0;I<18;I++)S=Math.floor(I/3),C=I%3+E-8-3,D=(M>>I&1)===1,v.set(S,C,D,!0),v.set(C,S,D,!0)}function m(v,b,E){const M=v.size,S=h.getEncodedBits(b,E);let C,D;for(C=0;C<15;C++)D=(S>>C&1)===1,C<6?v.set(C,8,D,!0):C<8?v.set(C+1,8,D,!0):v.set(M-15+C,8,D,!0),C<8?v.set(8,M-C-1,D,!0):C<9?v.set(8,15-C-1+1,D,!0):v.set(8,15-C-1,D,!0);v.set(M-8,8,1,!0)}function w(v,b){const E=v.size;let M=-1,S=E-1,C=7,D=0;for(let I=E-1;I>0;I-=2)for(I===6&&I--;;){for(let k=0;k<2;k++)if(!v.isReserved(S,I-k)){let z=!1;D<b.length&&(z=(b[D]>>>C&1)===1),v.set(S,I-k,z),C--,C===-1&&(D++,C=7)}if(S+=M,S<0||E<=S){S-=M,M=-M;break}}}function x(v,b,E){const M=new e;E.forEach(function(k){M.put(k.mode.bit,4),M.put(k.getLength(),d.getCharCountIndicator(k.mode,v)),k.write(M)});const S=n.getSymbolTotalCodewords(v),C=a.getTotalCodewordsCount(v,b),D=(S-C)*8;for(M.getLengthInBits()+4<=D&&M.put(0,4);M.getLengthInBits()%8!==0;)M.putBit(0);const I=(D-M.getLengthInBits())/8;for(let k=0;k<I;k++)M.put(k%2?17:236,8);return y(M,v,b)}function y(v,b,E){const M=n.getSymbolTotalCodewords(b),S=a.getTotalCodewordsCount(b,E),C=M-S,D=a.getBlocksCount(b,E),I=M%D,k=D-I,z=Math.floor(M/D),O=Math.floor(C/D),Y=O+1,G=z-O,it=new l(G);let rt=0;const Z=new Array(D),ct=new Array(D);let Dt=0;const X=new Uint8Array(v.buffer);for(let Nt=0;Nt<D;Nt++){const Ft=Nt<k?O:Y;Z[Nt]=X.slice(rt,rt+Ft),ct[Nt]=it.encode(Z[Nt]),rt+=Ft,Dt=Math.max(Dt,Ft)}const j=new Uint8Array(M);let mt=0,st,xt;for(st=0;st<Dt;st++)for(xt=0;xt<D;xt++)st<Z[xt].length&&(j[mt++]=Z[xt][st]);for(st=0;st<G;st++)for(xt=0;xt<D;xt++)j[mt++]=ct[xt][st];return j}function T(v,b,E,M){let S;if(Array.isArray(v))S=u.fromArray(v);else if(typeof v=="string"){let z=b;if(!z){const O=u.rawSplit(v);z=c.getBestVersionForData(O,E)}S=u.fromString(v,z||40)}else throw new Error("Invalid data");const C=c.getBestVersionForData(S,E);if(!C)throw new Error("The amount of data is too big to be stored in a QR Code");if(!b)b=C;else if(b<C)throw new Error(`
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: `+C+`.
`);const D=x(b,E,S),I=n.getSymbolSize(b),k=new i(I);return f(k,b),p(k),g(k,b),m(k,E,0),b>=7&&_(k,b),w(k,D),isNaN(M)&&(M=o.getBestMask(k,m.bind(null,k,E))),o.applyMask(M,k),m(k,E,M),{modules:k,version:b,errorCorrectionLevel:E,maskPattern:M,segments:S}}return xh.create=function(b,E){if(typeof b>"u"||b==="")throw new Error("No input text");let M=t.M,S,C;return typeof E<"u"&&(M=t.from(E.errorCorrectionLevel,t.M),S=c.from(E.version),C=o.from(E.maskPattern),E.toSJISFunc&&n.setToSJISFunction(E.toSJISFunc)),T(b,S,M,C)},xh}var Oh={},zh={},km;function J2(){return km||(km=1,(function(n){function t(e){if(typeof e=="number"&&(e=e.toString()),typeof e!="string")throw new Error("Color should be defined as hex string");let i=e.slice().replace("#","").split("");if(i.length<3||i.length===5||i.length>8)throw new Error("Invalid hex color: "+e);(i.length===3||i.length===4)&&(i=Array.prototype.concat.apply([],i.map(function(r){return[r,r]}))),i.length===6&&i.push("F","F");const s=parseInt(i.join(""),16);return{r:s>>24&255,g:s>>16&255,b:s>>8&255,a:s&255,hex:"#"+i.slice(0,6).join("")}}n.getOptions=function(i){i||(i={}),i.color||(i.color={});const s=typeof i.margin>"u"||i.margin===null||i.margin<0?4:i.margin,r=i.width&&i.width>=21?i.width:void 0,o=i.scale||4;return{width:r,scale:r?4:o,margin:s,color:{dark:t(i.color.dark||"#000000ff"),light:t(i.color.light||"#ffffffff")},type:i.type,rendererOpts:i.rendererOpts||{}}},n.getScale=function(i,s){return s.width&&s.width>=i+s.margin*2?s.width/(i+s.margin*2):s.scale},n.getImageWidth=function(i,s){const r=n.getScale(i,s);return Math.floor((i+s.margin*2)*r)},n.qrToImageData=function(i,s,r){const o=s.modules.size,a=s.modules.data,l=n.getScale(o,r),c=Math.floor((o+r.margin*2)*l),h=r.margin*l,d=[r.color.light,r.color.dark];for(let u=0;u<c;u++)for(let f=0;f<c;f++){let p=(u*c+f)*4,g=r.color.light;if(u>=h&&f>=h&&u<c-h&&f<c-h){const _=Math.floor((u-h)/l),m=Math.floor((f-h)/l);g=d[a[_*o+m]?1:0]}i[p++]=g.r,i[p++]=g.g,i[p++]=g.b,i[p]=g.a}}})(zh)),zh}var Fm;function P4(){return Fm||(Fm=1,(function(n){const t=J2();function e(s,r,o){s.clearRect(0,0,r.width,r.height),r.style||(r.style={}),r.height=o,r.width=o,r.style.height=o+"px",r.style.width=o+"px"}function i(){try{return document.createElement("canvas")}catch{throw new Error("You need to specify a canvas element")}}n.render=function(r,o,a){let l=a,c=o;typeof l>"u"&&(!o||!o.getContext)&&(l=o,o=void 0),o||(c=i()),l=t.getOptions(l);const h=t.getImageWidth(r.modules.size,l),d=c.getContext("2d"),u=d.createImageData(h,h);return t.qrToImageData(u.data,r,l),e(d,c,h),d.putImageData(u,0,0),c},n.renderToDataURL=function(r,o,a){let l=a;typeof l>"u"&&(!o||!o.getContext)&&(l=o,o=void 0),l||(l={});const c=n.render(r,o,l),h=l.type||"image/png",d=l.rendererOpts||{};return c.toDataURL(h,d.quality)}})(Oh)),Oh}var Hh={},Bm;function R4(){if(Bm)return Hh;Bm=1;const n=J2();function t(s,r){const o=s.a/255,a=r+'="'+s.hex+'"';return o<1?a+" "+r+'-opacity="'+o.toFixed(2).slice(1)+'"':a}function e(s,r,o){let a=s+r;return typeof o<"u"&&(a+=" "+o),a}function i(s,r,o){let a="",l=0,c=!1,h=0;for(let d=0;d<s.length;d++){const u=Math.floor(d%r),f=Math.floor(d/r);!u&&!c&&(c=!0),s[d]?(h++,d>0&&u>0&&s[d-1]||(a+=c?e("M",u+o,.5+f+o):e("m",l,0),l=0,c=!1),u+1<r&&s[d+1]||(a+=e("h",h),h=0)):l++}return a}return Hh.render=function(r,o,a){const l=n.getOptions(o),c=r.modules.size,h=r.modules.data,d=c+l.margin*2,u=l.color.light.a?"<path "+t(l.color.light,"fill")+' d="M0 0h'+d+"v"+d+'H0z"/>':"",f="<path "+t(l.color.dark,"stroke")+' d="'+i(h,c,l.margin)+'"/>',p='viewBox="0 0 '+d+" "+d+'"',_='<svg xmlns="http://www.w3.org/2000/svg" '+(l.width?'width="'+l.width+'" height="'+l.width+'" ':"")+p+' shape-rendering="crispEdges">'+u+f+`</svg>
`;return typeof a=="function"&&a(null,_),_},Hh}var Nm;function L4(){if(Nm)return Pr;Nm=1;const n=u4(),t=C4(),e=P4(),i=R4();function s(r,o,a,l,c){const h=[].slice.call(arguments,1),d=h.length,u=typeof h[d-1]=="function";if(!u&&!n())throw new Error("Callback required as last argument");if(u){if(d<2)throw new Error("Too few arguments provided");d===2?(c=a,a=o,o=l=void 0):d===3&&(o.getContext&&typeof c>"u"?(c=l,l=void 0):(c=l,l=a,a=o,o=void 0))}else{if(d<1)throw new Error("Too few arguments provided");return d===1?(a=o,o=l=void 0):d===2&&!o.getContext&&(l=a,a=o,o=void 0),new Promise(function(f,p){try{const g=t.create(a,l);f(r(g,o,l))}catch(g){p(g)}})}try{const f=t.create(a,l);c(null,r(f,o,l))}catch(f){c(f)}}return Pr.create=t.create,Pr.toCanvas=s.bind(null,e.render),Pr.toDataURL=s.bind(null,e.renderToDataURL),Pr.toString=s.bind(null,function(r,o,a){return i.render(r,a)}),Pr}var I4=L4();const D4=h4(I4);function Bo(n,t,e,i,s,r){const o=Math.min(r,i/2,s/2);n.beginPath(),n.moveTo(t+o,e),n.arcTo(t+i,e,t+i,e+s,o),n.arcTo(t+i,e+s,t,e+s,o),n.arcTo(t,e+s,t,e,o),n.arcTo(t,e,t+i,e,o),n.closePath()}function U4(n,t=1,e=1){const i=Math.min(255,Math.round(((n==null?void 0:n[0])??.03)*255*t)),s=Math.min(255,Math.round(((n==null?void 0:n[1])??.02)*255*t)),r=Math.min(255,Math.round(((n==null?void 0:n[2])??.04)*255*t));return`rgba(${i}, ${s}, ${r}, ${e})`}async function k4({treeCanvas:n,greeting:t="Merry Christmas",blessing:e={to:"",lines:[]},sharerName:i="",themeId:s="classicEmerald",photoCount:r=0,shareUrl:o}){var M;if(!o)throw new Error("缺少分享链接，无法生成海报二维码");(M=document.fonts)!=null&&M.ready&&await Promise.race([document.fonts.ready,new Promise(S=>setTimeout(S,2e3))]).catch(()=>{});const a=Gs[s]||Gs.classicEmerald,l=a.accent||"#f9dda0",c=a.textColor||"#f7e4f0",h=String(i||"").trim(),d=String(t||"").trim()||"Merry Christmas",u=1080,f=1440,p=document.createElement("canvas");p.width=u,p.height=f;const g=p.getContext("2d",{colorSpace:"srgb"})||p.getContext("2d");if(!g)throw new Error("无法创建海报画布");const _=g.createLinearGradient(0,0,0,f);_.addColorStop(0,"#080510"),_.addColorStop(.5,U4(a.skyGlow,2.2,1)),_.addColorStop(1,"#05030a"),g.fillStyle=_,g.fillRect(0,0,u,f);const m=g.createRadialGradient(u*.5,520,40,u*.5,520,560);m.addColorStop(0,a.accentSoft||"rgba(249, 221, 160, 0.22)"),m.addColorStop(1,"rgba(8, 5, 14, 0)"),g.fillStyle=m,g.fillRect(0,0,u,f);for(let S=0;S<64;S++){const C=(Math.sin((S+1)*91.37)*43758.5453%1+1)%1,D=(Math.sin((S+1)*37.19)*29183.123%1+1)%1;g.fillStyle=S%3===0?l:"#fff6ee",g.globalAlpha=.16+S%5*.09,g.beginPath(),g.arc(C*u,D*f,1+S%3*.8,0,Math.PI*2),g.fill()}g.globalAlpha=1,g.strokeStyle=l,g.globalAlpha=.42,g.lineWidth=2,Bo(g,28,28,u-56,f-56,28),g.stroke(),g.globalAlpha=.18,g.lineWidth=1,Bo(g,38,38,u-76,f-76,22),g.stroke(),g.globalAlpha=1;const w=68,x=68,y=u-136,T=960;if(g.save(),Bo(g,w,x,y,T,28),g.clip(),g.fillStyle="#07050c",g.fillRect(w,x,y,T),n&&n.width&&n.height){const S=Math.max(y/n.width,T/n.height),C=n.width*S,D=n.height*S;g.drawImage(n,w+(y-C)/2,x+(T-D)/2,C,D)}const v=g.createLinearGradient(0,x,0,x+250);v.addColorStop(0,"rgba(6, 4, 12, 0.78)"),v.addColorStop(1,"rgba(6, 4, 12, 0)"),g.fillStyle=v,g.fillRect(w,x,y,250),g.restore(),g.strokeStyle="rgba(255, 232, 204, 0.28)",g.lineWidth=2,Bo(g,w,x,y,T,28),g.stroke(),g.textAlign="center",g.fillStyle=l,g.font='600 21px system-ui, "PingFang SC", "Microsoft YaHei", sans-serif',g.fillText("✦  GALAXY CHRISTMAS TREE  ✦",u/2,x+44),g.save(),g.shadowColor=l,g.shadowBlur=22,g.fillStyle=c,g.font='italic 64px Georgia, "Times New Roman", "PingFang SC", serif',g.fillText(d,u/2,x+112,y-96),g.restore();const b=String((e==null?void 0:e.to)||"").trim();b&&(g.save(),g.shadowColor=l,g.shadowBlur=12,g.fillStyle="rgba(255, 246, 238, 0.94)",g.font='italic 40px Georgia, "STKaiti", "KaiTi", serif',g.fillText(b,u/2,x+172,y-120),g.restore());const E=document.createElement("canvas");return await D4.toCanvas(E,o,{width:244,margin:0,errorCorrectionLevel:"M",color:{dark:"#100c18",light:"#ffffff"}}),g.fillStyle="#ffffff",Bo(g,68,1072,284,284,20),g.fill(),g.drawImage(E,88,1092,244,244),g.textAlign="left",g.fillStyle=l,g.font='bold 42px system-ui, "PingFang SC", "Microsoft YaHei", sans-serif',g.fillText("微信扫码",396,1152),g.fillStyle="#fff6ee",g.font='600 32px system-ui, "PingFang SC", "Microsoft YaHei", sans-serif',g.fillText(h?`查收「${h}」的圣诞树`:"点亮专属星河圣诞树",396,1218,u-456),g.fillStyle="rgba(246, 232, 218, 0.78)",g.font='24px system-ui, "PingFang SC", "Microsoft YaHei", sans-serif',g.fillText(r>0?"旋转赏树 · 星云看照片 · 读冬日祝福":"旋转赏树 · 赏星河粒子 · 读冬日祝福",396,1276,u-456),g.fillStyle="rgba(246, 232, 218, 0.56)",g.font='21px system-ui, "PingFang SC", "Microsoft YaHei", sans-serif',g.fillText(r>0?`${a.name} · 共 ${r} 张星河照片`:`${a.name} · 专属星河祝福`,396,1324,u-456),p}const nd="galaxy_tree_sharer_name",Q2="./images/support-alipay.jpg",F4=6e3,B4=6e3;function Xt(n,t,e){const i=document.createElement(n);return t&&(i.textContent=t),e&&(i.className=e),i}function t_(){const n=Xt("section","","tree-share-notice"),t=Xt("p");t.append("该网站使用者已超 ",Xt("strong","3000 人以上","tree-share-notice-accent"),"。如果这份作品给您带来了温暖，制作不易，你的支持是我最大的动力！");const e=Xt("p","如果这个作品给你或重要的人带去了冬日里的浪漫与快乐，欢迎稍微支持一下我的作品，感谢使用！"),i=Xt("p");i.append("您可截图用支付宝扫下面的码支付 ",Xt("strong","任意你想支付的金额（1、2、5、10 等）","tree-share-notice-accent"),"。感谢您的支持。");const s=Xt("p","分享二维码在三天及以上可能会被清除，如被清除你可再次重新上传照片。"),r=Xt("img","","tree-share-support-qr");return r.src=Q2,r.alt="支付宝赞赏二维码",r.loading="eager",r.decoding="sync",n.append(Xt("strong","作者：资源告急","tree-share-notice-title"),t,e,i,s,r),n}function N4(){const n=Xt("div","","tree-share-uploading-card"),t=Xt("div","","tree-share-uploading-head"),e=Xt("span","","tree-share-spinner");e.setAttribute("aria-hidden","true");const i=Xt("span","正在准备上传…","tree-share-uploading-progress");t.append(e,i);const s=t_(),r=Xt("section","","tree-share-notice hidden");r.append(Xt("strong","开源说明与版权声明","tree-share-notice-title"),Xt("p","欢迎大家体验和使用本开源项目！如果喜欢这个项目，欢迎点一个 Star ⭐ 支持一下！"));const o=Xt("p");o.append("想查看项目演示效果和详细使用教程，欢迎关注我的抖音号：",Xt("strong","Vvxxx1223","tree-share-notice-accent"),"，抖音里有详细使用教程。");const a=Xt("p");a.append(Xt("strong","原创声明：","tree-share-notice-accent"),"本项目代码与视觉/交互设计均为个人倾心打造。如需基于本项目进行二次创作、转载、视频展示或用于其他场景，请务必明确标注原创来源与作者信息（本 GitHub 仓库及抖音号 Vvxxx1223）；未经授权严禁抹除署名、倒卖或违规商用，侵权必究。"),r.append(o,a),n.append(t,s,r);let l=0,c=!1,h=!1,d;const u=new Promise(g=>{d=g}),f=()=>{h||(h=!0,d())};return l=setTimeout(()=>{c||(s.classList.add("hidden"),r.classList.remove("hidden"),l=setTimeout(()=>{c||f()},B4))},F4),{card:n,progress:i,minShowcaseDone:u,dispose:()=>{c=!0,clearTimeout(l),f()}}}function Rr(n,t,e="tool-btn"){const i=Xt("button",n,e);return i.type="button",i.addEventListener("click",t),i}function Om(){try{return localStorage.getItem(nd)||""}catch{return""}}function O4(n){try{n?localStorage.setItem(nd,n):localStorage.removeItem(nd)}catch{}}function e_(n=globalThis.window,t=globalThis.navigator){var i,s;const e=(t==null?void 0:t.userAgent)||"";return/Android|iPhone|iPad|iPod|Mobile|MicroMessenger/i.test(e)?!0:!!((s=(i=n==null?void 0:n.matchMedia)==null?void 0:i.call(n,"(pointer: coarse)"))!=null&&s.matches)}function z4(n,t,e){return n!=null&&n.toBlob?new Promise(i=>{n.toBlob(s=>i(s||null),t,e)}):Promise.resolve(null)}function n_(n,t=globalThis.navigator){if(!n||typeof(t==null?void 0:t.share)!="function")return!1;if(typeof t.canShare!="function")return!0;try{return!!t.canShare({files:[n]})}catch{return!1}}function H4({blob:n,file:t,filename:e,mobile:i=e_(),nav:s=globalThis.navigator,doc:r=globalThis.document,urlApi:o=globalThis.URL}){if(i){if(n_(t,s)){const c=s.share({files:[t]});return Promise.resolve(c).then(()=>({outcome:"shared",message:"已调起系统保存，请在相册中查看海报照片。"}),h=>(h==null?void 0:h.name)==="AbortError"?{outcome:"cancelled",message:"已取消系统保存，也可直接长按上方海报选择「存储到照片」。"}:{outcome:"long-press",message:"当前浏览器不支持一键存相册，请直接长按上方海报选择「存储到照片 / 保存图片」。"})}return Promise.resolve({outcome:"long-press",message:"请直接长按上方海报照片，选择「保存到相册 / 存储到照片」。"})}if(!n)return Promise.resolve({outcome:"error",message:"海报导出失败，请右键海报保存"});const a=o.createObjectURL(n),l=r.createElement("a");return l.href=a,l.download=e,r.body.append(l),l.click(),l.remove(),setTimeout(()=>o.revokeObjectURL(a),15e3),Promise.resolve({outcome:"downloaded",message:"海报已开始下载。"})}class G4{constructor(t){var e;this.getTree=t,this.dialog=document.getElementById("tree-share-dialog"),this.title=document.getElementById("tree-share-title"),this.content=document.getElementById("tree-share-content"),this.status=document.getElementById("tree-share-status"),this.closeButton=document.getElementById("tree-share-close"),this.dialog.addEventListener("cancel",i=>{this.closeButton.disabled&&i.preventDefault()}),document.getElementById("btn-tree-share").addEventListener("click",()=>this.selectPhotos()),document.getElementById("btn-tree-share-manage").addEventListener("click",()=>{this.open("管理分享"),this.manage()}),(e=document.getElementById("btn-support-qr"))==null||e.addEventListener("click",()=>{this.showSupportQr()})}open(t){this.title.textContent=t,this.content.replaceChildren(),this.status.textContent="",this.dialog.open||this.dialog.showModal()}showSupportQr(){this.open("赞赏二维码"),this.content.append(t_())}selectPhotos(){if(this.open("分享圣诞树"),typeof Image=="function"){const d=new Image;d.src=Q2}const t=this.getTree(),e=Xt("p","当前主题、祝福语和选中的照片（可选）将一起生成分享海报。拿到链接或二维码的人都能查看。","photo-modal-tip"),i=Xt("label","","blessing-field");i.append(Xt("span","分享者署名（选填，将印在海报上）"));const s=Xt("input","","blessing-input");s.type="text",s.maxLength=24,s.placeholder="例如：你的名字 / 小星",s.value=Om(),i.append(s);const r=Xt("div","","photo-grid tree-share-selection"),o=t.photos.map((d,u)=>{const f=Xt("label","","photo-thumb-card"),p=Xt("input");p.type="checkbox",p.setAttribute("aria-label","选择第 "+(u+1)+" 张照片"),p.checked=u<yn;const g=Xt("img");return g.src=d,g.alt="",g.loading="lazy",f.append(g,p),r.append(f),p}),a=Xt("div","","tree-share-form"),l=Xt("div","","photo-modal-actions"),c=Rr("上传并生成分享海报",async()=>{var m;const d=t.photos.filter((w,x)=>o[x].checked),u=s.value.trim();O4(u),c.disabled=this.closeButton.disabled=s.disabled=!0,o.forEach(w=>{w.disabled=!0});const{card:f,progress:p,minShowcaseDone:g,dispose:_}=N4();a.classList.add("hidden"),this.content.append(f),this.status.textContent="";try{const w=(m=t.captureTree)==null?void 0:m.call(t),x=await c4({...t,photos:d},{onProgress:y=>{p.textContent=y}});p.textContent="分享已就绪，即将展示海报…",await g,await this.showLink(x,{greeting:t.greeting,blessing:t.blessing,sharerName:u,themeId:t.themeId,photoCount:d.length,treeCanvas:w})}catch(w){f.remove(),a.classList.remove("hidden"),this.status.textContent=w.message}finally{_(),this.closeButton.disabled=s.disabled=!1,o.forEach(w=>{w.disabled=!1}),c.disabled=!1}},"tool-btn active"),h=()=>{const d=o.filter(u=>u.checked).length;t.photos.length?d?this.status.textContent="已选 "+d+" 张 · 每份最多 "+yn+" 张":this.status.textContent="已选 0 张照片 · 将仅分享圣诞树与冬日祝福":this.status.textContent="当前未上传照片 · 可直接分享圣诞树与冬日祝福",c.textContent=d>0?"上传并生成分享海报":"生成分享海报",c.disabled=d>yn};r.addEventListener("change",h),l.append(c),t.photos.length?a.append(e,i,r,l):a.append(e,i,l),this.content.append(a),h()}async showLink(t,e={}){var l;this.open("圣诞树分享海报");const i=Tf(t),s=Xt("p","保存海报后发送到微信，好友扫码即可观赏圣诞树与照片。","photo-modal-tip"),r=Xt("input","","blessing-input tree-share-link");r.readOnly=!0,r.value=i,r.setAttribute("aria-label","分享链接"),r.addEventListener("focus",()=>r.select());const o=Xt("div","","photo-modal-actions"),a=Xt("a","打开分享","tool-btn");a.href=i,a.target="_blank",a.rel="noopener",o.append(Rr("复制链接",async()=>{try{await navigator.clipboard.writeText(i),this.status.textContent="链接已复制"}catch{r.focus(),this.status.textContent="请手动复制选中的链接"}}),a),this.content.append(s,r,o),this.status.textContent="正在合成分享海报…";try{const c=this.getTree(),h=await k4({treeCanvas:e.treeCanvas??((l=c.captureTree)==null?void 0:l.call(c)),greeting:e.greeting??c.greeting,blessing:e.blessing??c.blessing,sharerName:e.sharerName??Om(),themeId:e.themeId??c.themeId,photoCount:e.photoCount??c.photos.length,shareUrl:i}),d=e_(),u=d?"image/jpeg":"image/png",f=d?.95:void 0,p=d?"星河圣诞树分享海报.jpg":"星河圣诞树分享海报.png",g=Xt("img","","tree-share-poster");g.src=h.toDataURL(u,f),g.alt="星河圣诞树分享海报";const _=await z4(h,u,f),m=_&&typeof File<"u"?new File([_],p,{type:u}):null,w=d&&n_(m),y=Rr(d?w?"保存到相册":"长按海报存相册":"保存海报",async()=>{var v;const T=await H4({blob:_,file:m,filename:p,mobile:d});this.status.textContent=T.message,T.outcome==="long-press"&&((v=g.scrollIntoView)==null||v.call(g,{behavior:"smooth",block:"center"}))},"tool-btn active");s.after(g),o.prepend(y),d?(s.textContent=w?"点击「保存到相册」后在系统弹窗中选择「存储图像」，或长按海报保存为照片。":"请直接长按上方海报照片，选择「保存到相册 / 存储到照片」。",this.status.textContent=w?"海报照片已生成，点击「保存到相册」或长按图片即可存入相册。":"海报照片已生成，请长按上方图片保存到相册。"):this.status.textContent="分享海报已生成，保存后发给好友扫码即可观赏。"}catch{this.status.textContent="海报生成失败，仍可复制下方链接分享。"}}async manage(){const t=j2();if(!t){this.status.textContent="此浏览器还没有可管理的分享。";return}this.status.textContent="正在读取分享记录…",this.closeButton.disabled=!0;try{const e=await ql({action:"list",...t}),i=Xt("div","","tree-share-history"),s=Xt("div","","photo-modal-actions"),r=async(o,a)=>{[...i.querySelectorAll("button"),...s.querySelectorAll("button")].forEach(l=>{l.disabled=!0}),this.closeButton.disabled=!0;try{await ql({action:o,...t,shareId:a}),await this.manage()}catch(l){this.status.textContent=l.message,[...i.querySelectorAll("button"),...s.querySelectorAll("button")].forEach(c=>{c.disabled=!1})}finally{this.closeButton.disabled=!1}};for(const o of e.shares){const a=Xt("section","","tree-share-history-row"),l=Xt("div","","photo-modal-actions"),c=o.kind==="published";a.append(Xt("strong",o.greeting),Xt("p",(c?"已发布":"上传草稿")+" · "+o.photoCount+" 张 · "+new Date(o.updatedAt).toLocaleString(),"photo-modal-tip")),c&&l.append(Rr("查看海报",()=>this.showLink(o.shareId,{greeting:o.greeting,themeId:o.themeId,photoCount:o.photoCount}))),l.append(Rr(c?"撤销分享":"删除草稿",()=>r("revoke",o.shareId))),a.append(l),i.append(a)}e.cleanupPending&&s.append(Rr("重试清理",()=>r("retry-cleanup"))),this.content.replaceChildren(i,s),this.status.textContent=e.shares.length?"":"此浏览器没有可管理的分享。"}catch(e){this.status.textContent=e.message}finally{this.closeButton.disabled=!1}}}const Cf=1.7,id=4,V4=2.36,zm="#ffd082",W4="#fff7e2",oo=n=>Math.max(0,Math.min(1,n)),X4=n=>1-(1-oo(n))**3,Hm=(n,t)=>Array.from((n||"").trim().replace(/\s+/g," ")).slice(0,t).join("");function No(n){const t=document.createElement("canvas");t.width=t.height=48;const e=t.getContext("2d"),i=e.createRadialGradient(24,24,0,24,24,24);return i.addColorStop(0,"#fff"),i.addColorStop(.1,W4),i.addColorStop(.23,n),i.addColorStop(.43,n+"38"),i.addColorStop(1,n+"00"),e.fillStyle=i,e.fillRect(0,0,48,48),t}function ta(n,t,e,i,s){n.drawImage(t,e-s,i-s,s*2,s*2)}const sd=n=>"400 "+n+'px "Long Cang", "STKaiti", "Kaiti SC", "KaiTi", "Songti SC", "Noto Serif SC", Georgia, serif';function q4(n,t,e,i){if(i(n)<=t*1.18)return[n];const s=Array.from(n);let r=[n],o=1/0;for(let a=1;a<s.length;a++){const l=s.slice(0,a).join("").trim(),c=s.slice(a).join("").trim();if(!l||!c)continue;const h=/^[，、。！？；：,.!?;:]/.test(c)||/[a-z0-9]$/i.test(s[a-1])&&/^[a-z0-9]/i.test(s[a]),d=Math.max(i(l),i(c))+(h?e*1.35:0);d<o&&(o=d,r=[l,c])}return r}function Y4(n,t,e,i,s){const r=i*1.18,o=r*e.length;n.width=Math.ceil(s+16),n.height=Math.ceil(o+i*.36+16),t.font=sd(i),t.textAlign="center",t.textBaseline="middle",t.lineWidth=Math.max(.65,i*.009),t.lineJoin="round",e.forEach((h,d)=>{const u=n.height/2+(d-(e.length-1)/2)*r;t.fillText(h,n.width/2,u),t.strokeText(h,n.width/2,u)});const a=t.getImageData(0,0,n.width,n.height).data,l=[],c=Math.max(1,Math.sqrt(n.width*n.height/36e3));for(let h=0;h<n.height;h+=c)for(let d=0;d<n.width;d+=c)a[(Math.floor(h)*n.width+Math.floor(d))*4+3]>120&&l.push([d-n.width/2+(Math.random()-.5)*c,h-n.height/2+(Math.random()-.5)*c,Math.random()]);return{points:l,height:o}}function j4(n,t,e,i){const s=document.createElement("canvas"),r=s.getContext("2d",{willReadFrequently:!0}),o=x=>r.measureText(x).width,a=Math.min(e*(e>=820?.076:.125),i*.132,118),l=e*.86;r.font=sd(a);const c=[n,t].filter(Boolean).map(x=>q4(x,l,a,o)),h=Math.max(...c.flat().map(o)),d=c.reduce((x,y)=>x+y.length,0),u=Math.min(a,a*l/h,i*.65/(1.18*d+.3));r.font=sd(u);const f=c.map(x=>Math.max(...x.map(o))),p=c.map((x,y)=>Y4(s,r,x,u,f[y])),g=p.length>1?u*.3:0,_=d*u*1.18+g;let w=i*.49-_/2;for(const x of p)x.y=w+x.height/2,w+=x.height+g;return p}function ds(n,t,e,i,s,r,o=104){const a=Math.round(o*.52),l=Array.from({length:o+a},(c,h)=>{const d=h>=o,u=d?a:o,f=(h%o+Math.random())*(2*Math.PI/u),p=Math.random(),g=d?.27+p*.44:.75+p*.35;return{vx:Math.cos(f)*g,vy:Math.sin(f)*g,life:.8+Math.random()*(Cf-.8),size:d?2.5+p*2.5:4+p*3.5,seed:p,core:d}});return{x:n,y:t,start:e,color:i,sprite:s,scale:r,sparks:l}}function $4(n,t){const e=["left","left","right","left","right","right","right","left","right","left"];return e.slice(0,t?8:e.length).map((i,s)=>{const r=s*29%53/53,o=s*19%47/47,a=t?.24+.1*r:.18+.16*r,l=i==="left"?a:1-a,c=.19+.37*o,h=.48+.5*s,[d,u]=n[(s*3+Math.floor(s/4))%n.length],f=(t?.72:.86)+.31*o;return ds(l,c,h,d,u,f,t?42:62)})}const K4=(n,t,e)=>Math.min(t*.46,e*.34,325)*n.scale,Gm=(n,t)=>(1-Math.exp(-Math.max(0,t)*3.1))*n;function Z4(n,t,e,i,s,r,o){const a=X4(1+t/.56),l=Math.min(s*.38,285),c=i+(1-a)*l;n.strokeStyle=r,n.lineWidth=1.35,n.globalAlpha=.8*a,n.beginPath(),n.moveTo(e-11*(1-a),c),n.lineTo(e-14*(1-a),c+20*a),n.stroke();for(let h=4;h>=0;h--)n.globalAlpha=(1-h*.18)*a,ta(n,o,e-11*(1-a),c+h*5,7-h*.8)}function Vm(n,t,e,i,s,r=K4(t,i,s)){const o=e-t.start;if(o<-.56||o>=Cf)return;const a=t.x*i,l=t.y*s;if(n.strokeStyle=t.color,n.lineWidth=1.35,o<0){Z4(n,o,a,l,s,t.color,t.sprite);return}const c=Gm(r,o),h=Gm(r,o-.11),d=o*o*44,u=1-oo(o/.21);u>0&&(n.globalAlpha=u*.9,ta(n,t.sprite,a,l,20+42*(1-u)));for(const f of t.sparks){if(o>=f.life)continue;const p=a+f.vx*c,g=l+f.vy*c+d,_=oo((f.life-o)/.53)*(.74+.26*Math.cos(f.seed*32+o*24));n.globalAlpha=_*.53,n.beginPath(),n.moveTo(a+f.vx*h,l+f.vy*h+d-o*9),n.lineTo(p,g),n.stroke(),n.globalAlpha=_,ta(n,t.sprite,p,g,f.size),f.core&&f.seed>.65&&o>.27&&(n.globalAlpha=_*.7,ta(n,t.sprite,p+f.vx*8,g+9+o*10,2.8))}}function J4(n,t,e,i,s,r,o,a){const l=r?0:oo((i-id+1.05)/1.05),c=r?0:Math.exp(-i*5),h=1-.16*c,d=(t[0].y-t[0].height/2+t.at(-1).y+t.at(-1).height/2)/2;n.fillStyle=o.textColor;for(const u of t)for(const[f,p,g]of u.points){const _=g*Math.PI*2,m=e/2+f*h+Math.cos(_)*l*38,w=d+(u.y+p-d)*h+(16+Math.sin(_)*31)*l,x=.9+g*.8,y=r?.94:.72+.27*Math.cos(i*5+g*31);n.globalAlpha=Math.min(1,s*y*(1+.26*c)),n.fillRect(m-x*.5,w-x*.5,x,x),g>.93&&ta(n,a,m,w,3.8+c*2)}}function Wm(n,t,e,i){const s=t-n.start;if(s<-.56||s>=Cf)return;const r=Math.max(-.75,Math.min(.75,(n.x-.5)*1.5));n.launched||(n.launched=!0,i("launch",{pan:r,big:e})),s>=0&&!n.bursted&&(n.bursted=!0,i("burst",{pan:r,big:e}))}class Q4{constructor(t,e,i=()=>{}){this.canvas=t,this.getTheme=e,this.onSound=i,this.frame=0}cancel(){cancelAnimationFrame(this.frame),this.frame=0,this.canvas.hidden=!0}play(t,e,{standalone:i=!1}={}){this.cancel();const s=this.canvas.getContext("2d");if(!s){e();return}const r=Hm(t.sender,16),o=Hm(t.fireworkText,24)||"圣诞快乐";this.canvas.setAttribute("aria-label",[r,o].filter(Boolean).join(" · ")),this.canvas.hidden=!1;const a=window.matchMedia("(prefers-reduced-motion: reduce)").matches,l=No("#ffb54b"),c=No("#ff826f"),h=No("#a2bbff"),d=No("#e9a9ff"),u=a?[]:i?$4([["#ffc877",l],["#ffad92",c],["#b9caff",h],["#f2bdff",d]],(this.canvas.clientWidth||window.innerWidth)<=820):[ds(.17,.25,.54,"#ffc877",l,1.03),ds(.8,.21,.72,"#b9caff",h,.94),ds(.31,.4,.94,"#ffad92",c,.85),ds(.71,.43,1.14,zm,l,1.06),ds(.105,.51,1.47,"#b9caff",h,.69),ds(.89,.55,1.67,"#f2bdff",d,.81)],f=a?null:ds(.5,.49,i?u.at(-1).start+.95:V4,zm,l,1,304),p=f?f.start+.3:0;let g=0,_=0,m,w,x,y,T=0,v=!1;const b=E=>{if(w!==void 0&&(T+=Math.min(.12,(E-w)/1e3)),w=E,T>=p+id){this.cancel(),e();return}const M=this.canvas.clientWidth||window.innerWidth,S=this.canvas.clientHeight||window.innerHeight;if(M!==g||S!==_){g=M,_=S;const I=Math.min(window.devicePixelRatio||1,1.5);this.canvas.width=Math.round(M*I),this.canvas.height=Math.round(S*I),s.setTransform(I,0,0,I,0,0),m=j4(r,o,M,S)}const C=this.getTheme();C!==x&&(x=C,y=No(x.accent),f&&(f.color=x.accent,f.sprite=y)),s.globalAlpha=1,s.clearRect(0,0,g,_);const D=T-p;if(s.globalCompositeOperation=a?"source-over":"lighter",f){for(const k of u)Wm(k,T,!1,this.onSound),Vm(s,k,T,g,_);const I=Math.min(g*.47,_*.59,460);Wm(f,T,!0,this.onSound),Vm(s,f,T,g,_,I)}if(D>=0){v||(v=!0,this.onSound("chime"));const k=(a?1:.48+.52*oo(D/.22))*oo((id-D)/1.05);J4(s,m,g,D,k,a,x,y)}this.frame=requestAnimationFrame(b)};this.frame=requestAnimationFrame(b)}}const Xm="galaxy_tree_greeting",qm="galaxy_tree_blessing",_l="Merry Christmas",zi={to:"Dear 谭欣蕾，",lines:["我对着圣诞树许愿，祈祷以后的每个冬天，都有你陪在我身边","愿此冬，有你相依","-----最爱你的兰兴文"]};class tT{constructor({experience:t,handController:e,photoStore:i,sharedTree:s,sound:r=null,onOpeningPlaybackChange:o,onBlessingChange:a,onPhotosChange:l,onToggleHeartWall:c}){var h,d;if(this.experience=t,this.handController=e,this.photoStore=i,this.sound=r,this.shared=!!s,this.openingPlaying=!1,this.onOpeningPlaybackChange=o,this.onBlessingChange=a,this.onPhotosChange=l,this.onToggleHeartWall=c,this.greetingEl=document.getElementById("greeting"),this.greetingBilingualEl=document.getElementById("greeting-bilingual"),this.btnRotate=document.getElementById("btn-rotate"),this.btnReplay=document.getElementById("btn-replay"),this.btnMode=document.getElementById("btn-mode"),this.btnPhotoFireworks=document.getElementById("btn-photo-fireworks"),this.modeLabel=document.getElementById("mode-label"),this.themeGroup=document.getElementById("theme-group"),this.selectQuality=document.getElementById("select-quality"),this.btnCam=document.getElementById("btn-cam"),this.btnPhotos=document.getElementById("btn-photos"),this.photoBadge=document.getElementById("photo-badge"),this.btnBlessing=document.getElementById("btn-blessing"),this.btnReset=document.getElementById("btn-reset"),this.btnFull=document.getElementById("btn-full"),this.btnToolbarHide=document.getElementById("btn-toolbar-hide"),this.btnToolbarShow=document.getElementById("btn-toolbar-show"),this.btnSound=document.getElementById("btn-sound"),this.btnMusicNext=document.getElementById("btn-music-next"),this.toolbarHidden=!1,this.photoInput=document.getElementById("photo-input"),this.photoModal=document.getElementById("photo-modal"),this.photoModalTitle=document.getElementById("photo-modal-title"),this.photoModalStatus=document.getElementById("photo-modal-status"),this.btnPhotoClose=document.getElementById("btn-photo-close"),this.btnPhotoUpload=document.getElementById("btn-photo-upload"),this.btnPhotoClear=document.getElementById("btn-photo-clear"),this.photoGrid=document.getElementById("photo-grid"),this.camHud=document.getElementById("cam-hud"),this.handReticle=document.getElementById("hand-reticle"),this.btnCamCollapse=document.getElementById("btn-cam-collapse"),this.btnCamClose=document.getElementById("btn-cam-close"),this.camCollapsed=!1,this._lastReticle={visible:!1,px:-1,py:-1,locked:!1,pinching:!1},this.gestureBadge=document.getElementById("gesture-badge"),this.camProgress=document.getElementById("cam-progress"),this.camProgressBar=document.getElementById("cam-progress-bar"),this.camError=document.getElementById("cam-error"),this.statusEl=document.getElementById("status"),this.hintEl=document.getElementById("hint"),this.introPoetry=document.getElementById("intro-poetry"),this.poetryLetter=document.getElementById("poetry-letter"),this.poetryToEl=document.getElementById("poetry-to"),this.poetryLinesEl=document.getElementById("poetry-lines"),this.poetryTimers=[],this.poetryRunId=0,this.finale=new Q4(document.getElementById("blessing-finale"),()=>this.experience.targetTheme,(u,f)=>{var p;return(p=this.sound)==null?void 0:p.playFireworkEvent(u,f)}),this.plainFireworksActive=!1,this._finaleFireworksActive=!1,this._fontPreloadKey="",this._fontPreloadPromise=null,this.blessingModal=document.getElementById("blessing-modal"),this.btnBlessingClose=document.getElementById("btn-blessing-close"),this.inputBlessingTo=document.getElementById("input-blessing-to"),this.inputBlessingBody=document.getElementById("input-blessing-body"),this.inputBlessingSender=document.getElementById("input-blessing-sender"),this.inputBlessingFirework=document.getElementById("input-blessing-firework"),this.btnBlessingSave=document.getElementById("btn-blessing-save"),this.btnBlessingReset=document.getElementById("btn-blessing-reset"),this.btnBlessingCancel=document.getElementById("btn-blessing-cancel"),this.blessing=s?s.blessing:this._loadBlessing(),this._preloadBlessingFonts(this.blessing),this.themeButtons=new Map,this.editingGreeting=!1,this.savedGreeting=(s?s.greeting:localStorage.getItem(Xm))||_l,this._initGreeting(),this._initThemeDots(),this._initHintText(),this._bindEvents(),this.applyThemeUI(this.experience.themeId),this.syncRotateUI(),this.syncModeUI(),this.syncFullscreenUI(),this.syncSoundUI(),(d=(h=this.sound)==null?void 0:h.setOnChange)==null||d.call(h,()=>this.syncSoundUI()),s){document.body.classList.add("shared-mode"),this.experience.setTheme(s.themeId),this.applyThemeUI(this.experience.themeId),this.btnBlessing.classList.add("hidden"),this.greetingEl.removeAttribute("title"),this.greetingEl.removeAttribute("aria-label"),this.poetryLetter.removeAttribute("title"),document.getElementById("photo-edit-actions").classList.add("hidden");const u=document.getElementById("make-own-tree");u.href=Tf(),u.classList.remove("hidden");for(const f of s.photos)this.experience.photoWall.addPhoto({id:f.id,dataUrl:f.url});this.refreshPhotoUI()}else this.storedPhotosReady=this._loadStoredPhotos(),new G4(()=>({greeting:this.savedGreeting,blessing:this.blessing,themeId:this.experience.themeId,photos:this.experience.photoWall.items.map(u=>u.dataUrl),captureTree:()=>this.experience.captureTreePosterFrame()}));this.setToolbarHidden(!0)}_loadBlessing(){try{const t=localStorage.getItem(qm);if(t){const e=JSON.parse(t),i=typeof(e==null?void 0:e.to)=="string"?e.to:zi.to,s=Array.isArray(e==null?void 0:e.lines)?e.lines.filter(r=>typeof r=="string"):zi.lines;if(i||s.length)return{to:i,lines:s,sender:typeof e.sender=="string"?e.sender:"",fireworkText:typeof e.fireworkText=="string"?e.fireworkText:""}}}catch{}return{to:zi.to,lines:[...zi.lines]}}_hasCustomBlessing(){var l;const t=(l=this.savedGreeting)==null?void 0:l.trim(),{to:e,lines:i,sender:s,fireworkText:r}=this.blessing,o=e.trim(),a=i.map(c=>c.trim()).filter(Boolean).join(`
`);return!!(s!=null&&s.trim()||r!=null&&r.trim()||t&&t!==_l||o&&o!==zi.to||a&&a!==zi.lines.join(`
`))}openBlessingModal(){this.shared||(this.cancelIntroPoetry(),this.inputBlessingTo.value=this.blessing.to,this.inputBlessingBody.value=this.blessing.lines.join(`
`),this.inputBlessingSender.value=this.blessing.sender||"",this.inputBlessingFirework.value=this.blessing.fireworkText||"",this.blessingModal.classList.remove("hidden"),this.inputBlessingBody.focus())}closeBlessingModal(){this.blessingModal.classList.add("hidden")}_getBlessingChars(t=this.blessing){const e=[t==null?void 0:t.to,...(t==null?void 0:t.lines)||[],t==null?void 0:t.sender,(t==null?void 0:t.fireworkText)||"圣诞快乐"].join("").replace(/\s+/g,"");return Array.from(new Set(e))}_preloadBlessingFonts(t=this.blessing){var r;const e=this._getBlessingChars(t),i=e.join("");if(!i||!((r=document.fonts)!=null&&r.load))return Promise.resolve(!1);if(this._fontPreloadKey===i&&this._fontPreloadPromise)return this._fontPreloadPromise;const s=Promise.all(e.map(o=>document.fonts.load('400 24px "Long Cang"',o))).then(o=>{const a=new Set;for(const c of o)for(const h of c||[])a.add(h);const l=a.size>0&&Array.from(a).every(c=>c.status==="loaded");return!l&&this._fontPreloadPromise===s&&(this._fontPreloadKey="",this._fontPreloadPromise=null),l}).catch(()=>(this._fontPreloadPromise===s&&(this._fontPreloadKey="",this._fontPreloadPromise=null),!1));return this._fontPreloadKey=i,this._fontPreloadPromise=s,s}_waitForBlessingFonts(t,e=2200){const i=this._preloadBlessingFonts(t);return new Promise(s=>{let r=!1;const o=setTimeout(()=>{r||(r=!0,s(!1))},e);i.then(a=>{r||(r=!0,clearTimeout(o),s(a))})})}_syncFireworksAudioDuck(){var t;(t=this.sound)==null||t.setFireworksActive(!!(this._finaleFireworksActive||this.experience.photoFireworks.playing))}cancelIntroPoetry(){this.plainFireworksActive||(this.finale.cancel(),this._finaleFireworksActive=!1,this._syncFireworksAudioDuck()),this.experience.fireworkCountdown||this.experience.cancelCountdown(),this._clearIntroPoetry(),this._setOpeningPlaying(!1)}_clearIntroPoetry(){this.poetryRunId+=1;for(const t of this.poetryTimers)clearTimeout(t);this.poetryTimers=[],this.introPoetry&&(this.introPoetry.classList.add("hidden"),this.introPoetry.classList.remove("is-visible","is-fading"),this.poetryToEl.textContent="",this.poetryLinesEl.innerHTML="")}_setOpeningPlaying(t){var e;!!this.openingPlaying!==t&&(this.openingPlaying=t,(e=this.onOpeningPlaybackChange)==null||e.call(this))}async playIntroPoetry(){if(!this.introPoetry||this.experience.mode!=="TREE"||this.experience.photoFireworks.playing||!this.blessingModal.classList.contains("hidden"))return;this.cancelIntroPoetry(),this._setOpeningPlaying(!0);const t=this.poetryRunId,e=this._preloadBlessingFonts(this.blessing),i=await this._waitForBlessingFonts(this.blessing,2200);if(t!==this.poetryRunId||!this.introPoetry)return;this.introPoetry.classList.toggle("poetry-font-ready",i),i||e.then(c=>{c&&t===this.poetryRunId&&this.introPoetry&&!this.introPoetry.classList.contains("hidden")&&!this.introPoetry.classList.contains("is-fading")&&this.introPoetry.classList.add("poetry-font-ready")});const s=(c,h)=>{const d=setTimeout(c,h);return this.poetryTimers.push(d),d};this.introPoetry.classList.remove("hidden","is-fading"),requestAnimationFrame(()=>{t===this.poetryRunId&&this.introPoetry.classList.add("is-visible")});const r=document.createElement("span");r.className="typing-cursor";let o=80,a=o;const l=Array.from(this.blessing.to||"");l.length&&(l.forEach((c,h)=>{s(()=>{this.poetryToEl.textContent=l.slice(0,h+1).join(""),this.poetryToEl.appendChild(r)},o),o+=36}),a=o-36,o+=160),(this.blessing.lines||[]).forEach(c=>{const h=document.createElement("div");h.className="poetry-line",this.poetryLinesEl.appendChild(h);const d=Array.from(c);if(!d.length){o+=90;return}d.forEach((u,f)=>{s(()=>{h.textContent=d.slice(0,f+1).join(""),h.appendChild(r)},o),o+=38}),a=o-38,o+=120}),s(()=>{r.remove(),this.introPoetry.classList.add("is-fading"),this.introPoetry.classList.remove("is-visible"),s(async()=>{if(this._clearIntroPoetry(),!this._hasCustomBlessing()){const c=this.poetryRunId;if(await this.storedPhotosReady,c!==this.poetryRunId)return;if(this.experience.mode!=="TREE"||!this.experience.photoWall.items.some(h=>h.dataUrl)){this._setOpeningPlaying(!1);return}}this._finaleFireworksActive=!0,this._syncFireworksAudioDuck(),this.finale.play(this.blessing,()=>{this.experience.mode==="TREE"&&this.experience.startPhotoFireworks(),this._finaleFireworksActive=!1,this._syncFireworksAudioDuck(),this._setOpeningPlaying(!1)})},3e3)},a)}_initGreeting(){this.greetingEl.textContent=this.savedGreeting}_initThemeDots(){this.themeGroup.innerHTML="";for(const t of lw){const e=Gs[t],i=document.createElement("button");i.type="button",i.className="theme-dot",i.style.background=e.swatch,i.title=e.name,i.setAttribute("aria-label",`切换${e.name}主题`),i.dataset.themeId=t,i.addEventListener("click",()=>{var s;this.experience.setTheme(t),this.applyThemeUI(t),(s=this.sound)==null||s.playSfx("theme")}),this.themeGroup.appendChild(i),this.themeButtons.set(t,i)}}_initHintText(){this._hintTipTimer=0,this._autoplayHintActive=!1,this._updateHintText=()=>{if(this.viewportW=this.experience.canvas.clientWidth||window.innerWidth,this.viewportH=this.experience.canvas.clientHeight||window.innerHeight,!this.hintEl||this.hintEl.classList.contains("is-toast"))return;this.experience.mobile||this.viewportW<=820?this.hintEl.textContent=this.shared?"单指旋转 · 双指缩放 · 点击撒星光/照片":"单指旋转 · 双指缩放 · 点击撒星光 · 点击文字改祝福":this.hintEl.textContent="拖拽旋转 · 滚轮缩放 · 点击或按 S 撒星光 · G 抓照片 · Space 暂停 · X 星云"},this._updateHintText(),window.addEventListener("resize",this._updateHintText)}showToast(t,e=2600){this._showToast(t,e)}_showToast(t,e=2600){!this.hintEl||!t||(clearTimeout(this._hintTipTimer),this._autoplayHintActive=!1,this.hintEl.textContent=t,this.hintEl.classList.add("is-toast"),this._hintTipTimer=setTimeout(()=>{var i;this._autoplayHintActive=!1,this.hintEl.classList.remove("is-toast"),(i=this._updateHintText)==null||i.call(this)},e))}showAutoplayHint(){var t;(t=this.sound)!=null&&t.isPendingUnlock&&(this._showToast("音乐已默认开启 · 点击任意处开始播放",4200),this._autoplayHintActive=!0)}_showFullscreenFallbackTip(){const t=(navigator==null?void 0:navigator.userAgent)||"",e=/MicroMessenger/i.test(t)?"微信内不支持网页全屏，请点右上角「···」用浏览器打开":/iPhone|iPod/i.test(t)?"iPhone 浏览器不支持按钮全屏，可「添加到主屏幕」或隐藏工具栏":"当前浏览器不支持网页全屏";this._showToast(e,4500)}applyThemeUI(t){const e=Gs[t];if(!e)return;const i=document.documentElement.style;i.setProperty("--accent",e.accent),i.setProperty("--accent-soft",e.accentSoft),i.setProperty("--greeting-color",e.textColor),i.setProperty("--greeting-shadow",e.textShadow);for(const[s,r]of this.themeButtons)r.classList.toggle("active",s===t)}syncRotateUI(){const t=this.experience.autoRotate;this.btnRotate.textContent=t?"❚❚":"▶",this.btnRotate.setAttribute("aria-label",t?"暂停自动旋转":"继续自动旋转")}syncModeUI(){const t=this.experience.mode==="SCATTER",e=this.experience.mode==="FOCUS",i=t||e;this._syncGreetingVisibility(),i&&this.openingPlaying&&this.cancelIntroPoetry(),this.modeLabel.textContent=t?"聚合成树":"星云散开",this.btnMode.classList.toggle("active",i)}_syncGreetingVisibility(){var e;const t=this.experience.mode!=="TREE"||this.experience.photoFireworks.hasPhotos;t&&this.editingGreeting&&this._finishEditGreeting(!0),this.greetingEl.inert=t,this.greetingEl.classList.toggle("greeting-hidden",t),(e=this.greetingBilingualEl)==null||e.classList.toggle("greeting-hidden",t)}updateStatus({count:t,ms:e,mode:i,theme:s,fps:r}){const o=i==="SCATTER"?"星云态":i==="FOCUS"?"照片聚焦":"圣诞树",a=r?` · ${r} FPS`:"",l=e!==void 0?` · ${e} ms`:"";this.statusEl.textContent=`${t.toLocaleString()} 粒子 · ${s} · ${o}${a}${l}`}syncPhotoFireworksUI(t,e){this.btnPhotoFireworks.classList.toggle("active",t),this.btnPhotoFireworks.setAttribute("aria-pressed",String(t)),this.btnPhotoFireworks.textContent=t?"停止烟花":"烟花秀",this._syncGreetingVisibility(),!t&&this.plainFireworksActive&&(this.plainFireworksActive=!1,this.finale.cancel()),this._syncFireworksAudioDuck(),e&&(this.openPhotoModal(),this._setPhotoModalStatus("这些照片暂时无法读取，烟花秀没有播放。"))}playFireworksWithoutPhotos(t){this.plainFireworksActive=!0,this.finale.play(this.blessing,t,{standalone:!0})}async _loadStoredPhotos(){if(!this.photoStore)return;await this.photoStore.init();const t=await this.photoStore.getAll();for(const e of t)this.experience.photoWall.addPhoto(e);this.refreshPhotoUI()}_setPhotoModalStatus(t){this.photoModalStatus&&(this.photoModalStatus.textContent=t||"",this.photoModalStatus.classList.toggle("hidden",!t))}refreshPhotoUI(){var i,s,r,o;const t=this.experience.photoWall.items,e=t.length;if(this.photoBadge.textContent=String(e),this.photoBadge.classList.toggle("hidden",e===0),this.photoModalTitle&&(this.photoModalTitle.textContent=this.shared?"星河照片挂件":`星河照片挂件（${e} / ${yn}）`),this.shared||(this.btnPhotoUpload&&(this.btnPhotoUpload.disabled=e>=yn),e>=yn&&!((i=this.photoModalStatus)!=null&&i.textContent)?this._setPhotoModalStatus(`每位用户最多上传 ${yn} 张照片，如需更换请先删除已有照片。`):e<yn&&((r=(s=this.photoModalStatus)==null?void 0:s.textContent)!=null&&r.includes("如需更换请先删除"))&&this._setPhotoModalStatus("")),this.photoGrid.innerHTML="",(o=this.onPhotosChange)==null||o.call(this),!e){const a=document.createElement("div");a.className="photo-empty",a.textContent="暂无挂件照片，点击「上传照片」即可添加到圣诞树。",this.photoGrid.appendChild(a);return}for(const a of t){const l=document.createElement("div");l.className="photo-thumb-card",l.title="点击在 3D 场景中聚焦观赏";const c=document.createElement("img");c.src=a.dataUrl,c.alt="照片挂件";const h=document.createElement("button");h.type="button",h.className="photo-thumb-del",h.textContent="×",h.title="删除照片",h.addEventListener("click",async d=>{var u;d.stopPropagation(),await((u=this.photoStore)==null?void 0:u.remove(a.id)),this.experience.photoWall.removePhoto(a.id),this.experience.focusedPhotoId===a.id&&this.experience.exitFocus(),this.refreshPhotoUI()}),l.addEventListener("click",()=>{this.experience.photoWall.visible||this.experience.photoWall.setVisible(!0),this.closePhotoModal(),this.experience.focusPhoto(a.id),this.syncModeUI()}),l.appendChild(c),this.shared||l.appendChild(h),this.photoGrid.appendChild(l)}}openPhotoModal(){this._setPhotoModalStatus(""),this.refreshPhotoUI(),this.photoModal.classList.remove("hidden")}closePhotoModal(){this.photoModal.classList.add("hidden")}setCamCollapsed(t){var e,i;this.camCollapsed=!!t,(e=this.camHud)==null||e.classList.toggle("is-collapsed",this.camCollapsed),(i=this.handController)==null||i.setPreviewVisible(!this.camCollapsed),this.btnCamCollapse&&(this.btnCamCollapse.textContent=this.camCollapsed?"展开":"收起",this.btnCamCollapse.setAttribute("aria-label",this.camCollapsed?"展开摄像头画面":"收起摄像头画面"))}handleCamState({active:t,loading:e,message:i,error:s,progress:r}){var a;const o=!!t;this.btnCam.classList.toggle("active",o),document.body.classList.toggle("gesture-active",o),this.experience.setGesturePerformanceMode(o),o?(a=this.handController)==null||a.setPreviewVisible(!this.camCollapsed):this.updateReticle({visible:!1}),t||e||s?this.camHud.classList.remove("hidden"):this.camHud.classList.add("hidden"),this.camProgress&&this.camProgressBar&&(e&&typeof r=="number"?(this.camProgress.classList.remove("hidden"),this.camProgressBar.style.width=`${Math.max(4,Math.min(100,r))}%`):(this.camProgress.classList.add("hidden"),this.camProgressBar.style.width="0%")),s?(this.setCamCollapsed(!1),this.camError.textContent=s,this.camError.classList.remove("hidden"),this.gestureBadge.textContent="手势不可用",this.gestureBadge.classList.remove("active")):(this.camError.classList.add("hidden"),i&&(this.gestureBadge.textContent=i))}handleGestureLabel(t,e){this.gestureBadge.textContent=t,this.gestureBadge.classList.toggle("active",!!e);const i=document.getElementById("cam-hud-gesture-tag");if(i){const s=e?t.includes("双手比心")||t.includes("照片墙")?"3D照片墙":t.includes("比心")?"3D比心":t.includes("嘟嘴")?"嘟嘴吹雪":t.includes("握拳")?"握拳聚树":t.includes("张掌")?"张掌散开":t.includes("捏合")?"捏合看图":t.includes("仙女棒")?"食指星光":t.includes("瞄准")||t.includes("选中")||t.includes("侧划")?"食指选片":t.includes("烟花")?"烟花倒数":"识别中":"待机";i.textContent=s,i.classList.toggle("active",!!e)}e||this.updateReticle({visible:!1})}updateReticle({visible:t,x:e=.5,y:i=.5,locked:s=!1,pinching:r=!1}){if(!this.handReticle)return;const o=this._lastReticle;if(!t){if(!o.visible)return;o.visible=!1,o.locked=!1,o.pinching=!1,this.handReticle.classList.add("hidden"),this.handReticle.classList.remove("is-locked","is-pinching");return}o.visible||this.handReticle.classList.remove("hidden");const a=!!s;a!==o.locked&&(this.handReticle.classList.toggle("is-locked",a),o.locked=a);const l=!!r;l!==o.pinching&&(this.handReticle.classList.toggle("is-pinching",l),o.pinching=l);const c=(e*this.viewportW).toFixed(1),h=(i*this.viewportH).toFixed(1);(!o.visible||c!==o.px||h!==o.py)&&(this.handReticle.style.translate=`calc(${c}px - 50%) calc(${h}px - 50%)`,o.px=c,o.py=h),o.visible=!0}_beginEditGreeting(){if(this.shared||this.editingGreeting)return;this.editingGreeting=!0,this.savedGreeting=this.greetingEl.textContent.trim()||_l,this.greetingEl.contentEditable="true",this.greetingEl.focus();const t=window.getSelection(),e=document.createRange();e.selectNodeContents(this.greetingEl),t.removeAllRanges(),t.addRange(e)}_finishEditGreeting(t){if(this.editingGreeting)if(this.editingGreeting=!1,this.greetingEl.contentEditable="false",t){const e=this.greetingEl.textContent.replace(/\s+/g," ").trim();this.savedGreeting=e||_l,this.greetingEl.textContent=this.savedGreeting,localStorage.setItem(Xm,this.savedGreeting)}else this.greetingEl.textContent=this.savedGreeting}syncFullscreenUI(){if(!this.btnFull)return;const t=!!jr();this.btnFull.classList.toggle("active",t),this.btnFull.textContent=t?"退出全屏":"全屏",this.btnFull.setAttribute("aria-label",t?"退出全屏":"切换全屏")}syncSoundUI(){var r,o,a,l,c,h;const t=!!((r=this.sound)!=null&&r.isPlaying),e=!!((o=this.sound)!=null&&o.isPendingUnlock),i=t||e,s=((l=(a=this.sound)==null?void 0:a.currentTrack)==null?void 0:l.name)||"";this.btnSound&&(this.btnSound.classList.toggle("active",t),this.btnSound.classList.toggle("pending",e),this.btnSound.setAttribute("aria-pressed",String(i)),this.btnSound.setAttribute("aria-label",t?"关闭音乐与音效":e?"音乐已默认开启，点击开始播放":"开启音乐与音效"),this.btnSound.title=e?`音乐已默认开启，点击开始播放${s?` · ${s}`:""} (M)`:`${t?"关闭":"开启"}音乐与音效${s?` · ${s}`:""} (M)`),t&&this._autoplayHintActive&&((c=this.hintEl)!=null&&c.classList.contains("is-toast"))&&(this._autoplayHintActive=!1,clearTimeout(this._hintTipTimer),this.hintEl.classList.remove("is-toast"),(h=this._updateHintText)==null||h.call(this)),this.btnMusicNext&&(this.btnMusicNext.title=`切换内置曲目${s?`：${s}`:""} (N)`)}async _switchTrack(){var e;const t=await((e=this.sound)==null?void 0:e.nextTrack());t!=null&&t.name&&this._showToast(`正在播放：${t.name}`)}_toggleFullscreen(){if(jr()){Og();return}if(!Bg()){this._showFullscreenFallbackTip();return}Ng().then(t=>{t||this._showFullscreenFallbackTip()})}setToolbarHidden(t){const e=this.btnToolbarHide.closest(".toolbar"),i=t?e.contains(document.activeElement):document.activeElement===this.btnToolbarShow;this.toolbarHidden=!!t,e.inert=this.toolbarHidden,document.body.classList.toggle("toolbar-hidden",this.toolbarHidden),this.btnToolbarShow.classList.toggle("hidden",!this.toolbarHidden),i&&(t?this.btnToolbarShow:this.btnRotate).focus({preventScroll:!0})}startFireworks(){this.experience.photoFireworks.playing||!this.experience.startPhotoFireworks()||(this.cancelIntroPoetry(),(this.experience.mobile||this.viewportW<=820)&&this.setToolbarHidden(!0))}_bindEvents(){var t,e,i,s,r,o,a,l,c,h,d,u,f,p,g,_,m,w,x;this.btnRotate.addEventListener("click",()=>{this.experience.setAutoRotate(!this.experience.autoRotate),this.syncRotateUI()}),(t=this.btnReplay)==null||t.addEventListener("click",()=>{this.experience.replayIntro(),this.syncModeUI()}),this.btnMode.addEventListener("click",()=>{var T;const y=this.experience.mode==="TREE"?"SCATTER":"TREE";this.experience.setMode(y),this.syncModeUI(),(T=this.sound)==null||T.playSfx(y==="SCATTER"?"explode":"gather")}),this.btnPhotoFireworks.addEventListener("click",()=>{if(this.experience.photoFireworks.playing){this.experience.photoFireworks.stop();return}this.startFireworks()}),this.selectQuality.addEventListener("change",y=>{this.experience.setQuality(y.target.value)}),this.btnCam.addEventListener("click",()=>{this.handController.toggle()}),(e=this.btnCamCollapse)==null||e.addEventListener("click",()=>{this.setCamCollapsed(!this.camCollapsed)}),this.btnCamClose.addEventListener("click",()=>{this.handController.stop()}),(i=this.btnPhotos)==null||i.addEventListener("click",()=>this.openPhotoModal()),(s=this.btnBlessing)==null||s.addEventListener("click",()=>this.openBlessingModal()),(r=this.poetryLetter)==null||r.addEventListener("click",()=>this.openBlessingModal()),(o=this.btnBlessingClose)==null||o.addEventListener("click",()=>this.closeBlessingModal()),(a=this.btnBlessingCancel)==null||a.addEventListener("click",()=>this.closeBlessingModal()),(l=this.blessingModal)==null||l.addEventListener("click",y=>{y.target===this.blessingModal&&this.closeBlessingModal()}),(c=this.btnBlessingReset)==null||c.addEventListener("click",()=>{this.inputBlessingTo.value=zi.to,this.inputBlessingBody.value=zi.lines.join(`
`),this.inputBlessingSender.value="",this.inputBlessingFirework.value=""}),(h=this.btnBlessingSave)==null||h.addEventListener("click",()=>{var v;const y=this.inputBlessingTo.value.trim(),T=this.inputBlessingBody.value.split(/\r?\n/).map(b=>b.trim()).filter(Boolean);this.blessing={...y||T.length?{to:y,lines:T}:zi,sender:this.inputBlessingSender.value.trim(),fireworkText:this.inputBlessingFirework.value.trim()},localStorage.setItem(qm,JSON.stringify(this.blessing)),(v=this.onBlessingChange)==null||v.call(this,this.blessing),this.closeBlessingModal(),this.experience.mode!=="TREE"&&this.experience.setMode("TREE"),this.showToast("祝福已保存，翻开圣诞星愿书即可查看")}),(d=this.btnPhotoClose)==null||d.addEventListener("click",()=>this.closePhotoModal()),(u=this.photoModal)==null||u.addEventListener("click",y=>{y.target===this.photoModal&&this.closePhotoModal()}),(f=this.btnPhotoUpload)==null||f.addEventListener("click",()=>this.photoInput.click()),(p=this.photoInput)==null||p.addEventListener("change",async y=>{var S;const T=Array.from(y.target.files||[]);if(y.target.value="",!T.length)return;const v=Math.max(0,yn-this.experience.photoWall.items.length);if(v<=0){this._setPhotoModalStatus(`每位用户最多上传 ${yn} 张照片，请先删除部分照片后再上传。`),this.refreshPhotoUI();return}const b=T.slice(0,v),E=T.length-b.length;let M=0;for(const C of b){if(this.experience.photoWall.items.length>=yn)break;try{const D=await V2(C),I={id:`photo-${Date.now()}-${Math.random().toString(36).slice(2,7)}`,...D};await((S=this.photoStore)==null?void 0:S.add(I)),this.experience.photoWall.addPhoto(I),M++}catch(D){console.warn("Upload photo skipped:",D)}}E>0?this._setPhotoModalStatus(`每位用户最多上传 ${yn} 张照片，已添加前 ${M} 张（超出 ${E} 张未导入）。`):this._setPhotoModalStatus(""),this.experience.photoWall.visible||this.experience.photoWall.setVisible(!0),this.refreshPhotoUI()}),(g=this.btnPhotoClear)==null||g.addEventListener("click",async()=>{var y;await((y=this.photoStore)==null?void 0:y.clear()),this.experience.photoWall.clear(),this.experience.mode==="FOCUS"&&this.experience.exitFocus(),this._setPhotoModalStatus(""),this.refreshPhotoUI()}),this.btnReset.addEventListener("click",()=>{var T;const y=this.experience.mode;this.experience.resetView(),this.syncModeUI(),y!=="TREE"&&((T=this.sound)==null||T.playSfx("gather"))}),this.btnFull.addEventListener("click",()=>this._toggleFullscreen()),document.addEventListener("fullscreenchange",()=>this.syncFullscreenUI()),document.addEventListener("webkitfullscreenchange",()=>this.syncFullscreenUI()),(_=this.btnToolbarHide)==null||_.addEventListener("click",()=>this.setToolbarHidden(!0)),(m=this.btnToolbarShow)==null||m.addEventListener("click",()=>this.setToolbarHidden(!1)),(w=this.btnSound)==null||w.addEventListener("click",()=>{var y;return(y=this.sound)==null?void 0:y.toggle()}),(x=this.btnMusicNext)==null||x.addEventListener("click",()=>this._switchTrack()),this.greetingEl.addEventListener("click",()=>this._beginEditGreeting()),this.greetingEl.addEventListener("blur",()=>this._finishEditGreeting(!0)),this.greetingEl.addEventListener("keydown",y=>{y.key==="Enter"?(y.preventDefault(),this._finishEditGreeting(!0)):y.key==="Escape"&&(y.preventDefault(),this._finishEditGreeting(!1))}),document.addEventListener("keydown",y=>{var b,E,M,S,C,D;if(this.editingGreeting||document.getElementById("tree-share-dialog").open)return;if(y.key==="Escape"){if(this.blessingModal&&!this.blessingModal.classList.contains("hidden")){this.closeBlessingModal();return}if(!this.photoModal.classList.contains("hidden")){this.closePhotoModal();return}if(this.experience.photoFireworks.playing){this.experience.photoFireworks.stop();return}this.experience.mode==="FOCUS"&&(this.experience.exitFocus(),this.syncModeUI());return}const T=(b=document.activeElement)==null?void 0:b.tagName;if(["INPUT","TEXTAREA","SELECT"].includes(T))return;const v=y.key.toLowerCase();if(y.code==="Space"){if(T==="BUTTON"&&document.activeElement.matches(":focus-visible"))return;y.preventDefault(),this.experience.setAutoRotate(!this.experience.autoRotate),this.syncRotateUI()}else if(v==="x"||v==="2"){const I=this.experience.mode==="TREE"?"SCATTER":"TREE";this.experience.setMode(I),this.syncModeUI(),(E=this.sound)==null||E.playSfx(I==="SCATTER"?"explode":"gather")}else if(v==="t"||v==="1"){const I=this.experience.mode;this.experience.setMode("TREE"),this.syncModeUI(),I!=="TREE"&&((M=this.sound)==null||M.playSfx("gather"))}else if(v==="r"){const I=this.experience.mode;this.experience.resetView(),this.syncModeUI(),I!=="TREE"&&((S=this.sound)==null||S.playSfx("gather"))}else if(v==="i")this.experience.replayIntro(),this.syncModeUI();else if(v==="g")this.experience.photoWall.hasVisiblePhotos()?(this.experience.grabNearestPhoto(0,0),this.syncModeUI()):this.openPhotoModal();else if(v==="f")this._toggleFullscreen();else if(v==="h")this.setToolbarHidden(!this.toolbarHidden);else if(v==="m")(C=this.sound)==null||C.toggle();else if(v==="n")this._switchTrack();else if(v==="s"){const I=(Math.random()-.5)*.9,k=(Math.random()-.45)*.85;this.experience.triggerSparkAtNDC(I,k)}else v==="w"&&((D=this.onToggleHeartWall)==null||D.call(this))})}}class eT{constructor({onComplete:t}){this.onComplete=t||(()=>{}),this.stageEl=document.getElementById("book-intro-stage"),this.bookScene=document.getElementById("book-scene"),this.promptEl=document.getElementById("book-prompt-text"),this.starsCanvas=document.getElementById("book-stars-canvas"),this.transStage=document.getElementById("redline-transition-stage"),this.transCanvas=document.getElementById("redline-transition-canvas"),this.skipBtn=document.getElementById("btn-skip-book-intro"),this.skipTransBtn=document.getElementById("btn-skip-redline"),this.state="closed",this._starsRaf=0,this._transRaf=0,this._bindEvents(),this._startStars()}_bindEvents(){var t,e,i;(t=this.stageEl)==null||t.addEventListener("click",s=>{s.target!==this.skipBtn&&this.advance()}),(e=this.skipBtn)==null||e.addEventListener("click",s=>{s.stopPropagation(),this.finish()}),(i=this.skipTransBtn)==null||i.addEventListener("click",()=>{this.finish()}),window.addEventListener("keydown",s=>{if(this.state==="closed"||this.state==="opened"){if(s.metaKey||s.ctrlKey||s.altKey)return;s.preventDefault(),this.advance()}})}updateText({to:t,lines:e}){const i=document.getElementById("book-letter-to"),s=document.getElementById("book-letter-body-lines");i&&t&&(i.textContent=t),s&&Array.isArray(e)&&e.length&&(s.innerHTML="",e.forEach((r,o)=>{const a=document.createElement("div");a.className=o===e.length-1?"book-letter-sign":o===e.length-2?"book-letter-wish":"book-letter-line",a.textContent=r,s.appendChild(a)}))}_startStars(){if(!this.starsCanvas)return;const t=this.starsCanvas.getContext("2d");(()=>{this.starsCanvas.width=window.innerWidth,this.starsCanvas.height=window.innerHeight})();const i=Array.from({length:65},()=>({x:Math.random()*window.innerWidth,y:Math.random()*window.innerHeight,r:Math.random()*1.9+.6,vy:Math.random()*.48+.16,vx:(Math.random()-.5)*.25,a:Math.random()*.45+.18})),s=()=>{if(this.state==="done")return;const r=this.starsCanvas.width,o=this.starsCanvas.height;t.clearRect(0,0,r,o);for(const a of i)a.y+=a.vy,a.x+=a.vx,a.y>o&&(a.y=-4,a.x=Math.random()*r),a.x<0&&(a.x=r),a.x>r&&(a.x=0),t.beginPath(),t.arc(a.x,a.y,a.r,0,Math.PI*2),t.fillStyle=`rgba(210, 175, 130, ${a.a})`,t.fill();this._starsRaf=requestAnimationFrame(s)};cancelAnimationFrame(this._starsRaf),s()}advance(){var t;this.state==="closed"?(this.state="opened",(t=this.bookScene)==null||t.classList.add("opened"),this.promptEl&&(this.promptEl.textContent="点击屏幕或按任意键，开启星河圣诞树 ✦")):this.state==="opened"&&this._startTreeSpiralAndRiseTransition()}replay(){var t,e,i;cancelAnimationFrame(this._transRaf),this.state="closed",(t=this.bookScene)==null||t.classList.remove("opened"),this.promptEl&&(this.promptEl.textContent="点击屏幕或按任意键，翻开圣诞星愿书"),(e=this.stageEl)==null||e.classList.remove("hidden-stage"),(i=this.transStage)==null||i.classList.remove("active"),this._startStars()}_startTreeSpiralAndRiseTransition(){var v,b;this.state="transition",(v=this.stageEl)==null||v.classList.add("hidden-stage"),(b=this.transStage)==null||b.classList.add("active");const t=this.transCanvas.getContext("2d"),e=Math.min(window.devicePixelRatio||1,2),i=window.innerWidth,s=window.innerHeight;this.transCanvas.width=i*e,this.transCanvas.height=s*e,t.setTransform(e,0,0,e,0,0);const r=i*.5,o=s*.77,a=s*.17,l=o-a,c=Math.min(i*.23,l*.44),h=[],d=220;for(let E=0;E<=d;E++){const M=E/d;if(M<.14){const S=M/.14,C=r+c*(1.75-.75*S),D=o+Math.sin(S*Math.PI)*34-S*14;h.push({x:C,y:D})}else{const S=(M-.14)/.86,D=S*Math.PI*2*3.25,I=c*Math.pow(1-S,.92),k=r+Math.cos(D)*I,z=o-S*l+Math.sin(D)*I*.24;h.push({x:k,y:z})}}const u=2200,f=[],p=Array.from({length:140},()=>({x:Math.random()*i,y:Math.random()*s,r:Math.random()*1.3+.4,a:Math.random()*.7+.2}));for(let E=0;E<u;E++){const M=E<650,S=Math.pow(Math.random(),.78),C=Math.random()*Math.PI*2,D=(.35+Math.pow(Math.random(),.65)*1.95)*c,I=M?D:Math.pow(Math.random(),.58)*c*(1-S)*(1+.12*Math.sin(S*28)),k=["#ffd9b8","#ff9ebb","#e9d5ff","#f5d08a","#ff5e7e"];f.push({isDisk:M,hNorm:S,angle0:C,diskR:D,treeR:I,speed:.45+Math.random()*.55,size:Math.random()*1.9+.7,color:k[E%k.length]})}const g=[],_=(E,M,S)=>{for(let C=0;C<2;C++)g.push({x:E,y:M,vx:(Math.random()-.5)*2.1,vy:(Math.random()-.5)*2.1-.35,life:1,color:S,r:Math.random()*2+.7})},m=(E,M,S,C)=>{if(C<=.01)return;t.save(),t.globalAlpha=C;const D=t.createRadialGradient(E,M,0,E,M,S*3.4);D.addColorStop(0,"rgba(255, 248, 220, 0.95)"),D.addColorStop(.35,"rgba(255, 196, 130, 0.55)"),D.addColorStop(1,"rgba(255, 110, 140, 0)"),t.fillStyle=D,t.beginPath(),t.arc(E,M,S*3.4,0,Math.PI*2),t.fill(),t.translate(E,M),t.beginPath();for(let I=0;I<10;I++){const k=I%2===0?S:S*.42,z=I/10*Math.PI*2-Math.PI/2;I===0?t.moveTo(Math.cos(z)*k,Math.sin(z)*k):t.lineTo(Math.cos(z)*k,Math.sin(z)*k)}t.closePath(),t.fillStyle="#fff5d6",t.fill(),t.restore()},w=performance.now(),x=2550,y=5800;t.fillStyle="#030109",t.fillRect(0,0,i,s);const T=E=>{if(this.state!=="transition")return;const M=E-w;t.fillStyle=M<x?"rgba(3, 1, 9, 0.22)":"rgba(4, 2, 12, 0.34)",t.fillRect(0,0,i,s);for(const S of p)t.fillStyle=`rgba(255, 245, 255, ${S.a*(.6+.4*Math.sin(M*.003+S.x))})`,t.fillRect(S.x,S.y,S.r,S.r);if(M<x){const S=Math.min(1,M/x),C=S<.5?2*S*S:1-Math.pow(-2*S+2,2)/2,D=Math.max(1,Math.floor(C*(h.length-1)));t.save(),t.beginPath(),t.moveTo(h[0].x,h[0].y);for(let z=1;z<=D;z++)t.lineTo(h[z].x,h[z].y);const I=t.createLinearGradient(r,o,r,a);I.addColorStop(0,"#ff3b5c"),I.addColorStop(.55,"#ff7a8a"),I.addColorStop(1,"#ffe4b5"),t.strokeStyle=I,t.lineWidth=2.6,t.lineCap="round",t.shadowColor="#ff4d6d",t.shadowBlur=18,t.stroke(),t.restore();const k=h[D];m(k.x,k.y,7,1),_(k.x,k.y,"#ff6b8b")}else{const S=Math.min(1,(M-x)/(y-x)),C=M*75e-5,D=Math.min(1.15,S*1.48);for(let z=0;z<u;z++){const O=f[z],Y=O.angle0+C*O.speed;if(O.isDisk){const G=r+Math.cos(Y)*O.diskR,it=o+Math.sin(Y)*O.diskR*.28;t.fillStyle=O.color,t.globalAlpha=.65*Math.min(1,S*3.5),t.fillRect(G,it,O.size,O.size)}else{const G=Math.max(0,Math.min(1,(D-O.hNorm*.72)/.36)),it=1-Math.pow(1-G,3),rt=O.diskR*(1-it)+O.treeR*it,Z=o-O.hNorm*l*it+Math.sin(Y)*rt*.24,ct=r+Math.cos(Y)*rt;t.fillStyle=O.color,t.globalAlpha=.35+.65*it,t.beginPath(),t.arc(ct,Z,O.size*(.7+.4*it),0,Math.PI*2),t.fill()}}t.globalAlpha=1;const I=Math.max(0,Math.min(1,(S-.18)/.64));if(I>0){const z=Math.floor(I*190);t.save(),t.beginPath();for(let ct=0;ct<=z;ct++){const Dt=ct/190,X=Dt*Math.PI*2*4.2+C*2.2,j=c*(1-Dt)*1.06+6,mt=r+Math.cos(X)*j,st=o-Dt*l+Math.sin(X)*j*.24;ct===0?t.moveTo(mt,st):t.lineTo(mt,st)}const O=t.createLinearGradient(r,o,r,a);O.addColorStop(0,"#ff3b5c"),O.addColorStop(.5,"#ff8aa8"),O.addColorStop(1,"#fde68a"),t.strokeStyle=O,t.lineWidth=2.8,t.shadowColor="#ff4d79",t.shadowBlur=22,t.stroke(),t.restore();const Y=z/190,G=Y*Math.PI*2*4.2+C*2.2,it=c*(1-Y)*1.06+6,rt=r+Math.cos(G)*it,Z=o-Y*l+Math.sin(G)*it*.24;I<.99&&_(rt,Z,"#ff80a8")}const k=Math.max(0,Math.min(1,(S-.66)/.22));if(m(r,a-4,15*(.6+.4*k),k),S>.86){const z=(S-.86)/.14;t.fillStyle=`rgba(6, 3, 16, ${z*.92})`,t.fillRect(0,0,i,s)}}for(let S=g.length-1;S>=0;S--){const C=g[S];if(C.x+=C.vx,C.y+=C.vy,C.life-=.028,C.life<=0){g.splice(S,1);continue}t.beginPath(),t.arc(C.x,C.y,C.r,0,Math.PI*2),t.fillStyle=C.color,t.globalAlpha=C.life,t.fill(),t.globalAlpha=1}M<y?this._transRaf=requestAnimationFrame(T):this.finish()};this._transRaf=requestAnimationFrame(T)}finish(){var t,e;this.state="done",cancelAnimationFrame(this._starsRaf),cancelAnimationFrame(this._transRaf),(t=this.stageEl)==null||t.classList.add("hidden-stage"),(e=this.transStage)==null||e.classList.remove("active"),this.onComplete()}}class nT{constructor({experience:t,sound:e,controls:i,bookIntro:s,handController:r}){this.handController=r,this.experience=t,this.sound=e,this.controls=i,this.bookIntro=s,this.mediaItems=[],this.coverMediaId=null,this.viewerOpen=!1,this.viewerIndex=0,this.viewerScale=1,this._zoomAnchorScale=1,this._initAuroraPicker(),this._initSantaButton(),this._initHeartControls(),this._initHeartWallAndTownControls(),this._initSnowControls(),this._initAudioUploadModal(),this._initDualMediaUpload(),this._initMediaViewer(),this._initBookReplayButton(),this.syncHeartWallMedia()}_initAuroraPicker(){const t=document.getElementById("aurora-group");t&&(t.innerHTML="",cw.forEach(e=>{const i=Tl[e],s=document.createElement("button");s.type="button",s.className="aurora-dot-btn"+(e===this.experience.auroraId?" active":""),s.dataset.auroraId=e,s.title=`极光背景：${i.name}`,s.setAttribute("aria-label",`极光背景 ${i.name}`),s.style.background=i.dot,s.addEventListener("click",()=>{var r,o;this.experience.setAurora(e),t.querySelectorAll(".aurora-dot-btn").forEach(a=>{a.classList.toggle("active",a.dataset.auroraId===e)}),(o=(r=this.sound)==null?void 0:r.playSfx)==null||o.call(r,"theme")}),t.appendChild(s)}))}_initSantaButton(){var t;this.btnSanta=document.getElementById("btn-santa"),(t=this.btnSanta)==null||t.addEventListener("click",()=>{var i,s;const e=this.experience.toggleSanta();this.syncSantaUI(e),(s=(i=this.sound)==null?void 0:i.playSfx)==null||s.call(i,e?"explode":"gather")})}syncSantaUI(t){this.btnSanta&&(this.btnSanta.classList.toggle("active",!!t),this.btnSanta.setAttribute("aria-pressed",String(!!t)))}_initHeartControls(){var t,e;this.btnHeart=document.getElementById("btn-heart"),this.btnHeartCalib=document.getElementById("btn-heart-calib"),(t=this.btnHeart)==null||t.addEventListener("click",()=>{var s,r,o,a;const i=this.experience.toggleHeart();this.syncHeartUI(i),(r=(s=this.controls)==null?void 0:s.syncModeUI)==null||r.call(s),(a=(o=this.sound)==null?void 0:o.playSfx)==null||a.call(o,i?"theme":"gather")}),(e=this.btnHeartCalib)==null||e.addEventListener("click",()=>{var i,s,r;if(!((i=this.handController)!=null&&i.enabled)){(r=(s=this.controls)==null?void 0:s.showToast)==null||r.call(s,"请先开启摄像头手势，再点击录制专属 🫰🏻 比心");return}this.handController.startHeartCalibration()})}syncHeartUI(t){this.btnHeart&&(this.btnHeart.classList.toggle("active",!!t),this.btnHeart.setAttribute("aria-pressed",String(!!t)))}_initHeartWallAndTownControls(){var t,e;this.btnHeartWall=document.getElementById("btn-heart-wall"),this.btnTown=document.getElementById("btn-town"),(t=this.btnHeartWall)==null||t.addEventListener("click",()=>{var s,r,o,a,l,c;this.syncHeartWallMedia();const i=this.experience.toggleHeartWall();this.syncHeartWallUI(i),this.syncHeartUI(!1),(r=(s=this.controls)==null?void 0:s.syncModeUI)==null||r.call(s),(a=(o=this.sound)==null?void 0:o.playSfx)==null||a.call(o,i?"explode":"gather"),i&&!this.hasAnyMedia()&&((c=(l=this.controls)==null?void 0:l.showToast)==null||c.call(l,"🖼 已展开 3D 爱心拍立得墙（点击任意空白拍立得即可直接上传静态图或实况视频）",3600))}),(e=this.btnTown)==null||e.addEventListener("click",()=>{var s,r,o,a;const i=this.experience.toggleTown();this.btnTown.classList.toggle("active",i),this.btnTown.setAttribute("aria-pressed",String(i)),(r=(s=this.sound)==null?void 0:s.playSfx)==null||r.call(s,"theme"),(a=(o=this.controls)==null?void 0:o.showToast)==null||a.call(o,i?"🏰 远景童话雪地小镇已点亮":"🏰 远景童话雪地小镇已隐藏",2e3)})}syncHeartWallUI(t){this.btnHeartWall&&(this.btnHeartWall.classList.toggle("active",!!t),this.btnHeartWall.setAttribute("aria-pressed",String(!!t)))}syncHeartWallMedia(){var t;(t=this.experience.heartPhotoWall)==null||t.syncMedia(this.getUnifiedMediaList())}handleHeartWallCardClick(t){var e,i,s,r,o,a;if(t){if(t.isBlank){(i=(e=this.controls)==null?void 0:e.openPhotoModal)==null||i.call(e);const l=document.getElementById("photo-modal-status");l&&(l.textContent=`✦ 正在为 3D 爱心照片墙第 #${t.slotIndex+1} 张拍立得添加素材：左框上传静态照片，右框上传实况动图或视频！`,l.classList.remove("hidden")),(r=(s=this.sound)==null?void 0:s.playSfx)==null||r.call(s,"flip");return}this.openMediaViewer(t.mediaIndex>=0?t.mediaIndex:0),(a=(o=this.sound)==null?void 0:o.playSfx)==null||a.call(o,"flip")}}syncHeartCalibUI(t){this.btnHeartCalib&&(t!=null&&t.recording?(this.btnHeartCalib.textContent="录制中…保持 🫰🏻 2秒",this.btnHeartCalib.classList.add("active")):(this.btnHeartCalib.classList.remove("active"),this.btnHeartCalib.textContent=t!=null&&t.saved?"✓ 已记录🫰🏻（重录）":"录制专属🫰🏻比心"))}_initSnowControls(){var t;this.btnSnow=document.getElementById("btn-snow"),this.camWindMeter=document.getElementById("cam-wind-meter"),this.camWindFill=document.getElementById("cam-wind-fill"),(t=this.btnSnow)==null||t.addEventListener("click",()=>{var i,s,r,o,a,l;this.experience.toggleManualSnow()?((s=(i=this.sound)==null?void 0:i.playSnowBreeze)==null||s.call(i,.85),(o=(r=this.controls)==null?void 0:r.showToast)==null||o.call(r,"❄️ 漫天飞雪已开启（再次点击「吹气下雪」即可停雪，开启手势后也可嘟嘴吹雪）",2800)):(l=(a=this.controls)==null?void 0:a.showToast)==null||l.call(a,"❄️ 暴风雪已收起",1800),this.syncSnowButtonUI()})}syncVisualBlowMeter(t,e=!1){const i=Math.min(100,Math.round((t||0)*100));this.camWindMeter&&this.camWindMeter.classList.toggle("hidden",!e&&i<18),this.camWindFill&&(this.camWindFill.style.width=`${i}%`)}syncSnowButtonUI(){if(!this.btnSnow)return;const t=!!(this.experience.manualSnowActive||this.experience.lipBlowingActive);this.btnSnow.classList.toggle("active",t),this.btnSnow.setAttribute("aria-pressed",String(t))}_initBookReplayButton(){var t;(t=document.getElementById("btn-book-replay"))==null||t.addEventListener("click",()=>{var e,i;(e=this.bookIntro)==null||e.updateText(this.controls.blessing),(i=this.bookIntro)==null||i.replay()})}_initAudioUploadModal(){const t=document.getElementById("audio-upload-modal"),e=document.getElementById("btn-audio-upload"),i=document.getElementById("btn-audio-modal-close"),s=document.getElementById("custom-audio-input"),r=document.getElementById("btn-pick-audio"),o=document.getElementById("custom-audio-playlist"),a=document.getElementById("custom-audio-status"),l=document.getElementById("audio-visual-tutorial-modal"),c=document.getElementById("btn-open-audio-visual-tutorial"),h=document.getElementById("btn-close-audio-visual-tutorial"),d=()=>{if(!o||!this.sound)return;const u=this.sound.allTracks;o.innerHTML="",u.forEach((f,p)=>{const g=document.createElement("button");g.type="button",g.className="custom-track-row"+(p===this.sound.currentTrackIdx?" active":""),g.innerHTML=`<span>${p===this.sound.currentTrackIdx?"▶ ":"♪ "}${f.name}</span><span class="custom-track-tag">${f.isCustom?"已上传":"内置"}</span>`,g.addEventListener("click",async()=>{var _,m;await this.sound.selectTrack(p),(m=(_=this.controls)==null?void 0:_.syncSoundUI)==null||m.call(_),d()}),o.appendChild(g)})};e==null||e.addEventListener("click",()=>{d(),t==null||t.classList.remove("hidden")}),i==null||i.addEventListener("click",()=>t==null?void 0:t.classList.add("hidden")),t==null||t.addEventListener("click",u=>{u.target===t&&t.classList.add("hidden")}),r==null||r.addEventListener("click",()=>s==null?void 0:s.click()),s==null||s.addEventListener("change",async u=>{var p,g;const f=Array.from(u.target.files||[]);if(f.length){for(const _ of f)await this.sound.addCustomTrack(_);(g=(p=this.controls)==null?void 0:p.syncSoundUI)==null||g.call(p),d(),a&&(a.textContent=`✓ 已成功上传 ${f.length} 首音频并开始播放！点击「切歌」可在内置曲目与上传音频间自由切换。`,a.classList.remove("hidden")),u.target.value=""}}),c==null||c.addEventListener("click",()=>l==null?void 0:l.classList.remove("hidden")),h==null||h.addEventListener("click",()=>l==null?void 0:l.classList.add("hidden")),l==null||l.addEventListener("click",u=>{u.target===l&&l.classList.add("hidden")})}_initDualMediaUpload(){var o;const t=document.getElementById("upload-box-static"),e=document.getElementById("upload-box-live"),i=document.getElementById("live-media-input"),s=document.getElementById("live-media-grid");t==null||t.addEventListener("click",()=>{var a;(a=document.getElementById("photo-input"))==null||a.click()}),e==null||e.addEventListener("click",()=>{i==null||i.click()});const r=()=>{s&&(s.innerHTML="",this.mediaItems.forEach((a,l)=>{const c=document.createElement("div");c.className="live-thumb-card",a.kind==="video"?c.innerHTML=`<video src="${a.src}" muted playsinline webkit-playsinline="true" x5-playsinline="true" x5-video-player-type="h5-page"></video><span class="live-badge">实况/视频</span>`:c.innerHTML=`<img src="${a.src}" alt="${a.label}" /><span class="live-badge">实况动图</span>`;const h=document.createElement("button");h.type="button",h.className="live-del-btn",h.textContent="×",h.addEventListener("click",d=>{d.stopPropagation(),this.mediaItems.splice(l,1),r(),this.syncHeartWallMedia()}),c.appendChild(h),c.addEventListener("click",()=>{var f;(f=document.getElementById("photo-modal"))==null||f.classList.add("hidden");const u=this.getUnifiedMediaList().findIndex(p=>p.id===a.id);this.openMediaViewer(u>=0?u:0)}),s.appendChild(c)}))};i==null||i.addEventListener("change",a=>{const l=Array.from(a.target.files||[]);if(!l.length)return;l.forEach(h=>{const d=URL.createObjectURL(h),u=h.type.startsWith("video/")||/\.(mp4|mov|webm|m4v|ogv)$/i.test(h.name);this.mediaItems.push({id:"live-"+Date.now()+"-"+Math.random().toString(36).slice(2,6),kind:u?"video":"image",isLive:!0,label:h.name.replace(/\.[^.]+$/,""),src:d})}),r(),this.syncHeartWallMedia();const c=document.getElementById("photo-modal-status");c&&(c.textContent=`已添加 ${l.length} 个实况/视频素材（不限时长），可点击预览或用捏合手势展示！`,c.classList.remove("hidden")),a.target.value=""}),(o=document.getElementById("btn-open-media-viewer"))==null||o.addEventListener("click",()=>{var l;if(!this.getUnifiedMediaList().length){const c=document.getElementById("photo-modal-status");c&&(c.textContent="请先在下方左框上传静态图片，或在右框上传实况图片/视频。",c.classList.remove("hidden"));return}(l=document.getElementById("photo-modal"))==null||l.classList.add("hidden"),this.openMediaViewer(0)})}getUnifiedMediaList(){var i;const e=[...(((i=this.experience.photoWall)==null?void 0:i.items)||[]).map((s,r)=>({id:s.id,kind:"image",isLive:!1,label:`星河照片 #${r+1}`,src:s.dataUrl})),...this.mediaItems];if(this.coverMediaId){const s=e.findIndex(r=>r.id===this.coverMediaId);if(s>0){const[r]=e.splice(s,1);e.unshift(r)}}return e}hasAnyMedia(){return this.getUnifiedMediaList().length>0}_initMediaViewer(){var t,e,i,s,r,o,a,l,c,h;this.viewerEl=document.getElementById("custom-media-viewer"),this.frameEl=document.getElementById("custom-polaroid-frame"),this.wrapEl=document.getElementById("custom-polaroid-wrap"),this.titleEl=document.getElementById("custom-polaroid-title"),this.indexEl=document.getElementById("custom-polaroid-index"),this.thumbsEl=document.getElementById("custom-viewer-thumbs"),(t=document.getElementById("custom-viewer-close"))==null||t.addEventListener("click",d=>{d.stopPropagation(),this.closeMediaViewer()}),(e=document.getElementById("custom-viewer-prev"))==null||e.addEventListener("click",d=>{d.stopPropagation(),this.navigateMedia(-1)}),(i=document.getElementById("custom-viewer-next"))==null||i.addEventListener("click",d=>{d.stopPropagation(),this.navigateMedia(1)}),(s=document.getElementById("btn-viewer-cover"))==null||s.addEventListener("click",d=>{var p,g,_,m;d.stopPropagation();const f=this.getUnifiedMediaList()[this.viewerIndex];f&&(this.coverMediaId=f.id,this.viewerIndex=0,this.syncHeartWallMedia(),this.renderMediaViewer(),(g=(p=this.sound)==null?void 0:p.playSfx)==null||g.call(p,"theme"),(m=(_=this.controls)==null?void 0:_.showToast)==null||m.call(_,"⭐ 已将该照片设为 3D 爱心照片墙首张封面！",2200))}),(r=document.getElementById("btn-viewer-download"))==null||r.addEventListener("click",d=>{d.stopPropagation();const f=this.getUnifiedMediaList()[this.viewerIndex];if(!(f!=null&&f.src))return;const p=document.createElement("a");p.href=f.src;const g=f.kind==="video"?"mp4":"jpg";p.download=`${f.label||"冬日星愿照片"}.${g}`,document.body.appendChild(p),p.click(),p.remove()}),(o=document.getElementById("btn-viewer-lucky"))==null||o.addEventListener("click",d=>{var f,p;d.stopPropagation();const u=this.getUnifiedMediaList();if(u.length>1){let g=Math.floor(Math.random()*u.length);g===this.viewerIndex&&(g=(g+1)%u.length),this.viewerIndex=g,this.renderMediaViewer()}this.experience.triggerSparkAtNDC((Math.random()-.5)*.6,.15),(p=(f=this.sound)==null?void 0:f.playSfx)==null||p.call(f,"explode")}),(a=document.getElementById("btn-viewer-upload"))==null||a.addEventListener("click",d=>{var u,f;d.stopPropagation(),this.closeMediaViewer(),(f=(u=this.controls)==null?void 0:u.openPhotoModal)==null||f.call(u)}),(l=this.wrapEl)==null||l.addEventListener("click",()=>this.closeMediaViewer()),(c=this.viewerEl)==null||c.addEventListener("click",d=>{d.target===this.viewerEl&&this.closeMediaViewer()}),(h=this.viewerEl)==null||h.addEventListener("wheel",d=>{this.viewerOpen&&(d.preventDefault(),this.viewerScale=Math.max(.55,Math.min(2.4,this.viewerScale-d.deltaY*.0012)),this.frameEl&&(this.frameEl.style.transform=`scale(${this.viewerScale.toFixed(3)})`))},{passive:!1}),window.addEventListener("keydown",d=>{this.viewerOpen&&(d.key==="ArrowLeft"?this.navigateMedia(-1):d.key==="ArrowRight"?this.navigateMedia(1):d.key==="Escape"&&this.closeMediaViewer())})}renderMediaViewer(){const t=this.getUnifiedMediaList();if(!t.length||!this.wrapEl)return;this.viewerIndex=(this.viewerIndex%t.length+t.length)%t.length;const e=t[this.viewerIndex];if(this.wrapEl.innerHTML="",e.kind==="video"){const i=document.createElement("video");i.src=e.src,i.autoplay=!0,i.loop=!0,i.playsInline=!0,i.controls=!0,i.setAttribute("playsinline","true"),i.setAttribute("webkit-playsinline","true"),i.setAttribute("x5-playsinline","true"),i.setAttribute("x5-video-player-type","h5-page"),i.setAttribute("t7-video-player-type","inline"),i.addEventListener("click",s=>s.stopPropagation()),this.wrapEl.appendChild(i)}else{const i=document.createElement("img");i.src=e.src,i.alt=e.label,this.wrapEl.appendChild(i)}if(this.titleEl){const i=this.coverMediaId&&e.id===this.coverMediaId;this.titleEl.textContent=(i?"⭐ ":"")+e.label+(e.isLive?" · 实况/视频":"")}this.indexEl&&(this.indexEl.textContent=`${this.viewerIndex+1} / ${t.length}`),this.frameEl&&(this.frameEl.style.transform=`scale(${this.viewerScale.toFixed(3)})`),this.thumbsEl&&(this.thumbsEl.innerHTML="",t.forEach((i,s)=>{const r=document.createElement("button");r.type="button",r.className="viewer-thumb-item"+(s===this.viewerIndex?" active":""),i.kind==="video"?r.innerHTML=`<video src="${i.src}" muted playsinline webkit-playsinline="true" x5-playsinline="true"></video>`:r.innerHTML=`<img src="${i.src}" alt="${i.label}" loading="lazy" />`,r.addEventListener("click",o=>{var a,l;o.stopPropagation(),this.viewerIndex=s,this.viewerScale=1,this._zoomAnchorScale=1,this.renderMediaViewer(),(l=(a=this.sound)==null?void 0:a.playSfx)==null||l.call(a,"flip")}),this.thumbsEl.appendChild(r)}))}openMediaViewer(t){var i;if(this.getUnifiedMediaList().length){if(this.viewerOpen&&typeof t!="number"){this._zoomAnchorScale=this.viewerScale;return}typeof t=="number"&&(this.viewerIndex=t),this.viewerOpen=!0,this.viewerScale=1,this._zoomAnchorScale=1,this.renderMediaViewer(),(i=this.viewerEl)==null||i.classList.remove("hidden")}}closeMediaViewer(){var e,i;if(!this.viewerOpen)return;this.viewerOpen=!1,(e=this.viewerEl)==null||e.classList.add("hidden");const t=(i=this.wrapEl)==null?void 0:i.querySelector("video");t&&t.pause()}navigateMedia(t){var e,i;this.hasAnyMedia()&&(this.viewerIndex+=t,this.viewerScale=1,this._zoomAnchorScale=1,this.renderMediaViewer(),(i=(e=this.sound)==null?void 0:e.playSfx)==null||i.call(e,"flip"))}applyGestureZoom(t,e){this.viewerOpen||this.openMediaViewer(this.viewerIndex);const i=e?.5:.65,s=e?2.45:2.1;this.viewerScale=Math.max(i,Math.min(s,this._zoomAnchorScale*t)),this.frameEl&&(this.frameEl.style.transform=`scale(${this.viewerScale.toFixed(3)})`)}}const Oo=[{id:"lastChristmas",name:"❄️ Last Christmas",audioUrls:["./audio/last-christmas-opt.mp3","https://cdn.jsdelivr.net/gh/zwxll/galaxy-christmas-tree@main/public/audio/last-christmas-opt.mp3","https://fastly.jsdelivr.net/gh/zwxll/galaxy-christmas-tree@main/public/audio/last-christmas-opt.mp3"],tempoMs:275,sleighBell:!0,melody:[659.25,0,0,659.25,0,587.33,0,440,659.25,659.25,698.46,587.33,0,0,440,440,659.25,659.25,698.46,587.33,0,0,0,523.25,587.33,523.25,493.88,440,0,0,0,0,698.46,0,0,659.25,0,587.33,0,0,587.33,698.46,698.46,659.25,587.33,0,0,587.33,587.33,587.33,587.33,523.25,493.88,0,523.25,0,587.33,0,523.25,0,0,0,0,0,659.25,0,0,659.25,0,587.33,0,440,659.25,659.25,698.46,587.33,0,0,440,440,659.25,659.25,698.46,587.33,0,0,0,523.25,587.33,523.25,493.88,440,0,0,0,0,698.46,0,0,659.25,0,587.33,0,0,587.33,698.46,698.46,659.25,587.33,0,0,587.33,587.33,587.33,587.33,523.25,493.88,0,587.33,0,523.25,0,0,0,0,0,0,0],chords:[[261.63,329.63,392],[261.63,329.63,392],[220,261.63,329.63],[220,261.63,329.63],[293.66,349.23,440],[293.66,349.23,440],[196,246.94,293.66],[196,246.94,293.66],[261.63,329.63,392],[261.63,329.63,392],[220,261.63,329.63],[220,261.63,329.63],[293.66,349.23,440],[293.66,349.23,440],[196,246.94,293.66],[261.63,329.63,392]],bass:[130.81,130.81,110,110,146.83,146.83,196,196,130.81,130.81,110,110,146.83,146.83,196,130.81]},{id:"jingleBells",name:"🔔 Jingle Bells Pop",tempoMs:250,sleighBell:!0,melody:[659.25,0,659.25,0,659.25,0,0,0,659.25,0,659.25,0,659.25,0,0,0,659.25,0,783.99,0,523.25,0,587.33,0,659.25,0,0,0,0,0,0,0,698.46,0,698.46,0,698.46,0,698.46,0,698.46,0,659.25,0,659.25,0,659.25,659.25,659.25,0,587.33,0,587.33,0,659.25,0,587.33,0,0,0,783.99,0,0,0,659.25,0,659.25,0,659.25,0,0,0,659.25,0,659.25,0,659.25,0,0,0,659.25,0,783.99,0,523.25,0,587.33,0,659.25,0,0,0,0,0,0,0,698.46,0,698.46,0,698.46,0,698.46,0,698.46,0,659.25,0,659.25,0,659.25,659.25,783.99,0,783.99,0,698.46,0,587.33,0,523.25,0,0,0,0,0,0,0],chords:[[261.63,329.63,392],[261.63,329.63,392],[261.63,329.63,392],[261.63,329.63,392],[349.23,440,523.25],[261.63,329.63,392],[196,246.94,293.66],[196,246.94,293.66],[261.63,329.63,392],[261.63,329.63,392],[261.63,329.63,392],[261.63,329.63,392],[349.23,440,523.25],[261.63,329.63,392],[196,246.94,293.66],[261.63,329.63,392]],bass:[130.81,130.81,130.81,130.81,174.61,130.81,196,196,130.81,130.81,130.81,130.81,174.61,130.81,196,130.81]},{id:"silentNight",name:"✨ Silent Night Starlight",tempoMs:360,sleighBell:!1,melody:[392,0,0,440,392,0,0,0,329.63,0,0,0,0,0,0,0,392,0,0,440,392,0,0,0,329.63,0,0,0,0,0,0,0,587.33,0,0,0,587.33,0,493.88,0,523.25,0,0,0,523.25,0,392,0,440,0,0,0,440,0,523.25,0,493.88,0,440,0,392,0,329.63,0,587.33,0,0,0,587.33,0,698.46,0,587.33,0,493.88,0,523.25,0,659.25,0,523.25,0,392,0,329.63,0,392,0,349.23,0,293.66,0,261.63,0,0,0],chords:[[261.63,329.63,392],[261.63,329.63,392],[261.63,329.63,392],[261.63,329.63,392],[196,246.94,293.66],[261.63,329.63,392],[349.23,440,523.25],[261.63,329.63,392],[196,246.94,293.66],[196,246.94,349.23],[261.63,329.63,392],[261.63,329.63,392]],bass:[130.81,130.81,130.81,130.81,196,130.81,174.61,130.81,196,196,130.81,130.81]},{id:"weWishYou",name:"🎄 We Wish You Swing",tempoMs:265,sleighBell:!0,melody:[392,0,523.25,0,523.25,587.33,523.25,493.88,440,0,440,0,440,0,587.33,0,587.33,659.25,587.33,523.25,493.88,0,392,0,392,0,659.25,0,659.25,698.46,659.25,587.33,523.25,0,440,0,392,392,440,0,587.33,0,493.88,0,523.25,0,0,0,392,0,523.25,0,523.25,0,523.25,0,493.88,0,0,0,493.88,0,523.25,0,493.88,0,440,0,392,0,0,587.33,659.25,0,587.33,0,523.25,0,783.99,0,392,0,392,392,440,0,587.33,0,493.88,0,523.25,0,0,0,0,0],chords:[[261.63,329.63,392],[349.23,440,523.25],[196,246.94,293.66],[220,261.63,329.63],[349.23,440,523.25],[196,246.94,293.66],[261.63,329.63,392],[196,246.94,293.66],[220,261.63,329.63],[261.63,329.63,392],[349.23,440,523.25],[261.63,329.63,392]],bass:[130.81,174.61,196,110,174.61,196,130.81,196,110,130.81,174.61,130.81]}],iT="./audio/fireworks/",sT={lift:["lift1.mp3","lift2.mp3","lift3.mp3"],burst:["burst1.mp3","burst2.mp3"],burstSmall:["burst-sm-1.mp3","burst-sm-2.mp3"],crackle:["crackle1.mp3"],crackleSmall:["crackle-sm-1.mp3"]},vl=(n,t,e)=>Math.max(t,Math.min(e,n)),rT="data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQQAAAAAAAAA";function oT(n,t){return new Promise((e,i)=>{const s=n.decodeAudioData(t,e,i);s&&typeof s.then=="function"&&s.then(e,i)})}class aT{constructor(t={}){var e;if(this.onChange=t.onChange||(()=>{}),this.enabled=!0,this.userMuted=!1,this.readyToPlay=!t.deferStart,this.currentTrackIdx=0,this.customTracks=[],this.noteStep=0,this.musicTimer=0,this.suspendedByPage=!1,this.ctx=null,this.masterGain=null,this.musicGain=null,this.sfxGain=null,this.noiseBuffer=null,this.samples={lift:[],burst:[],burstSmall:[],crackle:[],crackleSmall:[]},this._samplesPromise=null,this._preloadTimer=0,this._duckRestoreTimer=0,this._lastLiftMs=0,this._lastBreezeMs=0,this.lastSparkMs=0,this.sparkIndex=0,this._iosHtmlAudio=null,this._trackAudio=null,this._trackAudioUrl="",this._trackAudioPlaying=!1,this._trackBaseVolume=.82,this._audioTrackFailed=new Set,this._audioPlaySeq=0,this._audioStallTimer=0,this._trackAudioBound=!1,this._trackAudioPending=!1,this._trackAudioPendingFromGesture=!1,this._trackAudioPendingPromise=null,this._primingTrackAudio=!1,this._reusedDomAudio=!1,this._fireworksDuckActive=!1,this._duckSynthGain=.36,this._duckAudioVolume=.28,this.enabled&&!this._isIOS()&&this._shouldUseAudioTrack(this.currentTrack))try{const i=this._ensureTrackAudio(this._getTrackAudioUrls(this.currentTrack)[0]);this._reusedDomAudio||(e=i.load)==null||e.call(i)}catch{}}get isPlaying(){var e;const t=this._trackAudioPlaying&&((e=this._trackAudio)==null?void 0:e.paused)!==!0;return!!(this.enabled&&!this.suspendedByPage&&(t||this.ctx&&this.ctx.state==="running"&&this.musicTimer))}get isPendingUnlock(){return!!(this.enabled&&!this.suspendedByPage&&!this.isPlaying)}get allTracks(){return[...Oo,...this.customTracks]}get currentTrack(){const t=this.allTracks;return t[this.currentTrackIdx%t.length]||Oo[0]}async addCustomTrack(t){const e=URL.createObjectURL(t),i=(t.name||"本地音乐").replace(/\.[^.]+$/,""),s={id:"custom-"+Date.now()+"-"+Math.random().toString(36).slice(2,6),name:"🎵 "+i,audioUrls:[e],isCustom:!0,tempoMs:260,melody:Oo[0].melody,chords:Oo[0].chords,bass:Oo[0].bass};return this.customTracks.push(s),this.currentTrackIdx=this.allTracks.length-1,this.noteStep=0,this.userMuted=!1,this.enabled=!0,this.readyToPlay=!0,this._trackAudio&&(this._trackAudio.muted=!1),this.stopMusicPlayback({resetTime:!0}),await this.unlock({fromGesture:!0}),this.enabled&&!this._trackAudioPlaying&&await this._startAudioTrack(this.currentTrack,{fromGesture:!0}),this._emitChange(),s}async selectTrack(t){var i;const e=this.allTracks;return t<0||t>=e.length?this.currentTrack:(this.currentTrackIdx=t,this.noteStep=0,this.userMuted=!1,this.enabled=!0,this.readyToPlay=!0,this._trackAudio&&(this._trackAudio.muted=!1),this.stopMusicPlayback({resetTime:!0}),await this.unlock({fromGesture:!0}),this.enabled&&!this.musicTimer&&!this._trackAudioPlaying&&(this._shouldUseAudioTrack(this.currentTrack)?await this._startAudioTrack(this.currentTrack,{fromGesture:!0}):((i=this.ctx)==null?void 0:i.state)==="running"&&this._startSynthPlayback(this.currentTrack)),this._emitChange(),this.currentTrack)}setOnChange(t){this.onChange=t||(()=>{})}_emitChange(){this.onChange(this.isPlaying)}_getAudioContextCtor(){return globalThis.AudioContext||globalThis.webkitAudioContext||null}_isIOS(){const t=globalThis.navigator;if(!t)return!1;const e=t.userAgent||"";return/iPhone|iPad|iPod/i.test(e)||t.platform==="MacIntel"&&(t.maxTouchPoints||0)>1}_configureAudioSession(){var t;try{const e=(t=globalThis.navigator)==null?void 0:t.audioSession;e&&e.type!=="playback"&&(e.type="playback")}catch{}}_primeIOSAudio(t,{skipHtmlAudio:e=!1}={}){var i,s,r,o,a;if(!e&&!((i=globalThis.navigator)!=null&&i.audioSession)&&typeof globalThis.Audio=="function")try{if(!this._iosHtmlAudio){const c=new globalThis.Audio(rT);c.playsInline=!0,(s=c.setAttribute)==null||s.call(c,"playsinline",""),(r=c.setAttribute)==null||r.call(c,"webkit-playsinline",""),this._iosHtmlAudio=c}const l=(a=(o=this._iosHtmlAudio).play)==null?void 0:a.call(o);l&&typeof l.catch=="function"&&l.catch(()=>{})}catch{}if(t&&typeof t.createBuffer=="function"&&typeof t.createBufferSource=="function")try{const l=t.createBuffer(1,1,22050),c=t.createBufferSource();c.buffer=l,c.connect(t.destination),c.start(0)}catch{}}ensureAudio(){var t;if(!this.ctx){const e=this._getAudioContextCtor();if(!e)return null;this._configureAudioSession();const i=new e;this.ctx=i,(t=i.addEventListener)==null||t.call(i,"statechange",()=>{this.enabled&&!this.userMuted&&this.readyToPlay&&i.state==="running"&&!this.suspendedByPage&&!this.musicTimer&&!this._trackAudioPlaying?this.startMusicPlayback():this._emitChange()}),this.masterGain=i.createGain(),this.masterGain.gain.value=.85,this.masterGain.connect(i.destination),this.musicGain=i.createGain(),this.musicGain.gain.value=this._fireworksDuckActive?this._duckSynthGain:.9,this.musicGain.connect(this.masterGain);const s=typeof i.createDynamicsCompressor=="function"?(()=>{const c=i.createDynamicsCompressor();return c.threshold.value=-10,c.knee.value=16,c.ratio.value=4,c.attack.value=.003,c.release.value=.18,c.connect(this.masterGain),c})():this.masterGain;this.sfxGain=i.createGain(),this.sfxGain.gain.value=.95,this.sfxGain.connect(s);const r=i.sampleRate||44100,o=Math.max(1,Math.floor(r*.2)),a=i.createBuffer(1,o,r),l=a.getChannelData(0);for(let c=0;c<o;c++)l[c]=Math.random()*2-1;this.noiseBuffer=a}return this.ctx}_scheduleFireworkPreload(){this._samplesPromise||this._preloadTimer||(this._preloadTimer=globalThis.setTimeout(()=>{this._preloadTimer=0,this.preloadFireworkSamples()},600))}preloadFireworkSamples(){if(this._samplesPromise)return this._samplesPromise;const t=this.ctx;if(!t||typeof t.decodeAudioData!="function"||typeof globalThis.fetch!="function")return Promise.resolve(this.samples);const e=[];for(const[i,s]of Object.entries(sT))for(const r of s)e.push(globalThis.fetch(iT+r).then(o=>o.ok?o.arrayBuffer():null).then(o=>o&&this.ctx?oT(this.ctx,o):null).then(o=>{o&&this.samples[i].push(o)}).catch(()=>{}));return this._samplesPromise=Promise.all(e).then(()=>this.samples),this._samplesPromise}_playSample(t,{pan:e=0,volume:i=.75,rateMin:s=.92,rateMax:r=1.1,delay:o=0}={}){const a=this.ctx,l=this.samples[t];if(!a||!this.sfxGain||!(l!=null&&l.length))return!1;const c=l[Math.floor(Math.random()*l.length)],h=a.createBufferSource();h.buffer=c,h.playbackRate&&(h.playbackRate.value=s+Math.random()*(r-s));const d=a.createGain();if(d.gain.value=i,h.connect(d),e&&typeof a.createStereoPanner=="function"){const u=a.createStereoPanner();u.pan.value=vl(e,-.85,.85),d.connect(u),u.connect(this.sfxGain)}else d.connect(this.sfxGain);return h.start(a.currentTime+o),!0}setFireworksActive(t){const e=!!t;if(this._fireworksDuckActive!==e){if(this._fireworksDuckActive=e,globalThis.clearTimeout(this._duckRestoreTimer),this._duckRestoreTimer=0,this._trackAudio)try{this._trackAudio.volume=e?this._duckAudioVolume:this._trackBaseVolume}catch{}if(this.ctx&&this.musicGain){const i=this.ctx.currentTime;this.musicGain.gain.cancelScheduledValues(i),this.musicGain.gain.setValueAtTime(this.musicGain.gain.value,i),this.musicGain.gain.linearRampToValueAtTime(e?this._duckSynthGain:.9,i+(e?.18:.9))}}}_duckMusic(t=2.4){if(!this._fireworksDuckActive){if(this.ctx&&this.musicGain){const e=this.ctx.currentTime;this.musicGain.gain.cancelScheduledValues(e),this.musicGain.gain.setValueAtTime(this.musicGain.gain.value,e),this.musicGain.gain.linearRampToValueAtTime(this._duckSynthGain,e+.14)}if(this._trackAudio)try{this._trackAudio.volume=this._duckAudioVolume}catch{}globalThis.clearTimeout(this._duckRestoreTimer),this._duckRestoreTimer=globalThis.setTimeout(()=>{if(this._fireworksDuckActive)return;if(this._trackAudio)try{this._trackAudio.volume=this._trackBaseVolume}catch{}if(!this.ctx||!this.musicGain)return;const e=this.ctx.currentTime;this.musicGain.gain.cancelScheduledValues(e),this.musicGain.gain.setValueAtTime(this.musicGain.gain.value,e),this.musicGain.gain.linearRampToValueAtTime(.9,e+.8)},t*1e3)}}playBellNote(t,e=.45,i=.14,s=0,r=this.musicGain,o=0){const a=this.ctx;if(!a||!t||!r)return[];const l=a.currentTime+s,c=a.createGain();if(c.gain.setValueAtTime(1e-4,l),c.gain.linearRampToValueAtTime(i,l+.008),c.gain.exponentialRampToValueAtTime(1e-4,l+e),o&&typeof a.createStereoPanner=="function"){const f=a.createStereoPanner();f.pan.value=vl(o,-.85,.85),c.connect(f),f.connect(r)}else c.connect(r);const h=a.createOscillator();h.type="sine",h.frequency.setValueAtTime(t,l),h.connect(c),h.start(l),h.stop(l+e+.02);const d=a.createOscillator();d.type="triangle",d.frequency.setValueAtTime(t*2,l);const u=a.createGain();return u.gain.value=.24,d.connect(u),u.connect(c),d.start(l),d.stop(l+e+.02),[h,d]}playWarmPad(t,e=1.9,i=.045){const s=this.ctx;if(!s||!this.musicGain||!(t!=null&&t.length))return;const r=s.currentTime,o=s.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(950,r);const a=s.createGain();a.gain.setValueAtTime(1e-4,r),a.gain.linearRampToValueAtTime(i,r+Math.min(.28,e*.2)),a.gain.exponentialRampToValueAtTime(1e-4,r+e),o.connect(a),a.connect(this.musicGain);for(const l of t){const c=s.createOscillator();c.type="triangle",c.frequency.setValueAtTime(l,r),c.connect(o),c.start(r),c.stop(r+e+.03)}}playSleighShaker(t=.065,e=.045){const i=this.ctx;if(!i||!this.musicGain||!this.noiseBuffer)return;const s=i.currentTime,r=i.createBufferSource();r.buffer=this.noiseBuffer;const o=i.createBiquadFilter();o.type="highpass",o.frequency.setValueAtTime(5800,s);const a=i.createGain();a.gain.setValueAtTime(e,s),a.gain.exponentialRampToValueAtTime(1e-4,s+t),r.connect(o),o.connect(a),a.connect(this.musicGain),r.start(s),r.stop(s+t+.01)}_getTrackAudioUrls(t){return(Array.isArray(t==null?void 0:t.audioUrls)?t.audioUrls:t!=null&&t.audioUrl?[t.audioUrl]:[]).filter(i=>typeof i=="string"&&i&&!this._audioTrackFailed.has(i))}_shouldUseAudioTrack(t){return typeof globalThis.Audio=="function"&&this._getTrackAudioUrls(t).length>0}_clearAudioStallTimer(){this._audioStallTimer&&(globalThis.clearTimeout(this._audioStallTimer),this._audioStallTimer=0)}_ensureTrackAudio(t){var i,s,r,o,a,l,c,h,d,u,f;if(!this._trackAudio){const p=(s=(i=globalThis.document)==null?void 0:i.getElementById)==null?void 0:s.call(i,"bgm-audio"),g=!!(p&&typeof p.play=="function"),_=g?p:new globalThis.Audio(t);this._reusedDomAudio=g,this._trackAudio=_;const m=g?((r=p.getAttribute)==null?void 0:r.call(p,"src"))||"":t;this._trackAudioUrl=m,_.loop=!0,_.preload="auto",_.playsInline=!0,_.volume=this._fireworksDuckActive?this._duckAudioVolume:this._trackBaseVolume,(o=_.setAttribute)==null||o.call(_,"playsinline",""),(a=_.setAttribute)==null||a.call(_,"webkit-playsinline",""),(l=_.setAttribute)==null||l.call(_,"x5-playsinline","")}const e=this._trackAudio;if(!this._trackAudioBound){this._trackAudioBound=!0;const p=()=>{this._clearAudioStallTimer()};(c=e.addEventListener)==null||c.call(e,"playing",()=>{var g;if(p(),!this.enabled||this.userMuted||this.suspendedByPage){try{e.muted=!0,(g=e.pause)==null||g.call(e)}catch{}this._trackAudioPlaying=!1,this._emitChange();return}this.readyToPlay&&!this._primingTrackAudio&&this._shouldUseAudioTrack(this.currentTrack)&&(e.muted=!1,this._trackAudioPlaying=!0,this._emitChange())}),(h=e.addEventListener)==null||h.call(e,"canplay",p),(d=e.addEventListener)==null||d.call(e,"pause",()=>{this._trackAudioPlaying&&(this._trackAudioPlaying=!1,this._emitChange())}),(u=e.addEventListener)==null||u.call(e,"error",()=>{const g=this._trackAudioUrl;g&&(this._clearAudioStallTimer(),this._audioTrackFailed.add(g),this._trackAudioPending=!1,this._trackAudioPendingPromise=null,this._primingTrackAudio=!1,this._trackAudioPlaying&&(this._trackAudioPlaying=!1,this._getTrackAudioUrls(this.currentTrack).length>0?this._startAudioTrack(this.currentTrack,{fromGesture:this._trackAudioPendingFromGesture}):this._startSynthPlayback(this.currentTrack)))})}return this._trackAudioUrl!==t&&(this._reusedDomAudio=!1,this._trackAudioUrl=t,e.src=t,(f=e.load)==null||f.call(e)),e}_primeTrackAudio(t){var o,a;if(this._primingTrackAudio)return;const e=this._getTrackAudioUrls(t)[0];if(!e)return;let i=null,s=this._audioPlaySeq;const r=()=>{i&&(i.muted=!1,i.volume=this._fireworksDuckActive?this._duckAudioVolume:this._trackBaseVolume)};try{i=this._ensureTrackAudio(e),this._primingTrackAudio=!0,s=++this._audioPlaySeq,i.muted=!0,i.volume=0;const l=(o=i.play)==null?void 0:o.call(i);l&&typeof l.then=="function"?l.then(()=>{var c;if(s===this._audioPlaySeq){if(this._primingTrackAudio=!1,!this.readyToPlay)try{(c=i.pause)==null||c.call(i),i.currentTime=0}catch{}r()}},()=>{s===this._audioPlaySeq&&(this._primingTrackAudio=!1,r())}):s===this._audioPlaySeq&&(this._primingTrackAudio=!1,this.readyToPlay||((a=i.pause)==null||a.call(i),i.currentTime=0),r())}catch{if(s===this._audioPlaySeq){this._primingTrackAudio=!1;try{r()}catch{}}}}_startAudioTrack(t,{fromGesture:e=!1}={}){var a,l;if(!this.enabled||!this.readyToPlay||this.suspendedByPage)return Promise.resolve(!1);const i=this._getTrackAudioUrls(t);if(!i.length)return Promise.resolve(!1);const s=i[0];if(this._trackAudioPending&&this._trackAudioPendingPromise&&this._trackAudioUrl===s&&(!e||this._trackAudioPendingFromGesture))return this._trackAudioPendingPromise;this.stopMusicPlayback();const r=this._ensureTrackAudio(s),o=++this._audioPlaySeq;try{r.muted=!1,r.volume=this._fireworksDuckActive?this._duckAudioVolume:this._trackBaseVolume;const c=(a=r.play)==null?void 0:a.call(r);if(this._trackAudioPlaying=!0,this._trackAudioPending=!!(c&&typeof c.then=="function"),this._trackAudioPendingFromGesture=!!e,this._clearAudioStallTimer(),i.length>1&&typeof r.readyState=="number"&&r.readyState<2&&(this._audioStallTimer=globalThis.setTimeout(()=>{this._audioStallTimer=0,o===this._audioPlaySeq&&this._trackAudioPlaying&&r.readyState<2&&(this._audioTrackFailed.add(s),this._trackAudioPlaying=!1,this._trackAudioPending=!1,this._trackAudioPendingPromise=null,this._startAudioTrack(t,{fromGesture:e}))},3e3)),this._scheduleFireworkPreload(),this._emitChange(),c&&typeof c.then=="function"){const h=c.then(()=>o!==this._audioPlaySeq?!1:(this._trackAudioPending=!1,this._trackAudioPendingPromise=null,this._trackAudioPlaying&&r.paused!==!0),d=>{var f;if(o!==this._audioPlaySeq)return!1;this._clearAudioStallTimer(),this._trackAudioPending=!1,this._trackAudioPendingPromise=null,this._trackAudioPlaying=!1;const u=(d==null?void 0:d.name)||"";return u==="NotAllowedError"||u==="AbortError"?(this._emitChange(),!1):(this._audioTrackFailed.add(s),this._getTrackAudioUrls(t).length>0?this._startAudioTrack(t,{fromGesture:e}):(this.enabled&&this.readyToPlay&&!this.suspendedByPage&&((f=this.ctx)==null?void 0:f.state)==="running"?this._startSynthPlayback(t):this._emitChange(),!1))});return this._trackAudioPendingPromise=h,h}return Promise.resolve(!0)}catch{return this._clearAudioStallTimer(),this._trackAudioPending=!1,this._trackAudioPendingPromise=null,this._trackAudioPlaying=!1,this._audioTrackFailed.add(s),this._getTrackAudioUrls(t).length>0?this._startAudioTrack(t,{fromGesture:e}):(((l=this.ctx)==null?void 0:l.state)==="running"?this._startSynthPlayback(t):this._emitChange(),Promise.resolve(!1))}}_startSynthPlayback(t=this.currentTrack){if(this.musicTimer&&(globalThis.clearInterval(this.musicTimer),this.musicTimer=0),!this.enabled||!this.readyToPlay||this.suspendedByPage||!this.ctx||this.ctx.state!=="running")return;const e=()=>{if(!this.enabled||this.suspendedByPage||!this.ctx||this.ctx.state!=="running")return;const i=t.melody[this.noteStep%t.melody.length];if(i>0&&this.playBellNote(i,t.tempoMs/1e3*1.9,.14),this.noteStep%8===0){const s=Math.floor(this.noteStep%t.melody.length/8);this.playWarmPad(t.chords[s%t.chords.length],t.tempoMs*8/1e3,.045),this.playBellNote(t.bass[s%t.bass.length],t.tempoMs*6/1e3,.075)}t.sleighBell&&this.noteStep%2===0&&this.playSleighShaker(),this.noteStep++};e(),this.musicTimer=globalThis.setInterval(e,t.tempoMs),this._scheduleFireworkPreload(),this._emitChange()}startMusicPlayback(){if(this.stopMusicPlayback(),!this.enabled||!this.readyToPlay||this.suspendedByPage)return;const t=this.currentTrack;if(this._shouldUseAudioTrack(t)){this._startAudioTrack(t);return}this._startSynthPlayback(t)}stopMusicPlayback({resetTime:t=!1}={}){var i,s;this.musicTimer&&(globalThis.clearInterval(this.musicTimer),this.musicTimer=0),this._clearAudioStallTimer();const e=this._trackAudioPlaying;if(this._audioPlaySeq++,this._trackAudioPlaying=!1,this._trackAudioPending=!1,this._trackAudioPendingFromGesture=!1,this._trackAudioPendingPromise=null,this._primingTrackAudio=!1,this._trackAudio)try{(!this.enabled||this.userMuted)&&(this._trackAudio.muted=!0),(e||t||this._trackAudio.paused===!1)&&((s=(i=this._trackAudio).pause)==null||s.call(i)),t&&(this._trackAudio.currentTime=0)}catch{}}playFireworkLaunch({pan:t=0,big:e=!1}={}){var r,o;if(!this.enabled||this.suspendedByPage||!this.ctx||this.ctx.state!=="running")return!1;this._samplesPromise||this.preloadFireworkSamples();const i=((o=(r=globalThis.performance)==null?void 0:r.now)==null?void 0:o.call(r))??Date.now();if(i-this._lastLiftMs<45)return!1;this._lastLiftMs=i;const s=this._playSample("lift",{pan:t,volume:e?.56:.42,rateMin:.9,rateMax:1.12});return s&&this._duckMusic(2.2),s}playFireworkBurst({pan:t=0,big:e=!1}={}){if(!this.enabled||this.suspendedByPage||!this.ctx||this.ctx.state!=="running")return!1;this._samplesPromise||this.preloadFireworkSamples();const i=e?"burst":"burstSmall",s=e?"burstSmall":"burst";if(this._playSample(i,{pan:t,volume:e?.95:.72,rateMin:.88,rateMax:1.1})||this._playSample(s,{pan:t,volume:e?.95:.72,rateMin:.88,rateMax:1.1})){if(this._duckMusic(2.6),e||Math.random()<.65){const o=e?"crackle":"crackleSmall",a=e?"crackleSmall":"crackle",l={pan:vl(t+(Math.random()-.5)*.35,-.85,.85),volume:e?.52:.34,rateMin:.92,rateMax:1.08,delay:.14+Math.random()*.12};this._playSample(o,l)||this._playSample(a,l)}return!0}return this.playSfx("firework"),!1}playSfx(t){if(!this.enabled||this.suspendedByPage)return;const e=this.ctx;if(!(!e||e.state!=="running"||!this.sfxGain)){if(t==="flip")this.playBellNote(1046.5,.24,.12,0,this.sfxGain),this.playBellNote(1318.5,.3,.12,.07,this.sfxGain);else if(t==="explode")[659.3,783.99,1046.5,1318.5,2093].forEach((i,s)=>{this.playBellNote(i,.42,.12,s*.055,this.sfxGain)});else if(t==="gather")[1568,1318.5,1046.5,659.3].forEach((i,s)=>{this.playBellNote(i,.38,.12,s*.06,this.sfxGain)});else if(t==="theme")[784,1046.5,1318.5,1568].forEach((i,s)=>{this.playBellNote(i,.35,.11,s*.055,this.sfxGain)});else if(t==="firework"){const i=e.currentTime,s=e.createOscillator();s.type="sine",s.frequency.setValueAtTime(210,i),s.frequency.exponentialRampToValueAtTime(48,i+.22);const r=e.createGain();r.gain.setValueAtTime(.24,i),r.gain.exponentialRampToValueAtTime(1e-4,i+.24),s.connect(r),r.connect(this.sfxGain),s.start(i),s.stop(i+.25),[1568,1975.5,2349.3].forEach((o,a)=>{this.playBellNote(o,.42,.12,.04+a*.055,this.sfxGain)})}}}playFireworkEvent(t,e={}){t==="launch"?this.playFireworkLaunch(e):t==="burst"?this.playFireworkBurst(e):t==="chime"&&this.playSfx("theme")}playSpark(){var i,s;if(!this.enabled||this.suspendedByPage||!this.ctx||this.ctx.state!=="running")return;const t=((s=(i=globalThis.performance)==null?void 0:i.now)==null?void 0:s.call(i))??Date.now();if(t-this.lastSparkMs<75)return;this.lastSparkMs=t;const e=[1046.5,1174.66,1318.51,1567.98,1760];this.playBellNote(e[this.sparkIndex++%e.length],.28,.08,0,this.sfxGain)}playSnowBreeze(t=.8){var r,o;if(!this.enabled||this.userMuted||this.suspendedByPage)return!1;const e=this.ctx;if(!e||e.state!=="running"||!this.sfxGain)return!1;const i=((o=(r=globalThis.performance)==null?void 0:r.now)==null?void 0:o.call(r))??Date.now();if(i-this._lastBreezeMs<2600)return!1;this._lastBreezeMs=i;const s=vl(t,.3,1);if(this.noiseBuffer){const a=e.currentTime,l=e.createBufferSource();l.buffer=this.noiseBuffer,l.loop=!0;const c=e.createBiquadFilter();c.type="bandpass",c.frequency.setValueAtTime(620,a),c.frequency.exponentialRampToValueAtTime(1450,a+.55),c.frequency.exponentialRampToValueAtTime(480,a+1.5),c.Q.setValueAtTime(1.4,a);const h=e.createGain();h.gain.setValueAtTime(1e-4,a),h.gain.linearRampToValueAtTime(.065*s,a+.32),h.gain.exponentialRampToValueAtTime(1e-4,a+1.55),l.connect(c),c.connect(h),h.connect(this.sfxGain),l.start(a),l.stop(a+1.6)}return[1318.5,1567.98,2093].forEach((a,l)=>{this.playBellNote(a,.52,.065*s,.08+l*.11,this.sfxGain)}),!0}_invokeWeChatUnlock(t){var i;const e=globalThis.WeixinJSBridge||((i=globalThis.window)==null?void 0:i.WeixinJSBridge);if(typeof(e==null?void 0:e.invoke)!="function")return!1;try{return e.invoke("getNetworkType",{},t),!0}catch{return!1}}markSceneReady(){var t;this.readyToPlay||(this.readyToPlay=!0,!(!this.enabled||this.userMuted||this.suspendedByPage)&&(this._invokeWeChatUnlock(()=>{var e;this.enabled&&!this.suspendedByPage&&(!this.isPlaying||((e=this.ctx)==null?void 0:e.state)!=="running")&&this.unlock({fromGesture:!0})}),(!this.isPlaying||((t=this.ctx)==null?void 0:t.state)!=="running")&&this.unlock({fromGesture:!1})))}async unlock({fromGesture:t=!0}={}){var a,l;if(!this.enabled||this.userMuted||this.suspendedByPage)return!1;if(this.isPlaying&&((a=this.ctx)==null?void 0:a.state)==="running")return!0;const e=this.currentTrack,i=this._shouldUseAudioTrack(e);let s=null;i&&(!this._trackAudioPlaying||((l=this._trackAudio)==null?void 0:l.paused)===!0)&&(this.readyToPlay?s=this._startAudioTrack(e,{fromGesture:t}):t&&this._primeTrackAudio(e));const r=this._isIOS();if(r&&!t&&!this.ctx)return s&&await s,this.isPlaying;this._configureAudioSession();const o=this.ensureAudio();if(r&&t&&o&&o.state!=="running"&&this._primeIOSAudio(o,{skipHtmlAudio:i}),o&&o.state!=="running"&&o.state!=="closed"&&typeof o.resume=="function")try{await o.resume()}catch{}return s&&await s,!this.enabled||this.suspendedByPage?!1:(this.readyToPlay&&!this.musicTimer&&!this._trackAudioPlaying&&(this._shouldUseAudioTrack(this.currentTrack)?s||await this._startAudioTrack(this.currentTrack):(o==null?void 0:o.state)==="running"&&this._startSynthPlayback(this.currentTrack)),this._emitChange(),this.isPlaying)}async nextTrack(){var t;return this.currentTrackIdx=(this.currentTrackIdx+1)%this.allTracks.length,this.noteStep=0,this.userMuted=!1,this.enabled=!0,this.readyToPlay=!0,this._trackAudio&&(this._trackAudio.muted=!1),this.stopMusicPlayback({resetTime:!0}),await this.unlock({fromGesture:!0}),this.enabled&&!this.musicTimer&&!this._trackAudioPlaying&&(this._shouldUseAudioTrack(this.currentTrack)?await this._startAudioTrack(this.currentTrack):((t=this.ctx)==null?void 0:t.state)==="running"&&this._startSynthPlayback(this.currentTrack)),this._emitChange(),this.currentTrack}async toggle(){if(!!(this.isPlaying||this._trackAudioPending||this._trackAudioPlaying||this._trackAudio&&!this._trackAudio.paused&&!this._trackAudio.muted||this.musicTimer)||this.enabled&&!this.isPendingUnlock)return this.userMuted=!0,this.enabled=!1,this.stopMusicPlayback(),this._emitChange(),!1;if(this.userMuted=!1,this.enabled=!0,this.readyToPlay=!0,this._trackAudio)try{this._trackAudio.muted=!1}catch{}return await this.unlock({fromGesture:!0}),this.isPlaying}async setPageHidden(t){var e,i;if(this.suspendedByPage=!!t,this.suspendedByPage){if(this.stopMusicPlayback(),((e=this.ctx)==null?void 0:e.state)==="running"&&typeof this.ctx.suspend=="function")try{await this.ctx.suspend()}catch{}this._emitChange();return}if(this.enabled&&!this.userMuted){if(this._configureAudioSession(),this.ctx&&this.ctx.state!=="running"&&this.ctx.state!=="closed"&&typeof this.ctx.resume=="function")try{await this.ctx.resume()}catch{}this.readyToPlay&&(this._shouldUseAudioTrack(this.currentTrack)||((i=this.ctx)==null?void 0:i.state)==="running")&&this.startMusicPlayback()}this._emitChange()}dispose(){if(this._fireworksDuckActive=!1,this.stopMusicPlayback({resetTime:!0}),this._trackAudio=null,this._trackAudioUrl="",this._trackAudioBound=!1,this._primingTrackAudio=!1,this._reusedDomAudio=!1,this._iosHtmlAudio=null,globalThis.clearTimeout(this._preloadTimer),this._preloadTimer=0,globalThis.clearTimeout(this._duckRestoreTimer),this.ctx&&typeof this.ctx.close=="function")try{this.ctx.close()}catch{}this.ctx=null}}const lT=document.getElementById("scene"),rd=document.getElementById("webgl-error"),i_=document.getElementById("webgl-error-title"),s_=document.getElementById("webgl-error-text"),od=new URL(location.href).searchParams.get("s");let gi;function r_(n){var i,s;if(s_.textContent=n,rd.classList.remove("hidden"),od===null)return;const t=document.getElementById("share-fallback");t.classList.remove("hidden");const e=document.createElement("a");if(e.href=Tf(),e.className="tool-btn",e.textContent="制作我的圣诞树",i_.textContent=(gi==null?void 0:gi.greeting)||"无法打开圣诞树分享",t.replaceChildren(),gi){const r=document.createElement("p");r.textContent=[(i=gi.blessing)==null?void 0:i.to,...((s=gi.blessing)==null?void 0:s.lines)||[]].filter(Boolean).join(`
`);const o=document.createElement("div");o.className="photo-grid";for(const a of gi.photos){const l=document.createElement("a");l.className="photo-thumb-card",l.href=a.url;const c=document.createElement("img");c.src=a.url,c.alt="查看分享照片",c.loading="lazy",l.append(c),o.append(l)}t.append(r,o)}t.append(e)}async function cT(){var d;const n=new aT({deferStart:!0}),t=u=>{var f,p;!n.enabled||n.userMuted||(p=(f=u.target)==null?void 0:f.closest)!=null&&p.call(f,"#btn-sound, #btn-music-next, #btn-cam, #btn-cam-close")||n.unlock({fromGesture:!0})};for(const u of["touchend","click","keydown"])window.addEventListener(u,t,{capture:!0,passive:!0});const e=()=>{var u;n.readyToPlay&&(typeof((u=window.WeixinJSBridge)==null?void 0:u.invoke)=="function"?window.WeixinJSBridge.invoke("getNetworkType",{},()=>n.unlock({fromGesture:!0})):n.unlock({fromGesture:!0}))};typeof((d=window.WeixinJSBridge)==null?void 0:d.invoke)!="function"&&document.addEventListener("WeixinJSBridgeReady",e,{once:!0}),document.addEventListener("visibilitychange",()=>n.setPageHidden(document.hidden)),od!==null&&(i_.textContent="正在打开圣诞树分享",s_.textContent="正在读取照片和祝福…",rd.classList.remove("hidden"),gi=await a4(od),rd.classList.add("hidden"));let i=null,s=null,r=null,o;const a=()=>o==null?void 0:o.setPlaying(!c.introCompleted||!!(i!=null&&i.openingPlaying)||c.photoFireworks.playing),l=gi?null:new n4,c=new ib(lT,{onStatus:u=>i==null?void 0:i.updateStatus(u),onError:u=>r_(u),onSpark:()=>{var u;return n.playSpark((((u=c._ndc)==null?void 0:u.x)||0)*.65)},onFireworkSound:(u,f)=>n.playFireworkEvent(u,f),onFirstFrame:()=>{n.markSceneReady(),setTimeout(()=>{n.isPendingUnlock&&(i==null||i.showAutoplayHint())},450)},onIntroStart:()=>{document.body.classList.add("intro-pending"),i==null||i.cancelIntroPoetry(),a()},onIntroReveal:()=>document.body.classList.remove("intro-pending"),onIntroComplete:()=>{a(),h.schedulePreload()},onFocusChange:u=>{i==null||i.syncModeUI(),u&&n.playSfx("flip")},onReticleUpdate:u=>i==null?void 0:i.updateReticle(u),onCanvasTap:()=>o==null?void 0:o.toggleControls(),onPhotoFireworksChange:(u,f)=>{i==null||i.syncPhotoFireworksUI(u,f),a()},onBlizzardChange:u=>{s==null||s.syncSnowButtonUI(u)},onHeartWallChange:u=>{s==null||s.syncHeartWallUI(u),i==null||i.syncModeUI()},onHeartWallCardClick:u=>{s==null||s.handleHeartWallCardClick(u)},playFireworksWithoutPhotos:u=>i.playFireworksWithoutPhotos(u)}),h=new QE({video:document.getElementById("webcam-video"),previewCanvas:document.getElementById("webcam-canvas"),onStateChange:u=>i==null?void 0:i.handleCamState(u),onGestureLabel:(u,f)=>i==null?void 0:i.handleGestureLabel(u,f),onFireworksGesture:()=>i==null?void 0:i.startFireworks(),onModeCommand:u=>{c.photoFireworks.playing||u==="SCATTER"&&c.mode==="FOCUS"||(c.mode!==u||c.heartActive)&&(c.setMode(u),s==null||s.syncHeartUI(!1),i==null||i.syncModeUI(),n.playSfx(u==="SCATTER"?"explode":"gather"))},hasPhotos:()=>!!(s!=null&&s.hasAnyMedia()),onPinchGrab:(u,f)=>{s!=null&&s.hasAnyMedia()?s.openMediaViewer():c.grabNearestPhoto(u,f,!0)},onPinchRelease:()=>{s==null||s.closeMediaViewer(),c.releasePinchedPhoto()},onPinchSwipe:u=>{s==null||s.navigateMedia(u)},onMediaZoom:(u,f)=>{s==null||s.applyGestureZoom(u,f)},isScattered:()=>c.mode==="SCATTER",isHeartActive:()=>!!c.heartActive,onHeartSummon:()=>{const u=c.setHeartActive(!0);s==null||s.syncHeartUI(u),s==null||s.syncHeartWallUI(!1),i==null||i.syncModeUI(),n.playSfx("theme")},isHeartWallActive:()=>!!c.heartWallActive,onHeartWallSummon:()=>{s==null||s.syncHeartWallMedia();const u=c.setHeartWallActive(!0);s==null||s.syncHeartWallUI(u),s==null||s.syncHeartUI(!1),i==null||i.syncModeUI(),n.playSfx("explode")},onHeartWallHover:(u,f)=>{var _,m,w;if(u<-2)return(_=c.heartPhotoWall)==null||_.setHoveredSlot(-1),-1;const p=(m=c.heartPhotoWall)==null?void 0:m.pickAtNDC(c.camera,u,f),g=p?p.slotIndex:-1;return(w=c.heartPhotoWall)==null||w.setHoveredSlot(g),g},onHeartWallSelect:u=>{var p,g;const f=(g=(p=c.heartPhotoWall)==null?void 0:p.cards)==null?void 0:g[u];f&&(s==null||s.handleHeartWallCardClick({slotIndex:f.slotIndex,isBlank:f.isBlank,mediaIndex:f.mediaIndex}))},isViewerOpen:()=>!!(s!=null&&s.viewerOpen),onHeartCalibrationChange:u=>{s==null||s.syncHeartCalibUI(u)},onLipBlowChange:(u,f)=>{c.setLipBlowing(u,f),u&&n.playSnowBreeze(f),s==null||s.syncSnowButtonUI()},onLipBlowLevel:(u,f)=>{s==null||s.syncVisualBlowMeter(u,f)},isSantaActive:()=>{var u;return!!((u=c.santaSleigh)!=null&&u.active)},onSantaSummon:()=>{const u=c.setSantaActive(!0);s==null||s.syncSantaUI(u),n.playSfx("explode")},onSantaSteer:(u,f)=>{c.steerSanta(u,f)},onSantaProgress:u=>{const f=document.getElementById("cam-progress"),p=document.getElementById("cam-progress-bar");!f||!p||(u>0?(f.classList.remove("hidden"),p.style.width=`${u}%`):f.classList.add("hidden"))},onPinchSpark:(u,f)=>{c.triggerSparkAtNDC(u,f)},onFrame:(u,f)=>{c.applyHandInput(u,f)}});i=new tT({experience:c,handController:h,photoStore:l,sharedTree:gi,sound:n,onOpeningPlaybackChange:a,onBlessingChange:u=>r==null?void 0:r.updateText(u),onPhotosChange:()=>s==null?void 0:s.syncHeartWallMedia(),onToggleHeartWall:()=>{var u;return(u=document.getElementById("btn-heart-wall"))==null?void 0:u.click()}}),r=new eT({onComplete:()=>{var u;n.unlock({fromGesture:!0}),(u=c.replayIntro)==null||u.call(c)}}),r.updateText(i.blessing),s=new nT({experience:c,sound:n,controls:i,bookIntro:r,handController:h}),o=Qw(document.getElementById("btn-landscape"),document.getElementById("btn-toolbar-landscape"),c.mobile,()=>i.setToolbarHidden(!0)),h.schedulePreload(),a(),i.updateStatus({count:c.treeParticles.particleCount,mode:c.mode,theme:c.targetTheme.name})}cT().catch(n=>{console.error(n),r_((n==null?void 0:n.message)||"初始化 WebGL 渲染环境失败，请检查浏览器硬件加速设置。")});
